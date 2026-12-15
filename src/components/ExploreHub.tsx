import React, { Suspense, lazy, useCallback, useEffect, useId, useMemo, useRef, useState } from 'react';
import { DipoleHeroCanvas } from './DipoleHeroCanvas';
import { FluxLabLogo } from './FluxLabLogo';
import type { QuickLabId } from './QuickLabModal';
import type { StoryId } from './VisualStoriesModal';
import { trackEvent } from '../utils/analytics';

const LazyQuickLabModal = lazy(() =>
  import('./QuickLabModal').then((m) => ({ default: m.QuickLabModal })),
);
const LazyVisualStoriesModal = lazy(() =>
  import('./VisualStoriesModal').then((m) => ({ default: m.VisualStoriesModal })),
);

const HubModalFallback: React.FC = () => (
  <div
    className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/70 backdrop-blur-xs p-4"
    role="status"
    aria-label="Loading interactive module"
  >
    <div className="rounded-2xl border border-slate-200/20 dark:border-slate-800 bg-white dark:bg-slate-900 px-6 py-4 shadow-xl flex items-center gap-3">
      <div className="w-5 h-5 rounded-full border-2 border-indigo-500/30 border-t-indigo-500 dark:border-cyan-400/30 dark:border-t-cyan-400 animate-spin" />
      <span className="text-sm font-semibold text-slate-800 dark:text-slate-100">
        Loading interactive studio…
      </span>
    </div>
  </div>
);

export type CurriculumClass = 'XII' | 'XI' | 'X' | 'IX';

type StudioGradeFilter = 'all' | 'XII' | 'XI' | 'X' | 'IX';
type StudioDomain =
  | 'all'
  | 'optics'
  | 'mechanics'
  | 'em'
  | 'waves'
  | 'reference';

type SpotlightSlide = {
  id: 'class12-lensmaker' | 'class12-ydse' | 'magnetism';
  selectorLabel: string;
  kicker: string;
  title: string;
  hook: string;
  accentGradient: string;
};

interface ExploreHubProps {
  theme: 'light' | 'dark';
  onNavigateStudy: (
    classLevel: CurriculumClass,
    chapterNum?: number,
    category?: string,
    entryId?: string,
  ) => void;
  onOpenFormulaSheet: () => void;
  onOpenTop25: () => void;
  onOpenGraphsAtlas: () => void;
  onOpenWhatIfStudio: () => void;
  onOpenDiagramsAtlas: () => void;
  onOpenRayOpticsPractice: () => void;
}

const SPOTLIGHT_SLIDES: SpotlightSlide[] = [
  {
    id: 'class12-lensmaker',
    selectorLabel: '01 Optics',
    kicker: 'FEATURED INTERACTIVE STUDIO • CLASS XII',
    title: "Lens Maker's Formula & Immersion",
    hook: 'Submerge glass lenses and air cavities across Air, Water (4× f) & CS₂ with real-time refractive index matching.',
    accentGradient: 'radial-gradient(circle_at_68%_36%,rgba(56,189,248,0.28),transparent_62%)',
  },
  {
    id: 'class12-ydse',
    selectorLabel: '02 Wave Lab',
    kicker: 'FEATURED INTERACTIVE STUDIO • CLASS XII',
    title: "Young's Double-Slit Interference (YDSE)",
    hook: 'Watch coherent VIBGYOR wavelets interfere across adjustable slit separation d, screen distance D & path difference Δx.',
    accentGradient: 'radial-gradient(circle_at_66%_38%,rgba(16,185,129,0.28),transparent_62%)',
  },
  {
    id: 'magnetism',
    selectorLabel: '03 3D Magnetism',
    kicker: 'FEATURED INTERACTIVE STUDIO • CLASS X & XII',
    title: '3D Magnetic Field Studio',
    hook: 'Orbit 3D solenoids, straight conductors, and circular current loops with live B–I curves and polarity reversal.',
    accentGradient: 'radial-gradient(circle_at_64%_38%,rgba(129,140,248,0.3),transparent_62%)',
  },
];

/** Builds colinear SVG triangle points for an arrowhead placed along segment (x1,y1)->(x2,y2). */
function rayArrowPoints(
  x1: number,
  y1: number,
  x2: number,
  y2: number,
  t = 0.5,
  len = 9.5,
  halfWidth = 4.2,
): string {
  const dx = x2 - x1;
  const dy = y2 - y1;
  const mag = Math.hypot(dx, dy) || 1;
  const ux = dx / mag;
  const uy = dy / mag;
  const tipX = x1 + dx * t + ux * (len * 0.5);
  const tipY = y1 + dy * t + uy * (len * 0.5);
  const baseX = tipX - ux * len;
  const baseY = tipY - uy * len;
  const px = -uy * halfWidth;
  const py = ux * halfWidth;
  return `${tipX.toFixed(1)},${tipY.toFixed(1)} ${(baseX + px).toFixed(1)},${(baseY + py).toFixed(1)} ${(baseX - px).toFixed(1)},${(baseY - py).toFixed(1)}`;
}

export const ExploreHub: React.FC<ExploreHubProps> = ({
  theme,
  onNavigateStudy,
  onOpenFormulaSheet,
  onOpenTop25,
  onOpenGraphsAtlas,
  onOpenWhatIfStudio,
  onOpenDiagramsAtlas,
  onOpenRayOpticsPractice,
}) => {
  const uid = useId().replace(/:/g, '');
  const railRef = useRef<HTMLDivElement>(null);
  const [polarityFlipped, setPolarityFlipped] = useState(false);
  const [activeStoryId, setActiveStoryId] = useState<StoryId | null>(null);
  const [activeLabId, setActiveLabId] = useState<QuickLabId | null>(null);
  const [activeSpotlightId, setActiveSpotlightId] = useState<SpotlightSlide['id']>('class12-lensmaker');
  const [opticsMedium, setOpticsMedium] = useState<'air' | 'water'>('air');
  const [studioFilter, setStudioFilter] = useState<StudioGradeFilter>('all');
  const [domainFilter, setDomainFilter] = useState<StudioDomain>('all');
  const [studioViewMode, setStudioViewMode] = useState<'rail' | 'grid'>('rail');
  const [showRailFade, setShowRailFade] = useState(true);
  const [prefersReducedMotion] = useState(() =>
    typeof window !== 'undefined' && window.matchMedia
      ? window.matchMedia('(prefers-reduced-motion: reduce)').matches
      : false,
  );

  const openQuickLab = (labId: QuickLabId) => {
    trackEvent('quick_lab_open', { lab_id: labId, source: 'explore_hub' });
    setActiveLabId(labId);
  };

  const scrollRailBy = (direction: -1 | 1) => {
    if (!railRef.current) return;
    railRef.current.scrollBy({
      left: direction * 700,
      behavior: prefersReducedMotion ? 'auto' : 'smooth',
    });
  };

  const activeSpotlight =
    SPOTLIGHT_SLIDES.find((slide) => slide.id === activeSpotlightId) ?? SPOTLIGHT_SLIDES[0];

  const studioItems = useMemo(
    () => [
      {
        id: 'class12-lensmaker',
        grade: 'XII' as const,
        domains: ['optics'] as StudioDomain[],
        badge: 'LIVE RAY OPTICS',
        badgeClass: 'bg-white/10 border-white/15 text-cyan-200',
        dotClass: 'bg-cyan-400',
        glowStyle: 'radial-gradient(circle_at_50%_50%,rgba(6,182,212,0.22),transparent_68%)',
        chapterLabel: 'Class XII • Ch 9 Ray Optics',
        chapterAccentClass: 'text-cyan-700 dark:text-cyan-400',
        title: "Lens Maker's Formula & Immersion",
        description:
          'Submerge glass lenses & air bubbles across Air, Water (4× f), and CS₂ with live sign flip & asymptote plot.',
        ctaLabel: 'Launch Studio',
        onLaunch: () => openQuickLab('class12-lensmaker'),
        artwork: (
          <svg viewBox="0 0 320 164" className="w-full h-full" aria-hidden="true">
            <defs>
              <pattern id={`${uid}-c12-lens-dots`} width="16" height="16" patternUnits="userSpaceOnUse">
                <circle cx="2" cy="2" r="0.9" fill="#334155" opacity="0.55" />
              </pattern>
              <linearGradient id={`${uid}-c12-lens-glass`} x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#67e8f9" stopOpacity="0.45" />
                <stop offset="50%" stopColor="#0284c7" stopOpacity="0.22" />
                <stop offset="100%" stopColor="#38bdf8" stopOpacity="0.5" />
              </linearGradient>
              <linearGradient id={`${uid}-c12-lens-tank`} x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#0ea5e9" stopOpacity="0.06" />
                <stop offset="100%" stopColor="#0284c7" stopOpacity="0.16" />
              </linearGradient>
            </defs>
            <rect width="320" height="164" fill={`url(#${uid}-c12-lens-dots)`} />
            <rect x="92" y="24" width="208" height="118" rx="10" fill={`url(#${uid}-c12-lens-tank)`} stroke="#1e3a5f" strokeWidth="1.2" />
            <text x="196" y="37" textAnchor="middle" fill="#7dd3fc" fontSize="8" fontWeight="700" opacity="0.85">
              n₂ = 1.50 Glass • n₁ Medium Immersion
            </text>
            <line x1="16" y1="84" x2="298" y2="84" stroke="#475569" strokeWidth="1.2" strokeDasharray="5 4" />
            <path d="M 142 38 Q 159 84 142 130 Q 125 84 142 38 Z" fill={`url(#${uid}-c12-lens-glass)`} stroke="#67e8f9" strokeWidth="2" />
            <line x1="20" y1="54" x2="142" y2="54" stroke="#fbbf24" strokeWidth="2.1" />
            <line x1="20" y1="114" x2="142" y2="114" stroke="#fbbf24" strokeWidth="2.1" />
            <polygon points="78,51 86,54 78,57" fill="#fbbf24" />
            <polygon points="78,111 86,114 78,117" fill="#fbbf24" />
            <line x1="142" y1="54" x2="226" y2="89" stroke="#22d3ee" strokeWidth="2.2" />
            <line x1="142" y1="114" x2="226" y2="79" stroke="#22d3ee" strokeWidth="2.2" />
            {!prefersReducedMotion && (
              <>
                <path d="M 20 54 L 142 54 L 226 89" fill="none" stroke="#a5f3fc" strokeWidth="1.6" strokeDasharray="6 14" className="flux-anim-flow" />
                <path d="M 20 114 L 142 114 L 226 79" fill="none" stroke="#a5f3fc" strokeWidth="1.6" strokeDasharray="6 14" className="flux-anim-flow" />
              </>
            )}
            <line x1="142" y1="54" x2="286" y2="84" stroke="#fbbf24" strokeWidth="1.4" strokeDasharray="4 4" opacity="0.72" />
            <line x1="142" y1="114" x2="286" y2="84" stroke="#fbbf24" strokeWidth="1.4" strokeDasharray="4 4" opacity="0.72" />
            <g className={prefersReducedMotion ? '' : 'flux-anim-pulse'}>
              <circle cx="214" cy="84" r="4.5" fill="#22d3ee" stroke="#ffffff" strokeWidth="1.3" />
            </g>
            <text x="214" y="102" textAnchor="middle" fill="#67e8f9" fontSize="8.5" fontWeight="800">F (Air)</text>
            <circle cx="286" cy="84" r="3.6" fill="#fbbf24" stroke="#0f172a" strokeWidth="1.2" />
            <text x="281" y="102" textAnchor="middle" fill="#fde047" fontSize="8" fontWeight="700">4f (H₂O)</text>
          </svg>
        ),
      },
      {
        id: 'class12-ydse',
        grade: 'XII' as const,
        domains: ['optics', 'waves'] as StudioDomain[],
        badge: 'LIVE WAVE OPTICS',
        badgeClass: 'bg-white/10 border-white/15 text-emerald-200',
        dotClass: 'bg-emerald-400',
        glowStyle: 'radial-gradient(circle_at_50%_50%,rgba(16,185,129,0.22),transparent_68%)',
        chapterLabel: 'Class XII • Ch 10 Wave Optics',
        chapterAccentClass: 'text-emerald-700 dark:text-emerald-400',
        title: "Young's Double-Slit Interference (YDSE)",
        description:
          'Slide VIBGYOR wavelength λ, slit spacing d & distance D to measure fringe width β and path difference Δx.',
        ctaLabel: 'Launch Studio',
        onLaunch: () => openQuickLab('class12-ydse'),
        artwork: (
          <svg viewBox="0 0 320 164" className="w-full h-full" aria-hidden="true">
            <defs>
              <pattern id={`${uid}-c12-ydse-dots`} width="16" height="16" patternUnits="userSpaceOnUse">
                <circle cx="2" cy="2" r="0.9" fill="#334155" opacity="0.55" />
              </pattern>
              <clipPath id={`${uid}-c12-ydse-tank`}>
                <rect x="74" y="18" width="168" height="128" rx="6" />
              </clipPath>
            </defs>
            <rect width="320" height="164" fill={`url(#${uid}-c12-ydse-dots)`} />
            {[28, 44, 60].map((wx) => (
              <line key={`plane-${wx}`} x1={wx} y1="38" x2={wx} y2="126" stroke="#34d399" strokeWidth="1.5" opacity="0.45" />
            ))}
            <g clipPath={`url(#${uid}-c12-ydse-tank)`}>
              {[26, 52, 78, 104, 130, 156].map((r, idx) => (
                <g key={`arc-${r}`} opacity={0.62 - idx * 0.06}>
                  <circle cx="74" cy="58" r={r} fill="none" stroke="#34d399" strokeWidth="1.4" className={prefersReducedMotion ? '' : 'flux-anim-flow-slow'} />
                  <circle cx="74" cy="106" r={r} fill="none" stroke="#22d3ee" strokeWidth="1.4" className={prefersReducedMotion ? '' : 'flux-anim-flow'} />
                </g>
              ))}
              <line x1="74" y1="58" x2="242" y2="56" stroke="#fde047" strokeWidth="1.5" strokeDasharray="4 3" />
              <line x1="74" y1="106" x2="242" y2="56" stroke="#fde047" strokeWidth="1.5" strokeDasharray="4 3" />
            </g>
            <rect x="70" y="18" width="6" height="34" rx="2" fill="#475569" />
            <rect x="70" y="64" width="6" height="36" rx="2" fill="#475569" />
            <rect x="70" y="112" width="6" height="34" rx="2" fill="#475569" />
            <text x="64" y="61" textAnchor="end" fill="#6ee7b7" fontSize="8" fontWeight="700">S₁</text>
            <text x="64" y="109" textAnchor="end" fill="#6ee7b7" fontSize="8" fontWeight="700">S₂</text>
            <rect x="242" y="18" width="14" height="128" rx="3" fill="#0f172a" stroke="#334155" strokeWidth="1" />
            {[28, 56, 82, 108, 136].map((fy) => (
              <rect key={`fr-${fy}`} x="243" y={fy - 7} width="12" height="14" rx="2" fill="#34d399" fillOpacity={fy === 82 ? 0.95 : 0.78} />
            ))}
            <line x1="264" y1="18" x2="264" y2="146" stroke="#475569" strokeWidth="1" />
            <path d="M 264 20 Q 302 28 264 42 Q 304 56 264 69 Q 306 82 264 95 Q 304 108 264 122 Q 302 136 264 144" fill="none" stroke="#6ee7b7" strokeWidth="2" />
            <text x="288" y="154" textAnchor="middle" fill="#6ee7b7" fontSize="8" fontWeight="800">β = λD/d</text>
          </svg>
        ),
      },
      {
        id: 'class12-photoelectric',
        grade: 'XII' as const,
        domains: ['optics'] as StudioDomain[],
        badge: 'LIVE QUANTUM',
        badgeClass: 'bg-white/10 border-white/15 text-amber-200',
        dotClass: 'bg-amber-400',
        glowStyle: 'radial-gradient(circle_at_50%_50%,rgba(245,158,11,0.20),transparent_68%)',
        chapterLabel: 'Class XII • Ch 11 Dual Nature',
        chapterAccentClass: 'text-amber-700 dark:text-amber-400',
        title: 'Photoelectric Effect & Stopping Potential',
        description:
          'Eject live photoelectrons from Cs, Na & Zn with synchronized Kₘₐₓ vs ν (slope = h) and I–V curves.',
        ctaLabel: 'Launch Studio',
        onLaunch: () => openQuickLab('class12-photoelectric'),
        artwork: (
          <svg viewBox="0 0 320 164" className="w-full h-full" aria-hidden="true">
            <defs>
              <pattern id={`${uid}-c12-pe-dots`} width="16" height="16" patternUnits="userSpaceOnUse">
                <circle cx="2" cy="2" r="0.9" fill="#334155" opacity="0.55" />
              </pattern>
            </defs>
            <rect width="320" height="164" fill={`url(#${uid}-c12-pe-dots)`} />
            <rect x="18" y="52" width="168" height="68" rx="34" fill="#0f172a" fillOpacity="0.92" stroke="#64748b" strokeWidth="1.5" />
            <path d="M 42 64 Q 37 86 42 108" fill="none" stroke="#fde047" strokeWidth="4.5" strokeLinecap="round" />
            <rect x="158" y="68" width="5" height="36" rx="2" fill="#38bdf8" />
            <text x="41" y="131" textAnchor="middle" fill="#fde047" fontSize="8" fontWeight="700">C (Cs)</text>
            <text x="160" y="131" textAnchor="middle" fill="#7dd3fc" fontSize="8" fontWeight="700">A (+V)</text>
            <path d="M 102 22 L 95 29 L 98 34 L 89 41 L 91 46 L 80 54 L 82 59 L 69 68 L 71 73 L 52 84" fill="none" stroke="#c084fc" strokeWidth="2" strokeLinecap="round" />
            <polygon points="48,87 56,86 52,79" fill="#c084fc" />
            <text x="112" y="34" fill="#d8b4fe" fontSize="8.5" fontWeight="800">hν</text>
            {prefersReducedMotion ? (
              <>
                <circle cx="84" cy="84" r="4" fill="#22d3ee" />
                <circle cx="124" cy="76" r="4" fill="#22d3ee" />
              </>
            ) : (
              <>
                <circle cx="0" cy="0" r="3.8" fill="#22d3ee" stroke="#ffffff" strokeWidth="0.9">
                  <animateMotion dur="2.1s" repeatCount="indefinite" path="M 48 80 Q 102 74 156 80" />
                </circle>
                <circle cx="0" cy="0" r="3.4" fill="#22d3ee" stroke="#ffffff" strokeWidth="0.9">
                  <animateMotion dur="2.5s" begin="0.8s" repeatCount="indefinite" path="M 48 92 Q 104 98 156 90" />
                </circle>
              </>
            )}
            <rect x="200" y="24" width="104" height="118" rx="9" fill="#0f172a" stroke="#334155" strokeWidth="1.2" />
            <line x1="214" y1="96" x2="294" y2="96" stroke="#64748b" strokeWidth="1.2" />
            <line x1="214" y1="36" x2="214" y2="128" stroke="#64748b" strokeWidth="1.2" />
            <line x1="214" y1="122" x2="242" y2="96" stroke="#f59e0b" strokeWidth="1.4" strokeDasharray="3 3" />
            <line x1="242" y1="96" x2="288" y2="46" stroke="#22d3ee" strokeWidth="2.4" strokeLinecap="round" />
            <circle cx="242" cy="96" r="3.2" fill="#f43f5e" />
            <circle cx="272" cy="63" r="3.8" fill="#22d3ee" stroke="#ffffff" strokeWidth="1.1" />
            <text x="242" y="108" textAnchor="middle" fill="#fda4af" fontSize="8" fontWeight="700">ν₀</text>
            <text x="252" y="135" textAnchor="middle" fill="#cbd5e1" fontSize="8" fontWeight="700">Kₘₐₓ vs ν (slope = h)</text>
          </svg>
        ),
      },
      {
        id: 'magnetism',
        grade: 'X' as const,
        domains: ['em'] as StudioDomain[],
        badge: 'INTERACTIVE 3D',
        badgeClass: 'bg-white/10 border-white/15 text-cyan-200',
        dotClass: 'bg-cyan-400',
        glowStyle: 'radial-gradient(circle_at_50%_50%,rgba(6,182,212,0.22),transparent_68%)',
        chapterLabel: 'Class X • Chapter 4',
        chapterAccentClass: 'text-cyan-700 dark:text-cyan-400',
        title: '3D Magnetic Field Studio',
        description:
          'Rotate 3D straight wires, circular loops, and current solenoids with live polarity reversal.',
        ctaLabel: 'Launch Studio',
        onLaunch: () => openQuickLab('magnetism'),
        artwork: (
          <svg viewBox="0 0 320 164" className="w-full h-full" aria-hidden="true">
            <defs>
              <pattern id={`${uid}-sol-dots`} width="16" height="16" patternUnits="userSpaceOnUse">
                <circle cx="2" cy="2" r="0.9" fill="#334155" opacity="0.55" />
              </pattern>
              <linearGradient id={`${uid}-sol-cu`} x1="0" y1="1" x2="0" y2="0">
                <stop offset="0%" stopColor="#f59e0b" />
                <stop offset="52%" stopColor="#fde047" />
                <stop offset="100%" stopColor="#f59e0b" />
              </linearGradient>
              <radialGradient id={`${uid}-sol-nglow`} cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="#f43f5e" stopOpacity="0.9" />
                <stop offset="100%" stopColor="#f43f5e" stopOpacity="0" />
              </radialGradient>
              <radialGradient id={`${uid}-sol-sglow`} cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="#38bdf8" stopOpacity="0.9" />
                <stop offset="100%" stopColor="#38bdf8" stopOpacity="0" />
              </radialGradient>
            </defs>
            <rect width="320" height="164" fill={`url(#${uid}-sol-dots)`} />
            <rect x="94" y="61" width="132" height="42" rx="12" fill="#0ea5e9" fillOpacity="0.06" />
            <g>
              {[0, 1, 2, 3, 4, 5].map((i) => {
                const step = 21.6;
                const x0 = 95 + i * step;
                const xTop = x0 + 9.5;
                const x1 = x0 + step;
                return (
                  <path
                    key={`sol-back-${i}`}
                    d={`M ${xTop.toFixed(1)} 60 C ${(xTop + 9).toFixed(1)} 67, ${(x1 + 3).toFixed(1)} 91, ${x1.toFixed(1)} 104`}
                    fill="none"
                    stroke="#b45309"
                    strokeWidth="2.4"
                    strokeLinecap="round"
                    opacity="0.55"
                  />
                );
              })}
            </g>
            <g>
              <path d="M 225 72 L 95 72 C 18 72, 24 13, 160 13 C 296 13, 302 72, 225 72 Z" fill="none" stroke="#38bdf8" strokeWidth="1.3" opacity="0.32" />
              <path d="M 225 72 L 95 72 C 18 72, 24 13, 160 13 C 296 13, 302 72, 225 72 Z" fill="none" stroke="#38bdf8" strokeWidth="1.9" strokeDasharray="10 14" className="flux-anim-flow-slow" />
              <path d="M 225 72 L 95 72 C 44 72, 48 32, 160 32 C 272 32, 276 72, 225 72 Z" fill="none" stroke="#38bdf8" strokeWidth="1.4" opacity="0.36" />
              <path d="M 225 72 L 95 72 C 44 72, 48 32, 160 32 C 272 32, 276 72, 225 72 Z" fill="none" stroke="#67e8f9" strokeWidth="2.1" strokeDasharray="10 14" className="flux-anim-flow" />
              <path d="M 225 92 L 95 92 C 44 92, 48 132, 160 132 C 272 132, 276 92, 225 92 Z" fill="none" stroke="#38bdf8" strokeWidth="1.4" opacity="0.36" />
              <path d="M 225 92 L 95 92 C 44 92, 48 132, 160 132 C 272 132, 276 92, 225 92 Z" fill="none" stroke="#67e8f9" strokeWidth="2.1" strokeDasharray="10 14" className="flux-anim-flow" />
              <path d="M 225 92 L 95 92 C 18 92, 24 151, 160 151 C 296 151, 302 92, 225 92 Z" fill="none" stroke="#38bdf8" strokeWidth="1.3" opacity="0.32" />
              <path d="M 225 92 L 95 92 C 18 92, 24 151, 160 151 C 296 151, 302 92, 225 92 Z" fill="none" stroke="#38bdf8" strokeWidth="1.9" strokeDasharray="10 14" className="flux-anim-flow-slow" />
              <path d="M 304 82 L 16 82" fill="none" stroke="#38bdf8" strokeWidth="1.4" opacity="0.38" />
              <path d="M 304 82 L 16 82" fill="none" stroke="#67e8f9" strokeWidth="2.1" strokeDasharray="8 16" className="flux-anim-flow" />
              <polygon points="157,9.5 165,13 157,16.5" fill="#38bdf8" />
              <polygon points="157,28.5 165,32 157,35.5" fill="#67e8f9" />
              <polygon points="157,128.5 165,132 157,135.5" fill="#67e8f9" />
              <polygon points="157,147.5 165,151 157,154.5" fill="#38bdf8" />
              <polygon points="152,69 145,72 152,75" fill="#7dd3fc" />
              <polygon points="152,79 145,82 152,85" fill="#a5f3fc" />
              <polygon points="152,89 145,92 152,95" fill="#7dd3fc" />
              <polygon points="37,79 30,82 37,85" fill="#67e8f9" />
              <polygon points="291,79 284,82 291,85" fill="#67e8f9" />
            </g>
            <g>
              {[0, 1, 2, 3, 4, 5].map((i) => {
                const step = 21.6;
                const x0 = 95 + i * step;
                const xTop = x0 + 9.5;
                const frontPath = `M ${x0.toFixed(1)} 104 C ${(x0 - 1).toFixed(1)} 90, ${(x0 + 4).toFixed(1)} 67, ${xTop.toFixed(1)} 60`;
                const ax = x0 + 2.3;
                const ay = 79.5;
                return (
                  <g key={`sol-front-${i}`}>
                    <path d={frontPath} fill="none" stroke="#070c18" strokeWidth="4.5" strokeLinecap="round" opacity="0.86" />
                    <path d={frontPath} fill="none" stroke={`url(#${uid}-sol-cu)`} strokeWidth="2.6" strokeLinecap="round" />
                    {i % 2 === 1 && (
                      <g transform={`translate(${ax.toFixed(1)},${ay.toFixed(1)}) rotate(12)`}>
                        <polygon points="0,-3.2 -2.6,2.4 2.6,2.4" fill="#fef08a" />
                      </g>
                    )}
                  </g>
                );
              })}
              <text x="167" y="54" textAnchor="middle" fill="#fde047" fontSize="8.5" fontWeight="800" opacity="0.9">I ↑</text>
              <g className="flux-anim-pulse">
                <circle cx="84" cy="82" r="15" fill={`url(#${uid}-sol-nglow)`} />
                <circle cx="84" cy="82" r="8.5" fill="#e11d48" stroke="#fecdd3" strokeWidth="1.2" />
                <text x="84" y="85.2" textAnchor="middle" fill="#ffffff" fontSize="9.5" fontWeight="800">N</text>
              </g>
              <g className="flux-anim-pulse">
                <circle cx="236" cy="82" r="15" fill={`url(#${uid}-sol-sglow)`} />
                <circle cx="236" cy="82" r="8.5" fill="#0284c7" stroke="#bae6fd" strokeWidth="1.2" />
                <text x="236" y="85.2" textAnchor="middle" fill="#ffffff" fontSize="9.5" fontWeight="800">S</text>
              </g>
            </g>
          </svg>
        ),
      },
      {
        id: 'class11-projectile',
        grade: 'XI' as const,
        domains: ['mechanics'] as StudioDomain[],
        badge: 'LIVE 2D PHYSICS',
        badgeClass: 'bg-cyan-500/20 border-cyan-400/40 text-cyan-200',
        dotClass: 'bg-cyan-400',
        glowStyle: 'radial-gradient(circle_at_50%_60%,rgba(6,182,212,0.22),transparent_68%)',
        chapterLabel: 'Class XI • Chapter 3',
        chapterAccentClass: 'text-cyan-700 dark:text-cyan-400',
        title: 'Projectile Motion & Vector Studio',
        description:
          'Explore 60 FPS parabolic flight, live vₓ & vᵧ vectors, and complementary 30° vs. 60° range symmetry.',
        ctaLabel: 'Launch Projectile Studio',
        onLaunch: () => openQuickLab('class11-projectile'),
        artwork: (
          <svg viewBox="0 0 280 140" className="w-full h-full" aria-hidden="true">
            <defs>
              <pattern id={`${uid}-c11-proj-grid`} width="16" height="16" patternUnits="userSpaceOnUse">
                <path d="M 16 0 L 0 0 0 16" fill="none" stroke="#1e293b" strokeWidth="0.8" opacity="0.65" />
              </pattern>
              <marker id={`${uid}-c11-proj-vx`} viewBox="0 0 10 10" refX="7" refY="5" markerWidth="4.5" markerHeight="4.5" orient="auto">
                <path d="M 0 1.5 L 9 5 L 0 8.5 z" fill="#34d399" />
              </marker>
            </defs>
            <rect width="280" height="140" fill={`url(#${uid}-c11-proj-grid)`} />
            <line x1="20" y1="122" x2="262" y2="122" stroke="#64748b" strokeWidth="1.6" />
            <line x1="34" y1="24" x2="34" y2="122" stroke="#475569" strokeWidth="1.2" strokeDasharray="3 3" />
            <circle cx="34" cy="122" r="2.5" fill="#94a3b8" />
            <circle cx="242" cy="122" r="3" fill="#38bdf8" />
            <text x="138" y="135" textAnchor="middle" fill="#94a3b8" fontSize="8.5" fontWeight="700">
              Equal Range R (30° &amp; 60°)
            </text>
            <path d="M 34 122 Q 138 62 242 122" fill="none" stroke="#f59e0b" strokeWidth="1.9" strokeDasharray="5 4" opacity="0.88" />
            <text x="138" y="109" textAnchor="middle" fill="#fbbf24" fontSize="8" fontWeight="700">30°</text>
            <path d="M 34 122 Q 138 -58 242 122" fill="none" stroke="#38bdf8" strokeWidth="2.4" strokeLinecap="round" />
            <text x="53" y="73" textAnchor="end" fill="#7dd3fc" fontSize="8" fontWeight="700">60°</text>
            {prefersReducedMotion ? (
              <g transform="translate(86,54.5)">
                <line x1="0" y1="0" x2="25" y2="0" stroke="#34d399" strokeWidth="2.2" markerEnd={`url(#${uid}-c11-proj-vx)`} />
                <text x="27" y="3" fill="#6ee7b7" fontSize="8.5" fontWeight="800">vₓ</text>
                <line x1="0" y1="0" x2="0" y2="-20" stroke="#fbbf24" strokeWidth="2.2" />
                <polygon points="0,-24 -3,-18 3,-18" fill="#fbbf24" />
                <text x="4" y="-17" fill="#fde68a" fontSize="8.5" fontWeight="800">vᵧ</text>
                <circle cx="0" cy="0" r="8" fill="#38bdf8" opacity="0.28" />
                <circle cx="0" cy="0" r="4.3" fill="#38bdf8" stroke="#ffffff" strokeWidth="1.4" />
              </g>
            ) : (
              <g>
                <animateMotion dur="4s" repeatCount="indefinite" path="M 34 122 Q 138 -58 242 122" />
                <line x1="0" y1="0" x2="25" y2="0" stroke="#34d399" strokeWidth="2.2" markerEnd={`url(#${uid}-c11-proj-vx)`} />
                <text x="27" y="3" fill="#6ee7b7" fontSize="8.5" fontWeight="800">vₓ</text>
                <g>
                  <line x1="0" y1="0" x2="0" y2="-22" stroke="#fbbf24" strokeWidth="2.1" />
                  <polygon points="0,-26 -2.8,-20 2.8,-20" fill="#fbbf24" />
                  <animateTransform attributeName="transform" type="scale" values="1 1;1 0.55;1 0.01;1 0.01;1 0.01" keyTimes="0;0.25;0.5;0.75;1" dur="4s" repeatCount="indefinite" />
                  <animate attributeName="opacity" values="1;0.9;0;0;0" keyTimes="0;0.42;0.5;0.99;1" dur="4s" repeatCount="indefinite" />
                </g>
                <g>
                  <line x1="0" y1="0" x2="0" y2="22" stroke="#fbbf24" strokeWidth="2.1" />
                  <polygon points="0,26 -2.8,20 2.8,20" fill="#fbbf24" />
                  <animateTransform attributeName="transform" type="scale" values="1 0.01;1 0.01;1 0.01;1 0.55;1 1" keyTimes="0;0.25;0.5;0.75;1" dur="4s" repeatCount="indefinite" />
                  <animate attributeName="opacity" values="0;0;0;0.9;1" keyTimes="0;0.49;0.5;0.58;1" dur="4s" repeatCount="indefinite" />
                </g>
                <circle cx="0" cy="0" r="8" fill="#38bdf8" opacity="0.28" />
                <circle cx="0" cy="0" r="4.3" fill="#38bdf8" stroke="#ffffff" strokeWidth="1.4" />
              </g>
            )}
          </svg>
        ),
      },
      {
        id: 'class11-laws',
        grade: 'XI' as const,
        domains: ['mechanics'] as StudioDomain[],
        badge: 'LIVE DYNAMICS',
        badgeClass: 'bg-rose-500/20 border-rose-400/40 text-rose-200',
        dotClass: 'bg-rose-400',
        glowStyle: 'radial-gradient(circle_at_50%_60%,rgba(244,63,94,0.22),transparent_68%)',
        chapterLabel: 'Class XI • Chapter 4',
        chapterAccentClass: 'text-rose-700 dark:text-rose-400',
        title: 'Banked Road, Friction & FBD Lab',
        description:
          'Tilt ramps past angle of repose, resolve Normal & friction vectors, and test banked road skid limits.',
        ctaLabel: 'Launch FBD & Banked Lab',
        onLaunch: () => openQuickLab('class11-laws'),
        artwork: (
          <svg viewBox="0 0 280 140" className="w-full h-full" aria-hidden="true">
            <defs>
              <pattern id={`${uid}-c11-law-grid`} width="16" height="16" patternUnits="userSpaceOnUse">
                <path d="M 16 0 L 0 0 0 16" fill="none" stroke="#1e293b" strokeWidth="0.8" opacity="0.65" />
              </pattern>
              <marker id={`${uid}-c11-law-n`} viewBox="0 0 10 10" refX="7" refY="5" markerWidth="4.5" markerHeight="4.5" orient="auto">
                <path d="M 0 1.5 L 9 5 L 0 8.5 z" fill="#38bdf8" />
              </marker>
              <marker id={`${uid}-c11-law-mg`} viewBox="0 0 10 10" refX="7" refY="5" markerWidth="4.5" markerHeight="4.5" orient="auto">
                <path d="M 0 1.5 L 9 5 L 0 8.5 z" fill="#fbbf24" />
              </marker>
              <marker id={`${uid}-c11-law-f`} viewBox="0 0 10 10" refX="7" refY="5" markerWidth="4.5" markerHeight="4.5" orient="auto">
                <path d="M 0 1.5 L 9 5 L 0 8.5 z" fill="#fb7185" />
              </marker>
            </defs>
            <rect width="280" height="140" fill={`url(#${uid}-c11-law-grid)`} />
            <polygon points="48,118 238,118 238,41" fill="#131f35" stroke="#334155" strokeWidth="1.4" />
            <line x1="48" y1="118" x2="238" y2="41" stroke="#64748b" strokeWidth="2.4" strokeLinecap="round" />
            <path d="M 82 118 A 34 34 0 0 0 79.5 105.3" fill="none" stroke="#94a3b8" strokeWidth="1.3" />
            <text x="90" y="113" fill="#cbd5e1" fontSize="9" fontWeight="700">θ</text>
            <g transform="translate(144,68) rotate(-22)">
              <rect x="-17" y="-8" width="34" height="14" rx="4" fill="#1e293b" stroke="#94a3b8" strokeWidth="1.6" />
              <rect x="-9" y="-12.5" width="18" height="6" rx="2.5" fill="#0f172a" stroke="#64748b" strokeWidth="1.1" />
              <circle cx="-10" cy="7.2" r="3" fill="#0f172a" stroke="#cbd5e1" strokeWidth="1.2" />
              <circle cx="10" cy="7.2" r="3" fill="#0f172a" stroke="#cbd5e1" strokeWidth="1.2" />
            </g>
            <line x1="144" y1="68" x2="144" y2="24" stroke="#7dd3fc" strokeWidth="1.3" strokeDasharray="3 3" opacity="0.85" />
            <line x1="144" y1="24" x2="126.2" y2="24" stroke="#7dd3fc" strokeWidth="1.3" strokeDasharray="3 3" opacity="0.85" />
            <text x="149" y="37" fill="#bae6fd" fontSize="8" fontWeight="700">N cosθ</text>
            <text x="135" y="18" textAnchor="middle" fill="#bae6fd" fontSize="8" fontWeight="700">N sinθ</text>
            <line x1="144" y1="68" x2="126.2" y2="24" stroke="#38bdf8" strokeWidth="2.5" markerEnd={`url(#${uid}-c11-law-n)`} />
            <text x="118" y="47" fill="#38bdf8" fontSize="9.5" fontWeight="800">N</text>
            <line x1="144" y1="68" x2="144" y2="112" stroke="#fbbf24" strokeWidth="2.5" markerEnd={`url(#${uid}-c11-law-mg)`} />
            <text x="150" y="109" fill="#fbbf24" fontSize="9" fontWeight="800">mg</text>
            <g className={!prefersReducedMotion ? 'flux-anim-pulse' : undefined}>
              <line x1="148" y1="77.5" x2="114" y2="91.3" stroke="#fb7185" strokeWidth="2.5" markerEnd={`url(#${uid}-c11-law-f)`} />
            </g>
            <text x="112" y="81" fill="#fda4af" fontSize="9.5" fontWeight="800">f</text>
            <circle cx="144" cy="68" r="2.8" fill="#ffffff" />
          </svg>
        ),
      },
      {
        id: 'optics',
        grade: 'X' as const,
        domains: ['optics'] as StudioDomain[],
        badge: 'LIVE OPTICS',
        badgeClass: 'bg-white/10 border-white/15 text-indigo-200',
        dotClass: 'bg-indigo-400',
        glowStyle: 'radial-gradient(circle_at_50%_50%,rgba(99,102,241,0.22),transparent_70%)',
        chapterLabel: 'Class X • Chapter 1',
        chapterAccentClass: 'text-indigo-700 dark:text-indigo-400',
        title: 'Spherical Mirror & Lens Ray Bench',
        description:
          'Drag object positions across F and 2F to observe real vs. virtual rays and magnification live.',
        ctaLabel: 'Launch Studio',
        onLaunch: () => openQuickLab('optics'),
        artwork: (
          <svg viewBox="0 0 280 140" className="w-full h-full" aria-hidden="true">
            <defs>
              <pattern id={`${uid}-lab2-grid`} width="16" height="16" patternUnits="userSpaceOnUse">
                <path d="M 16 0 L 0 0 0 16" fill="none" stroke="#1e293b" strokeWidth="0.8" opacity="0.65" />
              </pattern>
              <linearGradient id={`${uid}-lab2-lens`} x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#38bdf8" stopOpacity="0.48" />
                <stop offset="100%" stopColor="#818cf8" stopOpacity="0.22" />
              </linearGradient>
            </defs>
            <rect width="280" height="140" fill={`url(#${uid}-lab2-grid)`} />
            <line x1="16" y1="76" x2="264" y2="76" stroke="#64748b" strokeWidth="1.3" />
            {[
              { x: 52, lbl: '2F' },
              { x: 96, lbl: 'F' },
              { x: 140, lbl: 'O' },
              { x: 184, lbl: "F'" },
              { x: 228, lbl: "2F'" },
            ].map((pt) => (
              <g key={pt.lbl}>
                <line x1={pt.x} y1="72" x2={pt.x} y2="80" stroke="#94a3b8" strokeWidth="1.2" />
                <text x={pt.x} y="91" textAnchor="middle" fill="#94a3b8" fontSize="8.5" fontWeight="700">
                  {pt.lbl}
                </text>
              </g>
            ))}
            <path d="M 140 24 Q 156 76 140 128 Q 124 76 140 24 Z" fill={`url(#${uid}-lab2-lens)`} stroke="#38bdf8" strokeWidth="2" />
            <circle cx="184" cy="76" r="7" fill="#38bdf8" opacity="0.35" className="flux-anim-pulse" />
            <circle cx="184" cy="76" r="2.8" fill="#bae6fd" />
            <g className="flux-anim-optics">
              <line x1="52" y1="76" x2="52" y2="41" stroke="#fbbf24" strokeWidth="3" strokeLinecap="round" />
              <polygon points="52,35 48,43 56,43" fill="#fbbf24" />
              <path d="M 52 36 L 140 36 L 228 116" fill="none" stroke="#f59e0b" strokeWidth="1.5" opacity="0.4" />
              <path d="M 52 36 L 140 36 L 228 116" fill="none" stroke="#38bdf8" strokeWidth="2" strokeDasharray="8 12" className="flux-anim-flow" />
              <polygon points="102,36 95,33 95,39" fill="#38bdf8" />
              <g transform="translate(206,96) rotate(42.3)">
                <polygon points="4,0 -3,-3 -3,3" fill="#38bdf8" />
              </g>
              <path d="M 52 36 L 228 116" fill="none" stroke="#34d399" strokeWidth="1.4" opacity="0.45" />
              <path d="M 52 36 L 228 116" fill="none" stroke="#6ee7b7" strokeWidth="1.9" strokeDasharray="7 11" className="flux-anim-flow" />
              <g transform="translate(96,56) rotate(24.4)">
                <polygon points="4,0 -3,-3 -3,3" fill="#6ee7b7" />
              </g>
              <g transform="translate(184,96) rotate(24.4)">
                <polygon points="4,0 -3,-3 -3,3" fill="#6ee7b7" />
              </g>
              <line x1="228" y1="76" x2="228" y2="111" stroke="#34d399" strokeWidth="3" strokeLinecap="round" />
              <polygon points="228,117 224,109 232,109" fill="#34d399" />
            </g>
          </svg>
        ),
      },
      {
        id: 'class11-kinematics',
        grade: 'XI' as const,
        domains: ['mechanics'] as StudioDomain[],
        badge: 'LIVE CALCULUS',
        badgeClass: 'bg-indigo-500/20 border-indigo-400/40 text-indigo-200',
        dotClass: 'bg-indigo-400',
        glowStyle: 'radial-gradient(circle_at_55%_55%,rgba(99,102,241,0.22),transparent_68%)',
        chapterLabel: 'Class XI • Chapter 2',
        chapterAccentClass: 'text-indigo-700 dark:text-indigo-400',
        title: 'Calculus Secant-to-Tangent Lab',
        description:
          'Shrink Δt → 0 to watch secant chords converge onto instantaneous velocity dx/dt and x–v–a curves.',
        ctaLabel: 'Launch Calculus Lab',
        onLaunch: () => openQuickLab('class11-kinematics'),
        artwork: (
          <svg viewBox="0 0 280 140" className="w-full h-full" aria-hidden="true">
            <defs>
              <pattern id={`${uid}-c11-kin-grid`} width="16" height="16" patternUnits="userSpaceOnUse">
                <path d="M 16 0 L 0 0 0 16" fill="none" stroke="#1e293b" strokeWidth="0.8" opacity="0.65" />
              </pattern>
            </defs>
            <rect width="280" height="140" fill={`url(#${uid}-c11-kin-grid)`} />
            <line x1="42" y1="120" x2="254" y2="120" stroke="#64748b" strokeWidth="1.6" />
            <line x1="42" y1="20" x2="42" y2="120" stroke="#64748b" strokeWidth="1.6" />
            <text x="249" y="132" textAnchor="end" fill="#94a3b8" fontSize="9" fontWeight="700">t</text>
            <text x="32" y="29" textAnchor="end" fill="#94a3b8" fontSize="9" fontWeight="700">x</text>
            <path d="M 44 116 Q 140 106 236 22" fill="none" stroke="#818cf8" strokeWidth="2.4" strokeLinecap="round" opacity="0.92" />
            <line x1="84" y1="114.9" x2="222" y2="47.4" stroke="#22d3ee" strokeWidth="2.3" strokeLinecap="round" />
            <text x="208" y="69" fill="#67e8f9" fontSize="9" fontWeight="800">dx/dt</text>
            {prefersReducedMotion ? (
              <>
                <line x1="96" y1="115.1" x2="236" y2="27.2" stroke="#fbbf24" strokeWidth="1.8" strokeDasharray="5 3" opacity="0.9" />
                <circle cx="195" cy="53.1" r="4" fill="#fbbf24" stroke="#ffffff" strokeWidth="1.3" />
                <text x="186" y="45" fill="#fde68a" fontSize="8" fontWeight="700">Q</text>
              </>
            ) : (
              <>
                <line x1="96" y1="116.5" x2="236" y2="24.2" stroke="#fbbf24" strokeWidth="1.8" strokeDasharray="5 3" opacity="0.92">
                  <animate attributeName="y1" values="116.5;112.8;109.0;112.8;116.5" keyTimes="0;0.25;0.5;0.75;1" dur="4.4s" repeatCount="indefinite" />
                  <animate attributeName="y2" values="24.2;32.2;40.5;32.2;24.2" keyTimes="0;0.25;0.5;0.75;1" dur="4.4s" repeatCount="indefinite" />
                </line>
                <circle cx="0" cy="0" r="4" fill="#fbbf24" stroke="#ffffff" strokeWidth="1.3">
                  <animateMotion dur="4.4s" repeatCount="indefinite" keyPoints="0;0.96;0" keyTimes="0;0.5;1" calcMode="linear" path="M 224.5 31.8 Q 182.25 66.8 140 87.5" />
                </circle>
              </>
            )}
            <circle cx="140" cy="87.5" r="7.5" fill="#22d3ee" opacity="0.25" className="flux-anim-pulse" />
            <circle cx="140" cy="87.5" r="4.2" fill="#22d3ee" stroke="#ffffff" strokeWidth="1.4" />
            <text x="131" y="79" textAnchor="end" fill="#e0f2fe" fontSize="8.5" fontWeight="800">P</text>
          </svg>
        ),
      },
      {
        id: 'class11-dimensions',
        grade: 'XI' as const,
        domains: ['reference'] as StudioDomain[],
        badge: 'LIVE TOOLKIT',
        badgeClass: 'bg-emerald-500/20 border-emerald-400/40 text-emerald-200',
        dotClass: 'bg-emerald-400',
        glowStyle: 'radial-gradient(circle_at_50%_55%,rgba(16,185,129,0.22),transparent_68%)',
        chapterLabel: 'Class XI • Chapter 1',
        chapterAccentClass: 'text-emerald-700 dark:text-emerald-400',
        title: 'Dimensional Analysis & Sig-Fig Studio',
        description:
          'Balance [M], [L], [T] powers to derive formulas, verify homogeneity, and classify significant figures.',
        ctaLabel: 'Launch Dimensions Lab',
        onLaunch: () => openQuickLab('class11-dimensions'),
        artwork: (
          <svg viewBox="0 0 280 140" className="w-full h-full" aria-hidden="true">
            <defs>
              <pattern id={`${uid}-c11-dim-dots`} width="14" height="14" patternUnits="userSpaceOnUse">
                <circle cx="2" cy="2" r="0.9" fill="#334155" opacity="0.55" />
              </pattern>
              <linearGradient id={`${uid}-c11-dim-scan`} x1="0" y1="0" x2="1" y2="0">
                <stop offset="0%" stopColor="#10b981" stopOpacity="0" />
                <stop offset="50%" stopColor="#34d399" stopOpacity="0.32" />
                <stop offset="100%" stopColor="#10b981" stopOpacity="0" />
              </linearGradient>
              <clipPath id={`${uid}-c11-dim-clip`}>
                <rect x="26" y="34" width="228" height="27" rx="7" />
              </clipPath>
            </defs>
            <rect width="280" height="140" fill={`url(#${uid}-c11-dim-dots)`} />
            <rect x="26" y="34" width="228" height="27" rx="7" fill="#0f172a" stroke="#1e293b" strokeWidth="1.2" />
            {!prefersReducedMotion && (
              <g clipPath={`url(#${uid}-c11-dim-clip)`}>
                <rect x="26" y="34" width="84" height="27" fill={`url(#${uid}-c11-dim-scan)`}>
                  <animate attributeName="x" values="-70;260" dur="3.4s" repeatCount="indefinite" />
                </rect>
              </g>
            )}
            <text x="37" y="51.5" fill="#e2e8f0" fontSize="12" fontWeight="800" fontFamily="ui-monospace,monospace">
              T = 2π√(l/g)
            </text>
            <rect x="174" y="39.5" width="73" height="16" rx="8" fill="#10b981" fillOpacity="0.18" stroke="#34d399" strokeOpacity="0.6" strokeWidth="1" />
            <text x="210.5" y="50" textAnchor="middle" fill="#6ee7b7" fontSize="8" fontWeight="800">
              ✓ MATCHED
            </text>
            {[
              { label: '[M]', y: 71, exp: '0', fillW: 24, barX: 141, activeColor: '#38bdf8' },
              { label: '[L]', y: 92, exp: '0', fillW: 24, barX: 141, activeColor: '#38bdf8' },
              { label: '[T]', y: 113, exp: '+1', fillW: 54, barX: 153, activeColor: '#10b981' },
            ].map((row) => (
              <g key={row.label}>
                <rect x="26" y={row.y} width="29" height="15" rx="4" fill="#0f172a" stroke="#334155" strokeWidth="1" />
                <text x="40.5" y={row.y + 10.5} textAnchor="middle" fill="#cbd5e1" fontSize="8.5" fontWeight="800">
                  {row.label}
                </text>
                <rect x="63" y={row.y + 3} width="160" height="9" rx="4.5" fill="#0f172a" stroke="#1e293b" strokeWidth="1" />
                <line x1="153" y1={row.y + 1.5} x2="153" y2={row.y + 13.5} stroke="#475569" strokeWidth="1.1" />
                <rect
                  x={row.barX}
                  y={row.y + 4.2}
                  width={row.fillW}
                  height="6.6"
                  rx="3.3"
                  fill={row.activeColor}
                  className={row.label === '[T]' && !prefersReducedMotion ? 'flux-anim-pulse' : undefined}
                />
                <text x="242" y={row.y + 10.5} textAnchor="middle" fill={row.label === '[T]' ? '#6ee7b7' : '#7dd3fc'} fontSize="9.5" fontWeight="800">
                  {row.exp}
                </text>
              </g>
            ))}
          </svg>
        ),
      },
      {
        id: 'ohms',
        grade: 'X' as const,
        domains: ['em'] as StudioDomain[],
        badge: 'LIVE GRAPH',
        badgeClass: 'bg-white/10 border-white/15 text-emerald-200',
        dotClass: 'bg-emerald-400',
        glowStyle: 'radial-gradient(circle_at_50%_60%,rgba(16,185,129,0.2),transparent_68%)',
        chapterLabel: 'Class X • Chapter 3',
        chapterAccentClass: 'text-emerald-700 dark:text-emerald-400',
        title: "Ohm's Law V–I / I–V Grapher",
        description:
          'Tune resistance and potential difference to compare Ohmic slopes and series/parallel power.',
        ctaLabel: 'Launch Studio',
        onLaunch: () => openQuickLab('ohms'),
        artwork: (
          <svg viewBox="0 0 280 140" className="w-full h-full" aria-hidden="true">
            <defs>
              <pattern id={`${uid}-lab3-grid`} width="16" height="16" patternUnits="userSpaceOnUse">
                <path d="M 16 0 L 0 0 0 16" fill="none" stroke="#1e293b" strokeWidth="0.8" opacity="0.65" />
              </pattern>
            </defs>
            <rect width="280" height="140" fill={`url(#${uid}-lab3-grid)`} />
            <line x1="54" y1="124" x2="254" y2="124" stroke="#64748b" strokeWidth="1.8" />
            <line x1="54" y1="22" x2="54" y2="124" stroke="#64748b" strokeWidth="1.8" />
            <text x="242" y="135" fill="#94a3b8" fontSize="9" fontWeight="700">I (A)</text>
            <text x="36" y="32" fill="#94a3b8" fontSize="9" fontWeight="700">V</text>
            <line x1="54" y1="124" x2="246" y2="76" stroke="#38bdf8" strokeWidth="2" strokeDasharray="5 4" opacity="0.85" />
            <text x="234" y="68" fill="#7dd3fc" fontSize="8.5" fontWeight="700">R₂</text>
            <line x1="54" y1="124" x2="244" y2="29" stroke="#34d399" strokeWidth="2.8" />
            <text x="234" y="25" fill="#6ee7b7" fontSize="8.5" fontWeight="700">R₁</text>
            <line x1="94" y1="124" x2="94" y2="104" stroke="#f59e0b" strokeWidth="1.2" strokeDasharray="3 3" vectorEffect="non-scaling-stroke" className="flux-anim-ohm-x" />
            <line x1="54" y1="104" x2="94" y2="104" stroke="#f59e0b" strokeWidth="1.2" strokeDasharray="3 3" vectorEffect="non-scaling-stroke" className="flux-anim-ohm-y" />
            <g className="flux-anim-ohm-dot">
              <circle cx="94" cy="104" r="8" fill="#34d399" opacity="0.28" />
              <circle cx="94" cy="104" r="4.5" fill="#34d399" stroke="#ffffff" strokeWidth="1.5" />
            </g>
          </svg>
        ),
      },
      {
        id: 'class9-sound',
        grade: 'IX' as const,
        domains: ['waves'] as StudioDomain[],
        badge: 'LIVE AUDIO & WAVE',
        badgeClass: 'bg-emerald-500/20 border-emerald-400/40 text-emerald-200',
        dotClass: 'bg-emerald-400',
        glowStyle: 'radial-gradient(circle_at_45%_55%,rgba(16,185,129,0.22),transparent_68%)',
        chapterLabel: 'Class IX • Chapter 4',
        chapterAccentClass: 'text-emerald-700 dark:text-emerald-400',
        title: 'Sound Wave, Tone & SONAR Studio',
        description:
          'Compressions, medium wave speeds, Web Audio tones, and interactive cliff/ocean SONAR.',
        ctaLabel: 'Launch Sound Studio',
        onLaunch: () => openQuickLab('class9-sound'),
        artwork: (
          <svg viewBox="0 0 280 140" className="w-full h-full" aria-hidden="true">
            <defs>
              <pattern id={`${uid}-c9-sound-dots`} width="14" height="14" patternUnits="userSpaceOnUse">
                <circle cx="2" cy="2" r="0.9" fill="#334155" opacity="0.55" />
              </pattern>
              <linearGradient id={`${uid}-c9-sound-grad`} x1="0" y1="0" x2="1" y2="0">
                <stop offset="0%" stopColor="#34d399" stopOpacity="0.4" />
                <stop offset="50%" stopColor="#22d3ee" stopOpacity="1" />
                <stop offset="100%" stopColor="#34d399" stopOpacity="0.4" />
              </linearGradient>
            </defs>
            <rect width="280" height="140" fill={`url(#${uid}-c9-sound-dots)`} />
            <rect x="26" y="34" width="228" height="28" rx="6" fill="#0f172a" stroke="#1e293b" />
            {[42, 48, 54, 72, 92, 110, 116, 122, 140, 160, 178, 184, 190, 210, 232].map((px, i) => (
              <circle
                key={px}
                cx={px}
                cy={i % 2 === 0 ? 44 : 52}
                r="2.2"
                fill={i % 5 === 1 ? '#fbbf24' : '#38bdf8'}
                className={!prefersReducedMotion && i % 5 === 1 ? 'flux-anim-pulse' : undefined}
              />
            ))}
            <line x1="26" y1="92" x2="254" y2="92" stroke="#334155" strokeWidth="1.2" strokeDasharray="3 3" />
            <path d="M 28 92 Q 46 66 64 92 T 100 92 T 136 92 T 172 92 T 208 92 T 244 92" fill="none" stroke={`url(#${uid}-c9-sound-grad)`} strokeWidth="2.8" strokeDasharray="16 10" className="flux-anim-flow" />
            <g className="flux-anim-pulse">
              <path d="M 226 112 A 22 22 0 0 1 250 112" fill="none" stroke="#34d399" strokeWidth="2" opacity="0.85" />
              <path d="M 218 120 A 32 32 0 0 1 258 120" fill="none" stroke="#22d3ee" strokeWidth="1.6" opacity="0.55" />
              <circle cx="238" cy="124" r="3" fill="#34d399" />
            </g>
          </svg>
        ),
      },
      {
        id: 'class9-motion',
        grade: 'IX' as const,
        domains: ['mechanics'] as StudioDomain[],
        badge: 'LIVE KINEMATICS',
        badgeClass: 'bg-indigo-500/20 border-indigo-400/40 text-cyan-200',
        dotClass: 'bg-cyan-400',
        glowStyle: 'radial-gradient(circle_at_55%_50%,rgba(56,189,248,0.22),transparent_68%)',
        chapterLabel: 'Class IX • Chapter 1',
        chapterAccentClass: 'text-cyan-700 dark:text-cyan-400',
        title: 'Kinematics x–t & v–t Motion Lab',
        description:
          'Adjust initial speed u & acceleration a with live tangent slopes, shaded area, and track vectors.',
        ctaLabel: 'Launch Motion Lab',
        onLaunch: () => openQuickLab('class9-motion'),
        artwork: (
          <svg viewBox="0 0 280 140" className="w-full h-full" aria-hidden="true">
            <defs>
              <pattern id={`${uid}-c9-kin-grid`} width="16" height="16" patternUnits="userSpaceOnUse">
                <path d="M 16 0 L 0 0 0 16" fill="none" stroke="#1e293b" strokeWidth="0.8" opacity="0.65" />
              </pattern>
              <linearGradient id={`${uid}-c9-kin-area`} x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#10b981" stopOpacity="0.35" />
                <stop offset="100%" stopColor="#06b6d4" stopOpacity="0.04" />
              </linearGradient>
            </defs>
            <rect width="280" height="140" fill={`url(#${uid}-c9-kin-grid)`} />
            <line x1="42" y1="118" x2="252" y2="118" stroke="#64748b" strokeWidth="1.6" />
            <line x1="42" y1="26" x2="42" y2="118" stroke="#64748b" strokeWidth="1.6" />
            <polygon points="42,96 238,44 238,118 42,118" fill={`url(#${uid}-c9-kin-area)`} />
            <line x1="42" y1="96" x2="238" y2="44" stroke="#34d399" strokeWidth="2" strokeDasharray="5 3" opacity="0.85" />
            <path d="M 42 118 Q 146 110 238 30" fill="none" stroke="#38bdf8" strokeWidth="2.8" strokeLinecap="round" />
            {prefersReducedMotion ? (
              <circle cx="158" cy="84" r="4.8" fill="#38bdf8" stroke="#ffffff" strokeWidth="1.5" />
            ) : (
              <circle cx="0" cy="0" r="4.8" fill="#38bdf8" stroke="#ffffff" strokeWidth="1.5">
                <animateMotion dur="3.4s" repeatCount="indefinite" keyPoints="0.04;0.96;0.04" keyTimes="0;0.5;1" calcMode="linear" path="M 42 118 Q 146 110 238 30" />
              </circle>
            )}
          </svg>
        ),
      },
      {
        id: 'class9-work-energy',
        grade: 'IX' as const,
        domains: ['mechanics'] as StudioDomain[],
        badge: 'LIVE MECHANICS',
        badgeClass: 'bg-amber-500/20 border-amber-400/40 text-amber-200',
        dotClass: 'bg-amber-400',
        glowStyle: 'radial-gradient(circle_at_50%_55%,rgba(245,158,11,0.22),transparent_68%)',
        chapterLabel: 'Class IX • Chapter 3',
        chapterAccentClass: 'text-amber-700 dark:text-amber-400',
        title: 'Energy & Simple Machines Studio',
        description:
          'Conserve PE + KE across drops & slides alongside inclined plane MA and lever torque balance.',
        ctaLabel: 'Launch Energy Studio',
        onLaunch: () => openQuickLab('class9-work-energy'),
        artwork: (
          <svg viewBox="0 0 280 140" className="w-full h-full" aria-hidden="true">
            <defs>
              <pattern id={`${uid}-c9-eng-dots`} width="14" height="14" patternUnits="userSpaceOnUse">
                <circle cx="2" cy="2" r="0.9" fill="#334155" opacity="0.55" />
              </pattern>
            </defs>
            <rect width="280" height="140" fill={`url(#${uid}-c9-eng-dots)`} />
            <polygon points="24,114 136,114 136,52" fill="#1e293b" stroke="#fbbf24" strokeWidth="1.8" />
            {prefersReducedMotion ? (
              <circle cx="80" cy="76" r="6" fill="#38bdf8" stroke="#ffffff" strokeWidth="1.5" />
            ) : (
              <circle cx="0" cy="0" r="6" fill="#38bdf8" stroke="#ffffff" strokeWidth="1.5">
                <animateMotion dur="3.2s" repeatCount="indefinite" path="M 134 46 L 26 106 L 134 46" />
              </circle>
            )}
            <line x1="158" y1="114" x2="262" y2="114" stroke="#475569" strokeWidth="1.4" />
            <line x1="158" y1="36" x2="262" y2="36" stroke="#10b981" strokeWidth="1.3" strokeDasharray="4 3" />
            <rect x="168" y="64" width="22" height="50" rx="3" fill="#f59e0b" opacity="0.9">
              {!prefersReducedMotion && (
                <>
                  <animate attributeName="y" values="42;108;42" dur="3.2s" repeatCount="indefinite" />
                  <animate attributeName="height" values="72;6;72" dur="3.2s" repeatCount="indefinite" />
                </>
              )}
            </rect>
            <rect x="200" y="86" width="22" height="28" rx="3" fill="#38bdf8" opacity="0.9">
              {!prefersReducedMotion && (
                <>
                  <animate attributeName="y" values="108;42;108" dur="3.2s" repeatCount="indefinite" />
                  <animate attributeName="height" values="6;72;6" dur="3.2s" repeatCount="indefinite" />
                </>
              )}
            </rect>
            <rect x="232" y="36" width="22" height="78" rx="3" fill="#10b981" opacity="0.9" />
            <text x="179" y="127" textAnchor="middle" fill="#fde68a" fontSize="8.5" fontWeight="700">PE</text>
            <text x="211" y="127" textAnchor="middle" fill="#a5f3fc" fontSize="8.5" fontWeight="700">KE</text>
            <text x="243" y="127" textAnchor="middle" fill="#a7f3d0" fontSize="8.5" fontWeight="700">E</text>
          </svg>
        ),
      },
      {
        id: 'class9-force',
        grade: 'IX' as const,
        domains: ['mechanics'] as StudioDomain[],
        badge: 'LIVE DYNAMICS',
        badgeClass: 'bg-rose-500/20 border-rose-400/40 text-rose-200',
        dotClass: 'bg-rose-400',
        glowStyle: 'radial-gradient(circle_at_50%_55%,rgba(244,63,94,0.22),transparent_68%)',
        chapterLabel: 'Class IX • Chapter 2',
        chapterAccentClass: 'text-rose-700 dark:text-rose-400',
        title: 'Force, Friction & 3rd Law Lab',
        description:
          'Test balanced forces, frictionless glide, F = ma vectors, and dual-mass push-off recoil.',
        ctaLabel: 'Launch Force Lab',
        onLaunch: () => openQuickLab('class9-force'),
        artwork: (
          <svg viewBox="0 0 280 140" className="w-full h-full" aria-hidden="true">
            <defs>
              <pattern id={`${uid}-c9-frc-grid`} width="16" height="16" patternUnits="userSpaceOnUse">
                <path d="M 16 0 L 0 0 0 16" fill="none" stroke="#1e293b" strokeWidth="0.8" opacity="0.65" />
              </pattern>
              <marker id={`${uid}-c9-frc-cy`} viewBox="0 0 10 10" refX="7" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse">
                <path d="M 0 1.5 L 9 5 L 0 8.5 z" fill="#22d3ee" />
              </marker>
              <marker id={`${uid}-c9-frc-am`} viewBox="0 0 10 10" refX="7" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse">
                <path d="M 0 1.5 L 9 5 L 0 8.5 z" fill="#fbbf24" />
              </marker>
            </defs>
            <rect width="280" height="140" fill={`url(#${uid}-c9-frc-grid)`} />
            <line x1="24" y1="108" x2="256" y2="108" stroke="#f59e0b" strokeWidth="2.2" opacity="0.8" />
            {[36, 72, 108, 144, 180, 216].map((tx) => (
              <line key={tx} x1={tx} y1="108" x2={tx - 8} y2="117" stroke="#f59e0b" strokeWidth="1.2" opacity="0.5" />
            ))}
            <g>
              <rect x="108" y="64" width="64" height="42" rx="6" fill="#0f2942" stroke="#38bdf8" strokeWidth="2" />
              <text x="140" y="88" textAnchor="middle" fill="#e0f2fe" fontSize="11" fontWeight="800">m = 6kg</text>
              <line x1="172" y1="84" x2="236" y2="84" stroke="#22d3ee" strokeWidth="2.8" markerEnd={`url(#${uid}-c9-frc-cy)`} />
              <text x="206" y="74" textAnchor="middle" fill="#67e8f9" fontSize="9.5" fontWeight="700">F_app</text>
              <line x1="108" y1="96" x2="62" y2="96" stroke="#fbbf24" strokeWidth="2.4" markerEnd={`url(#${uid}-c9-frc-am)`} />
              <text x="84" y="88" textAnchor="middle" fill="#fde68a" fontSize="9.5" fontWeight="700">f</text>
              {!prefersReducedMotion && (
                <animateTransform attributeName="transform" type="translate" values="-16 0;16 0;-16 0" dur="3.6s" repeatCount="indefinite" />
              )}
            </g>
            <text x="140" y="34" textAnchor="middle" fill="#34d399" fontSize="10" fontWeight="800">F_net = F_app − f = ma</text>
          </svg>
        ),
      },
      {
        id: 'formula-compendium',
        grade: 'REF' as const,
        domains: ['reference'] as StudioDomain[],
        badge: 'QUICK REVISION',
        badgeClass: 'bg-white/10 border-white/15 text-amber-200',
        dotClass: 'bg-amber-400',
        glowStyle: 'radial-gradient(circle_at_50%_50%,rgba(245,158,11,0.2),transparent_68%)',
        chapterLabel: 'Classes IX–XII Reference',
        chapterAccentClass: 'text-amber-700 dark:text-amber-400',
        title: 'Formula & Graph Compendium',
        description:
          'Clean KaTeX equations, SI units, dimensions (Classes XI & XII), and board exam plots in one sheet.',
        ctaLabel: 'Open Compendium',
        onLaunch: onOpenFormulaSheet,
        artwork: (
          <svg viewBox="0 0 280 140" className="w-full h-full" aria-hidden="true">
            <defs>
              <pattern id={`${uid}-lab4-dots`} width="14" height="14" patternUnits="userSpaceOnUse">
                <circle cx="2" cy="2" r="0.9" fill="#334155" opacity="0.55" />
              </pattern>
            </defs>
            <rect width="280" height="140" fill={`url(#${uid}-lab4-dots)`} />
            <rect x="28" y="22" width="224" height="98" rx="10" fill="#0f172a" fillOpacity="0.88" stroke="#334155" strokeWidth="1.4" />
            <line x1="46" y1="104" x2="236" y2="104" stroke="#475569" strokeWidth="1.4" />
            <line x1="46" y1="30" x2="46" y2="104" stroke="#475569" strokeWidth="1.4" />
            <path d="M 48 68 C 72 30, 96 30, 120 68 C 144 106, 168 106, 192 68 C 208 42, 224 42, 234 64" fill="none" stroke="#fbbf24" strokeWidth="2.3" />
            <path d="M 54 34 Q 88 94 234 100" fill="none" stroke="#38bdf8" strokeWidth="2.1" strokeDasharray="4 3" />
            {prefersReducedMotion ? (
              <>
                <circle cx="120" cy="68" r="4.2" fill="#fbbf24" stroke="#ffffff" strokeWidth="1.4" />
                <circle cx="116" cy="76" r="4" fill="#38bdf8" stroke="#ffffff" strokeWidth="1.4" />
              </>
            ) : (
              <>
                <circle cx="0" cy="0" r="4.2" fill="#fbbf24" stroke="#ffffff" strokeWidth="1.4">
                  <animateMotion dur="4.2s" repeatCount="indefinite" keyPoints="0.06;0.94;0.06" keyTimes="0;0.5;1" calcMode="linear" path="M 48 68 C 72 30, 96 30, 120 68 C 144 106, 168 106, 192 68 C 208 42, 224 42, 234 64" />
                </circle>
                <circle cx="0" cy="0" r="4" fill="#38bdf8" stroke="#ffffff" strokeWidth="1.4">
                  <animateMotion dur="3.6s" repeatCount="indefinite" keyPoints="0.06;0.94;0.06" keyTimes="0;0.5;1" calcMode="linear" path="M 54 34 Q 88 94 234 100" />
                </circle>
              </>
            )}
          </svg>
        ),
      },
    ],
    [uid, prefersReducedMotion, onOpenFormulaSheet],
  );

  const visibleStudios = useMemo(() => {
    return studioItems.filter((item) => {
      const gradeMatches = studioFilter === 'all' || item.grade === studioFilter;
      const domainMatches = domainFilter === 'all' || item.domains.includes(domainFilter);
      return gradeMatches && domainMatches;
    });
  }, [studioItems, studioFilter, domainFilter]);

  const updateRailScrollFade = useCallback(() => {
    const el = railRef.current;
    if (!el || studioViewMode !== 'rail') {
      setShowRailFade(false);
      return;
    }
    setShowRailFade(el.scrollLeft + el.clientWidth < el.scrollWidth - 8);
  }, [studioViewMode]);

  useEffect(() => {
    updateRailScrollFade();
    window.addEventListener('resize', updateRailScrollFade);
    return () => window.removeEventListener('resize', updateRailScrollFade);
  }, [updateRailScrollFade, visibleStudios]);

  return (
    <div className="min-h-screen bg-[#FAFAFA] dark:bg-[#090D16] text-slate-900 dark:text-slate-100 transition-colors">
      <main className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-16 sm:space-y-20">
        {/* ==================== EDITORIAL OBSERVATORY HERO BANNER + LIVE DIPOLE CANVAS ==================== */}
        <section
          aria-label="FluxLab Interactive Physics Hero"
          className="rounded-2xl sm:rounded-3xl relative overflow-hidden min-h-[420px] lg:min-h-[460px] bg-[#070B19] border border-slate-200/80 dark:border-slate-800 shadow-lg shadow-slate-950/10 flex items-center"
        >
          {/* Subtle Layered Radial Ambient Washes (Indigo top-left + Cyan bottom-right) */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-0 bg-[radial-gradient(ellipse_at_top_left,rgba(49,46,129,0.34),transparent_58%),radial-gradient(ellipse_at_bottom_right,rgba(8,145,178,0.22),transparent_58%)]"
          />

          {/* Interactive HTML5 Magnetic Dipole Field Canvas */}
          <DipoleHeroCanvas
            theme={theme}
            polarityFlipped={polarityFlipped}
            onTogglePolarity={() => setPolarityFlipped((prev) => !prev)}
          />

          {/* Left-to-Right Observatory Readability Scrim */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-[2] bg-gradient-to-r from-[#070B19]/95 via-[#070B19]/65 to-transparent"
          />

          {/* Foreground Copy & CTAs */}
          <div className="pointer-events-none relative z-10 max-w-2xl px-6 sm:px-10 lg:px-14 py-10 sm:py-12 space-y-5">
            <div className="pointer-events-auto inline-flex flex-wrap items-center gap-2.5">
              <span className="inline-flex items-center px-3 py-1 rounded-full text-[10px] sm:text-[11px] font-bold tracking-[0.11em] uppercase bg-cyan-950/65 text-cyan-300 border border-cyan-400/25 backdrop-blur-md">
                CBSE • JEE &amp; NEET Foundation • Classes IX–XII
              </span>
              <button
                type="button"
                onClick={() => setPolarityFlipped((prev) => !prev)}
                className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full text-xs font-bold backdrop-blur-md bg-white/10 hover:bg-white/15 border border-white/20 text-white shadow-xs transition-all cursor-pointer"
                title="Click or tap the dipole canvas to reverse North/South field orientation"
              >
                <span className={polarityFlipped ? 'text-cyan-300' : 'text-rose-400'}>
                  {polarityFlipped ? 'S' : 'N'}
                </span>
                <span className="text-slate-400">↔</span>
                <span className={polarityFlipped ? 'text-rose-400' : 'text-cyan-300'}>
                  {polarityFlipped ? 'N' : 'S'}
                </span>
                <span className="text-[11px] font-semibold text-slate-200">
                  Flip Field
                </span>
              </button>
            </div>

            <h1 className="font-editorial text-4xl sm:text-5xl lg:text-[56px] font-medium tracking-tight text-white leading-[1.06] scroll-mt-24">
              Explore Physics{' '}
              <span className="italic text-transparent bg-clip-text bg-gradient-to-r from-cyan-300 via-sky-200 to-indigo-300">
                Visually
              </span>
            </h1>

            <p className="text-sm sm:text-base text-slate-300 leading-relaxed max-w-xl">
              Master CBSE board derivations, high-yield formula &amp; graph compendiums, and interactive 3D field laboratories crafted for lasting intuition. Move your cursor across the field lines or tap to reverse polarity.
            </p>

            <div className="pointer-events-auto flex flex-wrap items-center gap-3.5 pt-1">
              <button
                type="button"
                onClick={() => onNavigateStudy('XII', 1)}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl text-sm font-bold text-slate-950 bg-gradient-to-r from-cyan-400 to-sky-400 hover:from-cyan-300 hover:to-sky-300 shadow-lg shadow-cyan-500/25 transition-all cursor-pointer"
              >
                Start Learning
                <span aria-hidden="true">→</span>
              </button>

              <button
                type="button"
                onClick={() => onNavigateStudy('X', 4, 'derivations', 'x-4-not-3')}
                className="inline-flex items-center gap-2.5 px-5 py-3 rounded-xl text-sm font-bold border border-white/20 bg-white/10 hover:bg-white/15 text-white backdrop-blur-md shadow-xs transition-all cursor-pointer"
              >
                <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse" aria-hidden="true" />
                Launch 3D Magnetism Lab
              </button>
            </div>
          </div>
        </section>

        {/* ==================== SECTION 1: QUIET EDITORIAL MASTHEAD & ORDERED CURRICULUM WALL (XII -> XI -> X -> IX) ==================== */}
        <section aria-labelledby={`${uid}-curriculum-heading`} className="space-y-6">
          <div className="flex flex-wrap items-end justify-between gap-3 border-b border-slate-200/80 dark:border-slate-800/80 pb-4">
            <div>
              <p className="text-[11px] font-bold tracking-[0.14em] uppercase text-slate-500 dark:text-cyan-400">
                CURATED NCERT TRACKS &bull; 2026–27 RATIONALISED
              </p>
              <h2
                id={`${uid}-curriculum-heading`}
                className="font-editorial text-3xl sm:text-4xl font-medium tracking-tight text-slate-900 dark:text-white mt-1 scroll-mt-24"
              >
                Explore by Curriculum
              </h2>
            </div>
            <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400">
              Select a grade to enter the FluxLab Study Reader
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 items-stretch gap-5">
            {/* 1. Class XII — Board Mastery */}
            <div
              role="button"
              tabIndex={0}
              onClick={() => onNavigateStudy('XII', 1)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  onNavigateStudy('XII', 1);
                }
              }}
              className="h-full overflow-hidden rounded-2xl border border-slate-200/90 dark:border-slate-800 bg-white dark:bg-[#111827] hover:shadow-xl hover:shadow-indigo-900/15 dark:hover:shadow-indigo-950/50 hover:-translate-y-1 hover:border-indigo-300/90 dark:hover:border-indigo-500/60 transition-all duration-300 group text-left flex flex-col cursor-pointer"
            >
              <div className="h-48 relative overflow-hidden w-full bg-gradient-to-br from-[#1e1b4b] via-[#172554] to-[#080c1c]">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0"
                  style={{
                    backgroundImage: 'radial-gradient(rgba(226,232,240,0.14) 1px, transparent 1px)',
                    backgroundSize: '24px 24px',
                  }}
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_24%_22%,rgba(99,102,241,0.42),transparent_60%)]"
                />
                <span
                  aria-hidden="true"
                  className="pointer-events-none select-none absolute -bottom-2.5 right-3 font-editorial font-semibold text-[82px] leading-none tracking-tighter text-white opacity-[0.08]"
                >
                  XII
                </span>
                <svg
                  viewBox="0 0 360 192"
                  preserveAspectRatio="xMidYMid meet"
                  className="relative z-0 w-full h-full"
                  aria-hidden="true"
                >
                  <defs>
                    <radialGradient id={`${uid}-c12-core`} cx="50%" cy="50%" r="50%">
                      <stop offset="0%" stopColor="#67e8f9" stopOpacity="0.95" />
                      <stop offset="45%" stopColor="#38bdf8" stopOpacity="0.35" />
                      <stop offset="100%" stopColor="#38bdf8" stopOpacity="0" />
                    </radialGradient>
                    <linearGradient id={`${uid}-c12-shell`} x1="0" y1="0" x2="1" y2="1">
                      <stop offset="0%" stopColor="#818cf8" />
                      <stop offset="50%" stopColor="#38bdf8" />
                      <stop offset="100%" stopColor="#c084fc" />
                    </linearGradient>
                  </defs>
                  <g
                    className="transition-transform duration-500 ease-out group-hover:scale-105"
                    style={{ transformOrigin: '180px 104px' }}
                  >
                    {/* Faint Electric Dipole Field Loops + Subtle Directional Arrows */}
                    <path d="M 138 104 C 138 56, 222 56, 222 104" fill="none" stroke="#818cf8" strokeWidth="1" strokeDasharray="3 4" opacity="0.45" />
                    <path d="M 138 104 C 138 152, 222 152, 222 104" fill="none" stroke="#818cf8" strokeWidth="1" strokeDasharray="3 4" opacity="0.45" />
                    <polygon points={rayArrowPoints(168, 68, 192, 68, 0.5, 5.5, 2.5)} fill="#a5b4fc" opacity="0.7" />
                    <polygon points={rayArrowPoints(168, 140, 192, 140, 0.5, 5.5, 2.5)} fill="#a5b4fc" opacity="0.7" />

                    {/* Concentric Shell Reference Rings */}
                    <circle cx="180" cy="104" r="64" fill="none" stroke="#38bdf8" strokeWidth="1.1" opacity="0.32" />
                    <circle cx="180" cy="104" r="44" fill="none" stroke="#a5b4fc" strokeWidth="1" strokeDasharray="2 4" opacity="0.52" />

                    {/* 3 Orbital Ellipses + Electron Beads + Orbital Direction Arrowheads */}
                    <g transform="rotate(-26 180 104)">
                      <ellipse cx="180" cy="104" rx="110" ry="33" fill="none" stroke={`url(#${uid}-c12-shell)`} strokeWidth="1.8" opacity="0.88" />
                      <polygon points={rayArrowPoints(172, 71, 196, 71, 0.55, 6.5, 2.8)} fill="#67e8f9" />
                      <circle cx="94" cy="83" r="3.6" fill="#e0f2fe" stroke="#38bdf8" strokeWidth="1.4" />
                    </g>

                    <g transform="rotate(26 180 104)">
                      <ellipse cx="180" cy="104" rx="110" ry="33" fill="none" stroke={`url(#${uid}-c12-shell)`} strokeWidth="1.8" opacity="0.88" />
                      <polygon points={rayArrowPoints(190, 137, 166, 137, 0.55, 6.5, 2.8)} fill="#c4b5fd" />
                      <circle cx="266" cy="125" r="3.6" fill="#c4b5fd" stroke="#818cf8" strokeWidth="1.4" />
                    </g>

                    <g transform="rotate(90 180 104)">
                      <ellipse cx="180" cy="104" rx="76" ry="26" fill="none" stroke="#38bdf8" strokeWidth="1.35" strokeDasharray="6 4" opacity="0.65" />
                      <polygon points={rayArrowPoints(212, 81, 224, 86, 0.55, 6, 2.6)} fill="#7dd3fc" />
                      <circle cx="204" cy="80" r="3.2" fill="#7dd3fc" stroke="#0284c7" strokeWidth="1" />
                    </g>

                    {/* Emitted Photon Transition Arrow (hν) */}
                    <g transform="translate(202 88) rotate(-25)">
                      <path d="M 0 0 Q 6 -6, 12 0 T 24 0 T 36 0 T 48 0 T 60 0 L 70 0" fill="none" stroke="#fde047" strokeWidth="1.75" strokeLinecap="round" />
                      <polygon points="75,0 67.5,-3.3 67.5,3.3" fill="#fde047" />
                    </g>
                    <text x="279" y="54" fill="#fef08a" fontSize="10.5" fontWeight="700">
                      h&nu;
                    </text>

                    {/* Nucleus Glow & Core */}
                    <circle cx="180" cy="104" r="30" fill={`url(#${uid}-c12-core)`} />
                    <circle cx="180" cy="104" r="8" fill="#38bdf8" stroke="#e0f2fe" strokeWidth="1.5" />
                  </g>
                </svg>
                <span className="absolute top-3.5 left-3 xl:left-3.5 z-10 inline-flex items-center gap-1.5 px-2 xl:px-2.5 py-1 rounded-full text-[9.5px] xl:text-[11px] font-bold uppercase tracking-wide whitespace-nowrap backdrop-blur-md bg-white/10 border border-white/15 text-slate-100">
                  <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 shrink-0" aria-hidden="true" />
                  14 Chapters &bull; 3 Live Labs
                </span>
              </div>
              <div className="p-5 flex-1 flex flex-col space-y-2.5">
                <div className="flex items-center justify-between gap-2">
                  <h3 className="font-editorial font-medium text-xl text-slate-900 dark:text-white group-hover:text-indigo-700 dark:group-hover:text-cyan-300 transition-colors">
                    Class XII — Board Mastery
                  </h3>
                  <span className="text-slate-400 group-hover:translate-x-1 transition-transform" aria-hidden="true">→</span>
                </div>
                <p className="text-xs sm:text-[13px] text-slate-600 dark:text-slate-400 leading-relaxed">
                  Electrostatics to Semiconductors with 3 Optics &amp; Quantum studios, Top 25 Derivations &amp; formula sheets.
                </p>
                <div className="pt-2 mt-auto">
                  <button
                    type="button"
                    id="explore-class12-ray-optics-pill"
                    onClick={(e) => {
                      e.stopPropagation();
                      onOpenRayOpticsPractice();
                    }}
                    className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-semibold bg-indigo-50/90 dark:bg-cyan-950/55 text-indigo-700 dark:text-cyan-300 border border-indigo-200/80 dark:border-cyan-800/70 hover:bg-indigo-100 dark:hover:bg-cyan-900/60 transition-colors cursor-pointer"
                  >
                    <span className="h-1.5 w-1.5 rounded-full bg-indigo-500 dark:bg-cyan-400 shrink-0" aria-hidden="true" />
                    <span>10 Interactive Numericals &bull; Ch 9</span>
                  </button>
                </div>
              </div>
            </div>

            {/* 2. Class XI — Complete Physics (True Kepler's Second Law) */}
            <button
              type="button"
              onClick={() => onNavigateStudy('XI', 1)}
              className="h-full overflow-hidden rounded-2xl border border-slate-200/90 dark:border-slate-800 bg-white dark:bg-[#111827] hover:shadow-xl hover:shadow-amber-900/15 dark:hover:shadow-indigo-950/50 hover:-translate-y-1 hover:border-amber-300/90 dark:hover:border-amber-500/50 transition-all duration-300 group text-left flex flex-col cursor-pointer"
            >
              <div className="h-48 relative overflow-hidden w-full bg-gradient-to-br from-[#0b1120] via-[#13193b] to-[#1e1b4b]">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0"
                  style={{
                    backgroundImage: 'radial-gradient(rgba(226,232,240,0.2) 0.9px, transparent 0.9px)',
                    backgroundSize: '36px 28px',
                  }}
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_30%_58%,rgba(245,158,11,0.28),transparent_56%)]"
                />
                <span
                  aria-hidden="true"
                  className="pointer-events-none select-none absolute -bottom-2.5 right-3 font-editorial font-semibold text-[82px] leading-none tracking-tighter text-white opacity-[0.08]"
                >
                  XI
                </span>
                <svg
                  viewBox="0 0 360 192"
                  preserveAspectRatio="xMidYMid meet"
                  className="relative z-0 w-full h-full"
                  aria-hidden="true"
                >
                  <defs>
                    <radialGradient id={`${uid}-c11-sun`} cx="50%" cy="50%" r="50%">
                      <stop offset="0%" stopColor="#fef08a" stopOpacity="1" />
                      <stop offset="45%" stopColor="#f59e0b" stopOpacity="0.65" />
                      <stop offset="100%" stopColor="#f59e0b" stopOpacity="0" />
                    </radialGradient>
                    <linearGradient id={`${uid}-c11-a1`} x1="0" y1="0" x2="1" y2="1">
                      <stop offset="0%" stopColor="#fbbf24" stopOpacity="0.42" />
                      <stop offset="100%" stopColor="#f59e0b" stopOpacity="0.12" />
                    </linearGradient>
                    <linearGradient id={`${uid}-c11-a2`} x1="0" y1="0" x2="1" y2="1">
                      <stop offset="0%" stopColor="#38bdf8" stopOpacity="0.22" />
                      <stop offset="100%" stopColor="#fbbf24" stopOpacity="0.28" />
                    </linearGradient>
                  </defs>
                  {/* Subtle extra deep-space stars */}
                  <circle cx="52" cy="46" r="0.8" fill="#bae6fd" opacity="0.45" />
                  <circle cx="294" cy="44" r="0.9" fill="#fef08a" opacity="0.4" />
                  <circle cx="326" cy="64" r="0.7" fill="#e2e8f0" opacity="0.35" />
                  <circle cx="42" cy="158" r="0.7" fill="#e2e8f0" opacity="0.32" />
                  <g
                    className="transition-transform duration-500 ease-out group-hover:scale-105"
                    style={{ transformOrigin: '184px 112px' }}
                  >
                    {/* Faint Horizontal Dashed Major Axis */}
                    <line x1="42" y1="112" x2="328" y2="112" stroke="#94a3b8" strokeWidth="1" strokeDasharray="4 4" opacity="0.45" />

                    {/* Sector A1 (Perihelion left: short radius, wide angular sweep, counter-clockwise) */}
                    <path
                      d="M 107 112 L 150 56.3 A 124 58 0 0 0 60 112 Z"
                      fill={`url(#${uid}-c11-a1)`}
                      stroke="#fbbf24"
                      strokeOpacity="0.55"
                      strokeWidth="1.1"
                    />
                    <text x="103" y="83" textAnchor="middle" fill="#fde68a" fontSize="9.5" fontWeight="700">
                      A<tspan dy="2" fontSize="7">1</tspan>
                    </text>

                    {/* Sector A2 (Aphelion right: long radius, narrow angular sweep, equal area A2 = A1) */}
                    <path
                      d="M 107 112 L 299 133.7 A 124 58 0 0 0 308 112 Z"
                      fill={`url(#${uid}-c11-a2)`}
                      stroke="#7dd3fc"
                      strokeOpacity="0.55"
                      strokeWidth="1.1"
                    />
                    <text x="242" y="124" textAnchor="middle" fill="#bae6fd" fontSize="9.5" fontWeight="700">
                      A<tspan dy="2" fontSize="7">2</tspan>
                    </text>

                    {/* Dashed Elliptical Orbit */}
                    <ellipse
                      cx="184"
                      cy="112"
                      rx="124"
                      ry="58"
                      fill="none"
                      stroke="#cbd5e1"
                      strokeWidth="1.5"
                      strokeDasharray="5 4"
                      opacity="0.72"
                    />

                    {/* Subtle Equal-Area Caption & Focus Labels */}
                    <text x="184" y="182" textAnchor="middle" fill="#cbd5e1" fontSize="9.5" fontWeight="600" opacity="0.88">
                      A<tspan dy="2" fontSize="7">1</tspan>
                      <tspan dy="-2"> = A</tspan>
                      <tspan dy="2" fontSize="7">2</tspan>
                    </text>

                    {/* Glowing Sun at Left Focus F1 */}
                    <circle cx="107" cy="112" r="28" fill={`url(#${uid}-c11-sun)`} />
                    <circle cx="107" cy="112" r="10.5" fill="#fde047" stroke="#fef9c3" strokeWidth="1.4" />
                    <text x="107" y="135" textAnchor="middle" fill="#fde047" fontSize="9" fontWeight="700">
                      F<tspan dy="2" fontSize="7">1</tspan>
                    </text>

                    {/* Empty Focus F2 on Right */}
                    <circle cx="261" cy="112" r="2.6" fill="#64748b" stroke="#94a3b8" strokeWidth="1" />
                    <text x="261" y="103" textAnchor="middle" fill="#94a3b8" fontSize="8.5" fontWeight="600">
                      F<tspan dy="2" fontSize="6.5">2</tspan>
                    </text>

                    {/* Inward Radial Gravitational Force Arrows (F_g pointing straight toward Sun) */}
                    <line x1="65" y1="112" x2="88" y2="112" stroke="#fb7185" strokeWidth="1.5" />
                    <polygon points={rayArrowPoints(65, 112, 91, 112, 0.88, 6, 2.7)} fill="#fb7185" />
                    <text x="80" y="123" textAnchor="middle" fill="#fda4af" fontSize="8.5" fontWeight="700">
                      F<tspan dy="2" fontSize="6.5">g</tspan>
                    </text>

                    <line x1="302" y1="112" x2="278" y2="112" stroke="#fb7185" strokeWidth="1.4" opacity="0.9" />
                    <polygon points={rayArrowPoints(302, 112, 275, 112, 0.88, 6, 2.7)} fill="#fb7185" />

                    {/* Perihelion Planet + Longer Tangential Velocity Vector (v_max, counter-clockwise downward) */}
                    <line x1="60" y1="112" x2="60" y2="152" stroke="#38bdf8" strokeWidth="2.1" strokeLinecap="round" />
                    <polygon points={rayArrowPoints(60, 112, 60, 155, 0.92, 7, 3.2)} fill="#38bdf8" />
                    <text x="49" y="148" textAnchor="end" fill="#7dd3fc" fontSize="9.5" fontWeight="700">
                      v<tspan dy="2" fontSize="7">max</tspan>
                    </text>
                    <circle cx="60" cy="112" r="9.5" fill="#38bdf8" fillOpacity="0.24" />
                    <circle cx="60" cy="112" r="5.6" fill="#0ea5e9" stroke="#e0f2fe" strokeWidth="1.4" />

                    {/* Aphelion Planet + Shorter Tangential Velocity Vector (v_min, counter-clockwise upward) */}
                    <line x1="308" y1="112" x2="308" y2="90" stroke="#38bdf8" strokeWidth="1.9" strokeLinecap="round" />
                    <polygon points={rayArrowPoints(308, 112, 308, 87, 0.9, 6.5, 3)} fill="#38bdf8" />
                    <text x="319" y="92" textAnchor="start" fill="#7dd3fc" fontSize="9" fontWeight="700">
                      v<tspan dy="2" fontSize="6.5">min</tspan>
                    </text>
                    <circle cx="308" cy="112" r="8.5" fill="#38bdf8" fillOpacity="0.22" />
                    <circle cx="308" cy="112" r="5" fill="#0ea5e9" stroke="#e0f2fe" strokeWidth="1.3" />
                  </g>
                </svg>
                <span className="absolute top-3.5 left-3 xl:left-3.5 z-10 inline-flex items-center gap-1.5 px-2 xl:px-2.5 py-1 rounded-full text-[9.5px] xl:text-[11px] font-bold uppercase tracking-wide whitespace-nowrap backdrop-blur-md bg-white/10 border border-white/15 text-slate-100">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 shrink-0" aria-hidden="true" />
                  14 Chapters &bull; 14 Live Labs
                </span>
              </div>
              <div className="p-5 flex-1 flex flex-col space-y-2.5">
                <div className="flex items-center justify-between gap-2">
                  <h3 className="font-editorial font-medium text-xl text-slate-900 dark:text-white group-hover:text-amber-700 dark:group-hover:text-cyan-300 transition-colors">
                    Class XI — Complete Physics
                  </h3>
                  <span className="text-slate-400 group-hover:translate-x-1 transition-transform" aria-hidden="true">→</span>
                </div>
                <p className="text-xs sm:text-[13px] text-slate-600 dark:text-slate-400 leading-relaxed">
                  Complete Rationalised NCERT Ch 1–14 (Mechanics, Bulk Matter, Thermal, KTG, Oscillations &amp; Waves) with 14 labs.
                </p>
              </div>
            </button>

            {/* 3. Class X — Core Physics (CBSE Prism Refraction & Dispersion Toward Base) */}
            <button
              type="button"
              onClick={() => onNavigateStudy('X', 1)}
              className="h-full overflow-hidden rounded-2xl border border-slate-200/90 dark:border-slate-800 bg-white dark:bg-[#111827] hover:shadow-xl hover:shadow-teal-900/15 dark:hover:shadow-teal-950/50 hover:-translate-y-1 hover:border-teal-300/90 dark:hover:border-teal-500/50 transition-all duration-300 group text-left flex flex-col cursor-pointer"
            >
              <div className="h-48 relative overflow-hidden w-full bg-gradient-to-br from-[#042f2e] via-[#0c3547] to-[#08121f]">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0"
                  style={{
                    backgroundImage: 'radial-gradient(rgba(204,251,241,0.14) 1px, transparent 1px)',
                    backgroundSize: '24px 24px',
                  }}
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_20%_25%,rgba(45,212,191,0.34),transparent_60%)]"
                />
                <span
                  aria-hidden="true"
                  className="pointer-events-none select-none absolute -bottom-2.5 right-3 font-editorial font-semibold text-[82px] leading-none tracking-tighter text-white opacity-[0.08]"
                >
                  X
                </span>
                <svg
                  viewBox="0 0 360 192"
                  preserveAspectRatio="xMidYMid meet"
                  className="relative z-0 w-full h-full"
                  aria-hidden="true"
                >
                  <defs>
                    <linearGradient id={`${uid}-c10-glass`} x1="0" y1="0" x2="1" y2="1">
                      <stop offset="0%" stopColor="#99f6e4" stopOpacity="0.26" />
                      <stop offset="50%" stopColor="#0f172a" stopOpacity="0.58" />
                      <stop offset="100%" stopColor="#38bdf8" stopOpacity="0.2" />
                    </linearGradient>
                    <linearGradient id={`${uid}-c10-fan`} x1="0" y1="0" x2="1" y2="0">
                      <stop offset="0%" stopColor="#f8fafc" stopOpacity="0.46" />
                      <stop offset="100%" stopColor="#38bdf8" stopOpacity="0.12" />
                    </linearGradient>
                  </defs>
                  <g
                    className="transition-transform duration-500 ease-out group-hover:scale-105"
                    style={{ transformOrigin: '176px 104px' }}
                  >
                    {/* Incident White Ray from Bottom-Left Angled Upward + Mid-Segment Arrowhead */}
                    <line x1="18" y1="134" x2="134" y2="100.5" stroke="#f8fafc" strokeWidth="7" strokeOpacity="0.16" strokeLinecap="round" />
                    <line x1="18" y1="134" x2="134" y2="100.5" stroke="#f8fafc" strokeWidth="3" strokeLinecap="round" />
                    <polygon points={rayArrowPoints(18, 134, 134, 100.5, 0.56, 8.5, 3.8)} fill="#ffffff" />

                    {/* Internal Refracted Dispersion Fan Between Left & Right Glass Faces */}
                    <polygon points="134,100.5 205.5,99.6 215.5,117" fill={`url(#${uid}-c10-fan)`} />
                    <line x1="134" y1="100.5" x2="205.5" y2="99.6" stroke="#fca5a5" strokeWidth="1.5" strokeOpacity="0.82" />
                    <line x1="134" y1="100.5" x2="215.5" y2="117" stroke="#c4b5fd" strokeWidth="1.5" strokeOpacity="0.82" />

                    {/* Emergent ROYGBIV Spectrum (All Bending Cleanly Downward Toward Base: Red Top, Violet Bottom) */}
                    <line x1="205.5" y1="99.6" x2="346" y2="122" stroke="#ef4444" strokeWidth="2.8" strokeOpacity="0.96" />
                    <line x1="207.5" y1="103.1" x2="346" y2="131" stroke="#f97316" strokeWidth="2.6" strokeOpacity="0.95" />
                    <line x1="209.5" y1="106.5" x2="346" y2="140" stroke="#facc15" strokeWidth="2.6" strokeOpacity="0.95" />
                    <line x1="211.5" y1="110" x2="346" y2="149" stroke="#22c55e" strokeWidth="2.6" strokeOpacity="0.95" />
                    <line x1="213.5" y1="113.5" x2="346" y2="158" stroke="#38bdf8" strokeWidth="2.6" strokeOpacity="0.95" />
                    <line x1="215.5" y1="117" x2="346" y2="168" stroke="#8b5cf6" strokeWidth="2.8" strokeOpacity="0.96" />

                    {/* Directional Arrowheads on Boundary Emergent Rays (Red & Violet) */}
                    <polygon points={rayArrowPoints(205.5, 99.6, 346, 122, 0.72, 8, 3.6)} fill="#ef4444" />
                    <polygon points={rayArrowPoints(215.5, 117, 346, 168, 0.72, 8, 3.6)} fill="#a78bfa" />

                    {/* Equilateral Glass Prism + Rim Specular Highlights */}
                    <polygon points="170,38 102,156 238,156" fill={`url(#${uid}-c10-glass)`} stroke="#5eead4" strokeWidth="2" strokeLinejoin="round" />
                    <line x1="168" y1="45" x2="110" y2="150" stroke="#ffffff" strokeOpacity="0.28" strokeWidth="1.4" strokeLinecap="round" />
                    <line x1="170" y1="46" x2="226" y2="148" stroke="#99f6e4" strokeOpacity="0.32" strokeWidth="1" />
                  </g>
                </svg>
                <span className="absolute top-3.5 left-3 xl:left-3.5 z-10 inline-flex items-center gap-1.5 px-2 xl:px-2.5 py-1 rounded-full text-[9.5px] xl:text-[11px] font-bold uppercase tracking-wide whitespace-nowrap backdrop-blur-md bg-white/10 border border-white/15 text-slate-100">
                  <span className="w-1.5 h-1.5 rounded-full bg-teal-400 shrink-0" aria-hidden="true" />
                  4 Chapters &bull; Interactive Labs
                </span>
              </div>
              <div className="p-5 flex-1 flex flex-col space-y-2.5">
                <div className="flex items-center justify-between gap-2">
                  <h3 className="font-editorial font-medium text-xl text-slate-900 dark:text-white group-hover:text-teal-700 dark:group-hover:text-cyan-300 transition-colors">
                    Class X — Core Physics
                  </h3>
                  <span className="text-slate-400 group-hover:translate-x-1 transition-transform" aria-hidden="true">→</span>
                </div>
                <p className="text-xs sm:text-[13px] text-slate-600 dark:text-slate-400 leading-relaxed">
                  Light ray benches, V–I circuit labs, 3D Magnetism Explorer, editorial study notes &amp; CBQs.
                </p>
              </div>
            </button>

            {/* 4. Class IX — Exploration (Pendulum + Wave Mechanics & Gravitation Copy) */}
            <button
              type="button"
              onClick={() => onNavigateStudy('IX', 1)}
              className="h-full overflow-hidden rounded-2xl border border-slate-200/90 dark:border-slate-800 bg-white dark:bg-[#111827] hover:shadow-xl hover:shadow-rose-900/15 dark:hover:shadow-rose-950/50 hover:-translate-y-1 hover:border-rose-300/90 dark:hover:border-rose-500/50 transition-all duration-300 group text-left flex flex-col cursor-pointer"
            >
              <div className="h-48 relative overflow-hidden w-full bg-gradient-to-br from-[#3b0724] via-[#271033] to-[#0b0d19]">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0"
                  style={{
                    backgroundImage: 'radial-gradient(rgba(255,228,230,0.14) 1px, transparent 1px)',
                    backgroundSize: '24px 24px',
                  }}
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_72%_25%,rgba(244,63,94,0.32),transparent_62%)]"
                />
                <span
                  aria-hidden="true"
                  className="pointer-events-none select-none absolute -bottom-2.5 right-3 font-editorial font-semibold text-[82px] leading-none tracking-tighter text-white opacity-[0.08]"
                >
                  IX
                </span>
                <svg
                  viewBox="0 0 360 192"
                  preserveAspectRatio="xMidYMid meet"
                  className="relative z-0 w-full h-full"
                  aria-hidden="true"
                >
                  <defs>
                    <linearGradient id={`${uid}-c9-ribbon`} x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#fb7185" stopOpacity="0.32" />
                      <stop offset="100%" stopColor="#fb7185" stopOpacity="0.02" />
                    </linearGradient>
                  </defs>
                  <g
                    className="transition-transform duration-500 ease-out group-hover:scale-105"
                    style={{ transformOrigin: '180px 104px' }}
                  >
                    {/* Transverse Wave + Mean Line + Amplitude (A) & Wavelength (λ) Guide Ticks */}
                    <line x1="20" y1="112" x2="340" y2="112" stroke="#fda4af" strokeWidth="1" strokeOpacity="0.28" />
                    <path
                      d="M 20 112 Q 50 48 80 112 T 140 112 T 200 112 T 260 112 T 320 112"
                      fill={`url(#${uid}-c9-ribbon)`}
                    />
                    <path
                      d="M 20 112 Q 50 48 80 112 T 140 112 T 200 112 T 260 112 T 320 112"
                      fill="none"
                      stroke="#fb7185"
                      strokeWidth="2.3"
                    />
                    <path
                      d="M 20 112 Q 50 176 80 112 T 140 112 T 200 112 T 260 112 T 320 112"
                      fill="none"
                      stroke="#f472b6"
                      strokeWidth="1.6"
                      strokeDasharray="5 4"
                      opacity="0.68"
                    />

                    {/* Amplitude (A) Guide Tick at Crest 1 (x = 50) */}
                    <line x1="50" y1="80" x2="50" y2="112" stroke="#fecdd3" strokeWidth="1.2" strokeDasharray="2 2" />
                    <polygon points={rayArrowPoints(50, 110, 50, 80, 0.9, 5, 2.2)} fill="#fecdd3" />
                    <text x="43" y="99" textAnchor="end" fill="#ffe4e6" fontSize="9" fontWeight="700">
                      A
                    </text>

                    {/* Wavelength (λ) Guide Tick Between Crest 1 (x = 50) and Crest 2 (x = 170) */}
                    <line x1="50" y1="62" x2="50" y2="75" stroke="#fda4af" strokeWidth="1" opacity="0.7" />
                    <line x1="170" y1="62" x2="170" y2="75" stroke="#fda4af" strokeWidth="1" opacity="0.7" />
                    <line x1="50" y1="65" x2="170" y2="65" stroke="#fecdd3" strokeWidth="1.2" />
                    <polygon points={rayArrowPoints(170, 65, 50, 65, 0.95, 5.5, 2.4)} fill="#fecdd3" />
                    <polygon points={rayArrowPoints(50, 65, 170, 65, 0.95, 5.5, 2.4)} fill="#fecdd3" />
                    <rect x="102" y="57" width="16" height="14" rx="3" fill="#2a0d2e" opacity="0.85" />
                    <text x="110" y="67.5" textAnchor="middle" fill="#ffe4e6" fontSize="9.5" fontWeight="700">
                      &lambda;
                    </text>

                    {/* Wave Propagation Arrow along Equilibrium Axis */}
                    <line x1="22" y1="126" x2="72" y2="126" stroke="#fde047" strokeWidth="1.5" opacity="0.88" />
                    <polygon points={rayArrowPoints(22, 126, 72, 126, 0.9, 6.5, 2.9)} fill="#fde047" />

                    {/* Top Pivot Bracket & Equilibrium Vertical Dashed Line */}
                    <line x1="196" y1="36" x2="232" y2="36" stroke="#e2e8f0" strokeWidth="2.2" strokeLinecap="round" />
                    <line x1="202" y1="36" x2="206" y2="30" stroke="#94a3b8" strokeWidth="1.2" />
                    <line x1="210" y1="36" x2="214" y2="30" stroke="#94a3b8" strokeWidth="1.2" />
                    <line x1="218" y1="36" x2="222" y2="30" stroke="#94a3b8" strokeWidth="1.2" />
                    <line x1="226" y1="36" x2="230" y2="30" stroke="#94a3b8" strokeWidth="1.2" />
                    <line x1="214" y1="38" x2="214" y2="162" stroke="#cbd5e1" strokeWidth="1.2" strokeDasharray="3 3" opacity="0.62" />

                    {/* Curved Dashed Oscillation Arc with Bidirectional Arrows (↔) */}
                    <path d="M 176 140 A 108 108 0 0 0 252 140" fill="none" stroke="#fda4af" strokeWidth="1.35" strokeDasharray="3 3" opacity="0.82" />
                    <polygon points={rayArrowPoints(190, 145, 173, 138, 0.9, 5.5, 2.5)} fill="#fda4af" />
                    <polygon points={rayArrowPoints(238, 145, 255, 138, 0.9, 5.5, 2.5)} fill="#fda4af" />

                    {/* Pendulum Pivot Pin, String & Glowing Bob */}
                    <circle cx="214" cy="37" r="3" fill="#f8fafc" />
                    <line x1="214" y1="37" x2="250" y2="140" stroke="#e2e8f0" strokeWidth="1.6" />
                    <circle cx="250" cy="140" r="14" fill="#f43f5e" fillOpacity="0.28" />
                    <circle cx="250" cy="140" r="8.2" fill="#fb7185" stroke="#fff1f2" strokeWidth="1.5" />
                  </g>
                </svg>
                <span className="absolute top-3.5 left-3 xl:left-3.5 z-10 inline-flex items-center gap-1.5 px-2 xl:px-2.5 py-1 rounded-full text-[9.5px] xl:text-[11px] font-bold uppercase tracking-wide whitespace-nowrap backdrop-blur-md bg-white/10 border border-white/15 text-slate-100">
                  <span className="w-1.5 h-1.5 rounded-full bg-rose-400 shrink-0" aria-hidden="true" />
                  4 Chapters &bull; 4 Live Labs
                </span>
              </div>
              <div className="p-5 flex-1 flex flex-col space-y-2.5">
                <div className="flex items-center justify-between gap-2">
                  <h3 className="font-editorial font-medium text-xl text-slate-900 dark:text-white group-hover:text-rose-700 dark:group-hover:text-cyan-300 transition-colors">
                    Class IX — Exploration
                  </h3>
                  <span className="text-slate-400 group-hover:translate-x-1 transition-transform" aria-hidden="true">→</span>
                </div>
                <p className="text-xs sm:text-[13px] text-slate-600 dark:text-slate-400 leading-relaxed">
                  Motion, Forces, Gravitation, Work-Energy, and Sound Waves with 4 interactive labs.
                </p>
              </div>
            </button>
          </div>
        </section>

        {/* ==================== SECTION 2: ASYMMETRIC CURATED SPOTLIGHT & VISUAL STORIES BENTO ==================== */}
        <section aria-labelledby={`${uid}-curated-heading`} className="space-y-6">
          <div className="flex flex-wrap items-end justify-between gap-3 border-b border-slate-200/80 dark:border-slate-800/80 pb-4">
            <div>
              <p className="text-[11px] font-bold tracking-[0.14em] uppercase text-slate-500 dark:text-cyan-400">
                EDITOR&apos;S CURATION
              </p>
              <h2
                id={`${uid}-curated-heading`}
                className="font-editorial text-3xl sm:text-4xl font-medium tracking-tight text-slate-900 dark:text-white mt-1 scroll-mt-24"
              >
                Featured Exhibits &amp; Visual Stories
              </h2>
            </div>
            <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400">
              Flagship 3D laboratories paired with multi-slide visual narratives
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch gap-5">
            {/* Left Hero Plate: Cycling Interactive Featured Studio Spotlight */}
            <div className="group lg:col-span-7 relative min-h-[450px] sm:min-h-[430px] h-full rounded-2xl overflow-hidden border border-slate-200/90 dark:border-slate-800 bg-[#070B19] flex flex-col justify-between">
              {/* Full-Bleed Atmospheric Gradient + Subtle Dot Backdrop (No Boxes) */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 transition-transform duration-700 ease-out group-hover:scale-105"
              >
                <div
                  className="absolute inset-0 transition-all duration-500"
                  style={{
                    backgroundImage:
                      activeSpotlight.id === 'class12-lensmaker' && opticsMedium === 'water'
                        ? 'radial-gradient(circle_at_66%_40%,rgba(14,165,233,0.36),transparent_64%)'
                        : activeSpotlight.accentGradient,
                  }}
                />
                {/* Aquatic Immersion Tint Overlay when Water (n = 1.33) is selected */}
                <div
                  className={`absolute inset-0 bg-gradient-to-br from-sky-500/10 via-cyan-500/12 to-blue-900/20 transition-opacity duration-500 ${
                    activeSpotlight.id === 'class12-lensmaker' && opticsMedium === 'water'
                      ? 'opacity-100'
                      : 'opacity-0'
                  }`}
                />
                <svg viewBox="0 0 640 400" preserveAspectRatio="xMidYMid slice" className="w-full h-full opacity-95">
                  <defs>
                    <pattern id={`${uid}-sp-bg-dots`} width="28" height="28" patternUnits="userSpaceOnUse">
                      <circle
                        cx="2"
                        cy="2"
                        r="1"
                        fill={
                          activeSpotlight.id === 'class12-ydse'
                            ? '#34d399'
                            : activeSpotlight.id === 'magnetism'
                            ? '#818cf8'
                            : '#38bdf8'
                        }
                        opacity="0.16"
                      />
                    </pattern>
                    {activeSpotlight.id === 'class12-lensmaker' && (
                      <linearGradient id={`${uid}-sp-fluid`} x1="0" y1="0" x2="1" y2="0">
                        <stop offset="0%" stopColor="#0ea5e9" stopOpacity={opticsMedium === 'water' ? 0.08 : 0} />
                        <stop offset="35%" stopColor="#0ea5e9" stopOpacity={opticsMedium === 'water' ? 0.16 : 0.06} />
                        <stop offset="100%" stopColor="#0284c7" stopOpacity={opticsMedium === 'water' ? 0.22 : 0.1} />
                      </linearGradient>
                    )}
                  </defs>
                  <rect width="640" height="400" fill={`url(#${uid}-sp-bg-dots)`} />
                  {activeSpotlight.id === 'class12-lensmaker' && (
                    <rect
                      x="180"
                      y="0"
                      width="460"
                      height="400"
                      fill={`url(#${uid}-sp-fluid)`}
                      className="transition-all duration-500"
                    />
                  )}
                </svg>
              </div>

              {/* Upper-Canvas Physics Focal Illustration (Responsive Meet Framing Above Scrim on Desktop & Mobile) */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 top-16 sm:top-6 h-[37%] sm:h-[54%] px-3 sm:px-6 transition-transform duration-700 ease-out group-hover:scale-[1.03]"
              >
                {activeSpotlight.id === 'class12-lensmaker' && (
                  <svg viewBox="0 0 640 230" preserveAspectRatio="xMidYMid meet" className="w-full h-full opacity-95">
                    <defs>
                      <linearGradient id={`${uid}-sp-lens`} x1="0" y1="0" x2="1" y2="1">
                        <stop offset="0%" stopColor="#67e8f9" stopOpacity="0.5" />
                        <stop offset="50%" stopColor="#0284c7" stopOpacity="0.22" />
                        <stop offset="100%" stopColor="#38bdf8" stopOpacity="0.52" />
                      </linearGradient>
                      <linearGradient id={`${uid}-sp-chamber`} x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#38bdf8" stopOpacity="0.16" />
                        <stop offset="100%" stopColor="#0369a1" stopOpacity="0.06" />
                      </linearGradient>
                    </defs>

                    {/* Optional Water Immersion Chamber */}
                    <rect
                      x="148"
                      y="24"
                      width="468"
                      height="182"
                      rx="14"
                      fill={`url(#${uid}-sp-chamber)`}
                      stroke="#38bdf8"
                      strokeWidth="1.1"
                      style={{
                        opacity: opticsMedium === 'water' ? 0.9 : 0.16,
                        transition: prefersReducedMotion ? 'none' : 'opacity 450ms ease',
                      }}
                    />

                    {/* Dashed Principal Axis */}
                    <line x1="24" y1="115" x2="616" y2="115" stroke="#64748b" strokeWidth="1.5" strokeDasharray="6 5" />

                    {/* Vertical Dashed Principal Plane through Optical Center O */}
                    <line x1="200" y1="28" x2="200" y2="202" stroke="#94a3b8" strokeWidth="1.3" strokeDasharray="4 4" opacity="0.72" />

                    {/* Crisp Biconvex Glass Lens with Specular Rim Highlight */}
                    <path
                      d="M 200 38 Q 228 115 200 192 Q 172 115 200 38 Z"
                      fill={`url(#${uid}-sp-lens)`}
                      stroke="#67e8f9"
                      strokeWidth="2.2"
                    />
                    <path
                      d="M 195 47 Q 177 115 195 183"
                      fill="none"
                      stroke="#e0f2fe"
                      strokeWidth="1.4"
                      strokeLinecap="round"
                      opacity="0.75"
                    />

                    {/* Optical Center Dot & Label O */}
                    <circle cx="200" cy="115" r="3.4" fill="#e0f2fe" stroke="#0f172a" strokeWidth="1.1" />
                    <text x="187" y="131" textAnchor="end" fill="#cbd5e1" fontSize="11.5" fontWeight="700">
                      O
                    </text>

                    {/* Incoming Parallel Paraxial Rays (Gold #facc15) + Mid-Segment Directional Arrowheads */}
                    <line x1="34" y1="69" x2="200" y2="69" stroke="#facc15" strokeWidth="2.6" strokeLinecap="round" />
                    <line x1="34" y1="161" x2="200" y2="161" stroke="#facc15" strokeWidth="2.6" strokeLinecap="round" />
                    <polygon points={rayArrowPoints(34, 69, 200, 69, 0.52, 9.5, 4.3)} fill="#facc15" />
                    <polygon points={rayArrowPoints(34, 161, 200, 161, 0.52, 9.5, 4.3)} fill="#facc15" />

                    {/* Air Focus Path: Converges cleanly at F_air (f) = (292, 115) */}
                    <g
                      style={{
                        opacity: opticsMedium === 'air' ? 1 : 0.34,
                        transition: prefersReducedMotion ? 'none' : 'opacity 450ms ease',
                      }}
                    >
                      <line
                        x1="200"
                        y1="69"
                        x2="292"
                        y2="115"
                        stroke="#38bdf8"
                        strokeWidth={opticsMedium === 'air' ? 2.7 : 1.8}
                        strokeDasharray={opticsMedium === 'air' ? undefined : '5 4'}
                        strokeLinecap="round"
                      />
                      <line
                        x1="200"
                        y1="161"
                        x2="292"
                        y2="115"
                        stroke="#38bdf8"
                        strokeWidth={opticsMedium === 'air' ? 2.7 : 1.8}
                        strokeDasharray={opticsMedium === 'air' ? undefined : '5 4'}
                        strokeLinecap="round"
                      />
                      <polygon points={rayArrowPoints(200, 69, 292, 115, 0.52, 9, 4.1)} fill="#38bdf8" />
                      <polygon points={rayArrowPoints(200, 161, 292, 115, 0.52, 9, 4.1)} fill="#38bdf8" />
                      <circle
                        cx="292"
                        cy="115"
                        r={opticsMedium === 'air' ? 6 : 4.5}
                        fill="#38bdf8"
                        stroke="#ffffff"
                        strokeWidth={opticsMedium === 'air' ? 1.8 : 1.2}
                      />
                    </g>

                    {/* Water Focus Reference (Dashed Amber #f59e0b) -> Animated Active Water Rays to F'_water (4f) = (568, 115) */}
                    <g
                      style={{
                        opacity: opticsMedium === 'air' ? 0.72 : 1,
                        transition: prefersReducedMotion ? 'none' : 'opacity 450ms ease',
                      }}
                    >
                      <line
                        x1="200"
                        y1="69"
                        x2="568"
                        y2="115"
                        stroke="#f59e0b"
                        strokeWidth="1.9"
                        strokeDasharray="6 5"
                        strokeLinecap="round"
                      />
                      <line
                        x1="200"
                        y1="161"
                        x2="568"
                        y2="115"
                        stroke="#f59e0b"
                        strokeWidth="1.9"
                        strokeDasharray="6 5"
                        strokeLinecap="round"
                      />
                      <polygon points={rayArrowPoints(200, 69, 568, 115, 0.54, 8.8, 3.9)} fill="#f59e0b" />
                      <polygon points={rayArrowPoints(200, 161, 568, 115, 0.54, 8.8, 3.9)} fill="#f59e0b" />
                    </g>

                    {/* Animated Solid Cyan-Amber Active Beam when Water (n = 1.33) Mode is Selected */}
                    <g
                      style={{
                        opacity: opticsMedium === 'water' ? 1 : 0,
                        transition: prefersReducedMotion ? 'none' : 'opacity 320ms ease',
                      }}
                    >
                      <line
                        x1="200"
                        y1="69"
                        x2="568"
                        y2="115"
                        stroke="#38bdf8"
                        strokeWidth="2.8"
                        strokeLinecap="round"
                        strokeDasharray="375"
                        strokeDashoffset={opticsMedium === 'water' ? 0 : 375}
                        style={{
                          transition: prefersReducedMotion ? 'none' : 'stroke-dashoffset 520ms cubic-bezier(0.22, 1, 0.36, 1)',
                        }}
                      />
                      <line
                        x1="200"
                        y1="161"
                        x2="568"
                        y2="115"
                        stroke="#38bdf8"
                        strokeWidth="2.8"
                        strokeLinecap="round"
                        strokeDasharray="375"
                        strokeDashoffset={opticsMedium === 'water' ? 0 : 375}
                        style={{
                          transition: prefersReducedMotion ? 'none' : 'stroke-dashoffset 520ms cubic-bezier(0.22, 1, 0.36, 1)',
                        }}
                      />
                      <polygon points={rayArrowPoints(200, 69, 568, 115, 0.54, 9.5, 4.3)} fill="#38bdf8" />
                      <polygon points={rayArrowPoints(200, 161, 568, 115, 0.54, 9.5, 4.3)} fill="#38bdf8" />
                    </g>

                    {/* Water Focal Dot */}
                    <circle
                      cx="568"
                      cy="115"
                      r={opticsMedium === 'water' ? 6.5 : 5}
                      fill="#f59e0b"
                      stroke={opticsMedium === 'water' ? '#ffffff' : '#0f172a'}
                      strokeWidth={opticsMedium === 'water' ? 1.8 : 1.4}
                      style={{ transition: prefersReducedMotion ? 'none' : 'all 350ms ease' }}
                    />

                    {/* Crisp Focal Labels (SVG tspan subscripts, zero underscores, positioned clear of rays) */}
                    <line
                      x1="292"
                      y1="122"
                      x2="292"
                      y2="152"
                      stroke="#38bdf8"
                      strokeWidth="1"
                      strokeDasharray="2 2"
                      style={{ opacity: opticsMedium === 'air' ? 0.65 : 0.4, transition: 'opacity 350ms ease' }}
                    />
                    <text
                      x="292"
                      y="167"
                      textAnchor="middle"
                      fill="#38bdf8"
                      fontSize="12"
                      fontWeight="700"
                      style={{ opacity: opticsMedium === 'air' ? 1 : 0.72, transition: 'opacity 350ms ease' }}
                    >
                      F<tspan dy="3" fontSize="9.5">air</tspan>
                      <tspan dy="-3"> (f)</tspan>
                    </text>
                    <text
                      x="558"
                      y="145"
                      textAnchor="middle"
                      fill="#fbbf24"
                      fontSize="12"
                      fontWeight="700"
                      style={{ opacity: opticsMedium === 'water' ? 1 : 0.85, transition: 'opacity 350ms ease' }}
                    >
                      F&prime;<tspan dy="3" fontSize="9.5">water</tspan>
                      <tspan dy="-3"> (4f)</tspan>
                    </text>
                  </svg>
                )}

                {activeSpotlight.id === 'class12-ydse' && (
                  <svg viewBox="0 0 640 230" preserveAspectRatio="xMidYMid meet" className="w-full h-full opacity-95">
                    <defs>
                      <clipPath id={`${uid}-sp-ydse-clip`}>
                        <rect x="176" y="8" width="338" height="190" />
                      </clipPath>
                      <linearGradient id={`${uid}-sp-ydse-vfade`} x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="white" stopOpacity="0" />
                        <stop offset="16%" stopColor="white" stopOpacity="1" />
                        <stop offset="84%" stopColor="white" stopOpacity="1" />
                        <stop offset="100%" stopColor="white" stopOpacity="0" />
                      </linearGradient>
                      <mask id={`${uid}-sp-ydse-mask`}>
                        <rect x="176" y="8" width="338" height="190" fill={`url(#${uid}-sp-ydse-vfade)`} />
                      </mask>
                    </defs>

                    {/* Incident Plane Wavefronts + Directional Propagation Arrow */}
                    {[62, 92, 122].map((wx) => (
                      <line key={wx} x1={wx} y1="48" x2={wx} y2="178" stroke="#34d399" strokeWidth="2.1" opacity="0.52" />
                    ))}
                    <line x1="36" y1="113" x2="146" y2="113" stroke="#facc15" strokeWidth="2" opacity="0.9" />
                    <polygon points={rayArrowPoints(36, 113, 146, 113, 0.78, 9, 4)} fill="#facc15" />

                    {/* Slit Separation Marker (d) */}
                    <line x1="154" y1="80" x2="154" y2="146" stroke="#bae6fd" strokeWidth="1.5" />
                    <polygon points={rayArrowPoints(154, 146, 154, 80, 0.92, 6.5, 3.1)} fill="#bae6fd" />
                    <polygon points={rayArrowPoints(154, 80, 154, 146, 0.92, 6.5, 3.1)} fill="#bae6fd" />
                    <text x="142" y="102" textAnchor="end" fill="#e0f2fe" fontSize="11.5" fontWeight="700">
                      d
                    </text>

                    {/* Interference Wavelets + Ray Path Arrows */}
                    <g clipPath={`url(#${uid}-sp-ydse-clip)`} mask={`url(#${uid}-sp-ydse-mask)`}>
                      {[42, 84, 126, 168, 210, 252, 294].map((r, i) => (
                        <g key={r} opacity={0.62 - i * 0.06}>
                          <circle cx="176" cy="80" r={r} fill="none" stroke="#34d399" strokeWidth="1.7" />
                          <circle cx="176" cy="146" r={r} fill="none" stroke="#22d3ee" strokeWidth="1.7" />
                        </g>
                      ))}
                      <line x1="176" y1="80" x2="514" y2="78" stroke="#fde047" strokeWidth="2" strokeDasharray="6 5" />
                      <line x1="176" y1="146" x2="514" y2="78" stroke="#fde047" strokeWidth="2" strokeDasharray="6 5" />
                      <polygon points={rayArrowPoints(176, 80, 514, 78, 0.56, 8.5, 3.8)} fill="#fde047" />
                      <polygon points={rayArrowPoints(176, 146, 514, 78, 0.56, 8.5, 3.8)} fill="#fde047" />
                    </g>

                    {/* Double-Slit Screen Wall (S1 & S2) */}
                    <rect x="170" y="16" width="9" height="54" rx="3" fill="#475569" />
                    <rect x="170" y="90" width="9" height="46" rx="3" fill="#475569" />
                    <rect x="170" y="156" width="9" height="42" rx="3" fill="#475569" />
                    <text x="190" y="75" fill="#6ee7b7" fontSize="10.5" fontWeight="700">
                      S<tspan dy="2.5" fontSize="8">1</tspan>
                    </text>
                    <text x="190" y="160" fill="#67e8f9" fontSize="10.5" fontWeight="700">
                      S<tspan dy="2.5" fontSize="8">2</tspan>
                    </text>

                    {/* Fringes & Intensity Distribution Curve */}
                    {[38, 78, 114, 150, 190].map((fy) => (
                      <rect key={fy} x="514" y={fy - 10} width="12" height="20" rx="3" fill="#34d399" fillOpacity={fy === 114 ? 0.98 : 0.72} />
                    ))}
                    <path d="M 540 22 Q 590 38 540 58 Q 594 78 540 96 Q 598 114 540 132 Q 594 150 540 170 Q 590 186 540 202" fill="none" stroke="#6ee7b7" strokeWidth="2.3" />

                    {/* Fringe Width Indicator (β) */}
                    <line x1="598" y1="78" x2="612" y2="78" stroke="#bae6fd" strokeWidth="1.2" opacity="0.85" />
                    <line x1="598" y1="114" x2="612" y2="114" stroke="#bae6fd" strokeWidth="1.2" opacity="0.85" />
                    <line x1="607" y1="78" x2="607" y2="114" stroke="#bae6fd" strokeWidth="1.5" />
                    <polygon points={rayArrowPoints(607, 114, 607, 78, 0.88, 6, 2.8)} fill="#bae6fd" />
                    <polygon points={rayArrowPoints(607, 78, 607, 114, 0.88, 6, 2.8)} fill="#bae6fd" />
                    <text x="617" y="100" fill="#6ee7b7" fontSize="12" fontWeight="700">
                      &beta;
                    </text>

                    {/* Screen Distance Marker (D) */}
                    <line x1="176" y1="214" x2="514" y2="214" stroke="#94a3b8" strokeWidth="1.4" />
                    <polygon points={rayArrowPoints(514, 214, 176, 214, 0.97, 7, 3.2)} fill="#94a3b8" />
                    <polygon points={rayArrowPoints(176, 214, 514, 214, 0.97, 7, 3.2)} fill="#94a3b8" />
                    <rect x="334" y="205" width="22" height="16" rx="4" fill="#070B19" />
                    <text x="345" y="217" textAnchor="middle" fill="#cbd5e1" fontSize="11.5" fontWeight="700">
                      D
                    </text>
                  </svg>
                )}

                {activeSpotlight.id === 'magnetism' && (
                  <svg viewBox="0 0 640 246" preserveAspectRatio="xMidYMid meet" className="w-full h-full opacity-95">
                    <defs>
                      <linearGradient id={`${uid}-sp-cu`} x1="0" y1="1" x2="0" y2="0">
                        <stop offset="0%" stopColor="#d97706" />
                        <stop offset="50%" stopColor="#fde047" />
                        <stop offset="100%" stopColor="#f59e0b" />
                      </linearGradient>
                    </defs>

                    {/* Closed Magnetic Field Loops (Outside N->S left-to-right, Core S->N right-to-left via Right-Hand Rule) */}
                    <path d="M 450 105 L 210 105 C 70 105, 80 14, 330 14 C 580 14, 590 105, 450 105 Z" fill="none" stroke="#38bdf8" strokeWidth="2.1" opacity="0.62" strokeDasharray="10 10" />
                    <path d="M 450 105 L 210 105 C 120 105, 130 42, 330 42 C 530 42, 540 105, 450 105 Z" fill="none" stroke="#67e8f9" strokeWidth="2.3" opacity="0.82" />
                    <path d="M 450 141 L 210 141 C 120 141, 130 204, 330 204 C 530 204, 540 141, 450 141 Z" fill="none" stroke="#67e8f9" strokeWidth="2.3" opacity="0.82" />
                    <path d="M 450 141 L 210 141 C 70 141, 80 232, 330 232 C 580 232, 590 141, 450 141 Z" fill="none" stroke="#38bdf8" strokeWidth="2.1" opacity="0.62" strokeDasharray="10 10" />

                    {/* External Field B Directional Arrows (N -> S rightward along outer loops) */}
                    <polygon points={rayArrowPoints(312, 14, 348, 14, 0.5, 9, 4.1)} fill="#38bdf8" />
                    <polygon points={rayArrowPoints(312, 42, 348, 42, 0.5, 9, 4.1)} fill="#67e8f9" />
                    <polygon points={rayArrowPoints(312, 204, 348, 204, 0.5, 9, 4.1)} fill="#67e8f9" />
                    <polygon points={rayArrowPoints(312, 232, 348, 232, 0.5, 9, 4.1)} fill="#38bdf8" />
                    <text x="358" y="34" fill="#67e8f9" fontSize="11.5" fontWeight="800">
                      B
                    </text>

                    {/* Axial Field Line (S -> N leftward inside core & emerging from N) */}
                    <line x1="56" y1="123" x2="594" y2="123" stroke="#7dd3fc" strokeWidth="2.3" strokeDasharray="10 10" />
                    <polygon points={rayArrowPoints(130, 123, 86, 123, 0.5, 9.5, 4.2)} fill="#7dd3fc" />
                    <polygon points={rayArrowPoints(572, 123, 524, 123, 0.5, 9.5, 4.2)} fill="#7dd3fc" />

                    {/* Back Copper Turns (Subtle depth) */}
                    {[0, 1, 2, 3, 4, 5].map((i) => {
                      const x0 = 212 + i * 39;
                      return (
                        <path
                          key={`back-${i}`}
                          d={`M ${x0 + 18} 82 C ${x0 + 28} 96, ${x0 + 34} 135, ${x0 + 39} 162`}
                          fill="none"
                          stroke="#92400e"
                          strokeWidth="4.2"
                          strokeLinecap="round"
                          opacity="0.65"
                        />
                      );
                    })}

                    {/* Front Copper Turns + Upward Current-Direction Arrows (I) */}
                    {[0, 1, 2, 3, 4, 5].map((i) => {
                      const x0 = 212 + i * 39;
                      return (
                        <g key={i}>
                          <path
                            d={`M ${x0} 162 C ${x0 - 2} 135, ${x0 + 8} 95, ${x0 + 18} 82`}
                            fill="none"
                            stroke={`url(#${uid}-sp-cu)`}
                            strokeWidth="5.2"
                            strokeLinecap="round"
                          />
                          {(i === 1 || i === 3 || i === 5) && (
                            <polygon
                              points={rayArrowPoints(x0 - 1, 140, x0 + 9, 102, 0.52, 8.5, 4)}
                              fill="#fef08a"
                            />
                          )}
                        </g>
                      );
                    })}
                    <text x="275" y="176" fill="#fde047" fontSize="11" fontWeight="700">
                      I (front &uarr;)
                    </text>

                    {/* North (N) and South (S) Pole Markers */}
                    <circle cx="192" cy="123" r="15" fill="#e11d48" stroke="#fecdd3" strokeWidth="2" />
                    <text x="192" y="128" textAnchor="middle" fill="#ffffff" fontSize="14" fontWeight="800">
                      N
                    </text>
                    <circle cx="466" cy="123" r="15" fill="#0284c7" stroke="#bae6fd" strokeWidth="2" />
                    <text x="466" y="128" textAnchor="middle" fill="#ffffff" fontSize="14" fontWeight="800">
                      S
                    </text>
                  </svg>
                )}
              </div>

              {/* Smooth Multi-Stop Bottom Scrim for Crisp Headline & Button Contrast */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 h-[76%] bg-gradient-to-t from-[#070B14] via-[#070B14]/75 to-transparent"
              />

              {/* Top Frosted Pill Row + Medium Toggle (for Lens Maker Exhibit) */}
              <div className="relative z-20 p-6 sm:p-8 flex flex-wrap items-center justify-between gap-2">
                <span className="inline-flex items-center px-3 py-1 rounded-full text-[10px] font-bold tracking-[0.14em] uppercase backdrop-blur-md bg-white/10 border border-white/20 text-cyan-200">
                  {activeSpotlight.kicker}
                </span>

                {activeSpotlight.id === 'class12-lensmaker' && (
                  <div
                    role="group"
                    aria-label="Lens immersion medium toggle"
                    onClick={(e) => e.stopPropagation()}
                    className="inline-flex items-center gap-0.5 p-0.5 rounded-full backdrop-blur-md bg-slate-900/75 border border-white/15 shadow-sm pointer-events-auto"
                  >
                    <button
                      type="button"
                      id="spotlight-medium-air-btn"
                      onClick={(e) => {
                        e.stopPropagation();
                        setOpticsMedium('air');
                      }}
                      aria-pressed={opticsMedium === 'air'}
                      className={`px-2.5 py-1 rounded-full text-[10px] sm:text-[11px] font-semibold transition-all cursor-pointer ${
                        opticsMedium === 'air'
                          ? 'bg-cyan-400 text-slate-950 shadow-2xs'
                          : 'text-slate-200 hover:text-white hover:bg-white/10'
                      }`}
                    >
                      Air &middot; n = 1.00
                    </button>
                    <button
                      type="button"
                      id="spotlight-medium-water-btn"
                      onClick={(e) => {
                        e.stopPropagation();
                        setOpticsMedium('water');
                      }}
                      aria-pressed={opticsMedium === 'water'}
                      className={`px-2.5 py-1 rounded-full text-[10px] sm:text-[11px] font-semibold transition-all cursor-pointer ${
                        opticsMedium === 'water'
                          ? 'bg-sky-300 text-slate-950 shadow-2xs'
                          : 'text-slate-200 hover:text-white hover:bg-white/10'
                      }`}
                    >
                      Water &middot; n = 1.33
                    </button>
                  </div>
                )}
              </div>

              {/* Bottom Hero Editorial Copy + Primary CTA + Flagship Slide Selector */}
              <div className="relative z-10 p-6 sm:p-8 pt-12 mt-auto space-y-4">
                <div className="space-y-2 max-w-xl">
                  <h3 className="font-editorial text-2xl sm:text-3xl font-medium text-white leading-tight">
                    {activeSpotlight.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-200/90 leading-relaxed">
                    {activeSpotlight.hook}
                  </p>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                  <button
                    type="button"
                    onClick={() => openQuickLab(activeSpotlight.id)}
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-xs sm:text-sm font-bold bg-white text-slate-950 hover:bg-cyan-300 shadow-lg transition-colors cursor-pointer"
                  >
                    <span>Launch Interactive Studio</span>
                    <span aria-hidden="true">→</span>
                  </button>

                  <div
                    role="group"
                    aria-label="Select featured spotlight studio"
                    className="inline-flex flex-wrap items-center gap-1 p-1 rounded-full backdrop-blur-md bg-white/10 border border-white/15"
                  >
                    {SPOTLIGHT_SLIDES.map((slide) => {
                      const active = slide.id === activeSpotlight.id;
                      return (
                        <button
                          key={slide.id}
                          type="button"
                          onClick={() => setActiveSpotlightId(slide.id)}
                          aria-pressed={active}
                          className={`px-3 py-1 rounded-full text-[11px] font-bold transition-all cursor-pointer ${
                            active
                              ? 'bg-white text-slate-950 shadow-xs'
                              : 'text-slate-200 hover:text-white hover:bg-white/10'
                          }`}
                        >
                          {slide.selectorLabel}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>

            {/* Right Curated Stack: All 3 Visual Physics Stories (Equal-Height Alignment) */}
            <div className="lg:col-span-5 h-full flex flex-col justify-between gap-4">
              {/* Story 1: From Oersted to Electromagnets */}
              <button
                type="button"
                onClick={() => setActiveStoryId('oersted')}
                className="group flex-1 rounded-2xl border border-slate-200/90 dark:border-slate-800 bg-white dark:bg-[#111827] hover:border-amber-300/90 dark:hover:border-amber-700/70 hover:shadow-lg hover:shadow-amber-900/10 hover:-translate-y-0.5 transition-all duration-300 p-3.5 sm:p-4 flex items-center gap-4 text-left cursor-pointer"
              >
                <div className="w-[76px] h-[76px] rounded-xl overflow-hidden shrink-0 bg-[#050814] border border-slate-800/50 relative">
                  <svg viewBox="0 0 152 152" preserveAspectRatio="xMidYMid meet" className="w-full h-full transition-transform duration-500 ease-out group-hover:scale-105" aria-hidden="true">
                    <defs>
                      <linearGradient id={`${uid}-poster1-bg`} x1="0" y1="0" x2="0.4" y2="1">
                        <stop offset="0%" stopColor="#082f49" />
                        <stop offset="100%" stopColor="#050814" />
                      </linearGradient>
                      <linearGradient id={`${uid}-poster1-copper`} x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#f59e0b" />
                        <stop offset="50%" stopColor="#fde047" />
                        <stop offset="100%" stopColor="#b45309" />
                      </linearGradient>
                    </defs>
                    <rect width="152" height="152" fill={`url(#${uid}-poster1-bg)`} />

                    {/* Dashed External Magnetic Field Loop (N -> S) */}
                    <path d="M 118 48 C 118 14, 34 14, 34 48" fill="none" stroke="#38bdf8" strokeWidth="1.8" strokeDasharray="4 4" />
                    <polygon points={rayArrowPoints(64, 22, 92, 22, 0.5, 7, 3.3)} fill="#38bdf8" />
                    <line x1="16" y1="48" x2="136" y2="48" stroke="#38bdf8" strokeWidth="1.4" strokeDasharray="3 3" opacity="0.6" />
                    <polygon points={rayArrowPoints(134, 48, 120, 48, 0.5, 6.5, 3)} fill="#38bdf8" />
                    <polygon points={rayArrowPoints(32, 48, 16, 48, 0.5, 6.5, 3)} fill="#38bdf8" />

                    {/* Soft-Iron Core */}
                    <rect x="30" y="40" width="92" height="16" rx="5" fill="#1e293b" stroke="#64748b" strokeWidth="1.2" />

                    {/* Copper Solenoid Coils + Upward Current Arrows (↑ on Front Turns -> Left = N) */}
                    {[46, 59, 72, 85, 98, 111].map((cxTurn, idx) => (
                      <g key={cxTurn}>
                        <path d={`M ${cxTurn} 59 C ${cxTurn - 2} 50, ${cxTurn + 2} 41, ${cxTurn + 4} 37`} fill="none" stroke={`url(#${uid}-poster1-copper)`} strokeWidth="3.2" strokeLinecap="round" />
                        {idx % 2 === 1 && (
                          <polygon points={rayArrowPoints(cxTurn, 56, cxTurn + 4, 38, 0.55, 5.8, 2.8)} fill="#fef08a" />
                        )}
                      </g>
                    ))}

                    {/* N & S Pole Labels */}
                    <text x="20" y="40" textAnchor="middle" fill="#fda4af" fontSize="10" fontWeight="800">
                      N
                    </text>
                    <text x="132" y="40" textAnchor="middle" fill="#7dd3fc" fontSize="10" fontWeight="800">
                      S
                    </text>

                    {/* Deflected Compass Below + Curved Deflection Arrow */}
                    <circle cx="76" cy="108" r="24" fill="#070d1f" stroke="#38bdf8" strokeWidth="1.6" />
                    <g transform="translate(76 108) rotate(32)">
                      <polygon points="0,-17 5,0 -5,0" fill="#f43f5e" />
                      <polygon points="0,17 5,0 -5,0" fill="#38bdf8" />
                      <circle cx="0" cy="0" r="2.2" fill="#ffffff" />
                    </g>
                    <path d="M 96 86 Q 112 96 106 116" fill="none" stroke="#fbbf24" strokeWidth="1.6" strokeLinecap="round" />
                    <polygon points={rayArrowPoints(108, 108, 105, 118, 0.7, 6, 2.8)} fill="#fbbf24" />
                  </svg>
                </div>
                <div className="min-w-0 flex-1 space-y-1.5">
                  <span className="inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-bold tracking-wider uppercase bg-amber-50 dark:bg-amber-950/60 text-amber-800 dark:text-amber-300 border border-amber-200/70 dark:border-amber-800/60">
                    Class X &bull; Magnetism &bull; 3 Slides
                  </span>
                  <h3 className="font-editorial font-medium text-lg text-slate-900 dark:text-white leading-snug group-hover:text-amber-700 dark:group-hover:text-amber-300 transition-colors">
                    From Oersted to Electromagnets
                  </h3>
                  <p className="text-xs text-slate-600 dark:text-slate-400 line-clamp-1">
                    Watch a wire deflection evolve into a tightly wound soft-iron electromagnet.
                  </p>
                  <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-amber-700 dark:text-amber-300">
                    Read Story{' '}
                    <span className="inline-block transition-transform duration-300 group-hover:translate-x-[3px]" aria-hidden="true">
                      →
                    </span>
                  </span>
                </div>
              </button>

              {/* Story 2: Why the Sky Burns Blue */}
              <button
                type="button"
                onClick={() => setActiveStoryId('sky')}
                className="group flex-1 rounded-2xl border border-slate-200/90 dark:border-slate-800 bg-white dark:bg-[#111827] hover:border-sky-300/90 dark:hover:border-sky-700/70 hover:shadow-lg hover:shadow-sky-900/10 hover:-translate-y-0.5 transition-all duration-300 p-3.5 sm:p-4 flex items-center gap-4 text-left cursor-pointer"
              >
                <div className="w-[76px] h-[76px] rounded-xl overflow-hidden shrink-0 bg-[#050814] border border-slate-800/50 relative">
                  <svg viewBox="0 0 152 152" preserveAspectRatio="xMidYMid meet" className="w-full h-full transition-transform duration-500 ease-out group-hover:scale-105" aria-hidden="true">
                    <defs>
                      <linearGradient id={`${uid}-poster2-bg`} x1="0" y1="0" x2="0.2" y2="1">
                        <stop offset="0%" stopColor="#0f172a" />
                        <stop offset="55%" stopColor="#075985" />
                        <stop offset="100%" stopColor="#7c2d12" />
                      </linearGradient>
                      <radialGradient id={`${uid}-poster2-sun`} cx="50%" cy="50%" r="50%">
                        <stop offset="0%" stopColor="#fef08a" />
                        <stop offset="70%" stopColor="#fde047" />
                        <stop offset="100%" stopColor="#f59e0b" />
                      </radialGradient>
                    </defs>
                    <rect width="152" height="152" fill={`url(#${uid}-poster2-bg)`} />

                    {/* Glowing Yellow Sun on Left */}
                    <circle cx="22" cy="76" r="18" fill="#fde047" opacity="0.2" />
                    <circle cx="22" cy="76" r="13" fill={`url(#${uid}-poster2-sun)`} />

                    {/* Incoming Parallel Sunlight Rays + Arrowheads */}
                    <line x1="36" y1="68" x2="64" y2="68" stroke="#fef9c3" strokeWidth="2.1" strokeLinecap="round" />
                    <line x1="36" y1="84" x2="64" y2="84" stroke="#fef9c3" strokeWidth="2.1" strokeLinecap="round" />
                    <polygon points={rayArrowPoints(36, 68, 64, 68, 0.56, 6.2, 2.8)} fill="#fef9c3" />
                    <polygon points={rayArrowPoints(36, 84, 64, 84, 0.56, 6.2, 2.8)} fill="#fef9c3" />

                    {/* Central Air Molecule */}
                    <circle cx="74" cy="76" r="7.5" fill="#0f172a" stroke="#7dd3fc" strokeWidth="2" />

                    {/* Short Scattered Blue Rays Radiating Up & Down (I ∝ 1/λ⁴) */}
                    <line x1="74" y1="67" x2="94" y2="28" stroke="#38bdf8" strokeWidth="2" strokeLinecap="round" />
                    <polygon points={rayArrowPoints(74, 67, 94, 28, 0.78, 6.5, 3)} fill="#38bdf8" />
                    <line x1="69" y1="67" x2="54" y2="34" stroke="#38bdf8" strokeWidth="1.9" strokeLinecap="round" />
                    <polygon points={rayArrowPoints(69, 67, 54, 34, 0.78, 6, 2.8)} fill="#38bdf8" />
                    <line x1="74" y1="85" x2="94" y2="124" stroke="#38bdf8" strokeWidth="2" strokeLinecap="round" />
                    <polygon points={rayArrowPoints(74, 85, 94, 124, 0.78, 6.5, 3)} fill="#38bdf8" />
                    <line x1="69" y1="85" x2="54" y2="118" stroke="#38bdf8" strokeWidth="1.9" strokeLinecap="round" />
                    <polygon points={rayArrowPoints(69, 85, 54, 118, 0.78, 6, 2.8)} fill="#38bdf8" />

                    <text x="122" y="24" textAnchor="middle" fill="#bae6fd" fontSize="9.5" fontWeight="700">
                      I&prop;1/&lambda;<tspan dy="-3" fontSize="7.5">4</tspan>
                    </text>

                    {/* Longer Transmitted Orange-Red Ray Straight Ahead */}
                    <line x1="83" y1="76" x2="142" y2="76" stroke="#fb923c" strokeWidth="2.6" strokeLinecap="round" />
                    <polygon points={rayArrowPoints(83, 76, 142, 76, 0.82, 7.5, 3.5)} fill="#fb923c" />
                  </svg>
                </div>
                <div className="min-w-0 flex-1 space-y-1.5">
                  <span className="inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-bold tracking-wider uppercase bg-sky-50 dark:bg-sky-950/60 text-sky-800 dark:text-sky-300 border border-sky-200/70 dark:border-sky-800/60">
                    Class X &bull; Optics &amp; Sky &bull; 3 Slides
                  </span>
                  <h3 className="font-editorial font-medium text-lg text-slate-900 dark:text-white leading-snug group-hover:text-sky-700 dark:group-hover:text-sky-300 transition-colors">
                    Why the Sky Burns Blue
                  </h3>
                  <p className="text-xs text-slate-600 dark:text-slate-400 line-clamp-1">
                    Rayleigh 1/λ⁴ scattering, Tyndall cones &amp; red sunset beacons.
                  </p>
                  <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-sky-700 dark:text-sky-300">
                    Read Story{' '}
                    <span className="inline-block transition-transform duration-300 group-hover:translate-x-[3px]" aria-hidden="true">
                      →
                    </span>
                  </span>
                </div>
              </button>

              {/* Story 3: Anatomy of a Refracting Telescope */}
              <button
                type="button"
                onClick={() => setActiveStoryId('telescope')}
                className="group flex-1 rounded-2xl border border-slate-200/90 dark:border-slate-800 bg-white dark:bg-[#111827] hover:border-indigo-300/90 dark:hover:border-indigo-700/70 hover:shadow-lg hover:shadow-indigo-900/10 hover:-translate-y-0.5 transition-all duration-300 p-3.5 sm:p-4 flex items-center gap-4 text-left cursor-pointer"
              >
                <div className="w-[76px] h-[76px] rounded-xl overflow-hidden shrink-0 bg-[#050814] border border-slate-800/50 relative">
                  <svg viewBox="0 0 152 152" preserveAspectRatio="xMidYMid meet" className="w-full h-full transition-transform duration-500 ease-out group-hover:scale-105" aria-hidden="true">
                    <defs>
                      <linearGradient id={`${uid}-poster3-bg`} x1="0" y1="0" x2="0.3" y2="1">
                        <stop offset="0%" stopColor="#1e1038" />
                        <stop offset="100%" stopColor="#050814" />
                      </linearGradient>
                    </defs>
                    <rect width="152" height="152" fill={`url(#${uid}-poster3-bg)`} />

                    {/* Shared Optical Axis & Common Focal Plane Marker (F_o / F_e) */}
                    <line x1="6" y1="76" x2="148" y2="76" stroke="#64748b" strokeWidth="1.2" strokeDasharray="4 4" />
                    <line x1="98" y1="62" x2="98" y2="94" stroke="#94a3b8" strokeWidth="1.1" strokeDasharray="2 2" />
                    <text x="98" y="55" textAnchor="middle" fill="#cbd5e1" fontSize="8.5" fontWeight="700">
                      F<tspan dy="1.8" fontSize="6.5">o</tspan>
                      <tspan dy="-1.8">/F</tspan>
                      <tspan dy="1.8" fontSize="6.5">e</tspan>
                    </text>

                    {/* Large-Aperture Objective (left, f_o) & Smaller-Aperture Eyepiece (right, f_e) */}
                    <path d="M 30 22 Q 40 76 30 130 Q 20 76 30 22 Z" fill="#38bdf8" fillOpacity="0.28" stroke="#38bdf8" strokeWidth="1.8" />
                    <path d="M 122 44 Q 129 76 122 108 Q 115 76 122 44 Z" fill="#a78bfa" fillOpacity="0.3" stroke="#a78bfa" strokeWidth="1.8" />

                    {/* 3 Parallel Starlight Rays -> Converge at Focal Plane B'(98,88) -> Emerge Parallel */}
                    <polyline points="8,41 30,45 98,88 122,103.2 146,91.2" fill="none" stroke="#fbbf24" strokeWidth="1.7" strokeLinejoin="round" />
                    <polyline points="8,72.1 30,76 98,88 122,92.2 146,80.2" fill="none" stroke="#fde047" strokeWidth="1.7" strokeLinejoin="round" />
                    <polyline points="8,96.1 30,100 98,88 122,83.8 146,71.8" fill="none" stroke="#c4b5fd" strokeWidth="1.7" strokeLinejoin="round" />

                    {/* Directional Arrowheads on Incoming & Emerging Parallel Beams */}
                    <polygon points={rayArrowPoints(8, 41, 30, 45, 0.52, 5.2, 2.3)} fill="#fbbf24" />
                    <polygon points={rayArrowPoints(8, 72.1, 30, 76, 0.52, 5.2, 2.3)} fill="#fde047" />
                    <polygon points={rayArrowPoints(8, 96.1, 30, 100, 0.52, 5.2, 2.3)} fill="#c4b5fd" />
                    <polygon points={rayArrowPoints(122, 103.2, 146, 91.2, 0.62, 5.2, 2.3)} fill="#fbbf24" />
                    <polygon points={rayArrowPoints(122, 92.2, 146, 80.2, 0.62, 5.2, 2.3)} fill="#fde047" />
                    <polygon points={rayArrowPoints(122, 83.8, 146, 71.8, 0.62, 5.2, 2.3)} fill="#c4b5fd" />

                    {/* Intermediate Inverted Image & Lens Labels */}
                    <line x1="98" y1="76" x2="98" y2="88" stroke="#fda4af" strokeWidth="1.8" />
                    <circle cx="98" cy="88" r="2.2" fill="#fda4af" />
                    <text x="30" y="143" textAnchor="middle" fill="#7dd3fc" fontSize="9.5" fontWeight="700">
                      f<tspan dy="2" fontSize="7">o</tspan>
                    </text>
                    <text x="122" y="122" textAnchor="middle" fill="#c4b5fd" fontSize="9.5" fontWeight="700">
                      f<tspan dy="2" fontSize="7">e</tspan>
                    </text>
                  </svg>
                </div>
                <div className="min-w-0 flex-1 space-y-1.5">
                  <span className="inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-bold tracking-wider uppercase bg-violet-50 dark:bg-violet-950/60 text-violet-800 dark:text-violet-300 border border-violet-200/70 dark:border-violet-800/60">
                    Class XII &bull; Ray Optics &bull; 3 Slides
                  </span>
                  <h3 className="font-editorial font-medium text-lg text-slate-900 dark:text-white leading-snug group-hover:text-indigo-700 dark:group-hover:text-indigo-300 transition-colors">
                    Anatomy of a Refracting Telescope
                  </h3>
                  <p className="text-xs text-slate-600 dark:text-slate-400 line-clamp-1">
                    Trace starlight through large-aperture optics to normal adjustment.
                  </p>
                  <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-indigo-700 dark:text-indigo-300">
                    Read Story{' '}
                    <span className="inline-block transition-transform duration-300 group-hover:translate-x-[3px]" aria-hidden="true">
                      →
                    </span>
                  </span>
                </div>
              </button>
            </div>
          </div>

          {/* Interactive Numericals Practice Callout Strip directly beneath Featured Exhibits */}
          <div
            id="explore-interactive-practice-strip"
            aria-label="Interactive Numericals Practice"
            className="rounded-2xl border border-slate-200/90 dark:border-slate-800 border-l-[3px] border-l-blue-600 dark:border-l-cyan-400 bg-white dark:bg-[#111827] px-5 py-4 sm:px-6 sm:py-5 shadow-2xs flex flex-col lg:flex-row lg:items-center justify-between gap-4"
          >
            <div className="min-w-0 space-y-1.5">
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider bg-blue-50 dark:bg-cyan-950/65 text-blue-700 dark:text-cyan-300 border border-blue-200/80 dark:border-cyan-800/70">
                  <span className="h-1.5 w-1.5 rounded-full bg-blue-600 dark:bg-cyan-400 animate-pulse" aria-hidden="true" />
                  Interactive Numericals Practice
                </span>
                <span className="text-[11px] font-semibold text-slate-500 dark:text-slate-400">
                  Class XII &bull; CBSE Code 042 &bull; NCERT Sign Convention
                </span>
              </div>
              <h3 className="font-editorial font-medium text-xl sm:text-2xl text-slate-900 dark:text-white leading-snug">
                Chapter 9: Ray Optics &mdash; 10 Live Ray-Tracing Problems
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed max-w-3xl">
                Solve board numericals alongside live SVG simulators for Lens Maker immersion, liquid-lens combinations, separated lens systems, doublets, prism minimum deviation, and TIR.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <div className="hidden xl:flex items-center gap-1.5 text-[11px] font-medium text-slate-500 dark:text-slate-400">
                <span className="px-2 py-0.5 rounded-md bg-slate-100 dark:bg-slate-800/80 border border-slate-200/80 dark:border-slate-700">
                  Lens Maker
                </span>
                <span className="px-2 py-0.5 rounded-md bg-slate-100 dark:bg-slate-800/80 border border-slate-200/80 dark:border-slate-700">
                  3-Lens Combos
                </span>
                <span className="px-2 py-0.5 rounded-md bg-slate-100 dark:bg-slate-800/80 border border-slate-200/80 dark:border-slate-700">
                  Prism &amp; TIR
                </span>
              </div>
              <button
                type="button"
                id="explore-practice-ray-optics-btn"
                onClick={onOpenRayOpticsPractice}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-xs sm:text-sm font-bold bg-blue-600 hover:bg-blue-700 dark:bg-cyan-400 dark:hover:bg-cyan-300 text-white dark:text-slate-950 shadow-sm transition-colors cursor-pointer whitespace-nowrap"
              >
                <span>Practice Now</span>
                <span aria-hidden="true">→</span>
              </button>
            </div>
          </div>
        </section>

        {/* ==================== SECTION 3: HORIZONTAL GALLERY RAIL — INTERACTIVE EXPERIMENTS & 3D STUDIOS ==================== */}
        <section aria-labelledby={`${uid}-labs-heading`} className="space-y-5">
          <div className="flex flex-wrap items-end justify-between gap-4 border-b border-slate-200/80 dark:border-slate-800/80 pb-4">
            <div>
              <p className="text-[11px] font-bold tracking-[0.14em] uppercase text-slate-500 dark:text-cyan-400">
                HANDS-ON SIMULATION SUITE
              </p>
              <h2
                id={`${uid}-labs-heading`}
                className="font-editorial text-3xl sm:text-4xl font-medium tracking-tight text-slate-900 dark:text-white mt-1 scroll-mt-24"
              >
                Interactive Experiments &amp; 3D Studios
              </h2>
            </div>

            {/* Grade Filter Pills + Gallery Rail / Grid Toggle + Rail Scroll Arrows */}
            <div className="flex flex-wrap items-center gap-2.5">
              <div className="flex flex-wrap items-center gap-1.5" role="group" aria-label="Filter interactive studios by class">
                {[
                  { id: 'all' as const, label: 'All (15)' },
                  { id: 'XII' as const, label: 'Class XII (3)' },
                  { id: 'XI' as const, label: 'Class XI (4)' },
                  { id: 'X' as const, label: 'Class X (3)' },
                  { id: 'IX' as const, label: 'Class IX (4)' },
                ].map((pill) => {
                  const active = studioFilter === pill.id;
                  return (
                    <button
                      key={pill.id}
                      type="button"
                      onClick={() => setStudioFilter(pill.id)}
                      aria-pressed={active}
                      className={`px-3 py-1.5 rounded-full text-xs font-bold border transition-all cursor-pointer ${
                        active
                          ? 'bg-slate-900 dark:bg-cyan-400 text-white dark:text-slate-950 border-slate-900 dark:border-cyan-400'
                          : 'bg-white dark:bg-[#111827] text-slate-600 dark:text-slate-300 border-slate-200 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700 hover:text-slate-900 dark:hover:text-white'
                      }`}
                    >
                      {pill.label}
                    </button>
                  );
                })}
              </div>

              <div
                role="group"
                aria-label="Studio layout mode"
                className="inline-flex items-center p-0.5 rounded-full bg-slate-100/90 dark:bg-[#0F172A] border border-slate-200 dark:border-slate-800 text-xs font-semibold"
              >
                <button
                  type="button"
                  onClick={() => setStudioViewMode('rail')}
                  aria-pressed={studioViewMode === 'rail'}
                  className={`px-3 py-1 rounded-full transition-colors cursor-pointer ${
                    studioViewMode === 'rail'
                      ? 'bg-slate-900 text-white dark:bg-slate-800 dark:text-slate-100 shadow-2xs'
                      : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
                  }`}
                >
                  Gallery Rail
                </button>
                <button
                  type="button"
                  onClick={() => setStudioViewMode('grid')}
                  aria-pressed={studioViewMode === 'grid'}
                  className={`px-3 py-1 rounded-full transition-colors cursor-pointer ${
                    studioViewMode === 'grid'
                      ? 'bg-slate-900 text-white dark:bg-slate-800 dark:text-slate-100 shadow-2xs'
                      : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
                  }`}
                >
                  View All Grid
                </button>
              </div>

              {studioViewMode === 'rail' && visibleStudios.length > 2 && (
                <div className="hidden sm:inline-flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => scrollRailBy(-1)}
                    aria-label="Scroll interactive studios left"
                    className="w-8 h-8 rounded-full border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111827] hover:border-slate-400 dark:hover:border-slate-600 text-slate-700 dark:text-slate-200 flex items-center justify-center transition-colors cursor-pointer"
                  >
                    ←
                  </button>
                  <button
                    type="button"
                    onClick={() => scrollRailBy(1)}
                    aria-label="Scroll interactive studios right"
                    className="w-8 h-8 rounded-full border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111827] hover:border-slate-400 dark:hover:border-slate-600 text-slate-700 dark:text-slate-200 flex items-center justify-center transition-colors cursor-pointer"
                  >
                    →
                  </button>
                </div>
              )}
            </div>
          </div>

          {/* Slim Single-Row Physics Domain Filter Ribbon */}
          <div
            className="flex flex-wrap items-center gap-2 text-xs"
            role="group"
            aria-label="Browse by physics domain"
          >
            <span className="text-[11px] font-bold tracking-wider uppercase text-slate-400 dark:text-slate-500 mr-1">
              Domain:
            </span>
            {[
              { id: 'all' as const, label: 'All Domains' },
              { id: 'optics' as const, label: 'Optics & Light' },
              { id: 'mechanics' as const, label: 'Mechanics & Motion' },
              { id: 'em' as const, label: 'Electricity & Magnetism' },
              { id: 'waves' as const, label: 'Waves & Sound' },
              { id: 'reference' as const, label: 'Reference' },
            ].map((dom) => {
              const active = domainFilter === dom.id;
              return (
                <button
                  key={dom.id}
                  type="button"
                  onClick={() => setDomainFilter(dom.id)}
                  aria-pressed={active}
                  className={`px-3 py-1 rounded-full text-[11px] font-semibold border transition-colors cursor-pointer ${
                    active
                      ? 'bg-indigo-50 dark:bg-cyan-950/60 text-indigo-700 dark:text-cyan-300 border-indigo-300 dark:border-cyan-700'
                      : 'bg-white/70 dark:bg-slate-900/60 text-slate-600 dark:text-slate-400 border-slate-200/80 dark:border-slate-800 hover:text-slate-900 dark:hover:text-white'
                  }`}
                >
                  {dom.label}
                </button>
              );
            })}
          </div>

          {/* Empty State if Class + Domain Intersection is Empty */}
          {visibleStudios.length === 0 ? (
            <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111827] p-10 text-center space-y-3">
              <p className="font-editorial text-xl text-slate-900 dark:text-white">
                No interactive studios match both selected filters
              </p>
              <button
                type="button"
                onClick={() => {
                  setStudioFilter('all');
                  setDomainFilter('all');
                }}
                className="px-4 py-2 rounded-full text-xs font-bold bg-slate-900 dark:bg-cyan-400 text-white dark:text-slate-950 cursor-pointer"
              >
                Reset All Filters
              </button>
            </div>
          ) : (
            <div className="relative">
              <div
                ref={railRef}
                onScroll={updateRailScrollFade}
                className={
                  studioViewMode === 'rail'
                    ? 'flex gap-5 overflow-x-auto snap-x snap-mandatory pb-4 scrollbar-hide'
                    : 'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5'
                }
              >
                {visibleStudios.map((studio) => (
                  <button
                    key={studio.id}
                    type="button"
                    onClick={studio.onLaunch}
                    className={`group text-left rounded-2xl overflow-hidden bg-white dark:bg-[#111827] border border-slate-200/90 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700 hover:shadow-xl hover:shadow-slate-900/5 dark:hover:shadow-black/40 hover:-translate-y-0.5 transition-all duration-300 flex flex-col cursor-pointer ${
                      studioViewMode === 'rail'
                        ? 'min-w-[300px] sm:min-w-[340px] w-[300px] sm:w-[340px] shrink-0 snap-start'
                        : 'w-full'
                    }`}
                  >
                    {/* Top Dark Museum Canvas Plate */}
                    <div className="relative h-48 bg-[#070c18] p-3 flex items-center justify-center border-b border-slate-200/60 dark:border-slate-800/80 overflow-hidden">
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 opacity-80 group-hover:opacity-100 transition-opacity"
                        style={{ backgroundImage: studio.glowStyle }}
                      />
                      <span
                        className={`absolute top-3 left-3 z-10 inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[10px] font-bold tracking-wider uppercase backdrop-blur-md border ${studio.badgeClass}`}
                      >
                        <span className={`h-1.5 w-1.5 rounded-full ${studio.dotClass} animate-pulse`} aria-hidden="true" />
                        {studio.badge}
                      </span>
                      <div className="relative z-0 w-full h-full transition-transform duration-500 ease-out group-hover:scale-105">
                        {studio.artwork}
                      </div>
                    </div>

                    {/* Clean Adaptive Museum Placard */}
                    <div className="p-5 flex-1 flex flex-col justify-between gap-4 bg-white dark:bg-[#111827]">
                      <div className="space-y-1.5">
                        <span className={`text-[11px] font-bold uppercase tracking-wider ${studio.chapterAccentClass}`}>
                          {studio.chapterLabel}
                        </span>
                        <h3 className="font-editorial font-medium text-xl text-slate-900 dark:text-white leading-snug group-hover:text-indigo-700 dark:group-hover:text-cyan-300 transition-colors">
                          {studio.title}
                        </h3>
                        <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed line-clamp-2">
                          {studio.description}
                        </p>
                      </div>
                      <div className="pt-3 border-t border-slate-100 dark:border-slate-800/90 flex items-center justify-between text-xs font-bold text-slate-700 dark:text-cyan-400 group-hover:text-indigo-600 dark:group-hover:text-cyan-300">
                        <span>{studio.ctaLabel}</span>
                        <span className="transition-transform group-hover:translate-x-1" aria-hidden="true">→</span>
                      </div>
                    </div>
                  </button>
                ))}
              </div>
              {studioViewMode === 'rail' && showRailFade && (
                <div
                  aria-hidden="true"
                  className="pointer-events-none hidden sm:block absolute inset-y-0 right-0 w-20 bg-gradient-to-l from-[#FAFAFA] dark:from-[#090D16] via-[#FAFAFA]/75 dark:via-[#090D16]/75 to-transparent z-10"
                />
              )}
            </div>
          )}
        </section>

        {/* ==================== SECTION 4: REFINED STUDY EDITIONS (EXAM MASTERY & PRINTABLE CHECKLISTS) ==================== */}
        <section aria-labelledby={`${uid}-editions-heading`} className="space-y-6">
          <div className="flex flex-wrap items-end justify-between gap-3 border-b border-slate-200/80 dark:border-slate-800/80 pb-4">
            <div>
              <p className="text-[11px] font-bold tracking-[0.14em] uppercase text-slate-500 dark:text-cyan-400">
                FOCUSED REVISION &amp; PRINT EDITIONS
              </p>
              <h2
                id={`${uid}-editions-heading`}
                className="font-editorial text-3xl sm:text-4xl font-medium tracking-tight text-slate-900 dark:text-white mt-1 scroll-mt-24"
              >
                Study Editions &amp; Exam Mastery
              </h2>
            </div>
            <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400">
              High-yield revision lists &amp; free 1-page A4 print checklists
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-6 gap-5">
            {/* Edition 1: Top 25 Class XII Board Derivations */}
            <button
              type="button"
              onClick={onOpenTop25}
              className="md:col-span-3 lg:col-span-2 group relative overflow-hidden text-left rounded-2xl border border-slate-200 dark:border-slate-800 border-t-[3px] border-t-indigo-600 dark:border-t-indigo-400 bg-white dark:bg-[#111827] p-6 hover:border-slate-300 dark:hover:border-slate-700 hover:shadow-lg hover:shadow-slate-900/5 hover:-translate-y-0.5 transition-all flex flex-col justify-between gap-4 cursor-pointer"
            >
              <div className="space-y-2.5">
                <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider bg-indigo-50 dark:bg-indigo-950/60 text-indigo-700 dark:text-indigo-300 border border-indigo-200/80 dark:border-indigo-800/60">
                  Class XII Exclusive Track
                </span>
                <h3 className="font-editorial font-medium text-xl text-slate-900 dark:text-white group-hover:text-indigo-700 dark:group-hover:text-indigo-300 transition-colors">
                  Top 25 Class XII Board Derivations
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                  Must-master 3-mark and 5-mark proofs with step-by-step LaTeX derivations and revision checkboxes.
                </p>
              </div>
              <span className="inline-flex items-center gap-1.5 text-xs font-bold text-indigo-700 dark:text-cyan-400">
                Open Top 25 Checklist <span className="transition-transform group-hover:translate-x-1" aria-hidden="true">→</span>
              </span>
            </button>

            {/* Edition 2: Class X JEE/NEET Foundation CBQs */}
            <button
              type="button"
              onClick={() => onNavigateStudy('X', 1, 'competitive')}
              className="md:col-span-3 lg:col-span-2 group relative overflow-hidden text-left rounded-2xl border border-slate-200 dark:border-slate-800 border-t-[3px] border-t-teal-600 dark:border-t-teal-400 bg-white dark:bg-[#111827] p-6 hover:border-slate-300 dark:hover:border-slate-700 hover:shadow-lg hover:shadow-slate-900/5 hover:-translate-y-0.5 transition-all flex flex-col justify-between gap-4 cursor-pointer"
            >
              <div className="space-y-2.5">
                <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider bg-teal-50 dark:bg-teal-950/60 text-teal-700 dark:text-teal-300 border border-teal-200/80 dark:border-teal-800/60">
                  Foundation Track
                </span>
                <h3 className="font-editorial font-medium text-xl text-slate-900 dark:text-white group-hover:text-teal-700 dark:group-hover:text-teal-300 transition-colors">
                  Class X JEE/NEET Foundation CBQs
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                  Competency-based multi-concept numericals and Olympiad-bridge problems across Optics &amp; Electricity.
                </p>
              </div>
              <span className="inline-flex items-center gap-1.5 text-xs font-bold text-teal-700 dark:text-teal-400">
                Practice Case Problems <span className="transition-transform group-hover:translate-x-1" aria-hidden="true">→</span>
              </span>
            </button>

            {/* Edition 3: CBSE Physics Graphs Atlas */}
            <button
              type="button"
              id="explore-graphs-atlas-card"
              onClick={onOpenGraphsAtlas}
              className="md:col-span-3 lg:col-span-2 group relative overflow-hidden text-left rounded-2xl border border-slate-200 dark:border-slate-800 border-t-[3px] border-t-amber-500 dark:border-t-amber-400 bg-white dark:bg-[#111827] p-6 hover:border-slate-300 dark:hover:border-slate-700 hover:shadow-lg hover:shadow-slate-900/5 hover:-translate-y-0.5 transition-all flex flex-col justify-between gap-4 cursor-pointer"
            >
              <div className="space-y-2.5">
                <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider bg-amber-50 dark:bg-amber-950/70 text-amber-800 dark:text-amber-300 border border-amber-200/80 dark:border-amber-800/60">
                  Visual Revision &bull; X, XI &amp; XII
                </span>
                <h3 className="font-editorial font-medium text-xl text-slate-900 dark:text-white group-hover:text-amber-700 dark:group-hover:text-amber-300 transition-colors">
                  CBSE Physics Graphs Atlas
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                  25 must-know board graphs with Slope, Area, Intercept cues, Examiner Traps, and an interactive Self-Test mode.
                </p>
              </div>
              <span className="inline-flex items-center gap-1.5 text-xs font-bold text-amber-700 dark:text-amber-400">
                Open Graphs Atlas <span className="transition-transform group-hover:translate-x-1" aria-hidden="true">→</span>
              </span>
            </button>

            {/* Edition 4: "What Happens If..." Studio */}
            <button
              type="button"
              id="explore-what-if-card"
              onClick={onOpenWhatIfStudio}
              className="md:col-span-3 lg:col-span-3 group relative overflow-hidden text-left rounded-2xl border border-slate-200 dark:border-slate-800 border-t-[3px] border-t-violet-600 dark:border-t-violet-400 bg-white dark:bg-[#111827] p-6 hover:border-slate-300 dark:hover:border-slate-700 hover:shadow-lg hover:shadow-slate-900/5 hover:-translate-y-0.5 transition-all flex flex-col justify-between gap-4 cursor-pointer"
            >
              <div className="space-y-2.5">
                <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider bg-violet-50 dark:bg-violet-950/70 text-violet-700 dark:text-violet-300 border border-violet-200/80 dark:border-violet-800/60">
                  Conceptual Twists &bull; X &amp; XII
                </span>
                <h3 className="font-editorial font-medium text-xl text-slate-900 dark:text-white group-hover:text-violet-700 dark:group-hover:text-violet-300 transition-colors">
                  &ldquo;What Happens If...&rdquo; Studio
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                  64 high-yield CBSE perturbation twists with live schematics, ↑/↓ quantity badges, and Predict-First mode.
                </p>
              </div>
              <span className="inline-flex items-center gap-1.5 text-xs font-bold text-violet-700 dark:text-violet-400">
                Explore Twists <span className="transition-transform group-hover:translate-x-1" aria-hidden="true">→</span>
              </span>
            </button>

            {/* Edition 5: Step-by-Step Diagrams Atlas */}
            <button
              type="button"
              id="explore-diagrams-atlas-card"
              onClick={onOpenDiagramsAtlas}
              className="md:col-span-6 lg:col-span-3 group relative overflow-hidden text-left rounded-2xl border border-slate-200 dark:border-slate-800 border-t-[3px] border-t-emerald-600 dark:border-t-emerald-400 bg-white dark:bg-[#111827] p-6 hover:border-slate-300 dark:hover:border-slate-700 hover:shadow-lg hover:shadow-slate-900/5 hover:-translate-y-0.5 transition-all flex flex-col justify-between gap-4 cursor-pointer"
            >
              <div className="space-y-2.5">
                <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider bg-emerald-50 dark:bg-emerald-950/70 text-emerald-700 dark:text-emerald-300 border border-emerald-200/80 dark:border-emerald-800/60">
                  Drawing Blueprints &bull; X &amp; XII
                </span>
                <h3 className="font-editorial font-medium text-xl text-slate-900 dark:text-white group-hover:text-emerald-700 dark:group-hover:text-emerald-300 transition-colors">
                  Step-by-Step Diagrams Atlas
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                  16 step-by-step Class XII &amp; X exam diagrams with 4-stage drawing replay, key formulas, and Hide-Labels recall.
                </p>
              </div>
              <span className="inline-flex items-center gap-1.5 text-xs font-bold text-emerald-700 dark:text-emerald-400">
                Open Diagrams Atlas <span className="transition-transform group-hover:translate-x-1" aria-hidden="true">→</span>
              </span>
            </button>
          </div>

          {/* Printable 1-Page Board Checklists (Free A4 PDF) Download Bar */}
          <div className="pt-2 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <p className="text-[11px] font-bold tracking-[0.14em] uppercase text-slate-500 dark:text-slate-400">
                Printable 1-Page Board Checklists (Free A4 PDF)
              </p>
              <span className="text-xs text-slate-500 dark:text-slate-400">
                Print-ready revision sheets for offline desk study
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {/* Checklist 1: Class XII Physics (Code 042) */}
              <div className="relative overflow-hidden rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111827] p-5 pl-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:border-slate-300 dark:hover:border-slate-700 hover:shadow-md hover:shadow-slate-900/5 transition-all">
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-y-0 left-0 w-[3px] bg-indigo-600 dark:bg-indigo-400"
                />
                <div className="min-w-0 space-y-1.5">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-[10px] font-bold tracking-wider uppercase bg-indigo-50 dark:bg-indigo-950/70 text-indigo-700 dark:text-indigo-300 border border-indigo-200/80 dark:border-indigo-800/70">
                      CLASS XII &bull; CODE 042
                    </span>
                    <span className="inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-bold tracking-wider uppercase bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-700">
                      1-PAGE A4 PDF
                    </span>
                  </div>
                  <h3 className="font-editorial font-medium text-lg text-slate-900 dark:text-white leading-snug">
                    Top 25 Board Derivations &amp; Pre-Board Checklist
                  </h3>
                  <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                    Print-ready revision tracker with clickable FluxLab links &amp; QR code (2026–27 Rationalised).
                  </p>
                </div>

                <div className="flex flex-wrap sm:flex-nowrap items-center gap-2 shrink-0">
                  <a
                    href="/downloads/fluxlab-class12-top25-checklist.pdf"
                    download="FluxLab-Class12-Top25-Board-Checklist.pdf"
                    onClick={() =>
                      trackEvent('pdf_checklist_download', {
                        class_level: 'class-12',
                        action: 'download',
                      })
                    }
                    className="bg-slate-900 hover:bg-indigo-600 dark:bg-indigo-600 dark:hover:bg-indigo-500 text-white font-semibold text-xs px-4 py-2.5 rounded-xl whitespace-nowrap inline-flex items-center gap-2 transition-colors"
                  >
                    <svg className="w-4 h-4 shrink-0" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" aria-hidden="true">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M12 3v12m0 0l-4-4m4 4l4-4M4 17v2a2 2 0 002 2h12a2 2 0 002-2v-2" />
                    </svg>
                    <span>Download 1-Page Checklist (PDF)</span>
                  </a>
                  <a
                    href="/downloads/fluxlab-class12-top25-checklist.pdf"
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() =>
                      trackEvent('pdf_checklist_download', {
                        class_level: 'class-12',
                        action: 'preview',
                      })
                    }
                    title="Open PDF in new tab"
                    aria-label="Preview Class XII Checklist PDF"
                    className="inline-flex items-center justify-center w-9 h-9 rounded-xl border border-slate-200 dark:border-slate-700 bg-[#FAFAFA] hover:bg-indigo-50 dark:bg-slate-800/80 dark:hover:bg-slate-800 text-slate-600 hover:text-indigo-600 dark:text-slate-300 dark:hover:text-indigo-300 transition-colors shrink-0"
                  >
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" aria-hidden="true">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M14 5h5v5m0-5L10 14m-4-4H5a2 2 0 00-2 2v7a2 2 0 002 2h7a2 2 0 002-2v-1" />
                    </svg>
                  </a>
                </div>
              </div>

              {/* Checklist 2: Class X Physics (Code 086) */}
              <div className="relative overflow-hidden rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111827] p-5 pl-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:border-slate-300 dark:hover:border-slate-700 hover:shadow-md hover:shadow-slate-900/5 transition-all">
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-y-0 left-0 w-[3px] bg-teal-600 dark:bg-teal-400"
                />
                <div className="min-w-0 space-y-1.5">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-[10px] font-bold tracking-wider uppercase bg-teal-50 dark:bg-teal-950/70 text-teal-700 dark:text-teal-300 border border-teal-200/80 dark:border-teal-800/70">
                      CLASS X &bull; CODE 086
                    </span>
                    <span className="inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-bold tracking-wider uppercase bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-700">
                      1-PAGE A4 PDF
                    </span>
                  </div>
                  <h3 className="font-editorial font-medium text-lg text-slate-900 dark:text-white leading-snug">
                    Board Physics Master Checklist: Diagrams &amp; Formulae
                  </h3>
                  <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                    24 high-yield rationalised topics, sign conventions &amp; QR code to 3D/Optics labs.
                  </p>
                </div>

                <div className="flex flex-wrap sm:flex-nowrap items-center gap-2 shrink-0">
                  <a
                    href="/downloads/fluxlab-class10-board-checklist.pdf"
                    download="FluxLab-Class10-Board-Physics-Checklist.pdf"
                    onClick={() =>
                      trackEvent('pdf_checklist_download', {
                        class_level: 'class-10',
                        action: 'download',
                      })
                    }
                    className="bg-slate-900 hover:bg-teal-600 dark:bg-teal-600 dark:hover:bg-teal-500 text-white font-semibold text-xs px-4 py-2.5 rounded-xl whitespace-nowrap inline-flex items-center gap-2 transition-colors"
                  >
                    <svg className="w-4 h-4 shrink-0" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" aria-hidden="true">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M12 3v12m0 0l-4-4m4 4l4-4M4 17v2a2 2 0 002 2h12a2 2 0 002-2v-2" />
                    </svg>
                    <span>Download 1-Page Checklist (PDF)</span>
                  </a>
                  <a
                    href="/downloads/fluxlab-class10-board-checklist.pdf"
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() =>
                      trackEvent('pdf_checklist_download', {
                        class_level: 'class-10',
                        action: 'preview',
                      })
                    }
                    title="Open PDF in new tab"
                    aria-label="Preview Class X Checklist PDF"
                    className="inline-flex items-center justify-center w-9 h-9 rounded-xl border border-slate-200 dark:border-slate-700 bg-[#FAFAFA] hover:bg-teal-50 dark:bg-slate-800/80 dark:hover:bg-slate-800 text-slate-600 hover:text-teal-600 dark:text-slate-300 dark:hover:text-teal-300 transition-colors shrink-0"
                  >
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" aria-hidden="true">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M14 5h5v5m0-5L10 14m-4-4H5a2 2 0 00-2 2v7a2 2 0 002 2h7a2 2 0 002-2v-1" />
                    </svg>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ==================== MINIMAL EDITORIAL FOOTER ==================== */}
        <footer className="pt-8 border-t border-slate-200/90 dark:border-slate-800 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
          <div className="space-y-2">
            <FluxLabLogo size={30} showWordmark={true} />
            <p className="text-xs text-slate-500 dark:text-slate-400">
              FluxLab — Visual physics learning built around clarity, derivations, and intuition.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-4 text-xs font-semibold">
            {(['XII', 'XI', 'X', 'IX'] as CurriculumClass[]).map((cls) => (
              <button
                key={cls}
                type="button"
                onClick={() => onNavigateStudy(cls, 1)}
                className="text-slate-600 dark:text-slate-300 hover:text-indigo-600 dark:hover:text-cyan-400 transition-colors cursor-pointer"
              >
                Class {cls}
              </button>
            ))}
            <span className="hidden sm:inline text-slate-300 dark:text-slate-700">|</span>
            <span className="inline-flex items-center px-2.5 py-1 rounded-full text-[11px] font-semibold bg-white dark:bg-[#111827] border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300">
              NCERT Rationalised Syllabus Aligned
            </span>
          </div>
        </footer>
      </main>

      {/* Visual Physics Stories Modal */}
      {activeStoryId !== null && (
        <Suspense fallback={<HubModalFallback />}>
          <LazyVisualStoriesModal
            isOpen={true}
            initialStoryId={activeStoryId}
            onClose={() => setActiveStoryId(null)}
            onOpenChapter={(cls, chapterNum) => onNavigateStudy(cls, chapterNum)}
          />
        </Suspense>
      )}

      {/* Instant-Play Interactive Simulator Modal on / */}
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
