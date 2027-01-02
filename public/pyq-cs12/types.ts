export type QuestionType =
  | 'mcq'
  | 'assertion_reason'
  | 'find_output'
  | 'spot_error'
  | 'write_python'
  | 'file_handling'
  | 'stack_code'
  | 'sql_query'
  | 'sql_output'
  | 'network_case_study';

export type CsUnit = 'Unit I' | 'Unit II' | 'Unit III';

export interface MarkingPoint {
  mark: string;
  point: string;
}

export interface DryRunStep {
  step: number;
  line: string;
  state: Record<string, string>;
  output?: string;
  note: string;
}

export interface ErrorDiffLine {
  lineNo: number;
  code: string;
  hasError?: boolean;
  underlinedTokens?: string[];
  reason?: string;
}

export interface VirtualFile {
  filename: string;
  fileType: 'text' | 'csv' | 'binary_spec';
  content: string;
}

export interface SqlResultTable {
  partLabel?: string;
  columns: string[];
  rows: Array<Array<string | number | null>>;
}

export interface SqlPayload {
  databaseName?: string;
  sqlSchema: string;
  sampleRows: string;
  expectedQuery: string[];
  expectedOutput: SqlResultTable[];
  dialectNote?: string;
}

export interface NetworkEdge {
  from: string;
  to: string;
  distanceM: number;
}

export interface NetworkPayload {
  organization: string;
  hqLocation?: string;
  networkBlocks: string[];
  distanceMatrix: NetworkEdge[];
  computerCounts: Record<string, number>;
  verifiedServerBlock: string;
  verifiedMstEdges: NetworkEdge[];
  verifiedMstTotalM: number;
  repeaterLinks: NetworkEdge[];
}

export interface PyqQuestion {
  id: string;
  chapterId: string;
  unit: CsUnit;
  topic: string;
  questionType: QuestionType;
  marks: number;
  years: string[];
  questionText: string;
  options?: string[];
  correctOption?: string;
  codeSnippet?: string;
  expectedStdout?: string;
  dryRunTrace?: DryRunStep[];
  buggyLines?: ErrorDiffLine[];
  fixedLines?: ErrorDiffLine[];
  sampleFiles?: VirtualFile[];
  sqlPayload?: SqlPayload;
  networkPayload?: NetworkPayload;
  solution: string;
  markingScheme: MarkingPoint[];
}

export interface ChapterMeta {
  id: string;
  chapterNumber: number;
  unit: CsUnit;
  unitMarks: number;
  title: string;
  file: string;
  questionCount: number;
  totalMarks: number;
  questionTypes: Partial<Record<QuestionType, number>>;
}

export interface Cs12Manifest {
  subject: string;
  code: string;
  session: string;
  route: string;
  dataFolder: string;
  totalPapersIndexed: number;
  sourcePapers: string[];
  totalQuestions: number;
  totalMarks: number;
  interactivePayloads: {
    runnablePython: number;
    dryRunTraces: number;
    spotErrorDiffs: number;
    virtualFileLabs: number;
    liveSqlLabs: number;
    networkCaseStudies: number;
  };
  questionTypeBreakdown: Record<string, number>;
  chapters: ChapterMeta[];
}
