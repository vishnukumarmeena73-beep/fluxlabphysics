import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowLeft,
  Award,
  Bookmark,
  CheckCircle2,
  Clock,
  MinusCircle,
  RotateCcw,
  Target,
  XCircle,
  ZoomIn,
} from 'lucide-react';
import {
  JEE_CBT_SUBJECTS,
  renderCbtQuestionHtml,
  resolveCbtOptionValue,
  type GeneratedCbtPaper,
  type JeeCbtSubjectId,
} from '../../utils/jeeCbtLoader';
import {
  formatPhysicsSolution,
  renderJeeSolutionLineHtml,
} from '../../utils/formatJeeSolution';
import {
  formatJeeShiftBadge,
  parseOfficialMcqKeys,
  renderJeePhysicsMath,
} from '../../utils/jeePhysicsMath';
import {
  formatDurationCompact,
  formatQuestionTime,
  type ExamScorecard,
  type GradedQuestionResult,
} from './cbtTypes';

type ReviewFilter = 'all' | 'incorrect' | 'correct' | 'unattempted' | 'bookmarked';

interface CbtScorecardViewProps {
  paper: GeneratedCbtPaper;
  scorecard: ExamScorecard;
  katexReadyTick: number;
  onRetakeNew: () => void;
  onBackToSetup: () => void;
  onZoomImage: (src: string, alt: string) => void;
}

const ReviewQuestionCard: React.FC<{
  item: GradedQuestionResult;
  katexReadyTick: number;
  onZoomImage: (src: string, alt: string) => void;
}> = ({ item, katexReadyTick, onZoomImage }) => {
  const { question, response, outcome, marksAwarded } = item;
  const subCfg = JEE_CBT_SUBJECTS[question.subject];

  const stemHtml = useMemo(
    () => renderCbtQuestionHtml(question.question_text),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [question.question_text, katexReadyTick],
  );

  const solutionLines = useMemo(() => {
    const { lines } = formatPhysicsSolution(question.solution);
    return lines.map((line) => ({
      ...line,
      html: renderJeeSolutionLineHtml(line.text),
    }));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [question.solution, katexReadyTick]);

  const officialKeys = useMemo(
    () => (question.question_type === 'MCQ' ? parseOfficialMcqKeys(question.correct_answer) : []),
    [question.correct_answer, question.question_type],
  );

  const optionEntries = useMemo(() => {
    if (!question.options) return [];
    const order = ['A', 'B', 'C', 'D', 'E'];
    return Object.entries(question.options).sort(([a], [b]) => {
      const ia = order.indexOf(a.toUpperCase());
      const ib = order.indexOf(b.toUpperCase());
      return (ia === -1 ? 99 : ia) - (ib === -1 ? 99 : ib);
    });
  }, [question.options]);

  const badgeTone =
    outcome === 'correct'
      ? 'bg-emerald-50 border-emerald-200 text-emerald-800'
      : outcome === 'incorrect'
        ? 'bg-rose-50 border-rose-200 text-rose-800'
        : 'bg-slate-100 border-slate-200 text-slate-700';

  const marksTone =
    marksAwarded > 0
      ? 'bg-emerald-600 text-white'
      : marksAwarded < 0
        ? 'bg-rose-600 text-white'
        : 'bg-slate-200 text-slate-700';

  return (
    <article className="rounded-2xl border border-slate-200 bg-white shadow-xs p-5 sm:p-6 space-y-4">
      {/* Header Meta */}
      <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-slate-100">
        <div className="flex flex-wrap items-center gap-2">
          <span className="inline-flex items-center px-2.5 py-1 rounded-md bg-slate-900 text-white text-xs font-bold tabular-nums">
            {subCfg.shortLabel} • Q{question.displayNumber}
          </span>
          <span className="inline-flex items-center px-2 py-0.5 rounded-md bg-slate-100 border border-slate-200 text-[11px] font-semibold text-slate-700">
            Section {question.section} • {question.question_type}
          </span>
          <span className="inline-flex items-center px-2 py-0.5 rounded-md bg-blue-50 border border-blue-200 text-[11px] font-semibold text-blue-800">
            {question.chapter}
          </span>
          {question.topic && (
            <span className="inline-flex items-center px-2 py-0.5 rounded-md bg-slate-50 border border-slate-200 text-[11px] font-medium text-slate-600">
              {question.topic}
            </span>
          )}
          <span className="text-[11px] font-semibold text-slate-500 tabular-nums">
            {formatJeeShiftBadge(question.year, question.session, question.shift)}
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {response.bookmarked && (
            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-amber-50 border border-amber-300 text-[11px] font-bold text-amber-800">
              <Bookmark className="w-3 h-3 fill-current" aria-hidden="true" />
              Bookmarked
            </span>
          )}
          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-slate-100 text-[11px] font-semibold text-slate-600 tabular-nums">
            <Clock className="w-3 h-3" aria-hidden="true" />
            {formatQuestionTime(response.timeSpentSeconds)}
          </span>
          <span className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full border text-[11px] font-bold ${badgeTone}`}>
            {outcome === 'correct' && <CheckCircle2 className="w-3 h-3" aria-hidden="true" />}
            {outcome === 'incorrect' && <XCircle className="w-3 h-3" aria-hidden="true" />}
            {outcome === 'unattempted' && <MinusCircle className="w-3 h-3" aria-hidden="true" />}
            {outcome === 'correct' ? 'Correct' : outcome === 'incorrect' ? 'Incorrect' : 'Unattempted'}
          </span>
          <span className={`inline-flex items-center px-2 py-0.5 rounded-md text-[11px] font-bold tabular-nums ${marksTone}`}>
            {marksAwarded > 0 ? `+${marksAwarded}` : marksAwarded}
          </span>
        </div>
      </div>

      {/* Stem */}
      <div
        className="text-[15px] leading-relaxed text-slate-900 break-words"
        dangerouslySetInnerHTML={{ __html: stemHtml }}
      />

      {/* Diagram */}
      {question.diagramUrl && (
        <div className="bg-white p-3 rounded-xl border border-slate-200 max-w-md mx-auto relative group">
          <button
            type="button"
            onClick={() => onZoomImage(question.diagramUrl!, `Diagram for ${question.id}`)}
            className="w-full block cursor-zoom-in"
          >
            <img
              src={question.diagramUrl}
              loading="lazy"
              alt="Question diagram"
              className="w-full h-auto max-h-72 object-contain mx-auto rounded"
            />
            <span className="absolute top-2.5 right-2.5 w-7 h-7 rounded-full bg-slate-900/75 text-white inline-flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
              <ZoomIn className="w-3.5 h-3.5" aria-hidden="true" />
            </span>
          </button>
        </div>
      )}

      {/* MCQ Options Review */}
      {question.question_type === 'MCQ' && optionEntries.length > 0 && (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
          {optionEntries.map(([key, rawVal]) => {
            const optKey = key.toUpperCase();
            const parsed = resolveCbtOptionValue(rawVal, question.subjectBasePath);
            const isOfficial = officialKeys.includes(optKey);
            const isUserChoice = item.evaluated && response.answer.trim().toUpperCase() === optKey;

            let cls = 'border-slate-200 bg-slate-50/70 text-slate-700';
            let pill = 'bg-white border-slate-300 text-slate-700';
            if (isOfficial) {
              cls = 'border-emerald-500 bg-emerald-50 text-emerald-950';
              pill = 'bg-emerald-600 border-emerald-600 text-white';
            } else if (isUserChoice && !isOfficial) {
              cls = 'border-rose-500 bg-rose-50 text-rose-950';
              pill = 'bg-rose-600 border-rose-600 text-white';
            }

            return (
              <div
                key={optKey}
                className={`rounded-xl border px-3.5 py-2.5 flex items-start gap-2.5 ${cls}`}
              >
                <span className={`w-6 h-6 rounded-full border text-xs font-bold inline-flex items-center justify-center shrink-0 mt-0.5 ${pill}`}>
                  {optKey}
                </span>
                <div className="min-w-0 flex-1 space-y-1.5">
                  {parsed.text && (
                    <div
                      className="text-sm leading-relaxed break-words"
                      dangerouslySetInnerHTML={{
                        __html: renderJeePhysicsMath(parsed.text),
                      }}
                    />
                  )}
                  {parsed.imageUrl && (
                    <div className="bg-white p-1.5 rounded border border-slate-200 max-w-[220px]">
                      <img
                        src={parsed.imageUrl}
                        loading="lazy"
                        alt={`Option ${optKey}`}
                        className="w-full h-auto max-h-32 object-contain mx-auto"
                      />
                    </div>
                  )}
                </div>
                {isOfficial && (
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-1" aria-label="Official answer" />
                )}
                {isUserChoice && !isOfficial && (
                  <XCircle className="w-4 h-4 text-rose-600 shrink-0 mt-1" aria-label="Your incorrect choice" />
                )}
              </div>
            );
          })}
        </div>
      )}

      {/* Response vs Official Summary Strip */}
      <div className="flex flex-wrap items-center gap-3 rounded-xl border border-slate-200 bg-slate-50 px-4 py-2.5 text-xs sm:text-sm">
        <span>
          <span className="text-slate-500 font-medium">Your Response:</span>{' '}
          <strong className="font-mono tabular-nums text-slate-900">
            {item.evaluated
              ? response.answer
              : response.status === 'marked' && response.answer.trim()
                ? `${response.answer} (Marked only — not evaluated)`
                : 'Not attempted'}
          </strong>
        </span>
        <span className="text-slate-300">|</span>
        <span>
          <span className="text-slate-500 font-medium">Official Key:</span>{' '}
          <strong className="font-mono tabular-nums text-emerald-700">
            {question.correct_answer}
          </strong>
        </span>
        {response.status === 'answered_marked' && (
          <span className="ml-auto inline-flex items-center px-2 py-0.5 rounded bg-purple-100 text-purple-800 text-[11px] font-semibold">
            Answered &amp; Marked (Evaluated)
          </span>
        )}
      </div>

      {/* Stacked Worked Textbook Solution */}
      {solutionLines.length > 0 && (
        <div className="rounded-xl border border-sky-200 bg-sky-50/55 p-4 sm:p-5 space-y-2.5">
          <div className="text-xs font-bold uppercase tracking-wider text-sky-800">
            Worked Solution
          </div>
          <div className="space-y-2 text-[14.5px] sm:text-[15px] leading-7 text-slate-800 break-words">
            {solutionLines.map((line, idx) => (
              <div
                key={idx}
                className={
                  line.isConclusion
                    ? 'border-l-2 border-emerald-500 bg-emerald-500/10 pl-3 pr-2 py-1.5 rounded-r-md font-medium text-emerald-950 overflow-x-auto overflow-y-hidden'
                    : line.isEquationHeavy
                      ? 'pl-3 py-0.5 border-l-2 border-slate-400/40 overflow-x-auto overflow-y-hidden'
                      : undefined
                }
                dangerouslySetInnerHTML={{ __html: line.html }}
              />
            ))}
          </div>
        </div>
      )}
    </article>
  );
};

export const CbtScorecardView: React.FC<CbtScorecardViewProps> = ({
  paper,
  scorecard,
  katexReadyTick,
  onRetakeNew,
  onBackToSetup,
  onZoomImage,
}) => {
  const [filter, setFilter] = useState<ReviewFilter>('all');
  const [subjectFilter, setSubjectFilter] = useState<'all' | JeeCbtSubjectId>('all');

  const bookmarkedCount = useMemo(
    () => scorecard.results.filter((r) => r.response.bookmarked).length,
    [scorecard.results],
  );

  const filteredResults = useMemo(() => {
    return scorecard.results.filter((item) => {
      if (subjectFilter !== 'all' && item.question.subject !== subjectFilter) {
        return false;
      }
      if (filter === 'incorrect') return item.outcome === 'incorrect';
      if (filter === 'correct') return item.outcome === 'correct';
      if (filter === 'unattempted') return item.outcome === 'unattempted';
      if (filter === 'bookmarked') return item.response.bookmarked;
      return true;
    });
  }, [scorecard.results, filter, subjectFilter]);

  const scorePct =
    scorecard.totalMarks > 0
      ? Math.max(0, Math.round((scorecard.score / scorecard.totalMarks) * 100))
      : 0;

  return (
    <div
      className="min-h-screen bg-slate-50 text-slate-900 pb-16"
      style={{ colorScheme: 'light' }}
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-6 sm:py-8 space-y-6">
        {/* Top Action Strip */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={onBackToSetup}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-300 bg-white hover:bg-slate-100 text-xs sm:text-sm font-semibold text-slate-700 cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" aria-hidden="true" />
              New Test Setup
            </button>
            <Link
              to="/jee-physics"
              className="text-xs sm:text-sm font-semibold text-slate-600 hover:text-blue-700"
            >
              Back to JEE Physics Hub
            </Link>
          </div>

          <button
            type="button"
            onClick={onRetakeNew}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#1d4ed8] hover:bg-blue-800 text-white text-xs sm:text-sm font-bold shadow-xs cursor-pointer"
          >
            <RotateCcw className="w-4 h-4" aria-hidden="true" />
            Generate Fresh Mock
          </button>
        </div>

        {/* Hero Scorecard Summary */}
        <section className="rounded-2xl border border-slate-200 bg-white shadow-sm overflow-hidden">
          <div className="bg-gradient-to-r from-[#0f172a] via-[#1e3a8a] to-[#1d4ed8] px-6 py-6 text-white">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
              <div className="space-y-1">
                <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-white/15 border border-white/25 text-[11px] font-bold uppercase tracking-wider">
                  <Award className="w-3.5 h-3.5 text-amber-300" aria-hidden="true" />
                  NTA CBT Scorecard Summary
                </div>
                <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
                  {paper.title}
                </h1>
                <p className="text-xs sm:text-sm text-blue-100">
                  Evaluated with official JEE Main marking (+4 correct, −1 wrong in both Section A &amp; B, 0 unattempted).
                </p>
              </div>

              <div className="rounded-2xl bg-white/10 backdrop-blur-sm border border-white/20 px-6 py-4 text-center shrink-0 min-w-[170px]">
                <div className="text-[11px] font-bold uppercase tracking-wider text-blue-100">
                  Final Score
                </div>
                <div className="text-3xl sm:text-4xl font-black tabular-nums leading-tight mt-0.5">
                  {scorecard.score}
                  <span className="text-lg font-semibold text-blue-200">
                    /{scorecard.totalMarks}
                  </span>
                </div>
                <div className="text-xs font-semibold text-amber-300 tabular-nums mt-0.5">
                  {scorePct}% of max marks
                </div>
              </div>
            </div>
          </div>

          {/* KPI Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 divide-y sm:divide-y-0 divide-x divide-slate-100 border-b border-slate-200">
            <div className="p-4 text-center">
              <div className="inline-flex items-center gap-1 text-xs font-semibold text-slate-500">
                <Target className="w-3.5 h-3.5 text-blue-600" aria-hidden="true" />
                Accuracy
              </div>
              <div className="text-2xl font-extrabold text-slate-900 tabular-nums mt-1">
                {scorecard.accuracyPct}%
              </div>
              <div className="text-[11px] text-slate-500 tabular-nums">
                {scorecard.attempted}/{scorecard.totalQuestions} attempted
              </div>
            </div>
            <div className="p-4 text-center">
              <div className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-700">
                <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
                Correct
              </div>
              <div className="text-2xl font-extrabold text-emerald-700 tabular-nums mt-1">
                {scorecard.correct}
              </div>
              <div className="text-[11px] text-emerald-600 tabular-nums">
                +{scorecard.correct * 4} marks
              </div>
            </div>
            <div className="p-4 text-center">
              <div className="inline-flex items-center gap-1 text-xs font-semibold text-rose-700">
                <XCircle className="w-3.5 h-3.5" aria-hidden="true" />
                Incorrect
              </div>
              <div className="text-2xl font-extrabold text-rose-700 tabular-nums mt-1">
                {scorecard.incorrect}
              </div>
              <div className="text-[11px] text-rose-600 tabular-nums">
                −{scorecard.incorrect} marks
              </div>
            </div>
            <div className="p-4 text-center">
              <div className="inline-flex items-center gap-1 text-xs font-semibold text-slate-600">
                <MinusCircle className="w-3.5 h-3.5" aria-hidden="true" />
                Unattempted
              </div>
              <div className="text-2xl font-extrabold text-slate-700 tabular-nums mt-1">
                {scorecard.unattempted}
              </div>
              <div className="text-[11px] text-slate-500">0 marks</div>
            </div>
            <div className="p-4 text-center col-span-2 sm:col-span-1">
              <div className="inline-flex items-center gap-1 text-xs font-semibold text-slate-600">
                <Clock className="w-3.5 h-3.5 text-indigo-600" aria-hidden="true" />
                Time Taken
              </div>
              <div className="text-2xl font-extrabold text-slate-900 tabular-nums mt-1">
                {formatDurationCompact(scorecard.timeTakenSeconds)}
              </div>
              <div className="text-[11px] text-slate-500 tabular-nums">
                of {Math.round(paper.durationSeconds / 60)} min limit
              </div>
            </div>
          </div>

          {/* Subject-wise + Section A/B Breakdown Table */}
          <div className="p-5 overflow-x-auto">
            <h2 className="text-sm font-bold text-slate-800 mb-3">
              Subject &amp; Section Breakdown
            </h2>
            <table className="w-full min-w-[640px] text-xs sm:text-sm border-collapse">
              <thead>
                <tr className="bg-slate-100 text-slate-700 text-left">
                  <th className="border border-slate-200 px-3 py-2 font-bold">Subject</th>
                  <th className="border border-slate-200 px-3 py-2 font-bold">Section</th>
                  <th className="border border-slate-200 px-3 py-2 font-bold text-center">Qs</th>
                  <th className="border border-slate-200 px-3 py-2 font-bold text-center">Correct (+4)</th>
                  <th className="border border-slate-200 px-3 py-2 font-bold text-center">Wrong (−1)</th>
                  <th className="border border-slate-200 px-3 py-2 font-bold text-center">Skipped</th>
                  <th className="border border-slate-200 px-3 py-2 font-bold text-right">Score</th>
                </tr>
              </thead>
              <tbody>
                {scorecard.bySubject.map((sub) => {
                  const cfg = JEE_CBT_SUBJECTS[sub.subject];
                  return (
                    <React.Fragment key={sub.subject}>
                      {sub.sectionA.total > 0 && (
                        <tr>
                          <td className="border border-slate-200 px-3 py-2 font-semibold text-slate-800" rowSpan={sub.sectionB.total > 0 ? 3 : 2}>
                            {cfg.label}
                          </td>
                          <td className="border border-slate-200 px-3 py-2 text-slate-600">
                            Section A (MCQs)
                          </td>
                          <td className="border border-slate-200 px-3 py-2 text-center tabular-nums">{sub.sectionA.total}</td>
                          <td className="border border-slate-200 px-3 py-2 text-center tabular-nums text-emerald-700 font-semibold">{sub.sectionA.correct}</td>
                          <td className="border border-slate-200 px-3 py-2 text-center tabular-nums text-rose-700 font-semibold">{sub.sectionA.incorrect}</td>
                          <td className="border border-slate-200 px-3 py-2 text-center tabular-nums text-slate-500">{sub.sectionA.unattempted}</td>
                          <td className="border border-slate-200 px-3 py-2 text-right tabular-nums font-semibold">{sub.sectionA.score}/{sub.sectionA.maxMarks}</td>
                        </tr>
                      )}
                      {sub.sectionB.total > 0 && (
                        <tr>
                          {sub.sectionA.total === 0 && (
                            <td className="border border-slate-200 px-3 py-2 font-semibold text-slate-800" rowSpan={2}>
                              {cfg.label}
                            </td>
                          )}
                          <td className="border border-slate-200 px-3 py-2 text-slate-600">
                            Section B (Numericals)
                          </td>
                          <td className="border border-slate-200 px-3 py-2 text-center tabular-nums">{sub.sectionB.total}</td>
                          <td className="border border-slate-200 px-3 py-2 text-center tabular-nums text-emerald-700 font-semibold">{sub.sectionB.correct}</td>
                          <td className="border border-slate-200 px-3 py-2 text-center tabular-nums text-rose-700 font-semibold">{sub.sectionB.incorrect}</td>
                          <td className="border border-slate-200 px-3 py-2 text-center tabular-nums text-slate-500">{sub.sectionB.unattempted}</td>
                          <td className="border border-slate-200 px-3 py-2 text-right tabular-nums font-semibold">{sub.sectionB.score}/{sub.sectionB.maxMarks}</td>
                        </tr>
                      )}
                      <tr className="bg-slate-50 font-bold text-slate-900">
                        <td className="border border-slate-200 px-3 py-2">Subtotal</td>
                        <td className="border border-slate-200 px-3 py-2 text-center tabular-nums">{sub.combined.total}</td>
                        <td className="border border-slate-200 px-3 py-2 text-center tabular-nums text-emerald-700">{sub.combined.correct}</td>
                        <td className="border border-slate-200 px-3 py-2 text-center tabular-nums text-rose-700">{sub.combined.incorrect}</td>
                        <td className="border border-slate-200 px-3 py-2 text-center tabular-nums text-slate-600">{sub.combined.unattempted}</td>
                        <td className="border border-slate-200 px-3 py-2 text-right tabular-nums">{sub.combined.score}/{sub.combined.maxMarks}</td>
                      </tr>
                    </React.Fragment>
                  );
                })}
              </tbody>
            </table>
          </div>
        </section>

        {/* Review Filter Bar */}
        <section className="space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <h2 className="text-lg font-extrabold text-slate-900">
              Question-by-Question Review &amp; Worked Solutions
            </h2>

            {paper.subjects.length > 1 && (
              <div className="flex flex-wrap items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => setSubjectFilter('all')}
                  className={`px-3 py-1 rounded-full text-xs font-bold cursor-pointer ${
                    subjectFilter === 'all'
                      ? 'bg-slate-900 text-white'
                      : 'bg-white border border-slate-300 text-slate-700 hover:bg-slate-100'
                  }`}
                >
                  All Subjects
                </button>
                {paper.subjects.map((sid) => (
                  <button
                    key={sid}
                    type="button"
                    onClick={() => setSubjectFilter(sid)}
                    className={`px-3 py-1 rounded-full text-xs font-bold cursor-pointer ${
                      subjectFilter === sid
                        ? 'bg-[#1d4ed8] text-white'
                        : 'bg-white border border-slate-300 text-slate-700 hover:bg-slate-100'
                    }`}
                  >
                    {JEE_CBT_SUBJECTS[sid].label}
                  </button>
                ))}
              </div>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {(
              [
                { id: 'all', label: `All (${scorecard.totalQuestions})` },
                { id: 'incorrect', label: `Incorrect (${scorecard.incorrect})` },
                { id: 'correct', label: `Correct (${scorecard.correct})` },
                { id: 'unattempted', label: `Unattempted (${scorecard.unattempted})` },
                { id: 'bookmarked', label: `Bookmarked (${bookmarkedCount})` },
              ] as Array<{ id: ReviewFilter; label: string }>
            ).map((pill) => {
              const active = filter === pill.id;
              return (
                <button
                  key={pill.id}
                  type="button"
                  onClick={() => setFilter(pill.id)}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-bold tabular-nums transition-colors cursor-pointer ${
                    active
                      ? 'bg-[#0f766e] text-white shadow-xs'
                      : 'bg-white border border-slate-300 text-slate-700 hover:bg-slate-100'
                  }`}
                >
                  {pill.label}
                </button>
              );
            })}
          </div>

          {filteredResults.length === 0 ? (
            <div className="rounded-2xl border border-slate-200 bg-white p-10 text-center space-y-2">
              <p className="text-sm font-bold text-slate-800">
                No questions match this filter.
              </p>
              <button
                type="button"
                onClick={() => {
                  setFilter('all');
                  setSubjectFilter('all');
                }}
                className="inline-flex items-center px-4 py-1.5 rounded-full bg-slate-900 text-white text-xs font-bold cursor-pointer"
              >
                Show All Questions
              </button>
            </div>
          ) : (
            <div className="space-y-4">
              {filteredResults.map((item) => (
                <ReviewQuestionCard
                  key={item.question.uid}
                  item={item}
                  katexReadyTick={katexReadyTick}
                  onZoomImage={onZoomImage}
                />
              ))}
            </div>
          )}
        </section>
      </div>
    </div>
  );
};
