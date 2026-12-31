import type {
  GeneratedCbtPaper,
  JeeCbtMode,
  JeeCbtQuestion,
  JeeCbtSubjectId,
} from '../../utils/jeeCbtLoader';
import {
  checkNumericalAnswer,
  parseOfficialMcqKeys,
} from '../../utils/jeePhysicsMath';

export type NtaQuestionStatus =
  | 'not_viewed'
  | 'not_attempted'
  | 'attempted'
  | 'marked'
  | 'answered_marked';

export interface QuestionResponseState {
  status: NtaQuestionStatus;
  answer: string;
  bookmarked: boolean;
  timeSpentSeconds: number;
}

export interface PersistedCbtSession {
  version: 1;
  paper: GeneratedCbtPaper;
  responses: Record<string, QuestionResponseState>;
  activeSubject: JeeCbtSubjectId;
  activeIndex: number;
  remainingSeconds: number;
  startedAt: number;
  savedAt: number;
}

export interface CbtHistoryEntry {
  id: string;
  title: string;
  mode: JeeCbtMode;
  subjects: JeeCbtSubjectId[];
  totalQuestions: number;
  totalMarks: number;
  score: number;
  correct: number;
  incorrect: number;
  unattempted: number;
  accuracyPct: number;
  timeTakenSeconds: number;
  durationSeconds: number;
  completedAt: number;
}

export interface GradedQuestionResult {
  question: JeeCbtQuestion;
  response: QuestionResponseState;
  evaluated: boolean;
  outcome: 'correct' | 'incorrect' | 'unattempted';
  marksAwarded: number;
}

export interface SectionBreakdown {
  total: number;
  attempted: number;
  correct: number;
  incorrect: number;
  unattempted: number;
  score: number;
  maxMarks: number;
}

export interface SubjectBreakdown {
  subject: JeeCbtSubjectId;
  sectionA: SectionBreakdown;
  sectionB: SectionBreakdown;
  combined: SectionBreakdown;
}

export interface ExamScorecard {
  totalQuestions: number;
  totalMarks: number;
  score: number;
  correct: number;
  incorrect: number;
  unattempted: number;
  attempted: number;
  accuracyPct: number;
  timeTakenSeconds: number;
  bySubject: SubjectBreakdown[];
  results: GradedQuestionResult[];
}

export const CBT_SESSION_STORAGE_KEY = 'fluxlab_jee_cbt_session_v1';
export const CBT_HISTORY_STORAGE_KEY = 'fluxlab_jee_cbt_history_v1';

export function createEmptyResponse(): QuestionResponseState {
  return {
    status: 'not_viewed',
    answer: '',
    bookmarked: false,
    timeSpentSeconds: 0,
  };
}

export function loadPersistedSession(): PersistedCbtSession | null {
  try {
    const raw = localStorage.getItem(CBT_SESSION_STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as PersistedCbtSession;
    if (
      !parsed ||
      parsed.version !== 1 ||
      !parsed.paper ||
      !Array.isArray(parsed.paper.subjects) ||
      parsed.paper.subjects.length === 0
    ) {
      return null;
    }
    return parsed;
  } catch {
    return null;
  }
}

export function savePersistedSession(session: PersistedCbtSession): void {
  try {
    localStorage.setItem(CBT_SESSION_STORAGE_KEY, JSON.stringify(session));
  } catch {
    // Ignore quota / privacy mode errors
  }
}

export function clearPersistedSession(): void {
  try {
    localStorage.removeItem(CBT_SESSION_STORAGE_KEY);
  } catch {
    // Ignore storage errors
  }
}

export function loadCbtHistory(): CbtHistoryEntry[] {
  try {
    const raw = localStorage.getItem(CBT_HISTORY_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as CbtHistoryEntry[]).slice(0, 20) : [];
  } catch {
    return [];
  }
}

export function appendCbtHistory(entry: CbtHistoryEntry): CbtHistoryEntry[] {
  const existing = loadCbtHistory().filter((e) => e.id !== entry.id);
  const next = [entry, ...existing].slice(0, 20);
  try {
    localStorage.setItem(CBT_HISTORY_STORAGE_KEY, JSON.stringify(next));
  } catch {
    // Ignore storage errors
  }
  return next;
}

export function formatNtaCountdown(totalSeconds: number): string {
  const clamped = Math.max(0, Math.floor(totalSeconds));
  const hrs = Math.floor(clamped / 3600);
  const mins = Math.floor((clamped % 3600) / 60);
  const secs = clamped % 60;
  const pad = (n: number) => String(n).padStart(2, '0');
  if (hrs > 0) {
    return `${hrs}h: ${pad(mins)}m: ${pad(secs)}s`;
  }
  return `${pad(mins)}m: ${pad(secs)}s`;
}

export function formatDurationCompact(totalSeconds: number): string {
  const clamped = Math.max(0, Math.round(totalSeconds));
  const hrs = Math.floor(clamped / 3600);
  const mins = Math.floor((clamped % 3600) / 60);
  const secs = clamped % 60;
  if (hrs > 0) return `${hrs}h ${mins}m ${secs}s`;
  if (mins > 0) return `${mins}m ${secs}s`;
  return `${secs}s`;
}

export function formatQuestionTime(totalSeconds: number): string {
  const s = Math.max(0, Math.round(totalSeconds));
  if (s < 60) return `${s}s`;
  const m = Math.floor(s / 60);
  const r = s % 60;
  return r > 0 ? `${m}m ${r}s` : `${m}m`;
}

export function countStatuses(
  questions: JeeCbtQuestion[],
  responses: Record<string, QuestionResponseState>,
): Record<NtaQuestionStatus, number> {
  const counts: Record<NtaQuestionStatus, number> = {
    attempted: 0,
    not_attempted: 0,
    marked: 0,
    not_viewed: 0,
    answered_marked: 0,
  };
  for (const q of questions) {
    const status = responses[q.uid]?.status ?? 'not_viewed';
    counts[status] += 1;
  }
  return counts;
}

function emptySectionBreakdown(): SectionBreakdown {
  return {
    total: 0,
    attempted: 0,
    correct: 0,
    incorrect: 0,
    unattempted: 0,
    score: 0,
    maxMarks: 0,
  };
}

function addResultToSection(sec: SectionBreakdown, res: GradedQuestionResult): void {
  sec.total += 1;
  sec.maxMarks += 4;
  sec.score += res.marksAwarded;
  if (res.outcome === 'correct') {
    sec.attempted += 1;
    sec.correct += 1;
  } else if (res.outcome === 'incorrect') {
    sec.attempted += 1;
    sec.incorrect += 1;
  } else {
    sec.unattempted += 1;
  }
}

export function evaluateCbtExam(
  paper: GeneratedCbtPaper,
  responses: Record<string, QuestionResponseState>,
  timeTakenSeconds: number,
): ExamScorecard {
  const results: GradedQuestionResult[] = [];
  const bySubject: SubjectBreakdown[] = [];

  for (const sid of paper.subjects) {
    const qs = paper.questionsBySubject[sid] ?? [];
    const sectionA = emptySectionBreakdown();
    const sectionB = emptySectionBreakdown();
    const combined = emptySectionBreakdown();

    for (const q of qs) {
      const resp = responses[q.uid] ?? createEmptyResponse();
      const trimmedAnswer = resp.answer.trim();
      // Per NTA rules: both "Attempted" and "Answered & Marked for Review" are evaluated
      const isEvaluated =
        (resp.status === 'attempted' || resp.status === 'answered_marked') &&
        trimmedAnswer.length > 0;

      let outcome: 'correct' | 'incorrect' | 'unattempted' = 'unattempted';
      let marksAwarded = 0;

      if (isEvaluated) {
        let isCorrect = false;
        if (q.question_type === 'MCQ') {
          const officialKeys = parseOfficialMcqKeys(q.correct_answer);
          isCorrect = officialKeys.includes(trimmedAnswer.toUpperCase());
        } else {
          isCorrect = checkNumericalAnswer(trimmedAnswer, q.correct_answer);
        }
        if (isCorrect) {
          outcome = 'correct';
          marksAwarded = 4;
        } else {
          outcome = 'incorrect';
          marksAwarded = -1;
        }
      }

      const graded: GradedQuestionResult = {
        question: q,
        response: resp,
        evaluated: isEvaluated,
        outcome,
        marksAwarded,
      };
      results.push(graded);

      if (q.section === 'A') addResultToSection(sectionA, graded);
      else addResultToSection(sectionB, graded);
      addResultToSection(combined, graded);
    }

    bySubject.push({ subject: sid, sectionA, sectionB, combined });
  }

  const totalQuestions = results.length;
  const totalMarks = totalQuestions * 4;
  const correct = results.filter((r) => r.outcome === 'correct').length;
  const incorrect = results.filter((r) => r.outcome === 'incorrect').length;
  const unattempted = totalQuestions - correct - incorrect;
  const attempted = correct + incorrect;
  const score = correct * 4 - incorrect;
  const accuracyPct = attempted > 0 ? Math.round((correct / attempted) * 100) : 0;

  return {
    totalQuestions,
    totalMarks,
    score,
    correct,
    incorrect,
    unattempted,
    attempted,
    accuracyPct,
    timeTakenSeconds,
    bySubject,
    results,
  };
}
