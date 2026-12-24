import {
  CLASS12_CH1_DIAGRAMS,
  CLASS12_CH1_DRIVE_LINK,
  CLASS12_CH1_ENTRIES,
} from './class12_ch1';
import {
  CLASS12_CH2_DIAGRAMS,
  CLASS12_CH2_DRIVE_LINK,
  CLASS12_CH2_ENTRIES,
} from './class12_ch2';
import {
  CLASS12_CH3_DIAGRAMS,
  CLASS12_CH3_DRIVE_LINK,
  CLASS12_CH3_ENTRIES,
} from './class12_ch3';
import {
  CLASS12_CH4_DIAGRAMS,
  CLASS12_CH4_DRIVE_LINK,
  CLASS12_CH4_ENTRIES,
} from './class12_ch4';
import {
  CLASS12_CH5_DIAGRAMS,
  CLASS12_CH5_DRIVE_LINK,
  CLASS12_CH5_ENTRIES,
} from './class12_ch5';
import {
  CLASS12_CH6_DIAGRAMS,
  CLASS12_CH6_DRIVE_LINK,
  CLASS12_CH6_ENTRIES,
} from './class12_ch6';
import {
  CLASS12_CH7_DIAGRAMS,
  CLASS12_CH7_DRIVE_LINK,
  CLASS12_CH7_ENTRIES,
} from './class12_ch7';
import {
  CLASS12_CH8_DIAGRAMS,
  CLASS12_CH8_DRIVE_LINK,
  CLASS12_CH8_ENTRIES,
} from './class12_ch8';
import {
  CLASS12_CH9_DIAGRAMS,
  CLASS12_CH9_DRIVE_LINK,
  CLASS12_CH9_ENTRIES,
} from './class12_ch9';
import {
  CLASS12_CH10_DIAGRAMS,
  CLASS12_CH10_DRIVE_LINK,
  CLASS12_CH10_ENTRIES,
} from './class12_ch10';
import {
  CLASS12_CH11_DIAGRAMS,
  CLASS12_CH11_DRIVE_LINK,
  CLASS12_CH11_ENTRIES,
} from './class12_ch11';
import {
  CLASS12_CH12_DIAGRAMS,
  CLASS12_CH12_DRIVE_LINK,
  CLASS12_CH12_ENTRIES,
} from './class12_ch12';
import {
  CLASS12_CH13_DIAGRAMS,
  CLASS12_CH13_DRIVE_LINK,
  CLASS12_CH13_ENTRIES,
} from './class12_ch13';
import {
  CLASS12_CH14_DIAGRAMS,
  CLASS12_CH14_DRIVE_LINK,
  CLASS12_CH14_ENTRIES,
} from './class12_ch14';
import {
  CBSE_CLASS11_UNIT_WEIGHTAGE,
  CBSE_CLASS12_UNIT_WEIGHTAGE,
  CBSE_PYQ_TAG_MAP,
  CLASS12_FORMULA_SHEETS,
  getEntryPyqTag,
} from './formulaSheets';
import { EXTRA_COMPETITIVE_PART1_ENTRIES } from './extraCompetitivepart1';
import { EXTRA_COMPETITIVE_PART2_ENTRIES } from './extraCompetitivepart2';
import { EXTRA_NCERT_EXERCISES_PART1_ENTRIES } from './extraNcertExercises1';
import { EXTRA_NCERT_EXERCISES_PART2_ENTRIES } from './extraNcertExercises2';
import { EXTRA_NCERT_EXERCISES_PART3_ENTRIES } from './extraNcertExercises3';
import {
  CLASS10_CH1_DIAGRAMS,
  CLASS10_CH1_DRIVE_LINK,
  CLASS10_CH1_ENTRIES,
} from './class10_ch1';
import {
  CLASS10_CH2_DIAGRAMS,
  CLASS10_CH2_DRIVE_LINK,
  CLASS10_CH2_ENTRIES,
} from './class10_ch2';
import {
  CLASS10_CH3_DIAGRAMS,
  CLASS10_CH3_DRIVE_LINK,
  CLASS10_CH3_ENTRIES,
} from './class10_ch3';
import {
  CLASS10_CH4_DIAGRAMS,
  CLASS10_CH4_DRIVE_LINK,
  CLASS10_CH4_ENTRIES,
} from './class10_ch4';
import { CLASS10_FORMULA_SHEETS } from './class10_formula_sheets';
import {
  ClassLevel,
  ContentCategory,
  PhysicsEntry,
  PrebuiltDiagram,
  SyllabusChapter,
} from './types';

export * from './types';
export * from './class10_ch1';
export * from './class10_ch2';
export * from './class10_ch3';
export * from './class10_ch4';
export * from './class10_formula_sheets';
export * from './class12_ch1';
export * from './class12_ch2';
export * from './class12_ch3';
export * from './class12_ch4';
export * from './class12_ch5';
export * from './class12_ch6';
export * from './class12_ch7';
export * from './class12_ch8';
export * from './class12_ch9';
export * from './class12_ch10';
export * from './class12_ch11';
export * from './class12_ch12';
export * from './class12_ch13';
export * from './class12_ch14';
export * from './extraCompetitivepart1';
export * from './extraCompetitivepart2';
export * from './extraNcertExercises1';
export * from './extraNcertExercises2';
export * from './extraNcertExercises3';
export * from './formulaSheets';

/* ==========================================================================
   1. COMPLETE RATIONALISED CBSE / NCERT SYLLABUS (14 + 14 + 4 + 4 CHAPTERS)
   ========================================================================== */
const CLASS12_SYLLABUS: SyllabusChapter[] = [
  { num: 1, title: 'Electric Charges and Fields' },
  { num: 2, title: 'Electrostatic Potential and Capacitance' },
  { num: 3, title: 'Current Electricity' },
  { num: 4, title: 'Moving Charges and Magnetism' },
  { num: 5, title: 'Magnetism and Matter' },
  { num: 6, title: 'Electromagnetic Induction' },
  { num: 7, title: 'Alternating Current' },
  { num: 8, title: 'Electromagnetic Waves' },
  { num: 9, title: 'Ray Optics and Optical Instruments' },
  { num: 10, title: 'Wave Optics' },
  { num: 11, title: 'Dual Nature of Radiation and Matter' },
  { num: 12, title: 'Atoms' },
  { num: 13, title: 'Nuclei' },
  { num: 14, title: 'Semiconductor Electronics: Materials, Devices and Simple Circuits' },
];

const CLASS11_SYLLABUS: SyllabusChapter[] = [
  { num: 1, title: 'Units and Measurement' },
  { num: 2, title: 'Motion in a Straight Line' },
  { num: 3, title: 'Motion in a Plane' },
  { num: 4, title: 'Laws of Motion' },
  { num: 5, title: 'Work, Energy and Power' },
  { num: 6, title: 'System of Particles and Rotational Motion' },
  { num: 7, title: 'Gravitation' },
  { num: 8, title: 'Mechanical Properties of Solids' },
  { num: 9, title: 'Mechanical Properties of Fluids' },
  { num: 10, title: 'Thermal Properties of Matter' },
  { num: 11, title: 'Thermodynamics' },
  { num: 12, title: 'Kinetic Theory' },
  { num: 13, title: 'Oscillations' },
  { num: 14, title: 'Waves' },
];

const CLASS10_SYLLABUS: SyllabusChapter[] = [
  { num: 1, title: 'Light – Reflection and Refraction' },
  { num: 2, title: 'The Human Eye and the Colourful World' },
  { num: 3, title: 'Electricity' },
  { num: 4, title: 'Magnetic Effects of Electric Current' },
];

const CLASS9_SYLLABUS: SyllabusChapter[] = [
  { num: 1, title: 'Describing Motion Around Us' },
  { num: 2, title: 'How Forces Affect Motion' },
  { num: 3, title: 'Work, Energy and Simple Machines' },
  { num: 4, title: 'Sound Waves: Characteristics and Applications' },
];

export const SYLLABUS: Record<ClassLevel, SyllabusChapter[]> = {
  XII: CLASS12_SYLLABUS,
  XI: CLASS11_SYLLABUS,
  X: CLASS10_SYLLABUS,
  IX: CLASS9_SYLLABUS,
  'Class XII': CLASS12_SYLLABUS,
  'Class XI': CLASS11_SYLLABUS,
  'Class X': CLASS10_SYLLABUS,
  'Class IX': CLASS9_SYLLABUS,
};

export const CATEGORY_META: Record<ContentCategory, { label: string }> = {
  derivations: { label: 'Core Derivations' },
  examples: { label: 'Selected NCERT Examples' },
  exercises: { label: 'Selected NCERT Exercises' },
  competitive: { label: '★ Reference & Competitive Edge' },
  'Selected NCERT Exercises': { label: 'Selected NCERT Exercises' },
  'Reference & Competitive Edge': { label: '★ Reference & Competitive Edge' },
  'Core Derivations': { label: 'Core Derivations' },
  'Selected NCERT Examples': { label: 'Selected NCERT Examples' },
};

/* ==========================================================================
   2. AGGREGATED MASTER DIAGRAM REGISTRY ([DIAGRAM:KEY] SHORTCODES)
   ========================================================================== */
export const PREBUILT_DIAGRAMS: Record<string, PrebuiltDiagram> = {
  ...CLASS10_CH1_DIAGRAMS,
  ...CLASS10_CH2_DIAGRAMS,
  ...CLASS10_CH3_DIAGRAMS,
  ...CLASS10_CH4_DIAGRAMS,
  ...CLASS12_CH1_DIAGRAMS,
  ...CLASS12_CH2_DIAGRAMS,
  ...CLASS12_CH3_DIAGRAMS,
  ...CLASS12_CH4_DIAGRAMS,
  ...CLASS12_CH5_DIAGRAMS,
  ...CLASS12_CH6_DIAGRAMS,
  ...CLASS12_CH7_DIAGRAMS,
  ...CLASS12_CH8_DIAGRAMS,
  ...CLASS12_CH9_DIAGRAMS,
  ...CLASS12_CH10_DIAGRAMS,
  ...CLASS12_CH11_DIAGRAMS,
  ...CLASS12_CH12_DIAGRAMS,
  ...CLASS12_CH13_DIAGRAMS,
  ...CLASS12_CH14_DIAGRAMS,
};

/* ==========================================================================
   3. AGGREGATED MASTER CHAPTER ENTRIES
   ========================================================================== */
export const DEFAULT_ENTRIES: PhysicsEntry[] = [
  ...CLASS10_CH1_ENTRIES,
  ...CLASS10_CH2_ENTRIES,
  ...CLASS10_CH3_ENTRIES,
  ...CLASS10_CH4_ENTRIES,
  ...CLASS12_CH1_ENTRIES,
  ...CLASS12_CH2_ENTRIES,
  ...CLASS12_CH3_ENTRIES,
  ...CLASS12_CH4_ENTRIES,
  ...CLASS12_CH5_ENTRIES,
  ...CLASS12_CH6_ENTRIES,
  ...CLASS12_CH7_ENTRIES,
  ...CLASS12_CH8_ENTRIES,
  ...CLASS12_CH9_ENTRIES,
  ...CLASS12_CH10_ENTRIES,
  ...CLASS12_CH11_ENTRIES,
  ...CLASS12_CH12_ENTRIES,
  ...CLASS12_CH13_ENTRIES,
  ...CLASS12_CH14_ENTRIES,
  ...EXTRA_NCERT_EXERCISES_PART1_ENTRIES.map((entry) => ({
    ...entry,
    category: 'exercises' as ContentCategory,
  })),
  ...EXTRA_NCERT_EXERCISES_PART2_ENTRIES.map((entry) => ({
    ...entry,
    category: 'exercises' as ContentCategory,
  })),
  ...EXTRA_NCERT_EXERCISES_PART3_ENTRIES.filter((entry) => entry.chapterNum !== 11 && entry.chapterNum !== 12).map((entry) => ({
    ...entry,
    category: 'exercises' as ContentCategory,
  })),
  ...EXTRA_COMPETITIVE_PART1_ENTRIES.map((entry) => ({
    ...entry,
    category: 'competitive' as ContentCategory,
  })),
  ...EXTRA_COMPETITIVE_PART2_ENTRIES.filter((entry) => entry.chapterNum !== 11 && entry.chapterNum !== 12).map((entry) => ({
    ...entry,
    category: 'competitive' as ContentCategory,
  })),
];

/* ==========================================================================
   4. DEFAULT CHAPTER GOOGLE DRIVE SUPPLEMENTARY NOTES LINKS
   ========================================================================== */
export const DEFAULT_DRIVE_LINKS: Record<string, string> = {
  'X-1': CLASS10_CH1_DRIVE_LINK,
  'Class X-1': CLASS10_CH1_DRIVE_LINK,
  'X-2': CLASS10_CH2_DRIVE_LINK,
  'Class X-2': CLASS10_CH2_DRIVE_LINK,
  'X-3': CLASS10_CH3_DRIVE_LINK,
  'Class X-3': CLASS10_CH3_DRIVE_LINK,
  'X-4': CLASS10_CH4_DRIVE_LINK,
  'Class X-4': CLASS10_CH4_DRIVE_LINK,
  'XII-1': CLASS12_CH1_DRIVE_LINK,
  'XII-2': CLASS12_CH2_DRIVE_LINK,
  'XII-3': CLASS12_CH3_DRIVE_LINK,
  'XII-4': CLASS12_CH4_DRIVE_LINK,
  'XII-5': CLASS12_CH5_DRIVE_LINK,
  'XII-6': CLASS12_CH6_DRIVE_LINK,
  'XII-7': CLASS12_CH7_DRIVE_LINK,
  'XII-8': CLASS12_CH8_DRIVE_LINK,
  'XII-9': CLASS12_CH9_DRIVE_LINK,
  'XII-10': CLASS12_CH10_DRIVE_LINK,
  'XII-11': CLASS12_CH11_DRIVE_LINK,
  'XII-12': CLASS12_CH12_DRIVE_LINK,
  'XII-13': CLASS12_CH13_DRIVE_LINK,
  'XII-14': CLASS12_CH14_DRIVE_LINK,
};

export const MASTER_DATABASE = {
  SYLLABUS,
  CATEGORY_META,
  PREBUILT_DIAGRAMS,
  DEFAULT_ENTRIES,
  DEFAULT_DRIVE_LINKS,
  CLASS12_FORMULA_SHEETS,
  CLASS10_FORMULA_SHEETS,
  CBSE_CLASS12_UNIT_WEIGHTAGE,
  CBSE_CLASS11_UNIT_WEIGHTAGE,
  CBSE_PYQ_TAG_MAP,
  getEntryPyqTag,
};

export default MASTER_DATABASE;
