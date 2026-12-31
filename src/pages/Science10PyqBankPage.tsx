import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Download,
  FileText,
  FlaskConical,
  HelpCircle,
  Image as ImageIcon,
  Search,
  ShieldCheck,
  X,
} from 'lucide-react';
import {
  SCIENCE10_PYQ_CHAPTERS,
  SCIENCE10_PYQ_SUMMARY,
  type Science10Branch,
} from '../data/science10PyqCatalog';

type Science10BranchFilter = 'All' | Science10Branch;

const SCIENCE10_BRANCH_PILL_STYLES: Record<Science10Branch, string> = {
  Chemistry:
    'bg-teal-50 dark:bg-cyan-950/50 border-teal-200/80 dark:border-cyan-800/60 text-teal-800 dark:text-cyan-300',
  Biology:
    'bg-emerald-50 dark:bg-emerald-950/50 border-emerald-200/80 dark:border-emerald-800/60 text-emerald-800 dark:text-emerald-300',
  Physics:
    'bg-indigo-50 dark:bg-indigo-950/50 border-indigo-200/80 dark:border-indigo-800/60 text-indigo-800 dark:text-indigo-300',
};

export interface Science10PyqBankPageProps {
  onNavigateHome: () => void;
  onOpenChapter: (slug: string, tab?: 'read' | 'quiz') => void;
}

export const Science10PyqBankPage: React.FC<Science10PyqBankPageProps> = ({
  onNavigateHome,
  onOpenChapter,
}) => {
  const [branchFilter, setBranchFilter] = useState<Science10BranchFilter>('All');
  const [query, setQuery] = useState<string>('');

  const filteredChapters = useMemo(() => {
    const q = query.trim().toLowerCase();
    return SCIENCE10_PYQ_CHAPTERS.filter((ch) => {
      if (branchFilter !== 'All' && ch.branch !== branchFilter) return false;
      if (!q) return true;
      return (
        ch.title.toLowerCase().includes(q) ||
        ch.branch.toLowerCase().includes(q) ||
        ch.slug.toLowerCase().includes(q) ||
        `ch ${ch.chapterNo}`.includes(q) ||
        `chapter ${ch.chapterNo}`.includes(q)
      );
    });
  }, [branchFilter, query]);

  return (
    <div className="min-h-[calc(100vh-4rem)] w-full bg-[#f8f7f4] dark:bg-[#0b1120] text-slate-900 dark:text-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 space-y-8">
        {/* Top Breadcrumb Bar */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <button
            type="button"
            onClick={onNavigateHome}
            className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-slate-600 dark:text-slate-400 hover:text-[#0c3b46] dark:hover:text-cyan-300 transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            <span>Back to Learning Hub</span>
          </button>

          <Link
            to="/pyq-bank"
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-slate-200 dark:border-slate-700 bg-white dark:bg-[#111827] hover:border-cyan-500/50 text-xs font-semibold text-slate-700 dark:text-slate-200 transition-colors"
          >
            <span>Class XII Physics (042) PYQs</span>
            <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
          </Link>
        </div>

        {/* Editorial Hero Header */}
        <header className="rounded-[26px] border border-emerald-200/80 dark:border-emerald-500/25 bg-white dark:bg-[#111827] p-6 sm:p-8 lg:p-10 shadow-xs space-y-5">
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 dark:bg-emerald-950/50 border border-emerald-200/80 dark:border-emerald-700/60 text-[11px] font-bold uppercase tracking-[0.12em] text-emerald-800 dark:text-emerald-300">
              <FlaskConical className="w-3.5 h-3.5" aria-hidden="true" />
              CBSE Class X · Code {SCIENCE10_PYQ_SUMMARY.code}
            </span>
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#eefaf4] dark:bg-teal-950/40 border border-teal-200/80 dark:border-teal-800/60 text-[11px] font-semibold text-teal-800 dark:text-teal-300">
              <ShieldCheck className="w-3.5 h-3.5" aria-hidden="true" />
              2026–27 Rationalised Syllabus
            </span>
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-800/60 text-[11px] font-semibold text-amber-800 dark:text-amber-300 tabular-nums">
              {SCIENCE10_PYQ_SUMMARY.chapters} of {SCIENCE10_PYQ_SUMMARY.chapters} Ready Online
            </span>
          </div>

          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5">
            <div className="space-y-3 max-w-4xl">
              <h1
                className="text-2xl sm:text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white leading-tight"
                style={{ fontFamily: "'Source Serif 4', Georgia, serif" }}
              >
                Class X Science (Code 086) • PYQ Bank &amp; Interactive Quiz
              </h1>
              <p className="text-sm sm:text-[15.5px] text-slate-600 dark:text-slate-300 leading-relaxed">
                Complete topic-wise CBSE Class X Science archive across Chemistry, Biology, and Physics
                ({SCIENCE10_PYQ_SUMMARY.span}), featuring read-only high-resolution WebP pages with
                embedded diagrams, interactive MCQ &amp; Assertion–Reason quizzes, and Official CBSE
                Key Notes.
              </p>
            </div>

            <button
              type="button"
              onClick={() => onOpenChapter('ch01', 'quiz')}
              className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full bg-emerald-700 hover:bg-emerald-800 dark:bg-emerald-400 dark:hover:bg-emerald-300 text-white dark:text-slate-950 text-xs sm:text-sm font-bold shadow-xs transition-colors whitespace-nowrap shrink-0 self-start lg:self-auto cursor-pointer"
            >
              <HelpCircle className="w-4 h-4" aria-hidden="true" />
              <span>Start Ch 1 Quiz ({SCIENCE10_PYQ_SUMMARY.quizTotal} Total)</span>
            </button>
          </div>

          {/* Summary Telemetry Strip */}
          <div className="pt-4 border-t border-slate-200/80 dark:border-slate-800 flex flex-wrap items-center gap-x-3 gap-y-2 text-xs sm:text-sm font-semibold text-slate-700 dark:text-slate-200 tabular-nums">
            <span>{SCIENCE10_PYQ_SUMMARY.chapters} Chapters</span>
            <span className="text-slate-300 dark:text-slate-600" aria-hidden="true">·</span>
            <span>{SCIENCE10_PYQ_SUMMARY.pyqs.toLocaleString('en-IN')} PYQs</span>
            <span className="text-slate-300 dark:text-slate-600" aria-hidden="true">·</span>
            <span>{SCIENCE10_PYQ_SUMMARY.marks.toLocaleString('en-IN')} Marks</span>
            <span className="text-slate-300 dark:text-slate-600" aria-hidden="true">·</span>
            <span className="text-emerald-700 dark:text-emerald-300">
              {SCIENCE10_PYQ_SUMMARY.quizTotal.toLocaleString('en-IN')} Quiz Qs
            </span>
            <span className="text-slate-300 dark:text-slate-600" aria-hidden="true">·</span>
            <span>{SCIENCE10_PYQ_SUMMARY.pages} Pages</span>
            <span className="text-slate-300 dark:text-slate-600" aria-hidden="true">·</span>
            <span>{SCIENCE10_PYQ_SUMMARY.diagrams} Diagrams</span>
          </div>

          {/* Branch Filter Pills + Quick Search */}
          <div className="pt-1 flex flex-col md:flex-row md:items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-2">
              {(
                [
                  { id: 'All', label: 'All (13)' },
                  { id: 'Chemistry', label: 'Chemistry (Ch 1–4)' },
                  { id: 'Biology', label: 'Biology (Ch 5–8, 13)' },
                  { id: 'Physics', label: 'Physics (Ch 9–12)' },
                ] as Array<{ id: Science10BranchFilter; label: string }>
              ).map((pill) => {
                const active = branchFilter === pill.id;
                return (
                  <button
                    key={pill.id}
                    type="button"
                    onClick={() => setBranchFilter(pill.id)}
                    aria-pressed={active}
                    className={`px-3.5 py-1.5 rounded-full text-xs font-bold whitespace-nowrap transition-all cursor-pointer ${
                      active
                        ? 'bg-[#0c3b46] text-white dark:bg-cyan-400 dark:text-slate-950 shadow-2xs'
                        : 'bg-slate-100 dark:bg-slate-800 border border-slate-200/80 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:bg-slate-200/80 dark:hover:bg-slate-700'
                    }`}
                  >
                    {pill.label}
                  </button>
                );
              })}
            </div>

            <div className="relative w-full md:w-72 shrink-0">
              <Search
                className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Filter chapters…"
                aria-label="Filter Class X Science chapters"
                className="w-full pl-9 pr-8 py-2 rounded-full bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-xs sm:text-sm text-slate-900 dark:text-slate-100 placeholder:text-slate-400 dark:placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-emerald-500 dark:focus:ring-cyan-400"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery('')}
                  aria-label="Clear chapter filter"
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 rounded-full text-slate-400 hover:text-slate-700 dark:hover:text-white cursor-pointer"
                >
                  <X className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
              )}
            </div>
          </div>
        </header>

        {/* Featured Diagram-Based PYQ Bank & Interactive Quiz Banner */}
        <section
          aria-label="Diagram-Based PYQ Bank and Interactive Quiz"
          className="rounded-[26px] border border-emerald-300/80 dark:border-emerald-500/35 bg-gradient-to-br from-emerald-50/90 via-white to-teal-50/75 dark:from-emerald-950/40 dark:via-[#111827] dark:to-cyan-950/35 p-6 sm:p-7 shadow-xs flex flex-col lg:flex-row lg:items-center justify-between gap-5"
        >
          <div className="space-y-3 min-w-0 max-w-3xl">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-emerald-700 text-white dark:bg-emerald-400 dark:text-slate-950 text-[10.5px] font-bold uppercase tracking-[0.11em]">
                <ImageIcon className="w-3 h-3" aria-hidden="true" />
                NEW • Free PDF + Quiz
              </span>
              <span className="text-[11px] font-semibold text-emerald-800 dark:text-emerald-300 tabular-nums">
                2022–2027 CBSE Board Archive
              </span>
            </div>

            <h2
              className="text-xl sm:text-2xl font-extrabold tracking-tight text-slate-900 dark:text-white leading-snug"
              style={{ fontFamily: "'Source Serif 4', Georgia, serif" }}
            >
              Diagram-Based PYQ Bank &amp; Interactive Quiz (Biology • Physics • Chemistry)
            </h2>

            <div className="flex flex-wrap items-center gap-2">
              {[
                '236 Diagram PYQs',
                '251 Cropped Diagrams',
                '104-Page Free PDF',
                '68 Quiz Qs with Solutions',
              ].map((pill) => (
                <span
                  key={pill}
                  className="inline-flex items-center px-2.5 py-1 rounded-full bg-white/90 dark:bg-slate-900/75 border border-emerald-200/80 dark:border-emerald-700/60 text-[11px] font-semibold text-slate-700 dark:text-slate-200 tabular-nums"
                >
                  {pill}
                </span>
              ))}
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            <Link
              to="/pyq-bank/class-10-science-diagrams"
              className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full bg-emerald-700 hover:bg-emerald-800 dark:bg-emerald-400 dark:hover:bg-emerald-300 text-white dark:text-slate-950 text-xs sm:text-sm font-bold shadow-xs transition-colors whitespace-nowrap"
            >
              <HelpCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>Start Diagram Quiz Mode</span>
            </Link>
            <a
              href="/downloads/FluxLab_Class10_Science_Diagram_Based_PYQs.pdf"
              download="FluxLab_Class10_Science_Diagram_Based_PYQs.pdf"
              className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-full border border-emerald-300 dark:border-emerald-600/70 bg-white dark:bg-slate-900 hover:bg-emerald-50 dark:hover:bg-emerald-950/50 text-emerald-900 dark:text-emerald-200 text-xs sm:text-sm font-bold transition-colors whitespace-nowrap"
            >
              <Download className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>Download Free PDF (3.7 MB)</span>
            </a>
          </div>
        </section>

        {/* Responsive 1 / 2 / 3 Column Grid of All 13 Class X Science Chapter Cards */}
        <section aria-label="Class X Science chapter-wise PYQ Bank index">
          {filteredChapters.length === 0 ? (
            <div className="rounded-[22px] border border-slate-200/90 dark:border-slate-800 bg-white dark:bg-[#111827] p-10 text-center space-y-2">
              <p className="text-sm font-bold text-slate-900 dark:text-white">
                No chapters match &ldquo;{query}&rdquo;
              </p>
              <button
                type="button"
                onClick={() => {
                  setQuery('');
                  setBranchFilter('All');
                }}
                className="inline-flex items-center px-4 py-2 rounded-full bg-[#0c3b46] dark:bg-cyan-400 text-white dark:text-slate-950 text-xs font-bold cursor-pointer"
              >
                Reset filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {filteredChapters.map((ch) => {
                const chCode = `Ch ${ch.chapterNo < 10 ? `0${ch.chapterNo}` : ch.chapterNo}`;
                return (
                  <article
                    key={ch.slug}
                    className="group rounded-[22px] border border-slate-200/90 dark:border-slate-800 bg-white dark:bg-[#111827] hover:border-emerald-500/45 dark:hover:border-cyan-500/50 p-5 sm:p-6 shadow-2xs hover:shadow-md hover:-translate-y-0.5 transition-all flex flex-col justify-between gap-5"
                  >
                    <div className="space-y-3">
                      <div className="flex items-center justify-between gap-2">
                        <div className="flex items-center gap-1.5">
                          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full bg-slate-100 dark:bg-slate-800 border border-slate-200/80 dark:border-slate-700 font-mono text-[11px] font-bold tracking-wider text-slate-700 dark:text-slate-200">
                            {chCode}
                          </span>
                          <span
                            className={`inline-flex items-center px-2.5 py-0.5 rounded-full border text-[10.5px] font-bold whitespace-nowrap ${SCIENCE10_BRANCH_PILL_STYLES[ch.branch]}`}
                          >
                            {ch.branch}
                          </span>
                        </div>
                        <span className="text-[11px] font-semibold text-slate-500 dark:text-slate-400 tabular-nums whitespace-nowrap">
                          {ch.yearRange}
                        </span>
                      </div>

                      <h2
                        className="text-lg font-bold leading-snug text-slate-900 dark:text-white group-hover:text-emerald-800 dark:group-hover:text-cyan-300 transition-colors min-h-[2.75rem]"
                        style={{ fontFamily: "'Source Serif 4', Georgia, serif" }}
                      >
                        {ch.title}
                      </h2>

                      <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs font-medium text-slate-600 dark:text-slate-300 tabular-nums">
                        <span className="inline-flex items-center gap-1">
                          <FileText
                            className="w-3.5 h-3.5 text-slate-400 dark:text-slate-500"
                            aria-hidden="true"
                          />
                          {ch.pyqCount} PYQs
                        </span>
                        <span className="text-slate-300 dark:text-slate-600" aria-hidden="true">·</span>
                        <span>{ch.pageCount} Pages</span>
                        <span className="text-slate-300 dark:text-slate-600" aria-hidden="true">·</span>
                        <span className="text-emerald-700 dark:text-cyan-300 font-semibold">
                          {ch.quizCount} Quiz Qs
                        </span>
                      </div>
                    </div>

                    {/* Direct Action Buttons */}
                    <div className="pt-3.5 border-t border-slate-200/80 dark:border-slate-800 grid grid-cols-2 gap-2">
                      <button
                        type="button"
                        onClick={() => onOpenChapter(ch.slug)}
                        className="inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl bg-[#0c3b46] hover:bg-[#114f5c] dark:bg-cyan-400 dark:hover:bg-cyan-300 text-white dark:text-slate-950 text-[11.5px] font-bold transition-colors cursor-pointer whitespace-nowrap"
                      >
                        <BookOpen className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                        <span>Read-Only Bank</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => onOpenChapter(ch.slug, 'quiz')}
                        className="inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/80 hover:bg-slate-100 dark:hover:bg-slate-700 text-slate-800 dark:text-slate-100 text-[11.5px] font-bold transition-colors cursor-pointer whitespace-nowrap"
                      >
                        <HelpCircle
                          className="w-3.5 h-3.5 shrink-0 text-emerald-700 dark:text-cyan-300"
                          aria-hidden="true"
                        />
                        <span>Practice Quiz</span>
                      </button>
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </section>

        {/* Footer Summary Notice */}
        <footer className="rounded-2xl border border-slate-200/80 dark:border-slate-800 bg-white/80 dark:bg-slate-900/60 px-5 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs text-slate-500 dark:text-slate-400">
          <span>
            Free Online Reading Mode renders high-resolution read-only WebP pages directly inside FluxLab.
          </span>
          <span className="font-medium text-emerald-700 dark:text-emerald-300 shrink-0 tabular-nums">
            {SCIENCE10_PYQ_SUMMARY.mcqTotal} MCQs · {SCIENCE10_PYQ_SUMMARY.arTotal} Assertion–Reason Live
          </span>
        </footer>
      </div>
    </div>
  );
};
