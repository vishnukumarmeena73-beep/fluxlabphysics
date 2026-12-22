import React from 'react';
import type { CurriculumClass } from './hub/hubCatalog';
import {
  XiiCh01DipoleGaussSvg,
  XiiCh02CapacitorSvg,
  XiiCh03WheatstoneSvg,
  XiiCh04CyclotronSvg,
  XiiCh05BarMagnetSvg,
  XiiCh06InductionSvg,
  XiiCh07AcPhasorSvg,
  XiiCh08EmWaveSvg,
  XiiCh09RayOpticsSvg,
  XiiCh10YdseSvg,
  XiiCh11PhotoelectricSvg,
  XiiCh12BohrAtomSvg,
  XiiCh13BindingEnergySvg,
  XiiCh14DiodeSvg,
} from './diagrams/hub/class12ConceptSvgs';
import {
  XiCh01VernierSvg,
  XiCh02VtGraphSvg,
  XiCh03ProjectileSvg,
  XiCh04InclinedPlaneSvg,
  XiCh05WorkIntegralSvg,
  XiCh06RotationSvg,
  XiCh07KeplerSvg,
  XiCh08StressStrainSvg,
  XiCh09VenturiSvg,
  XiCh10HeatingCurveSvg,
  XiCh11CarnotPvSvg,
  XiCh12KineticTheorySvg,
  XiCh13ShmSvg,
  XiCh14StandingWaveSvg,
} from './diagrams/hub/class11ConceptSvgs';
import {
  IxCh01MotionGraphsSvg,
  IxCh02CollisionSvg,
  IxCh03PendulumSvg,
  IxCh04SoundWaveSvg,
  XCh01ConcaveMirrorSvg,
  XCh02PrismDispersionSvg,
  XCh03ElectricitySvg,
  XCh04SolenoidSvg,
} from './diagrams/hub/class910ConceptSvgs';

export interface ChapterConceptMeta {
  /** Key formula displayed in bottom-right crisp monospace pill (pure Unicode, ZERO LaTeX/underscores). */
  formula: string;
  /** Short branch pill shown bottom-left. */
  branchTag: string;
  /** Refined deep dark-rich backdrop gradient. */
  backdropClass: string;
  /** Unique core-concept SVG schematic (viewBox="0 0 280 120"). */
  renderSvg: () => React.ReactNode;
}

const EM_BG = 'from-[#172056] via-[#1e2a6e] to-[#0f172a]';
const OPTICS_BG = 'from-[#083344] via-[#0e4f68] to-[#0c273b]';
const MODERN_BG = 'from-[#2e1065] via-[#4c1d95] to-[#1a0b2e]';
const MECHANICS_BG = 'from-[#0f2942] via-[#163a5c] to-[#0b1b2b]';
const THERMAL_BG = 'from-[#431407] via-[#6b2611] to-[#1e1b2e]';
const FLUIDS_BG = 'from-[#082f49] via-[#0f4c5c] to-[#0b2333]';
const WAVES_BG = 'from-[#064e3b] via-[#0f5b56] to-[#0a2926]';

export const CHAPTER_CONCEPT_MAP: Record<string, ChapterConceptMeta> = {
  // ==================== Class XII (14 Chapters) ====================
  'XII-1': { formula: 'Φ = q / ε₀', branchTag: 'E&M', backdropClass: EM_BG, renderSvg: () => <XiiCh01DipoleGaussSvg /> },
  'XII-2': { formula: 'C = ε₀A / d', branchTag: 'E&M', backdropClass: EM_BG, renderSvg: () => <XiiCh02CapacitorSvg /> },
  'XII-3': { formula: 'V = IR', branchTag: 'E&M', backdropClass: EM_BG, renderSvg: () => <XiiCh03WheatstoneSvg /> },
  'XII-4': { formula: 'F = q(v × B)', branchTag: 'E&M', backdropClass: EM_BG, renderSvg: () => <XiiCh04CyclotronSvg /> },
  'XII-5': { formula: 'τ = m × B', branchTag: 'E&M', backdropClass: EM_BG, renderSvg: () => <XiiCh05BarMagnetSvg /> },
  'XII-6': { formula: 'ε = −dΦ / dt', branchTag: 'E&M', backdropClass: EM_BG, renderSvg: () => <XiiCh06InductionSvg /> },
  'XII-7': { formula: 'Z = √(R² + X²)', branchTag: 'E&M', backdropClass: EM_BG, renderSvg: () => <XiiCh07AcPhasorSvg /> },
  'XII-8': { formula: 'c = 1 / √(μ₀ε₀)', branchTag: 'E&M', backdropClass: EM_BG, renderSvg: () => <XiiCh08EmWaveSvg /> },
  'XII-9': { formula: '1/v − 1/u = 1/f', branchTag: 'OPTICS', backdropClass: OPTICS_BG, renderSvg: () => <XiiCh09RayOpticsSvg /> },
  'XII-10': { formula: 'β = λD / d', branchTag: 'OPTICS', backdropClass: OPTICS_BG, renderSvg: () => <XiiCh10YdseSvg /> },
  'XII-11': { formula: 'Kₘₐₓ = hν − φ₀', branchTag: 'MODERN', backdropClass: MODERN_BG, renderSvg: () => <XiiCh11PhotoelectricSvg /> },
  'XII-12': { formula: 'Eₙ = −13.6/n² eV', branchTag: 'MODERN', backdropClass: MODERN_BG, renderSvg: () => <XiiCh12BohrAtomSvg /> },
  'XII-13': { formula: 'ΔE = Δmc²', branchTag: 'MODERN', backdropClass: MODERN_BG, renderSvg: () => <XiiCh13BindingEnergySvg /> },
  'XII-14': { formula: 'p–n Diode', branchTag: 'MODERN', backdropClass: MODERN_BG, renderSvg: () => <XiiCh14DiodeSvg /> },

  // ==================== Class XI (14 Chapters) ====================
  'XI-1': { formula: '[M L T⁻²]', branchTag: 'MECHANICS', backdropClass: MECHANICS_BG, renderSvg: () => <XiCh01VernierSvg /> },
  'XI-2': { formula: 'v = u + at', branchTag: 'MECHANICS', backdropClass: MECHANICS_BG, renderSvg: () => <XiCh02VtGraphSvg /> },
  'XI-3': { formula: 'R = u² sin2θ / g', branchTag: 'MECHANICS', backdropClass: MECHANICS_BG, renderSvg: () => <XiCh03ProjectileSvg /> },
  'XI-4': { formula: 'F = ma', branchTag: 'MECHANICS', backdropClass: MECHANICS_BG, renderSvg: () => <XiCh04InclinedPlaneSvg /> },
  'XI-5': { formula: 'W = ∫ F·dx', branchTag: 'MECHANICS', backdropClass: MECHANICS_BG, renderSvg: () => <XiCh05WorkIntegralSvg /> },
  'XI-6': { formula: 'τ = Iα', branchTag: 'MECHANICS', backdropClass: MECHANICS_BG, renderSvg: () => <XiCh06RotationSvg /> },
  'XI-7': { formula: 'F = GMm / r²', branchTag: 'MECHANICS', backdropClass: MECHANICS_BG, renderSvg: () => <XiCh07KeplerSvg /> },
  'XI-8': { formula: 'Y = σ / ε', branchTag: 'SOLIDS', backdropClass: THERMAL_BG, renderSvg: () => <XiCh08StressStrainSvg /> },
  'XI-9': { formula: 'P + ½ρv² = const', branchTag: 'FLUIDS', backdropClass: FLUIDS_BG, renderSvg: () => <XiCh09VenturiSvg /> },
  'XI-10': { formula: 'Q = mcΔT', branchTag: 'THERMAL', backdropClass: THERMAL_BG, renderSvg: () => <XiCh10HeatingCurveSvg /> },
  'XI-11': { formula: 'ΔQ = ΔU + ΔW', branchTag: 'THERMAL', backdropClass: THERMAL_BG, renderSvg: () => <XiCh11CarnotPvSvg /> },
  'XI-12': { formula: 'PV = ⅓Nmv²', branchTag: 'THERMAL', backdropClass: THERMAL_BG, renderSvg: () => <XiCh12KineticTheorySvg /> },
  'XI-13': { formula: 'T = 2π√(m/k)', branchTag: 'WAVES', backdropClass: WAVES_BG, renderSvg: () => <XiCh13ShmSvg /> },
  'XI-14': { formula: 'v = fλ', branchTag: 'WAVES', backdropClass: WAVES_BG, renderSvg: () => <XiCh14StandingWaveSvg /> },

  // ==================== Class X (4 Chapters) ====================
  'X-1': { formula: '1/f = 1/v + 1/u', branchTag: 'OPTICS', backdropClass: OPTICS_BG, renderSvg: () => <XCh01ConcaveMirrorSvg /> },
  'X-2': { formula: 'Dispersion', branchTag: 'OPTICS', backdropClass: OPTICS_BG, renderSvg: () => <XCh02PrismDispersionSvg /> },
  'X-3': { formula: 'V = IR', branchTag: 'E&M', backdropClass: EM_BG, renderSvg: () => <XCh03ElectricitySvg /> },
  'X-4': { formula: 'Solenoid B', branchTag: 'E&M', backdropClass: EM_BG, renderSvg: () => <XCh04SolenoidSvg /> },

  // ==================== Class IX (4 Chapters) ====================
  'IX-1': { formula: 'a = (v − u)/t', branchTag: 'MECHANICS', backdropClass: MECHANICS_BG, renderSvg: () => <IxCh01MotionGraphsSvg /> },
  'IX-2': { formula: 'p = mv', branchTag: 'MECHANICS', backdropClass: MECHANICS_BG, renderSvg: () => <IxCh02CollisionSvg /> },
  'IX-3': { formula: 'KE + PE = const', branchTag: 'MECHANICS', backdropClass: MECHANICS_BG, renderSvg: () => <IxCh03PendulumSvg /> },
  'IX-4': { formula: 'v = λν', branchTag: 'WAVES', backdropClass: WAVES_BG, renderSvg: () => <IxCh04SoundWaveSvg /> },
};

export function getChapterConceptMeta(
  classLevel: CurriculumClass,
  chapterNum: number,
): ChapterConceptMeta | null {
  return CHAPTER_CONCEPT_MAP[`${classLevel}-${chapterNum}`] ?? null;
}

interface ChapterConceptBannerProps {
  classLevel: CurriculumClass;
  chapterNum: number;
  chapterCodeLabel: string;
  badge?: string;
}

export const ChapterConceptBanner: React.FC<ChapterConceptBannerProps> = ({
  classLevel,
  chapterNum,
  chapterCodeLabel,
  badge,
}) => {
  const meta = getChapterConceptMeta(classLevel, chapterNum);
  const backdrop = meta?.backdropClass ?? MECHANICS_BG;
  const branchTag = meta?.branchTag ?? 'PHYSICS';
  const formula = meta?.formula ?? '';

  return (
    <div
      className={`relative h-[136px] w-full bg-gradient-to-br ${backdrop} overflow-hidden select-none`}
    >
      {/* Subtle technical grid overlay (opacity ~0.06) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.06]"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(255,255,255,0.8) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.8) 1px, transparent 1px)',
          backgroundSize: '20px 20px',
        }}
      />

      {/* Centered unique core-concept SVG schematic */}
      <div className="absolute inset-0 flex items-center justify-center px-2 pt-3 pb-5 transition-transform duration-300 group-hover:scale-[1.04]">
        {meta?.renderSvg()}
      </div>

      {/* Subtle top & bottom gradient scrims for pill legibility */}
      <div className="pointer-events-none absolute inset-x-0 top-0 h-10 bg-gradient-to-b from-slate-950/45 to-transparent" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-10 bg-gradient-to-t from-slate-950/55 to-transparent" />

      {/* Top overlay pills: Ch XX (left) + optional badge like 10 QS SET / REFINED (right) */}
      <div className="absolute top-2.5 inset-x-3 flex items-center justify-between gap-2">
        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full bg-white/16 border border-white/25 backdrop-blur-md text-[10.5px] font-bold tracking-wide text-white">
          {chapterCodeLabel}
        </span>
        {badge && (
          <span className="px-2 py-0.5 rounded-full bg-amber-300 text-slate-950 text-[9.5px] font-extrabold uppercase tracking-wider shadow-2xs">
            {badge}
          </span>
        )}
      </div>

      {/* Bottom overlay pills: branch tag (left) + monospace key formula pill (right) */}
      <div className="absolute bottom-2 inset-x-3 flex items-center justify-between gap-2">
        <span className="text-[9.5px] font-bold uppercase tracking-[0.12em] text-white/80">
          {branchTag}
        </span>
        {formula && (
          <span
            className="inline-flex items-center px-2 py-0.5 rounded-full bg-slate-950/55 border border-white/20 backdrop-blur-md text-[10px] font-semibold text-cyan-100 whitespace-nowrap"
            style={{ fontFamily: "'JetBrains Mono', ui-monospace, monospace" }}
          >
            {formula}
          </span>
        )}
      </div>
    </div>
  );
};
