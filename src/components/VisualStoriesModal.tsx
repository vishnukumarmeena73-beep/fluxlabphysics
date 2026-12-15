import React, { useEffect, useId, useState } from 'react';
import {
  OerstedStep1WireCanvas,
  OerstedStep2SolenoidCanvas,
  OerstedStep3ElectromagnetCanvas,
  TelescopeStep1ObjectiveCanvas,
  TelescopeStep2AdjustmentCanvas,
  TelescopeStep3BuilderCanvas,
} from './VisualStoryInteractivePlates';

export type StoryId = 'oersted' | 'sky' | 'telescope';

interface StoryInteractiveContext {
  telescopeMode: 'normal' | 'near';
  setTelescopeMode: (m: 'normal' | 'near') => void;
  builderF0: number;
  setBuilderF0: (v: number) => void;
  builderFe: number;
  setBuilderFe: (v: number) => void;
}

interface StorySlide {
  badge: React.ReactNode;
  headline: React.ReactNode;
  summary: React.ReactNode;
  keyTakeaway: React.ReactNode;
  isInteractive?: boolean;
  renderFormula: (ctx?: StoryInteractiveContext) => React.ReactNode;
  renderSvg: (uid: string, ctx?: StoryInteractiveContext) => React.ReactNode;
}

export interface PhysicsStory {
  id: StoryId;
  title: string;
  subtitle: string;
  classLabel: string;
  classLevel: 'XII' | 'X';
  chapterNum: number;
  chapterTitle: string;
  accentColor: 'cyan' | 'amber' | 'violet';
  slides: [StorySlide, StorySlide, StorySlide];
}

export const PHYSICS_STORIES: PhysicsStory[] = [
  {
    id: 'oersted',
    title: 'From Oersted to Electromagnets',
    subtitle: 'How moving charges weave magnetic fields inside wires, loops, and coils.',
    classLabel: 'Class X • Chapter 4',
    classLevel: 'X',
    chapterNum: 4,
    chapterTitle: 'Magnetic Effects of Electric Current',
    accentColor: 'cyan',
    slides: [
      {
        badge: 'Step 1 of 3 • Discovery (1820)',
        headline: 'A Straight Current Deflects a Compass Needle',
        summary:
          'Hans Christian Oersted noticed that switching on current in a straight copper wire forces a nearby compass needle to swing perpendicular to the wire — proving electricity creates magnetism.',
        keyTakeaway:
          'Wrap your right thumb along current I; your curled fingers trace concentric magnetic field circles (B).',
        renderFormula: () => (
          <span className="inline-flex items-center gap-2 font-sans text-sm">
            <span className="italic font-serif">B</span>
            <span>∝</span>
            <span className="inline-flex flex-col items-center leading-none align-middle text-[13px]">
              <span className="border-b border-current px-1.5 pb-0.5 italic font-serif">I</span>
              <span className="pt-0.5 italic font-serif">r</span>
            </span>
          </span>
        ),
        isInteractive: true,
        renderSvg: (uid) => <OerstedStep1WireCanvas uid={uid} />,
      },
      {
        badge: 'Step 2 of 3 • Coil Superposition',
        headline: 'Coiling Wire Turns Concentrates Flux Inside a Solenoid',
        summary:
          'When a current-carrying wire is wound into tightly packed circular turns, the magnetic fields from every individual turn add constructively along the central axis — creating a uniform internal field.',
        keyTakeaway:
          'Outside the long solenoid the fields nearly cancel, while inside field lines stay parallel and dense.',
        renderFormula: () => (
          <span className="inline-flex items-center gap-1.5 font-sans text-sm">
            <span className="italic font-serif">B</span>
            <span>=</span>
            <span>
              μ<sub className="text-[10px]">0</sub>
            </span>
            <span className="italic font-serif">n I</span>
          </span>
        ),
        isInteractive: true,
        renderSvg: (uid) => <OerstedStep2SolenoidCanvas uid={uid} />,
      },
      {
        badge: 'Step 3 of 3 • Practical Electromagnet',
        headline: 'Inserting Soft Iron Amplifies Magnetism on Demand',
        summary:
          'Sliding a high-permeability soft-iron core inside the energized solenoid aligns millions of magnetic domains, turning a modest coil into a switchable heavy-lifting electromagnet used in cranes and relays.',
        keyTakeaway:
          'Soft iron magnetizes rapidly when current flows and loses magnetism the instant the switch opens.',
        renderFormula: () => (
          <span className="inline-flex items-center gap-1.5 font-sans text-sm">
            <span className="italic font-serif">B</span>
            <span>=</span>
            <span>
              μ<sub className="text-[10px]">r</sub> μ<sub className="text-[10px]">0</sub>
            </span>
            <span className="italic font-serif">n I</span>
            <span className="text-emerald-400 text-xs font-sans font-semibold ml-1">(μ<sub className="text-[9px]">r</sub> ≫ 1)</span>
          </span>
        ),
        isInteractive: true,
        renderSvg: (uid) => <OerstedStep3ElectromagnetCanvas uid={uid} />,
      },
    ],
  },
  {
    id: 'sky',
    title: 'Why the Sky Burns Blue',
    subtitle: 'Rayleigh scattering, fine atmospheric molecules, and the Tyndall Effect.',
    classLabel: 'Class X • Chapter 2',
    classLevel: 'X',
    chapterNum: 2,
    chapterTitle: 'The Human Eye and the Colourful World',
    accentColor: 'amber',
    slides: [
      {
        badge: 'Step 1 of 3 • Sunlight Meets Air',
        headline: 'White Sunlight Encounters Microscopic Gas Molecules',
        summary:
          'Sunlight carries every visible colour from short-wavelength violet/blue (~450 nm) to long-wavelength red (~650 nm). In Earth’s upper air, nitrogen and oxygen molecules are far smaller than light waves.',
        keyTakeaway:
          'When particle size d is much smaller than wavelength λ, short blue waves scatter strongly in all directions.',
        renderFormula: () => (
          <span className="inline-flex items-center gap-1.5 font-mono text-sm">
            <span className="italic font-serif">d</span>
            <span>≪</span>
            <span>λ</span>
            <span className="text-slate-400 mx-1">→</span>
            <span className="text-sky-300 font-sans font-semibold text-xs">Blue scatters most</span>
          </span>
        ),
        renderSvg: (uid) => (
          <svg viewBox="0 0 640 300" className="w-full h-full select-none" role="img" aria-label="Sunlight entering atmospheric gas molecules">
            <defs>
              <radialGradient id={`${uid}-sun`} cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="#fef08a" />
                <stop offset="65%" stopColor="#f59e0b" />
                <stop offset="100%" stopColor="#f59e0b" stopOpacity="0" />
              </radialGradient>
            </defs>

            <rect x="0" y="0" width="640" height="300" rx="16" fill="#0B1120" />

            {/* Sun glow */}
            <circle cx="88" cy="150" r="68" fill={`url(#${uid}-sun)`} opacity="0.4" />
            <circle cx="88" cy="150" r="34" fill="#fde047" />

            {/* Incoming white sunlight beam */}
            <line x1="126" y1="150" x2="295" y2="150" stroke="#f8fafc" strokeWidth="6" strokeLinecap="round" opacity="0.9" />

            {/* Gas Molecule Cluster */}
            <circle cx="320" cy="150" r="14" fill="#1e293b" stroke="#38bdf8" strokeWidth="2.5" />
            <circle cx="352" cy="118" r="8" fill="#1e293b" stroke="#7dd3fc" strokeWidth="1.5" />
            <circle cx="348" cy="184" r="9" fill="#1e293b" stroke="#7dd3fc" strokeWidth="1.5" />

            {/* Scattered short-wavelength blue rays */}
            {[
              'M 320 132 L 280 56',
              'M 330 136 L 378 52',
              'M 328 164 L 380 246',
              'M 314 166 L 268 242',
            ].map((d, i) => (
              <path key={i} d={d} stroke="#38bdf8" strokeWidth="2.6" strokeDasharray="6 6" className="flux-anim-flow" />
            ))}

            {/* Long-wavelength red passes forward almost straight */}
            <line x1="336" y1="150" x2="548" y2="150" stroke="#f87171" strokeWidth="4" strokeLinecap="round" />

            {/* Labels */}
            <g transform="translate(136, 108)">
              <rect x="0" y="0" width="128" height="24" rx="12" fill="#1e293b" stroke="#fde047" strokeWidth="1" />
              <text x="64" y="16" textAnchor="middle" fill="#fef08a" fontSize="11.5" fontWeight="700">White Sunlight</text>
            </g>
            <g transform="translate(396, 46)">
              <rect x="0" y="0" width="194" height="26" rx="13" fill="#0f172a" stroke="#38bdf8" strokeWidth="1" />
              <text x="97" y="17" textAnchor="middle" fill="#7dd3fc" fontSize="11.5" fontWeight="700">Blue Scattered (~450 nm)</text>
            </g>
            <g transform="translate(396, 174)">
              <rect x="0" y="0" width="194" height="26" rx="13" fill="#1e293b" stroke="#f87171" strokeWidth="1" />
              <text x="97" y="17" textAnchor="middle" fill="#fca5a5" fontSize="11.5" fontWeight="700">Red Transmitted (~650 nm)</text>
            </g>
          </svg>
        ),
      },
      {
        badge: 'Step 2 of 3 • Inverse Fourth-Power Law',
        headline: 'Blue Light Scatters ~4.4× Stronger Than Red Light',
        summary:
          'Because scattered intensity grows as 1 / λ⁴, shortening wavelength by ~1.45× (from red 650 nm down to blue 450 nm) boosts atmospheric scattering by more than four times!',
        keyTakeaway:
          'Large dust particles or water droplets scatter all wavelengths almost equally — making clouds look white (Tyndall Effect).',
        renderFormula: () => (
          <span className="inline-flex items-center gap-1.5 font-mono text-sm">
            <span className="italic font-serif">I</span>
            <sub className="text-[10px]">scattered</sub>
            <span>∝</span>
            <span className="inline-flex flex-col items-center leading-none align-middle text-[13px]">
              <span className="border-b border-current px-1.5 pb-0.5">1</span>
              <span className="pt-0.5">
                λ<sup className="text-[9px]">4</sup>
              </span>
            </span>
          </span>
        ),
        renderSvg: () => (
          <svg viewBox="0 0 640 300" className="w-full h-full select-none" role="img" aria-label="Wavelength vs scattered intensity bar and wave chart">
            <rect x="0" y="0" width="640" height="300" rx="16" fill="#0B1120" />

            {/* Grid & Axes */}
            <line x1="90" y1="242" x2="565" y2="242" stroke="#475569" strokeWidth="2" />
            <line x1="90" y1="42" x2="90" y2="242" stroke="#475569" strokeWidth="2" />

            <text x="328" y="276" textAnchor="middle" fill="#94a3b8" fontSize="12" fontWeight="600">Visible Spectrum Band (Short λ → Long λ)</text>
            <text x="48" y="144" textAnchor="middle" fill="#94a3b8" fontSize="12" fontWeight="600" transform="rotate(-90 48 144)">Scattering I</text>

            {/* Spectrum intensity bars following 1/lambda^4 trend */}
            {[
              { x: 132, h: 174, color: '#818cf8', label: 'Violet (410 nm)', pct: '100%' },
              { x: 222, h: 136, color: '#38bdf8', label: 'Blue (450 nm)', pct: '78%' },
              { x: 312, h: 72, color: '#34d399', label: 'Green (530 nm)', pct: '40%' },
              { x: 402, h: 42, color: '#fbbf24', label: 'Yellow (580 nm)', pct: '24%' },
              { x: 492, h: 24, color: '#f87171', label: 'Red (650 nm)', pct: '14%' },
            ].map((bar) => (
              <g key={bar.label}>
                <rect x={bar.x} y={242 - bar.h} width="48" height={bar.h} rx="8" fill={bar.color} opacity="0.88" />
                <text x={bar.x + 24} y={232 - bar.h} textAnchor="middle" fill="#f8fafc" fontSize="11" fontWeight="700">{bar.pct}</text>
                <text x={bar.x + 24} y="258" textAnchor="middle" fill="#cbd5e1" fontSize="10.5" fontWeight="600">{bar.label.split(' ')[0]}</text>
              </g>
            ))}

            {/* Annotation pill */}
            <g transform="translate(300, 30)">
              <rect x="0" y="0" width="268" height="28" rx="14" fill="#0f172a" stroke="#38bdf8" strokeWidth="1" />
              <text x="134" y="18" textAnchor="middle" fill="#7dd3fc" fontSize="11.5" fontWeight="700">No Atmosphere → Space Looks Black</text>
            </g>
          </svg>
        ),
      },
      {
        badge: 'Step 3 of 3 • Everyday Applications',
        headline: 'Why the Sky Looks Blue & Danger Signals Use Red',
        summary:
          'An observer looking upward intercepts densely scattered blue photons arriving from every patch of air. Meanwhile, danger beacons and brake lights choose red because it cuts cleanly through fog and smoke.',
        keyTakeaway:
          'Longer red wavelengths suffer the least scattering, remaining bright and legible over long distances.',
        renderFormula: () => (
          <span className="inline-flex items-center gap-1.5 font-mono text-sm">
            <span>λ</span>
            <sub className="text-[10px]">red</sub>
            <span>≈ 1.8 × λ</span>
            <sub className="text-[10px]">blue</sub>
          </span>
        ),
        renderSvg: (uid) => (
          <svg viewBox="0 0 640 300" className="w-full h-full select-none" role="img" aria-label="Blue daytime sky dome and red fog beacon">
            <defs>
              <linearGradient id={`${uid}-sky`} x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#0284c7" stopOpacity="0.45" />
                <stop offset="100%" stopColor="#0B1120" stopOpacity="0.95" />
              </linearGradient>
            </defs>

            <rect x="0" y="0" width="640" height="300" rx="16" fill="#0B1120" />
            <rect x="0" y="0" width="320" height="300" rx="16" fill={`url(#${uid}-sky)`} />
            <line x1="320" y1="20" x2="320" y2="280" stroke="#334155" strokeWidth="1.5" strokeDasharray="4 4" />

            {/* Left Half: Observer under blue sky */}
            <circle cx="96" cy="84" r="10" fill="#7dd3fc" />
            <circle cx="212" cy="70" r="10" fill="#7dd3fc" />
            <circle cx="155" cy="54" r="10" fill="#7dd3fc" />
            <line x1="96" y1="94" x2="154" y2="205" stroke="#38bdf8" strokeWidth="2.2" strokeDasharray="4 4" />
            <line x1="212" y1="80" x2="162" y2="205" stroke="#38bdf8" strokeWidth="2.2" strokeDasharray="4 4" />
            <line x1="155" y1="64" x2="158" y2="205" stroke="#38bdf8" strokeWidth="2.2" strokeDasharray="4 4" />
            {/* Stylized Eye / Observer */}
            <ellipse cx="158" cy="222" rx="26" ry="13" fill="#0f172a" stroke="#e2e8f0" strokeWidth="2" />
            <circle cx="158" cy="222" r="6" fill="#38bdf8" />
            <g transform="translate(56, 252)">
              <rect x="0" y="0" width="208" height="26" rx="13" fill="#0f172a" stroke="#38bdf8" strokeWidth="1" />
              <text x="104" y="17" textAnchor="middle" fill="#bae6fd" fontSize="11.5" fontWeight="700">Overhead Blue Sky View</text>
            </g>

            {/* Right Half: Red beacon cutting through fog */}
            <circle cx="386" cy="144" r="22" fill="#ef4444" opacity="0.28" />
            <circle cx="386" cy="144" r="12" fill="#ef4444" />
            {[428, 456, 488, 514].map((x, idx) => (
              <circle key={x} cx={x} cy={idx % 2 === 0 ? 132 : 158} r="10" fill="#64748b" opacity="0.35" />
            ))}
            <line x1="398" y1="144" x2="578" y2="144" stroke="#f87171" strokeWidth="4.5" strokeLinecap="round" />
            <g transform="translate(376, 252)">
              <rect x="0" y="0" width="212" height="26" rx="13" fill="#1e293b" stroke="#f87171" strokeWidth="1" />
              <text x="106" y="17" textAnchor="middle" fill="#fca5a5" fontSize="11.5" fontWeight="700">Red Beacon Penetrates Fog</text>
            </g>
          </svg>
        ),
      },
    ],
  },
  {
    id: 'telescope',
    title: 'Anatomy of a Refracting Telescope',
    subtitle: 'Tracing starlight from wide objective aperture to relaxed-eye magnification.',
    classLabel: 'Class XII • Chapter 9',
    classLevel: 'XII',
    chapterNum: 9,
    chapterTitle: 'Ray Optics and Optical Instruments',
    accentColor: 'violet',
    slides: [
      {
        badge: <>Step 1 of 3 • Objective Lens (Large <i>f</i><sub>o</sub>)</>,
        headline: 'Wide Objective Gathers Parallel Starlight to Its Focal Plane',
        summary: (
          <>
            Rays from an astronomical star arrive essentially parallel. A large-diameter convex objective lens captures maximum light energy and focuses it into a bright, real, inverted intermediate image A′B′ at F<sub>o</sub>.
          </>
        ),
        keyTakeaway: (
          <>
            Objective focal length <i>f</i><sub>o</sub> is made large and aperture wide so distant dim objects look brighter.
          </>
        ),
        renderFormula: () => (
          <span className="inline-flex items-center gap-1.5 font-sans text-sm">
            <span className="italic font-serif">u</span>
            <span>→ ∞</span>
            <span className="text-slate-400 mx-1">⇒</span>
            <span className="italic font-serif">v</span>
            <span>=</span>
            <span>
              <span className="italic font-serif">f</span>
              <sub className="text-[10px]">o</sub>
            </span>
          </span>
        ),
        isInteractive: true,
        renderSvg: (uid) => <TelescopeStep1ObjectiveCanvas uid={uid} />,
      },
      {
        badge: 'Step 2 of 3 • Normal Adjustment',
        headline: (
          <>
            Aligning F<sub>o</sub> and F<sub>e</sub> Sends Relaxed Parallel Rays to the Eye
          </>
        ),
        summary: (
          <>
            When the intermediate image lands right on the eyepiece’s focal plane (F<sub>o</sub> ≡ F<sub>e</sub>), the short-focal-length eyepiece turns the diverging cone back into parallel emergent rays — letting astronomers observe with zero eye strain.
          </>
        ),
        keyTakeaway: (
          <>
            In normal adjustment (final image at ∞), telescope tube length is exact: <i>L</i> = <i>f</i><sub>o</sub> + <i>f</i><sub>e</sub>; focusing at Near Point <i>D</i> increases |<i>M</i>|.
          </>
        ),
        renderFormula: (ctx) => {
          const isNear = ctx?.telescopeMode === 'near';
          return isNear ? (
            <span className="inline-flex items-center gap-2.5 font-sans text-xs sm:text-sm">
              <span>
                |<span className="italic font-serif">M</span>| = (<span className="italic font-serif">f</span>
                <sub className="text-[9px]">o</sub>/<span className="italic font-serif">f</span>
                <sub className="text-[9px]">e</sub>)(1 + <span className="italic font-serif">f</span>
                <sub className="text-[9px]">e</sub>/<span className="italic font-serif">D</span>)
              </span>
              <span className="text-slate-500">•</span>
              <span>
                <span className="italic font-serif">L</span> = <span className="italic font-serif">f</span>
                <sub className="text-[9px]">o</sub> + <span className="italic font-serif">u</span>
                <sub className="text-[9px]">e</sub>
              </span>
            </span>
          ) : (
            <span className="inline-flex items-center gap-3 font-sans text-sm">
              <span>
                |<span className="italic font-serif">M</span>| ={' '}
                <span className="inline-flex flex-col items-center leading-none align-middle text-[13px]">
                  <span className="border-b border-current px-1 pb-0.5">
                    <span className="italic font-serif">f</span>
                    <sub className="text-[9px]">o</sub>
                  </span>
                  <span className="pt-0.5">
                    <span className="italic font-serif">f</span>
                    <sub className="text-[9px]">e</sub>
                  </span>
                </span>
              </span>
              <span className="text-slate-500">•</span>
              <span>
                <span className="italic font-serif">L</span> ={' '}
                <span className="italic font-serif">f</span>
                <sub className="text-[10px]">o</sub> + <span className="italic font-serif">f</span>
                <sub className="text-[10px]">e</sub>
              </span>
            </span>
          );
        },
        isInteractive: true,
        renderSvg: (uid, ctx) => (
          <TelescopeStep2AdjustmentCanvas
            uid={uid}
            mode={ctx?.telescopeMode ?? 'normal'}
            onModeChange={(m) => ctx?.setTelescopeMode(m)}
          />
        ),
      },
      {
        badge: 'Step 3 of 3 • Design Rule',
        headline: (
          <>
            Maximize Focal Ratio (<i>f</i><sub>o</sub> / <i>f</i><sub>e</sub>) and Objective Aperture
          </>
        ),
        summary:
          'Unlike a microscope (where both lenses have tiny focal lengths), a high-power telescope pairs a very long-focus, wide objective with a tiny, high-power eyepiece so angular separation β dwarfs α.',
        keyTakeaway:
          'Wide aperture A collects photon area ∝ D² — making faint galaxies crisp and bright without dimming.',
        renderFormula: (ctx) => {
          const f0 = ctx?.builderF0 ?? 100;
          const fe = ctx?.builderFe ?? 2;
          const mag = Math.round((f0 / fe) * 10) / 10;
          return (
            <span className="inline-flex items-center gap-2 font-sans text-xs sm:text-sm">
              <span>
                <span className="italic font-serif">M</span> = {mag}×
              </span>
              <span className="text-slate-500">•</span>
              <span>
                <span className="italic font-serif">L</span> = {f0 + fe} cm
              </span>
            </span>
          );
        },
        isInteractive: true,
        renderSvg: (_uid, ctx) => (
          <TelescopeStep3BuilderCanvas
            f0={ctx?.builderF0 ?? 100}
            fe={ctx?.builderFe ?? 2}
            onChangeF0={(v) => ctx?.setBuilderF0(v)}
            onChangeFe={(v) => ctx?.setBuilderFe(v)}
          />
        ),
      },
    ],
  },
];

interface VisualStoriesModalProps {
  isOpen: boolean;
  initialStoryId: StoryId | null;
  onClose: () => void;
  onOpenChapter: (classLevel: 'XII' | 'X', chapterNum: number) => void;
}

export const VisualStoriesModal: React.FC<VisualStoriesModalProps> = ({
  isOpen,
  initialStoryId,
  onClose,
  onOpenChapter,
}) => {
  const uid = useId().replace(/:/g, '');
  const [activeStoryId, setActiveStoryId] = useState<StoryId>('oersted');
  const [slideIndex, setSlideIndex] = useState(0);
  const [telescopeMode, setTelescopeMode] = useState<'normal' | 'near'>('normal');
  const [builderF0, setBuilderF0] = useState(100);
  const [builderFe, setBuilderFe] = useState(2);

  useEffect(() => {
    if (isOpen) {
      setActiveStoryId(initialStoryId ?? 'oersted');
      setSlideIndex(0);
      setTelescopeMode('normal');
      setBuilderF0(100);
      setBuilderFe(2);
    }
  }, [isOpen, initialStoryId]);

  const interactiveCtx: StoryInteractiveContext = {
    telescopeMode,
    setTelescopeMode,
    builderF0,
    setBuilderF0,
    builderFe,
    setBuilderFe,
  };

  const story =
    PHYSICS_STORIES.find((s) => s.id === activeStoryId) ?? PHYSICS_STORIES[0];
  const slide = story.slides[slideIndex] ?? story.slides[0];
  const isLastSlide = slideIndex === story.slides.length - 1;

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        setSlideIndex((prev) => Math.min(story.slides.length - 1, prev + 1));
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        setSlideIndex((prev) => Math.max(0, prev - 1));
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose, story.slides.length]);

  if (!isOpen) return null;

  const badgeTone =
    story.accentColor === 'cyan'
      ? 'bg-cyan-50 dark:bg-cyan-950/60 text-cyan-700 dark:text-cyan-300 border-cyan-200 dark:border-cyan-800/70'
      : story.accentColor === 'amber'
        ? 'bg-amber-50 dark:bg-amber-950/60 text-amber-700 dark:text-amber-300 border-amber-200 dark:border-amber-800/70'
        : 'bg-violet-50 dark:bg-violet-950/60 text-violet-700 dark:text-violet-300 border-violet-200 dark:border-violet-800/70';

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-slate-950/75 backdrop-blur-sm animate-fade-in"
      role="dialog"
      aria-modal="true"
      aria-labelledby={`${uid}-story-title`}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="relative w-full max-w-3xl max-h-[92vh] overflow-y-auto rounded-3xl border border-slate-200 dark:border-slate-700/80 bg-white dark:bg-slate-900 shadow-2xl">
        {/* Top Segmented Progress Bar + Header */}
        <div className="sticky top-0 z-10 bg-white/95 dark:bg-slate-900/95 backdrop-blur border-b border-slate-100 dark:border-slate-800 px-5 sm:px-7 pt-4 pb-3.5">
          {/* Segmented story progress track */}
          <div className="grid grid-cols-3 gap-2 mb-3.5" aria-label="Story progress">
            {story.slides.map((_, idx) => {
              const filled = idx <= slideIndex;
              return (
                <button
                  key={idx}
                  type="button"
                  onClick={() => setSlideIndex(idx)}
                  aria-label={`Jump to slide ${idx + 1}`}
                  className="group py-1 focus:outline-none"
                >
                  <span
                    className={`block h-1.5 w-full rounded-full transition-colors ${
                      filled
                        ? 'bg-indigo-600 dark:bg-cyan-400'
                        : 'bg-slate-200 dark:bg-slate-700 group-hover:bg-slate-300 dark:group-hover:bg-slate-600'
                    }`}
                  />
                </button>
              );
            })}
          </div>

          <div className="flex items-start justify-between gap-4">
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2 mb-1">
                <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-[11px] font-bold tracking-wide uppercase border ${badgeTone}`}>
                  {story.classLabel}
                </span>
                <span className="text-xs font-medium text-slate-500 dark:text-slate-400">
                  {slide.badge}
                </span>
              </div>
              <h2
                id={`${uid}-story-title`}
                className="text-lg sm:text-xl font-bold tracking-tight text-slate-900 dark:text-white"
              >
                {story.title}
              </h2>
            </div>

            <button
              type="button"
              onClick={onClose}
              aria-label="Close visual story"
              className="shrink-0 p-2 rounded-xl text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
        </div>

        {/* Slide Content */}
        <div key={`${story.id}-${slideIndex}`} className="px-5 sm:px-7 py-5 space-y-5 flux-story-enter">
          {/* Scientific SVG Figure */}
          <div
            className={`overflow-hidden rounded-2xl border border-slate-200 dark:border-slate-700/80 bg-[#0B1120] shadow-inner ${
              slide.isInteractive ? '' : 'aspect-[640/300]'
            }`}
          >
            {slide.renderSvg(`${uid}-${story.id}-${slideIndex}`, interactiveCtx)}
          </div>

          {/* Copy + Key Equation */}
          <div className="space-y-3">
            <h3 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white leading-snug">
              {slide.headline}
            </h3>
            <p className="text-sm sm:text-[15px] leading-relaxed text-slate-600 dark:text-slate-300">
              {slide.summary}
            </p>

            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 rounded-2xl border border-slate-200 dark:border-slate-700/80 bg-slate-50 dark:bg-slate-800/60 px-4 py-3">
              <p className="text-xs sm:text-sm font-medium text-slate-700 dark:text-slate-200">
                <span className="font-bold text-indigo-600 dark:text-cyan-400 mr-1.5">Key Idea:</span>
                {slide.keyTakeaway}
              </p>
              <div className="shrink-0 inline-flex items-center px-3 py-1.5 rounded-xl bg-slate-900 dark:bg-slate-950 text-slate-100 border border-slate-700">
                {slide.renderFormula(interactiveCtx)}
              </div>
            </div>
          </div>

          {/* Footer Navigation Controls */}
          <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-slate-100 dark:border-slate-800">
            <button
              type="button"
              onClick={() => setSlideIndex((prev) => Math.max(0, prev - 1))}
              disabled={slideIndex === 0}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-sm font-semibold border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 disabled:opacity-40 disabled:pointer-events-none transition-colors"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
              </svg>
              Previous
            </button>

            <div className="flex items-center gap-2 ml-auto">
              {isLastSlide ? (
                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    onOpenChapter(story.classLevel, story.chapterNum);
                  }}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-bold text-white bg-indigo-600 hover:bg-indigo-500 dark:bg-cyan-500 dark:text-slate-950 dark:hover:bg-cyan-400 shadow-sm transition-colors"
                >
                  Open Full Chapter in FluxLab
                  <span aria-hidden="true">→</span>
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() =>
                    setSlideIndex((prev) => Math.min(story.slides.length - 1, prev + 1))
                  }
                  className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-xl text-sm font-bold text-white bg-indigo-600 hover:bg-indigo-500 dark:bg-cyan-500 dark:text-slate-950 dark:hover:bg-cyan-400 shadow-sm transition-colors"
                >
                  Next
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                  </svg>
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
