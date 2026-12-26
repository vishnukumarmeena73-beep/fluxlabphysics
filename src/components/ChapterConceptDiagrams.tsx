import React from 'react';
import type { CurriculumClass } from './hub/hubCatalog';
import {
  C12Ch01DipoleArt,
  C12Ch02CapacitorArt,
  C12Ch03WheatstoneArt,
  C12Ch04CyclotronArt,
  C12Ch05BarMagnetArt,
  C12Ch06InductionArt,
  C12Ch07AcPhasorArt,
  C12Ch08EmWaveArt,
  C12Ch09RayOpticsArt,
  C12Ch10YdseArt,
  C12Ch11PhotoelectricArt,
  C12Ch12BohrAtomArt,
  C12Ch13NucleiArt,
  C12Ch14DiodeArt,
} from './Class12CardArt';
import {
  C11Ch01VernierArt,
  C11Ch02VtGraphArt,
  C11Ch03ProjectileArt,
  C11Ch04InclinedPlaneArt,
  C11Ch05WorkIntegralArt,
  C11Ch06RotationArt,
  C11Ch07KeplerArt,
  C11Ch08StressStrainArt,
  C11Ch09VenturiArt,
  C11Ch10HeatingCurveArt,
  C11Ch11CarnotArt,
  C11Ch12KineticTheoryArt,
  C11Ch13ShmArt,
  C11Ch14StandingWaveArt,
} from './Class11CardArt';
import {
  C9Ch01MotionArt,
  C9Ch02CollisionArt,
  C9Ch03PendulumArt,
  C9Ch04SoundWaveArt,
  C10Ch01ConcaveMirrorArt,
  C10Ch02PrismArt,
  C10Ch03ElectricityArt,
  C10Ch04SolenoidArt,
} from './Class9And10CardArt';

export interface ChapterConceptMeta {
  /** Key formula displayed in bottom-right crisp monospace pill (pure Unicode, ZERO LaTeX/underscores). */
  formula: string;
  /** Short branch pill tag driving branchThemes.ts resolution. */
  branchTag: string;
  /** Refined deep dark-rich backdrop gradient. */
  backdropClass: string;
  /** Studio-grade luminous SVG illustration (viewBox="0 0 320 160"). */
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
  // ==================== Class XII (14 Chapters — Studio Luminous Art) ====================
  'XII-1': { formula: 'Φ = q / ε₀', branchTag: 'E&M', backdropClass: EM_BG, renderSvg: () => <C12Ch01DipoleArt /> },
  'XII-2': { formula: 'C = ε₀A / d', branchTag: 'E&M', backdropClass: EM_BG, renderSvg: () => <C12Ch02CapacitorArt /> },
  'XII-3': { formula: 'V = IR', branchTag: 'E&M', backdropClass: EM_BG, renderSvg: () => <C12Ch03WheatstoneArt /> },
  'XII-4': { formula: 'F = q(v × B)', branchTag: 'E&M', backdropClass: EM_BG, renderSvg: () => <C12Ch04CyclotronArt /> },
  'XII-5': { formula: 'τ = m × B', branchTag: 'E&M', backdropClass: EM_BG, renderSvg: () => <C12Ch05BarMagnetArt /> },
  'XII-6': { formula: 'ε = −dΦ / dt', branchTag: 'E&M', backdropClass: EM_BG, renderSvg: () => <C12Ch06InductionArt /> },
  'XII-7': { formula: 'Z = √(R² + X²)', branchTag: 'E&M', backdropClass: EM_BG, renderSvg: () => <C12Ch07AcPhasorArt /> },
  'XII-8': { formula: 'c = 1 / √(μ₀ε₀)', branchTag: 'E&M', backdropClass: EM_BG, renderSvg: () => <C12Ch08EmWaveArt /> },
  'XII-9': { formula: '1/v − 1/u = 1/f', branchTag: 'OPTICS', backdropClass: OPTICS_BG, renderSvg: () => <C12Ch09RayOpticsArt /> },
  'XII-10': { formula: 'β = λD / d', branchTag: 'OPTICS', backdropClass: OPTICS_BG, renderSvg: () => <C12Ch10YdseArt /> },
  'XII-11': { formula: 'Kₘₐₓ = hν − φ₀', branchTag: 'MODERN', backdropClass: MODERN_BG, renderSvg: () => <C12Ch11PhotoelectricArt /> },
  'XII-12': { formula: 'Eₙ = −13.6/n² eV', branchTag: 'MODERN', backdropClass: MODERN_BG, renderSvg: () => <C12Ch12BohrAtomArt /> },
  'XII-13': { formula: 'ΔE = Δmc²', branchTag: 'MODERN', backdropClass: MODERN_BG, renderSvg: () => <C12Ch13NucleiArt /> },
  'XII-14': { formula: 'p–n Diode', branchTag: 'MODERN', backdropClass: MODERN_BG, renderSvg: () => <C12Ch14DiodeArt /> },

  // ==================== Class XI (14 Chapters — Studio Luminous Art) ====================
  'XI-1': { formula: '[M L T⁻²]', branchTag: 'MECHANICS', backdropClass: MECHANICS_BG, renderSvg: () => <C11Ch01VernierArt /> },
  'XI-2': { formula: 'v = u + at', branchTag: 'MECHANICS', backdropClass: MECHANICS_BG, renderSvg: () => <C11Ch02VtGraphArt /> },
  'XI-3': { formula: 'R = u² sin2θ / g', branchTag: 'MECHANICS', backdropClass: MECHANICS_BG, renderSvg: () => <C11Ch03ProjectileArt /> },
  'XI-4': { formula: 'F = ma', branchTag: 'MECHANICS', backdropClass: MECHANICS_BG, renderSvg: () => <C11Ch04InclinedPlaneArt /> },
  'XI-5': { formula: 'W = ∫ F·dx', branchTag: 'MECHANICS', backdropClass: MECHANICS_BG, renderSvg: () => <C11Ch05WorkIntegralArt /> },
  'XI-6': { formula: 'τ = Iα', branchTag: 'MECHANICS', backdropClass: MECHANICS_BG, renderSvg: () => <C11Ch06RotationArt /> },
  'XI-7': { formula: 'F = GMm / r²', branchTag: 'MECHANICS', backdropClass: MECHANICS_BG, renderSvg: () => <C11Ch07KeplerArt /> },
  'XI-8': { formula: 'Y = σ / ε', branchTag: 'SOLIDS', backdropClass: THERMAL_BG, renderSvg: () => <C11Ch08StressStrainArt /> },
  'XI-9': { formula: 'P + ½ρv² = const', branchTag: 'FLUIDS', backdropClass: FLUIDS_BG, renderSvg: () => <C11Ch09VenturiArt /> },
  'XI-10': { formula: 'Q = mcΔT', branchTag: 'THERMAL', backdropClass: THERMAL_BG, renderSvg: () => <C11Ch10HeatingCurveArt /> },
  'XI-11': { formula: 'ΔQ = ΔU + ΔW', branchTag: 'THERMAL', backdropClass: THERMAL_BG, renderSvg: () => <C11Ch11CarnotArt /> },
  'XI-12': { formula: 'PV = ⅓Nmv²', branchTag: 'THERMAL', backdropClass: THERMAL_BG, renderSvg: () => <C11Ch12KineticTheoryArt /> },
  'XI-13': { formula: 'T = 2π√(m/k)', branchTag: 'WAVES', backdropClass: WAVES_BG, renderSvg: () => <C11Ch13ShmArt /> },
  'XI-14': { formula: 'v = fλ', branchTag: 'WAVES', backdropClass: WAVES_BG, renderSvg: () => <C11Ch14StandingWaveArt /> },

  // ==================== Class X (4 Chapters — Studio Luminous Art) ====================
  'X-1': { formula: '1/f = 1/v + 1/u', branchTag: 'OPTICS', backdropClass: OPTICS_BG, renderSvg: () => <C10Ch01ConcaveMirrorArt /> },
  'X-2': { formula: 'Dispersion', branchTag: 'OPTICS', backdropClass: OPTICS_BG, renderSvg: () => <C10Ch02PrismArt /> },
  'X-3': { formula: 'V = IR', branchTag: 'E&M', backdropClass: EM_BG, renderSvg: () => <C10Ch03ElectricityArt /> },
  'X-4': { formula: 'Solenoid B', branchTag: 'E&M', backdropClass: EM_BG, renderSvg: () => <C10Ch04SolenoidArt /> },

  // ==================== Class IX (4 Chapters — Studio Luminous Art) ====================
  'IX-1': { formula: 'a = (v − u)/t', branchTag: 'MECHANICS', backdropClass: MECHANICS_BG, renderSvg: () => <C9Ch01MotionArt /> },
  'IX-2': { formula: 'p = mv', branchTag: 'MECHANICS', backdropClass: MECHANICS_BG, renderSvg: () => <C9Ch02CollisionArt /> },
  'IX-3': { formula: 'KE + PE = const', branchTag: 'MECHANICS', backdropClass: MECHANICS_BG, renderSvg: () => <C9Ch03PendulumArt /> },
  'IX-4': { formula: 'v = λν', branchTag: 'WAVES', backdropClass: WAVES_BG, renderSvg: () => <C9Ch04SoundWaveArt /> },
};

export function getChapterConceptMeta(
  classLevel: CurriculumClass,
  chapterNum: number,
): ChapterConceptMeta | null {
  return CHAPTER_CONCEPT_MAP[`${classLevel}-${chapterNum}`] ?? null;
}
