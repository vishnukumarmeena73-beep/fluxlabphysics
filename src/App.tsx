/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { Suspense, lazy, useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { createRoot, Root } from 'react-dom/client';
import { Link, Navigate, useLocation, useNavigate } from 'react-router-dom';
import {
  CurriculumClass as HubCurriculumClass,
  HubTab,
} from './components/hub/hubCatalog';
import { HomePage } from './pages/HomePage';
import { PhysicsHomePage } from './pages/PhysicsHomePage';
import { Class11OutlineSidebar, type Class11OutlineLabMeta } from './components/Class11OutlineSidebar';
import { InteractiveMcqDeck } from './components/InteractiveMcqDeck';
import type { ChapterMcqItem } from './data/types';
import { FluxLabLogo } from './components/FluxLabLogo';
import { HubLiveBackground } from './components/HubLiveBackground';
import { PhysicsLiveBackground } from './components/PhysicsLiveBackground';
import { PhysicsThemePicker } from './components/PhysicsThemePicker';
import { PWAInstallButton } from './components/PWAInstallButton';
import { usePhysicsTheme } from './context/PhysicsThemeContext';
import { StudentTrackProvider } from './context/StudentTrackContext';
import { trackEvent, trackPageView } from './utils/analytics';
import {
  getAnalysisBoxTitle,
  resolveEntryBlockLabel,
  resolveNoteBlockLabel,
} from './utils/noteBlocks';
import type { Class11DerivationEntry } from './data/class11DerivationsIndex';
import {
  CBSE_CLASS11_UNIT_WEIGHTAGE,
  CBSE_CLASS12_UNIT_WEIGHTAGE,
  SYLLABUS,
  getCachedDiagram,
  getCachedEntries,
  getCachedEntryById,
  getEntryPyqTagFallback,
  hasFormulaSheetForChapter,
  isClassDataLoaded,
  loadClassData,
  normalizeClassKey,
  registerDataNormalizers,
  type LoadedClassBundle,
} from './data/dataLoader';
import {
  ClassLevel,
  Curriculum,
  CurriculumClass,
  PhysicsEntry,
} from './data/types';

const LazySearchModal = lazy(() =>
  import('./components/SearchModal').then((m) => ({ default: m.SearchModal })),
);
const LazyFormulaSheetModal = lazy(() =>
  import('./components/FormulaSheetModal').then((m) => ({
    default: m.FormulaSheetModal,
  })),
);
const LazyClass11DerivationsDrawer = lazy(() =>
  import('./components/Class11DerivationsDrawer').then((m) => ({
    default: m.Class11DerivationsDrawer,
  })),
);
const LazyGraphsAtlasPage = lazy(() =>
  import('./pages/GraphsAtlasPage').then((m) => ({
    default: m.GraphsAtlasPage,
  })),
);
const LazyRayOpticsPracticePage = lazy(() =>
  import('./pages/RayOpticsPracticePage').then((m) => ({
    default: m.RayOpticsPracticePage,
  })),
);
const LazyPyqBankPage = lazy(() =>
  import('./pages/PyqBankPage').then((m) => ({
    default: m.PyqBankPage,
  })),
);
const LazyPyqReaderPage = lazy(() =>
  import('./pages/PyqReaderPage').then((m) => ({
    default: m.PyqReaderPage,
  })),
);
const LazyScience10PyqBankPage = lazy(() =>
  import('./pages/Science10PyqBankPage').then((m) => ({
    default: m.Science10PyqBankPage,
  })),
);
const LazyScience10PyqReaderPage = lazy(() =>
  import('./pages/Science10PyqReaderPage').then((m) => ({
    default: m.Science10PyqReaderPage,
  })),
);
const LazyScience10DiagramPyqPage = lazy(() =>
  import('./pages/Science10DiagramPyqPage').then((m) => ({
    default: m.Science10DiagramPyqPage,
  })),
);
const LazyJeePhysicsHubPage = lazy(() =>
  import('./pages/JeePhysicsHubPage').then((m) => ({
    default: m.JeePhysicsHubPage,
  })),
);
const LazyJeePhysicsChapterPage = lazy(() =>
  import('./pages/JeePhysicsChapterPage').then((m) => ({
    default: m.JeePhysicsChapterPage,
  })),
);
const LazyJeeCbtTestPage = lazy(() =>
  import('./pages/JeeCbtTestPage').then((m) => ({
    default: m.JeeCbtTestPage,
  })),
);
const LazyClass12CsPyqStudio = lazy(() =>
  import('./pages/Class12CsPyqStudio').then((m) => ({
    default: m.Class12CsPyqStudio,
  })),
);
import { getPyqChapterByNumber, getPyqChapterBySlug } from './data/pyqBankCatalog';
import { getScience10ChapterBySlug } from './data/science10PyqCatalog';
import { getJeeChapterBySlug } from './data/jeePhysicsChapters';

const MathPyqRedirect: React.FC = () => {
  const target =
    typeof window !== 'undefined'
      ? `/mathematics${window.location.pathname}${window.location.search}${window.location.hash}`
      : '/mathematics/pyq-bank';

  useEffect(() => {
    window.location.replace(target);
  }, [target]);

  return (
    <div className="min-h-[60vh] flex items-center justify-center p-6">
      <div className="max-w-md w-full rounded-[24px] border border-violet-300/60 dark:border-violet-400/25 bg-white dark:bg-[#111827] p-8 text-center space-y-3 shadow-sm">
        <p className="text-sm font-bold text-slate-900 dark:text-white">
          Redirecting to MathAtelier…
        </p>
        <p className="text-xs text-slate-600 dark:text-slate-400">
          Class X Mathematics PYQ Banks &amp; Quizzes have moved to{' '}
          <span className="font-semibold text-violet-700 dark:text-violet-300">/mathematics/</span>.
        </p>
        <a
          href={target}
          className="inline-flex items-center justify-center px-4 py-2 rounded-full bg-violet-600 hover:bg-violet-700 dark:bg-violet-400 text-white dark:text-slate-950 text-xs font-bold transition-colors"
        >
          Continue to MathAtelier ↗
        </a>
      </div>
    </div>
  );
};
import {
  CenterSubjectCapsule,
  ExecutiveDesktopLeftNav,
  MobileQuickMenu,
  MobileSubjectStrip,
  StudentTrackPicker,
} from './components/ExecutiveNavbar';
const LazyMirrorRayBenchSim = lazy(() =>
  import('./components/simulations/Class10LightSim').then((m) => ({
    default: m.MirrorRayBenchSim,
  })),
);
const LazyRefractionSlabSim = lazy(() =>
  import('./components/simulations/Class10LightSim').then((m) => ({
    default: m.RefractionSlabSim,
  })),
);
const LazyLensRayBenchSim = lazy(() =>
  import('./components/simulations/Class10LightSim').then((m) => ({
    default: m.LensRayBenchSim,
  })),
);
const LazyLensPowerCombinerSim = lazy(() =>
  import('./components/simulations/Class10LightSim').then((m) => ({
    default: m.LensPowerCombinerSim,
  })),
);
const LazyOhmsLawGraphSim = lazy(() =>
  import('./components/simulations/Class10ElectricitySim').then((m) => ({
    default: m.OhmsLawGraphSim,
  })),
);
const LazyClass10Magnetism3DViewer = lazy(() =>
  import('./components/simulations/Class10Magnetism3DViewer').then((m) => ({
    default: m.Class10Magnetism3DViewer,
  })),
);
const LazyClass9MotionSim = lazy(() =>
  import('./components/simulations/Class9MotionSim').then((m) => ({
    default: m.Class9MotionSim,
  })),
);
const LazyClass9ForceSim = lazy(() =>
  import('./components/simulations/Class9ForceSim').then((m) => ({
    default: m.Class9ForceSim,
  })),
);
const LazyClass9WorkEnergySim = lazy(() =>
  import('./components/simulations/Class9WorkEnergySim').then((m) => ({
    default: m.Class9WorkEnergySim,
  })),
);
const LazyClass9SoundSim = lazy(() =>
  import('./components/simulations/Class9SoundSim').then((m) => ({
    default: m.Class9SoundSim,
  })),
);
const LazyClass11DimensionsSim = lazy(() =>
  import('./components/simulations/Class11DimensionsSim').then((m) => ({
    default: m.Class11DimensionsSim,
  })),
);
const LazyClass11KinematicsSim = lazy(() =>
  import('./components/simulations/Class11KinematicsSim').then((m) => ({
    default: m.Class11KinematicsSim,
  })),
);
const LazyClass11ProjectileSim = lazy(() =>
  import('./components/simulations/Class11ProjectileSim').then((m) => ({
    default: m.Class11ProjectileSim,
  })),
);
const LazyClass11LawsMotionSim = lazy(() =>
  import('./components/simulations/Class11LawsMotionSim').then((m) => ({
    default: m.Class11LawsMotionSim,
  })),
);
const LazyClass11WorkEnergySim = lazy(() =>
  import('./components/simulations/Class11WorkEnergySim').then((m) => ({
    default: m.Class11WorkEnergySim,
  })),
);
const LazyClass11RotationalSim = lazy(() =>
  import('./components/simulations/Class11RotationalSim').then((m) => ({
    default: m.Class11RotationalSim,
  })),
);
const LazyClass11GravitationSim = lazy(() =>
  import('./components/simulations/Class11GravitationSim').then((m) => ({
    default: m.Class11GravitationSim,
  })),
);
const LazyClass11SolidsSim = lazy(() =>
  import('./components/simulations/Class11SolidsSim').then((m) => ({
    default: m.Class11SolidsSim,
  })),
);
const LazyClass11FluidsSim = lazy(() =>
  import('./components/simulations/Class11FluidsSim').then((m) => ({
    default: m.Class11FluidsSim,
  })),
);
const LazyClass11ThermalSim = lazy(() =>
  import('./components/simulations/Class11ThermalSim').then((m) => ({
    default: m.Class11ThermalSim,
  })),
);
const LazyClass11ThermodynamicsSim = lazy(() =>
  import('./components/simulations/Class11ThermodynamicsSim').then((m) => ({
    default: m.Class11ThermodynamicsSim,
  })),
);
const LazyClass11KineticTheorySim = lazy(() =>
  import('./components/simulations/Class11KineticTheorySim').then((m) => ({
    default: m.Class11KineticTheorySim,
  })),
);
const LazyClass11OscillationsSim = lazy(() =>
  import('./components/simulations/Class11OscillationsSim').then((m) => ({
    default: m.Class11OscillationsSim,
  })),
);
const LazyClass11WavesSim = lazy(() =>
  import('./components/simulations/Class11WavesSim').then((m) => ({
    default: m.Class11WavesSim,
  })),
);
const LazyClass12LensMakerSim = lazy(() =>
  import('./components/simulations/Class12LensMakerSim').then((m) => ({
    default: m.Class12LensMakerSim,
  })),
);
const LazyClass12YDSESim = lazy(() =>
  import('./components/simulations/Class12YDSESim').then((m) => ({
    default: m.Class12YDSESim,
  })),
);
const LazyClass12PhotoelectricSim = lazy(() =>
  import('./components/simulations/Class12PhotoelectricSim').then((m) => ({
    default: m.Class12PhotoelectricSim,
  })),
);

export type { ClassLevel, Curriculum, CurriculumClass };

interface Class11ChapterLabSpec extends Class11OutlineLabMeta {
  renderSim: () => React.ReactNode;
}

const CLASS11_CHAPTER_LABS: Record<number, Class11ChapterLabSpec> = {
  1: {
    badge: 'Class XI Dimensional Studio',
    title: 'Dimensional Analysis & Significant Figures Studio',
    subtitle: 'Build [M L T] formulas interactively, verify equation homogeneity & classify significant digits',
    renderSim: () => <LazyClass11DimensionsSim />,
  },
  2: {
    badge: 'Class XI Kinematics Lab',
    title: 'Calculus Secant-to-Tangent & Kinematics Studio',
    subtitle: 'Watch secants lock onto tangents as Δt → 0, explore x–v–a sync, vertical toss & stopping distance',
    renderSim: () => <LazyClass11KinematicsSim />,
  },
  3: {
    badge: 'Class XI Projectile Studio',
    title: 'Projectile Motion & Vector Parallelogram Studio',
    subtitle: '60 FPS trajectory canvas with live vx/vy/v/g vectors, 90°−θ comparison, strobe & ghost trails',
    renderSim: () => <LazyClass11ProjectileSim />,
  },
  4: {
    badge: 'Class XI Dynamics Lab',
    title: 'FBD, Friction & Banked Road Dynamics Studio',
    subtitle: 'Tilt ramps past angle of repose, inspect live FBD force vectors & test banked curve skid limits',
    renderSim: () => <LazyClass11LawsMotionSim />,
  },
  5: {
    badge: 'Class XI Work & Energy Lab',
    title: 'Variable Spring-Force, Potential Energy Well & 1D Collisions Studio',
    subtitle: 'Explore F_s = -kx shaded work, parabolic U(x) energy well, damping & live 1D elastic/inelastic impacts',
    renderSim: () => <LazyClass11WorkEnergySim />,
  },
  6: {
    badge: 'Class XI Rotational Lab',
    title: 'Torque, Moment of Inertia & Angular Momentum Studio',
    subtitle: 'Explore Principle of Moments, COM crosshair, r⊥ lever arm, L = Iω spin-up & τ = Iα rim race',
    renderSim: () => <LazyClass11RotationalSim />,
  },
  7: {
    badge: 'Class XI Gravitation Lab',
    title: 'Kepler Orbits, Escape Speed & Earth Gravity Profile Studio',
    subtitle: 'Launch circular/elliptical/parabolic/hyperbolic orbits with equal-area Δt wedges & explore g(r) from core to space',
    renderSim: () => <LazyClass11GravitationSim />,
  },
  8: {
    badge: 'Class XI Solids Lab',
    title: 'Tensile Stress–Strain Curve & Elastic Moduli Studio',
    subtitle: 'Pull Mild Steel, Copper, Cast Iron & Rubber through Hooke’s region to fracture, check elastic recovery & compare Steel vs. Rubber',
    renderSim: () => <LazyClass11SolidsSim />,
  },
  9: {
    badge: 'Class XI Fluids Lab',
    title: 'Fluid Dynamics, Efflux, Viscosity & Capillarity Studio',
    subtitle: 'Interactive simulator for Continuity & Bernoulli pressure drop, Torricelli efflux jets, Stokes terminal speed & Capillary meniscus curvature',
    renderSim: () => <LazyClass11FluidsSim />,
  },
  10: {
    badge: 'Class XI Thermal Lab',
    title: 'Phase-Change Heating Curve & Blackbody Radiation Studio',
    subtitle: 'Heat ice (−20°C) through melting & boiling plateaus to steam (130°C) and explore live Wien–Stefan blackbody spectra.',
    renderSim: () => <LazyClass11ThermalSim initialTab="heating" hideHeader={true} />,
  },
  11: {
    badge: 'Class XI Thermodynamics Lab',
    title: 'P–V Indicator Diagram, Piston-Cylinder & First Law Energy Studio',
    subtitle: 'Explore Isobaric, Isochoric, Isothermal & Adiabatic processes with shaded work ΔW, cyclic loop area & ΔU path independence',
    renderSim: () => <LazyClass11ThermodynamicsSim />,
  },
  12: {
    badge: 'Class XI Kinetic Theory Lab',
    title: '2D Kinetic Gas Chamber, Speed Distribution & Mean Free Path Studio',
    subtitle: 'Simulate P–V–T wall impacts, He vs. Ar equipartition speeds, live mean free path zig-zag trails & molecular degrees of freedom f',
    renderSim: () => <LazyClass11KineticTheorySim />,
  },
  13: {
    badge: 'Class XI Oscillations Lab',
    title: 'SHM Reference-Circle Phasor, Energy Well & Pendulum/Springs Studio',
    subtitle: 'Explore UCM projection onto horizontal SHM, π/2 & π x–v–a phase offsets, double-frequency 2ν energy well, g_eff pendulum & series/parallel springs',
    renderSim: () => <LazyClass11OscillationsSim />,
  },
  14: {
    badge: 'Class XI Waves Lab',
    title: 'Standing Waves, Organ Pipes & Live Acoustic Beats Studio',
    subtitle: 'Explore Stretched String, Open/Closed Pipe normal modes, travelling wave decomposition, live Web Audio beats & rigid vs. free reflection',
    renderSim: () => <LazyClass11WavesSim />,
  },
};

export const DB_STORAGE_KEY = 'physics_core_db_v43';
export const TOP25_STORAGE_KEY = 'physics_core_top25_revised';

export {
  CBSE_CLASS11_UNIT_WEIGHTAGE,
  CBSE_CLASS12_UNIT_WEIGHTAGE,
  getEntryPyqTagFallback as getEntryPyqTag,
};

export interface Top25DerivationSpec {
  rank: number;
  id: string;
  title: string;
  chapterLabel: string;
  chapterNum: number;
  marksType: '5M' | '3M';
  pyqBadge: string;
  entryIds: string[];
}

/* ==========================================================================
   1. CROSS-CHAPTER TOP 25 MOST REPEATED CBSE BOARD DERIVATIONS (ZERO DUPLICATION)
   ========================================================================== */
export const TOP_25_BOARD_DERIVATIONS: Top25DerivationSpec[] = [
  {
    rank: 1,
    id: 'top25-1',
    title: 'Electric Field on the Axial Line & Equatorial Plane of an Electric Dipole',
    chapterLabel: 'Ch 1: Electric Charges and Fields',
    chapterNum: 1,
    marksType: '5M',
    pyqBadge: 'CBSE 5M • Repeated 7× (2024, 2023, 2022, 2020)',
    entryIds: ['xii-1-der-2', 'xii-1-der-3'],
  },
  {
    rank: 2,
    id: 'top25-2',
    title: "Gauss's Law Applications: Infinite Linear Charge, Plane Sheet & Thin Spherical Shell",
    chapterLabel: 'Ch 1: Electric Charges and Fields',
    chapterNum: 1,
    marksType: '5M',
    pyqBadge: 'CBSE 5M • Repeated 8× (2024, 2023, 2022, 2021)',
    entryIds: ['xii-1-der-6', 'xii-1-der-7', 'xii-1-der-8'],
  },
  {
    rank: 3,
    id: 'top25-3',
    title: 'Electrostatic Potential due to an Electric Dipole & Potential Energy ($U = -\\vec{p}\\cdot\\vec{E}$) in a Uniform Field',
    chapterLabel: 'Ch 2: Electrostatic Potential and Capacitance',
    chapterNum: 2,
    marksType: '5M',
    pyqBadge: 'CBSE 5M • Repeated 6× (2024, 2023, 2020, 2019)',
    entryIds: ['xii-2-der-2', 'xii-2-der-4'],
  },
  {
    rank: 4,
    id: 'top25-4',
    title: 'Capacitance of a Parallel Plate Capacitor with a Partially Filled Dielectric Slab ($t < d$)',
    chapterLabel: 'Ch 2: Electrostatic Potential and Capacitance',
    chapterNum: 2,
    marksType: '5M',
    pyqBadge: 'CBSE 5M • Repeated 6× (2024, 2023, 2021, 2019)',
    entryIds: ['xii-2-der-6'],
  },
  {
    rank: 5,
    id: 'top25-5',
    title: "Drift Velocity & Electric Current Relation ($I = nAe v_d$) and Vector Form of Ohm's Law ($\\vec{J} = \\sigma\\vec{E}$)",
    chapterLabel: 'Ch 3: Current Electricity',
    chapterNum: 3,
    marksType: '3M',
    pyqBadge: 'CBSE 3M • Repeated 6× (2024, 2023, 2021, 2020)',
    entryIds: ['xii-3-der-1', 'xii-3-der-2'],
  },
  {
    rank: 6,
    id: 'top25-6',
    title: 'Equivalent EMF & Internal Resistance of Cells in Series and Parallel Combination',
    chapterLabel: 'Ch 3: Current Electricity',
    chapterNum: 3,
    marksType: '5M',
    pyqBadge: 'CBSE 5M • Repeated 6× (2024, 2023, 2022, 2020)',
    entryIds: ['xii-3-der-4'],
  },
  {
    rank: 7,
    id: 'top25-7',
    title: "Wheatstone Bridge Balanced Condition ($\\frac{P}{Q} = \\frac{R}{S}$) Using Kirchhoff's Laws",
    chapterLabel: 'Ch 3: Current Electricity',
    chapterNum: 3,
    marksType: '3M',
    pyqBadge: 'CBSE 3M • Repeated 7× (2024, 2023, 2022, 2019)',
    entryIds: ['xii-3-der-5'],
  },
  {
    rank: 8,
    id: 'top25-8',
    title: 'Biot–Savart Law Application: Magnetic Field on the Axis of a Circular Current Loop',
    chapterLabel: 'Ch 4: Moving Charges and Magnetism',
    chapterNum: 4,
    marksType: '5M',
    pyqBadge: 'CBSE 5M • Repeated 7× (2024, 2023, 2022, 2020)',
    entryIds: ['xii-4-der-4'],
  },
  {
    rank: 9,
    id: 'top25-9',
    title: 'Force per Unit Length Between Two Parallel Current-Carrying Conductors & Definition of 1 Ampere',
    chapterLabel: 'Ch 4: Moving Charges and Magnetism',
    chapterNum: 4,
    marksType: '5M',
    pyqBadge: 'CBSE 5M • Repeated 7× (2024, 2023, 2021, 2019)',
    entryIds: ['xii-4-der-6'],
  },
  {
    rank: 10,
    id: 'top25-10',
    title: 'Moving Coil Galvanometer: Principle, Radial Magnetic Field, Sensitivity & Ammeter/Voltmeter Conversion',
    chapterLabel: 'Ch 4: Moving Charges and Magnetism',
    chapterNum: 4,
    marksType: '5M',
    pyqBadge: 'CBSE 5M • Repeated 6× (2024, 2023, 2022, 2020)',
    entryIds: ['xii-4-der-8'],
  },
  {
    rank: 11,
    id: 'top25-11',
    title: 'Bar Magnet as an Equivalent Solenoid — Far-Field Axial Magnetic Field Derivation',
    chapterLabel: 'Ch 5: Magnetism and Matter',
    chapterNum: 5,
    marksType: '3M',
    pyqBadge: 'CBSE 3M • Repeated 5× (2024, 2022, 2020, 2019)',
    entryIds: ['xii-5-der-1'],
  },
  {
    rank: 12,
    id: 'top25-12',
    title: 'Motional EMF ($\varepsilon = Blv$) Across a Moving Conductor, Lorentz Force & Power Dissipated',
    chapterLabel: 'Ch 6: Electromagnetic Induction',
    chapterNum: 6,
    marksType: '3M',
    pyqBadge: 'CBSE 3M • Repeated 6× (2024, 2023, 2022, 2019)',
    entryIds: ['xii-6-der-2'],
  },
  {
    rank: 13,
    id: 'top25-13',
    title: 'Mutual Inductance of Two Long Coaxial Solenoids ($M_{12} = M_{21} = \\mu_0 n_1 n_2 \\pi r_1^2 l$)',
    chapterLabel: 'Ch 6: Electromagnetic Induction',
    chapterNum: 6,
    marksType: '3M',
    pyqBadge: 'CBSE 3M • Repeated 6× (2024, 2023, 2021, 2019)',
    entryIds: ['xii-6-der-6'],
  },
  {
    rank: 14,
    id: 'top25-14',
    title: 'AC Generator: Principle, Construction, Working & Sinusoidal Induced EMF ($\\varepsilon = \\varepsilon_0\\sin\\omega t$)',
    chapterLabel: 'Ch 6: Electromagnetic Induction',
    chapterNum: 6,
    marksType: '5M',
    pyqBadge: 'CBSE 5M • Repeated 7× (2024, 2023, 2022, 2020)',
    entryIds: ['xii-6-der-7'],
  },
  {
    rank: 15,
    id: 'top25-15',
    title: 'Series LCR Circuit: Phasor Diagram, Impedance $Z$, Phase Angle $\\phi$ & Resonance ($\\omega_0 = \\frac{1}{\\sqrt{LC}}$)',
    chapterLabel: 'Ch 7: Alternating Current',
    chapterNum: 7,
    marksType: '5M',
    pyqBadge: 'CBSE 5M • Repeated 8× (2024, 2023, 2022, 2021)',
    entryIds: ['xii-7-der-5', 'xii-7-der-6'],
  },
  {
    rank: 16,
    id: 'top25-16',
    title: 'Transformer: Principle, Step-Up/Step-Down Turns Ratio & Core/Copper Energy Losses',
    chapterLabel: 'Ch 7: Alternating Current',
    chapterNum: 7,
    marksType: '5M',
    pyqBadge: 'CBSE 5M • Repeated 7× (2024, 2023, 2022, 2020)',
    entryIds: ['xii-7-der-8'],
  },
  {
    rank: 17,
    id: 'top25-17',
    title: 'Displacement Current ($I_d = \\varepsilon_0\\frac{d\\Phi_E}{dt}$) & Complete Ampere–Maxwell Law',
    chapterLabel: 'Ch 8: Electromagnetic Waves',
    chapterNum: 8,
    marksType: '3M',
    pyqBadge: 'CBSE 3M • Repeated 5× (2024, 2023, 2021, 2019)',
    entryIds: ['xii-8-der-1'],
  },
  {
    rank: 18,
    id: 'top25-18',
    title: 'Mirror Formula ($\\frac{1}{v} + \\frac{1}{u} = \\frac{1}{f}$), $f = R/2$ & Linear Magnification for a Concave Spherical Mirror',
    chapterLabel: 'Ch 9: Ray Optics and Optical Instruments',
    chapterNum: 9,
    marksType: '3M',
    pyqBadge: 'CBSE 3M • Repeated 6× (2024, 2023, 2022, 2019)',
    entryIds: ['xii-9-der-1'],
  },
  {
    rank: 19,
    id: 'top25-19',
    title: "Refraction at a Convex Spherical Surface ($\\frac{n_2}{v} - \\frac{n_1}{u} = \\frac{n_2 - n_1}{R}$) & Lens Maker's Formula",
    chapterLabel: 'Ch 9: Ray Optics and Optical Instruments',
    chapterNum: 9,
    marksType: '5M',
    pyqBadge: 'CBSE 5M • Repeated 8× (2024, 2023, 2022, 2021)',
    entryIds: ['xii-9-der-3', 'xii-9-der-4'],
  },
  {
    rank: 20,
    id: 'top25-20',
    title: 'Refraction Through a Triangular Glass Prism ($\\delta = i + e - A$) & Prism Formula',
    chapterLabel: 'Ch 9: Ray Optics and Optical Instruments',
    chapterNum: 9,
    marksType: '5M',
    pyqBadge: 'CBSE 5M • Repeated 7× (2024, 2023, 2021, 2020)',
    entryIds: ['xii-9-der-6'],
  },
  {
    rank: 21,
    id: 'top25-21',
    title: 'Compound Microscope & Astronomical Telescope: Ray Diagrams and Magnifying Power ($D$ & $\\infty$)',
    chapterLabel: 'Ch 9: Ray Optics and Optical Instruments',
    chapterNum: 9,
    marksType: '5M',
    pyqBadge: 'CBSE 5M • Repeated 8× (2024, 2023, 2022, 2020)',
    entryIds: ['xii-9-der-8', 'xii-9-der-9'],
  },
  {
    rank: 22,
    id: 'top25-22',
    title: "Huygens' Wavefront Principle: Verification of Snell's Law of Refraction & Law of Reflection",
    chapterLabel: 'Ch 10: Wave Optics',
    chapterNum: 10,
    marksType: '3M',
    pyqBadge: 'CBSE 3M • Repeated 7× (2024, 2023, 2022, 2021)',
    entryIds: ['xii-10-der-2', 'xii-10-der-3'],
  },
  {
    rank: 23,
    id: 'top25-23',
    title: "Young's Double-Slit Experiment (YDSE Fringe Width $\\beta = \\frac{\\lambda D}{d}$) & Single-Slit Diffraction Central Maximum",
    chapterLabel: 'Ch 10: Wave Optics',
    chapterNum: 10,
    marksType: '5M',
    pyqBadge: 'CBSE 5M • Repeated 7× (2024, 2023, 2022, 2020)',
    entryIds: ['xii-10-der-5', 'xii-10-der-6'],
  },
  {
    rank: 24,
    id: 'top25-24',
    title: "Einstein's Photoelectric Equation ($K_{\\max} = h\\nu - \\phi_0$) & Bohr's H-Atom Quantised Radius/Energy ($E_n = -\\frac{13.6}{n^2}\\text{ eV}$)",
    chapterLabel: 'Ch 11 & 12: Dual Nature & Atoms',
    chapterNum: 12,
    marksType: '3M',
    pyqBadge: 'CBSE 3M • Repeated 7× (2024, 2023, 2022, 2021)',
    entryIds: ['xii-11-der-3', 'xii-12-der-3', 'xii-12-der-4'],
  },
  {
    rank: 25,
    id: 'top25-25',
    title: 'Nuclear Matter Density Constancy ($\\rho = \\frac{3m}{4\\pi R_0^3}$) & $p$-$n$ Junction Diode as Half-Wave and Full-Wave Rectifier',
    chapterLabel: 'Ch 13 & 14: Nuclei & Semiconductor Electronics',
    chapterNum: 14,
    marksType: '5M',
    pyqBadge: 'CBSE 5M • Repeated 8× (2024, 2023, 2022, 2021)',
    entryIds: ['xii-13-der-1', 'xii-14-der-5', 'xii-14-der-6'],
  },
];

/* ==========================================================================
   2. SELF-CONTAINED ACADEMIC CONTENT & TIKZ RENDERER FOR TOP 25 VIEW
   ========================================================================== */
declare global {
  interface Window {
    katex?: {
      renderToString: (tex: string, opts?: Record<string, unknown>) => string;
    };
    marked?: {
      parse: (src: string, opts?: Record<string, unknown>) => string;
    };
    renderMathInElement?: (el: HTMLElement, opts: Record<string, unknown>) => void;
    __TOP25_CONTROLLER_MOUNTED__?: boolean;
    __renderMathInText__?: (text: string, forceFullMath?: boolean) => string;
    __renderPhysicsContentIntoNode__?: (rawContent: string, targetElement: HTMLElement) => void;
    __resolveNoteBlockLabel__?: (opts: {
      explicitLabel?: string;
      blockType?: string;
      category?: string;
      title?: string;
      bodyText?: string;
    }) => string;
    __copyNoteCard__?: (articleEl: HTMLElement) => Promise<boolean>;
    __enhanceSvgVectorLabels__?: (containerEl: HTMLElement) => void;
    __renderStudentPortal__?: () => void;
    __setPortalChapter__?: (
      classLevel?: string,
      chapterNum?: number,
      category?: string,
      targetEntryId?: string,
    ) => void;
    __openFormulaSheetModal__?: (chapterNum?: number, overrideClass?: string | null) => void;
    __requestFormulaSheetModal__?: (chapterNum?: number, overrideClass?: string | null) => void;
    __mergeLoadedClassBundle__?: (bundle: LoadedClassBundle) => void;
    __setClassLoadingState__?: (classKey: string, isLoading: boolean) => void;
    __isClassDataLoaded__?: (classId?: string | null) => boolean;
    __ensureClassDataLoaded__?: (classId: string) => Promise<void>;
    __ensureAllClassesLoaded__?: () => Promise<void>;
    __activateTop25Mode__?: () => void;
    __exitTop25Mode__?: () => void;
    __updateTop25Visibility__?: () => void;
    __onTop25ModeChange__?: (active: boolean) => void;
    __getActiveNoteTopics__?: () => Array<{ id: string; title: string }>;
    __getClass11OutlineSections__?: () => Array<{ id: string; title: string }>;
    __selectClass11OutlineSection__?: (entryId: string) => void;
    __getChapterMcqCount__?: (classLevel: string, chapterNum: number) => number;
    __openStudySidebarDrawer__?: () => void;
    __closeStudySidebarDrawer__?: () => void;
    __toggleStudySidebarDrawer__?: () => void;
    __exitFullScreenReader__?: () => void;
    __getPortalState__?: () => {
      activeClass: string;
      activeChapter: number;
      activeCategory: string;
      activeView: string;
      focusedEntryId?: string | null;
    };
  }
}

export function isClass12Curriculum(selectedClass?: string | null): boolean {
  return selectedClass === 'XII' || selectedClass === 'Class XII';
}

function escapeHtml(str: string): string {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

const GREEK_UNICODE_TO_LATEX: Record<string, string> = {
  α: '\\alpha',
  β: '\\beta',
  γ: '\\gamma',
  Γ: '\\Gamma',
  δ: '\\delta',
  Δ: '\\Delta',
  ε: '\\varepsilon',
  θ: '\\theta',
  Θ: '\\Theta',
  λ: '\\lambda',
  Λ: '\\Lambda',
  μ: '\\mu',
  ν: '\\nu',
  π: '\\pi',
  ρ: '\\rho',
  σ: '\\sigma',
  Σ: '\\Sigma',
  τ: '\\tau',
  φ: '\\phi',
  Φ: '\\Phi',
  ω: '\\omega',
  Ω: '\\Omega',
};

const BARE_MATH_COMMANDS_PATTERN =
  /(?<!\\)\b(varepsilon_0|varepsilon|epsilon_0|epsilon|varphi|omega_0|omega|Omega|alpha|beta|gamma|Gamma|delta|Delta|theta|Theta|lambda|Lambda|sigma|Sigma|Phi_B|Phi_E|Phi|phi_0|phi|mu_0|mu_r|mu|nu_0|nu|rho|tau|pi|eta|zeta|chi|psi|Psi|infty|approx|propto|implies|iff|langle|rangle|otimes|odot|oplus|perp|parallel|angle|triangle|times|cdot|pm|mp|leq|geq|neq|ll|gg|sim|simeq|equiv|oint|int|sum|prod|partial|nabla|hbar|sqrt|frac|vec|hat|bar|overline|underline|tilde|dot|ddot|boxed|sin|cos|tan|cot|sec|csc|ln|log|exp|min|max|lim)(?![a-zA-Z])/g;

function healBareCommandsInsideMath(mathExpr: string): string {
  if (!mathExpr) return '';
  let expr = mathExpr;

  // Convert Unicode combining vector arrow (U+20D7) or hollow box (U+25AF) inside math into \vec{...}
  expr = expr.replace(/([A-Za-z\u0391-\u03C9])\s*[\u20D7\u25AF]/g, (_, base: string) => {
    const mapped = GREEK_UNICODE_TO_LATEX[base] || base;
    return `\\vec{${mapped}}`;
  });
  expr = expr.replace(/([A-Za-z\u0391-\u03C9])\s*\u0302/g, (_, base: string) => {
    const mapped = GREEK_UNICODE_TO_LATEX[base] || base;
    return `\\hat{${mapped}}`;
  });

  // Protect \text{...}, \mathrm{...}, \mathbf{...}, \mathcal{...} blocks before restoring bare commands
  const textSlots: string[] = [];
  expr = expr.replace(/\\(?:text|mathrm|mathbf|mathcal)\s*\{[^{}]*\}/g, (m) => {
    const id = `@@TXT_SLOT_${textSlots.length}@@`;
    textSlots.push(m);
    return id;
  });

  // Fix degree symbol variations without ever consuming a following outer closing brace '}':
  expr = expr
    .replace(/\\?\^\s*\{\s*\\?circ\s*\}/g, '^{\\circ}')
    .replace(/\^\{\\circ(?!\})/g, '^{\\circ}')
    .replace(/\\?\^\s*\\?circ\b/g, '^{\\circ}')
    .replace(/°/g, '^{\\circ}');

  // Fix digit immediately followed by bare Greek/math token e.g. 2pi -> 2\pi, 4pi -> 4\pi
  expr = expr.replace(
    /(\d)(pi|omega|theta|phi|alpha|beta|gamma|lambda|nu|tau|mu|varepsilon|sigma|Delta|Phi)\b/g,
    '$1\\$2'
  );

  // Restore bare LaTeX commands where single backslash was stripped
  expr = expr.replace(BARE_MATH_COMMANDS_PATTERN, '\\$1');

  // Restore protected \text{...} blocks
  expr = expr.replace(/@@TXT_SLOT_(\d+)@@/g, (_, idx) => textSlots[Number(idx)] || '');
  return expr;
}

/**
 * Auto-heals JavaScript string-escape corruption where single backslashes in TS strings
 * (\vec, \frac, \theta, \tau, \beta, \nabla, \circ, \pi, etc.) became control characters
 * (\x0B, \x0C, \x09, \x08, \x0A, \x0D) or stripped backslashes.
 */
export function healCorruptedLatex(input: string): string {
  if (!input) return '';
  let s = String(input);

  // 1. Restore control characters produced by single backslashes in JS/TS string literals
  // \v (\x0B) -> \vec, \varepsilon, \varphi, \vdash
  s = s
    .replace(/\x0Bec\b/g, '\\vec')
    .replace(/\x0Bvarepsilon/g, '\\varepsilon')
    .replace(/\x0Bvarphi/g, '\\varphi')
    .replace(/\x0Bdash/g, '\\vdash');

  // \f (\x0C) -> \frac, \forall
  s = s.replace(/\x0Crac\b/g, '\\frac').replace(/\x0Corall\b/g, '\\forall');

  // \t (\x09) -> \theta, \tau, \times, \text, \tan, \to, \tilde, \triangle, \top, \therefore
  s = s
    .replace(/\x09heta/g, '\\theta')
    .replace(/\x09au/g, '\\tau')
    .replace(/\x09imes/g, '\\times')
    .replace(/\x09ext/g, '\\text')
    .replace(/\x09an\b/g, '\\tan')
    .replace(/\x09o\b/g, '\\to')
    .replace(/\x09ilde/g, '\\tilde')
    .replace(/\x09riangle/g, '\\triangle')
    .replace(/\x09op\b/g, '\\top')
    .replace(/\x09herefore/g, '\\therefore');

  // \b (\x08) -> \beta, \begin, \bar, \bullet, \bull, \big, \bigg, \boxed
  s = s
    .replace(/\x08eta/g, '\\beta')
    .replace(/\x08egin/g, '\\begin')
    .replace(/\x08ar\b/g, '\\bar')
    .replace(/\x08ullet/g, '\\bullet')
    .replace(/\x08ull\b/g, '\\bull')
    .replace(/\x08igg\b/g, '\\bigg')
    .replace(/\x08ig\b/g, '\\big')
    .replace(/\x08oxed/g, '\\boxed');

  // \n (\x0A) when immediately followed by abla, eq, u_0, u_1, u_2, u_3 -> \nabla, \neq, \nu
  s = s
    .replace(/\x0Aabla\b/g, '\\nabla')
    .replace(/\x0Aeq\b/g, '\\neq')
    .replace(/\x0Au(_[0-9a-zA-Z]+|\b(?=\s*[=<>+\-*/^$)]))/g, '\\nu$1');

  // \r (\x0D) when followed by ho, ight, ightarrow -> \rho, \right, \rightarrow
  s = s
    .replace(/\x0Dightarrow/g, '\\rightarrow')
    .replace(/\x0Dight/g, '\\right')
    .replace(/\x0Dho\b/g, '\\rho');

  // 2. Fix \^circ, ^circ, or ^{\circ (missing '}') without consuming an outer closing brace '}'
  s = s
    .replace(/\\?\^\s*\{\s*\\?circ\s*\}/g, '^{\\circ}')
    .replace(/\^\{\\circ(?!\})/g, '^{\\circ}')
    .replace(/\\?\^\s*\\?circ\b/g, '^{\\circ}');

  // 3. Heal bare commands inside $$...$$, \[...\], $...$, and \(...\) math blocks
  s = s.replace(/\$\$([\s\S]+?)\$\$/g, (_, expr: string) => `$$${healBareCommandsInsideMath(expr)}$$`);
  s = s.replace(/\\\[([\s\S]+?)\\\]/g, (_, expr: string) => `\\[${healBareCommandsInsideMath(expr)}\\]`);
  s = s.replace(/\$([^$\n]+?)\$/g, (_, expr: string) => `$${healBareCommandsInsideMath(expr)}$`);
  s = s.replace(/\\\(([\s\S]+?)\\\)/g, (_, expr: string) => `\\(${healBareCommandsInsideMath(expr)}\\)`);

  return s;
}

/**
 * Sanitizes figure captions and prose outside <svg> so that:
 * - Duplicate "Figure: Figure" prefixes are collapsed cleanly to "Figure"
 * - Broken Unicode combining vector arrows (V\u20d7_R, V\u20d7_L, V\u20d7_C, V\u20d7, I\u20d7, E\u20d7, B\u20d7, Φ\u20d7_B, etc.)
 *   are converted into proper KaTeX $\vec{V}_R$, $\vec{V}_L$, $\vec{V}_C$, $\vec{V}$, $\vec{I}$, etc.
 * - Bare caption math expressions like Z = √[R² + (X_C − X_L)²] or bare subscripts V_R, X_C, X_L
 *   are wrapped in proper KaTeX $...$ math.
 */
export function sanitizeCaptionAndVectorText(rawText: string, isCaption = false): string {
  if (!rawText) return '';
  let text = healCorruptedLatex(rawText);

  if (isCaption) {
    text = text.replace(/^(?:\s*Figure:\s*)+(?=Figure\b)/i, '');
  }

  // Protect existing $...$ and $$...$$ blocks while fixing plain-text segments
  const protectedMath: string[] = [];
  const pushProtected = (m: string) => {
    const id = `@@CAP_MATH_${protectedMath.length}@@`;
    protectedMath.push(m);
    return id;
  };

  text = text.replace(/\$\$([\s\S]+?)\$\$/g, pushProtected);
  text = text.replace(/\\\[([\s\S]+?)\\\]/g, pushProtected);
  text = text.replace(/\$([^$\n]+?)\$/g, pushProtected);
  text = text.replace(/\\\(([\s\S]+?)\\\)/g, pushProtected);

  // 1. Convert bare impedance / square-root expressions e.g. Z = √[R² + (X_C − X_L)²] or √(2meV)
  text = text.replace(
    /Z\s*=\s*(?:√|\\sqrt)\s*\[\s*R(?:²|\^2)\s*\+\s*\(\s*(X_[CL])\s*[−-]\s*(X_[CL])\s*\)(?:²|\^2)\s*\]/g,
    (_, a: string, b: string) => pushProtected(`$Z = \\sqrt{R^2 + (${a} - ${b})^2}$`)
  );
  text = text.replace(/√\s*\[([^\]]+)\]/g, (_, inner: string) => {
    const norm = inner
      .replace(/²/g, '^2')
      .replace(/³/g, '^3')
      .replace(/−/g, '-');
    return pushProtected(`$\\sqrt{${norm}}$`);
  });
  text = text.replace(/√\s*\(([^)]+)\)/g, (_, inner: string) => {
    const norm = inner
      .replace(/²/g, '^2')
      .replace(/³/g, '^3')
      .replace(/−/g, '-');
    return pushProtected(`$\\sqrt{${norm}}$`);
  });

  // 2. Replace Unicode combining vector arrow (\u20D7 or hollow box \u25AF) and optional subscript/superscript in plain text
  const subUnicodeMap: Record<string, string> = {
    '₀': '0',
    '₁': '1',
    '₂': '2',
    '₃': '3',
    '₄': '4',
    'ₑ': 'e',
    'ᵣ': 'r',
    'ₓ': 'x',
  };
  text = text.replace(
    /([A-Za-z\u0391-\u03C9])\s*[\u20D7\u25AF](?:_(\{[^{}]+\}|[A-Za-z0-9,+-]+)|([₀-₉ₑᵣₓ]+))?(?:\^(\{[^{}]+\}|[A-Za-z0-9,+-]+))?/g,
    (_, base: string, sub1?: string, subUni?: string, sup?: string) => {
      const latexBase = GREEK_UNICODE_TO_LATEX[base] || base;
      let subPart = '';
      if (sub1) {
        const cleanSub = sub1.replace(/^\{|\}$/g, '');
        subPart = cleanSub.length === 1 ? `_${cleanSub}` : `_{${cleanSub}}`;
      } else if (subUni) {
        const mappedSub = subUni
          .split('')
          .map((c) => subUnicodeMap[c] || c)
          .join('');
        subPart = mappedSub.length === 1 ? `_${mappedSub}` : `_{${mappedSub}}`;
      }
      let supPart = '';
      if (sup) {
        const cleanSup = sup.replace(/^\{|\}$/g, '');
        supPart = cleanSup.length === 1 ? `^${cleanSup}` : `^{${cleanSup}}`;
      }
      return pushProtected(`$\\vec{${latexBase}}${subPart}${supPart}$`);
    }
  );

  // 3. Wrap any remaining bare subscripted physics tokens (like V_R, V_L, V_C, X_L, X_C, I_rms, f_o, f_e, μ_r, Φ_B, δ_m)
  text = text.replace(
    /(?<![A-Za-z_@\\])((?:d|Δ)?[A-Za-z\u0391-\u03C9ϕϵ])_(\{[^{}]+\}|[A-Za-z0-9\u0391-\u03C9ϕϵ,+-]+)(?:\^(\{[^{}]+\}|[A-Za-z0-9,+-]+))?(?![A-Za-z0-9_@])/g,
    (_, base: string, sub: string, sup?: string) => {
      const latexBase = Array.from(base)
        .map((c) => GREEK_UNICODE_TO_LATEX[c] || c)
        .join(' ');
      const cleanSub = sub.replace(/^\{|\}$/g, '');
      const latexSub = Array.from(cleanSub)
        .map((c) => GREEK_UNICODE_TO_LATEX[c] || c)
        .join(' ');
      const subStr = latexSub.length === 1 ? `_${latexSub}` : `_{${latexSub}}`;
      const cleanSup = sup ? sup.replace(/^\{|\}$/g, '') : '';
      const supStr = cleanSup ? (cleanSup.length === 1 ? `^${cleanSup}` : `^{${cleanSup}}`) : '';
      return pushProtected(`$${latexBase}${subStr}${supStr}$`);
    }
  );

  text = text.replace(/@@CAP_MATH_(\d+)@@/g, (_, idx) => protectedMath[Number(idx)] || '');
  return text;
}

registerDataNormalizers({
  sanitizeText: sanitizeCaptionAndVectorText,
  healLatex: healCorruptedLatex,
});

function clearLegacyDbKeysOnce() {
  try {
    if (typeof localStorage !== 'undefined') {
      // Clear legacy cached keys so index.html and App.tsx reload freshly healed entries
      localStorage.removeItem('physics_core_db_v15');
      localStorage.removeItem('physics_core_db_v16');
      localStorage.removeItem('physics_core_db_v17');
      localStorage.removeItem('physics_core_db_v22');
      localStorage.removeItem('physics_core_db_v23');
      localStorage.removeItem('physics_core_db_v24');
      localStorage.removeItem('physics_core_db_v25');
      localStorage.removeItem('physics_core_db_v26');
      localStorage.removeItem('physics_core_db_v27');
      localStorage.removeItem('physics_core_db_v28');
      localStorage.removeItem('physics_core_db_v29');
      localStorage.removeItem('physics_core_db_v30');
      localStorage.removeItem('physics_core_db_v31');
      localStorage.removeItem('physics_core_db_v32');
      localStorage.removeItem('physics_core_db_v33');
      localStorage.removeItem('physics_core_db_v34');
      localStorage.removeItem('physics_core_db_v35');
      localStorage.removeItem('physics_core_db_v36');
    localStorage.removeItem('physics_core_db_v37');
    localStorage.removeItem('physics_core_db_v38');
    localStorage.removeItem('physics_core_db_v39');
    localStorage.removeItem('physics_core_db_v40');
    localStorage.removeItem('physics_core_db_v41');
    localStorage.removeItem('physics_core_db_v42');
    }
  } catch (_) {
    // ignore initialization errors
  }
}

clearLegacyDbKeysOnce();

/**
 * Repairs unclosed `\^{\circ` and automatically balances any unclosed `{` or stray `}` braces
 * inside a LaTeX math string before passing it to `katex.renderToString`, preventing red KaTeX errors.
 */
function balanceBracesInMath(tex: string): string {
  let s = tex.replace(/\^\{\\circ(?!\})/g, '^{\\circ}');
  // Auto-heal unescaped & inside \text{...} to prevent KaTeX syntax error
  s = s.replace(/\\text\{([^{}]*?)&([^{}]*?)\}/g, '\\text{$1\\&$2}');
  let depth = 0;
  let out = '';
  for (let i = 0; i < s.length; i++) {
    const ch = s[i];
    const prev = i > 0 ? s[i - 1] : '';
    if (ch === '{' && prev !== '\\') {
      depth++;
      out += ch;
    } else if (ch === '}' && prev !== '\\') {
      if (depth > 0) {
        depth--;
        out += ch;
      }
    } else {
      out += ch;
    }
  }
  while (depth > 0) {
    out += '}';
    depth--;
  }
  return out;
}

function decodeHtmlEntitiesInMath(tex: string): string {
  return tex
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&amp;/g, '&');
}

function renderLatexWithKatex(tex: string, displayMode: boolean): string {
  const decoded = decodeHtmlEntitiesInMath(String(tex || '').trim());
  let cleaned = balanceBracesInMath(healBareCommandsInsideMath(healCorruptedLatex(decoded)));
  cleaned = cleaned
    .replace(/^\$+|\$+$/g, '')
    .replace(/(\\[,;:! ]|\\quad|\\qquad)\s*\^/g, '$1{}^')
    .trim();
  if (!cleaned) return '';
  if (typeof window !== 'undefined' && window.katex && typeof window.katex.renderToString === 'function') {
    try {
      return window.katex.renderToString(cleaned, {
        throwOnError: false,
        displayMode,
        output: 'html',
        strict: false,
      });
    } catch (_) {
      // Fall through to clean formatted fallback if KaTeX throws
    }
  }
  return `<span class="${displayMode ? 'block my-2 text-center font-serif italic' : 'font-serif italic'}">${escapeHtml(
    formatSvgMathLabel(cleaned)
  )}</span>`;
}

// Regex matching stray bare LaTeX expressions that might appear outside $...$ delimiters (including nested braces or unclosed \vec{X)
const BARE_LATEX_REGEX =
  /(\\(?:vec|hat|bar|overline|underline|tilde|dot|ddot)\s*\{(?:[^{}]|\{[^{}]*\})+\}|\\(?:vec|hat|bar|tilde|dot|ddot)\s*\{[A-Za-z0-9\\]+|\\frac\s*\{(?:[^{}]|\{[^{}]*\})+\}\s*\{(?:[^{}]|\{[^{}]*\})+\}|\\sqrt\s*(?:\[[^\]]+\])?\s*\{(?:[^{}]|\{[^{}]*\})+\}|\\(?:text|mathrm|mathbf|mathcal)\s*\{(?:[^{}]|\{[^{}]*\})+\}|\\(?:varepsilon_0|varepsilon|epsilon_0|epsilon|mu_0|mu_r|mu|Phi_B|Phi_E|Phi|phi_0|phi|varphi|alpha|beta|gamma|Gamma|delta|Delta|theta|Theta|lambda|Lambda|omega_0|omega|Omega|sigma|Sigma|tau|pi|nu_0|nu|rho|chi|psi|Psi|eta|zeta|kappa|ell|hbar|infty|propto|approx|neq|ne|leq|le|geq|ge|times|cdot|pm|mp|parallel|perp|to|rightarrow|leftarrow|leftrightarrow|Rightarrow|implies|oint|int|sum|prod|partial|nabla)(?:\s*[_^]\s*(?:\{(?:[^{}]|\{[^{}]*\})+\}|[a-zA-Z0-9+-]+))*|[A-Za-z0-9]+(?:\s*[_^]\s*\{(?:[^{}]|\{[^{}]*\})+\}|\s*_\s*[a-zA-Z0-9]+)(?:\s*[_^]\s*(?:\{(?:[^{}]|\{[^{}]*\})+\}|[a-zA-Z0-9+-]+))*)/g;

function renderBareLatexInPlainSegment(plainText: string): string {
  if (!plainText) return '';
  const withoutStrayDollars = plainText.replace(/\$/g, '');
  if (!withoutStrayDollars.includes('\\') && !/[_^]/.test(withoutStrayDollars)) {
    return escapeHtml(withoutStrayDollars);
  }

  let result = '';
  let lastIndex = 0;
  BARE_LATEX_REGEX.lastIndex = 0;
  let match: RegExpExecArray | null;

  while ((match = BARE_LATEX_REGEX.exec(withoutStrayDollars)) !== null) {
    const latexToken = match[0];
    if (latexToken.length === 0) {
      BARE_LATEX_REGEX.lastIndex++;
      continue;
    }
    if (match.index > lastIndex) {
      result += escapeHtml(withoutStrayDollars.slice(lastIndex, match.index));
    }
    result += renderLatexWithKatex(latexToken, false);
    lastIndex = match.index + latexToken.length;
    if (BARE_LATEX_REGEX.lastIndex <= match.index) {
      BARE_LATEX_REGEX.lastIndex = match.index + 1;
    }
  }

  if (lastIndex < withoutStrayDollars.length) {
    result += escapeHtml(withoutStrayDollars.slice(lastIndex));
  }

  return result;
}

/**
 * Universal helper that parses and renders all inline math ($...$ and \(...\))
 * and display math ($$...$$ and \[...\]) using katex.renderToString(..., { throwOnError: false, displayMode, output: 'html' }),
 * while also auto-healing control character corruption (\vec, \frac, \theta, \tau, \beta, etc.),
 * converting broken Unicode vector arrows (\u20d7 / ▯), and rendering any stray bare LaTeX commands.
 * Never re-processes already-rendered KaTeX HTML.
 */
const CHAPTER_MCQ_LOADERS: Record<
  string,
  { count: number; load: () => Promise<ChapterMcqItem[]> }
> = {
  'XI-8': {
    count: 20,
    load: () => import('./data/class11_ch8_mcqs').then((m) => m.CLASS11_CH8_MCQS),
  },
  'XI-10': {
    count: 20,
    load: () => import('./data/class11_ch10_mcqs').then((m) => m.CLASS11_CH10_MCQS),
  },
  'XII-11': {
    count: 20,
    load: () => import('./data/class12_ch11_mcqs').then((m) => m.CLASS12_CH11_MCQS),
  },
};

function getChapterMcqKey(classLevel: string, chapterNum: number): string {
  const shortClass = String(classLevel || '').replace(/^Class\s*/i, '').trim().toUpperCase();
  return `${shortClass}-${Number(chapterNum)}`;
}

if (typeof window !== 'undefined') {
  window.__getChapterMcqCount__ = (classLevel: string, chapterNum: number) =>
    CHAPTER_MCQ_LOADERS[getChapterMcqKey(classLevel, chapterNum)]?.count || 0;
}

export function renderMathInText(text: string, forceFullMath = false): string {
  if (text === null || text === undefined) return '';
  const rawInput = String(text);
  if (!rawInput.trim()) return '';

  // Never re-render strings that already contain rendered KaTeX HTML spans
  if (rawInput.includes('class="katex') || rawInput.includes('katex-html')) {
    return rawInput.replace(/^(\s*)Figure:\s*(?=Figure\b)/i, '$1');
  }

  const raw = sanitizeCaptionAndVectorText(rawInput, /^(\s*Figure\b)/i.test(rawInput));

  const mathPlaceholders: string[] = [];
  const storeMath = (tex: string, displayMode: boolean): string => {
    const html = renderLatexWithKatex(tex, displayMode);
    const token = `@@KATEX_INLINE_TOKEN_${mathPlaceholders.length}@@`;
    mathPlaceholders.push(html);
    return token;
  };

  // 1. Extract display math $$...$$ and \[...\]
  let working = raw.replace(/\$\$([\s\S]+?)\$\$/g, (_, expr) => storeMath(expr, true));
  working = working.replace(/\\\[([\s\S]+?)\\\]/g, (_, expr) => storeMath(expr, true));

  // If a truncated string left an odd unclosed inline '$' containing LaTeX, close it before matching
  const singleDollarMatches = working.match(/\$/g);
  if (singleDollarMatches && singleDollarMatches.length % 2 === 1) {
    working = `${working}$`;
  }

  // 2. Extract inline math $...$ and \(...\)
  working = working.replace(/\$([^$\n]+?)\$/g, (_, expr) => storeMath(expr, false));
  working = working.replace(/\\\(([\s\S]+?)\\\)/g, (_, expr) => storeMath(expr, false));

  // 3. If forceFullMath is requested (e.g. a formula/dimensions cell without $ delimiters) or bare LaTeX/dimensions
  if (mathPlaceholders.length === 0) {
    const trimmed = working.replace(/^\$+|\$+$/g, '').trim();
    const isPureMath =
      forceFullMath ||
      /\\(?:text|frac|cdot|times|Omega|mu|varepsilon|propto|sqrt|vec|hat|bar|theta|lambda|pi|alpha|beta|sigma|tau|rho|pm|mp|le|leq|ge|geq|neq)\b/.test(trimmed) ||
      /^\[\s*\\text\{[MLTA]/.test(trimmed) ||
      (trimmed.startsWith('[') && trimmed.endsWith(']') && /\\text|[MLTA]\^/.test(trimmed));
    if (isPureMath && trimmed) {
      return renderLatexWithKatex(trimmed, false);
    }
  }

  // 4. Process non-math segments once for stray bare LaTeX commands and strip any unmatched '$'
  const parts = working.split(/(@@KATEX_INLINE_TOKEN_\d+@@)/g);
  return parts
    .map((part) => {
      const tokenMatch = part.match(/^@@KATEX_INLINE_TOKEN_(\d+)@@$/);
      if (tokenMatch) {
        return mathPlaceholders[Number(tokenMatch[1])] || '';
      }
      return renderBareLatexInPlainSegment(part);
    })
    .join('');
}

if (typeof window !== 'undefined') {
  window.__renderMathInText__ = renderMathInText;
  (window as any).__enhanceDomMathEverywhere__ = enhanceDomMathEverywhere;
}

const TIKZ_COLOR_MAP: Record<string, string> = {
  red: '#dc2626',
  blue: '#2563eb',
  green: '#16a34a',
  emerald: '#059669',
  amber: '#d97706',
  orange: '#ea580c',
  purple: '#7c3aed',
  slate: '#334155',
  gray: '#64748b',
  grey: '#64748b',
  black: '#0f172a',
  white: '#ffffff',
};

function resolveTikzColor(name: string, defaultColor = '#0f172a'): string {
  if (!name) return defaultColor;
  const clean = name.trim().toLowerCase();
  if (TIKZ_COLOR_MAP[clean]) return TIKZ_COLOR_MAP[clean];
  if (clean.startsWith('#')) return clean;
  return defaultColor;
}

const SVG_SUBSCRIPT_MAP: Record<string, string> = {
  '0': '₀',
  '1': '₁',
  '2': '₂',
  '3': '₃',
  '4': '₄',
  '5': '₅',
  '6': '₆',
  '7': '₇',
  '8': '₈',
  '9': '₉',
  '+': '₊',
  '-': '₋',
  '=': '₌',
  a: 'ₐ',
  e: 'ₑ',
  i: 'ᵢ',
  o: 'ₒ',
  r: 'ᵣ',
  u: 'ᵤ',
  v: 'ᵥ',
  x: 'ₓ',
  n: 'ₙ',
  p: 'ₚ',
  s: 'ₛ',
  m: 'ₘ',
  l: 'ₗ',
  t: 'ₜ',
  L: 'ₗ',
  R: 'ᵣ',
};

const SVG_SUPERSCRIPT_MAP: Record<string, string> = {
  '0': '⁰',
  '1': '¹',
  '2': '²',
  '3': '³',
  '4': '⁴',
  '5': '⁵',
  '6': '⁶',
  '7': '⁷',
  '8': '⁸',
  '9': '⁹',
  '+': '⁺',
  '-': '⁻',
  n: 'ⁿ',
};

function formatSvgMathLabel(rawText: string): string {
  if (!rawText) return '';
  let txt = healCorruptedLatex(rawText.trim()).replace(/\$/g, '');
  txt = txt
    .replace(/\\vec\s*\{([^}]+)\}/g, '$1\u20D7')
    .replace(/\\hat\s*\{([^}]+)\}/g, '$1\u0302')
    .replace(/\\overline\s*\{([^}]+)\}/g, '$1')
    .replace(/\\bar\s*\{([^}]+)\}/g, '$1\u0304')
    .replace(/\\varepsilon_0/g, 'ε₀')
    .replace(/\\varepsilon/g, 'ε')
    .replace(/\\epsilon_0/g, 'ε₀')
    .replace(/\\epsilon/g, 'ε')
    .replace(/\\mu_0/g, 'μ₀')
    .replace(/\\partial/g, '∂')
    .replace(/\\nabla/g, '∇')
    .replace(/\\theta/g, 'θ')
    .replace(/\\Theta/g, 'Θ')
    .replace(/\\alpha/g, 'α')
    .replace(/\\beta/g, 'β')
    .replace(/\\gamma/g, 'γ')
    .replace(/\\Gamma/g, 'Γ')
    .replace(/\\lambda/g, 'λ')
    .replace(/\\Lambda/g, 'Λ')
    .replace(/\\sigma/g, 'σ')
    .replace(/\\Sigma/g, 'Σ')
    .replace(/\\Phi/g, 'Φ')
    .replace(/\\phi/g, 'φ')
    .replace(/\\varphi/g, 'φ')
    .replace(/\\Delta/g, 'Δ')
    .replace(/\\delta/g, 'δ')
    .replace(/\\omega/g, 'ω')
    .replace(/\\Omega/g, 'Ω')
    .replace(/\\tau/g, 'τ')
    .replace(/\\rho/g, 'ρ')
    .replace(/\\nu/g, 'ν')
    .replace(/\\eta/g, 'η')
    .replace(/\\pi/g, 'π')
    .replace(/\\mu/g, 'μ')
    .replace(/\\infty/g, '∞')
    .replace(/\\propto/g, '∝')
    .replace(/\\approx/g, '≈')
    .replace(/\\neq|\\ne\b/g, '≠')
    .replace(/\\leq|\\le\b/g, '≤')
    .replace(/\\geq|\\ge\b/g, '≥')
    .replace(/\\pm/g, '±')
    .replace(/\\mp/g, '∓')
    .replace(/\\times/g, '×')
    .replace(/\\cdot/g, '·')
    .replace(/\\perp/g, '⊥')
    .replace(/\\parallel/g, '∥')
    .replace(/\\to\b|\\rightarrow/g, '→')
    .replace(/\\leftarrow/g, '←')
    .replace(/\\Rightarrow|\\implies/g, '⇒')
    .replace(/\\iff/g, '⇔')
    .replace(/\\circ/g, '°')
    .replace(/\\AA\b/g, 'Å')
    .replace(/\\sim\b/g, '∼')
    .replace(/\\ll\b/g, '≪')
    .replace(/\\gg\b/g, '≫')
    .replace(/\\dots|\\cdots/g, '…')
    .replace(/\\sum\b/g, '∑')
    .replace(/\\prod\b/g, '∏')
    .replace(/\\oint\b/g, '∮')
    .replace(/\\int\b/g, '∫')
    .replace(/\\(?:sin|cos|tan|cot|sec|csc|ln|log|exp|lim|max|min)\b/g, (m) => m.slice(1))
    .replace(/\\(?:left|right)\b/g, '')
    .replace(/\\(?:quad|qquad|,|;|!)/g, ' ')
    .replace(/\\\s+/g, ' ')
    .replace(/\\(?:text|mathrm|mathbf|mathcal)\s*\{([^{}]*)\}/g, '$1')
    .replace(/\\sqrt\s*\{([^{}]+)\}/g, '√($1)')
    .replace(/\\binom\s*\{([^{}]+)\}\s*\{([^{}]+)\}/g, 'C($1,$2)')
    .replace(/\\frac\s*\{((?:[^{}]|\{[^{}]*\})+)\}\s*\{((?:[^{}]|\{[^{}]*\})+)\}/g, '($1)/($2)')
    .replace(/\\frac\s*\{((?:[^{}]|\{[^{}]*\})+)\}\s*\{((?:[^{}]|\{[^{}]*\})+)\}/g, '($1)/($2)')
    .replace(/\^\{\s*°\s*\}|\^°/g, '°')
    .replace(/_\{([^{}]+)\}/g, '@@SUB_OPEN@@$1@@BRACE_CLOSE@@')
    .replace(/\^\{([^{}]+)\}/g, '@@SUP_OPEN@@$1@@BRACE_CLOSE@@')
    .replace(/\{|\}/g, '')
    .replace(/@@SUB_OPEN@@/g, '_{')
    .replace(/@@SUP_OPEN@@/g, '^{')
    .replace(/@@BRACE_CLOSE@@/g, '}');
  return txt;
}

interface Pt {
  x: number;
  y: number;
}

interface TikzOpts {
  stroke: string;
  fill: string;
  strokeWidth: number;
  dasharray: string;
  arrowStart: boolean;
  arrowEnd: boolean;
  opacity: number;
  pos: string;
}

function normalizeScientificSvgTag(svgHtml: string): string {
  const cls = 'w-full h-auto max-w-[640px] mx-auto block select-none';
  return svgHtml.replace(/<svg\b([^>]*)>/i, (_, attrs: string) => {
    if (/\bclass\s*=/i.test(attrs)) {
      const updated = attrs.replace(/\bclass\s*=\s*(["'])[^"']*\1/i, `class="${cls}"`);
      return `<svg${updated}>`;
    }
    return `<svg${attrs} class="${cls}">`;
  });
}

function wrapScientificFigureHtml(
  svgHtml: string,
  capInnerHtml: string,
  useScientificCard: boolean
): string {
  if (!useScientificCard) {
    const capHtml = capInnerHtml
      ? `<figcaption class="physics-figcaption" data-math-rendered="true">${capInnerHtml}</figcaption>`
      : '';
    return `<figure class="physics-figure">${svgHtml}${capHtml}</figure>`;
  }
  const styledSvg = normalizeScientificSvgTag(svgHtml);
  const capHtml = capInnerHtml
    ? `<figcaption class="physics-figcaption c12-figcaption text-xs sm:text-sm font-medium text-slate-600 dark:text-slate-400 text-center mt-3" data-math-rendered="true">${capInnerHtml}</figcaption>`
    : '';
  return `<figure class="c12-figure-card rounded-2xl border border-slate-200/80 dark:border-slate-700/80 bg-white dark:bg-slate-900/90 p-4 sm:p-5 my-5 shadow-sm"><div class="bg-white text-slate-900 rounded-xl border border-slate-200/90 p-3 sm:p-4 overflow-hidden">${styledSvg}</div>${capHtml}</figure>`;
}

function compileTikzToSvg(tikzCode: string, captionText: string, useScientificCard = false): string {
  try {
    const coords: Record<string, Pt> = {};
    const commands: Array<Record<string, any>> = [];

    const lines = tikzCode
      .split('\n')
      .map((l) => l.replace(/%.*$/, '').trim())
      .filter(Boolean)
      .join(' ');

    const stmts = lines
      .split(';')
      .map((s) => s.trim())
      .filter(Boolean);

    function parseCoord(token: string): Pt | null {
      const inner = token.trim().replace(/^\(|\)$/g, '').trim();
      if (coords[inner]) return coords[inner];
      if (inner.includes(':')) {
        const [angStr, radStr] = inner.split(':');
        const ang = (parseFloat(angStr) * Math.PI) / 180;
        const rad = parseFloat(radStr);
        if (!isNaN(ang) && !isNaN(rad)) {
          return { x: rad * Math.cos(ang), y: rad * Math.sin(ang) };
        }
      }
      const parts = inner.split(',').map((v) => parseFloat(v.trim()));
      if (parts.length >= 2 && !isNaN(parts[0]) && !isNaN(parts[1])) {
        return { x: parts[0], y: parts[1] };
      }
      return null;
    }

    function parseOptions(optStr?: string): TikzOpts {
      const opts: TikzOpts = {
        stroke: '#0f172a',
        fill: 'none',
        strokeWidth: 1.8,
        dasharray: '',
        arrowStart: false,
        arrowEnd: false,
        opacity: 1,
        pos: '',
      };
      if (!optStr) return opts;
      const tokens = optStr
        .split(',')
        .map((t) => t.trim())
        .filter(Boolean);
      for (const tok of tokens) {
        if (tok === 'thick') opts.strokeWidth = 2.3;
        else if (tok === 'ultra thick') opts.strokeWidth = 3.2;
        else if (tok === 'thin') opts.strokeWidth = 1.1;
        else if (tok === 'dashed') opts.dasharray = '6,4';
        else if (tok === 'dotted') opts.dasharray = '2,3';
        else if (tok === '->') opts.arrowEnd = true;
        else if (tok === '<-') opts.arrowStart = true;
        else if (tok === '<->') {
          opts.arrowStart = true;
          opts.arrowEnd = true;
        } else if (tok.startsWith('fill=')) opts.fill = resolveTikzColor(tok.slice(5), '#cbd5e1');
        else if (tok.startsWith('draw=')) opts.stroke = resolveTikzColor(tok.slice(5), '#0f172a');
        else if (tok.startsWith('color=')) opts.stroke = resolveTikzColor(tok.slice(6), '#0f172a');
        else if (tok.startsWith('opacity=') || tok.startsWith('fill opacity=')) {
          const v = parseFloat(tok.split('=')[1]);
          if (!isNaN(v)) opts.opacity = v;
        } else if (
          [
            'above',
            'below',
            'left',
            'right',
            'above right',
            'above left',
            'below right',
            'below left',
            'midway',
          ].includes(tok)
        ) {
          opts.pos = tok;
        } else if (TIKZ_COLOR_MAP[tok.toLowerCase()]) {
          opts.stroke = TIKZ_COLOR_MAP[tok.toLowerCase()];
        }
      }
      return opts;
    }

    const allPts: Pt[] = [];
    function registerPt(p: Pt | null) {
      if (p) allPts.push(p);
    }

    for (const stmt of stmts) {
      const coordMatch = stmt.match(/^\\coordinate\s*\(([^)]+)\)\s*at\s*\(([^)]+)\)/);
      if (coordMatch) {
        const p = parseCoord(coordMatch[2]);
        if (p) {
          coords[coordMatch[1].trim()] = p;
          registerPt(p);
        }
        continue;
      }

      const nodeMatch = stmt.match(
        /^\\node(?:\s*\[([^\]]*)\])?\s*(?:\(([^)]*)\)\s*)?at\s*\(([^)]+)\)\s*\{([\s\S]*)\}$/
      );
      if (nodeMatch) {
        const opts = parseOptions(nodeMatch[1]);
        const p = parseCoord(nodeMatch[3]);
        if (p) {
          if (nodeMatch[2]) coords[nodeMatch[2].trim()] = p;
          registerPt(p);
          commands.push({ type: 'node', p, opts, text: nodeMatch[4] });
        }
        continue;
      }

      const drawMatch = stmt.match(/^\\(draw|filldraw|fill)\s*(?:\[([^\]]*)\])?\s*([\s\S]+)$/);
      if (drawMatch) {
        const kind = drawMatch[1];
        const opts = parseOptions(drawMatch[2]);
        if (kind === 'filldraw' && opts.fill === 'none') opts.fill = opts.stroke;
        if (kind === 'fill') {
          if (opts.fill === 'none') opts.fill = opts.stroke;
          opts.stroke = 'none';
        }
        const body = drawMatch[3].trim();

        const circleMatch = body.match(/^\(([^)]+)\)\s*circle\s*\(([^)]+)\)/);
        if (circleMatch) {
          const c = parseCoord(circleMatch[1]);
          const r = parseFloat(circleMatch[2]);
          if (c && !isNaN(r)) {
            registerPt({ x: c.x - r, y: c.y - r });
            registerPt({ x: c.x + r, y: c.y + r });
            commands.push({ type: 'circle', c, r, opts });
          }
          continue;
        }

        const rectMatch = body.match(/^\(([^)]+)\)\s*rectangle\s*\(([^)]+)\)/);
        if (rectMatch) {
          const p1 = parseCoord(rectMatch[1]);
          const p2 = parseCoord(rectMatch[2]);
          if (p1 && p2) {
            registerPt(p1);
            registerPt(p2);
            commands.push({ type: 'rect', p1, p2, opts });
          }
          continue;
        }

        const arcMatch = body.match(/^\(([^)]+)\)\s*arc\s*\(([^:]+):([^:]+):([^)]+)\)/);
        if (arcMatch) {
          const startPt = parseCoord(arcMatch[1]);
          const a1 = parseFloat(arcMatch[2]);
          const a2 = parseFloat(arcMatch[3]);
          const r = parseFloat(arcMatch[4]);
          if (startPt && !isNaN(a1) && !isNaN(a2) && !isNaN(r)) {
            const rad1 = (a1 * Math.PI) / 180;
            const rad2 = (a2 * Math.PI) / 180;
            const cx = startPt.x - r * Math.cos(rad1);
            const cy = startPt.y - r * Math.sin(rad1);
            const endPt = { x: cx + r * Math.cos(rad2), y: cy + r * Math.sin(rad2) };
            registerPt(startPt);
            registerPt(endPt);
            commands.push({ type: 'arc', startPt, endPt, r, a1, a2, opts });
          }
          continue;
        }

        let inlineNode: { opts: TikzOpts; text: string } | null = null;
        let pathBody = body;
        const inlineNodeMatch = body.match(/node(?:\s*\[([^\]]*)\])?\s*\{([\s\S]*)\}$/);
        if (inlineNodeMatch) {
          inlineNode = {
            opts: parseOptions(inlineNodeMatch[1]),
            text: inlineNodeMatch[2],
          };
          pathBody = body.slice(0, inlineNodeMatch.index).trim();
        }

        const closed = /--\s*cycle$/i.test(pathBody);
        const cleanPath = pathBody.replace(/--\s*cycle$/i, '').trim();
        const rawSegs = cleanPath
          .split('--')
          .map((s) => s.trim())
          .filter(Boolean);
        const pts = rawSegs.map(parseCoord).filter((p): p is Pt => p !== null);

        if (pts.length >= 2) {
          pts.forEach(registerPt);
          commands.push({ type: 'path', pts, closed, opts });
          if (inlineNode) {
            const lastPt = pts[pts.length - 1];
            const prevPt = pts[pts.length - 2];
            const isMid = inlineNode.opts.pos.includes('midway');
            const anchorPt = isMid
              ? { x: (lastPt.x + prevPt.x) / 2, y: (lastPt.y + prevPt.y) / 2 }
              : lastPt;
            inlineNode.opts.stroke = opts.stroke;
            commands.push({ type: 'node', p: anchorPt, opts: inlineNode.opts, text: inlineNode.text });
          }
        }
      }
    }

    if (allPts.length === 0) {
      return `<div class="p-4 text-xs text-slate-500 italic">Diagram preview</div>`;
    }

    let minX = Math.min(...allPts.map((p) => p.x));
    let maxX = Math.max(...allPts.map((p) => p.x));
    let minY = Math.min(...allPts.map((p) => p.y));
    let maxY = Math.max(...allPts.map((p) => p.y));

    const spanX = Math.max(maxX - minX, 1);
    const spanY = Math.max(maxY - minY, 1);
    const padX = Math.max(spanX * 0.18, 0.8);
    const padY = Math.max(spanY * 0.2, 0.8);

    minX -= padX;
    maxX += padX;
    minY -= padY;
    maxY += padY;

    const width = 520;
    const scale = (width - 40) / (maxX - minX);
    const height = Math.max(180, Math.min(380, Math.round((maxY - minY) * scale + 40)));
    const effScale = Math.min((width - 40) / (maxX - minX), (height - 40) / (maxY - minY));
    const offsetX = (width - (maxX - minX) * effScale) / 2;
    const offsetY = (height - (maxY - minY) * effScale) / 2;

    const mapX = (x: number) => (offsetX + (x - minX) * effScale).toFixed(1);
    const mapY = (y: number) => (height - offsetY - (y - minY) * effScale).toFixed(1);

    const usedColors = new Set(['#0f172a', '#2563eb', '#dc2626', '#059669', '#334155']);
    commands.forEach((c) => {
      if (c.opts && c.opts.stroke && c.opts.stroke !== 'none') usedColors.add(c.opts.stroke);
    });

    const uid = 'tkz' + Math.random().toString(36).slice(2, 8);
    let defs = '<defs>';
    for (const col of usedColors) {
      const cid = col.replace('#', '');
      defs += `<marker id="${uid}-end-${cid}" markerWidth="8" markerHeight="6" refX="7" refY="3" orient="auto"><polygon points="0 0, 8 3, 0 6" fill="${col}"/></marker>`;
      defs += `<marker id="${uid}-start-${cid}" markerWidth="8" markerHeight="6" refX="1" refY="3" orient="auto"><polygon points="8 0, 0 3, 8 6" fill="${col}"/></marker>`;
    }
    defs += '</defs>';

    let bodySvg = '';
    for (const cmd of commands) {
      const o: TikzOpts = cmd.opts;
      const cid = (o.stroke || '#0f172a').replace('#', '');
      const markerEnd = o.arrowEnd ? ` marker-end="url(#${uid}-end-${cid})"` : '';
      const markerStart = o.arrowStart ? ` marker-start="url(#${uid}-start-${cid})"` : '';
      const dash = o.dasharray ? ` stroke-dasharray="${o.dasharray}"` : '';
      const op = o.opacity !== 1 ? ` opacity="${o.opacity}"` : '';

      if (cmd.type === 'path') {
        const d =
          cmd.pts.map((pt: Pt, i: number) => `${i === 0 ? 'M' : 'L'} ${mapX(pt.x)} ${mapY(pt.y)}`).join(' ') +
          (cmd.closed ? ' Z' : '');
        bodySvg += `<path d="${d}" fill="${o.fill}" stroke="${o.stroke}" stroke-width="${o.strokeWidth}" stroke-linecap="round" stroke-linejoin="round"${dash}${markerEnd}${markerStart}${op}/>`;
      } else if (cmd.type === 'circle') {
        const rPx = Math.max(3, cmd.r * effScale).toFixed(1);
        bodySvg += `<circle cx="${mapX(cmd.c.x)}" cy="${mapY(cmd.c.y)}" r="${rPx}" fill="${o.fill}" stroke="${o.stroke}" stroke-width="${o.strokeWidth}"${dash}${op}/>`;
      } else if (cmd.type === 'rect') {
        const x1 = parseFloat(mapX(cmd.p1.x));
        const y1 = parseFloat(mapY(cmd.p1.y));
        const x2 = parseFloat(mapX(cmd.p2.x));
        const y2 = parseFloat(mapY(cmd.p2.y));
        const rx = Math.min(x1, x2).toFixed(1);
        const ry = Math.min(y1, y2).toFixed(1);
        const rw = Math.abs(x2 - x1).toFixed(1);
        const rh = Math.abs(y2 - y1).toFixed(1);
        bodySvg += `<rect x="${rx}" y="${ry}" width="${rw}" height="${rh}" fill="${o.fill}" stroke="${o.stroke}" stroke-width="${o.strokeWidth}"${dash}${op}/>`;
      } else if (cmd.type === 'arc') {
        const rPx = (cmd.r * effScale).toFixed(1);
        const largeArc = Math.abs(cmd.a2 - cmd.a1) > 180 ? 1 : 0;
        const sweep = cmd.a2 > cmd.a1 ? 0 : 1;
        const d = `M ${mapX(cmd.startPt.x)} ${mapY(cmd.startPt.y)} A ${rPx} ${rPx} 0 ${largeArc} ${sweep} ${mapX(cmd.endPt.x)} ${mapY(cmd.endPt.y)}`;
        bodySvg += `<path d="${d}" fill="none" stroke="${o.stroke}" stroke-width="${o.strokeWidth}"${dash}${markerEnd}/>`;
      } else if (cmd.type === 'node') {
        let dx = 0;
        let dy = 0;
        let anchor = 'middle';
        if (o.pos.includes('above')) dy = -12;
        if (o.pos.includes('below')) dy = 17;
        if (o.pos.includes('left')) {
          dx = -10;
          anchor = 'end';
        }
        if (o.pos.includes('right')) {
          dx = 10;
          anchor = 'start';
        }
        if (!o.pos) dy = 5;
        const tx = (parseFloat(mapX(cmd.p.x)) + dx).toFixed(1);
        const ty = (parseFloat(mapY(cmd.p.y)) + dy).toFixed(1);
        const txt = formatSvgMathLabel(cmd.text);
        const col = o.stroke === '#0f172a' ? '#0f172a' : o.stroke;
        bodySvg += `<text x="${tx}" y="${ty}" text-anchor="${anchor}" font-family="Crimson Pro, Georgia, serif" font-size="15.5" font-weight="600" fill="${col}">${escapeHtml(txt)}</text>`;
      }
    }

    const svgHtml = `<svg viewBox="0 0 ${width} ${height}" xmlns="http://www.w3.org/2000/svg">${defs}${bodySvg}</svg>`;
    const sanitizedCap = captionText ? sanitizeCaptionAndVectorText(captionText, true) : '';
    const capPrefix = sanitizedCap && !/^figure\b/i.test(sanitizedCap.trim()) ? 'Figure: ' : '';
    const capInnerHtml = sanitizedCap ? `${capPrefix}${renderMathInText(sanitizedCap)}` : '';
    return wrapScientificFigureHtml(svgHtml, capInnerHtml, useScientificCard);
  } catch (err: any) {
    return `<div class="p-3 rounded-lg bg-rose-50 border border-rose-200 text-xs text-rose-700">TikZ Render Warning: ${escapeHtml(err?.message || 'Unknown error')}</div>`;
  }
}

function normalizeSvgTextSubscripts(str: string): string {
  return str
    .replace(/([A-Za-z\u0391-\u03C9ϕϵ])(_(?:\{[^{}]+\}|[A-Za-z0-9,+-]+))([\u20D7\u0302])/g, '$1$3$2')
    .replace(/([A-Za-z\u0391-\u03C9ϕϵ])([\u20D7\u0302])(rms|axial|out|ext|mag|net|eq|[RLCFNSBxyzd])\b/g, '$1$2_{$3}')
    .replace(/ℰₑq/g, 'ℰ_{eq}')
    .replace(/rₑq/g, 'r_{eq}')
    .replace(/Rₑq/g, 'R_{eq}')
    .replace(/Iₐᵥg/g, 'I_{avg}')
    .replace(/Eₐᵥg/g, 'E_{avg}')
    .replace(/\bX([LC])\b/g, 'X_{$1}')
    .replace(/\bP([LC])\b/g, 'P_{$1}')
    .replace(/\b(Δ?V)([RLCFpsmk]|rms|dc|max|min|avg|th|br|in|out)\b/g, '$1_{$2}')
    .replace(/\b([2]?)(Δ?I)([cdmpfgRFL]|rms|dc|max|min|avg|photo|diffusion|drift|ind)\b/g, '$1$2_{$3}')
    .replace(/(?<=[/,=(]\s*)Is\b|\bIs(?=\s*[,=/)])/g, 'I_{s}')
    .replace(/\b(i)_(max,[12])\b|\b(i)(max,[12])\b/g, (_, a, b, c, d) => `${a || c}_{${b || d}}`)
    .replace(/\b(v)(m|rms|max)\b/g, '$1_{$2}')
    .replace(/\bE(rms|max|min|avg|bn|[gCDAVf])\b/g, 'E_{$1}')
    .replace(/\bB(max|min)\b/g, 'B_{$1}')
    .replace(/\bZ(min|max)\b/g, 'Z_{$1}')
    .replace(/\bU(min|max)\b/g, 'U_{$1}')
    .replace(/\bN([ps])\b/g, 'N_{$1}')
    .replace(/\bu([EB]|avg)\b/g, 'u_{$1}')
    .replace(/\bA(eff)\b/g, 'A_{$1}')
    .replace(/\bW(c)\b/g, 'W_{$1}')
    .replace(/\bF(o′|o|e)\b/g, (_, s) => (s === 'o′' ? 'F_{o}′' : `F_{${s}}`))
    .replace(/\bD(m)\b/g, 'D_{$1}')
    .replace(/\br(d)\b/g, 'r_{$1}')
    .replace(/\bq(m)\b/g, 'q_{$1}')
    .replace(/\bn(core|cladding)\b/g, 'n_{$1}')
    .replace(/\b([2]?)f(out|in)\b/g, '$1f_{$2}')
    .replace(/(d?Φ)([EB]|in|out)\b/g, '$1_{$2}')
    .replace(/μr\b/g, 'μ_{r}')
    .replace(/θmax\b/g, 'θ_{max}')
    .replace(/\b(sin\s+|>\s*|Angle\s+)ic\b/g, '$1i_{c}');
}

function parseSvgTextWithTspansAndAccents(rawInput: string): {
  html: string;
  cleanChars: string[];
  accents: Array<{ charIdx: number; kind: 'vec' | 'hat'; ch: string }>;
  hasTspan: boolean;
} {
  const preFormatted = /[\\$]/.test(rawInput) ? formatSvgMathLabel(rawInput) : rawInput;
  const norm = normalizeSvgTextSubscripts(preFormatted);
  let html = '';
  const cleanChars: string[] = [];
  const accents: Array<{ charIdx: number; kind: 'vec' | 'hat'; ch: string }> = [];
  let hasTspan = false;

  let i = 0;
  while (i < norm.length) {
    const ch = norm[i];
    if (ch === '\u20D7' || ch === '\u0302') {
      if (cleanChars.length > 0) {
        accents.push({
          charIdx: cleanChars.length - 1,
          kind: ch === '\u20D7' ? 'vec' : 'hat',
          ch: cleanChars[cleanChars.length - 1],
        });
      }
      i++;
      continue;
    }

    if (ch === '_' || ch === '^') {
      const isSub = ch === '_';
      if (norm[i + 1] === '{') {
        const closeIdx = norm.indexOf('}', i + 2);
        if (closeIdx > i + 1) {
          const inner = norm.slice(i + 2, closeIdx).replace(/[\u20D7\u0302]/g, '');
          if (!isSub && (inner === '°' || inner === '\\circ')) {
            cleanChars.push('°');
            html += '°';
          } else if (inner.length > 0) {
            hasTspan = true;
            for (const c of inner) cleanChars.push(c);
            html += `<tspan baseline-shift="${isSub ? 'sub' : 'super'}" font-size="75%">${escapeHtml(inner)}</tspan>`;
          }
          i = closeIdx + 1;
          continue;
        }
      } else {
        const tail = norm.slice(i + 1);
        const tokMatch = isSub ? tail.match(/^[A-Za-z0-9,+-]+/) : tail.match(/^[0-9+-]+/);
        if (tokMatch && tokMatch[0]) {
          const tok = tokMatch[0];
          hasTspan = true;
          for (const c of tok) cleanChars.push(c);
          html += `<tspan baseline-shift="${isSub ? 'sub' : 'super'}" font-size="75%">${escapeHtml(tok)}</tspan>`;
          i += 1 + tok.length;
          continue;
        }
      }
    }

    cleanChars.push(ch);
    html += escapeHtml(ch);
    i++;
  }

  return { html, cleanChars, accents, hasTspan };
}

export function enhanceSvgVectorLabels(containerEl: HTMLElement) {
  if (!containerEl) return;
  const svgNS = 'http://www.w3.org/2000/svg';
  const textNodes = containerEl.querySelectorAll('svg text');

  textNodes.forEach((textEl) => {
    if (textEl.closest('.interactive-lab-mount')) return;
    if (textEl.getAttribute('data-svg-math-enhanced') === 'true') return;
    if (textEl.querySelector('tspan') && !(textEl.textContent || '').includes('\u20D7') && !(textEl.textContent || '').includes('\u0302') && !/[_^]/.test(textEl.textContent || '')) {
      textEl.setAttribute('data-svg-math-enhanced', 'true');
      return;
    }

    const raw = textEl.textContent || '';
    if (!raw.trim()) return;

    const { html, cleanChars, accents, hasTspan } = parseSvgTextWithTspansAndAccents(raw);

    if (hasTspan) {
      textEl.innerHTML = html;
    } else if (accents.length > 0) {
      textEl.textContent = cleanChars.join('');
    }
    textEl.setAttribute('data-svg-math-enhanced', 'true');

    if (accents.length === 0) return;

    const color = textEl.getAttribute('fill') || '#0f172a';
    const fs = parseFloat(textEl.getAttribute('font-size') || '16');
    const baseX = parseFloat(textEl.getAttribute('x') || '0');
    const baseY = parseFloat(textEl.getAttribute('y') || '0');
    const anchor = textEl.getAttribute('text-anchor') || 'start';

    const accentGroup = document.createElementNS(svgNS, 'g');
    accentGroup.setAttribute('class', 'svg-math-accents');
    accentGroup.setAttribute('pointer-events', 'none');

    accents.forEach((acc) => {
      const isLower = /^[a-zα-ω]$/.test(acc.ch);
      let cx = 0;
      let w = 0;
      let ay = 0;
      let measured = false;

      try {
        const svgText = textEl as SVGTextContentElement;
        if (typeof svgText.getExtentOfChar === 'function') {
          const ext = svgText.getExtentOfChar(acc.charIdx);
          if (ext && ext.width > 0 && ext.height > 0) {
            cx = ext.x + ext.width / 2;
            w = Math.max(8.5, Math.min(ext.width * 1.15, 13.5));
            ay = isLower ? ext.y + ext.height * 0.21 : ext.y + ext.height * 0.06;
            measured = true;
          }
        }
      } catch (_) {
        measured = false;
      }

      if (!measured) {
        const cw = fs * 0.52;
        const totalW = cleanChars.length * cw;
        const startX =
          anchor === 'middle' ? baseX - totalW / 2 : anchor === 'end' ? baseX - totalW : baseX;
        cx = startX + (acc.charIdx + 0.5) * cw;
        w = Math.max(8.5, cw * 1.15);
        ay = isLower ? baseY - fs * 0.56 : baseY - fs * 0.78;
      }

      const path = document.createElementNS(svgNS, 'path');
      if (acc.kind === 'vec') {
        const x1 = (cx - w / 2).toFixed(1);
        const x2 = (cx + w / 2 + 1).toFixed(1);
        const y = ay.toFixed(1);
        const bx = (parseFloat(x2) - 2.8).toFixed(1);
        const byTop = (ay - 2.1).toFixed(1);
        const byBot = (ay + 2.1).toFixed(1);
        path.setAttribute('d', `M ${x1} ${y} L ${x2} ${y} M ${bx} ${byTop} L ${x2} ${y} L ${bx} ${byBot}`);
      } else {
        const hw = Math.max(3.2, w * 0.38);
        path.setAttribute(
          'd',
          `M ${(cx - hw).toFixed(1)} ${(ay + 1.7).toFixed(1)} L ${cx.toFixed(1)} ${(ay - 1.5).toFixed(1)} L ${(cx + hw).toFixed(1)} ${(ay + 1.7).toFixed(1)}`
        );
      }
      path.setAttribute('stroke', color);
      path.setAttribute('stroke-width', '1.45');
      path.setAttribute('stroke-linecap', 'round');
      path.setAttribute('stroke-linejoin', 'round');
      path.setAttribute('fill', 'none');
      accentGroup.appendChild(path);
    });

    if (textEl.parentNode) {
      textEl.parentNode.insertBefore(accentGroup, textEl.nextSibling);
    }
  });
}

if (typeof window !== 'undefined') {
  window.__enhanceSvgVectorLabels__ = enhanceSvgVectorLabels;
}

function extractBalancedCaption(inner: string): string {
  const cmdMatch = /\\caption\s*\{/.exec(inner);
  if (!cmdMatch) return '';
  const startIdx = cmdMatch.index + cmdMatch[0].length;
  let depth = 1;
  let i = startIdx;
  while (i < inner.length && depth > 0) {
    const ch = inner[i];
    if (ch === '\\') {
      i += 2;
      continue;
    }
    if (ch === '{') depth++;
    else if (ch === '}') depth--;
    i++;
  }
  return depth === 0 ? inner.slice(startIdx, i - 1).trim() : inner.slice(startIdx).trim();
}

export function renderPhysicsContentIntoNode(
  rawContent: string,
  targetElement: HTMLElement,
  entryContext?: { classLevel?: string; category?: string } | PhysicsEntry
) {
  if (!rawContent) {
    targetElement.innerHTML = '<p class="text-slate-400 italic text-sm">No content provided.</p>';
    return;
  }

  const blockTokens: string[] = [];
  const mathTokens: string[] = [];

  function pushBlockToken(html: string): string {
    const id = `@@PHYS_BLK_${blockTokens.length}@@`;
    blockTokens.push(html);
    return `\n\n${id}\n\n`;
  }

  function pushMathToken(texExpr: string, displayMode: boolean): string {
    const id = `@@MATH_TKN_${mathTokens.length}@@`;
    mathTokens.push(renderLatexWithKatex(texExpr, displayMode));
    return id;
  }

  const parseMarkdown = (md: string): string => {
    if (window.marked && typeof window.marked.parse === 'function') {
      return window.marked.parse(md, { breaks: false, gfm: true });
    }
    return md;
  };

  const portalState = typeof window.__getPortalState__ === 'function' ? window.__getPortalState__() : null;
  const cardArticle = targetElement.closest('article');
  const classLevel =
    entryContext?.classLevel ||
    cardArticle?.dataset.classLevel ||
    portalState?.activeClass ||
    document.querySelector<HTMLElement>('.class-switch-btn.bg-slate-900')?.dataset.class ||
    'XII';
  const category =
    entryContext?.category ||
    cardArticle?.dataset.category ||
    portalState?.activeCategory ||
    'derivations';

  const isJunior =
    classLevel === 'X' ||
    classLevel === 'IX' ||
    classLevel === 'XI' ||
    classLevel === 'Class X' ||
    classLevel === 'Class IX' ||
    classLevel === 'Class XI';
  const useScientificCard = !isJunior;

  let text = healCorruptedLatex(String(rawContent));

  // Step A0: Protect raw inline <svg>...</svg> blocks before Markdown parsing
  text = text.replace(/<svg[\s\S]*?<\/svg>/gi, (svgHtml) => pushBlockToken(svgHtml));

  // Step A: [DIAGRAM:KEY] shortcodes
  text = text.replace(/\[DIAGRAM:([A-Z0-9_]+)\]/g, (_, key: string) => {
    const diag = getCachedDiagram(key);
    if (!diag) {
      return `<div class="text-xs text-amber-700 bg-amber-50 p-2 rounded">Unknown diagram key: ${escapeHtml(key)}</div>`;
    }
    const cleanCap = sanitizeCaptionAndVectorText(diag.caption, true);
    const capPrefix = /^figure\b/i.test(cleanCap.trim()) ? '' : 'Figure: ';
    const html = wrapScientificFigureHtml(
      diag.svg,
      `${capPrefix}${renderMathInText(cleanCap)}`,
      useScientificCard
    );
    return pushBlockToken(html);
  });

  // Step B: \begin{figure}...\begin{tikzpicture}...\end{tikzpicture}...\end{figure}
  text = text.replace(/\\begin\{figure\}(?:\[[^\]]*\])?([\s\S]*?)\\end\{figure\}/g, (_, inner: string) => {
    const caption = extractBalancedCaption(inner);
    const tikzMatch = inner.match(/\\begin\{tikzpicture\}(?:\[[^\]]*\])?([\s\S]*?)\\end\{tikzpicture\}/);
    if (tikzMatch) {
      return pushBlockToken(compileTikzToSvg(tikzMatch[1], caption, useScientificCard));
    }
    return inner;
  });

  // Step C: standalone \begin{tikzpicture}
  text = text.replace(/\\begin\{tikzpicture\}(?:\[[^\]]*\])?([\s\S]*?)\\end\{tikzpicture\}/g, (_, tikzBody: string) => {
    return pushBlockToken(compileTikzToSvg(tikzBody, '', useScientificCard));
  });

  // Capture raw [DERIVATION] bodies BEFORE Step D tokenizes math so getAnalysisBoxTitle sees real LaTeX
  const rawDerivBodies: string[] = [];
  const rawDerivScan = String(rawContent).matchAll(/\[DERIVATION(?:\s+label="[^"]+")?\]([\s\S]*?)\[\/DERIVATION\]/g);
  for (const m of rawDerivScan) {
    rawDerivBodies.push(m[1] || '');
  }

  // Step D: Protect all LaTeX math BEFORE Markdown parsing by converting them to pre-rendered KaTeX HTML placeholders (output: 'html')
  text = text.replace(/\$\$([\s\S]*?)\$\$/g, (_, expr: string) => pushMathToken(expr, true));
  text = text.replace(/\\\[([\s\S]*?)\\\]/g, (_, expr: string) => pushMathToken(expr, true));
  text = text.replace(/\$([^\n$]+?)\$/g, (_, expr: string) => pushMathToken(expr, false));
  text = text.replace(/\\\(([\s\S]*?)\\\)/g, (_, expr: string) => pushMathToken(expr, false));

  // Step D2: Also protect any bare subscripted physics tokens (like X_C, X_L, μ_r, Φ_B, dΦ_E, δ_m) outside $...$ before Marked.js runs
  text = text.replace(
    /(?<![A-Za-z_@\\])((?:d|Δ)?[A-Za-z\u0391-\u03C9ϕϵ])_(\{[^{}]+\}|[A-Za-z0-9\u0391-\u03C9ϕϵ,+-]+)(?:\^(\{[^{}]+\}|[A-Za-z0-9,+-]+))?(?![A-Za-z0-9_@])/g,
    (_, base: string, sub: string, sup?: string) => {
      const latexBase = Array.from(base)
        .map((c) => GREEK_UNICODE_TO_LATEX[c] || c)
        .join(' ');
      const cleanSub = sub.replace(/^\{|\}$/g, '');
      const latexSub = Array.from(cleanSub)
        .map((c) => GREEK_UNICODE_TO_LATEX[c] || c)
        .join(' ');
      const subStr = latexSub.length === 1 ? `_${latexSub}` : `_{${latexSub}}`;
      const cleanSup = sup ? sup.replace(/^\{|\}$/g, '') : '';
      const supStr = cleanSup ? (cleanSup.length === 1 ? `^${cleanSup}` : `^{${cleanSup}}`) : '';
      return pushMathToken(`${latexBase}${subStr}${supStr}`, false);
    }
  );

  // Step E: Custom academic callouts with context-aware labels
  const isDerivNote = category === 'derivations' || category === 'Core Derivations';
  const isClass12Ch11Note =
    (classLevel === 'XII' || classLevel === 'Class XII') &&
    ((entryContext && 'chapterNum' in entryContext && Number(entryContext.chapterNum) === 11) ||
      Number(cardArticle?.dataset.chapter || portalState?.activeChapter) === 11);
  const isClass10Note =
    (classLevel === 'X' ||
      classLevel === 'Class X' ||
      classLevel === 'XI' ||
      classLevel === 'Class XI' ||
      classLevel === 'IX' ||
      classLevel === 'Class IX' ||
      isClass12Ch11Note) &&
    isDerivNote;

  targetElement.classList.toggle('class10-editorial-note', isClass10Note);

  let stmtTitle = 'Theorem / Problem Statement';
  const entryTitle = entryContext && 'title' in entryContext ? entryContext.title || '' : '';
  const entryExplicitLabel = entryContext && 'blockLabel' in entryContext ? entryContext.blockLabel : undefined;
  const entryBlockType = entryContext && 'blockType' in entryContext ? entryContext.blockType : undefined;
  let proofTitle = getAnalysisBoxTitle({
    explicitLabel: entryExplicitLabel,
    blockType: entryBlockType,
    category,
    title: entryTitle,
    bodyText: rawContent,
  });
  let resTitle = 'Key Result & Final Formula';
  const tipTitle = 'Conceptual Note & Exam Edge';

  if (isJunior) {
    if (isDerivNote) {
      stmtTitle = 'Concept Overview & Key Terms';
      resTitle = 'Key Takeaways & Formulas';
    } else {
      stmtTitle = 'Question / Scenario';
      proofTitle = 'STEP-BY-STEP SOLUTION';
      resTitle = 'Final Answer';
    }
  } else if (!isDerivNote) {
    stmtTitle = 'Problem Statement';
    proofTitle = 'STEP-BY-STEP SOLUTION';
  }

  const calloutDefs = [
    { tag: 'STATEMENT', cls: 'tcb-statement', title: stmtTitle },
    { tag: 'DERIVATION', cls: 'tcb-derivation', title: proofTitle },
    { tag: 'RESULT', cls: 'tcb-result', title: resTitle },
    { tag: 'TIP', cls: 'tcb-tip', title: tipTitle },
  ];

  let derivBlockCursor = 0;
  for (const def of calloutDefs) {
    const regex = new RegExp(`\\[${def.tag}(?:\\s+label="([^"]+)")?\\]([\\s\\S]*?)\\[\\/${def.tag}\\]`, 'g');
    text = text.replace(regex, (_, customLabel: string | undefined, innerBody: string) => {
      const innerHtml = parseMarkdown(innerBody.trim());
      const rawDerivBody = def.tag === 'DERIVATION' ? rawDerivBodies[derivBlockCursor++] ?? innerBody : innerBody;
      const resolvedTitle =
        def.tag === 'DERIVATION'
          ? customLabel
            ? customLabel.trim().toUpperCase()
            : getAnalysisBoxTitle({
                explicitLabel: entryExplicitLabel,
                blockType: entryBlockType,
                category,
                title: entryTitle,
                bodyText: rawDerivBody,
              })
          : customLabel
            ? customLabel.trim()
            : def.title;
      if (isClass10Note && def.tag === 'STATEMENT') {
        const editorialLeadHtml = `
          <div class="tcb-box tcb-statement tcb-editorial-lead">
            <div class="c10-lead-badge">
              <svg class="w-3.5 h-3.5 shrink-0" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" d="M12 6.042A8.967 8.967 0 006 3.75c-1.052 0-2.062.18-3 .512v14.25A8.987 8.987 0 016 18c2.305 0 4.408.867 6 2.292m0-14.25a8.966 8.966 0 016-2.292c1.052 0 2.062.18 3 .512v14.25A8.987 8.987 0 0018 18a8.967 8.967 0 00-6 2.292m0-14.25v14.25" />
              </svg>
              <span>${resolvedTitle}</span>
            </div>
            <div class="tcb-body">${innerHtml}</div>
          </div>
        `;
        return pushBlockToken(editorialLeadHtml);
      }
      const extraAttrs =
        def.tag === 'DERIVATION'
          ? `${customLabel ? ' data-custom-label="true"' : ''} data-label-resolved="true"`
          : customLabel
            ? ' data-custom-label="true"'
            : '';
      const headerCls =
        def.tag === 'DERIVATION'
          ? 'tcb-header text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-slate-300'
          : 'tcb-header';
      const boxHtml = `
        <div class="tcb-box ${def.cls}"${extraAttrs}>
          <div class="${headerCls}"><span>${resolvedTitle}</span></div>
          <div class="tcb-body">${innerHtml}</div>
        </div>
      `;
      return pushBlockToken(boxHtml);
    });
  }

  let finalHtml = parseMarkdown(text);

  for (let pass = 0; pass < 3; pass++) {
    finalHtml = finalHtml.replace(/@@PHYS_BLK_(\d+)@@/g, (_, idx) => blockTokens[Number(idx)] || '');
    finalHtml = finalHtml.replace(/@@MATH_TKN_(\d+)@@/g, (_, idx) => mathTokens[Number(idx)] || '');
  }

  targetElement.innerHTML = finalHtml;
  enhanceSvgVectorLabels(targetElement);

  // Reusable dual-diagram slot architecture: questionDiagram (spoiler-free) + solutionDiagram (FBD / proof)
  const qDiagHtml = entryContext && 'questionDiagram' in entryContext ? (entryContext as PhysicsEntry).questionDiagram : undefined;
  const sDiagHtml = entryContext && 'solutionDiagram' in entryContext ? (entryContext as PhysicsEntry).solutionDiagram : undefined;
  if (qDiagHtml) {
    const stmtEl = targetElement.querySelector('.flux-prob-statement');
    const mountTarget = stmtEl || targetElement;
    mountTarget.querySelectorAll('.ch8-q-diag-slot').forEach((n) => n.remove());
    const slot = document.createElement('div');
    slot.className = 'ch8-q-diag-slot';
    slot.innerHTML = qDiagHtml;
    mountTarget.appendChild(slot);
  }
  if (sDiagHtml) {
    const solBody = targetElement.querySelector('.flux-sol-body');
    const mountTarget = solBody || targetElement;
    mountTarget.querySelectorAll('.ch8-s-diag-slot').forEach((n) => n.remove());
    const slot = document.createElement('div');
    slot.className = 'ch8-s-diag-slot';
    slot.innerHTML = sDiagHtml;
    const ansEl = mountTarget.querySelector('.flux-sol-answer');
    if (ansEl && ansEl.parentElement === mountTarget) {
      mountTarget.insertBefore(slot, ansEl);
    } else {
      mountTarget.appendChild(slot);
    }
  }

  if (isClass10Note) {
    wrapClass10EditorialTables(targetElement);
    enhanceClass10SemanticCallouts(targetElement);
  }

  // Upgrade every solution drawer summary bar with crisp book icon + Show/Hide Solution label
  targetElement.querySelectorAll<HTMLElement>('details.flux-sol-drawer > summary').forEach((sumEl) => {
    if (!sumEl.querySelector('.flux-sol-summary-left')) {
      sumEl.innerHTML = `
        <span class="flux-sol-summary-left">
          <svg class="w-4 h-4 opacity-80 shrink-0" fill="none" stroke="currentColor" stroke-width="1.9" viewBox="0 0 24 24" aria-hidden="true">
            <path stroke-linecap="round" stroke-linejoin="round" d="M12 6.042A8.967 8.967 0 006 3.75c-1.052 0-2.062.18-3 .512v14.25A8.987 8.987 0 016 18c2.305 0 4.408.867 6 2.292m0-14.25a8.966 8.966 0 016-2.292c1.052 0 2.062.18 3 .512v14.25A8.987 8.987 0 0018 18a8.967 8.967 0 00-6 2.292m0-14.25v14.25"/>
          </svg>
          <span class="flux-sol-state-text"></span>
        </span>
      `;
    }
  });

  const entryId =
    (entryContext && 'id' in entryContext && (entryContext as PhysicsEntry).id) ||
    targetElement.closest('article')?.dataset.entryId ||
    targetElement.closest('article')?.querySelector('button[data-focus-id]')?.getAttribute('data-focus-id') ||
    '';

  if (entryId) {
    mountInteractiveLabIfNeeded(entryId, targetElement);
  }
}

function wrapClass10EditorialTables(rootEl: HTMLElement): void {
  rootEl.querySelectorAll<HTMLTableElement>('table').forEach((tbl) => {
    if (tbl.closest('.not-prose, .c10-table-wrap, .katex')) return;
    const parent = tbl.parentNode;
    if (!parent) return;
    const wrapper = document.createElement('div');
    wrapper.className = 'c10-table-wrap';
    parent.insertBefore(wrapper, tbl);
    wrapper.appendChild(tbl);
  });
}

function enhanceClass10SemanticCallouts(rootEl: HTMLElement): void {
  rootEl.querySelectorAll<HTMLParagraphElement>('p').forEach((p) => {
    if (p.closest('.not-prose, .tcb-tip, .katex, table, figure, blockquote, li')) return;

    const firstSignificant = Array.from(p.childNodes).find(
      (node) => !(node.nodeType === Node.TEXT_NODE && !(node.textContent || '').trim())
    );
    if (!firstSignificant || !(firstSignificant instanceof HTMLElement)) return;
    if (firstSignificant.tagName !== 'STRONG' && firstSignificant.tagName !== 'B') return;

    const leadText = (firstSignificant.textContent || '')
      .trim()
      .replace(/[:—–-]+$/, '')
      .trim();

    const isAmber =
      /^(?:board\s*(?:exam\s*)?tip|exam\s*tip|cbse\s*(?:exam\s*)?tip|common\s*(?:mistake|student\s*error|error|trap|arithmetic\s*slip|diagnostic\s*error)|exam\s*trap|board\s*exam\s*trap|high-?yield\s*exam\s*trap|cbse\s*\/\s*jee\s*trap\s*alert|caution|important\s*note|warning)\b/i.test(
        leadText
      );
    const isIndigo =
      /^(?:sign\s*convention|sign\s*rules|right-?hand\s*thumb\s*rule|fleming'?s\s*left-?hand\s*rule|clock-?face\s*rule)\b/i.test(
        leadText
      );
    const isEmerald =
      /^(?:key\s*takeaway|key\s*takeaways|high-?yield\s*board\s*takeaway|remember|board\s*exam\s*essential|board\s*keyword\s*(?:tip|checklist))\b/i.test(
        leadText
      );

    if (isAmber) {
      p.classList.add('c10-callout', 'c10-callout-amber');
    } else if (isIndigo) {
      p.classList.add('c10-callout', 'c10-callout-indigo');
    } else if (isEmerald) {
      p.classList.add('c10-callout', 'c10-callout-emerald');
    }
  });
}

const LazyLabLoadingFallback: React.FC<{ label?: string }> = ({
  label = 'Loading interactive simulator…',
}) => (
  <div className="min-h-[260px] rounded-xl border border-slate-800 bg-slate-950/90 flex flex-col items-center justify-center gap-2.5 p-6 text-center">
    <div className="w-7 h-7 rounded-full border-2 border-cyan-400/30 border-t-cyan-400 animate-spin" />
    <p className="text-xs sm:text-sm font-semibold text-slate-200">{label}</p>
  </div>
);

const LazyCollapsedLabDrawer: React.FC<{
  title: string;
  subtitle?: React.ReactNode;
  labBadge?: string;
  defaultExpanded?: boolean;
  renderSim: () => React.ReactNode;
}> = ({
  title,
  subtitle,
  labBadge = 'Class X Interactive Lab',
  defaultExpanded = false,
  renderSim,
}) => {
  const [isOpen, setIsOpen] = useState(defaultExpanded);
  const [hasLoaded, setHasLoaded] = useState(defaultExpanded);

  const toggleOpen = () => {
    if (!hasLoaded) setHasLoaded(true);
    setIsOpen((prev) => !prev);
  };

  return (
    <div className="my-6 rounded-2xl border border-emerald-500/30 bg-gradient-to-b from-slate-900 via-slate-900/95 to-slate-950 p-4 shadow-xl shadow-emerald-950/10 not-prose transition-all duration-300">
      <button
        type="button"
        onClick={toggleOpen}
        className="group flex w-full flex-col sm:flex-row sm:items-center justify-between gap-3 sm:gap-4 text-left focus:outline-none cursor-pointer"
        aria-expanded={isOpen}
      >
        <div className="flex items-start sm:items-center gap-3 min-w-0 flex-1">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 group-hover:scale-105 group-hover:bg-emerald-500/20 group-hover:border-emerald-400 transition-all duration-200">
            <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M4.5 3h15" />
              <path d="M6 3v16a2 2 0 0 0 2 2h8a2 2 0 0 0 2-2V3" />
              <path d="M6 14h12" />
              <path d="M10 9h4" />
            </svg>
          </div>
          <div className="min-w-0 flex-1">
            <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
              <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-400 bg-emerald-950/80 border border-emerald-800/60 px-2 py-0.5 rounded-full">
                Interactive Lab
              </span>
              <span className="text-xs font-semibold text-slate-400">{labBadge}</span>
            </div>
            <h3
              className="text-sm sm:text-base font-bold text-slate-100 group-hover:text-emerald-300 transition-colors"
              style={{ color: '#f1f5f9' }}
            >
              {title}
            </h3>
            {subtitle && (
              <p className="text-xs text-slate-400 line-clamp-2 sm:line-clamp-none">{subtitle}</p>
            )}
          </div>
        </div>
        <div className="flex items-center gap-2 shrink-0 self-end sm:self-center">
          <span
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold transition-all duration-200 ${
              isOpen
                ? 'bg-emerald-950 text-emerald-300 border border-emerald-700/80 shadow-sm'
                : 'bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-extrabold shadow-md shadow-emerald-500/20 group-hover:scale-105'
            }`}
          >
            <span>{isOpen ? 'Collapse Lab' : 'Try It Live'}</span>
            <svg
              className={`h-3.5 w-3.5 transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`}
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <polyline points="6 9 12 15 18 9" />
            </svg>
          </span>
        </div>
      </button>

      {hasLoaded && (
        <div className={isOpen ? 'mt-4 pt-4 border-t border-slate-800/80 animate-fadeIn' : 'hidden'}>
          <Suspense fallback={<LazyLabLoadingFallback />}>{renderSim()}</Suspense>
        </div>
      )}
    </div>
  );
};

const Lazy3DMagnetismDrawer: React.FC<{
  defaultTab: 'solenoid' | 'conductor' | 'loop';
  title: string;
  subtitle: string;
}> = ({ defaultTab, title, subtitle }) => {
  const [hasRequestedLoad, setHasRequestedLoad] = useState(false);

  if (!hasRequestedLoad) {
    return (
      <div className="my-5 rounded-xl border border-cyan-500/30 bg-[#0b1120] shadow-lg overflow-hidden">
        <button
          type="button"
          onClick={() => setHasRequestedLoad(true)}
          className="w-full flex items-center justify-between px-4 py-3.5 text-left bg-gradient-to-r from-slate-900 via-[#0f172a] to-cyan-950/40 hover:from-slate-800/90 transition-colors cursor-pointer"
        >
          <div className="flex items-center gap-3">
            <span className="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-cyan-500/15 border border-cyan-400/30 text-cyan-300 text-sm font-bold">
              3D
            </span>
            <div>
              <div className="text-sm font-semibold text-slate-100">{title}</div>
              <div className="text-xs text-slate-400">{subtitle}</div>
            </div>
          </div>
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-cyan-500/15 text-cyan-300 border border-cyan-400/30">
            Open 3D Lab ▾
          </span>
        </button>
      </div>
    );
  }

  return (
    <Suspense
      fallback={
        <div className="my-5 rounded-xl border border-cyan-500/30 bg-[#0b1120] p-6">
          <LazyLabLoadingFallback label="Loading 3D WebGL Magnetic Field Studio…" />
        </div>
      }
    >
      <LazyClass10Magnetism3DViewer
        defaultTab={defaultTab}
        defaultOpen={true}
        title={title}
        subtitle={subtitle}
      />
    </Suspense>
  );
};

const LAB_ROOTS_MAP = new WeakMap<HTMLElement, Root>();

function mountInteractiveLabIfNeeded(entryId: string, targetElement: HTMLElement) {
  let contentToRender: React.ReactNode = null;
  let mountAtBottom = false;

  if (entryId === 'x-1-not-2') {
    contentToRender = (
      <LazyCollapsedLabDrawer
        title="Spherical Mirror Ray Bench & Sign Convention"
        subtitle="Real-time concave/convex ray tracing, live sign-convention HUD, image nature & magnification"
        renderSim={() => <LazyMirrorRayBenchSim />}
      />
    );
  } else if (entryId === 'x-1-not-3') {
    contentToRender = (
      <LazyCollapsedLabDrawer
        title="Glass Slab Refraction & Lateral Displacement"
        subtitle="Snell's law, optical density presets, speed of light comparison & lateral shift d = t·sin(i−r)/cos r"
        renderSim={() => <LazyRefractionSlabSim />}
      />
    );
  } else if (entryId === 'x-1-not-4') {
    contentToRender = (
      <LazyCollapsedLabDrawer
        title="Spherical Lens Ray Bench & Covered-Lens CBQ"
        subtitle="Thin-lens formula, collinear ray tracing, real/virtual images & CBQ black-paper shutter experiment"
        renderSim={() => <LazyLensRayBenchSim />}
      />
    );
  } else if (entryId === 'x-1-not-5') {
    contentToRender = (
      <LazyCollapsedLabDrawer
        title="Lens Power Combiner & Lenses in Contact"
        subtitle="Dynamic morphing lenses, equivalent power P = P₁ + P₂, laser beam convergence & zero-power slab test"
        renderSim={() => <LazyLensPowerCombinerSim />}
      />
    );
  } else if (entryId === 'x-3-not-2') {
    contentToRender = (
      <LazyCollapsedLabDrawer
        title="Ohm's Law Circuit & V–I vs I–V Slope Analyzer"
        subtitle="Live circuit meters, current arrows, and axis-swap slope comparison against 10 Ω reference"
        renderSim={() => <LazyOhmsLawGraphSim />}
      />
    );
  } else if (entryId === 'x-4-not-2') {
    contentToRender = (
      <Lazy3DMagnetismDrawer
        defaultTab="conductor"
        title="3D Interactive Lab: Straight Conductor, Circular Coil & Solenoid"
        subtitle="Full 360° WebGL view, concentric field rings, tangent compass, and synchronized live graph"
      />
    );
  } else if (entryId === 'x-4-not-3') {
    contentToRender = (
      <Lazy3DMagnetismDrawer
        defaultTab="loop"
        title="3D Interactive Lab: Circular Coil, Solenoid & Straight Wire"
        subtitle="Full 360° WebGL view, exact circular field lines around wire, and synchronized live graph"
      />
    );
  } else if (entryId === 'ix-1-not-4') {
    contentToRender = (
      <LazyCollapsedLabDrawer
        title="Interactive Motion Graph Lab (x–t & v–t Explorer)"
        subtitle="Tune initial velocity u and acceleration a with live slope, shaded area & 1D track vectors"
        labBadge="Class IX Motion Lab"
        defaultExpanded={true}
        renderSim={() => <LazyClass9MotionSim />}
      />
    );
  } else if (entryId === 'ix-2-not-3') {
    contentToRender = (
      <LazyCollapsedLabDrawer
        title="Interactive Force, Friction & Newton's Laws Lab"
        subtitle="Compare balanced forces, 1st Law glide, F = ma & 3rd Law dual-mass push-off"
        labBadge="Class IX Force Lab"
        defaultExpanded={true}
        renderSim={() => <LazyClass9ForceSim />}
      />
    );
  } else if (entryId === 'ix-3-not-4') {
    contentToRender = (
      <LazyCollapsedLabDrawer
        title="Interactive Energy & Simple Machines Studio"
        subtitle="Explore mechanical energy conservation bars, inclined planes & lever torque balance"
        labBadge="Class IX Energy & Machines Lab"
        defaultExpanded={true}
        renderSim={() => <LazyClass9WorkEnergySim />}
      />
    );
  } else if (entryId === 'ix-4-not-3') {
    contentToRender = (
      <LazyCollapsedLabDrawer
        title="Interactive Sound Wave & SONAR Studio"
        subtitle="Explore longitudinal compressions, v = λν across media, optional Web Audio tone & echo rangefinder"
        labBadge="Class IX Sound & SONAR Lab"
        defaultExpanded={true}
        renderSim={() => <LazyClass9SoundSim />}
      />
    );
  } else if (entryId === 'xi-1-not-4') {
    contentToRender = (
      <LazyCollapsedLabDrawer
        title="Dimensional Analysis & Significant Figures Studio"
        subtitle="Build [M L T] formulas interactively, verify equation homogeneity & classify significant digits"
        labBadge="Class XI Dimensional Studio"
        defaultExpanded={true}
        renderSim={() => <LazyClass11DimensionsSim />}
      />
    );
  } else if (entryId === 'xi-2-not-4') {
    contentToRender = (
      <LazyCollapsedLabDrawer
        title="Calculus Secant-to-Tangent & Kinematics Studio"
        subtitle="Watch secants lock onto tangents as Δt → 0, explore x–v–a sync, vertical toss & stopping distance"
        labBadge="Class XI Kinematics Lab"
        defaultExpanded={true}
        renderSim={() => <LazyClass11KinematicsSim />}
      />
    );
  } else if (entryId === 'xi-3-not-4') {
    contentToRender = (
      <LazyCollapsedLabDrawer
        title="Projectile Motion & Vector Parallelogram Studio"
        subtitle="60 FPS trajectory canvas with live vx/vy/v/g vectors, 90°−θ comparison, strobe & ghost trails"
        labBadge="Class XI Projectile Studio"
        defaultExpanded={true}
        renderSim={() => <LazyClass11ProjectileSim />}
      />
    );
  } else if (entryId === 'xi-4-not-5') {
    contentToRender = (
      <LazyCollapsedLabDrawer
        title="FBD, Friction & Banked Road Dynamics Studio"
        subtitle="Tilt ramps past angle of repose, inspect live FBD force vectors & test banked curve skid limits"
        labBadge="Class XI Dynamics Lab"
        defaultExpanded={true}
        renderSim={() => <LazyClass11LawsMotionSim />}
      />
    );
  } else if (entryId === 'xi-5-not-4') {
    contentToRender = (
      <LazyCollapsedLabDrawer
        title="Variable Spring-Force, Potential Energy Well & 1D Collisions Studio"
        subtitle="Explore F_s = -kx shaded work, parabolic U(x) energy well, damping & live 1D elastic/inelastic impacts"
        labBadge="Class XI Work & Energy Lab"
        defaultExpanded={true}
        renderSim={() => <LazyClass11WorkEnergySim />}
      />
    );
  } else if (entryId === 'xi-6-not-5') {
    contentToRender = (
      <LazyCollapsedLabDrawer
        title="Torque, Moment of Inertia & Angular Momentum Studio"
        subtitle="Explore Principle of Moments, COM crosshair, r⊥ lever arm, L = Iω spin-up & τ = Iα rim race"
        labBadge="Class XI Rotational Lab"
        defaultExpanded={true}
        renderSim={() => <LazyClass11RotationalSim />}
      />
    );
  } else if (entryId === 'xi-7-not-6') {
    contentToRender = (
      <LazyCollapsedLabDrawer
        title="Kepler Orbits, Escape Speed & Earth Gravity Profile Studio"
        subtitle="Launch circular/elliptical/parabolic/hyperbolic orbits with equal-area Δt wedges & explore g(r) from core to space"
        labBadge="Class XI Gravitation Lab"
        defaultExpanded={true}
        renderSim={() => <LazyClass11GravitationSim />}
      />
    );
  } else if (entryId === 'xi-8-not-3') {
    contentToRender = (
      <LazyCollapsedLabDrawer
        title="Tensile Stress–Strain Curve & Elastic Moduli Studio"
        subtitle="Pull Mild Steel, Copper, Cast Iron & Rubber through Hooke’s region to fracture, check elastic recovery & compare Steel vs. Rubber"
        labBadge="Class XI Solids Lab"
        defaultExpanded={true}
        renderSim={() => <LazyClass11SolidsSim />}
      />
    );
  } else if (entryId === 'xi-9-fluids-sim-slot') {
    contentToRender = (
      <LazyCollapsedLabDrawer
        title="Bernoulli Flow, Torricelli Efflux, Terminal Velocity & Capillary Rise Studio"
        subtitle="Test Continuity & Bernoulli pressure drop, Torricelli symmetric efflux jets, Stokes terminal speed & Capillary meniscus curvature"
        labBadge="Class XI Fluids Lab"
        defaultExpanded={true}
        renderSim={() => <LazyClass11FluidsSim />}
      />
    );
  } else if (entryId === 'xi-10-not-8') {
    mountAtBottom = true;
    contentToRender = (
      <LazyCollapsedLabDrawer
        title="Phase-Change Heating Curve & Blackbody Radiation Studio"
        subtitle="Heat ice (−20°C) through melting & boiling plateaus to steam (130°C) and explore live Wien–Stefan blackbody spectra."
        labBadge="Class XI Thermal Lab"
        defaultExpanded={true}
        renderSim={() => <LazyClass11ThermalSim initialTab="heating" hideHeader={true} />}
      />
    );
  } else if (entryId === 'xi-10-not-9') {
    mountAtBottom = true;
    contentToRender = (
      <LazyCollapsedLabDrawer
        title="Phase-Change Heating Curve & Blackbody Radiation Studio"
        subtitle="Heat ice (−20°C) through melting & boiling plateaus to steam (130°C) and explore live Wien–Stefan blackbody spectra."
        labBadge="Class XI Thermal Lab"
        defaultExpanded={true}
        renderSim={() => <LazyClass11ThermalSim initialTab="blackbody" hideHeader={true} />}
      />
    );
  } else if (entryId === 'xi-11-not-3') {
    contentToRender = (
      <LazyCollapsedLabDrawer
        title="P–V Indicator Diagram, Piston-Cylinder & First Law Energy Studio"
        subtitle="Explore Isobaric, Isochoric, Isothermal & Adiabatic processes with shaded work ΔW, cyclic loop area & ΔU path independence"
        labBadge="Class XI Thermodynamics Lab"
        defaultExpanded={true}
        renderSim={() => <LazyClass11ThermodynamicsSim />}
      />
    );
  } else if (entryId === 'xi-12-not-4') {
    contentToRender = (
      <LazyCollapsedLabDrawer
        title="2D Kinetic Gas Chamber, Speed Distribution & Mean Free Path Studio"
        subtitle="Simulate P–V–T wall impacts, He vs. Ar equipartition speeds, live mean free path zig-zag trails & molecular degrees of freedom f"
        labBadge="Class XI Kinetic Theory Lab"
        defaultExpanded={true}
        renderSim={() => <LazyClass11KineticTheorySim />}
      />
    );
  } else if (entryId === 'xi-13-not-3') {
    contentToRender = (
      <LazyCollapsedLabDrawer
        title="SHM Reference-Circle Phasor, Energy Well & Pendulum/Springs Studio"
        subtitle="Explore UCM projection onto horizontal SHM, π/2 & π x–v–a phase offsets, double-frequency 2ν energy well, g_eff pendulum & series/parallel springs"
        labBadge="Class XI Oscillations Lab"
        defaultExpanded={true}
        renderSim={() => <LazyClass11OscillationsSim />}
      />
    );
  } else if (entryId === 'xi-14-not-3') {
    contentToRender = (
      <LazyCollapsedLabDrawer
        title="Standing Waves, Organ Pipes & Live Acoustic Beats Studio"
        subtitle="Explore Stretched String, Open/Closed Pipe normal modes, travelling wave decomposition, live Web Audio beats & rigid vs. free reflection"
        labBadge="Class XI Waves Lab"
        defaultExpanded={true}
        renderSim={() => <LazyClass11WavesSim />}
      />
    );
  } else if (entryId === 'xii-9-der-4') {
    contentToRender = (
      <LazyCollapsedLabDrawer
        title="Lens Maker’s Formula & Immersion Studio"
        subtitle="Explore 1/f = (n₂/n₁ − 1)(1/R₁ − 1/R₂), water immersion 4× focal shift, index matching & denser liquid sign flip"
        labBadge="Class XII Ray Optics Lab"
        defaultExpanded={true}
        renderSim={() => <LazyClass12LensMakerSim />}
      />
    );
  } else if (entryId === 'xii-10-der-5') {
    contentToRender = (
      <LazyCollapsedLabDrawer
        title="Young’s Double-Slit Interference (YDSE) Studio"
        subtitle="Tune VIBGYOR wavelength λ, slit separation d & screen D with live coherent wavelets, path-difference Δx & β = λD/d"
        labBadge="Class XII Wave Optics Lab"
        defaultExpanded={true}
        renderSim={() => <LazyClass12YDSESim />}
      />
    );
  } else if (entryId === 'xii-11-der-1') {
    mountAtBottom = true;
    contentToRender = (
      <LazyCollapsedLabDrawer
        title="Photoelectric Effect & Stopping Potential Studio"
        subtitle={
          <>
            Test Caesium, Sodium &amp; Zinc cathodes with live quartz photo-tube electrons, K<sub>max</sub> vs ν (slope = h) &amp; intensity-invariant −V<sub>0</sub>.
          </>
        }
        labBadge="Class XII Dual Nature Lab"
        defaultExpanded={true}
        renderSim={() => <LazyClass12PhotoelectricSim hideHeader={true} />}
      />
    );
  }

  if (!contentToRender) return;

  let labContainer = targetElement.querySelector<HTMLElement>('.interactive-lab-mount');
  if (!labContainer) {
    labContainer = document.createElement('div');
    labContainer.className = 'interactive-lab-mount not-prose my-4';
    if (mountAtBottom) {
      targetElement.appendChild(labContainer);
    } else {
      const stmtBox = targetElement.querySelector('.tcb-statement');
      if (stmtBox && stmtBox.nextSibling) {
        targetElement.insertBefore(labContainer, stmtBox.nextSibling);
      } else {
        targetElement.prepend(labContainer);
      }
    }
  }

  let root = LAB_ROOTS_MAP.get(labContainer);
  if (!root) {
    root = createRoot(labContainer);
    LAB_ROOTS_MAP.set(labContainer, root);
  }

  root.render(contentToRender);
}

if (typeof window !== 'undefined') {
  window.__renderPhysicsContentIntoNode__ = renderPhysicsContentIntoNode;
}

/* ==========================================================================
   2A-2. DYNAMIC CURRICULUM CATEGORY LABELS (CORE DERIVATIONS vs CHAPTER NOTES)
   ========================================================================== */
export function updateDynamicCategoryLabels(overrideClass?: string): void {
  if (typeof document === 'undefined') return;

  const portalState = typeof window.__getPortalState__ === 'function' ? window.__getPortalState__() : null;
  const currentClass =
    overrideClass ||
    portalState?.activeClass ||
    document.querySelector<HTMLElement>('.class-switch-btn.bg-slate-900')?.dataset.class ||
    document.getElementById('header-class-badge')?.textContent?.replace(/^Class\s*/i, '').trim() ||
    'XII';

  const isJunior =
    currentClass === 'X' ||
    currentClass === 'IX' ||
    currentClass === 'XI' ||
    currentClass === 'Class X' ||
    currentClass === 'Class IX' ||
    currentClass === 'Class XI';

  // 1. Top navigation bar tabs
  const derivationsNavBtn = document.querySelector<HTMLElement>('.header-cat-link[data-nav-cat="derivations"]');
  if (derivationsNavBtn) {
    const target = 'Chapter Notes';
    if (derivationsNavBtn.textContent !== target) {
      derivationsNavBtn.textContent = target;
    }
  }

  const competitiveNavBtn = document.querySelector<HTMLElement>('.header-cat-link[data-nav-cat="competitive"]');
  if (competitiveNavBtn) {
    const target = 'CBQ';
    if (competitiveNavBtn.textContent !== target) {
      competitiveNavBtn.textContent = target;
    }
  }

  // 2. Chapter "Filter High-Yield Content" filter pills
  const catDerivBtn = document.querySelector<HTMLElement>('.cat-tab-btn[data-cat="derivations"]');
  if (catDerivBtn) {
    const label = 'Chapter Notes';
    const countEl = document.getElementById('tab-count-derivations');
    const countVal = countEl?.textContent?.replace(/[()]/g, '').trim() || '0';
    const isActive = catDerivBtn.classList.contains('bg-slate-900') || portalState?.activeCategory === 'derivations';
    const countSpan = `<span class="ml-1 ${isActive ? 'text-slate-200 dark:text-slate-700 opacity-90' : 'opacity-75'}" id="tab-count-derivations">(${countVal})</span>`;
    const targetHtml = `${label} ${countSpan}`;
    if (catDerivBtn.innerHTML !== targetHtml) {
      catDerivBtn.innerHTML = targetHtml;
    }
    if (isActive && (!catDerivBtn.classList.contains('text-white') || !catDerivBtn.classList.contains('bg-slate-900'))) {
      catDerivBtn.className = 'cat-tab-btn px-3 sm:px-3.5 py-1.5 sm:py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all border bg-slate-900 dark:bg-white text-white dark:text-slate-900 border-slate-900 dark:border-white shadow-xs whitespace-nowrap shrink-0';
    }
  }

  const catCompBtn = document.querySelector<HTMLElement>('.cat-tab-btn[data-cat="competitive"]');
  if (catCompBtn) {
    const label = '★ CBQ';
    const countEl = document.getElementById('tab-count-competitive');
    const countVal = countEl?.textContent?.replace(/[()]/g, '').trim() || '0';
    const isActive = catCompBtn.classList.contains('bg-slate-900') || portalState?.activeCategory === 'competitive';
    const countSpan = `<span class="ml-1 ${isActive ? 'text-slate-200 dark:text-slate-700 opacity-90' : 'opacity-75'}" id="tab-count-competitive">(${countVal})</span>`;
    const targetHtml = `${label} ${countSpan}`;
    if (catCompBtn.innerHTML !== targetHtml) {
      catCompBtn.innerHTML = targetHtml;
    }
    if (isActive && (!catCompBtn.classList.contains('text-white') || !catCompBtn.classList.contains('bg-slate-900'))) {
      catCompBtn.className = 'cat-tab-btn px-3 sm:px-3.5 py-1.5 sm:py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all border bg-slate-900 dark:bg-white text-white dark:text-slate-900 border-slate-900 dark:border-white shadow-xs whitespace-nowrap shrink-0';
    }
  }

  // 3. Chapter header item-count summary
  const headerCounters = document.getElementById('header-counters');
  if (headerCounters) {
    headerCounters.querySelectorAll('span').forEach((span) => {
      const rawText = span.textContent || '';
      if (rawText.includes('Derivations:') || rawText.includes('Chapter Notes:')) {
        const strong = span.querySelector('strong');
        const countVal = strong ? strong.textContent : '0';
        const expected = `Chapter Notes: <strong class="text-slate-900 dark:text-white font-bold">${countVal}</strong>`;
        if (span.innerHTML !== expected) {
          span.innerHTML = expected;
        }
      }
      if (rawText.includes('Competitive Edge:') || rawText.includes('CBQ:')) {
        const strong = span.querySelector('strong');
        const countVal = strong ? strong.textContent : '0';
        const expected = `CBQ: <strong class="text-slate-900 dark:text-white font-bold">${countVal}</strong>`;
        if (span.innerHTML !== expected) {
          span.innerHTML = expected;
        }
      }
    });
  }

  // 4. Any category badge displayed on content cards & context-aware focus buttons
  const feed = document.getElementById('student-cards-feed');
  if (feed) {
    feed.querySelectorAll<HTMLElement>('article').forEach((article) => {
      article.querySelectorAll<HTMLElement>('span').forEach((span) => {
        const trimmed = span.textContent?.trim();
        if (trimmed === 'Core Derivations' || trimmed === 'Chapter Notes') {
          const target = isJunior ? 'Chapter Notes' : 'Core Derivations';
          if (span.textContent !== target) {
            span.textContent = target;
          }
        }
      });

      // Update Focus button label
      const focusBtn = article.querySelector<HTMLElement>('.card-focus-btn');
      const focusBtnSpan = focusBtn?.querySelector<HTMLElement>('span');
      if (focusBtn && focusBtnSpan && focusBtnSpan.textContent !== 'Exit Focus') {
        const cat = article.dataset.category || portalState?.activeCategory || 'derivations';
        const isDeriv = cat === 'derivations' || cat === 'Core Derivations';
        const expected = 'Focus';
        if (focusBtnSpan.textContent !== expected) {
          focusBtnSpan.textContent = expected;
        }
        focusBtn.setAttribute('title', isDeriv ? 'Focus Note' : 'Focus Problem');
      }
    });

    // Empty-state card notice
    const emptyStateP = feed.querySelector<HTMLElement>('.text-slate-500');
    if (emptyStateP) {
      if (isJunior && emptyStateP.innerHTML.includes('Core Derivations')) {
        emptyStateP.innerHTML = emptyStateP.innerHTML.replace(/Core Derivations/g, 'Chapter Notes');
      } else if (!isJunior && emptyStateP.innerHTML.includes('Chapter Notes')) {
        emptyStateP.innerHTML = emptyStateP.innerHTML.replace(/Chapter Notes/g, 'Core Derivations');
      }
    }
  }

  // Authoring studio live preview badge
  const prevCatBadge = document.getElementById('prev-cat-badge');
  if (prevCatBadge) {
    const text = prevCatBadge.textContent?.trim();
    if (text === 'Core Derivations' || text === 'Chapter Notes') {
      const target = isJunior ? 'Chapter Notes' : 'Core Derivations';
      if (prevCatBadge.textContent !== target) {
        prevCatBadge.textContent = target;
      }
    }
  }
}

/* ==========================================================================
   2B. UNIVERSAL DOM MATH ENHANCER FOR ALL TITLES, FORMULA SHEETS, CAPTIONS & MODALS
   ========================================================================== */
function enhanceDomMathEverywhere() {
  if (typeof document === 'undefined') return;

  updateDynamicCategoryLabels();

  // 1. Main Student Feed & Focus Modal Card Titles & Card Bodies (#student-cards-feed article)
  const studentFeed = document.getElementById('student-cards-feed');
  if (studentFeed) {
    studentFeed.querySelectorAll<HTMLElement>('article').forEach((article) => {
      const h2 = article.querySelector<HTMLElement>('h2');
      if (h2 && h2.getAttribute('data-math-rendered') !== 'true') {
        if (!h2.querySelector('.katex')) {
          const titleSlot = h2.querySelector<HTMLElement>('.top25-title-slot');
          const targetEl = titleSlot || h2;
          const rawTitle = targetEl.textContent || '';
          targetEl.innerHTML = renderMathInText(rawTitle);
        }
        h2.setAttribute('data-math-rendered', 'true');
      }

      // Re-render standard chapter card bodies using App.tsx's auto-healing renderer once
      const focusBtn = article.querySelector<HTMLElement>('button[data-focus-id]');
      const bodySlot = article.querySelector<HTMLElement>('.card-body-slot');
      const entryId = focusBtn?.getAttribute('data-focus-id') || '';
      const matchedEntry = entryId ? getCachedEntryById(entryId) : undefined;
      if (focusBtn && bodySlot && bodySlot.getAttribute('data-healed-rendered') !== 'true') {
        if (matchedEntry && matchedEntry.content) {
          bodySlot.setAttribute('data-healed-rendered', 'true');
          renderPhysicsContentIntoNode(matchedEntry.content, bodySlot, matchedEntry);
        } else {
          bodySlot.setAttribute('data-healed-rendered', 'true');
        }
      }

      // Context-aware section headings for Class IX & X vs XI & XII
      const portalState = typeof window.__getPortalState__ === 'function' ? window.__getPortalState__() : null;
      const classLevel = matchedEntry?.classLevel || article.dataset.classLevel || portalState?.activeClass || 'XII';
      const category = matchedEntry?.category || article.dataset.category || portalState?.activeCategory || 'derivations';
      const isJunior = classLevel === 'X' || classLevel === 'IX' || classLevel === 'Class X' || classLevel === 'Class IX';
      const isDeriv = category === 'derivations' || category === 'Core Derivations';

      article.querySelectorAll<HTMLElement>('.tcb-box').forEach((box) => {
        const headerSpan = box.querySelector<HTMLElement>('.tcb-header span');
        if (!headerSpan) return;
        if (box.classList.contains('tcb-statement')) {
          if (box.dataset.mergedHeading === 'true' || box.classList.contains('tcb-has-topic-heading')) return;
          const expected = isJunior ? (isDeriv ? 'Concept Overview & Key Terms' : 'Question / Scenario') : (isDeriv ? 'Theorem / Problem Statement' : 'Problem Statement');
          if (headerSpan.textContent !== expected) headerSpan.textContent = expected;
        } else if (box.classList.contains('tcb-derivation')) {
          if (box.dataset.customLabel === 'true' || box.dataset.labelResolved === 'true') return;
          const rawContentText = matchedEntry?.content || box.querySelector('.tcb-body')?.innerHTML || '';
          const expected = resolveEntryBlockLabel(
            matchedEntry || {
              classLevel: classLevel as PhysicsEntry['classLevel'],
              category: category as PhysicsEntry['category'],
              title: article.querySelector('h2')?.textContent || '',
            },
            rawContentText,
          );
          if (headerSpan.textContent !== expected) headerSpan.textContent = expected;
        } else if (box.classList.contains('tcb-result')) {
          const expected = isJunior ? (isDeriv ? 'Key Takeaways & Formulas' : 'Final Answer') : 'Key Result & Final Formula';
          if (headerSpan.textContent !== expected) headerSpan.textContent = expected;
        }
      });
    });

    // Enhance SVG text within student feed
    enhanceSvgVectorLabels(studentFeed);
  }

  // 2. Figure Captions (<figcaption class="physics-figcaption">) anywhere in the document
  document.querySelectorAll<HTMLElement>('figcaption.physics-figcaption').forEach((cap) => {
    // Always remove duplicate "Figure: Figure" prefix even if KaTeX already rendered inside
    if (/^\s*Figure:\s*Figure\b/i.test(cap.innerHTML)) {
      cap.innerHTML = cap.innerHTML.replace(/^(\s*)Figure:\s*(?=Figure\b)/i, '$1');
    }

    const rawCap = cap.textContent || '';
    const hasCorruptedVecOrSqrt = /[\u20D7\u25AF√]/.test(rawCap) || /\\[a-zA-Z]+/.test(rawCap);

    if (
      (cap.getAttribute('data-math-rendered') === 'true' || cap.querySelector('.katex')) &&
      !hasCorruptedVecOrSqrt
    ) {
      cap.setAttribute('data-math-rendered', 'true');
      return;
    }

    const cleanedCap = sanitizeCaptionAndVectorText(rawCap, true);
    const capPrefix = /^figure\b/i.test(cleanedCap.trim()) ? '' : 'Figure: ';
    cap.innerHTML = `${capPrefix}${renderMathInText(cleanedCap)}`;
    cap.setAttribute('data-math-rendered', 'true');
  });

  // 3. Formula & Graph Sheet Modal (#formula-sheet-body)
  const fsBody = document.getElementById('formula-sheet-body');
  if (fsBody && !fsBody.closest('.hidden')) {
    fsBody.querySelectorAll<HTMLTableRowElement>('tbody tr').forEach((tr) => {
      const cells = tr.querySelectorAll<HTMLTableCellElement>('td');
      cells.forEach((td, colIdx) => {
        const rawCell = td.textContent || '';
        const hasBareSubOrLatex = rawCell.includes('$') || rawCell.includes('\\') || /[_^][A-Za-z0-9{]/.test(rawCell);
        if (td.querySelector('.katex') || ((td.getAttribute('data-math-rendered') === 'true' || td.querySelector('.katex')) && !hasBareSubOrLatex)) {
          td.setAttribute('data-math-rendered', 'true');
          return;
        }
        const isFormulaCol = colIdx === 1;
        const isDimensionsCol = colIdx === 3;
        if (hasBareSubOrLatex || ((isFormulaCol || isDimensionsCol) && /[=+\-*/^_\[\]]/.test(rawCell))) {
          td.innerHTML = renderMathInText(rawCell, isFormulaCol || isDimensionsCol);
        }
        td.setAttribute('data-math-rendered', 'true');
      });
    });

    // Graph Titles (h4) and Graph Takeaways (p) inside #formula-sheet-body
    fsBody.querySelectorAll<HTMLElement>('h4, p').forEach((el) => {
      const rawText = el.textContent || '';
      const hasUnrenderedMath = rawText.includes('$') || rawText.includes('\\') || /[_^][A-Za-z0-9{]/.test(rawText);
      if (el.querySelector('.katex') || ((el.getAttribute('data-math-rendered') === 'true' || el.querySelector('.katex')) && !hasUnrenderedMath)) {
        el.setAttribute('data-math-rendered', 'true');
        return;
      }
      if (hasUnrenderedMath) {
        const takeawaySpan = el.querySelector('span.font-bold, strong');
        if (takeawaySpan && el.tagName.toLowerCase() === 'p') {
          const prefixHtml = takeawaySpan.outerHTML;
          const restText = rawText.replace(takeawaySpan.textContent || '', '').trim();
          el.innerHTML = `${prefixHtml} ${renderMathInText(restText)}`;
        } else {
          el.innerHTML = renderMathInText(rawText);
        }
      }
      el.setAttribute('data-math-rendered', 'true');
    });

    enhanceSvgVectorLabels(fsBody);
  }

  // 4. Authoring Studio Live Preview Title (#prev-title) and Body (#prev-rendered-body)
  const prevTitle = document.getElementById('prev-title');
  const edTitle = document.getElementById('ed-title') as HTMLInputElement | null;
  if (prevTitle && edTitle) {
    const sourceTitle = edTitle.value.trim() || 'Untitled Entry Preview';
    if (prevTitle.getAttribute('data-source-title') !== sourceTitle) {
      prevTitle.setAttribute('data-source-title', sourceTitle);
      prevTitle.innerHTML = renderMathInText(sourceTitle);
    }
  }

  const edContent = document.getElementById('ed-content') as HTMLTextAreaElement | null;
  const prevRenderedBody = document.getElementById('prev-rendered-body');
  if (edContent && prevRenderedBody && !prevRenderedBody.closest('.hidden')) {
    const val = edContent.value || '';
    if (prevRenderedBody.getAttribute('data-protected-sig') !== val && val.trim().length > 0) {
      prevRenderedBody.setAttribute('data-protected-sig', val);
      renderPhysicsContentIntoNode(val, prevRenderedBody);
    }
  }

  // 5. Load Existing Entry Modal (#load-entry-list)
  const loadEntryList = document.getElementById('load-entry-list');
  if (loadEntryList && !loadEntryList.closest('.hidden')) {
    loadEntryList.querySelectorAll<HTMLElement>('.load-item-row p').forEach((pEl) => {
      const rawTitle = pEl.textContent || '';
      const hasBareSub = rawTitle.includes('$') || rawTitle.includes('\\') || /[_^][A-Za-z0-9{]/.test(rawTitle);
      if ((pEl.getAttribute('data-math-rendered') === 'true' || pEl.querySelector('.katex')) && !hasBareSub) {
        pEl.setAttribute('data-math-rendered', 'true');
        return;
      }
      if (hasBareSub) {
        pEl.innerHTML = renderMathInText(rawTitle);
      }
      pEl.setAttribute('data-math-rendered', 'true');
    });
  }
}

/* ==========================================================================
   3. TOP 25 CBSE BOARD DERIVATIONS REVISION CONTROLLER
   ========================================================================== */
type Top25FilterMode = 'all' | '5M' | '3M' | 'unrevised';

function loadRevisedSet(): Set<string> {
  try {
    const raw = localStorage.getItem(TOP25_STORAGE_KEY);
    if (!raw) return new Set();
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed)) return new Set(parsed.map(String));
  } catch (_) {
    // ignore storage errors
  }
  return new Set();
}

function saveRevisedSet(set: Set<string>): void {
  try {
    localStorage.setItem(TOP25_STORAGE_KEY, JSON.stringify(Array.from(set)));
  } catch (_) {
    // ignore storage errors
  }
}

function syncDefaultEntriesToLocalStorage(): PhysicsEntry[] {
  const defaultEntries = getCachedEntries();
  const defaultMap = new Map<string, PhysicsEntry>();
  for (const item of defaultEntries) {
    defaultMap.set(item.id, item);
  }
  try {
    const raw = localStorage.getItem(DB_STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (parsed && Array.isArray(parsed.entries) && parsed.entries.length > 0) {
        const merged = parsed.entries.map((entry: PhysicsEntry) =>
          defaultMap.has(entry.id) ? (defaultMap.get(entry.id) as PhysicsEntry) : entry
        );
        const existingIds = new Set(merged.map((e: PhysicsEntry) => e.id));
        for (const item of defaultEntries) {
          if (!existingIds.has(item.id)) {
            merged.push(item);
          }
        }
        parsed.entries = merged;
        localStorage.setItem(DB_STORAGE_KEY, JSON.stringify(parsed));
        return merged;
      }
    }
  } catch (_) {
    // fallback to loaded cache
  }
  return defaultEntries;
}

function getAllCurrentEntries(): PhysicsEntry[] {
  return syncDefaultEntriesToLocalStorage();
}

function mountTop25BoardController() {
  if (typeof document === 'undefined' || window.__TOP25_CONTROLLER_MOUNTED__) return;

  const sidebar = document.getElementById('student-sidebar');
  const chapterList = document.getElementById('chapter-list-container');
  const studentFeed = document.getElementById('student-cards-feed');
  const catTabsContainer = document.getElementById('category-tabs-container');
  const headerClassBadge = document.getElementById('header-class-badge');
  const headerChapterNum = document.getElementById('header-chapter-num');
  const headerChapterTitle = document.getElementById('header-chapter-title');
  const headerCounters = document.getElementById('header-counters');
  const sidebarBackdrop = document.getElementById('sidebar-backdrop');

  if (!sidebar || !chapterList || !studentFeed || !catTabsContainer) return;
  window.__TOP25_CONTROLLER_MOUNTED__ = true;

  // Observe DOM changes so every card title, formula sheet cell, caption, and modal renders via renderMathInText safely without mutation loops
  let isEnhancingDom = false;
  let domEnhanceTimer: number | null = null;

  const triggerDomMathEnhance = () => {
    if (isEnhancingDom) return;
    if (domEnhanceTimer !== null) return;
    domEnhanceTimer = window.setTimeout(() => {
      domEnhanceTimer = null;
      if (isEnhancingDom) return;
      isEnhancingDom = true;
      try {
        domObserver.disconnect();
        enhanceDomMathEverywhere();
      } finally {
        isEnhancingDom = false;
        const currentFeed = document.getElementById('student-cards-feed');
        if (currentFeed) {
          domObserver.observe(currentFeed, { childList: true, subtree: false });
        }
      }
    }, 40);
  };

  const domObserver = new MutationObserver(() => {
    triggerDomMathEnhance();
  });

  // Initial enhancement pass
  triggerDomMathEnhance();

  let isTop25Active = false;
  let activeFilter: Top25FilterMode = 'all';
  let focusedTop25Id: string | null = null;
  let revisedSet = loadRevisedSet();

  const catTabsWrapper = catTabsContainer.parentElement as HTMLElement;

  // Clean up any stray simulation elements if present
  const straySimHeaderBtn = document.getElementById('interactive-simulations-btn');
  if (straySimHeaderBtn) straySimHeaderBtn.remove();
  const strayCatSimTabBtn = document.getElementById('cat-tab-simulations-btn');
  if (strayCatSimTabBtn) strayCatSimTabBtn.remove();
  const straySimRoot = document.getElementById('interactive-simulations-root');
  if (straySimRoot) straySimRoot.remove();

  const formulaSheetBtn = document.getElementById('formula-sheet-btn');
  const fullscreenReaderBtn = document.getElementById('fullscreen-reader-btn');
  const driveNotesBtn = document.getElementById('drive-notes-btn');

  function applyCompactChapterHeaderActionBar() {
    // Ensure stray simulation elements are removed
    const sBtn = document.getElementById('interactive-simulations-btn');
    if (sBtn) sBtn.remove();
    const cBtn = document.getElementById('cat-tab-simulations-btn');
    if (cBtn) cBtn.remove();
    const sRoot = document.getElementById('interactive-simulations-root');
    if (sRoot) sRoot.remove();

    if (driveNotesBtn && driveNotesBtn.getAttribute('data-label-shortened') !== 'true') {
      const svgEl = driveNotesBtn.querySelector('svg');
      const svgHtml = svgEl ? svgEl.outerHTML : '';
      driveNotesBtn.innerHTML = `${svgHtml}<span>Drive Notes (PDF)</span>`;
      driveNotesBtn.setAttribute('data-label-shortened', 'true');
    }

    const actionBarContainer = (formulaSheetBtn?.parentElement ||
      driveNotesBtn?.parentElement ||
      fullscreenReaderBtn?.parentElement) as HTMLElement | null;
    if (actionBarContainer) {
      actionBarContainer.className = 'flex flex-wrap items-center gap-2.5 shrink-0 max-w-full';
    }

    if (formulaSheetBtn) {
      const portalState = typeof window.__getPortalState__ === 'function' ? window.__getPortalState__() : null;
      const currentClass = portalState?.activeClass || 'XII';
      const currentChapter = Number(portalState?.activeChapter || 1);
      const hasFormulaSheet = hasFormulaSheetForChapter(currentClass, currentChapter);

      if (hasFormulaSheet) {
        formulaSheetBtn.classList.remove('hidden');
        formulaSheetBtn.style.display = '';
        formulaSheetBtn.className =
          'inline-flex items-center justify-center gap-2 px-3.5 py-2 rounded-xl border border-indigo-200 bg-indigo-50/80 hover:bg-indigo-100 text-indigo-900 text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer';
      } else {
        formulaSheetBtn.classList.add('hidden');
        formulaSheetBtn.style.display = 'none';
      }
    }

    if (driveNotesBtn) {
      driveNotesBtn.className =
        'inline-flex items-center justify-center gap-2 px-3.5 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold shadow-sm transition-colors whitespace-nowrap shrink-0';
    }

    if (fullscreenReaderBtn) {
      const isPressed = fullscreenReaderBtn.getAttribute('aria-pressed') === 'true';
      fullscreenReaderBtn.className = isPressed
        ? 'inline-flex items-center justify-center gap-2 px-3.5 py-2 rounded-xl border border-slate-900 bg-slate-900 hover:bg-slate-800 text-white text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer'
        : 'inline-flex items-center justify-center gap-2 px-3.5 py-2 rounded-xl border border-slate-200 bg-slate-50 hover:bg-slate-100 text-slate-700 text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer';
    }
  }

  if (fullscreenReaderBtn) {
    fullscreenReaderBtn.addEventListener('click', () => {
      setTimeout(applyCompactChapterHeaderActionBar, 0);
    });
  }

  function updateDynamicCbqLabels() {
    updateDynamicCategoryLabels();
  }

  // 1. Create Sidebar Prominent Button slot directly below Class XII / Class XI switcher (Class XII only)
  const sidebarBtnWrap = document.createElement('div');
  sidebarBtnWrap.id = 'top25-sidebar-slot';
  sidebarBtnWrap.className = 'px-3 pt-3 pb-1 border-b border-slate-200 dark:border-slate-800 bg-slate-50/60 dark:bg-slate-900/50 shrink-0';
  sidebar.insertBefore(sidebarBtnWrap, chapterList);

  // 2. Top Nav Quick Button (#top25-header-nav-btn) is rendered via React Portal inside App() strictly when {isClass12 && (...)}
  const staleTopNavBtn = document.getElementById('top25-header-nav-btn');
  if (staleTopNavBtn) staleTopNavBtn.remove();

  // 3. Create Top 25 Progress & Filter Panel (replaces category tabs when Top 25 mode is active)
  const top25Panel = document.createElement('div');
  top25Panel.id = 'top25-revision-panel';
  top25Panel.className = 'hidden mt-6 pt-5 border-t border-slate-100 dark:border-slate-800';
  if (catTabsWrapper && catTabsWrapper.parentElement) {
    catTabsWrapper.parentElement.appendChild(top25Panel);
  }

  function renderSidebarTop25Button() {
    const portalState = typeof window.__getPortalState__ === 'function' ? window.__getPortalState__() : null;
    const currentClass = portalState?.activeClass || 'XII';
    if (!isClass12Curriculum(currentClass)) {
      sidebarBtnWrap.innerHTML = '';
      sidebarBtnWrap.classList.add('hidden');
      sidebarBtnWrap.style.display = 'none';
      return;
    }

    sidebarBtnWrap.classList.remove('hidden');
    sidebarBtnWrap.style.display = '';

    const doneCount = TOP_25_BOARD_DERIVATIONS.filter((item) => revisedSet.has(item.id)).length;
    sidebarBtnWrap.innerHTML = `
      <button
        type="button"
        id="top25-sidebar-trigger-btn"
        class="w-full text-left p-3 rounded-xl border transition-all flex items-start justify-between gap-2.5 cursor-pointer ${
          isTop25Active
            ? 'bg-slate-900 text-white border-slate-900 shadow-md ring-2 ring-amber-400/50'
            : 'bg-gradient-to-r from-amber-50/90 via-white to-indigo-50/60 dark:from-amber-950/40 dark:via-slate-900 dark:to-indigo-950/40 hover:from-amber-100/80 hover:to-indigo-100/60 text-slate-900 dark:text-slate-100 border-amber-300/90 dark:border-amber-700/70 shadow-sm'
        }"
      >
        <div class="min-w-0">
          <div class="flex items-center gap-1.5">
            <span class="text-xs sm:text-sm font-extrabold tracking-tight ${
              isTop25Active ? 'text-amber-300' : 'text-slate-900 dark:text-amber-200'
            }">⚡ Top 25 Board Derivations</span>
          </div>
          <p class="text-[11px] font-medium mt-0.5 leading-snug ${
            isTop25Active ? 'text-slate-300' : 'text-slate-600 dark:text-slate-400'
          }">
            All-Chapter Master Revision &bull; 3M &amp; 5M Sure-Shot
          </p>
        </div>
        <span class="inline-flex items-center px-2 py-0.5 rounded-md text-[11px] font-mono font-bold shrink-0 ${
          isTop25Active
            ? 'bg-amber-400/20 text-amber-200 border border-amber-400/40'
            : doneCount === 25
            ? 'bg-emerald-100 text-emerald-900 border border-emerald-300'
            : 'bg-slate-900 dark:bg-amber-500 text-white dark:text-slate-950'
        }">
          ${doneCount}/25
        </span>
      </button>
    `;

    const triggerBtn = document.getElementById('top25-sidebar-trigger-btn');
    if (triggerBtn) {
      triggerBtn.addEventListener('click', () => {
        activateTop25Mode();
        if (typeof window.__closeStudySidebarDrawer__ === 'function') {
          window.__closeStudySidebarDrawer__();
        } else if (sidebar && sidebarBackdrop) {
          sidebar.classList.add('-translate-x-full');
          sidebar.classList.remove('translate-x-0');
          sidebarBackdrop.classList.add('hidden');
        }
      });
    }
  }

  let isExitingTop25 = false;
  function exitTop25Mode() {
    if (isExitingTop25) return;
    const hadTop25Cards = Boolean(studentFeed?.querySelector('[data-top25-card="true"], #top25-show-all-btn'));
    if (!isTop25Active && !hadTop25Cards && top25Panel.classList.contains('hidden')) {
      return;
    }
    isExitingTop25 = true;
    try {
      isTop25Active = false;
      focusedTop25Id = null;
      window.__onTop25ModeChange__?.(false);
      if (catTabsWrapper) catTabsWrapper.classList.remove('hidden');
      top25Panel.classList.add('hidden');
      renderSidebarTop25Button();
      if (hadTop25Cards && typeof window.__renderStudentPortal__ === 'function') {
        if (studentFeed) studentFeed.innerHTML = '';
        window.__renderStudentPortal__();
      }
    } finally {
      isExitingTop25 = false;
    }
  }

  function activateTop25Mode() {
    // Only allow Top 25 Derivations mode for Class XII
    const portalState = typeof window.__getPortalState__ === 'function' ? window.__getPortalState__() : null;
    const currentClass = portalState?.activeClass || 'XII';
    if (!isClass12Curriculum(currentClass)) {
      exitTop25Mode();
      return;
    }

    isTop25Active = true;
    focusedTop25Id = null;
    window.__onTop25ModeChange__?.(true);
    renderTop25View();
  }

  function renderTop25View() {
    const portalState = typeof window.__getPortalState__ === 'function' ? window.__getPortalState__() : null;
    const currentClass = portalState?.activeClass || 'XII';
    if (!isClass12Curriculum(currentClass)) {
      exitTop25Mode();
      return;
    }
    if (!isTop25Active || !chapterList || !studentFeed) return;

    renderSidebarTop25Button();

    // Un-highlight regular chapter buttons in sidebar while Top 25 mode is active
    chapterList.querySelectorAll('.chapter-item-btn').forEach((btn) => {
      btn.className =
        'chapter-item-btn w-full text-left px-3 py-2 rounded-xl transition-colors flex items-start justify-between gap-2 text-slate-700 hover:bg-slate-100';
    });

    const total25 = TOP_25_BOARD_DERIVATIONS.length;
    const count5M = TOP_25_BOARD_DERIVATIONS.filter((d) => d.marksType === '5M').length;
    const count3M = TOP_25_BOARD_DERIVATIONS.filter((d) => d.marksType === '3M').length;
    const completedCount = TOP_25_BOARD_DERIVATIONS.filter((d) => revisedSet.has(d.id)).length;
    const remainingCount = total25 - completedCount;
    const pct = Math.round((completedCount / total25) * 100);

    // Update Top Chapter Header
    if (headerClassBadge) headerClassBadge.textContent = 'Class XII • All 14 Chapters';
    if (headerChapterNum) headerChapterNum.textContent = 'Master Board Revision • 3M & 5M Sure-Shot';
    if (headerChapterTitle) {
      headerChapterTitle.textContent = '⚡ Top 25 Most Repeated CBSE Board Derivations';
    }
    if (headerCounters) {
      headerCounters.innerHTML = `
        <span>Total Sure-Shot Derivations: <strong class="text-slate-800">${total25}</strong></span>
        <span aria-hidden="true">&middot;</span>
        <span>5-Mark Long Derivations: <strong class="text-slate-800">${count5M}</strong></span>
        <span aria-hidden="true">&middot;</span>
        <span>3-Mark Derivations: <strong class="text-slate-800">${count3M}</strong></span>
        <span aria-hidden="true">&middot;</span>
        <span>Revised: <strong class="text-emerald-700">${completedCount} / ${total25} (${pct}%)</strong></span>
      `;
    }

    // Hide standard category tabs and show Top 25 Checklist Progress & Filter Panel
    if (catTabsWrapper) catTabsWrapper.classList.add('hidden');
    top25Panel.classList.remove('hidden');

    const filterBtns: Array<{ id: Top25FilterMode; label: string; count: number }> = [
      { id: 'all', label: 'All 25 Derivations', count: total25 },
      { id: '5M', label: '5-Mark Long Derivations', count: count5M },
      { id: '3M', label: '3-Mark Derivations', count: count3M },
      { id: 'unrevised', label: 'Remaining (Unrevised)', count: remainingCount },
    ];

    top25Panel.innerHTML = `
      <!-- Revision Progress Tracker Box -->
      <div class="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/80 border border-slate-200/90 dark:border-slate-700 mb-4">
        <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 mb-2">
          <div class="flex items-center gap-2.5">
            <span class="text-xs sm:text-sm font-bold text-slate-900 dark:text-slate-100">
              Revision Progress: <span class="text-emerald-700 dark:text-emerald-400 font-mono">${completedCount} / ${total25}</span> Completed (${pct}%)
            </span>
          </div>
          <div class="flex items-center gap-2">
            <button
              type="button"
              id="top25-reset-progress-btn"
              class="px-2.5 py-1 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 hover:bg-slate-100 dark:hover:bg-slate-700 text-xs font-semibold text-slate-600 dark:text-slate-300 transition-colors cursor-pointer"
              ${completedCount === 0 ? 'disabled style="opacity:0.45;cursor:not-allowed;"' : ''}
            >
              Reset Progress
            </button>
          </div>
        </div>
        <div class="w-full h-2.5 bg-slate-200 dark:bg-slate-700 rounded-full overflow-hidden">
          <div
            class="h-full bg-emerald-600 dark:bg-emerald-500 transition-all duration-300 rounded-full"
            style="width: ${pct}%"
          ></div>
        </div>
      </div>

      <!-- Quick Filter Controls -->
      <div>
        <p class="text-xs font-semibold text-slate-500 dark:text-slate-400 mb-2">Filter Master Revision Derivations</p>
        <div class="flex flex-wrap gap-2 tabular-nums">
          ${filterBtns
            .map((f) => {
              const active = activeFilter === f.id;
              return `
                <button
                  type="button"
                  data-top25-filter="${f.id}"
                  class="top25-filter-btn px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all border whitespace-nowrap shrink-0 cursor-pointer ${
                    active
                      ? 'bg-slate-900 dark:bg-white text-white dark:text-slate-900 border-slate-900 dark:border-white shadow-xs'
                      : 'bg-white dark:bg-slate-800/80 text-slate-600 dark:text-slate-300 border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-700 hover:text-slate-900 dark:hover:text-white'
                  }"
                >
                  ${escapeHtml(f.label)} <span class="ml-1 opacity-75">(${f.count})</span>
                </button>
              `;
            })
            .join('')}
        </div>
      </div>
    `;

    const resetBtn = document.getElementById('top25-reset-progress-btn');
    if (resetBtn) {
      resetBtn.addEventListener('click', () => {
        revisedSet.clear();
        saveRevisedSet(revisedSet);
        renderTop25View();
      });
    }

    top25Panel.querySelectorAll('.top25-filter-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        const mode = (btn as HTMLElement).dataset.top25Filter as Top25FilterMode;
        if (mode) {
          activeFilter = mode;
          focusedTop25Id = null;
          renderTop25View();
        }
      });
    });

    // Filter the 25 items
    const allEntries = getAllCurrentEntries();
    const entryMap = new Map<string, PhysicsEntry>();
    allEntries.forEach((e) => entryMap.set(e.id, e));

    let filteredSpecs = TOP_25_BOARD_DERIVATIONS.filter((spec) => {
      if (activeFilter === '5M') return spec.marksType === '5M';
      if (activeFilter === '3M') return spec.marksType === '3M';
      if (activeFilter === 'unrevised') return !revisedSet.has(spec.id);
      return true;
    });

    if (focusedTop25Id) {
      filteredSpecs = filteredSpecs.filter((s) => s.id === focusedTop25Id);
    }

    if (filteredSpecs.length === 0) {
      studentFeed.innerHTML = `
        <div class="bg-white rounded-2xl border border-emerald-200 p-10 text-center">
          <h3 class="text-base font-bold text-slate-900 mb-1">All 25 Sure-Shot Board Derivations Revised!</h3>
          <p class="text-xs sm:text-sm text-slate-600 max-w-md mx-auto mb-4">
            You have completed every derivation in this filter. Switch to "All 25 Derivations" or click "Reset Progress" above to start a fresh revision pass.
          </p>
          <button type="button" id="top25-show-all-btn" class="px-4 py-2 rounded-xl bg-slate-900 text-white text-xs font-semibold hover:bg-slate-800">
            Show All 25 Derivations
          </button>
        </div>
      `;
      const showAllBtn = document.getElementById('top25-show-all-btn');
      if (showAllBtn) {
        showAllBtn.addEventListener('click', () => {
          activeFilter = 'all';
          renderTop25View();
        });
      }
      return;
    }

    studentFeed.innerHTML = '';

    filteredSpecs.forEach((spec) => {
      const isRevised = revisedSet.has(spec.id);
      const isFocused = focusedTop25Id === spec.id;

      // Dynamically assemble content from the underlying chapter entries (zero duplication)
      const matchedEntries = spec.entryIds
        .map((id) => entryMap.get(id))
        .filter((e): e is PhysicsEntry => Boolean(e));

      const combinedMarkdown =
        matchedEntries.length === 1
          ? matchedEntries[0].content
          : matchedEntries
              .map(
                (e, idx) =>
                  `### Part ${idx + 1}: ${e.title}\n\n${e.content}`
              )
              .join('\n\n---\n\n');

      const card = document.createElement('article');
      card.dataset.top25Card = 'true';
      card.className = isFocused
        ? 'bg-white dark:bg-slate-900 rounded-2xl border-2 border-indigo-600 dark:border-indigo-400 p-6 sm:p-10 shadow-md transition-all'
        : isRevised
        ? 'bg-emerald-50/20 dark:bg-emerald-950/20 rounded-2xl border border-emerald-300/90 dark:border-emerald-800 p-6 sm:p-8 transition-all'
        : 'bg-white dark:bg-slate-900/90 rounded-2xl border border-slate-200/80 dark:border-slate-800 p-6 sm:p-8 transition-all';

      card.innerHTML = `
        <div class="flex flex-wrap items-center justify-between gap-2.5 text-xs text-slate-500 dark:text-slate-400 mb-2.5">
          <div class="flex flex-wrap items-center gap-2">
            <span class="inline-flex items-center px-2.5 py-0.5 rounded-md text-xs font-mono font-bold bg-slate-900 dark:bg-indigo-600 text-amber-300 dark:text-white">
              #${spec.rank} of 25
            </span>
            <span aria-hidden="true">&middot;</span>
            <span class="font-semibold text-slate-800 dark:text-slate-200">${renderMathInText(spec.chapterLabel)}</span>
            <span aria-hidden="true">&middot;</span>
            <span class="inline-flex items-center px-2.5 py-0.5 rounded-md text-xs font-semibold ${
              spec.marksType === '5M'
                ? 'bg-indigo-50 dark:bg-indigo-950/60 text-indigo-900 dark:text-indigo-300 border border-indigo-200 dark:border-indigo-800/70'
                : 'bg-emerald-50 dark:bg-emerald-950/60 text-emerald-900 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800/70'
            }">
              ${renderMathInText(spec.pyqBadge)}
            </span>
          </div>

          <div class="flex flex-wrap items-center gap-2">
            <button
              type="button"
              data-revise-id="${escapeHtml(spec.id)}"
              class="top25-revise-btn inline-flex items-center gap-1.5 px-3 py-1 rounded-lg border text-xs font-bold transition-all whitespace-nowrap shrink-0 cursor-pointer ${
                isRevised
                  ? 'bg-emerald-600 text-white border-emerald-600 hover:bg-emerald-700'
                  : 'bg-white dark:bg-slate-800 hover:bg-emerald-50 dark:hover:bg-emerald-950/40 text-slate-700 dark:text-slate-300 hover:text-emerald-900 dark:hover:text-emerald-300 border-slate-300 dark:border-slate-700'
              }"
            >
              <span>${isRevised ? '✓ Revised' : '✓ Mark as Revised'}</span>
            </button>

            <button
              type="button"
              data-focus-top25="${escapeHtml(spec.id)}"
              class="top25-focus-btn inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg border text-xs font-semibold transition-all whitespace-nowrap shrink-0 cursor-pointer ${
                isFocused
                  ? 'bg-indigo-600 text-white border-indigo-600'
                  : 'bg-slate-50 dark:bg-slate-800/80 hover:bg-slate-100 dark:hover:bg-slate-700 text-slate-600 dark:text-slate-300 border-slate-200 dark:border-slate-700'
              }"
            >
              <span>${isFocused ? 'Exit Focus' : 'Focus Derivation'}</span>
            </button>
          </div>
        </div>

        <h2 data-math-rendered="true" class="text-xl sm:text-2xl font-bold text-slate-900 dark:text-slate-100 font-serif tracking-tight pb-3 mb-4 border-b border-slate-100 dark:border-slate-800">
          <span class="top25-title-slot">${renderMathInText(spec.title)}</span>
        </h2>

        <div class="physics-prose card-body-slot"></div>
      `;

      studentFeed.appendChild(card);

      const bodySlot = card.querySelector('.card-body-slot') as HTMLElement;
      renderPhysicsContentIntoNode(combinedMarkdown, bodySlot);

      const reviseBtn = card.querySelector('.top25-revise-btn');
      if (reviseBtn) {
        reviseBtn.addEventListener('click', () => {
          if (revisedSet.has(spec.id)) {
            revisedSet.delete(spec.id);
          } else {
            revisedSet.add(spec.id);
          }
          saveRevisedSet(revisedSet);
          renderTop25View();
        });
      }

      const focusBtn = card.querySelector('.top25-focus-btn');
      if (focusBtn) {
        focusBtn.addEventListener('click', () => {
          focusedTop25Id = focusedTop25Id === spec.id ? null : spec.id;
          renderTop25View();
          card.scrollIntoView({ behavior: 'smooth', block: 'start' });
        });
      }
    });
  }

  function updateTop25Visibility() {
    const portalState = typeof window.__getPortalState__ === 'function' ? window.__getPortalState__() : null;
    const currentClass = portalState?.activeClass || 'XII';
    const isClass12 = isClass12Curriculum(currentClass);

    // Exit Top 25 mode immediately if not Class XII
    if (!isClass12 && isTop25Active) {
      exitTop25Mode();
    }

    if (sidebarBtnWrap) {
      if (isClass12) {
        sidebarBtnWrap.classList.remove('hidden');
        sidebarBtnWrap.style.display = '';
        renderSidebarTop25Button();
      } else {
        sidebarBtnWrap.innerHTML = '';
        sidebarBtnWrap.classList.add('hidden');
        sidebarBtnWrap.style.display = 'none';
      }
    }
  }

  window.__activateTop25Mode__ = activateTop25Mode;
  window.__exitTop25Mode__ = exitTop25Mode;
  window.__updateTop25Visibility__ = updateTop25Visibility;

  // Exit Top 25 Mode whenever a user clicks a regular chapter in the sidebar, switches class, or clicks a regular category tab
  chapterList.addEventListener('click', (e) => {
    const target = (e.target as HTMLElement).closest('.chapter-item-btn') as HTMLElement | null;
    if (target) {
      if (isTop25Active) {
        exitTop25Mode();
      }
      setTimeout(() => {
        applyCompactChapterHeaderActionBar();
        updateDynamicCbqLabels();
      }, 0);
    }
  });

  catTabsContainer.querySelectorAll('.cat-tab-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      setTimeout(() => {
        applyCompactChapterHeaderActionBar();
        updateDynamicCbqLabels();
      }, 0);
    });
  });

  document.querySelectorAll('.class-switch-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const targetClass = (btn as HTMLElement).dataset.class;
      if (isTop25Active || !isClass12Curriculum(targetClass)) {
        exitTop25Mode();
      }
      updateDynamicCategoryLabels(targetClass);
      updateTop25Visibility();
      setTimeout(() => {
        updateTop25Visibility();
        updateDynamicCategoryLabels();
        applyCompactChapterHeaderActionBar();
      }, 0);
    });
  });

  window.addEventListener('physics-core:portal-state-change', (evt) => {
    const detail = (evt as CustomEvent<{ activeClass?: string }>).detail;
    const nextClass = detail?.activeClass || window.__getPortalState__?.()?.activeClass || 'XII';
    if (!isClass12Curriculum(nextClass) && isTop25Active) {
      exitTop25Mode();
    }
    updateTop25Visibility();
    updateDynamicCategoryLabels(nextClass);
    applyCompactChapterHeaderActionBar();
  });

  document.querySelectorAll('.header-cat-link').forEach((lnk) => {
    lnk.addEventListener('click', () => {
      if (isTop25Active) {
        exitTop25Mode();
      }
      setTimeout(() => {
        applyCompactChapterHeaderActionBar();
        updateDynamicCbqLabels();
      }, 0);
    });
  });

  renderSidebarTop25Button();
  updateTop25Visibility();
  updateDynamicCbqLabels();
  applyCompactChapterHeaderActionBar();
}

// Mount automatically when module loads or DOM is ready
if (typeof document !== 'undefined') {
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => setTimeout(mountTop25BoardController, 0));
  } else {
    setTimeout(mountTop25BoardController, 0);
  }
}

const LAST_STUDY_STORAGE_KEY = 'fluxlabLastStudyState';

const CLASS_TO_SLUG: Record<HubCurriculumClass, string> = {
  XII: 'class-12',
  XI: 'class-11',
  X: 'class-10',
  IX: 'class-9',
};

const SLUG_TO_CLASS: Record<string, HubCurriculumClass> = {
  'class-12': 'XII',
  'class-11': 'XI',
  'class-10': 'X',
  'class-9': 'IX',
};

const CLASS11_CHAPTER_SLUG_ALIASES: Record<string, number> = {
  'units-and-measurements': 1,
  'motion-in-a-straight-line': 2,
  'motion-in-a-plane': 3,
  'laws-of-motion': 4,
  'work-energy-and-power': 5,
  'system-of-particles-and-rotational-motion': 6,
  gravitation: 7,
  'mechanical-properties-of-solids': 8,
  'mechanical-properties-of-fluids': 9,
  'thermal-properties-of-matter': 10,
  thermodynamics: 11,
  'kinetic-theory': 12,
  oscillations: 13,
  waves: 14,
};

interface DerivAnchorAliasTarget {
  boxId?: string;
  entryId?: string;
  expandBoxId?: string;
}

const CLASS11_DERIV_ANCHOR_ALIASES: Record<string, DerivAnchorAliasTarget> = {
  'deriv-ch1-dimensional-homogeneity': { entryId: 'xi-1-not-4' },
  'deriv-ch1-deducing-relations': { boxId: 'deriv-ch1-dimensional-deduction' },
  'deriv-ch1-unit-conversion': { entryId: 'xi-1-not-5' },
  'deriv-ch2-kinematic-graphical': { boxId: 'deriv-ch2-kinematics-graph' },
  'deriv-ch2-kinematic-calculus': { boxId: 'deriv-ch2-kinematics-calculus' },
  'deriv-ch3-projectile-trajectory': { boxId: 'deriv-ch3-oblique-projectile' },
  'deriv-ch3-projectile-parameters': { boxId: 'deriv-ch3-oblique-projectile' },
  'deriv-ch3-horizontal-projectile': { entryId: 'xi-3-not-5' },
  'deriv-ch3-centripetal-acceleration': { boxId: 'deriv-ch3-centripetal-accel' },
  'deriv-ch4-second-law-impulse': { entryId: 'xi-4-not-2' },
  'deriv-ch4-friction-repose': { boxId: 'deriv-ch4-angle-of-repose' },
  'deriv-ch4-level-road': { entryId: 'xi-4-not-6', expandBoxId: 'deriv-ch4-banked-road' },
  'deriv-ch4-connected-bodies': { entryId: 'xi-4-not-4' },
  'deriv-ch5-work-energy-theorem': { boxId: 'deriv-ch5-work-energy-variable' },
  'deriv-ch5-spring-potential-energy': { boxId: 'deriv-ch5-spring-pe' },
  'deriv-ch5-mechanical-energy-free-fall': { entryId: 'xi-5-not-3' },
  'deriv-ch5-inelastic-collision-loss': { boxId: 'deriv-ch5-elastic-collision-1d' },
  'deriv-ch6-centre-of-mass': { boxId: 'deriv-ch6-com-rod' },
  'deriv-ch6-conservation-angular-momentum': { boxId: 'deriv-ch6-torque-angular-momentum' },
  'deriv-ch6-rotational-kinematics': { entryId: 'xi-6-not-6' },
  'deriv-ch6-rotational-dynamics': { boxId: 'deriv-ch6-rotational-ke-torque' },
  'deriv-ch7-keplers-laws': { boxId: 'deriv-ch7-kepler-second-law' },
  'deriv-ch7-g-and-earth-density': { boxId: 'deriv-ch7-g-altitude-depth' },
  'deriv-ch7-g-altitude': { boxId: 'deriv-ch7-g-altitude-depth' },
  'deriv-ch7-g-depth': { boxId: 'deriv-ch7-g-altitude-depth' },
  'deriv-ch7-gravitational-potential': { boxId: 'deriv-ch7-gravitational-pe' },
  'deriv-ch7-escape-speed': { boxId: 'deriv-ch7-escape-orbital-energy' },
  'deriv-ch7-orbital-speed-energy': { boxId: 'deriv-ch7-escape-orbital-energy' },
  'deriv-ch8-elastic-moduli': { entryId: 'xi-8-not-3' },
  'deriv-ch8-elastic-energy-density': { boxId: 'deriv-ch8-elastic-pe' },
  'deriv-ch9-pressure-depth-pascal': { boxId: 'deriv-pascals-law' },
  'deriv-ch9-pascal': { boxId: 'deriv-pascals-law' },
  'deriv-ch9-pascals-law': { boxId: 'deriv-pascals-law' },
  'deriv-ch9-depth-pressure': { boxId: 'deriv-pressure-depth' },
  'deriv-ch9-hydraulic-lift': { boxId: 'deriv-hydraulic-lift' },
  'deriv-ch9-equation-of-continuity': { boxId: 'deriv-equation-of-continuity' },
  'deriv-ch9-continuity': { boxId: 'deriv-equation-of-continuity' },
  'deriv-ch9-bernoullis-theorem': { boxId: 'deriv-bernoullis-principle' },
  'deriv-ch9-bernoulli': { boxId: 'deriv-bernoullis-principle' },
  'deriv-ch9-torricellis-law': { boxId: 'deriv-torricelli-law' },
  'deriv-ch9-torricelli': { boxId: 'deriv-torricelli-law' },
  'deriv-ch9-terminal-velocity': { boxId: 'deriv-terminal-velocity' },
  'deriv-ch9-stokes-law': { boxId: 'deriv-terminal-velocity' },
  'deriv-ch9-surface-tension-energy': { boxId: 'deriv-surface-energy' },
  'deriv-ch9-surface-energy': { boxId: 'deriv-surface-energy' },
  'deriv-ch9-excess-pressure': { boxId: 'deriv-excess-pressure' },
  'deriv-ch9-capillary-rise': { boxId: 'deriv-capillary-rise' },
  'deriv-ch10-thermal-expansion': { boxId: 'deriv-ch10-expansion-ratio' },
  'deriv-ch10-density-temperature': { entryId: 'xi-10-not-2' },
  'deriv-ch10-thermal-conductivity': { boxId: 'deriv-ch10-composite-slabs' },
  'deriv-ch12-kinetic-pressure': { boxId: 'deriv-ch12-ideal-gas-pressure' },
  'deriv-ch12-rms-speed-temperature': { boxId: 'deriv-ch12-kinetic-temp-rms' },
  'deriv-ch13-shm-kinematics': { boxId: 'deriv-ch13-velocity-accel' },
  'deriv-ch13-spring-mass-system': { boxId: 'deriv-ch13-vertical-spring' },
  'deriv-ch14-progressive-wave': { entryId: 'xi-14-not-1' },
  'deriv-ch14-transverse-wave-speed': { entryId: 'xi-14-not-2' },
  'deriv-ch14-newton-laplace-sound': { boxId: 'deriv-ch14-laplace-sound' },
  'deriv-ch14-standing-waves-string': { boxId: 'deriv-ch14-standing-wave' },
};

function slugifyChapterTitle(title: string): string {
  return title
    .toLowerCase()
    .replace(/&/g, 'and')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

function resolveStudyChapterNumber(cls: HubCurriculumClass, rawParam?: string): number | null {
  if (!rawParam) return 1;
  const cleaned = rawParam.trim().toLowerCase().replace(/^\/+|\/+$/g, '');
  if (/^\d+$/.test(cleaned)) {
    return clampChapterForClass(cls, Number(cleaned));
  }
  if (cls === 'XI' && cleaned in CLASS11_CHAPTER_SLUG_ALIASES) {
    return CLASS11_CHAPTER_SLUG_ALIASES[cleaned];
  }
  const prefixMatch =
    cleaned.match(/^(?:ch|chapter)[-_]?0*(\d+)(?:-(.+))?$/i) ||
    cleaned.match(/^0*(\d+)-(.+)$/);
  if (prefixMatch) {
    const rest = prefixMatch[2];
    if (rest && cls === 'XI' && rest in CLASS11_CHAPTER_SLUG_ALIASES) {
      return CLASS11_CHAPTER_SLUG_ALIASES[rest];
    }
    const num = Number(prefixMatch[1]);
    if (Number.isFinite(num) && num >= 1) {
      return clampChapterForClass(cls, num);
    }
  }
  const syllabusMatch = SYLLABUS[cls]?.find((ch) => slugifyChapterTitle(ch.title) === cleaned);
  if (syllabusMatch) {
    return clampChapterForClass(cls, syllabusMatch.num);
  }
  return null;
}

function normalizeHubClass(raw?: string | null): HubCurriculumClass {
  const s = (raw || '').replace(/^Class\s+/i, '').trim().toUpperCase();
  if (s === 'XII' || s === 'XI' || s === 'X' || s === 'IX') return s;
  return 'XII';
}

function clampChapterForClass(cls: HubCurriculumClass, ch?: number): number {
  const maxCh = cls === 'X' || cls === 'IX' ? 4 : 14;
  const parsed = Number(ch || 1);
  if (!Number.isFinite(parsed) || parsed < 1) return 1;
  return Math.min(maxCh, Math.floor(parsed));
}

function toStudyPath(cls: HubCurriculumClass, ch = 1): string {
  const clamped = clampChapterForClass(cls, ch);
  return `/study/${CLASS_TO_SLUG[cls]}/${clamped}`;
}

function readSavedStudyState(): { classLevel: HubCurriculumClass; chapterNum: number } {
  try {
    const raw = localStorage.getItem(LAST_STUDY_STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      const cls = normalizeHubClass(parsed?.classLevel);
      const ch = clampChapterForClass(cls, parsed?.chapterNum);
      return { classLevel: cls, chapterNum: ch };
    }
  } catch {}
  return { classLevel: 'XII', chapterNum: 1 };
}

function saveStudyState(cls: HubCurriculumClass, ch: number) {
  const clamped = clampChapterForClass(cls, ch);
  try {
    localStorage.setItem(
      LAST_STUDY_STORAGE_KEY,
      JSON.stringify({ classLevel: cls, chapterNum: clamped }),
    );
    const recentRaw = localStorage.getItem('fluxlabRecentChapters');
    const prev: Array<{ classLevel: HubCurriculumClass; chapterNum: number; timestamp: number }> =
      recentRaw ? JSON.parse(recentRaw) : [];
    const safePrev = Array.isArray(prev) ? prev : [];
    const filtered = safePrev.filter(
      (item) => !(item?.classLevel === cls && Number(item?.chapterNum) === clamped),
    );
    const next = [{ classLevel: cls, chapterNum: clamped, timestamp: Date.now() }, ...filtered].slice(0, 8);
    localStorage.setItem('fluxlabRecentChapters', JSON.stringify(next));
  } catch {}
}

type ParsedRoute =
  | { kind: 'home' }
  | { kind: 'physics-home' }
  | { kind: 'classes' }
  | { kind: 'graphs-atlas' }
  | { kind: 'pyq-bank' }
  | { kind: 'pyq-reader'; slug: string }
  | { kind: 'science10-pyq-bank' }
  | { kind: 'science10-pyq-reader'; slug: string }
  | { kind: 'science10-diagrams' }
  | { kind: 'cs12-pyq-studio' }
  | { kind: 'jee-physics-hub' }
  | { kind: 'jee-physics-chapter'; slug: string }
  | { kind: 'jee-test' }
  | { kind: 'science10-redirect' }
  | { kind: 'math10-pyq-redirect' }
  | { kind: 'legacy-redirect' }
  | { kind: 'practice'; classSlug: string; chapterSlug: string }
  | { kind: 'bare-study' }
  | { kind: 'study'; classLevel: HubCurriculumClass; chapterNum: number }
  | { kind: 'unknown' };

function parseAppRoute(pathname: string): ParsedRoute {
  const clean = pathname.replace(/\/+$/, '') || '/';
  if (clean === '/') return { kind: 'home' };
  if (clean === '/physics') return { kind: 'physics-home' };
  if (clean === '/classes') return { kind: 'classes' };
  if (clean === '/graphs-atlas' || clean === '/graphs') return { kind: 'graphs-atlas' };
  if (clean === '/pyq-bank') return { kind: 'pyq-bank' };
  if (clean === '/jee-physics') return { kind: 'jee-physics-hub' };
  if (clean === '/jee-test') return { kind: 'jee-test' };
  const jeePhysicsMatch = clean.match(/^\/jee-physics\/([^/]+)$/i);
  if (jeePhysicsMatch) {
    return { kind: 'jee-physics-chapter', slug: jeePhysicsMatch[1].toLowerCase() };
  }
  if (clean === '/pyq-bank/class-10-science') return { kind: 'science10-pyq-bank' };
  if (clean === '/pyq-bank/class-10-science-diagrams') return { kind: 'science10-diagrams' };
  if (clean === '/pyq-bank/class-12-computer-science') return { kind: 'cs12-pyq-studio' };
  if (
    clean === '/pyq-bank/science' ||
    clean === '/pyq-bank/class-10' ||
    clean === '/science-pyq'
  ) {
    return { kind: 'science10-redirect' };
  }
  const science10PyqMatch = clean.match(/^\/pyq-bank\/class-10-science\/([^/]+)$/i);
  if (science10PyqMatch) {
    return { kind: 'science10-pyq-reader', slug: science10PyqMatch[1].toLowerCase() };
  }
  if (/^\/pyq-bank\/class-10-math-(standard|basic)(\/.*)?$/i.test(clean)) {
    return { kind: 'math10-pyq-redirect' };
  }
  const pyqMatch = clean.match(/^\/pyq-bank\/([^/]+)$/i);
  if (pyqMatch) {
    return { kind: 'pyq-reader', slug: pyqMatch[1].toLowerCase() };
  }
  if (clean === '/what-if' || clean === '/diagrams-atlas') {
    return { kind: 'legacy-redirect' };
  }
  const practiceMatch = clean.match(/^\/practice\/(class-12|class-11|class-10|class-9)\/([^/]+)$/i);
  if (practiceMatch) {
    const classSlug = practiceMatch[1].toLowerCase();
    const chapterSlug = practiceMatch[2].toLowerCase();
    if (classSlug === 'class-12' && chapterSlug === 'ray-optics') {
      return { kind: 'practice', classSlug, chapterSlug };
    }
  }
  if (clean === '/study') return { kind: 'bare-study' };
  const match = clean.match(/^\/study\/(class-12|class-11|class-10|class-9)(?:\/([^/]+))?$/i);
  if (match) {
    const cls = SLUG_TO_CLASS[match[1].toLowerCase()] || 'XII';
    const ch = resolveStudyChapterNumber(cls, match[2]);
    if (ch !== null) {
      return { kind: 'study', classLevel: cls, chapterNum: ch };
    }
  }
  return { kind: 'unknown' };
}

const SITE_ORIGIN = 'https://fluxlabphysics.com';
const DEFAULT_SEO_TITLE =
  'FluxLab — Multi-Subject CBSE Learning Hub (Physics, Chemistry, Mathematics & Economics)';
const DEFAULT_SEO_DESC =
  'A unified multi-subject CBSE Classes IX–XII learning hub with NCERT notes, interactive Physics, Chemistry, Mathematics & Economics labs, and verified board PYQ banks.';
const PHYSICS_SEO_TITLE =
  'FluxLab Physics — CBSE Class IX–XII Notes, Derivations & Graphs Atlas';
const PHYSICS_SEO_DESC =
  'Master CBSE Class IX–XII Physics with NCERT chapter notes, step-by-step derivations, Physics Graphs Atlas, and interactive simulations.';

function updateSeoHeadTags({
  title,
  description,
  canonicalPath,
}: {
  title: string;
  description: string;
  canonicalPath: string;
}) {
  if (typeof document === 'undefined') return;
  document.title = title;
  const canonicalUrl = `${SITE_ORIGIN}${canonicalPath === '/' ? '/' : canonicalPath}`;

  const setMeta = (selector: string, attr: 'content' | 'href', val: string) => {
    const el = document.querySelector<HTMLElement>(selector);
    if (el) el.setAttribute(attr, val);
  };

  setMeta('meta[name="description"]', 'content', description);
  setMeta('meta[property="og:title"]', 'content', title);
  setMeta('meta[property="og:description"]', 'content', description);
  setMeta('meta[property="og:url"]', 'content', canonicalUrl);
  setMeta('meta[name="twitter:title"]', 'content', title);
  setMeta('meta[name="twitter:description"]', 'content', description);
  setMeta('link[rel="canonical"]', 'href', canonicalUrl);
}

async function ensureClassLoadedAndMerged(classId: string): Promise<void> {
  const key = normalizeClassKey(classId);
  if (isClassDataLoaded(key)) return;
  window.__setClassLoadingState__?.(key, true);
  try {
    const bundle = await loadClassData(key);
    window.__mergeLoadedClassBundle__?.(bundle);
  } finally {
    window.__setClassLoadingState__?.(key, false);
  }
}

/** Plain full-page anchor pill linking FluxLab Physics to ChemAtelier (/chemistry/). */
const ChemistrySwitchLink: React.FC<{
  id: string;
  compact?: boolean;
  abbreviate?: boolean;
}> = ({ id, compact = false, abbreviate = false }) => (
  <a
    id={id}
    href="/chemistry/"
    aria-label="Chemistry — Switch to ChemAtelier"
    title="Switch to ChemAtelier — Interactive Chemistry Studio"
    className={`inline-flex items-center rounded-full border border-teal-200/90 dark:border-teal-800/80 bg-teal-50/85 dark:bg-teal-950/55 hover:bg-teal-100/90 dark:hover:bg-teal-900/60 hover:border-teal-300 dark:hover:border-teal-700 text-teal-800 dark:text-teal-300 font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer shadow-2xs ${
      compact
        ? abbreviate
          ? 'gap-1 px-1.5 py-1 text-[11px]'
          : 'gap-1 px-2 py-1 text-[11px]'
        : 'gap-1.5 px-2.5 py-1 text-xs'
    }`}
  >
    <svg
      className={`${compact ? 'w-3 h-3' : 'w-3.5 h-3.5'} text-teal-600 dark:text-teal-400 shrink-0`}
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      viewBox="0 0 24 24"
      aria-hidden="true"
    >
      <path d="M8.5 2h7" />
      <path d="M10 2v7.527a2 2 0 0 1-.211.896L4.72 20.55a1 1 0 0 0 .9 1.45h12.76a1 1 0 0 0 .9-1.45l-5.069-10.127A2 2 0 0 1 14 9.527V2" />
      <path d="M7.2 16h9.6" />
    </svg>
    {abbreviate ? (
      <>
        <span className="hidden min-[440px]:inline">Chemistry</span>
        <span className="min-[440px]:hidden">Chem</span>
      </>
    ) : (
      <span>Chemistry</span>
    )}
  </a>
);

/** Plain full-page anchor pill linking FluxLab Physics to EconAtelier (/economics/). */
const EconomicsSwitchLink: React.FC<{
  id: string;
  compact?: boolean;
  abbreviate?: boolean;
}> = ({ id, compact = false, abbreviate = false }) => (
  <a
    id={id}
    href="/economics/"
    aria-label="Economics — Switch to EconAtelier"
    title="Switch to EconAtelier — Interactive Economics Studio"
    className={`inline-flex items-center rounded-full border border-teal-200/90 dark:border-teal-800/80 bg-teal-50/85 dark:bg-teal-950/55 hover:bg-teal-100/90 dark:hover:bg-teal-900/60 hover:border-teal-300 dark:hover:border-teal-700 text-teal-800 dark:text-teal-300 font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer shadow-2xs ${
      compact
        ? abbreviate
          ? 'gap-1 px-1.5 py-1 text-[11px]'
          : 'gap-1 px-2 py-1 text-[11px]'
        : 'gap-1.5 px-2.5 py-1 text-xs'
    }`}
  >
    <svg
      className={`${compact ? 'w-3 h-3' : 'w-3.5 h-3.5'} text-teal-600 dark:text-teal-400 shrink-0`}
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      viewBox="0 0 24 24"
      aria-hidden="true"
    >
      <path d="M3 3v18h18" />
      <path d="M7 16l4-4 4 3 5-6" />
    </svg>
    {abbreviate ? (
      <>
        <span className="hidden min-[440px]:inline">Economics</span>
        <span className="min-[440px]:hidden">Econ</span>
      </>
    ) : (
      <span>Economics</span>
    )}
  </a>
);

/** Plain full-page anchor pill linking FluxLab Physics to Simulations (/simulations/). */
const SimulationsSwitchLink: React.FC<{
  id: string;
  compact?: boolean;
  abbreviate?: boolean;
  iconOnlyBelowMd?: boolean;
  hideOnNarrowMobileStudy?: boolean;
}> = ({
  id,
  compact = false,
  abbreviate = false,
  iconOnlyBelowMd = false,
  hideOnNarrowMobileStudy = false,
}) => (
  <a
    id={id}
    href="/simulations/"
    aria-label="Simulations — Interactive Physics Simulations"
    title="Open Interactive Physics Simulations"
    className={`${
      hideOnNarrowMobileStudy ? 'hidden min-[480px]:inline-flex' : 'inline-flex'
    } items-center rounded-full border border-teal-200/90 dark:border-teal-800/80 bg-teal-50/85 dark:bg-teal-950/55 hover:bg-teal-100/90 dark:hover:bg-teal-900/60 hover:border-teal-300 dark:hover:border-teal-700 text-teal-800 dark:text-teal-300 font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer shadow-2xs ${
      compact
        ? abbreviate
          ? 'gap-1 px-1.5 py-1 text-[11px]'
          : 'gap-1 px-2 py-1 text-[11px]'
        : iconOnlyBelowMd
          ? 'gap-1.5 px-1.5 md:px-2.5 py-1 text-[11px] md:text-xs'
          : 'gap-1.5 px-2 md:px-2.5 py-1 text-[11px] md:text-xs'
    }`}
  >
    <svg
      className={`${compact ? 'w-3 h-3' : 'w-3.5 h-3.5'} text-teal-600 dark:text-teal-400 shrink-0`}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.9"
      strokeLinecap="round"
      strokeLinejoin="round"
      viewBox="0 0 24 24"
      aria-hidden="true"
    >
      <circle cx="12" cy="12" r="1.4" fill="currentColor" stroke="none" />
      <ellipse cx="12" cy="12" rx="9.5" ry="3.8" transform="rotate(45 12 12)" />
      <ellipse cx="12" cy="12" rx="9.5" ry="3.8" transform="rotate(-45 12 12)" />
    </svg>
    {compact ? (
      abbreviate ? (
        <>
          <span className="hidden min-[540px]:inline">Simulations</span>
          <span className="min-[540px]:hidden">Sims</span>
        </>
      ) : (
        <>
          <span className="hidden min-[470px]:inline">Simulations</span>
          <span className="min-[470px]:hidden">Sims</span>
        </>
      )
    ) : iconOnlyBelowMd ? (
      <span className="hidden md:inline">Simulations</span>
    ) : (
      <>
        <span className="hidden md:inline">Simulations</span>
        <span className="md:hidden">Sims</span>
      </>
    )}
  </a>
);

function AppInner() {
  const { isDark } = usePhysicsTheme();
  const theme: 'light' | 'dark' = isDark ? 'dark' : 'light';

  const [noteFontSize, setNoteFontSize] = useState<'compact' | 'default' | 'large'>(() => {
    try {
      const saved = localStorage.getItem('physicsCoreNoteFontSize');
      if (saved === 'compact' || saved === 'default' || saved === 'large') return saved;
    } catch {}
    return 'default';
  });

  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [hubTab, setHubTab] = useState<HubTab>('home');
  const [formulaSheetRequest, setFormulaSheetRequest] = useState<{
    chapterNum: number;
    classId: string | null;
  } | null>(null);
  const [portalClass, setPortalClass] = useState<string>(() => {
    if (typeof window !== 'undefined' && typeof window.__getPortalState__ === 'function') {
      return window.__getPortalState__()?.activeClass || 'XII';
    }
    return 'XII';
  });
  const [portalChapter, setPortalChapter] = useState<number>(() => {
    if (typeof window !== 'undefined' && typeof window.__getPortalState__ === 'function') {
      return Number(window.__getPortalState__()?.activeChapter || 1);
    }
    return 1;
  });
  const [portalCategory, setPortalCategory] = useState<string>(() => {
    if (typeof window !== 'undefined' && typeof window.__getPortalState__ === 'function') {
      return window.__getPortalState__()?.activeCategory || 'derivations';
    }
    return 'derivations';
  });
  const [isFocusedNote, setIsFocusedNote] = useState<boolean>(() => {
    if (typeof window !== 'undefined' && typeof window.__getPortalState__ === 'function') {
      return Boolean(window.__getPortalState__()?.focusedEntryId);
    }
    return false;
  });
  const [noteTopics, setNoteTopics] = useState<Array<{ id: string; title: string }>>(() => {
    if (typeof window !== 'undefined' && typeof window.__getActiveNoteTopics__ === 'function') {
      return window.__getActiveNoteTopics__() || [];
    }
    return [];
  });
  const location = useLocation();
  const navigate = useNavigate();
  const parsedRoute = parseAppRoute(location.pathname);
  const isHomeRoute = parsedRoute.kind === 'home';
  const isPhysicsHomeRoute =
    parsedRoute.kind === 'physics-home' || parsedRoute.kind === 'classes';
  const isExploreRoute = isHomeRoute || isPhysicsHomeRoute;
  const isGraphsAtlasRoute = parsedRoute.kind === 'graphs-atlas';
  const isPyqBankRoute = parsedRoute.kind === 'pyq-bank';
  const isPyqReaderRoute = parsedRoute.kind === 'pyq-reader';
  const isScience10PyqBankRoute = parsedRoute.kind === 'science10-pyq-bank';
  const isScience10PyqReaderRoute = parsedRoute.kind === 'science10-pyq-reader';
  const isScience10DiagramsRoute = parsedRoute.kind === 'science10-diagrams';
  const isCs12PyqStudioRoute = parsedRoute.kind === 'cs12-pyq-studio';
  const isJeePhysicsHubRoute = parsedRoute.kind === 'jee-physics-hub';
  const isJeePhysicsChapterRoute = parsedRoute.kind === 'jee-physics-chapter';
  const isJeeTestRoute = parsedRoute.kind === 'jee-test';
  const isMath10PyqRedirectRoute = parsedRoute.kind === 'math10-pyq-redirect';
  const isPyqAnyRoute =
    isPyqBankRoute ||
    isPyqReaderRoute ||
    isScience10PyqBankRoute ||
    isScience10PyqReaderRoute ||
    isScience10DiagramsRoute ||
    isCs12PyqStudioRoute ||
    isJeePhysicsHubRoute ||
    isJeePhysicsChapterRoute ||
    isJeeTestRoute ||
    isMath10PyqRedirectRoute;
  const pyqReaderSlug = parsedRoute.kind === 'pyq-reader' ? parsedRoute.slug : null;
  const science10PyqReaderSlug =
    parsedRoute.kind === 'science10-pyq-reader' ? parsedRoute.slug : null;
  const jeePhysicsSlug =
    parsedRoute.kind === 'jee-physics-chapter' ? parsedRoute.slug : null;
  const isPracticeRoute = parsedRoute.kind === 'practice';
  const practiceClassSlug = parsedRoute.kind === 'practice' ? parsedRoute.classSlug : null;
  const practiceChapterSlug = parsedRoute.kind === 'practice' ? parsedRoute.chapterSlug : null;
  const isStudyRoute = parsedRoute.kind === 'study' || parsedRoute.kind === 'bare-study';
  const graphsAtlasInitialPlate =
    isGraphsAtlasRoute && location.search
      ? new URLSearchParams(location.search).get('plate')
      : null;
  const practiceInitialQuestion = (() => {
    if (!isPracticeRoute || !location.search) return null;
    const rawQ = Number(new URLSearchParams(location.search).get('q'));
    if (Number.isInteger(rawQ) && rawQ >= 1 && rawQ <= 10) return rawQ;
    return null;
  })();

  const pendingStudyTargetRef = useRef<{
    classLevel: HubCurriculumClass;
    chapterNum: number;
    category?: string;
    entryId?: string;
  } | null>(null);
  const pendingPostNavActionRef = useRef<'top25' | 'formulaSheet' | null>(null);
  const isApplyingRouteSyncRef = useRef(false);
  const derivJumpSeqRef = useRef(0);

  const [activeTopicId, setActiveTopicId] = useState<string | null>(null);
  const [class11OutlineSections, setClass11OutlineSections] = useState<
    Array<{ id: string; title: string }>
  >(() => {
    if (typeof window !== 'undefined' && typeof window.__getClass11OutlineSections__ === 'function') {
      return window.__getClass11OutlineSections__() || [];
    }
    return [];
  });
  const [activeClass11SectionId, setActiveClass11SectionId] = useState<string | null>(null);
  const [isClass11LabModalOpen, setIsClass11LabModalOpen] = useState(false);
  const [isTop25Mode, setIsTop25Mode] = useState(false);
  const [isClass11DerivDrawerOpen, setIsClass11DerivDrawerOpen] = useState(false);
  const [derivJumpRequest, setDerivJumpRequest] = useState<{
    targetId: string;
    token: number;
  } | null>(null);
  const [publicHeaderNavEl, setPublicHeaderNavEl] = useState<HTMLElement | null>(null);
  const [pwaInstallSlotEl, setPwaInstallSlotEl] = useState<HTMLElement | null>(null);
  const [themePickerSlotEl, setThemePickerSlotEl] = useState<HTMLElement | null>(null);
  const [trackPickerSlotEl, setTrackPickerSlotEl] = useState<HTMLElement | null>(null);
  const [sidebarToggleSlotEl, setSidebarToggleSlotEl] = useState<HTMLElement | null>(null);
  const [brandLogoEl, setBrandLogoEl] = useState<HTMLElement | null>(null);
  const [routePillSlotEl, setRoutePillSlotEl] = useState<HTMLElement | null>(null);
  const [centerSubjectsSlotEl, setCenterSubjectsSlotEl] = useState<HTMLElement | null>(null);
  const [mobileSubjectStripSlotEl, setMobileSubjectStripSlotEl] = useState<HTMLElement | null>(null);
  const [mobileHeaderMenuSlotEl, setMobileHeaderMenuSlotEl] = useState<HTMLElement | null>(null);
  const [mobileChemistrySlotEl, setMobileChemistrySlotEl] = useState<HTMLElement | null>(null);
  const [exploreHubSlotEl, setExploreHubSlotEl] = useState<HTMLElement | null>(null);
  const [graphsAtlasSlotEl, setGraphsAtlasSlotEl] = useState<HTMLElement | null>(null);
  const [practiceSlotEl, setPracticeSlotEl] = useState<HTMLElement | null>(null);
  const [pyqBankSlotEl, setPyqBankSlotEl] = useState<HTMLElement | null>(null);
  const [chapterPracticeBannerSlotEl, setChapterPracticeBannerSlotEl] = useState<HTMLElement | null>(null);
  const [class12PracticeSidebarSlotEl, setClass12PracticeSidebarSlotEl] = useState<HTMLElement | null>(null);
  const [noteFontSizeSlotEl, setNoteFontSizeSlotEl] = useState<HTMLElement | null>(null);
  const [topicJumpStripSlotEl, setTopicJumpStripSlotEl] = useState<HTMLElement | null>(null);
  const [class11SidebarSlotEl, setClass11SidebarSlotEl] = useState<HTMLElement | null>(null);
  const [class11OutlineSlotEl, setClass11OutlineSlotEl] = useState<HTMLElement | null>(null);
  const [studentMcqSlotEl, setStudentMcqSlotEl] = useState<HTMLElement | null>(null);
  const [activeChapterMcqs, setActiveChapterMcqs] = useState<ChapterMcqItem[]>([]);
  const [isLoadingMcqs, setIsLoadingMcqs] = useState(false);

  useEffect(() => {
    const key = getChapterMcqKey(portalClass, Number(portalChapter));
    const loader = CHAPTER_MCQ_LOADERS[key];
    if (!loader) {
      setActiveChapterMcqs([]);
      setIsLoadingMcqs(false);
      return;
    }
    let cancelled = false;
    setIsLoadingMcqs(true);
    loader
      .load()
      .then((items) => {
        if (!cancelled) {
          setActiveChapterMcqs(items);
          setIsLoadingMcqs(false);
        }
      })
      .catch(() => {
        if (!cancelled) {
          setActiveChapterMcqs([]);
          setIsLoadingMcqs(false);
        }
      });
    return () => {
      cancelled = true;
    };
  }, [portalClass, portalChapter]);

  const selectedClass = portalClass;
  const isClass12 = isClass12Curriculum(selectedClass);
  const isClass11 = normalizeHubClass(selectedClass) === 'XI';
  const isClass10NotesActive =
    (selectedClass === 'X' ||
      selectedClass === 'Class X' ||
      selectedClass === 'XI' ||
      selectedClass === 'Class XI' ||
      selectedClass === 'IX' ||
      selectedClass === 'Class IX') &&
    (portalCategory === 'derivations' || portalCategory === 'Core Derivations');

  // Sync hubTab with /classes and /physics?tab=... queries
  useEffect(() => {
    if (parsedRoute.kind === 'classes') {
      setHubTab('classes');
      return;
    }
    if (parsedRoute.kind === 'physics-home') {
      const qTab = new URLSearchParams(location.search).get('tab');
      if (qTab === 'classes' || qTab === 'practice' || qTab === 'explore' || qTab === 'home') {
        setHubTab(qTab);
      }
    }
  }, [parsedRoute.kind, location.search]);

  // Mark active route scope on <html> so hub header stays clean and gallery-themed
  useEffect(() => {
    try {
      document.documentElement.setAttribute('data-flux-route', isExploreRoute ? 'hub' : 'app');
    } catch {}
    return () => {
      try {
        document.documentElement.removeAttribute('data-flux-route');
      } catch {}
    };
  }, [isExploreRoute]);

  // Sync Class X editorial reading text size with <html> and localStorage
  useEffect(() => {
    try {
      localStorage.setItem('physicsCoreNoteFontSize', noteFontSize);
      document.documentElement.setAttribute('data-note-font-size', noteFontSize);
    } catch {}
  }, [noteFontSize]);

  // Force-reset Top 25 Derivations view and visibility whenever selectedClass changes outside Class XII
  useEffect(() => {
    if (!isClass12 || !isStudyRoute) {
      setIsTop25Mode(false);
      if (typeof window.__exitTop25Mode__ === 'function') {
        window.__exitTop25Mode__();
      }
    }
    if (typeof window.__updateTop25Visibility__ === 'function') {
      window.__updateTop25Visibility__();
    }
  }, [selectedClass, isClass12, isStudyRoute]);

  // Auto-close Class XI Derivations Index Drawer & Lab Modal outside Class XI study routes
  useEffect(() => {
    if (!isClass11 || !isStudyRoute) {
      setIsClass11DerivDrawerOpen(false);
      setIsClass11LabModalOpen(false);
    }
  }, [isClass11, isStudyRoute]);

  useEffect(() => {
    setIsClass11LabModalOpen(false);
  }, [portalChapter, portalClass]);

  // Close Class XI Lab Modal on Esc
  useEffect(() => {
    if (!isClass11LabModalOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setIsClass11LabModalOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isClass11LabModalOpen]);

  // Scroll-spy for Class XI NCERT Chapter Outline
  useEffect(() => {
    if (
      !isStudyRoute ||
      !isClass11 ||
      portalCategory !== 'derivations' ||
      isFocusedNote ||
      class11OutlineSections.length === 0
    ) {
      return;
    }

    const cards = Array.from(
      document.querySelectorAll<HTMLElement>('#student-cards-feed article[data-entry-id]')
    );
    if (cards.length === 0) return;

    const visibleMap = new Map<string, number>();
    const pickActiveByViewport = () => {
      const targetLine = 155;
      let bestId = cards[0]?.dataset.entryId || null;
      let bestScore = Infinity;
      for (const card of cards) {
        const rect = card.getBoundingClientRect();
        const id = card.dataset.entryId || '';
        if (!id) continue;
        if (rect.top <= targetLine && rect.bottom >= targetLine) {
          bestId = id;
          break;
        }
        const dist = Math.abs(rect.top - targetLine);
        if (dist < bestScore) {
          bestScore = dist;
          bestId = id;
        }
      }
      if (bestId) setActiveClass11SectionId(bestId);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          const id = (entry.target as HTMLElement).dataset.entryId;
          if (!id) continue;
          if (entry.isIntersecting) {
            visibleMap.set(id, entry.intersectionRatio);
          } else {
            visibleMap.delete(id);
          }
        }
        if (visibleMap.size > 0) {
          pickActiveByViewport();
        }
      },
      { rootMargin: '-125px 0px -50% 0px', threshold: [0, 0.15, 0.4] }
    );

    cards.forEach((card) => observer.observe(card));
    window.addEventListener('scroll', pickActiveByViewport, { passive: true });
    pickActiveByViewport();

    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', pickActiveByViewport);
    };
  }, [isStudyRoute, isClass11, portalChapter, portalCategory, isFocusedNote, class11OutlineSections]);

  const queueDerivJump = (targetId: string) => {
    const nextToken = ++derivJumpSeqRef.current;
    setDerivJumpRequest({ targetId, token: nextToken });
  };

  // Poll via requestAnimationFrame (up to 1500ms) until lazy-loaded #deriv-... node mounts,
  // then expand, stabilize scroll across lazy sim chunks, and spotlight for 1800ms
  useEffect(() => {
    if (!derivJumpRequest) return;
    const { targetId } = derivJumpRequest;
    let cancelled = false;
    let rafId = 0;
    let spotlightTimer: number | null = null;
    let stopStabilizeTimer: number | null = null;
    let settleTimers: number[] = [];
    let resizeObserver: ResizeObserver | null = null;
    let activeEl: HTMLElement | null = null;
    let userScrolled = false;
    const start = performance.now();

    const STOP_TOKENS = new Set([
      'of',
      'in',
      'on',
      'and',
      'or',
      'to',
      'for',
      'by',
      'the',
      'law',
      'laws',
      'theorem',
      'equation',
      'formula',
      'system',
    ]);

    const resolveTargetNodes = (): {
      scrollEl: HTMLElement;
      expandDetailsEl: HTMLDetailsElement | null;
    } | null => {
      const normalized = targetId.trim().toLowerCase();
      const direct = document.getElementById(targetId) || document.getElementById(normalized);
      if (direct) {
        return {
          scrollEl: direct,
          expandDetailsEl: direct instanceof HTMLDetailsElement ? direct : null,
        };
      }

      const alias = CLASS11_DERIV_ANCHOR_ALIASES[normalized];
      if (alias) {
        if (alias.boxId) {
          const boxEl = document.getElementById(alias.boxId);
          if (boxEl) {
            return {
              scrollEl: boxEl,
              expandDetailsEl: boxEl instanceof HTMLDetailsElement ? boxEl : null,
            };
          }
        }
        if (alias.entryId) {
          const cardEl = document.querySelector<HTMLElement>(
            `#student-cards-feed article[data-entry-id="${alias.entryId}"]`,
          );
          if (cardEl) {
            const expandEl = alias.expandBoxId
              ? document.getElementById(alias.expandBoxId)
              : null;
            return {
              scrollEl: cardEl,
              expandDetailsEl: expandEl instanceof HTMLDetailsElement ? expandEl : null,
            };
          }
        }
      }

      const feedEl = document.getElementById('student-cards-feed');
      if (!feedEl) return null;

      const tokens = normalized
        .replace(/^deriv-ch\d+-/, '')
        .split('-')
        .filter((tok) => tok.length >= 3 && !STOP_TOKENS.has(tok));
      if (tokens.length === 0) return null;

      let bestBox: HTMLDetailsElement | null = null;
      let bestBoxScore = 0;
      feedEl.querySelectorAll<HTMLDetailsElement>('details.flux-derivation-box').forEach((box) => {
        const hay = `${box.id} ${box.querySelector('summary')?.textContent || ''}`.toLowerCase();
        const score = tokens.reduce((acc, tok) => acc + (hay.includes(tok) ? 1 : 0), 0);
        if (score > bestBoxScore) {
          bestBoxScore = score;
          bestBox = box;
        }
      });
      if (bestBox && bestBoxScore >= 1) {
        return { scrollEl: bestBox, expandDetailsEl: bestBox };
      }

      let bestCard: HTMLElement | null = null;
      let bestCardScore = 0;
      feedEl.querySelectorAll<HTMLElement>('article[data-entry-id]').forEach((card) => {
        const titleText = card.querySelector('h2')?.textContent?.toLowerCase() || '';
        const score = tokens.reduce((acc, tok) => acc + (titleText.includes(tok) ? 1 : 0), 0);
        if (score > bestCardScore) {
          bestCardScore = score;
          bestCard = card;
        }
      });
      if (bestCard && bestCardScore >= 1) {
        return { scrollEl: bestCard, expandDetailsEl: null };
      }

      return null;
    };

    const getStickyClearancePx = (): number => {
      const headerEl = document.querySelector('header');
      const isHeaderVisible = Boolean(headerEl && headerEl.offsetParent !== null);
      const headerBottom = isHeaderVisible ? (headerEl?.getBoundingClientRect().bottom ?? 64) : 0;
      const filterEl = document.getElementById('sticky-filter-bar');
      const filterBottom =
        filterEl && filterEl.offsetParent !== null
          ? filterEl.getBoundingClientRect().bottom
          : headerBottom;
      const minClearance = isHeaderVisible ? 128 : 56;
      return Math.ceil(Math.max(headerBottom, filterBottom, minClearance)) + 16;
    };

    const markUserScrolled = () => {
      userScrolled = true;
    };

    const triggerSpotlight = (el: HTMLElement) => {
      el.classList.remove('flux-derivation-spotlight');
      void el.offsetWidth;
      el.classList.add('flux-derivation-spotlight');
      if (spotlightTimer !== null) window.clearTimeout(spotlightTimer);
      spotlightTimer = window.setTimeout(() => {
        activeEl?.classList.remove('flux-derivation-spotlight');
      }, 1800);
    };

    const alignTargetIfNeeded = (el: HTMLElement, force = false) => {
      if (cancelled || userScrolled) return;
      const clearance = getStickyClearancePx();
      el.style.scrollMarginTop = `${clearance}px`;
      const rect = el.getBoundingClientRect();
      const outOfBand = rect.top < clearance - 16 || rect.top > Math.max(clearance + 60, window.innerHeight * 0.55);
      if (force || outOfBand) {
        el.scrollIntoView({ behavior: force ? 'smooth' : 'auto', block: 'start' });
      }
    };

    const tryResolveAndOpen = () => {
      if (cancelled) return;
      const portalEl = document.getElementById('student-portal-view');
      const resolved = resolveTargetNodes();
      const el = resolved?.scrollEl ?? null;
      if (
        el &&
        el.isConnected &&
        portalEl &&
        !portalEl.classList.contains('hidden') &&
        el.getBoundingClientRect().width > 0
      ) {
        activeEl = el;
        if (resolved?.expandDetailsEl) {
          resolved.expandDetailsEl.open = true;
        } else if (el instanceof HTMLDetailsElement) {
          el.open = true;
        }

        window.addEventListener('wheel', markUserScrolled, { passive: true, once: true });
        window.addEventListener('touchstart', markUserScrolled, { passive: true, once: true });

        alignTargetIfNeeded(el, true);
        triggerSpotlight(el);

        // Re-align if lazy simulator / KaTeX mounts above target within the next ~1400ms
        const feedEl = document.getElementById('student-cards-feed');
        if (feedEl && typeof ResizeObserver !== 'undefined') {
          resizeObserver = new ResizeObserver(() => {
            if (!cancelled && activeEl && !userScrolled) {
              alignTargetIfNeeded(activeEl, false);
              triggerSpotlight(activeEl);
            }
          });
          resizeObserver.observe(feedEl);
        }
        settleTimers = [250, 600, 1050].map((delay) =>
          window.setTimeout(() => {
            if (!cancelled && activeEl && !userScrolled) {
              const prevTop = activeEl.getBoundingClientRect().top;
              alignTargetIfNeeded(activeEl, false);
              if (Math.abs(prevTop - getStickyClearancePx()) > 24) {
                triggerSpotlight(activeEl);
              }
            }
          }, delay)
        );
        stopStabilizeTimer = window.setTimeout(() => {
          resizeObserver?.disconnect();
          resizeObserver = null;
        }, 1600);
        return;
      }
      if (performance.now() - start < 1500) {
        rafId = window.requestAnimationFrame(tryResolveAndOpen);
      }
    };

    rafId = window.requestAnimationFrame(tryResolveAndOpen);

    return () => {
      cancelled = true;
      if (rafId) window.cancelAnimationFrame(rafId);
      if (spotlightTimer !== null) window.clearTimeout(spotlightTimer);
      if (stopStabilizeTimer !== null) window.clearTimeout(stopStabilizeTimer);
      settleTimers.forEach((t) => window.clearTimeout(t));
      resizeObserver?.disconnect();
      window.removeEventListener('wheel', markUserScrolled);
      window.removeEventListener('touchstart', markUserScrolled);
      activeEl?.classList.remove('flux-derivation-spotlight');
    };
  }, [derivJumpRequest]);

  // SPA-aware GA4 page_view tracking (delayed 50ms so document.title updates first)
  useEffect(() => {
    const path = `${location.pathname}${location.search}`;
    const timer = window.setTimeout(() => {
      trackPageView(path, document.title);
    }, 50);
    return () => window.clearTimeout(timer);
  }, [location.pathname, location.search]);

  // Synchronize React Router URL (/, /graphs-atlas, /study, /study/:classSlug/:chapterNum) with DOM views & student portal
  useEffect(() => {
    const exploreSlot = document.getElementById('explore-hub-slot');
    const graphsAtlasSlot = document.getElementById('graphs-atlas-slot');
    const practiceSlot = document.getElementById('practice-slot');
    const pyqBankSlot = document.getElementById('pyq-bank-slot');
    const portalView = document.getElementById('student-portal-view');
    const progressBar = document.getElementById('reading-progress-bar');
    const sidebarEl = document.getElementById('student-sidebar');
    const sidebarBackdrop = document.getElementById('sidebar-backdrop');
    const formulaSheetModal = document.getElementById('formula-sheet-modal');

    if (parsedRoute.kind === 'bare-study') {
      const saved = readSavedStudyState();
      navigate(toStudyPath(saved.classLevel, saved.chapterNum), { replace: true });
      return;
    }

    if (parsedRoute.kind === 'science10-redirect') {
      navigate('/pyq-bank/class-10-science', { replace: true });
      return;
    }

    if (parsedRoute.kind === 'unknown' || parsedRoute.kind === 'legacy-redirect') {
      navigate('/', { replace: true });
      return;
    }

    if (
      parsedRoute.kind === 'home' ||
      parsedRoute.kind === 'physics-home' ||
      parsedRoute.kind === 'classes'
    ) {
      exploreSlot?.classList.remove('hidden');
      graphsAtlasSlot?.classList.add('hidden');
      practiceSlot?.classList.add('hidden');
      pyqBankSlot?.classList.add('hidden');
      portalView?.classList.add('hidden');
      progressBar?.classList.add('hidden');
      formulaSheetModal?.classList.add('hidden');
      setFormulaSheetRequest(null);

      window.__exitFullScreenReader__?.();
      window.__closeStudySidebarDrawer__?.();
      if (sidebarEl) {
        sidebarEl.classList.add('-translate-x-full');
        sidebarEl.classList.remove('translate-x-0');
      }
      sidebarBackdrop?.classList.add('hidden');

      setIsTop25Mode(false);
      if (typeof window.__exitTop25Mode__ === 'function') {
        window.__exitTop25Mode__();
      }
      if (parsedRoute.kind === 'home') {
        updateSeoHeadTags({
          title: DEFAULT_SEO_TITLE,
          description: DEFAULT_SEO_DESC,
          canonicalPath: '/',
        });
      } else if (parsedRoute.kind === 'classes') {
        updateSeoHeadTags({
          title: 'Classes IX–XII Physics Chapters | FluxLab Physics',
          description: PHYSICS_SEO_DESC,
          canonicalPath: '/classes',
        });
      } else {
        updateSeoHeadTags({
          title: PHYSICS_SEO_TITLE,
          description: PHYSICS_SEO_DESC,
          canonicalPath: '/physics',
        });
      }
      window.scrollTo({ top: 0 });
      return;
    }

    if (parsedRoute.kind === 'graphs-atlas') {
      exploreSlot?.classList.add('hidden');
      graphsAtlasSlot?.classList.remove('hidden');
      practiceSlot?.classList.add('hidden');
      pyqBankSlot?.classList.add('hidden');
      portalView?.classList.add('hidden');
      progressBar?.classList.add('hidden');
      formulaSheetModal?.classList.add('hidden');
      setFormulaSheetRequest(null);
      setIsClass11DerivDrawerOpen(false);

      window.__exitFullScreenReader__?.();
      window.__closeStudySidebarDrawer__?.();
      if (sidebarEl) {
        sidebarEl.classList.add('-translate-x-full');
        sidebarEl.classList.remove('translate-x-0');
      }
      sidebarBackdrop?.classList.add('hidden');

      setIsTop25Mode(false);
      if (typeof window.__exitTop25Mode__ === 'function') {
        window.__exitTop25Mode__();
      }
      updateSeoHeadTags({
        title: 'Physics Graphs Atlas | FluxLab',
        description:
          '25+ syllabus-locked CBSE Physics graphs for Classes X, XI & XII with Slope, Area, Intercepts, Examiner Traps, and interactive Self-Test mode.',
        canonicalPath: '/graphs-atlas',
      });
      window.scrollTo({ top: 0 });
      return;
    }

    if (parsedRoute.kind === 'practice') {
      exploreSlot?.classList.add('hidden');
      graphsAtlasSlot?.classList.add('hidden');
      practiceSlot?.classList.remove('hidden');
      pyqBankSlot?.classList.add('hidden');
      portalView?.classList.add('hidden');
      progressBar?.classList.add('hidden');
      formulaSheetModal?.classList.add('hidden');
      setFormulaSheetRequest(null);
      setIsClass11DerivDrawerOpen(false);

      window.__exitFullScreenReader__?.();
      window.__closeStudySidebarDrawer__?.();
      if (sidebarEl) {
        sidebarEl.classList.add('-translate-x-full');
        sidebarEl.classList.remove('translate-x-0');
      }
      sidebarBackdrop?.classList.add('hidden');

      setIsTop25Mode(false);
      if (typeof window.__exitTop25Mode__ === 'function') {
        window.__exitTop25Mode__();
      }
      updateSeoHeadTags({
        title: 'Chapter 9: Ray Optics Interactive Practice Set (10 Live Numericals) | FluxLab',
        description:
          "Master 10 CBSE Class XII Chapter 9 Ray Optics board numericals with live interactive SVG ray tracing for Lens Maker's Formula, liquid-lens combinations, separated lenses, and prism minimum deviation & TIR.",
        canonicalPath: `/practice/${parsedRoute.classSlug}/${parsedRoute.chapterSlug}`,
      });
      window.scrollTo({ top: 0 });
      return;
    }

    if (
      parsedRoute.kind === 'pyq-bank' ||
      parsedRoute.kind === 'pyq-reader' ||
      parsedRoute.kind === 'science10-pyq-bank' ||
      parsedRoute.kind === 'science10-pyq-reader' ||
      parsedRoute.kind === 'science10-diagrams' ||
      parsedRoute.kind === 'cs12-pyq-studio' ||
      parsedRoute.kind === 'jee-physics-hub' ||
      parsedRoute.kind === 'jee-physics-chapter' ||
      parsedRoute.kind === 'jee-test' ||
      parsedRoute.kind === 'math10-pyq-redirect'
    ) {
      exploreSlot?.classList.add('hidden');
      graphsAtlasSlot?.classList.add('hidden');
      practiceSlot?.classList.add('hidden');
      pyqBankSlot?.classList.remove('hidden');
      portalView?.classList.add('hidden');
      progressBar?.classList.add('hidden');
      formulaSheetModal?.classList.add('hidden');
      setFormulaSheetRequest(null);
      setIsClass11DerivDrawerOpen(false);

      window.__exitFullScreenReader__?.();
      window.__closeStudySidebarDrawer__?.();
      if (sidebarEl) {
        sidebarEl.classList.add('-translate-x-full');
        sidebarEl.classList.remove('translate-x-0');
      }
      sidebarBackdrop?.classList.add('hidden');

      setIsTop25Mode(false);
      if (typeof window.__exitTop25Mode__ === 'function') {
        window.__exitTop25Mode__();
      }
      if (parsedRoute.kind === 'math10-pyq-redirect') {
        // Hand off directly to MathAtelier via MathPyqRedirect
      } else if (parsedRoute.kind === 'jee-test') {
        updateSeoHeadTags({
          title: 'NTA JEE Main CBT Mock & Quiz Engine (PCM) | FluxLab',
          description:
            'Authentic NTA JEE Main Computer-Based Test simulator with Full PCM 75-question mocks (180 min), Subject-wise mocks (60 min), and Chapter/Topic quizzes across Physics, Chemistry & Mathematics.',
          canonicalPath: '/jee-test',
        });
      } else if (parsedRoute.kind === 'jee-physics-hub') {
        updateSeoHeadTags({
          title: 'JEE Main Physics PYQ Bank (2017–2026) | FluxLab',
          description:
            '2,126 official JEE Main Physics PYQs across 76 shifts, 28 NCERT chapters, and 422 diagrams with interactive MCQ & numerical checks, syllabus filter, and KaTeX solutions.',
          canonicalPath: '/jee-physics',
        });
      } else if (parsedRoute.kind === 'jee-physics-chapter') {
        const jeeCh = getJeeChapterBySlug(parsedRoute.slug);
        updateSeoHeadTags({
          title: jeeCh
            ? `${jeeCh.chapter} — JEE Main Physics PYQs (2017–2026) | FluxLab`
            : 'JEE Main Physics Chapter PYQs | FluxLab',
          description: jeeCh
            ? `Practice official JEE Main Physics PYQs for Class ${jeeCh.classLevel} Ch ${jeeCh.ncertNum}: ${jeeCh.chapter} with interactive checking, syllabus filter, and step-by-step KaTeX solutions.`
            : 'Practice chapter-wise official JEE Main Physics PYQs (2017–2026) on FluxLab.',
          canonicalPath: `/jee-physics/${parsedRoute.slug}`,
        });
      } else if (parsedRoute.kind === 'cs12-pyq-studio') {
        updateSeoHeadTags({
          title: 'Class XII Computer Science (Code 083) — Interactive PYQ Studio | FluxLab',
          description:
            '231 verified CBSE Class XII Computer Science (083) PYQs across 8 chapters and 15 papers (2022–2027) with interactive MCQs, Python dry-run traces, Spot-the-Error diffs, live SQLite SQL labs, and Network Case Studies.',
          canonicalPath: '/pyq-bank/class-12-computer-science',
        });
      } else if (parsedRoute.kind === 'science10-diagrams') {
        updateSeoHeadTags({
          title: 'Class X Science Diagram-Based PYQ Bank & Interactive Quiz | FluxLab',
          description:
            '236 verified diagram-based CBSE Class X Science PYQs (2022–2027) across Biology, Physics & Chemistry with 251 cropped diagrams, free 104-page PDF download, and 68 interactive diagram MCQs with instant solutions.',
          canonicalPath: '/pyq-bank/class-10-science-diagrams',
        });
      } else if (parsedRoute.kind === 'science10-pyq-bank') {
        updateSeoHeadTags({
          title: 'CBSE Class X Science (086) — PYQ Bank & Interactive Quiz (2022–2027) | FluxLab',
          description:
            '13 rationalised NCERT chapters, 1,671 PYQs, 3,597 marks, 354 read-only WebP pages, and 726 interactive MCQ & Assertion–Reason quiz questions.',
          canonicalPath: '/pyq-bank/class-10-science',
        });
      } else if (parsedRoute.kind === 'science10-pyq-reader') {
        const s10Ch = getScience10ChapterBySlug(parsedRoute.slug);
        updateSeoHeadTags({
          title: s10Ch
            ? `Ch ${s10Ch.chapterNo}: ${s10Ch.title} — Class X Science PYQ Bank | FluxLab`
            : 'Class X Science PYQ Bank | FluxLab',
          description: s10Ch
            ? `Read-only topic-wise CBSE Class X Science (086) PYQ Bank for ${s10Ch.title}: ${s10Ch.pyqCount} PYQs, ${s10Ch.quizCount} interactive quiz questions, ${s10Ch.pageCount} pages (${s10Ch.yearRange}).`
            : 'Topic-wise CBSE Class X Science (086) PYQ Bank (2022–2027).',
          canonicalPath: `/pyq-bank/class-10-science/${parsedRoute.slug}`,
        });
      } else if (parsedRoute.kind === 'pyq-reader') {
        const pyqCh = getPyqChapterBySlug(parsedRoute.slug);
        updateSeoHeadTags({
          title: pyqCh
            ? `Ch ${pyqCh.chapterNo}: ${pyqCh.title} — Class XII PYQ Bank | FluxLab`
            : 'Class XII Physics PYQ Bank | FluxLab',
          description: pyqCh
            ? `Read-only topic-wise CBSE Class XII Physics (042) PYQ Bank for ${pyqCh.title}: ${pyqCh.questions} questions, ${pyqCh.marks} marks, ${pyqCh.pageCount} pages (2022–2026).`
            : 'Topic-wise CBSE Class XII Physics (042) PYQ Bank (2022–2026).',
          canonicalPath: `/pyq-bank/${parsedRoute.slug}`,
        });
      } else {
        updateSeoHeadTags({
          title: 'CBSE Class XII Physics (042) — Topic-Wise PYQ Bank (2022–2026) | FluxLab',
          description:
            '14 chapters, 1,121 questions, 2,529 marks, 217 pages from 30 official CBSE Set-1 papers (2022–2026), strictly rationalised for 2026–27.',
          canonicalPath: '/pyq-bank',
        });
      }
      window.scrollTo({ top: 0 });
      return;
    }

    // Study route: /study/:classSlug/:chapterNum
    exploreSlot?.classList.add('hidden');
    graphsAtlasSlot?.classList.add('hidden');
    practiceSlot?.classList.add('hidden');
    pyqBankSlot?.classList.add('hidden');
    portalView?.classList.remove('hidden');
    progressBar?.classList.remove('hidden');

    const canonicalPath = toStudyPath(parsedRoute.classLevel, parsedRoute.chapterNum);
    if (location.pathname !== canonicalPath) {
      navigate(`${canonicalPath}${location.hash || ''}`, { replace: true });
      return;
    }

    const hashDerivId =
      parsedRoute.classLevel === 'XI' && location.hash.toLowerCase().startsWith('#deriv-')
        ? location.hash.slice(1).trim()
        : null;

    const pendingTarget = pendingStudyTargetRef.current;
    pendingStudyTargetRef.current = null;
    const postAction = pendingPostNavActionRef.current;
    pendingPostNavActionRef.current = null;

    const target =
      pendingTarget &&
      pendingTarget.classLevel === parsedRoute.classLevel &&
      pendingTarget.chapterNum === parsedRoute.chapterNum
        ? pendingTarget
        : {
            classLevel: parsedRoute.classLevel,
            chapterNum: parsedRoute.chapterNum,
            category: hashDerivId ? 'derivations' : undefined,
          };

    saveStudyState(target.classLevel, target.chapterNum);
    const chMeta = SYLLABUS[target.classLevel]?.find((c) => c.num === target.chapterNum);
    const dynamicTitle = chMeta
      ? `Class ${target.classLevel} Physics: ${chMeta.title} Notes | FluxLab`
      : `Class ${target.classLevel} Physics: Chapter ${target.chapterNum} Notes | FluxLab`;
    const dynamicDesc = chMeta
      ? `Study CBSE Class ${target.classLevel} Physics Chapter ${target.chapterNum} (${chMeta.title}): visual NCERT notes, step-by-step derivations, formula sheets, and interactive labs.`
      : DEFAULT_SEO_DESC;
    updateSeoHeadTags({
      title: dynamicTitle,
      description: dynamicDesc,
      canonicalPath,
    });

    const currentPortal =
      typeof window.__getPortalState__ === 'function' ? window.__getPortalState__() : null;
    const currentNormClass = currentPortal
      ? normalizeHubClass(currentPortal.activeClass)
      : null;

    const needsPortalUpdate =
      Boolean(target.category || target.entryId || hashDerivId) ||
      !currentPortal ||
      currentPortal.activeView !== 'student' ||
      currentNormClass !== target.classLevel ||
      Number(currentPortal.activeChapter) !== target.chapterNum;

    let cancelled = false;
    const applyPortalAndPostAction = () => {
      if (cancelled) return;
      if (needsPortalUpdate && typeof window.__setPortalChapter__ === 'function') {
        isApplyingRouteSyncRef.current = true;
        try {
          window.__setPortalChapter__(
            target.classLevel,
            target.chapterNum,
            target.category || (hashDerivId ? 'derivations' : undefined),
            target.entryId,
          );
        } finally {
          isApplyingRouteSyncRef.current = false;
        }
      }

      if (hashDerivId) {
        queueDerivJump(hashDerivId);
      }

      if (postAction === 'top25' && target.classLevel === 'XII') {
        setTimeout(() => {
          if (!cancelled) window.__activateTop25Mode__?.();
        }, 30);
      } else if (postAction === 'formulaSheet') {
        setTimeout(() => {
          if (!cancelled) {
            setFormulaSheetRequest({ chapterNum: target.chapterNum, classId: target.classLevel });
          }
        }, 30);
      }
    };

    if (isClassDataLoaded(target.classLevel)) {
      applyPortalAndPostAction();
    } else {
      // Switch portal view to loading state immediately while streaming class bundle on demand
      if (needsPortalUpdate && typeof window.__setPortalChapter__ === 'function') {
        isApplyingRouteSyncRef.current = true;
        try {
          window.__setClassLoadingState__?.(target.classLevel, true);
          window.__setPortalChapter__(
            target.classLevel,
            target.chapterNum,
            target.category || (hashDerivId ? 'derivations' : undefined),
          );
        } finally {
          isApplyingRouteSyncRef.current = false;
        }
      }
      ensureClassLoadedAndMerged(target.classLevel)
        .then(() => {
          if (cancelled) return;
          if ((target.entryId || hashDerivId) && typeof window.__setPortalChapter__ === 'function') {
            isApplyingRouteSyncRef.current = true;
            try {
              window.__setPortalChapter__(
                target.classLevel,
                target.chapterNum,
                target.category || (hashDerivId ? 'derivations' : undefined),
                target.entryId,
              );
            } finally {
              isApplyingRouteSyncRef.current = false;
            }
          }
          if (hashDerivId) {
            queueDerivJump(hashDerivId);
          }
          if (postAction === 'top25' && target.classLevel === 'XII') {
            setTimeout(() => {
              if (!cancelled) window.__activateTop25Mode__?.();
            }, 30);
          } else if (postAction === 'formulaSheet') {
            setTimeout(() => {
              if (!cancelled) {
                setFormulaSheetRequest({ chapterNum: target.chapterNum, classId: target.classLevel });
              }
            }, 30);
          }
        })
        .catch(() => {});
    }

    return () => {
      cancelled = true;
    };
  }, [location.pathname, location.hash, navigate]);

  // Wire App Shell Buttons & Listeners
  useEffect(() => {
    window.__resolveNoteBlockLabel__ = (opts) =>
      getAnalysisBoxTitle({
        explicitLabel: opts.explicitLabel,
        blockType: opts.blockType as PhysicsEntry['blockType'],
        category: opts.category,
        title: opts.title,
        bodyText: opts.bodyText,
      });
    window.__isClassDataLoaded__ = isClassDataLoaded;
    window.__ensureClassDataLoaded__ = ensureClassLoadedAndMerged;
    window.__ensureAllClassesLoaded__ = async () => {
      await Promise.all([
        ensureClassLoadedAndMerged('XII'),
        ensureClassLoadedAndMerged('XI'),
        ensureClassLoadedAndMerged('X'),
        ensureClassLoadedAndMerged('IX'),
      ]);
    };
    window.__requestFormulaSheetModal__ = (chapterNum?: number, overrideClass?: string | null) => {
      const portalState =
        typeof window.__getPortalState__ === 'function' ? window.__getPortalState__() : null;
      const ch = Number(chapterNum || portalState?.activeChapter || 1);
      setFormulaSheetRequest({
        chapterNum: ch,
        classId: overrideClass !== undefined ? overrideClass : portalState?.activeClass || null,
      });
    };
    window.__onTop25ModeChange__ = (active: boolean) => {
      const currentClass =
        typeof window.__getPortalState__ === 'function' ? window.__getPortalState__()?.activeClass || 'XII' : 'XII';
      const inStudy = parseAppRoute(window.location.pathname).kind === 'study';
      setIsTop25Mode(inStudy && isClass12Curriculum(currentClass) ? active : false);
    };

    setSidebarToggleSlotEl(document.getElementById('sidebar-toggle-slot'));
    setBrandLogoEl(document.getElementById('brand-logo'));
    setRoutePillSlotEl(document.getElementById('navbar-route-pill-slot'));
    setCenterSubjectsSlotEl(document.getElementById('navbar-center-subjects-slot'));
    setMobileSubjectStripSlotEl(document.getElementById('mobile-subject-strip-slot'));
    setMobileHeaderMenuSlotEl(document.getElementById('mobile-header-menu-slot'));
    setMobileChemistrySlotEl(document.getElementById('mobile-chemistry-slot'));
    setExploreHubSlotEl(document.getElementById('explore-hub-slot'));
    setGraphsAtlasSlotEl(document.getElementById('graphs-atlas-slot'));
    setPracticeSlotEl(document.getElementById('practice-slot'));
    setPyqBankSlotEl(document.getElementById('pyq-bank-slot'));
    setChapterPracticeBannerSlotEl(document.getElementById('chapter-practice-banner-slot'));
    setPublicHeaderNavEl(document.getElementById('public-header-nav'));
    setPwaInstallSlotEl(document.getElementById('pwa-install-slot'));
    setThemePickerSlotEl(document.getElementById('physics-theme-picker-slot'));
    setTrackPickerSlotEl(document.getElementById('student-track-picker-slot'));
    setNoteFontSizeSlotEl(document.getElementById('note-font-size-slot'));
    setTopicJumpStripSlotEl(document.getElementById('topic-jump-strip-slot'));
    setClass11OutlineSlotEl(document.getElementById('class11-outline-sidebar-slot'));
    setStudentMcqSlotEl(document.getElementById('student-mcq-mount'));
    mountTop25BoardController();

    let c12PracticeSidebarSlot = document.getElementById('class12-practice-sidebar-slot');
    let c11SidebarSlot = document.getElementById('class11-derivations-sidebar-slot');
    const sidebarHost = document.getElementById('student-sidebar');
    const chapterListHost = document.getElementById('chapter-list-container');
    if (!c12PracticeSidebarSlot && sidebarHost && chapterListHost) {
      c12PracticeSidebarSlot = document.createElement('div');
      c12PracticeSidebarSlot.id = 'class12-practice-sidebar-slot';
      sidebarHost.insertBefore(c12PracticeSidebarSlot, chapterListHost);
    }
    setClass12PracticeSidebarSlotEl(c12PracticeSidebarSlot);
    if (!c11SidebarSlot && sidebarHost && chapterListHost) {
      c11SidebarSlot = document.createElement('div');
      c11SidebarSlot.id = 'class11-derivations-sidebar-slot';
      sidebarHost.insertBefore(c11SidebarSlot, chapterListHost);
    }
    setClass11SidebarSlotEl(c11SidebarSlot);

    const syncFromPortalState = () => {
      const portalState =
        typeof window.__getPortalState__ === 'function' ? window.__getPortalState__() : null;
      if (portalState) {
        const nextClass = portalState.activeClass || 'XII';
        const nextChapter = Number(portalState.activeChapter || 1);
        const nextCategory = portalState.activeCategory || 'derivations';
        const nextTopics =
          typeof window.__getActiveNoteTopics__ === 'function' ? window.__getActiveNoteTopics__() || [] : [];
        const nextC11Outline =
          typeof window.__getClass11OutlineSections__ === 'function'
            ? window.__getClass11OutlineSections__() || []
            : [];
        setPortalClass(nextClass);
        setPortalChapter(nextChapter);
        setPortalCategory(nextCategory);
        setIsFocusedNote(Boolean(portalState.focusedEntryId));
        setNoteTopics(nextTopics);
        setActiveTopicId((prev) =>
          prev && nextTopics.some((t) => t.id === prev) ? prev : nextTopics[0]?.id || null
        );
        setClass11OutlineSections(nextC11Outline);
        setActiveClass11SectionId((prev) =>
          prev && nextC11Outline.some((s) => s.id === prev) ? prev : nextC11Outline[0]?.id || null
        );
        if (!isClass12Curriculum(nextClass)) {
          setIsTop25Mode(false);
          if (typeof window.__exitTop25Mode__ === 'function') {
            window.__exitTop25Mode__();
          }
        }
      }
    };

    syncFromPortalState();

    const handlePortalStateChange = (evt: Event) => {
      const detail = (
        evt as CustomEvent<{
          activeClass?: string;
          activeChapter?: number;
          activeCategory?: string;
          focusedEntryId?: string | null;
          noteTopics?: Array<{ id: string; title: string }>;
        }>
      ).detail;
      const portalState = typeof window.__getPortalState__ === 'function' ? window.__getPortalState__() : null;
      const nextClass = detail?.activeClass || portalState?.activeClass || 'XII';
      const nextChapter = Number(detail?.activeChapter || portalState?.activeChapter || 1);
      const nextCategory = detail?.activeCategory || portalState?.activeCategory || 'derivations';
      const nextFocused =
        detail && 'focusedEntryId' in detail
          ? Boolean(detail.focusedEntryId)
          : Boolean(portalState?.focusedEntryId);
      const nextTopics =
        detail?.noteTopics ||
        (typeof window.__getActiveNoteTopics__ === 'function' ? window.__getActiveNoteTopics__() || [] : []);
      const nextC11Outline =
        typeof window.__getClass11OutlineSections__ === 'function'
          ? window.__getClass11OutlineSections__() || []
          : [];

      setPortalClass(nextClass);
      setPortalChapter(nextChapter);
      setPortalCategory(nextCategory);
      setIsFocusedNote(nextFocused);
      setNoteTopics(nextTopics);
      setActiveTopicId((prev) =>
        prev && nextTopics.some((t) => t.id === prev) ? prev : nextTopics[0]?.id || null
      );
      setClass11OutlineSections(nextC11Outline);
      setActiveClass11SectionId((prev) =>
        prev && nextC11Outline.some((s) => s.id === prev) ? prev : nextC11Outline[0]?.id || null
      );

      const normClass = normalizeHubClass(nextClass);
      const clampedCh = clampChapterForClass(normClass, nextChapter);
      saveStudyState(normClass, clampedCh);

      if (
        !isApplyingRouteSyncRef.current &&
        parseAppRoute(window.location.pathname).kind === 'study'
      ) {
        const expectedPath = toStudyPath(normClass, clampedCh);
        if (window.location.pathname !== expectedPath) {
          navigate(expectedPath);
        }
      }

      if (!isClass12Curriculum(nextClass)) {
        setIsTop25Mode(false);
        if (typeof window.__exitTop25Mode__ === 'function') {
          window.__exitTop25Mode__();
        }
      }
    };
    window.addEventListener('physics-core:portal-state-change', handlePortalStateChange);

    const classButtons = Array.from(document.querySelectorAll<HTMLElement>('.class-switch-btn'));
    const handleSidebarClassClick = (evt: Event) => {
      const targetClass = (evt.currentTarget as HTMLElement)?.dataset.class;
      if (targetClass) {
        setPortalClass(targetClass);
        setPortalChapter(1);
        if (!isClass12Curriculum(targetClass)) {
          setIsTop25Mode(false);
          if (typeof window.__exitTop25Mode__ === 'function') {
            window.__exitTop25Mode__();
          }
        }
        ensureClassLoadedAndMerged(targetClass).catch(() => {});
      }
    };
    classButtons.forEach((btn) => btn.addEventListener('click', handleSidebarClassClick));

    // 1. Theme Picker is mounted via React portal into #physics-theme-picker-slot

    // 2. Quick Search Trigger Button in Header
    const searchTrigger = document.getElementById('quick-search-trigger');
    const handleSearchClick = () => {
      syncFromPortalState();
      setIsSearchOpen(true);
    };
    if (searchTrigger) {
      searchTrigger.addEventListener('click', handleSearchClick);
    }

    // 3. Global Ctrl+K / Cmd+K (and `/` on Home Gateway) search shortcut listener
    const handleGlobalKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        syncFromPortalState();
        setIsSearchOpen((prev) => !prev);
        return;
      }
      if (
        e.key === '/' &&
        !e.ctrlKey &&
        !e.metaKey &&
        !e.altKey &&
        window.location.pathname === '/'
      ) {
        const target = e.target as HTMLElement | null;
        const tag = target?.tagName?.toUpperCase();
        if (
          tag === 'INPUT' ||
          tag === 'TEXTAREA' ||
          tag === 'SELECT' ||
          target?.isContentEditable
        ) {
          return;
        }
        e.preventDefault();
        syncFromPortalState();
        setIsSearchOpen(true);
      }
    };
    window.addEventListener('keydown', handleGlobalKeyDown);

    // 4. Subtle 2.5px Reading Progress Bar at top of viewport
    const handleScroll = () => {
      const bar = document.getElementById('reading-progress-bar');
      if (!bar) return;
      const total = document.documentElement.scrollHeight - window.innerHeight;
      const current = window.scrollY;
      const pct = total > 0 ? Math.min(100, Math.max(0, (current / total) * 100)) : 0;
      bar.style.width = pct + '%';
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();

    return () => {
      delete window.__resolveNoteBlockLabel__;
      delete window.__isClassDataLoaded__;
      delete window.__ensureClassDataLoaded__;
      delete window.__ensureAllClassesLoaded__;
      delete window.__requestFormulaSheetModal__;
      delete window.__onTop25ModeChange__;
      window.removeEventListener('physics-core:portal-state-change', handlePortalStateChange);
      classButtons.forEach((btn) => btn.removeEventListener('click', handleSidebarClassClick));
      if (searchTrigger) searchTrigger.removeEventListener('click', handleSearchClick);
      window.removeEventListener('keydown', handleGlobalKeyDown);
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  const renderedSampleTitle = renderMathInText(
    TOP_25_BOARD_DERIVATIONS[0]?.title || 'Mirror Formula ($\\frac{1}{v} + \\frac{1}{u} = \\frac{1}{f}$)'
  );

  const fontSizeOptions: Array<{ id: 'compact' | 'default' | 'large'; label: string; title: string }> = [
    { id: 'compact', label: 'A-', title: 'Compact reading size' },
    { id: 'default', label: 'A', title: 'Default reading size' },
    { id: 'large', label: 'A+', title: 'Large reading size' },
  ];

  const navigateToStudy = (
    classLevel: HubCurriculumClass,
    chapterNum = 1,
    category?: string,
    entryId?: string,
  ) => {
    window.__closeStudySidebarDrawer__?.();
    const clampedCh = clampChapterForClass(classLevel, chapterNum);
    const targetPath = toStudyPath(classLevel, clampedCh);
    saveStudyState(classLevel, clampedCh);

    if (location.pathname === targetPath) {
      const applyTarget = () => {
        isApplyingRouteSyncRef.current = true;
        try {
          window.__setPortalChapter__?.(classLevel, clampedCh, category, entryId);
        } finally {
          isApplyingRouteSyncRef.current = false;
        }
      };
      if (isClassDataLoaded(classLevel)) {
        applyTarget();
      } else {
        ensureClassLoadedAndMerged(classLevel).then(applyTarget).catch(() => {});
      }
      return;
    }

    pendingStudyTargetRef.current = {
      classLevel,
      chapterNum: clampedCh,
      category,
      entryId,
    };
    navigate(targetPath);
  };

  const handleGoToLastStudy = () => {
    const saved = readSavedStudyState();
    navigateToStudy(saved.classLevel, saved.chapterNum);
  };

  const handleOpenFormulaSheetFromHub = () => {
    const saved = readSavedStudyState();
    const targetClass: HubCurriculumClass = saved.classLevel === 'X' ? 'X' : 'XII';
    setFormulaSheetRequest({ chapterNum: 1, classId: targetClass });
  };

  const handleCloseFormulaSheet = () => {
    setFormulaSheetRequest(null);
    document.getElementById('formula-sheet-modal')?.classList.add('hidden');
  };

  const handleOpenTop25FromHub = () => {
    pendingStudyTargetRef.current = {
      classLevel: 'XII',
      chapterNum: 1,
      category: 'derivations',
    };
    pendingPostNavActionRef.current = 'top25';
    navigate('/study/class-12/1');
  };

  const handleOpenClass11DerivDrawer = () => {
    if (typeof window.__closeStudySidebarDrawer__ === 'function') {
      window.__closeStudySidebarDrawer__();
    } else {
      const sidebar = document.getElementById('student-sidebar');
      const backdrop = document.getElementById('sidebar-backdrop');
      sidebar?.classList.add('-translate-x-full');
      sidebar?.classList.remove('translate-x-0');
      backdrop?.classList.add('hidden');
    }
    setIsClass11DerivDrawerOpen(true);
  };

  const handleSelectClass11Derivation = (entry: Class11DerivationEntry) => {
    trackEvent('derivation_quick_jump', {
      chapter: entry.chapter,
      derivation_id: entry.id,
    });
    setIsClass11DerivDrawerOpen(false);
    handleCloseFormulaSheet();
    setIsSearchOpen(false);

    const targetPath = toStudyPath('XI', entry.chapter);
    const targetUrl = `${targetPath}#${entry.id}`;

    if (location.pathname === targetPath && location.hash === `#${entry.id}`) {
      const forceSameProofJump = () => {
        isApplyingRouteSyncRef.current = true;
        try {
          window.__setPortalChapter__?.('XI', entry.chapter, 'derivations');
        } finally {
          isApplyingRouteSyncRef.current = false;
        }
        queueDerivJump(entry.id);
      };
      if (isClassDataLoaded('XI')) {
        forceSameProofJump();
      } else {
        ensureClassLoadedAndMerged('XI').then(forceSameProofJump).catch(() => {});
      }
      return;
    }

    pendingStudyTargetRef.current = {
      classLevel: 'XI',
      chapterNum: entry.chapter,
      category: 'derivations',
    };
    navigate(targetUrl);
  };

  return (
    <>
      {isHomeRoute ? (
        <HubLiveBackground />
      ) : (
        <PhysicsLiveBackground isStudyRoute={isStudyRoute} />
      )}
      {themePickerSlotEl &&
        createPortal(
          <PhysicsThemePicker routeKey={location.pathname} />,
          themePickerSlotEl,
        )}
      {trackPickerSlotEl &&
        createPortal(
          <StudentTrackPicker routeKey={location.pathname} />,
          trackPickerSlotEl,
        )}
      {parsedRoute.kind === 'science10-redirect' && (
        <Navigate to="/pyq-bank/class-10-science" replace />
      )}
      {(parsedRoute.kind === 'unknown' || parsedRoute.kind === 'legacy-redirect') && (
        <Navigate to="/" replace />
      )}
      {isStudyRoute &&
        sidebarToggleSlotEl &&
        createPortal(
          <button
            id="sidebar-toggle-btn"
            type="button"
            onClick={() => window.__toggleStudySidebarDrawer__?.()}
            aria-label="Open Chapters Drawer"
            aria-expanded="false"
            aria-controls="student-sidebar"
            title="Browse Classes & Chapters"
            className="p-2 lg:px-2.5 lg:py-1.5 rounded-xl border border-slate-200/80 dark:border-slate-800 bg-[#FAFAFA] dark:bg-[#111827] text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 hover:border-slate-300 dark:hover:border-slate-700 transition-colors inline-flex items-center gap-1.5 shrink-0 cursor-pointer"
          >
            <svg className="w-4 h-4 shrink-0" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
            </svg>
            <span className="hidden lg:inline text-xs font-semibold">Chapters</span>
          </button>,
          sidebarToggleSlotEl,
        )}

      {brandLogoEl &&
        createPortal(
          <Link
            to="/"
            id="fluxlab-brand-home-btn"
            aria-label="FluxLab Learning Hub Home"
            title="Return to FluxLab Learning Hub"
            className="flex items-center cursor-pointer rounded-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-teal-500 hover:opacity-90 transition-opacity"
          >
            <FluxLabLogo size={32} showWordmark={true} />
          </Link>,
          brandLogoEl,
        )}

      {!isStudyRoute &&
        !isHomeRoute &&
        routePillSlotEl &&
        createPortal(
          <ExecutiveDesktopLeftNav
            isClassesActive={isPhysicsHomeRoute && hubTab === 'classes'}
            isPracticeActive={isPhysicsHomeRoute && hubTab === 'practice'}
            isGraphsActive={isGraphsAtlasRoute}
            isPyqActive={isPyqAnyRoute}
            isRayOpticsActive={isPracticeRoute}
            onOpenClasses={() => {
              setHubTab('classes');
              navigate('/physics?tab=classes');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            onOpenPracticeTab={() => {
              setHubTab('practice');
              navigate('/physics?tab=practice');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            onOpenGraphsAtlas={() => navigate('/graphs-atlas')}
            onOpenPyqBank={() => navigate('/pyq-bank')}
            onOpenScience10PyqBank={() => navigate('/pyq-bank/class-10-science')}
            onOpenRayOpticsPractice={() => navigate('/practice/class-12/ray-optics')}
          />,
          routePillSlotEl,
        )}

      {centerSubjectsSlotEl &&
        createPortal(
          <CenterSubjectCapsule
            activePortal={isHomeRoute ? 'home' : 'physics'}
            onGoHome={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            onGoPhysics={() => {
              setHubTab('home');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
          />,
          centerSubjectsSlotEl,
        )}

      {mobileSubjectStripSlotEl &&
        createPortal(
          <MobileSubjectStrip
            activePortal={isHomeRoute ? 'home' : 'physics'}
            onGoHome={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            onGoPhysics={() => {
              setHubTab('home');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
          />,
          mobileSubjectStripSlotEl,
        )}

      {mobileHeaderMenuSlotEl &&
        createPortal(
          <MobileQuickMenu
            onOpenTab={(tab) => {
              setHubTab(tab);
              navigate(tab === 'home' ? '/physics' : `/physics?tab=${tab}`);
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            onOpenGraphsAtlas={() => navigate('/graphs-atlas')}
            onOpenPyqBank={() => navigate('/pyq-bank')}
            onOpenScience10PyqBank={() => navigate('/pyq-bank/class-10-science')}
            onOpenRayOpticsPractice={() => navigate('/practice/class-12/ray-optics')}
            isClass12Study={isStudyRoute && isClass12}
            onOpenTop25={() => window.__activateTop25Mode__?.()}
            activeChapterPyqSlug={
              isStudyRoute && isClass12
                ? getPyqChapterByNumber(Number(portalChapter))?.slug ?? null
                : null
            }
            onOpenChapterPyq={(slug) => navigate(`/pyq-bank/${slug}`)}
          />,
          mobileHeaderMenuSlotEl,
        )}

      {mobileChemistrySlotEl &&
        createPortal(<span />, mobileChemistrySlotEl)}

      {isHomeRoute &&
        exploreHubSlotEl &&
        createPortal(
          <HomePage
            onOpenSearch={() => setIsSearchOpen(true)}
            onOpenPyqBank={() => navigate('/pyq-bank')}
          />,
          exploreHubSlotEl,
        )}

      {isPhysicsHomeRoute &&
        exploreHubSlotEl &&
        createPortal(
          <PhysicsHomePage
            theme={theme}
            activeTab={hubTab}
            onTabChange={setHubTab}
            onOpenSearch={() => setIsSearchOpen(true)}
            onNavigateStudy={navigateToStudy}
            onOpenChapterDerivation={(classLevel, chapterNum, derivId) => {
              const clampedCh = clampChapterForClass(classLevel, chapterNum);
              pendingStudyTargetRef.current = {
                classLevel,
                chapterNum: clampedCh,
                category: 'derivations',
              };
              navigate(`${toStudyPath(classLevel, clampedCh)}#${derivId}`);
            }}
            onOpenFormulaSheet={handleOpenFormulaSheetFromHub}
            onOpenTop25={handleOpenTop25FromHub}
            onOpenGraphsAtlas={() => navigate('/graphs-atlas')}
            onOpenRayOpticsPractice={() => navigate('/practice/class-12/ray-optics')}
            onOpenPyqBank={() => navigate('/pyq-bank')}
          />,
          exploreHubSlotEl,
        )}

      {isPracticeRoute &&
        practiceClassSlug === 'class-12' &&
        practiceChapterSlug === 'ray-optics' &&
        practiceSlotEl &&
        createPortal(
          <Suspense
            fallback={
              <div
                className="min-h-[60vh] flex items-center justify-center p-8"
                role="status"
                aria-label="Loading Ray Optics Interactive Practice Set"
              >
                <div className="bg-white dark:bg-[#111827] rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm px-6 py-4 flex items-center gap-3">
                  <div className="w-5 h-5 rounded-full border-2 border-blue-600/30 border-t-blue-600 dark:border-cyan-400/30 dark:border-t-cyan-400 animate-spin" />
                  <span className="text-sm font-semibold text-slate-800 dark:text-slate-100">
                    Loading Ray Optics Interactive Practice Set…
                  </span>
                </div>
              </div>
            }
          >
            <LazyRayOpticsPracticePage
              initialQuestionNumber={practiceInitialQuestion}
              onNavigateExplore={() => navigate('/')}
              onNavigateStudy={navigateToStudy}
              onQuestionChange={(qNum) =>
                navigate(`/practice/class-12/ray-optics?q=${qNum}`, { replace: true })
              }
            />
          </Suspense>,
          practiceSlotEl,
        )}

      {isGraphsAtlasRoute &&
        graphsAtlasSlotEl &&
        createPortal(
          <Suspense
            fallback={
              <div
                className="min-h-[60vh] flex items-center justify-center p-8"
                role="status"
                aria-label="Loading Physics Graphs Atlas"
              >
                <div className="bg-white dark:bg-[#111827] rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm px-6 py-4 flex items-center gap-3">
                  <div className="w-5 h-5 rounded-full border-2 border-cyan-600/30 border-t-cyan-600 dark:border-cyan-400/30 dark:border-t-cyan-400 animate-spin" />
                  <span className="text-sm font-semibold text-slate-800 dark:text-slate-100">
                    Loading Physics Graphs Atlas…
                  </span>
                </div>
              </div>
            }
          >
            <LazyGraphsAtlasPage
              initialPlateId={graphsAtlasInitialPlate}
              onNavigateExplore={() => navigate('/')}
              onNavigateStudy={navigateToStudy}
            />
          </Suspense>,
          graphsAtlasSlotEl,
        )}

      {isPyqAnyRoute &&
        pyqBankSlotEl &&
        createPortal(
          <Suspense
            fallback={
              <div
                className="min-h-[60vh] flex items-center justify-center p-8"
                role="status"
                aria-label="Loading PYQ Bank"
              >
                <div className="bg-white dark:bg-[#111827] rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm px-6 py-4 flex items-center gap-3">
                  <div className="w-5 h-5 rounded-full border-2 border-teal-600/30 border-t-teal-600 dark:border-cyan-400/30 dark:border-t-cyan-400 animate-spin" />
                  <span className="text-sm font-semibold text-slate-800 dark:text-slate-100">
                    Loading PYQ Bank…
                  </span>
                </div>
              </div>
            }
          >
            {isMath10PyqRedirectRoute ? (
              <MathPyqRedirect />
            ) : isJeeTestRoute ? (
              <LazyJeeCbtTestPage />
            ) : isJeePhysicsHubRoute ? (
              <LazyJeePhysicsHubPage />
            ) : isJeePhysicsChapterRoute && jeePhysicsSlug ? (
              <LazyJeePhysicsChapterPage slug={jeePhysicsSlug} />
            ) : isCs12PyqStudioRoute ? (
              <LazyClass12CsPyqStudio />
            ) : isScience10DiagramsRoute ? (
              <LazyScience10DiagramPyqPage
                onBackToScience10={() => navigate('/pyq-bank/class-10-science')}
              />
            ) : isScience10PyqBankRoute ? (
              <LazyScience10PyqBankPage
                onNavigateHome={() => navigate('/')}
                onOpenChapter={(chSlug, tab) =>
                  navigate(
                    tab === 'quiz'
                      ? `/pyq-bank/class-10-science/${chSlug}?tab=quiz`
                      : `/pyq-bank/class-10-science/${chSlug}`,
                  )
                }
              />
            ) : isScience10PyqReaderRoute && science10PyqReaderSlug ? (
              <LazyScience10PyqReaderPage
                slug={science10PyqReaderSlug}
                onBackToBank={() => navigate('/pyq-bank/class-10-science')}
                onOpenChapter={(nextSlug, tab) =>
                  navigate(
                    tab === 'quiz'
                      ? `/pyq-bank/class-10-science/${nextSlug}?tab=quiz`
                      : `/pyq-bank/class-10-science/${nextSlug}`,
                  )
                }
              />
            ) : isPyqReaderRoute && pyqReaderSlug ? (
              <LazyPyqReaderPage
                slug={pyqReaderSlug}
                onBackToBank={() => navigate('/pyq-bank')}
                onOpenChapter={(nextSlug) => navigate(`/pyq-bank/${nextSlug}`)}
              />
            ) : (
              <LazyPyqBankPage
                onNavigateExplore={() => navigate('/')}
                onOpenChapter={(chSlug) => navigate(`/pyq-bank/${chSlug}`)}
                onOpenScience10Chapter={(chSlug, tab) =>
                  navigate(
                    tab === 'quiz'
                      ? `/pyq-bank/class-10-science/${chSlug}?tab=quiz`
                      : `/pyq-bank/class-10-science/${chSlug}`,
                  )
                }
              />
            )}
          </Suspense>,
          pyqBankSlotEl,
        )}

      {!isStudyRoute &&
        pwaInstallSlotEl &&
        createPortal(<PWAInstallButton hideBelowXl={!isHomeRoute} />, pwaInstallSlotEl)}
      {isStudyRoute &&
        isClass12 &&
        publicHeaderNavEl &&
        createPortal(
          (() => {
            const pyqMatch = getPyqChapterByNumber(Number(portalChapter));
            if (!pyqMatch) return null;
            return (
              <button
                type="button"
                id="class12-chapter-pyqs-header-btn"
                onClick={() => navigate(`/pyq-bank/${pyqMatch.slug}`)}
                className="h-9 inline-flex items-center gap-1 px-3 rounded-full text-xs font-semibold border border-slate-200/90 dark:border-white/[0.12] bg-slate-50/90 dark:bg-white/[0.06] hover:bg-slate-100 dark:hover:bg-white/[0.12] hover:border-slate-300 dark:hover:border-cyan-400/40 text-slate-700 dark:text-slate-200 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                title={`Open Ch ${pyqMatch.chapterNo} PYQ Bank`}
              >
                <span>PYQs ↗</span>
              </button>
            );
          })(),
          publicHeaderNavEl,
        )}
      {isStudyRoute &&
        isClass11 &&
        publicHeaderNavEl &&
        createPortal(
          <button
            type="button"
            id="class11-derivations-header-btn"
            onClick={handleOpenClass11DerivDrawer}
            aria-haspopup="dialog"
            aria-expanded={isClass11DerivDrawerOpen}
            className="inline-flex items-center gap-1 sm:gap-1.5 px-2 sm:px-2.5 py-1 rounded-lg text-[11px] sm:text-xs font-semibold border transition-colors whitespace-nowrap shrink-0 cursor-pointer border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111827] hover:bg-[#FAFAFA] dark:hover:bg-slate-800/80 text-slate-800 dark:text-slate-100"
          >
            <svg className="w-3.5 h-3.5 text-indigo-600 dark:text-sky-400 shrink-0" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h10M4 18h14" />
            </svg>
            <span className="hidden xl:inline">Derivations Index</span>
            <span className="xl:hidden">Proofs</span>
          </button>,
          publicHeaderNavEl
        )}
      {isStudyRoute &&
        isClass12 &&
        class12PracticeSidebarSlotEl &&
        createPortal(
          <div className="px-3 pb-2.5 pt-1 border-b border-slate-200 dark:border-slate-800 bg-slate-50/60 dark:bg-slate-900/50 shrink-0">
            <button
              type="button"
              id="class12-ray-optics-sidebar-pill"
              onClick={() => {
                window.__closeStudySidebarDrawer__?.();
                navigate('/practice/class-12/ray-optics');
              }}
              className="w-full text-left px-3 py-2 rounded-xl border border-blue-200/90 dark:border-cyan-800/70 bg-white dark:bg-[#090D16] hover:border-blue-300 dark:hover:border-cyan-600 hover:bg-blue-50/70 dark:hover:bg-cyan-950/40 transition-colors flex items-center justify-between gap-2 cursor-pointer"
            >
              <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-blue-800 dark:text-cyan-300 truncate">
                <span className="h-1.5 w-1.5 rounded-full bg-blue-600 dark:bg-cyan-400 shrink-0" aria-hidden="true" />
                <span>Ch 9: 10 Interactive Numericals</span>
              </span>
              <span className="text-[11px] font-bold text-blue-600 dark:text-cyan-400 shrink-0" aria-hidden="true">
                →
              </span>
            </button>
          </div>,
          class12PracticeSidebarSlotEl,
        )}
      {isStudyRoute &&
        isClass12 &&
        !isTop25Mode &&
        !isFocusedNote &&
        Number(portalChapter) === 9 &&
        chapterPracticeBannerSlotEl &&
        createPortal(
          <section
            id="class12-ch9-practice-banner"
            aria-label="Interactive Ray Optics Practice Set"
            className="mb-6 rounded-2xl border border-blue-200 dark:border-cyan-800/80 border-l-4 border-l-blue-600 dark:border-l-cyan-400 bg-gradient-to-r from-blue-50/90 via-white to-indigo-50/70 dark:from-[#0E172A] dark:via-[#111827] dark:to-[#0B1324] px-5 py-4 sm:px-6 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-4"
          >
            <div className="min-w-0 space-y-1">
              <span className="inline-flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider text-blue-700 dark:text-cyan-400">
                <span className="h-1.5 w-1.5 rounded-full bg-blue-600 dark:bg-cyan-400 animate-pulse" aria-hidden="true" />
                CBSE Class XII &bull; Interactive Simulation + Numerical Check
              </span>
              <h2 className="text-sm sm:text-base font-bold text-slate-900 dark:text-white leading-snug">
                Interactive Ray Optics Practice Set &middot; 10 Live Ray-Tracing Numericals (Lens Maker, Combinations &amp; Prism)
              </h2>
            </div>
            <button
              type="button"
              id="ch9-open-interactive-practice-btn"
              onClick={() => navigate('/practice/class-12/ray-optics')}
              className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 dark:bg-cyan-400 dark:hover:bg-cyan-300 text-white dark:text-slate-950 text-xs sm:text-sm font-bold shadow-sm transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span>Open Interactive Practice</span>
              <span aria-hidden="true">→</span>
            </button>
          </section>,
          chapterPracticeBannerSlotEl,
        )}
      {isStudyRoute &&
        isClass11 &&
        class11SidebarSlotEl &&
        createPortal(
          <div className="px-3 pt-3 pb-2 border-b border-slate-200 dark:border-slate-800 bg-[#FAFAFA] dark:bg-[#111827] shrink-0">
            <button
              type="button"
              id="class11-derivations-sidebar-btn"
              onClick={handleOpenClass11DerivDrawer}
              aria-haspopup="dialog"
              aria-expanded={isClass11DerivDrawerOpen}
              className="w-full text-left px-3 py-2.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#090D16] hover:border-slate-300 dark:hover:border-slate-700 hover:bg-slate-50/70 dark:hover:bg-slate-900/90 transition-colors flex items-center justify-between gap-2.5 cursor-pointer"
            >
              <div className="min-w-0">
                <span className="font-editorial block text-[15px] leading-tight text-slate-900 dark:text-slate-100">
                  Derivations Index
                </span>
                <p className="text-[11px] font-medium text-slate-500 dark:text-slate-400 mt-0.5 truncate">
                  Search &amp; jump proofs (Ch 1–14)
                </p>
              </div>
              <span className="inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-semibold border border-slate-200 dark:border-slate-800 bg-[#FAFAFA] dark:bg-[#111827] text-slate-600 dark:text-slate-300 shrink-0">
                Ch 1–14
              </span>
            </button>
          </div>,
          class11SidebarSlotEl
        )}
      {isStudyRoute &&
        isClass10NotesActive &&
        noteFontSizeSlotEl &&
        createPortal(
          <div
            id="note-font-size-controls"
            role="group"
            aria-label="Reading font size"
            className="inline-flex items-center gap-0.5 p-0.5 rounded-xl bg-slate-100 dark:bg-slate-800 border border-slate-200/80 dark:border-slate-700"
          >
            {fontSizeOptions.map((opt) => {
              const active = noteFontSize === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  data-note-size={opt.id}
                  aria-pressed={active}
                  title={opt.title}
                  onClick={() => setNoteFontSize(opt.id)}
                  className={`px-2 py-1 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                    active
                      ? 'bg-white dark:bg-slate-900 text-indigo-700 dark:text-sky-400 shadow-2xs border border-slate-200/80 dark:border-slate-700'
                      : 'text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white border border-transparent'
                  }`}
                >
                  {opt.label}
                </button>
              );
            })}
          </div>,
          noteFontSizeSlotEl
        )}
      {isStudyRoute &&
        !isClass11 &&
        isClass10NotesActive &&
        !isFocusedNote &&
        noteTopics.length > 1 &&
        topicJumpStripSlotEl &&
        createPortal(
          <div
            id="class10-topic-jump-strip"
            aria-label="Jump to topic"
            className="-mt-2 mb-6 flex items-center gap-1.5 overflow-x-auto no-scrollbar py-1.5"
          >
            <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500 whitespace-nowrap shrink-0 pr-1">
              Jump to:
            </span>
            {noteTopics.map((topic, idx) => {
              const shortLabel = topic.title.split('—')[0].trim();
              const isSelected = activeTopicId === topic.id;
              return (
                <button
                  key={topic.id}
                  type="button"
                  data-jump-topic-id={topic.id}
                  title={topic.title}
                  onClick={() => {
                    setActiveTopicId(topic.id);
                    const targetCard = document.querySelector<HTMLElement>(
                      `article[data-entry-id="${topic.id}"]`
                    );
                    targetCard?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                  }}
                  className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-semibold border transition-all whitespace-nowrap shrink-0 cursor-pointer ${
                    isSelected
                      ? 'bg-indigo-50 dark:bg-sky-950/60 text-indigo-800 dark:text-sky-300 border-indigo-300 dark:border-sky-700 shadow-2xs'
                      : 'bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-300 border-slate-200 dark:border-slate-800 hover:border-indigo-300 dark:hover:border-sky-700 hover:text-slate-900 dark:hover:text-white'
                  }`}
                >
                  <span className="font-mono text-[11px] opacity-75">{idx + 1}.</span>
                  <span className="max-w-[160px] truncate">{shortLabel}</span>
                </button>
              );
            })}
          </div>,
          topicJumpStripSlotEl
        )}
      {isStudyRoute &&
        isClass11 &&
        !isFocusedNote &&
        class11OutlineSlotEl &&
        createPortal(
          <Class11OutlineSidebar
            variant="desktop"
            chapterNum={Number(portalChapter)}
            chapterTitle={
              SYLLABUS.XI.find((c) => Number(c.num) === Number(portalChapter))?.title ||
              'NCERT Physics'
            }
            sections={class11OutlineSections}
            activeSectionId={activeClass11SectionId}
            activeCategory={portalCategory}
            onSelectSection={(secId) => {
              setActiveClass11SectionId(secId);
              window.__selectClass11OutlineSection__?.(secId);
            }}
            labMeta={CLASS11_CHAPTER_LABS[Number(portalChapter)] || null}
            onLaunchLab={() => setIsClass11LabModalOpen(true)}
          />,
          class11OutlineSlotEl,
        )}
      {isStudyRoute &&
        isClass11 &&
        !isFocusedNote &&
        topicJumpStripSlotEl &&
        createPortal(
          <Class11OutlineSidebar
            variant="mobile"
            chapterNum={Number(portalChapter)}
            chapterTitle={
              SYLLABUS.XI.find((c) => Number(c.num) === Number(portalChapter))?.title ||
              'NCERT Physics'
            }
            sections={class11OutlineSections}
            activeSectionId={activeClass11SectionId}
            activeCategory={portalCategory}
            onSelectSection={(secId) => {
              setActiveClass11SectionId(secId);
              window.__selectClass11OutlineSection__?.(secId);
            }}
            labMeta={CLASS11_CHAPTER_LABS[Number(portalChapter)] || null}
            onLaunchLab={() => setIsClass11LabModalOpen(true)}
          />,
          topicJumpStripSlotEl,
        )}
      {isStudyRoute &&
        portalCategory === 'mcq' &&
        studentMcqSlotEl &&
        createPortal(
          isLoadingMcqs ? (
            <div className="max-w-[780px] mx-auto rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-10 text-center text-sm text-slate-500 dark:text-slate-400">
              Loading interactive MCQ quiz&hellip;
            </div>
          ) : activeChapterMcqs.length > 0 ? (
            <InteractiveMcqDeck
              key={`${normalizeHubClass(portalClass)}-${Number(portalChapter)}`}
              classLevel={normalizeHubClass(portalClass).replace('Class ', '')}
              chapterNum={Number(portalChapter)}
              chapterTitle={
                SYLLABUS[normalizeHubClass(portalClass)].find(
                  (c) => Number(c.num) === Number(portalChapter)
                )?.title || `Chapter ${portalChapter}`
              }
              mcqs={activeChapterMcqs}
              renderMath={(txt) => renderMathInText(txt)}
            />
          ) : null,
          studentMcqSlotEl
        )}
      {isStudyRoute &&
        isClass11 &&
        isClass11LabModalOpen &&
        CLASS11_CHAPTER_LABS[Number(portalChapter)] && (
          <div
            id="class11-interactive-lab-modal"
            className="fixed inset-0 z-50 bg-slate-950/75 backdrop-blur-sm flex items-center justify-center p-3 sm:p-6"
            role="dialog"
            aria-modal="true"
            aria-label={CLASS11_CHAPTER_LABS[Number(portalChapter)].title}
            onClick={(e) => {
              if (e.target === e.currentTarget) setIsClass11LabModalOpen(false);
            }}
          >
            <div className="w-full max-w-6xl max-h-[90vh] flex flex-col rounded-2xl border border-slate-700/80 bg-[#0b1120] text-slate-100 shadow-2xl overflow-hidden">
              <header className="shrink-0 px-4 sm:px-6 py-3.5 border-b border-slate-800 bg-slate-950/90 flex items-center justify-between gap-3">
                <div className="min-w-0">
                  <span className="inline-flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider text-sky-400">
                    <span className="w-1.5 h-1.5 rounded-full bg-sky-400 animate-pulse" aria-hidden="true" />
                    {CLASS11_CHAPTER_LABS[Number(portalChapter)].badge} &bull; Ch {portalChapter}
                  </span>
                  <h2 className="text-sm sm:text-base font-bold text-white truncate">
                    {CLASS11_CHAPTER_LABS[Number(portalChapter)].title}
                  </h2>
                </div>
                <button
                  type="button"
                  id="close-class11-lab-modal-btn"
                  onClick={() => setIsClass11LabModalOpen(false)}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-slate-700 bg-slate-900 hover:bg-slate-800 text-xs font-semibold text-slate-200 cursor-pointer shrink-0"
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                  </svg>
                  Close
                </button>
              </header>
              <div className="flex-1 overflow-y-auto p-3 sm:p-5 bg-[#0b1120]">
                <Suspense fallback={<LazyLabLoadingFallback label="Loading Class XI Interactive Lab…" />}>
                  {CLASS11_CHAPTER_LABS[Number(portalChapter)].renderSim()}
                </Suspense>
              </div>
            </div>
          </div>
        )}
      {isSearchOpen && (
        <Suspense
          fallback={
            <div
              className="fixed inset-0 z-50 bg-slate-950/60 dark:bg-slate-950/80 backdrop-blur-xs flex items-start justify-center pt-16 px-4"
              role="status"
              aria-label="Loading search"
            >
              <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-2xl px-6 py-4 flex items-center gap-3">
                <div className="w-5 h-5 rounded-full border-2 border-indigo-500/30 border-t-indigo-600 dark:border-cyan-400/30 dark:border-t-cyan-400 animate-spin" />
                <span className="text-sm font-semibold text-slate-800 dark:text-slate-100">
                  Loading FluxLab Search…
                </span>
              </div>
            </div>
          }
        >
          <LazySearchModal
            isOpen={isSearchOpen}
            onClose={() => setIsSearchOpen(false)}
            currentClass={portalClass}
            currentChapter={portalChapter}
            onSelectEntry={(entry) => {
              const targetClass = normalizeHubClass(entry.classLevel);
              navigateToStudy(targetClass, entry.chapterNum, entry.category, entry.id);
            }}
            onSelectGraphsAtlas={(plateId) => {
              setIsSearchOpen(false);
              navigate(
                plateId
                  ? `/graphs-atlas?plate=${encodeURIComponent(plateId)}`
                  : '/graphs-atlas'
              );
            }}
            onSelectScience10Pyq={(chSlug, tab) => {
              setIsSearchOpen(false);
              if (!chSlug) {
                navigate('/pyq-bank/class-10-science');
              } else {
                navigate(
                  tab === 'quiz'
                    ? `/pyq-bank/class-10-science/${chSlug}?tab=quiz`
                    : `/pyq-bank/class-10-science/${chSlug}`,
                );
              }
            }}
            onSelectRayOpticsPractice={(questionNumber) => {
              setIsSearchOpen(false);
              navigate(
                questionNumber
                  ? `/practice/class-12/ray-optics?q=${questionNumber}`
                  : '/practice/class-12/ray-optics'
              );
            }}
          />
        </Suspense>
      )}
      {formulaSheetRequest !== null && (
        <Suspense
          fallback={
            <div
              className="fixed inset-0 z-50 bg-slate-950/65 backdrop-blur-sm flex items-center justify-center p-4"
              role="status"
              aria-label="Loading formula sheet"
            >
              <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-2xl px-6 py-4 flex items-center gap-3">
                <div className="w-5 h-5 rounded-full border-2 border-indigo-500/30 border-t-indigo-600 dark:border-cyan-400/30 dark:border-t-cyan-400 animate-spin" />
                <span className="text-sm font-semibold text-slate-800 dark:text-slate-100">
                  Loading Formula &amp; Graph Sheet…
                </span>
              </div>
            </div>
          }
        >
          <LazyFormulaSheetModal
            request={formulaSheetRequest}
            onClose={handleCloseFormulaSheet}
          />
        </Suspense>
      )}
      {isStudyRoute && isClass11 && isClass11DerivDrawerOpen && (
        <Suspense
          fallback={
            <div
              className="fixed inset-0 z-50 bg-slate-950/50 dark:bg-slate-950/75 backdrop-blur-xs flex justify-end"
              role="status"
              aria-label="Loading Derivations Index"
            >
              <div className="w-full max-w-md h-full bg-white dark:bg-[#090D16] border-l border-slate-200 dark:border-slate-800 p-6 flex items-center justify-center gap-3">
                <div className="w-4 h-4 rounded-full border-2 border-indigo-500/30 border-t-indigo-600 dark:border-sky-400/30 dark:border-t-sky-400 animate-spin" />
                <span className="text-xs font-semibold text-slate-700 dark:text-slate-200">
                  Loading Derivations Index…
                </span>
              </div>
            </div>
          }
        >
          <LazyClass11DerivationsDrawer
            isOpen={isClass11DerivDrawerOpen}
            onClose={() => setIsClass11DerivDrawerOpen(false)}
            currentChapter={portalChapter}
            onSelectDerivation={handleSelectClass11Derivation}
          />
        </Suspense>
      )}
      <div
        className="hidden"
        data-db-key={DB_STORAGE_KEY}
        data-top25-count={TOP_25_BOARD_DERIVATIONS.length}
        dangerouslySetInnerHTML={{ __html: renderedSampleTitle }}
      ></div>
    </>
  );
}

export default function App() {
  return (
    <StudentTrackProvider>
      <AppInner />
    </StudentTrackProvider>
  );
}
