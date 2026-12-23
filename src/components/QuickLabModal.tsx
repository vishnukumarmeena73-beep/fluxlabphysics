import React, { Suspense, lazy, useEffect, useId, useState } from 'react';

const LazyMagnetism3DViewer = lazy(() =>
  import('./simulations/Class10Magnetism3DViewer').then((m) => ({
    default: m.Class10Magnetism3DViewer,
  })),
);
const LazyLensRayBenchSim = lazy(() =>
  import('./simulations/Class10LightSim').then((m) => ({
    default: m.LensRayBenchSim,
  })),
);
const LazyMirrorRayBenchSim = lazy(() =>
  import('./simulations/Class10LightSim').then((m) => ({
    default: m.MirrorRayBenchSim,
  })),
);
const LazyOhmsLawGraphSim = lazy(() =>
  import('./simulations/Class10ElectricitySim').then((m) => ({
    default: m.OhmsLawGraphSim,
  })),
);

const LazyClass9SoundSim = lazy(() =>
  import('./simulations/Class9SoundSim').then((m) => ({
    default: m.Class9SoundSim,
  })),
);
const LazyClass9MotionSim = lazy(() =>
  import('./simulations/Class9MotionSim').then((m) => ({
    default: m.Class9MotionSim,
  })),
);
const LazyClass9WorkEnergySim = lazy(() =>
  import('./simulations/Class9WorkEnergySim').then((m) => ({
    default: m.Class9WorkEnergySim,
  })),
);
const LazyClass9ForceSim = lazy(() =>
  import('./simulations/Class9ForceSim').then((m) => ({
    default: m.Class9ForceSim,
  })),
);

const LazyClass11ProjectileSim = lazy(() =>
  import('./simulations/Class11ProjectileSim').then((m) => ({
    default: m.Class11ProjectileSim,
  })),
);
const LazyClass11LawsMotionSim = lazy(() =>
  import('./simulations/Class11LawsMotionSim').then((m) => ({
    default: m.Class11LawsMotionSim,
  })),
);
const LazyClass11KinematicsSim = lazy(() =>
  import('./simulations/Class11KinematicsSim').then((m) => ({
    default: m.Class11KinematicsSim,
  })),
);
const LazyClass11DimensionsSim = lazy(() =>
  import('./simulations/Class11DimensionsSim').then((m) => ({
    default: m.Class11DimensionsSim,
  })),
);
const LazyClass11GravitationSim = lazy(() =>
  import('./simulations/Class11GravitationSim').then((m) => ({
    default: m.Class11GravitationSim,
  })),
);
const LazyClass11FluidsSim = lazy(() =>
  import('./simulations/Class11FluidsSim').then((m) => ({
    default: m.Class11FluidsSim,
  })),
);
const LazyClass11ThermalSim = lazy(() =>
  import('./simulations/Class11ThermalSim').then((m) => ({
    default: m.Class11ThermalSim,
  })),
);
const LazyClass11ThermodynamicsSim = lazy(() =>
  import('./simulations/Class11ThermodynamicsSim').then((m) => ({
    default: m.Class11ThermodynamicsSim,
  })),
);
const LazyClass11KineticTheorySim = lazy(() =>
  import('./simulations/Class11KineticTheorySim').then((m) => ({
    default: m.Class11KineticTheorySim,
  })),
);
const LazyClass11WavesSim = lazy(() =>
  import('./simulations/Class11WavesSim').then((m) => ({
    default: m.Class11WavesSim,
  })),
);
const LazyClass12LensMakerSim = lazy(() =>
  import('./simulations/Class12LensMakerSim').then((m) => ({
    default: m.Class12LensMakerSim,
  })),
);
const LazyClass12YDSESim = lazy(() =>
  import('./simulations/Class12YDSESim').then((m) => ({
    default: m.Class12YDSESim,
  })),
);
const LazyClass12PhotoelectricSim = lazy(() =>
  import('./simulations/Class12PhotoelectricSim').then((m) => ({
    default: m.Class12PhotoelectricSim,
  })),
);

const SimStudioFallback: React.FC<{ label: string }> = ({ label }) => (
  <div className="min-h-[340px] rounded-2xl border border-slate-800 bg-slate-950/90 flex flex-col items-center justify-center gap-3 p-8 text-center">
    <div className="w-8 h-8 rounded-full border-2 border-cyan-400/30 border-t-cyan-400 animate-spin" />
    <p className="text-sm font-semibold text-slate-200">{label}</p>
    <p className="text-xs text-slate-400">Initializing interactive simulation engine…</p>
  </div>
);

export type QuickLabId =
  | 'magnetism'
  | 'optics'
  | 'ohms'
  | 'class9-sound'
  | 'class9-motion'
  | 'class9-work-energy'
  | 'class9-force'
  | 'class11-projectile'
  | 'class11-laws'
  | 'class11-kinematics'
  | 'class11-dimensions'
  | 'class11-gravitation'
  | 'class11-fluids'
  | 'class11-thermal'
  | 'class11-thermodynamics'
  | 'class11-ktg'
  | 'class11-waves'
  | 'class12-lensmaker'
  | 'class12-ydse'
  | 'class12-photoelectric'
  | 'class12-magnetism';

interface QuickLabMeta {
  id: QuickLabId;
  classLevel: 'IX' | 'X' | 'XI' | 'XII';
  badge: string;
  classBadge: string;
  title: string;
  subtitle: string;
  chapterNum: number;
  category: string;
  entryId: string;
  accentTone: string;
}

const LAB_META: Record<QuickLabId, QuickLabMeta> = {
  'class12-magnetism': {
    id: 'class12-magnetism',
    classLevel: 'XII',
    badge: 'INTERACTIVE 3D DIPOLE',
    classBadge: 'CLASS XII • CHAPTER 4',
    title: '3D Magnetic Dipole & Field Lines Studio',
    subtitle:
      'Orbit 3D circular current loops and solenoidal dipolar fields that sculpt Earth’s magnetosphere and auroral ovals.',
    chapterNum: 4,
    category: 'derivations',
    entryId: 'xii-4-der-1',
    accentTone: 'bg-emerald-500/15 text-emerald-300 border-emerald-500/40',
  },
  'class12-lensmaker': {
    id: 'class12-lensmaker',
    classLevel: 'XII',
    badge: 'LIVE RAY OPTICS',
    classBadge: 'CLASS XII • CHAPTER 9',
    title: "Lens Maker's Formula & Immersion Lab",
    subtitle:
      'Compare Equiconvex, Equiconcave & Air Bubbles across Air, Water (4× f) & CS₂ with index-match invisibility.',
    chapterNum: 9,
    category: 'derivations',
    entryId: 'xii-9-der-4',
    accentTone: 'bg-cyan-500/15 text-cyan-300 border-cyan-500/40',
  },
  'class12-ydse': {
    id: 'class12-ydse',
    classLevel: 'XII',
    badge: 'LIVE WAVE OPTICS',
    classBadge: 'CLASS XII • CHAPTER 10',
    title: "Young's Double-Slit Interference (YDSE)",
    subtitle:
      'Watch coherent VIBGYOR spherical wavelets interfere with Δx = d sin θ & animated β = λD/d fringe width.',
    chapterNum: 10,
    category: 'derivations',
    entryId: 'xii-10-der-5',
    accentTone: 'bg-emerald-500/15 text-emerald-300 border-emerald-500/40',
  },
  'class12-photoelectric': {
    id: 'class12-photoelectric',
    classLevel: 'XII',
    badge: 'LIVE QUANTUM',
    classBadge: 'CLASS XII • CHAPTER 11',
    title: 'Photoelectric Effect & Stopping Potential',
    subtitle:
      'Test Caesium, Sodium & Zinc cathodes with live quartz photo-tube electrons, Kₘₐₓ vs ν (slope = h) & intensity-invariant −V₀.',
    chapterNum: 11,
    category: 'derivations',
    entryId: 'xii-11-der-1',
    accentTone: 'bg-amber-500/15 text-amber-300 border-amber-500/40',
  },
  'class11-projectile': {
    id: 'class11-projectile',
    classLevel: 'XI',
    badge: 'LIVE 2D PHYSICS',
    classBadge: 'CLASS XI • CHAPTER 3',
    title: 'Projectile Motion & Vector Studio',
    subtitle: '60 FPS trajectory canvas with live vx/vy/v/g vectors, 90°−θ equal-range comparison & ghost trails.',
    chapterNum: 3,
    category: 'derivations',
    entryId: 'xi-3-not-4',
    accentTone: 'bg-cyan-500/15 text-cyan-300 border-cyan-500/40',
  },
  'class11-laws': {
    id: 'class11-laws',
    classLevel: 'XI',
    badge: 'LIVE DYNAMICS',
    classBadge: 'CLASS XI • CHAPTER 4',
    title: 'Banked Road, Friction & FBD Lab',
    subtitle: 'Tilt ramps past angle of repose, inspect live FBD force vectors & test banked curve skid limits.',
    chapterNum: 4,
    category: 'derivations',
    entryId: 'xi-4-not-5',
    accentTone: 'bg-rose-500/15 text-rose-300 border-rose-500/40',
  },
  'class11-kinematics': {
    id: 'class11-kinematics',
    classLevel: 'XI',
    badge: 'LIVE CALCULUS',
    classBadge: 'CLASS XI • CHAPTER 2',
    title: 'Calculus Secant-to-Tangent Lab',
    subtitle: 'Shrink Δt → 0 to watch secants lock onto tangents, plus synced x–v–a plots & stopping distance.',
    chapterNum: 2,
    category: 'derivations',
    entryId: 'xi-2-not-4',
    accentTone: 'bg-indigo-500/15 text-indigo-300 border-indigo-500/40',
  },
  'class11-dimensions': {
    id: 'class11-dimensions',
    classLevel: 'XI',
    badge: 'LIVE TOOLKIT',
    classBadge: 'CLASS XI • CHAPTER 1',
    title: 'Dimensional Analysis & Sig-Fig Studio',
    subtitle: 'Balance [M L T] powers to derive formulas, verify homogeneity & classify significant figures.',
    chapterNum: 1,
    category: 'derivations',
    entryId: 'xi-1-not-4',
    accentTone: 'bg-emerald-500/15 text-emerald-300 border-emerald-500/40',
  },
  'class11-gravitation': {
    id: 'class11-gravitation',
    classLevel: 'XI',
    badge: 'LIVE ORBITAL LAB',
    classBadge: 'CLASS XI • CHAPTER 7',
    title: 'Kepler Orbits, Escape Speed & Gravity Studio',
    subtitle: 'Launch circular & elliptical orbits with equal-area wedges and inspect g(r) from core to space.',
    chapterNum: 7,
    category: 'derivations',
    entryId: 'xi-7-not-6',
    accentTone: 'bg-indigo-500/15 text-indigo-300 border-indigo-500/40',
  },
  'class11-fluids': {
    id: 'class11-fluids',
    classLevel: 'XI',
    badge: 'LIVE FLUIDS LAB',
    classBadge: 'CLASS XI • CHAPTER 9',
    title: 'Bernoulli Flow, Torricelli & Capillary Studio',
    subtitle: 'Test Bernoulli pressure drops, Torricelli efflux jets, Stokes drag & capillary meniscus rise.',
    chapterNum: 9,
    category: 'derivations',
    entryId: 'xi-9-not-3',
    accentTone: 'bg-cyan-500/15 text-cyan-300 border-cyan-500/40',
  },
  'class11-thermal': {
    id: 'class11-thermal',
    classLevel: 'XI',
    badge: 'LIVE THERMAL LAB',
    classBadge: 'CLASS XI • CHAPTER 10',
    title: 'Phase-Change Heating Curve & Blackbody Radiation Studio',
    subtitle: 'Heat ice (−20°C) through melting & boiling plateaus to steam (130°C) and explore live Wien–Stefan blackbody spectra.',
    chapterNum: 10,
    category: 'derivations',
    entryId: 'xi-10-not-8',
    accentTone: 'bg-amber-500/15 text-amber-300 border-amber-500/40',
  },
  'class11-thermodynamics': {
    id: 'class11-thermodynamics',
    classLevel: 'XI',
    badge: 'LIVE P–V STUDIO',
    classBadge: 'CLASS XI • CHAPTER 11',
    title: 'P–V Indicator Diagram & First Law Studio',
    subtitle: 'Explore Isobaric, Isochoric, Isothermal & Adiabatic paths with shaded work ΔW & cyclic loop area.',
    chapterNum: 11,
    category: 'derivations',
    entryId: 'xi-11-not-3',
    accentTone: 'bg-rose-500/15 text-rose-300 border-rose-500/40',
  },
  'class11-ktg': {
    id: 'class11-ktg',
    classLevel: 'XI',
    badge: 'LIVE GAS LAB',
    classBadge: 'CLASS XI • CHAPTER 12',
    title: '2D Kinetic Gas Chamber & Speed Distribution Studio',
    subtitle: 'Simulate molecular wall collisions, He vs. Ar equipartition speeds & mean free path zig-zags.',
    chapterNum: 12,
    category: 'derivations',
    entryId: 'xi-12-not-4',
    accentTone: 'bg-emerald-500/15 text-emerald-300 border-emerald-500/40',
  },
  'class11-waves': {
    id: 'class11-waves',
    classLevel: 'XI',
    badge: 'LIVE WAVES LAB',
    classBadge: 'CLASS XI • CHAPTER 14',
    title: 'Standing Waves, Organ Pipes & Beats Studio',
    subtitle: 'Explore stretched string & pipe harmonics, wave superposition, live Web Audio beats & reflections.',
    chapterNum: 14,
    category: 'derivations',
    entryId: 'xi-14-not-3',
    accentTone: 'bg-violet-500/15 text-violet-300 border-violet-500/40',
  },
  'class9-sound': {
    id: 'class9-sound',
    classLevel: 'IX',
    badge: 'LIVE AUDIO & WAVE',
    classBadge: 'CLASS IX • CHAPTER 4',
    title: 'Sound Wave, Live Tone & SONAR Studio',
    subtitle: 'Visualize longitudinal compressions, play optional Web Audio tones, and rangefind SONAR depths.',
    chapterNum: 4,
    category: 'derivations',
    entryId: 'ix-4-not-3',
    accentTone: 'bg-emerald-500/15 text-emerald-300 border-emerald-500/40',
  },
  'class9-motion': {
    id: 'class9-motion',
    classLevel: 'IX',
    badge: 'LIVE KINEMATICS',
    classBadge: 'CLASS IX • CHAPTER 1',
    title: 'Kinematics x–t & v–t Motion Lab',
    subtitle: 'Tune initial velocity u and acceleration a with live tangent slope, shaded v–t area & track vectors.',
    chapterNum: 1,
    category: 'derivations',
    entryId: 'ix-1-not-4',
    accentTone: 'bg-indigo-500/15 text-indigo-300 border-indigo-500/40',
  },
  'class9-work-energy': {
    id: 'class9-work-energy',
    classLevel: 'IX',
    badge: 'LIVE MECHANICS',
    classBadge: 'CLASS IX • CHAPTER 3',
    title: 'Energy Conservation & Simple Machines',
    subtitle: 'Inspect live PE/KE bars along ramps & drops alongside inclined-plane MA and lever torque.',
    chapterNum: 3,
    category: 'derivations',
    entryId: 'ix-3-not-4',
    accentTone: 'bg-amber-500/15 text-amber-300 border-amber-500/40',
  },
  'class9-force': {
    id: 'class9-force',
    classLevel: 'IX',
    badge: 'LIVE DYNAMICS',
    classBadge: 'CLASS IX • CHAPTER 2',
    title: "Force, Friction & Newton's Laws Lab",
    subtitle: 'Test balanced forces, frictionless 1st Law glide, F = ma vectors, and 3rd Law dual-cart push-off.',
    chapterNum: 2,
    category: 'derivations',
    entryId: 'ix-2-not-3',
    accentTone: 'bg-rose-500/15 text-rose-300 border-rose-500/40',
  },
  magnetism: {
    id: 'magnetism',
    classLevel: 'X',
    badge: 'INTERACTIVE 3D STUDIO',
    classBadge: 'Class X • Chapter 4',
    title: '3D Magnetic Field Studio',
    subtitle: 'Orbit 3D solenoids, straight conductors, and circular loops with live B–I response curves.',
    chapterNum: 4,
    category: 'derivations',
    entryId: 'x-4-not-3',
    accentTone: 'bg-cyan-500/15 text-cyan-300 border-cyan-500/40',
  },
  optics: {
    id: 'optics',
    classLevel: 'X',
    badge: 'LIVE OPTICS BENCH',
    classBadge: 'Class X • Chapter 1',
    title: 'Spherical Mirror & Lens Ray Bench',
    subtitle: 'Drag object distances across F and 2F to inspect real vs. virtual image rays and magnification.',
    chapterNum: 1,
    category: 'derivations',
    entryId: 'x-1-not-4',
    accentTone: 'bg-indigo-500/15 text-indigo-300 border-indigo-500/40',
  },
  ohms: {
    id: 'ohms',
    classLevel: 'X',
    badge: 'LIVE OHM GRAPH LAB',
    classBadge: 'Class X • Chapter 3',
    title: "Ohm's Law V–I / I–V Grapher",
    subtitle: 'Tune potential difference and resistance to compare Ohmic slopes and the I–V axis-swap trap.',
    chapterNum: 3,
    category: 'derivations',
    entryId: 'x-3-not-2',
    accentTone: 'bg-emerald-500/15 text-emerald-300 border-emerald-500/40',
  },
};

interface QuickLabModalProps {
  activeLabId: QuickLabId | null;
  onClose: () => void;
  onOpenChapter: (
    classLevel: 'IX' | 'X' | 'XI' | 'XII',
    chapterNum: number,
    category: string,
    entryId: string,
  ) => void;
}

export const QuickLabModal: React.FC<QuickLabModalProps> = ({
  activeLabId,
  onClose,
  onOpenChapter,
}) => {
  const uid = useId().replace(/:/g, '');
  const [opticsTab, setOpticsTab] = useState<'lens' | 'mirror'>('lens');

  useEffect(() => {
    if (activeLabId === 'optics') {
      setOpticsTab('lens');
    }
  }, [activeLabId]);

  useEffect(() => {
    if (!activeLabId) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeLabId, onClose]);

  if (!activeLabId) return null;

  const meta = LAB_META[activeLabId];

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-2.5 sm:p-5 bg-slate-950/80 backdrop-blur-sm animate-fade-in"
      role="dialog"
      aria-modal="true"
      aria-labelledby={`${uid}-quick-lab-title`}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="relative w-[95vw] max-w-6xl max-h-[90vh] flex flex-col rounded-3xl border border-slate-700/80 bg-[#0b1120] text-slate-100 shadow-2xl overflow-hidden">
        {/* Sticky Modal Header */}
        <header className="shrink-0 px-4 sm:px-7 py-4 border-b border-slate-800/90 bg-slate-950/80 backdrop-blur flex flex-col md:flex-row md:items-center md:justify-between gap-3">
          <div className="min-w-0 space-y-1">
            <div className="flex flex-wrap items-center gap-2">
              <span
                className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[10px] font-bold tracking-wider uppercase border ${meta.accentTone}`}
              >
                <span className="h-1.5 w-1.5 rounded-full bg-current animate-pulse" aria-hidden="true" />
                {meta.badge}
              </span>
              <span className="text-xs font-semibold text-slate-400">
                {meta.classBadge}
              </span>
            </div>
            <h2
              id={`${uid}-quick-lab-title`}
              className="text-lg sm:text-xl font-bold tracking-tight text-white truncate"
            >
              {meta.title}
            </h2>
            <p className="text-xs text-slate-400 line-clamp-1">{meta.subtitle}</p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={() => {
                onClose();
                onOpenChapter(
                  meta.classLevel,
                  meta.chapterNum,
                  meta.category,
                  activeLabId === 'optics' && opticsTab === 'mirror'
                    ? 'x-1-not-2'
                    : meta.entryId,
                );
              }}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs sm:text-sm font-bold text-slate-950 bg-cyan-400 hover:bg-cyan-300 shadow-sm transition-colors cursor-pointer"
            >
              Open Full Chapter Notes
              <span aria-hidden="true">→</span>
            </button>

            <button
              type="button"
              onClick={onClose}
              aria-label="Close lab modal"
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs sm:text-sm font-semibold border border-slate-700 bg-slate-900 hover:bg-slate-800 text-slate-200 transition-colors cursor-pointer"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              </svg>
              Close
            </button>
          </div>
        </header>

        {/* Scrollable Interactive Simulation Canvas */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-6 bg-[#0b1120]">
          {activeLabId === 'class9-sound' && (
            <div className="rounded-2xl border border-slate-800 bg-slate-950/90 p-2 sm:p-3">
              <Suspense fallback={<SimStudioFallback label="Loading Sound Wave, Tone & SONAR Studio…" />}>
                <LazyClass9SoundSim key="quick-lab-class9-sound" />
              </Suspense>
            </div>
          )}

          {activeLabId === 'class9-motion' && (
            <div className="rounded-2xl border border-slate-800 bg-slate-950/90 p-2 sm:p-3">
              <Suspense fallback={<SimStudioFallback label="Loading Kinematics Motion Lab…" />}>
                <LazyClass9MotionSim key="quick-lab-class9-motion" />
              </Suspense>
            </div>
          )}

          {activeLabId === 'class9-work-energy' && (
            <div className="rounded-2xl border border-slate-800 bg-slate-950/90 p-2 sm:p-3">
              <Suspense fallback={<SimStudioFallback label="Loading Energy & Simple Machines Studio…" />}>
                <LazyClass9WorkEnergySim key="quick-lab-class9-work-energy" />
              </Suspense>
            </div>
          )}

          {activeLabId === 'class9-force' && (
            <div className="rounded-2xl border border-slate-800 bg-slate-950/90 p-2 sm:p-3">
              <Suspense fallback={<SimStudioFallback label="Loading Force, Friction & Newton's Laws Lab…" />}>
                <LazyClass9ForceSim key="quick-lab-class9-force" />
              </Suspense>
            </div>
          )}

          {activeLabId === 'class12-lensmaker' && (
            <div className="rounded-2xl border border-slate-800 bg-slate-950/90 p-2 sm:p-3">
              <Suspense fallback={<SimStudioFallback label="Loading Lens Maker's Formula & Immersion Lab…" />}>
                <LazyClass12LensMakerSim key="quick-lab-class12-lensmaker" />
              </Suspense>
            </div>
          )}

          {activeLabId === 'class12-ydse' && (
            <div className="rounded-2xl border border-slate-800 bg-slate-950/90 p-2 sm:p-3">
              <Suspense fallback={<SimStudioFallback label="Loading Young's Double-Slit Interference Studio…" />}>
                <LazyClass12YDSESim key="quick-lab-class12-ydse" />
              </Suspense>
            </div>
          )}

          {activeLabId === 'class12-photoelectric' && (
            <div className="rounded-2xl border border-slate-800 bg-slate-950/90 p-2 sm:p-3">
              <Suspense fallback={<SimStudioFallback label="Loading Photoelectric Effect & Stopping Potential Studio…" />}>
                <LazyClass12PhotoelectricSim key="quick-lab-class12-photoelectric" />
              </Suspense>
            </div>
          )}

          {activeLabId === 'class11-projectile' && (
            <div className="rounded-2xl border border-slate-800 bg-slate-950/90 p-2 sm:p-3">
              <Suspense fallback={<SimStudioFallback label="Loading Projectile Motion & Vector Studio…" />}>
                <LazyClass11ProjectileSim key="quick-lab-class11-projectile" />
              </Suspense>
            </div>
          )}

          {activeLabId === 'class11-laws' && (
            <div className="rounded-2xl border border-slate-800 bg-slate-950/90 p-2 sm:p-3">
              <Suspense fallback={<SimStudioFallback label="Loading Banked Road, Friction & FBD Lab…" />}>
                <LazyClass11LawsMotionSim key="quick-lab-class11-laws" />
              </Suspense>
            </div>
          )}

          {activeLabId === 'class11-kinematics' && (
            <div className="rounded-2xl border border-slate-800 bg-slate-950/90 p-2 sm:p-3">
              <Suspense fallback={<SimStudioFallback label="Loading Calculus Secant-to-Tangent Lab…" />}>
                <LazyClass11KinematicsSim key="quick-lab-class11-kinematics" />
              </Suspense>
            </div>
          )}

          {activeLabId === 'class11-dimensions' && (
            <div className="rounded-2xl border border-slate-800 bg-slate-950/90 p-2 sm:p-3">
              <Suspense fallback={<SimStudioFallback label="Loading Dimensional Analysis & Sig-Fig Studio…" />}>
                <LazyClass11DimensionsSim key="quick-lab-class11-dimensions" />
              </Suspense>
            </div>
          )}

          {activeLabId === 'class11-gravitation' && (
            <div className="rounded-2xl border border-slate-800 bg-slate-950/90 p-2 sm:p-3">
              <Suspense fallback={<SimStudioFallback label="Loading Kepler Orbits & Gravity Studio…" />}>
                <LazyClass11GravitationSim key="quick-lab-class11-gravitation" />
              </Suspense>
            </div>
          )}

          {activeLabId === 'class11-fluids' && (
            <div className="rounded-2xl border border-slate-800 bg-slate-950/90 p-2 sm:p-3">
              <Suspense fallback={<SimStudioFallback label="Loading Bernoulli, Torricelli & Capillary Studio…" />}>
                <LazyClass11FluidsSim key="quick-lab-class11-fluids" />
              </Suspense>
            </div>
          )}

          {activeLabId === 'class11-thermal' && (
            <div className="rounded-2xl border border-slate-800 bg-slate-950/90 p-2 sm:p-3">
              <Suspense fallback={<SimStudioFallback label="Loading Phase-Change & Conduction Studio…" />}>
                <LazyClass11ThermalSim key="quick-lab-class11-thermal" />
              </Suspense>
            </div>
          )}

          {activeLabId === 'class11-thermodynamics' && (
            <div className="rounded-2xl border border-slate-800 bg-slate-950/90 p-2 sm:p-3">
              <Suspense fallback={<SimStudioFallback label="Loading P–V Indicator & First Law Studio…" />}>
                <LazyClass11ThermodynamicsSim key="quick-lab-class11-thermodynamics" />
              </Suspense>
            </div>
          )}

          {activeLabId === 'class11-ktg' && (
            <div className="rounded-2xl border border-slate-800 bg-slate-950/90 p-2 sm:p-3">
              <Suspense fallback={<SimStudioFallback label="Loading Kinetic Gas & Speed Distribution Studio…" />}>
                <LazyClass11KineticTheorySim key="quick-lab-class11-ktg" />
              </Suspense>
            </div>
          )}

          {activeLabId === 'class11-waves' && (
            <div className="rounded-2xl border border-slate-800 bg-slate-950/90 p-2 sm:p-3">
              <Suspense fallback={<SimStudioFallback label="Loading Standing Waves & Organ Pipes Studio…" />}>
                <LazyClass11WavesSim key="quick-lab-class11-waves" />
              </Suspense>
            </div>
          )}

          {activeLabId === 'class12-magnetism' && (
            <div className="[&>div]:my-0">
              <Suspense fallback={<SimStudioFallback label="Loading 3D Magnetic Dipole Studio…" />}>
                <LazyMagnetism3DViewer
                  key="quick-lab-class12-magnetism"
                  defaultTab="loop"
                  defaultOpen={true}
                  title="3D Circular Coil Dipole & Field Lines Explorer"
                  subtitle="Drag to orbit 360° • Inspect dipolar field loops, reverse current, or sweep B–I curves"
                />
              </Suspense>
            </div>
          )}

          {activeLabId === 'magnetism' && (
            <div className="[&>div]:my-0">
              <Suspense fallback={<SimStudioFallback label="Loading 3D Magnetic Field Studio…" />}>
                <LazyMagnetism3DViewer
                  key="quick-lab-magnetism-3d"
                  defaultTab="solenoid"
                  defaultOpen={true}
                  title="3D Solenoid, Wire & Circular Coil Explorer"
                  subtitle="Drag to orbit 360° • Reverse polarity or auto-sweep current (I)"
                />
              </Suspense>
            </div>
          )}

          {activeLabId === 'optics' && (
            <div className="space-y-4">
              <div className="inline-flex rounded-xl border border-slate-800 bg-slate-950 p-1 text-xs font-semibold">
                <button
                  type="button"
                  onClick={() => setOpticsTab('lens')}
                  className={`px-3.5 py-2 rounded-lg transition-all cursor-pointer ${
                    opticsTab === 'lens'
                      ? 'bg-indigo-600 text-white shadow-sm'
                      : 'text-slate-400 hover:text-slate-200'
                  }`}
                >
                  Spherical Lens Ray Bench
                </button>
                <button
                  type="button"
                  onClick={() => setOpticsTab('mirror')}
                  className={`px-3.5 py-2 rounded-lg transition-all cursor-pointer ${
                    opticsTab === 'mirror'
                      ? 'bg-emerald-600 text-white shadow-sm'
                      : 'text-slate-400 hover:text-slate-200'
                  }`}
                >
                  Spherical Mirror Ray Bench
                </button>
              </div>

              <div className="rounded-2xl border border-slate-800 bg-slate-950/90 p-4 sm:p-5">
                <Suspense fallback={<SimStudioFallback label="Loading Optical Ray Bench…" />}>
                  {opticsTab === 'lens' ? <LazyLensRayBenchSim /> : <LazyMirrorRayBenchSim />}
                </Suspense>
              </div>
            </div>
          )}

          {activeLabId === 'ohms' && (
            <div className="rounded-2xl border border-slate-800 bg-slate-950/90 p-4 sm:p-5">
              <Suspense fallback={<SimStudioFallback label="Loading Ohm's Law Circuit Grapher…" />}>
                <LazyOhmsLawGraphSim />
              </Suspense>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
