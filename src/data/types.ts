export type CurriculumClass = 'Class XII' | 'Class XI' | 'Class X' | 'Class IX';
export type Curriculum = CurriculumClass;
export type ClassLevel = 'XII' | 'XI' | 'X' | 'IX' | CurriculumClass;

export type ContentCategory =
  | 'derivations'
  | 'examples'
  | 'exercises'
  | 'competitive'
  | 'Selected NCERT Exercises'
  | 'Reference & Competitive Edge'
  | 'Core Derivations'
  | 'Selected NCERT Examples';

export type NoteBlockType =
  | 'derivation'
  | 'concept'
  | 'table'
  | 'comparison'
  | 'definition'
  | 'symbols'
  | 'formula'
  | 'application'
  | 'applications';

export interface PhysicsEntry {
  id: string;
  classLevel: ClassLevel;
  chapterNum: number;
  category: ContentCategory;
  title: string;
  sourceBadge: string;
  pyqTag?: string;
  blockType?: NoteBlockType;
  blockLabel?: string;
  cbqGroup?: 'conceptual' | 'numerical' | 'ar-case';
  questionDiagram?: string;
  solutionDiagram?: string;
  content: string;
  updatedAt?: string;
}

export interface PrebuiltDiagram {
  caption: string;
  svg: string;
}

export type McqOptionKey = 'A' | 'B' | 'C' | 'D';

export interface ChapterMcqItem {
  id: string;
  questionNum: number;
  topicTag: string;
  category?: 'conceptual' | 'numerical';
  difficulty: 'NCERT Concept' | 'CBSE Standard' | 'HOTS' | 'Numerical';
  stem: string;
  options: Record<McqOptionKey, string>;
  correctAnswer: McqOptionKey;
  explanation: string;
}

export interface SyllabusChapter {
  num: number;
  title: string;
}

export interface FormulaRow {
  quantity: string;
  formula: string;
  siUnit: string;
  dimensions?: string;
  note?: string;
}

export interface BoardGraphItem {
  id: string;
  title: string;
  examFrequency: string;
  keyTakeaway: string;
  svgOrTikz: string;
}

export interface ChapterFormulaSheet {
  classLevel: ClassLevel;
  chapterNum: number;
  chapterTitle: string;
  unitLabel: string;
  unitWeightage: string;
  formulas: FormulaRow[];
  graphs: BoardGraphItem[];
}

export interface UnitWeightageGroup {
  unitCode: string;
  unitTitle: string;
  marksLabel: string;
  chapters: number[];
}

