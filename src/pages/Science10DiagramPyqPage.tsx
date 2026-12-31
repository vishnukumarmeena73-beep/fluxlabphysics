import React, { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ChevronUp,
  Download,
  Eye,
  EyeOff,
  FileText,
  FlaskConical,
  Image as ImageIcon,
  Loader2,
  RotateCcw,
  X,
  XCircle,
  ZoomIn,
} from 'lucide-react';

export interface Science10DiagramPyqPageProps {
  onBackToScience10: () => void;
}

type SectionTabId = 'all' | 'biology' | 'physics' | 'chemistry';
type DiagramBranch = 'Biology' | 'Physics' | 'Chemistry';

interface DiagramQuizTable {
  headers: string[];
  rows: string[][];
}

interface DiagramQuizQuestion {
  id: string;
  section: DiagramBranch;
  chapterNum: number;
  chapterSlug: string;
  chapterTitle: string;
  topic?: string;
  type: string;
  question: string;
  options: [string, string, string, string];
  correctIndex: 0 | 1 | 2 | 3;
  correctOption?: string;
  correctText?: string;
  source: string;
  keyNote?: string;
  solution: string;
  diagram: string;
  table?: DiagramQuizTable;
}

interface DiagramQuizPayload {
  title?: string;
  section?: string;
  slug?: string;
  yearRange?: string;
  quizCount: number;
  mcqCount?: number;
  arCount?: number;
  questions: DiagramQuizQuestion[];
}

interface SectionTabConfig {
  id: SectionTabId;
  label: string;
  count: number;
  jsonUrl: string;
  activeClass: string;
}

const PDF_DOWNLOAD_URL = '/downloads/FluxLab_Class10_Science_Diagram_Based_PYQs.pdf';
const PDF_FILE_NAME = 'FluxLab_Class10_Science_Diagram_Based_PYQs.pdf';
const OPTION_LETTERS = ['A', 'B', 'C', 'D'] as const;

const SECTION_TABS: SectionTabConfig[] = [
  {
    id: 'all',
    label: 'All',
    count: 68,
    jsonUrl: '/pyq-diagram-quizzes-science10/all.json',
    activeClass: 'bg-[#0c3b46] text-white dark:bg-cyan-400 dark:text-slate-950 shadow-2xs',
  },
  {
    id: 'biology',
    label: 'Biology',
    count: 23,
    jsonUrl: '/pyq-diagram-quizzes-science10/biology.json',
    activeClass: 'bg-emerald-700 text-white dark:bg-emerald-400 dark:text-slate-950 shadow-2xs',
  },
  {
    id: 'physics',
    label: 'Physics',
    count: 22,
    jsonUrl: '/pyq-diagram-quizzes-science10/physics.json',
    activeClass: 'bg-indigo-700 text-white dark:bg-indigo-400 dark:text-slate-950 shadow-2xs',
  },
  {
    id: 'chemistry',
    label: 'Chemistry',
    count: 23,
    jsonUrl: '/pyq-diagram-quizzes-science10/chemistry.json',
    activeClass: 'bg-teal-700 text-white dark:bg-teal-400 dark:text-slate-950 shadow-2xs',
  },
];

const SECTION_BADGE_STYLES: Record<DiagramBranch, string> = {
  Biology:
    'bg-emerald-50 dark:bg-emerald-950/50 border-emerald-200/80 dark:border-emerald-800/60 text-emerald-800 dark:text-emerald-300',
  Physics:
    'bg-indigo-50 dark:bg-indigo-950/50 border-indigo-200/80 dark:border-indigo-800/60 text-indigo-800 dark:text-indigo-300',
  Chemistry:
    'bg-teal-50 dark:bg-cyan-950/50 border-teal-200/80 dark:border-cyan-800/60 text-teal-800 dark:text-cyan-300',
};

const PDF_SECTION_SUMMARY = [
  {
    id: 'biology',
    title: 'Section A: Biology',
    chapters: 'Ch 5, 6, 7, 8, 13',
    total: 61,
    objective: 23,
    subjective: 38,
    diagrams: 67,
    marks: 160,
    badgeClass: SECTION_BADGE_STYLES.Biology,
  },
  {
    id: 'physics',
    title: 'Section B: Physics',
    chapters: 'Ch 9, 10, 11, 12',
    total: 125,
    objective: 22,
    subjective: 103,
    diagrams: 134,
    marks: 366,
    badgeClass: SECTION_BADGE_STYLES.Physics,
  },
  {
    id: 'chemistry',
    title: 'Section C: Chemistry',
    chapters: 'Ch 1, 2, 3, 4',
    total: 50,
    objective: 23,
    subjective: 27,
    diagrams: 50,
    marks: 115,
    badgeClass: SECTION_BADGE_STYLES.Chemistry,
  },
] as const;

/* Module-level in-memory cache so tab switching is instant */
const DIAGRAM_QUIZ_CACHE = new Map<string, DiagramQuizPayload>();

function escapeHtml(raw: string): string {
  return raw
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function getKatexApi(): {
  renderToString: (expr: string, opts: Record<string, unknown>) => string;
} | null {
  if (typeof window === 'undefined') return null;
  const k = (window as unknown as { katex?: { renderToString?: unknown } }).katex;
  if (k && typeof k.renderToString === 'function') {
    return k as { renderToString: (expr: string, opts: Record<string, unknown>) => string };
  }
  return null;
}

/**
 * KaTeX-safe renderer matching Science10PyqReaderPage & PyqQuizDeck:
 * 1. Extract $$...$$ and $...$ math tokens BEFORE HTML-escaping plain text.
 * 2. Defensively decode &lt; / &gt; / &amp; before katex.renderToString.
 * 3. Always pass { throwOnError: false, strict: 'ignore' }.
 */
function renderDiagramMath(raw: string | undefined): string {
  if (!raw) return '';
  const katex = getKatexApi();
  const mathTokens: Array<{ expr: string; displayMode: boolean }> = [];

  const tokenized = raw.replace(/\$\$([\s\S]+?)\$\$|\$([^$\n]+?)\$/g, (_, displayExpr, inlineExpr) => {
    const idx = mathTokens.length;
    mathTokens.push({
      expr: (displayExpr ?? inlineExpr ?? '') as string,
      displayMode: displayExpr !== undefined,
    });
    return `\uE000S10DMATH_${idx}\uE001`;
  });

  let html = escapeHtml(tokenized).replace(/\n/g, '<br />');

  html = html.replace(/\uE000S10DMATH_(\d+)\uE001/g, (_, idxStr: string) => {
    const token = mathTokens[Number(idxStr)];
    if (!token) return '';
    const cleaned = token.expr
      .replace(/&lt;/g, '<')
      .replace(/&gt;/g, '>')
      .replace(/&amp;/g, '&')
      .replace(/(\\[,;:! ])\s*\^/g, '$1{}^');

    if (!katex) {
      return `<code>${escapeHtml(cleaned)}</code>`;
    }
    try {
      return katex.renderToString(cleaned, {
        displayMode: token.displayMode,
        throwOnError: false,
        strict: 'ignore',
      });
    } catch {
      return `<code>${escapeHtml(cleaned)}</code>`;
    }
  });

  return html;
}

function normalizeDiagramSrc(diagram: string): string {
  return diagram.startsWith('/') ? diagram : `/${diagram}`;
}

export const Science10DiagramPyqPage: React.FC<Science10DiagramPyqPageProps> = ({
  onBackToScience10,
}) => {
  const [activeTab, setActiveTab] = useState<SectionTabId>('all');
  const activeConfig = useMemo(
    () => SECTION_TABS.find((t) => t.id === activeTab) ?? SECTION_TABS[0],
    [activeTab],
  );

  const [payload, setPayload] = useState<DiagramQuizPayload | null>(
    () => DIAGRAM_QUIZ_CACHE.get(activeConfig.jsonUrl) ?? null,
  );
  const [loading, setLoading] = useState<boolean>(!DIAGRAM_QUIZ_CACHE.has(activeConfig.jsonUrl));
  const [error, setError] = useState<string | null>(null);
  const [retrySeq, setRetrySeq] = useState<number>(0);

  const [currentIndex, setCurrentIndex] = useState<number>(0);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [manualSolutionVisible, setManualSolutionVisible] = useState<Record<string, boolean>>({});
  const [hiddenAfterAnswer, setHiddenAfterAnswer] = useState<Record<string, boolean>>({});
  const [lightboxSrc, setLightboxSrc] = useState<{ src: string; alt: string } | null>(null);

  // Load JSON for the active tab and cleanly reset per-tab quiz state
  useEffect(() => {
    setCurrentIndex(0);
    setAnswers({});
    setManualSolutionVisible({});
    setHiddenAfterAnswer({});
    setError(null);
    setLightboxSrc(null);

    const cached = DIAGRAM_QUIZ_CACHE.get(activeConfig.jsonUrl);
    if (cached) {
      setPayload(cached);
      setLoading(false);
      return;
    }

    let cancelled = false;
    setPayload(null);
    setLoading(true);

    fetch(activeConfig.jsonUrl)
      .then((res) => {
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        return res.json() as Promise<DiagramQuizPayload>;
      })
      .then((data) => {
        if (cancelled) return;
        DIAGRAM_QUIZ_CACHE.set(activeConfig.jsonUrl, data);
        setPayload(data);
        setLoading(false);
      })
      .catch((err) => {
        if (cancelled) return;
        setError(err instanceof Error ? err.message : 'Unable to load diagram quiz data.');
        setLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, [activeConfig.jsonUrl, retrySeq]);

  const questions = payload?.questions ?? [];
  const currentQuestion = questions[currentIndex] ?? null;

  const stats = useMemo(() => {
    let answered = 0;
    let score = 0;
    for (const q of questions) {
      const sel = answers[q.id];
      if (sel !== undefined) {
        answered++;
        if (sel === q.correctIndex) score++;
      }
    }
    const accuracy = answered > 0 ? Math.round((score / answered) * 100) : 0;
    const progressPct = questions.length > 0 ? Math.round((answered / questions.length) * 100) : 0;
    return { total: questions.length, answered, score, accuracy, progressPct };
  }, [questions, answers]);

  // Keyboard navigation for Previous/Next and Escape for Lightbox
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && lightboxSrc) {
        setLightboxSrc(null);
        return;
      }
      if (lightboxSrc) return;
      const target = e.target as HTMLElement | null;
      if (target && ['INPUT', 'TEXTAREA', 'SELECT'].includes(target.tagName)) return;
      if (e.key === 'ArrowLeft' && currentIndex > 0) {
        setCurrentIndex((i) => Math.max(0, i - 1));
      } else if (e.key === 'ArrowRight' && currentIndex < questions.length - 1) {
        setCurrentIndex((i) => Math.min(questions.length - 1, i + 1));
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [lightboxSrc, currentIndex, questions.length]);

  const handleSelectOption = (qId: string, optIdx: number) => {
    if (answers[qId] !== undefined) return;
    setAnswers((prev) => ({ ...prev, [qId]: optIdx }));
    setHiddenAfterAnswer((prev) => ({ ...prev, [qId]: false }));
  };

  const handleToggleSolution = (qId: string) => {
    const answered = answers[qId] !== undefined;
    if (answered) {
      setHiddenAfterAnswer((prev) => ({ ...prev, [qId]: !prev[qId] }));
    } else {
      setManualSolutionVisible((prev) => ({ ...prev, [qId]: !prev[qId] }));
    }
  };

  const handleResetQuiz = () => {
    setAnswers({});
    setManualSolutionVisible({});
    setHiddenAfterAnswer({});
    setCurrentIndex(0);
  };

  const isAnswered = currentQuestion ? answers[currentQuestion.id] !== undefined : false;
  const selectedOption = currentQuestion ? answers[currentQuestion.id] : undefined;
  const isCorrect =
    Boolean(currentQuestion) && isAnswered && selectedOption === currentQuestion?.correctIndex;
  const isSolutionOpen = currentQuestion
    ? isAnswered
      ? !hiddenAfterAnswer[currentQuestion.id]
      : Boolean(manualSolutionVisible[currentQuestion.id])
    : false;
  const solutionLines = currentQuestion?.solution
    ? currentQuestion.solution
        .split('\n')
        .map((line) => line.trim())
        .filter((line) => line.length > 0)
    : [];

  return (
    <div className="min-h-[calc(100vh-4rem)] w-full bg-[#f8f7f4] dark:bg-[#0b1120] text-slate-900 dark:text-slate-100">
      {/* Top Sticky Action Bar with Breadcrumb & Prominent PDF Download */}
      <div className="sticky top-16 z-30 border-b border-slate-200/90 dark:border-slate-800 bg-[#f8f7f4]/95 dark:bg-[#0b1120]/95 backdrop-blur-md">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-2.5 flex flex-wrap items-center justify-between gap-2.5">
          <button
            type="button"
            onClick={onBackToScience10}
            className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-slate-700 dark:text-slate-300 hover:text-[#0c3b46] dark:hover:text-cyan-300 transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>Back to Class X Science PYQ Bank</span>
          </button>

          <a
            href={PDF_DOWNLOAD_URL}
            download={PDF_FILE_NAME}
            className="inline-flex items-center justify-center gap-1.5 px-3.5 sm:px-4 py-2 rounded-full bg-emerald-700 hover:bg-emerald-800 dark:bg-emerald-400 dark:hover:bg-emerald-300 text-white dark:text-slate-950 text-xs font-bold shadow-xs transition-colors whitespace-nowrap"
          >
            <Download className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            <span className="hidden sm:inline">Download Complete 104-Page Diagram PYQ Bank PDF</span>
            <span className="sm:hidden">Download PDF (3.7 MB)</span>
          </a>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-10 space-y-6">
        {/* Editorial Hero Header */}
        <header className="rounded-[26px] border border-emerald-200/80 dark:border-emerald-500/25 bg-white dark:bg-[#111827] p-6 sm:p-8 shadow-xs space-y-5">
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 dark:bg-emerald-950/50 border border-emerald-200/80 dark:border-emerald-700/60 text-[11px] font-bold uppercase tracking-[0.12em] text-emerald-800 dark:text-emerald-300">
              <FlaskConical className="w-3.5 h-3.5" aria-hidden="true" />
              CBSE Class X Science · Code 086
            </span>
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-800/60 text-[11px] font-semibold text-amber-800 dark:text-amber-300 tabular-nums">
              2022–2027 · Free Watermarked PDF
            </span>
          </div>

          <div className="space-y-2.5">
            <h1
              className="text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white leading-tight"
              style={{ fontFamily: "'Source Serif 4', Georgia, serif" }}
            >
              Diagram-Based PYQ Bank &amp; Interactive Quiz
            </h1>
            <p className="text-sm sm:text-[15px] text-slate-600 dark:text-slate-300 leading-relaxed max-w-3xl">
              Practice 68 verified objective diagram-based CBSE MCQs across Biology, Physics, and
              Chemistry with cropped black-line board diagrams and instant KaTeX solutions — or
              download the complete 104-page PDF covering all 236 Objective &amp; Subjective
              diagram PYQs (641 marks).
            </p>
          </div>

          {/* Stats Pills + PDF CTA */}
          <div className="flex flex-wrap items-center gap-2 pt-1">
            {[
              '236 Diagram PYQs',
              '251 Cropped Diagrams',
              '104-Page Free PDF',
              '68 Quiz Qs with Solutions',
            ].map((pill) => (
              <span
                key={pill}
                className="inline-flex items-center px-3 py-1 rounded-full bg-slate-100 dark:bg-slate-800 border border-slate-200/80 dark:border-slate-700 text-[11.5px] font-semibold text-slate-700 dark:text-slate-200 tabular-nums"
              >
                {pill}
              </span>
            ))}
          </div>

          <div className="pt-4 border-t border-slate-200/80 dark:border-slate-800 flex flex-wrap items-center gap-3">
            <a
              href={PDF_DOWNLOAD_URL}
              download={PDF_FILE_NAME}
              className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full bg-emerald-700 hover:bg-emerald-800 dark:bg-emerald-400 dark:hover:bg-emerald-300 text-white dark:text-slate-950 text-xs sm:text-sm font-bold shadow-xs transition-colors"
            >
              <Download className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>Download Free PDF (3.7 MB · 104 Pages)</span>
            </a>

            <Link
              to="/pyq-bank/class-10-science"
              className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-full border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/80 hover:bg-slate-100 dark:hover:bg-slate-700 text-slate-800 dark:text-slate-100 text-xs sm:text-sm font-semibold transition-colors"
            >
              <BookOpen className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>Browse 13-Chapter PYQ Bank</span>
            </Link>
          </div>
        </header>

        {/* Interactive Diagram Quiz Control Bar: Section Tabs + Score + Progress */}
        <section
          aria-label="Diagram quiz section filter and score tracker"
          className="rounded-[24px] border border-slate-200/90 dark:border-slate-800 bg-white dark:bg-[#111827] p-4 sm:p-5 shadow-xs space-y-4"
        >
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
            {/* Section Filter Tabs */}
            <div className="flex flex-wrap items-center gap-1.5" role="tablist" aria-label="Filter diagram quiz by section">
              {SECTION_TABS.map((tab) => {
                const isActive = tab.id === activeTab;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveTab(tab.id)}
                    className={`px-3.5 py-2 rounded-full text-xs font-bold whitespace-nowrap transition-all cursor-pointer tabular-nums ${
                      isActive
                        ? tab.activeClass
                        : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200/80 dark:hover:bg-slate-700'
                    }`}
                  >
                    {tab.label} ({tab.count})
                  </button>
                );
              })}
            </div>

            {/* Reset Quiz Button */}
            <button
              type="button"
              onClick={handleResetQuiz}
              disabled={loading || questions.length === 0}
              className="inline-flex items-center justify-center gap-1.5 px-3.5 py-1.5 rounded-full border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/80 hover:bg-slate-100 dark:hover:bg-slate-700 text-xs font-semibold text-slate-700 dark:text-slate-200 transition-colors cursor-pointer disabled:opacity-50 self-start md:self-auto"
            >
              <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Reset Quiz</span>
            </button>
          </div>

          {/* Live Progress & Score Counter */}
          <div className="pt-3 border-t border-slate-200/80 dark:border-slate-800 space-y-2.5">
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs sm:text-[13px] font-semibold text-slate-700 dark:text-slate-200 tabular-nums">
              <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1">
                <span>
                  Answered {stats.answered} / {stats.total}
                </span>
                <span className="text-slate-300 dark:text-slate-600" aria-hidden="true">
                  ·
                </span>
                <span className="text-emerald-700 dark:text-emerald-400">
                  Score {stats.score}
                </span>
                <span className="text-slate-300 dark:text-slate-600" aria-hidden="true">
                  ·
                </span>
                <span>Accuracy {stats.accuracy}%</span>
              </div>
              {questions.length > 0 && (
                <span className="text-xs font-medium text-slate-500 dark:text-slate-400">
                  Question {currentIndex + 1} of {questions.length}
                </span>
              )}
            </div>

            <div className="h-1.5 w-full rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
              <div
                className="h-full rounded-full bg-gradient-to-r from-[#0c3b46] to-emerald-500 dark:from-cyan-400 dark:to-emerald-400 transition-all duration-300"
                style={{ width: `${stats.progressPct}%` }}
              />
            </div>
          </div>
        </section>

        {/* Interactive Question Card */}
        {loading ? (
          <div
            className="rounded-[24px] border border-slate-200/90 dark:border-slate-800 bg-white dark:bg-[#111827] p-12 text-center shadow-xs space-y-3"
            role="status"
            aria-label="Loading diagram quiz questions"
          >
            <Loader2
              className="w-6 h-6 text-emerald-600 dark:text-cyan-400 animate-spin mx-auto"
              aria-hidden="true"
            />
            <p className="text-sm font-semibold text-slate-700 dark:text-slate-200">
              Loading {activeConfig.count} diagram-based CBSE PYQs for {activeConfig.label}…
            </p>
          </div>
        ) : error || !currentQuestion ? (
          <div className="rounded-[24px] border border-rose-200 dark:border-rose-900/60 bg-white dark:bg-[#111827] p-8 text-center shadow-xs space-y-3">
            <AlertCircle className="w-6 h-6 text-rose-500 mx-auto" aria-hidden="true" />
            <p className="text-sm font-bold text-slate-900 dark:text-white">
              Could not load diagram quiz questions
            </p>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              {error || 'Please check your connection and try again.'}
            </p>
            <button
              type="button"
              onClick={() => setRetrySeq((s) => s + 1)}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#0c3b46] dark:bg-cyan-400 text-white dark:text-slate-950 text-xs font-bold cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Retry</span>
            </button>
          </div>
        ) : (
          <article className="rounded-[24px] border border-slate-200/90 dark:border-slate-800 bg-white dark:bg-[#111827] p-5 sm:p-7 shadow-xs space-y-5">
            {/* Header Row: Question # + Section + Chapter + Source Badge */}
            <div className="flex flex-wrap items-center justify-between gap-2.5">
              <div className="flex flex-wrap items-center gap-2 min-w-0">
                <span className="inline-flex items-center px-2.5 py-0.5 rounded-full bg-slate-100 dark:bg-slate-800 border border-slate-200/80 dark:border-slate-700 font-mono text-[11px] font-bold text-slate-700 dark:text-slate-200 tabular-nums">
                  Q {currentIndex + 1 < 10 ? `0${currentIndex + 1}` : currentIndex + 1}
                </span>
                <span
                  className={`inline-flex items-center px-2.5 py-0.5 rounded-full border text-[11px] font-bold whitespace-nowrap ${
                    SECTION_BADGE_STYLES[currentQuestion.section] ?? SECTION_BADGE_STYLES.Biology
                  }`}
                >
                  {currentQuestion.section}
                </span>
                <span className="inline-flex items-center px-2.5 py-0.5 rounded-full bg-slate-50 dark:bg-slate-800/80 border border-slate-200/80 dark:border-slate-700 text-[11px] font-semibold text-slate-700 dark:text-slate-200">
                  Ch {currentQuestion.chapterNum}: {currentQuestion.chapterTitle}
                </span>
              </div>

              <span className="text-[11px] font-semibold text-amber-800 dark:text-amber-300 bg-amber-50 dark:bg-amber-950/40 border border-amber-200/80 dark:border-amber-800/60 px-2.5 py-0.5 rounded-full whitespace-nowrap">
                {currentQuestion.source}
              </span>
            </div>

            {currentQuestion.topic && (
              <p className="text-[11.5px] font-medium text-slate-500 dark:text-slate-400">
                {currentQuestion.topic}
              </p>
            )}

            {/* Cropped CBSE Diagram inside White-Backed Container with Tap-to-Zoom Lightbox */}
            {currentQuestion.diagram && (
              <div className="flex flex-col items-center gap-1.5">
                <button
                  type="button"
                  onClick={() =>
                    setLightboxSrc({
                      src: normalizeDiagramSrc(currentQuestion.diagram),
                      alt: `CBSE diagram for ${currentQuestion.chapterTitle} (${currentQuestion.source})`,
                    })
                  }
                  aria-label="Zoom diagram full screen"
                  className="group relative bg-white rounded-lg p-3 border border-slate-200 shadow-2xs max-w-full sm:max-w-[540px] cursor-zoom-in focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500"
                >
                  <img
                    src={normalizeDiagramSrc(currentQuestion.diagram)}
                    alt={`CBSE diagram for ${currentQuestion.chapterTitle} (${currentQuestion.source})`}
                    className="block max-w-full h-auto max-h-[340px] mx-auto rounded"
                  />
                  <span className="absolute bottom-2 right-2 inline-flex items-center gap-1 px-2 py-1 rounded-full bg-slate-900/75 text-white text-[10.5px] font-semibold opacity-90 group-hover:opacity-100 transition-opacity">
                    <ZoomIn className="w-3 h-3" aria-hidden="true" />
                    <span>Tap to zoom</span>
                  </span>
                </button>
              </div>
            )}

            {/* Question Stem */}
            <div
              className="text-[16px] sm:text-[17px] leading-[1.72] text-slate-900 dark:text-slate-100 overflow-x-auto"
              style={{ fontFamily: "'Source Serif 4', Georgia, serif" }}
              dangerouslySetInnerHTML={{ __html: renderDiagramMath(currentQuestion.question) }}
            />

            {/* Optional KaTeX Table */}
            {currentQuestion.table &&
              Array.isArray(currentQuestion.table.headers) &&
              Array.isArray(currentQuestion.table.rows) && (
                <div className="overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-700">
                  <table className="w-full text-left border-collapse text-sm">
                    <thead>
                      <tr className="bg-slate-100/90 dark:bg-slate-800/90 border-b border-slate-200 dark:border-slate-700">
                        {currentQuestion.table.headers.map((header, hIdx) => (
                          <th
                            key={hIdx}
                            className="px-3.5 py-2.5 text-xs font-bold text-slate-800 dark:text-slate-100 border-r last:border-r-0 border-slate-200 dark:border-slate-700"
                            dangerouslySetInnerHTML={{ __html: renderDiagramMath(header) }}
                          />
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {currentQuestion.table.rows.map((row, rIdx) => (
                        <tr
                          key={rIdx}
                          className="border-b last:border-b-0 border-slate-200 dark:border-slate-700 bg-white dark:bg-[#0f172a]"
                        >
                          {row.map((cell, cIdx) => (
                            <td
                              key={cIdx}
                              className="px-3.5 py-2 text-[13.5px] text-slate-700 dark:text-slate-200 border-r last:border-r-0 border-slate-200 dark:border-slate-700"
                              dangerouslySetInnerHTML={{ __html: renderDiagramMath(cell) }}
                            />
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}

            {/* 4 Interactive Options (A)-(D) */}
            <div className="grid grid-cols-1 gap-2.5 pt-1">
              {currentQuestion.options.map((optText, optIdx) => {
                const isSelected = selectedOption === optIdx;
                const isRightOpt = optIdx === currentQuestion.correctIndex;

                let cardClasses =
                  'border-slate-200 dark:border-slate-700/90 bg-slate-50/70 dark:bg-slate-900/50 hover:border-[#0c3b46]/45 dark:hover:border-cyan-500/50 text-slate-800 dark:text-slate-200';
                let letterClasses =
                  'bg-white dark:bg-slate-800 border-slate-300 dark:border-slate-600 text-slate-700 dark:text-slate-200';

                if (isAnswered) {
                  if (isRightOpt) {
                    cardClasses =
                      'border-emerald-400 dark:border-emerald-500/70 bg-emerald-50/90 dark:bg-emerald-950/40 text-emerald-950 dark:text-emerald-100';
                    letterClasses =
                      'bg-emerald-600 dark:bg-emerald-500 border-emerald-600 dark:border-emerald-500 text-white';
                  } else if (isSelected && !isRightOpt) {
                    cardClasses =
                      'border-rose-400 dark:border-rose-500/70 bg-rose-50/90 dark:bg-rose-950/40 text-rose-950 dark:text-rose-100';
                    letterClasses =
                      'bg-rose-600 dark:bg-rose-500 border-rose-600 dark:border-rose-500 text-white';
                  } else {
                    cardClasses =
                      'border-slate-200/70 dark:border-slate-800 bg-slate-50/40 dark:bg-slate-900/30 text-slate-500 dark:text-slate-400 opacity-80';
                  }
                }

                return (
                  <button
                    key={optIdx}
                    type="button"
                    onClick={() => handleSelectOption(currentQuestion.id, optIdx)}
                    disabled={isAnswered}
                    className={`w-full rounded-xl border px-3.5 py-2.5 text-left flex items-start gap-3 transition-all ${cardClasses} ${
                      isAnswered ? 'cursor-default' : 'cursor-pointer'
                    }`}
                  >
                    <span
                      className={`w-6 h-6 rounded-full border text-[11px] font-bold flex items-center justify-center shrink-0 mt-0.5 transition-colors ${letterClasses}`}
                    >
                      {OPTION_LETTERS[optIdx]}
                    </span>
                    <span
                      className="text-[14.5px] leading-relaxed flex-1 min-w-0 overflow-x-auto"
                      style={{ fontFamily: "'Source Serif 4', Georgia, serif" }}
                      dangerouslySetInnerHTML={{ __html: renderDiagramMath(optText) }}
                    />
                    {isAnswered && isRightOpt && (
                      <CheckCircle2
                        className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0 mt-1"
                        aria-label="Correct option"
                      />
                    )}
                    {isAnswered && isSelected && !isRightOpt && (
                      <XCircle
                        className="w-4 h-4 text-rose-600 dark:text-rose-400 shrink-0 mt-1"
                        aria-label="Incorrect option"
                      />
                    )}
                  </button>
                );
              })}
            </div>

            {/* Instant Status Banner (after answering) */}
            {isAnswered && (
              <div
                className={`rounded-xl border px-4 py-2.5 flex flex-wrap items-center justify-between gap-2 text-xs font-bold ${
                  isCorrect
                    ? 'bg-emerald-50/80 dark:bg-emerald-950/35 border-emerald-200 dark:border-emerald-800/60 text-emerald-900 dark:text-emerald-200'
                    : 'bg-rose-50/80 dark:bg-rose-950/35 border-rose-200 dark:border-rose-800/60 text-rose-900 dark:text-rose-200'
                }`}
              >
                <span>
                  {isCorrect
                    ? `Correct! Option (${OPTION_LETTERS[currentQuestion.correctIndex]})`
                    : `Incorrect — Correct Option: (${OPTION_LETTERS[currentQuestion.correctIndex]})`}
                </span>
                <span className="font-semibold opacity-85">{currentQuestion.source}</span>
              </div>
            )}

            {/* Official Solution Panel (Auto-revealed on answer; optional Show Solution toggle for quick revision) */}
            {isSolutionOpen && solutionLines.length > 0 && (
              <div
                id={`diagram-solution-${currentQuestion.id}`}
                className="rounded-xl border border-slate-200/80 dark:border-slate-700/80 bg-[#f8f7f4] dark:bg-slate-900/70 px-4 py-3.5 space-y-2"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-sans text-[11px] font-bold uppercase tracking-wider text-slate-600 dark:text-slate-300">
                    Official Solution
                  </span>
                  <span className="text-[10.5px] font-semibold text-emerald-700 dark:text-emerald-300">
                    Option ({OPTION_LETTERS[currentQuestion.correctIndex]})
                  </span>
                </div>
                <div
                  className="space-y-1.5 text-[14.5px] leading-relaxed text-slate-800 dark:text-slate-200 overflow-x-auto pt-2 border-t border-slate-200/70 dark:border-slate-800"
                  style={{ fontFamily: "'Source Serif 4', Georgia, serif" }}
                >
                  {solutionLines.map((line, lIdx) => (
                    <p
                      key={`${currentQuestion.id}-sol-${lIdx}`}
                      className={
                        lIdx === solutionLines.length - 1
                          ? 'font-medium text-slate-950 dark:text-slate-50'
                          : ''
                      }
                      dangerouslySetInnerHTML={{ __html: renderDiagramMath(line) }}
                    />
                  ))}
                </div>
              </div>
            )}

            {/* Bottom Navigation Bar: Previous / Show Solution Toggle / Next */}
            <div className="pt-4 border-t border-slate-200/80 dark:border-slate-800 flex flex-wrap items-center justify-between gap-3">
              <button
                type="button"
                onClick={() => setCurrentIndex((i) => Math.max(0, i - 1))}
                disabled={currentIndex === 0}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/80 hover:bg-slate-100 dark:hover:bg-slate-700 text-xs font-bold text-slate-800 dark:text-slate-100 transition-colors cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed"
              >
                <ChevronLeft className="w-4 h-4" aria-hidden="true" />
                <span>Previous</span>
              </button>

              <button
                type="button"
                onClick={() => handleToggleSolution(currentQuestion.id)}
                aria-expanded={isSolutionOpen}
                aria-controls={`diagram-solution-${currentQuestion.id}`}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 hover:bg-slate-50 dark:hover:bg-slate-800 text-xs font-semibold text-slate-700 dark:text-slate-200 transition-colors cursor-pointer"
              >
                {isSolutionOpen ? (
                  <>
                    <EyeOff className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Hide Solution</span>
                    <ChevronUp className="w-3 h-3" aria-hidden="true" />
                  </>
                ) : (
                  <>
                    <Eye className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Show Solution</span>
                    <ChevronDown className="w-3 h-3" aria-hidden="true" />
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={() => setCurrentIndex((i) => Math.min(questions.length - 1, i + 1))}
                disabled={currentIndex >= questions.length - 1}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#0c3b46] hover:bg-[#114f5c] dark:bg-cyan-400 dark:hover:bg-cyan-300 text-white dark:text-slate-950 text-xs font-bold transition-colors cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed"
              >
                <span>Next</span>
                <ChevronRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </article>
        )}

        {/* Quick Question Jump Strip */}
        {!loading && questions.length > 0 && (
          <section
            aria-label="Quick question navigator"
            className="rounded-[22px] border border-slate-200/90 dark:border-slate-800 bg-white dark:bg-[#111827] p-4 sm:p-5 shadow-xs space-y-3"
          >
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
              <span className="font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                Jump to Question
              </span>
              <span className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
                Use ← / → arrow keys to step quickly
              </span>
            </div>
            <div className="flex flex-wrap gap-1.5">
              {questions.map((q, idx) => {
                const isActive = idx === currentIndex;
                const sel = answers[q.id];
                const answered = sel !== undefined;
                const right = answered && sel === q.correctIndex;

                let btnClass =
                  'bg-slate-100 dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:bg-slate-200/80 dark:hover:bg-slate-700';
                if (answered && right) {
                  btnClass =
                    'bg-emerald-100 dark:bg-emerald-950/60 border-emerald-400/80 dark:border-emerald-600/70 text-emerald-800 dark:text-emerald-200';
                } else if (answered && !right) {
                  btnClass =
                    'bg-rose-100 dark:bg-rose-950/60 border-rose-400/80 dark:border-rose-600/70 text-rose-800 dark:text-rose-200';
                }
                if (isActive) {
                  btnClass += ' ring-2 ring-[#0c3b46] dark:ring-cyan-400 font-extrabold';
                }

                return (
                  <button
                    key={q.id}
                    type="button"
                    onClick={() => setCurrentIndex(idx)}
                    aria-label={`Question ${idx + 1}${answered ? (right ? ' (correct)' : ' (incorrect)') : ''}`}
                    aria-current={isActive ? 'step' : undefined}
                    className={`w-8 h-8 rounded-lg border text-[11px] font-semibold tabular-nums flex items-center justify-center transition-all cursor-pointer ${btnClass}`}
                  >
                    {idx + 1}
                  </button>
                );
              })}
            </div>
          </section>
        )}

        {/* Complete 104-Page PDF Section Breakdown */}
        <section
          aria-label="Complete PDF breakdown across Biology, Physics, and Chemistry"
          className="rounded-[24px] border border-slate-200/90 dark:border-slate-800 bg-white dark:bg-[#111827] p-5 sm:p-6 shadow-xs space-y-4"
        >
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="space-y-1">
              <h2
                className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white"
                style={{ fontFamily: "'Source Serif 4', Georgia, serif" }}
              >
                Inside the Complete 104-Page PDF (236 PYQs · 641 Marks)
              </h2>
              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300">
                Includes all 68 interactive objective MCQs plus 168 subjective diagram-based CBSE
                board questions with 251 cropped diagrams.
              </p>
            </div>

            <a
              href={PDF_DOWNLOAD_URL}
              download={PDF_FILE_NAME}
              className="inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-full bg-emerald-700 hover:bg-emerald-800 dark:bg-emerald-400 dark:hover:bg-emerald-300 text-white dark:text-slate-950 text-xs font-bold whitespace-nowrap shrink-0 transition-colors"
            >
              <Download className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Download PDF (3.7 MB)</span>
            </a>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
            {PDF_SECTION_SUMMARY.map((sec) => (
              <div
                key={sec.id}
                className="rounded-2xl border border-slate-200/80 dark:border-slate-800 bg-[#f8f7f4] dark:bg-slate-900/60 p-4 space-y-2"
              >
                <span
                  className={`inline-flex items-center px-2.5 py-0.5 rounded-full border text-[10.5px] font-bold ${sec.badgeClass}`}
                >
                  {sec.title}
                </span>
                <p className="text-xs font-semibold text-slate-700 dark:text-slate-200">
                  Chapters: {sec.chapters}
                </p>
                <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-[11.5px] text-slate-600 dark:text-slate-300 tabular-nums">
                  <span className="inline-flex items-center gap-1">
                    <FileText className="w-3 h-3 text-slate-400" aria-hidden="true" />
                    {sec.total} PYQs ({sec.objective} Obj + {sec.subjective} Subj)
                  </span>
                </div>
                <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-[11.5px] text-slate-500 dark:text-slate-400 tabular-nums">
                  <span className="inline-flex items-center gap-1">
                    <ImageIcon className="w-3 h-3" aria-hidden="true" />
                    {sec.diagrams} Diagrams
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>{sec.marks} Marks</span>
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>

      {/* Tap-to-Zoom Lightbox Modal */}
      {lightboxSrc && (
        <div
          className="fixed inset-0 z-[90] flex items-center justify-center p-4 sm:p-8 bg-slate-950/80 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
          aria-label="Zoomed diagram view"
          onClick={() => setLightboxSrc(null)}
        >
          <div
            className="relative max-w-4xl w-full max-h-[90vh] bg-white rounded-2xl p-4 sm:p-6 shadow-2xl overflow-auto flex items-center justify-center"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setLightboxSrc(null)}
              aria-label="Close zoomed diagram"
              className="absolute top-3 right-3 w-9 h-9 rounded-full bg-slate-900 text-white hover:bg-slate-700 flex items-center justify-center shadow-md cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400"
            >
              <X className="w-4 h-4" aria-hidden="true" />
            </button>
            <img
              src={lightboxSrc.src}
              alt={lightboxSrc.alt}
              className="block max-w-full max-h-[82vh] w-auto h-auto mx-auto"
            />
          </div>
        </div>
      )}
    </div>
  );
};
