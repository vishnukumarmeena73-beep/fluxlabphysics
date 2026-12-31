import React, { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  BookOpenCheck,
  Clock,
  Download,
  FileText,
  FlaskConical,
  HelpCircle,
  Image as ImageIcon,
  Layers,
  ShieldCheck,
  Sigma,
} from 'lucide-react';
import { PYQ_BANK_CHAPTERS, PYQ_BANK_SUMMARY } from '../data/pyqBankCatalog';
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

export interface PyqBankPageProps {
  onNavigateExplore: () => void;
  onOpenChapter: (slug: string) => void;
  onOpenScience10Chapter?: (slug: string, tab?: 'read' | 'quiz') => void;
}

export const PyqBankPage: React.FC<PyqBankPageProps> = ({
  onNavigateExplore,
  onOpenChapter,
  onOpenScience10Chapter,
}) => {
  const location = useLocation();
  const readyCount = PYQ_BANK_CHAPTERS.filter((c) => c.status === 'ready').length;
  const [science10Branch, setScience10Branch] = useState<Science10BranchFilter>('All');

  useEffect(() => {
    if (location.hash === '#class-10-science') {
      const timer = window.setTimeout(() => {
        document.getElementById('class-10-science')?.scrollIntoView({ behavior: 'smooth' });
      }, 60);
      return () => window.clearTimeout(timer);
    }
    if (
      location.hash === '#class-10-math' ||
      location.hash === '#class-10-math-standard' ||
      location.hash === '#class-10-math-basic'
    ) {
      const timer = window.setTimeout(() => {
        document.getElementById('class-10-math')?.scrollIntoView({ behavior: 'smooth' });
      }, 60);
      return () => window.clearTimeout(timer);
    }
  }, [location.hash]);

  const filteredScience10Chapters =
    science10Branch === 'All'
      ? SCIENCE10_PYQ_CHAPTERS
      : SCIENCE10_PYQ_CHAPTERS.filter((ch) => ch.branch === science10Branch);

  const handleOpenScience10 = (slug: string, tab?: 'read' | 'quiz') => {
    if (onOpenScience10Chapter) {
      onOpenScience10Chapter(slug, tab);
      return;
    }
    const target =
      tab === 'quiz'
        ? `/pyq-bank/class-10-science/${slug}?tab=quiz`
        : `/pyq-bank/class-10-science/${slug}`;
    window.location.assign(target);
  };

  return (
    <div className="min-h-[calc(100vh-4rem)] w-full bg-[#f8f7f4] dark:bg-[#0b1120] text-slate-900 dark:text-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 space-y-8">
        {/* Back Breadcrumb */}
        <div>
          <button
            type="button"
            onClick={onNavigateExplore}
            className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-slate-600 dark:text-slate-400 hover:text-[#0c3b46] dark:hover:text-cyan-300 transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            <span>Back to Explore Hub</span>
          </button>
        </div>

        {/* Editorial Header */}
        <header className="rounded-[26px] border border-slate-200/90 dark:border-slate-800 bg-white dark:bg-[#111827] p-6 sm:p-8 lg:p-10 shadow-xs space-y-5">
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#eef4ff] dark:bg-cyan-950/50 border border-indigo-200/70 dark:border-cyan-800/60 text-[11px] font-bold uppercase tracking-[0.12em] text-indigo-800 dark:text-cyan-300">
              <Layers className="w-3.5 h-3.5" aria-hidden="true" />
              CBSE Class XII · Code {PYQ_BANK_SUMMARY.code}
            </span>
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#eefaf4] dark:bg-emerald-950/40 border border-emerald-200/70 dark:border-emerald-800/60 text-[11px] font-semibold text-emerald-800 dark:text-emerald-300">
              <ShieldCheck className="w-3.5 h-3.5" aria-hidden="true" />
              Rationalised 2026–27 Syllabus
            </span>
            {readyCount > 0 && (
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-800/60 text-[11px] font-semibold text-amber-800 dark:text-amber-300 tabular-nums">
                {readyCount} of {PYQ_BANK_SUMMARY.chapters} Ready Online
              </span>
            )}
          </div>

          <div className="space-y-3 max-w-4xl">
            <h1
              className="text-2xl sm:text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white leading-tight"
              style={{ fontFamily: "'Source Serif 4', Georgia, serif" }}
            >
              CBSE Class XII Physics (042) — Topic-Wise PYQ Bank (2022–2026)
            </h1>
            <p className="text-sm sm:text-[15.5px] text-slate-600 dark:text-slate-300 leading-relaxed">
              This archive compiles {PYQ_BANK_SUMMARY.papers} official CBSE Set-1 question papers
              (Main, Compartment, and Sample Question Papers from 2022–23 to 2026–27), strictly
              filtered to the rationalised 2026–27 syllabus. Every chapter is organized topic-wise
              by NCERT sections with 300 DPI official diagrams, MCQs, Assertion–Reason, Case-Study,
              and Long-Answer questions, plus Official CBSE Answer Keys for objective items.
            </p>
          </div>

          {/* Compact Stat Strip */}
          <div className="pt-4 border-t border-slate-200/80 dark:border-slate-800 flex flex-wrap items-center gap-x-3 gap-y-2 text-xs sm:text-sm font-semibold text-slate-700 dark:text-slate-200 tabular-nums">
            <span>{PYQ_BANK_SUMMARY.chapters} Chapters</span>
            <span className="text-slate-300 dark:text-slate-600" aria-hidden="true">·</span>
            <span>{PYQ_BANK_SUMMARY.questions.toLocaleString('en-IN')} Questions</span>
            <span className="text-slate-300 dark:text-slate-600" aria-hidden="true">·</span>
            <span>{PYQ_BANK_SUMMARY.marks.toLocaleString('en-IN')} Marks</span>
            <span className="text-slate-300 dark:text-slate-600" aria-hidden="true">·</span>
            <span>{PYQ_BANK_SUMMARY.pages} Pages</span>
            <span className="text-slate-300 dark:text-slate-600" aria-hidden="true">·</span>
            <span>{PYQ_BANK_SUMMARY.quizTotal} Interactive Quiz Qs</span>
            <span className="text-slate-300 dark:text-slate-600" aria-hidden="true">·</span>
            <span className="text-teal-700 dark:text-cyan-300">Free Online Reading Mode</span>
          </div>
        </header>

        {/* Responsive 14-Chapter Clickable Grid (1 / 2 / 3 columns) */}
        <section aria-label="Chapter-wise PYQ Bank index">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {PYQ_BANK_CHAPTERS.map((ch) => {
              const isReady = ch.status === 'ready';
              const chCode = `Ch ${ch.chapterNo < 10 ? `0${ch.chapterNo}` : ch.chapterNo}`;
              return (
                <button
                  key={ch.slug}
                  type="button"
                  onClick={() => onOpenChapter(ch.slug)}
                  className="group rounded-[22px] border border-slate-200/90 dark:border-slate-800 bg-white dark:bg-[#111827] hover:border-[#0c3b46]/40 dark:hover:border-cyan-500/50 p-5 sm:p-6 shadow-2xs hover:shadow-md hover:-translate-y-0.5 transition-all text-left flex flex-col justify-between gap-5 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-teal-500"
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between gap-2">
                      <span className="inline-flex items-center px-2.5 py-0.5 rounded-full bg-slate-100 dark:bg-slate-800 border border-slate-200/80 dark:border-slate-700 font-mono text-[11px] font-bold tracking-wider text-slate-700 dark:text-slate-200">
                        {chCode}
                      </span>
                      <span
                        className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full border text-[11px] font-semibold whitespace-nowrap ${
                          isReady
                            ? 'bg-emerald-50 dark:bg-emerald-950/50 border-emerald-200 dark:border-emerald-800/60 text-emerald-700 dark:text-emerald-300'
                            : 'bg-slate-50 dark:bg-slate-800/70 border-slate-200 dark:border-slate-700 text-slate-500 dark:text-slate-400'
                        }`}
                      >
                        {isReady ? (
                          <BookOpenCheck className="w-3 h-3" aria-hidden="true" />
                        ) : (
                          <Clock className="w-3 h-3" aria-hidden="true" />
                        )}
                        {isReady ? 'Read Online' : 'Uploading Soon'}
                      </span>
                    </div>

                    <h2
                      className="text-lg font-bold leading-snug text-slate-900 dark:text-white group-hover:text-[#0c3b46] dark:group-hover:text-cyan-300 transition-colors min-h-[2.75rem]"
                      style={{ fontFamily: "'Source Serif 4', Georgia, serif" }}
                    >
                      {ch.title}
                    </h2>
                  </div>

                  <div className="pt-3.5 border-t border-slate-200/80 dark:border-slate-800 flex items-center justify-between gap-2">
                    <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs font-medium text-slate-600 dark:text-slate-300 tabular-nums">
                      <span className="inline-flex items-center gap-1">
                        <FileText className="w-3.5 h-3.5 text-slate-400 dark:text-slate-500" aria-hidden="true" />
                        {ch.questions} Qs
                      </span>
                      <span className="text-slate-300 dark:text-slate-600" aria-hidden="true">·</span>
                      <span>{ch.marks} Marks</span>
                      <span className="text-slate-300 dark:text-slate-600" aria-hidden="true">·</span>
                      <span>{ch.pageCount} Pages</span>
                      <span className="text-slate-300 dark:text-slate-600" aria-hidden="true">·</span>
                      <span className="text-teal-700 dark:text-cyan-300 font-semibold">
                        {ch.quizCount} Quiz Qs
                      </span>
                    </div>

                    <span
                      aria-hidden="true"
                      className="w-8 h-8 rounded-full shrink-0 flex items-center justify-center bg-slate-100 dark:bg-slate-800 border border-slate-200/80 dark:border-slate-700 text-slate-600 dark:text-slate-300 group-hover:bg-[#0c3b46] group-hover:text-white dark:group-hover:bg-cyan-400 dark:group-hover:text-slate-950 group-hover:border-transparent transition-all"
                    >
                      <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        </section>

        {/* Quiet Notice Footer */}
        <footer className="rounded-2xl border border-slate-200/80 dark:border-slate-800 bg-white/80 dark:bg-slate-900/60 px-5 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs text-slate-500 dark:text-slate-400">
          <span>
            Free Online Reading Mode renders high-resolution read-only WebP pages directly inside FluxLab.
          </span>
          <span className="font-medium text-teal-700 dark:text-cyan-300 shrink-0">
            {PYQ_BANK_SUMMARY.quizTotal} Interactive MCQ &amp; A–R Quiz Qs Live
          </span>
        </footer>

        {/* Divider */}
        <div className="relative pt-4" aria-hidden="true">
          <div className="h-px w-full bg-gradient-to-r from-transparent via-slate-300/90 dark:via-slate-700 to-transparent" />
        </div>

        {/* Class X Science (Code 086) PYQ Bank Section */}
        <section id="class-10-science-pyq-bank" aria-label="Class X Science PYQ Bank" className="space-y-6">
          <div
            id="class-10-science"
            className="scroll-mt-24 rounded-[26px] border border-slate-200/90 dark:border-slate-800 bg-white dark:bg-[#111827] p-6 sm:p-8 shadow-xs space-y-5"
          >
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-teal-50 dark:bg-cyan-950/50 border border-teal-200/70 dark:border-cyan-800/60 text-[11px] font-bold uppercase tracking-[0.12em] text-teal-800 dark:text-cyan-300">
                  <FlaskConical className="w-3.5 h-3.5" aria-hidden="true" />
                  CBSE Class X · Code {SCIENCE10_PYQ_SUMMARY.code}
                </span>
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#eefaf4] dark:bg-emerald-950/40 border border-emerald-200/70 dark:border-emerald-800/60 text-[11px] font-semibold text-emerald-800 dark:text-emerald-300">
                  <ShieldCheck className="w-3.5 h-3.5" aria-hidden="true" />
                  2026–27 Rationalized Syllabus
                </span>
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-800/60 text-[11px] font-semibold text-amber-800 dark:text-amber-300 tabular-nums">
                  {SCIENCE10_PYQ_SUMMARY.chapters} of {SCIENCE10_PYQ_SUMMARY.chapters} Ready Online
                </span>
              </div>
              <Link
                to="/pyq-bank/class-10-science"
                className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-emerald-700 hover:bg-emerald-800 dark:bg-emerald-400 dark:hover:bg-emerald-300 text-white dark:text-slate-950 text-xs font-bold whitespace-nowrap transition-colors"
              >
                <span>Open Dedicated Page</span>
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </Link>
            </div>

            <div className="space-y-2.5 max-w-4xl">
              <h2
                className="text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white leading-tight"
                style={{ fontFamily: "'Source Serif 4', Georgia, serif" }}
              >
                Class X Science (Code 086) • CBSE PYQ Bank
              </h2>
              <p className="text-sm sm:text-[15px] text-slate-600 dark:text-slate-300 leading-relaxed">
                Complete topic-wise CBSE Class X Science archive across Chemistry, Biology, and Physics
                ({SCIENCE10_PYQ_SUMMARY.span}), featuring read-only high-resolution WebP pages with
                embedded diagrams, interactive MCQ &amp; Assertion–Reason quizzes, and Official CBSE
                Key Notes.
              </p>
            </div>

            {/* Summary Telemetry Strip */}
            <div className="pt-4 border-t border-slate-200/80 dark:border-slate-800 flex flex-wrap items-center gap-x-3 gap-y-2 text-xs sm:text-sm font-semibold text-slate-700 dark:text-slate-200 tabular-nums">
              <span>{SCIENCE10_PYQ_SUMMARY.chapters} Chapters</span>
              <span className="text-slate-300 dark:text-slate-600" aria-hidden="true">·</span>
              <span>{SCIENCE10_PYQ_SUMMARY.pyqs.toLocaleString('en-IN')} PYQs</span>
              <span className="text-slate-300 dark:text-slate-600" aria-hidden="true">·</span>
              <span>{SCIENCE10_PYQ_SUMMARY.marks.toLocaleString('en-IN')} Marks</span>
              <span className="text-slate-300 dark:text-slate-600" aria-hidden="true">·</span>
              <span>{SCIENCE10_PYQ_SUMMARY.quizTotal.toLocaleString('en-IN')} Quiz Qs</span>
              <span className="text-slate-300 dark:text-slate-600" aria-hidden="true">·</span>
              <span>{SCIENCE10_PYQ_SUMMARY.pages} Pages</span>
            </div>

            {/* Featured Diagram-Based PYQ Bank & Interactive Quiz Sub-Banner */}
            <div className="rounded-2xl border border-emerald-300/80 dark:border-emerald-500/35 bg-gradient-to-br from-emerald-50/90 via-white to-teal-50/75 dark:from-emerald-950/40 dark:via-slate-900/80 dark:to-cyan-950/35 p-4 sm:p-5 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
              <div className="space-y-2 min-w-0">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-emerald-700 text-white dark:bg-emerald-400 dark:text-slate-950 text-[10px] font-bold uppercase tracking-[0.11em]">
                    <ImageIcon className="w-3 h-3" aria-hidden="true" />
                    NEW • Free PDF + Quiz
                  </span>
                </div>
                <h3
                  className="text-base sm:text-lg font-extrabold tracking-tight text-slate-900 dark:text-white leading-snug"
                  style={{ fontFamily: "'Source Serif 4', Georgia, serif" }}
                >
                  Diagram-Based PYQ Bank &amp; Interactive Quiz (Biology • Physics • Chemistry)
                </h3>
                <div className="flex flex-wrap items-center gap-1.5">
                  {[
                    '236 Diagram PYQs',
                    '251 Cropped Diagrams',
                    '104-Page Free PDF',
                    '68 Quiz Qs with Solutions',
                  ].map((pill) => (
                    <span
                      key={pill}
                      className="inline-flex items-center px-2.5 py-0.5 rounded-full bg-white/90 dark:bg-slate-900/75 border border-emerald-200/80 dark:border-emerald-700/60 text-[11px] font-semibold text-slate-700 dark:text-slate-200 tabular-nums"
                    >
                      {pill}
                    </span>
                  ))}
                </div>
              </div>
              <div className="flex flex-wrap items-center gap-2 shrink-0">
                <Link
                  to="/pyq-bank/class-10-science-diagrams"
                  className="inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-full bg-emerald-700 hover:bg-emerald-800 dark:bg-emerald-400 dark:hover:bg-emerald-300 text-white dark:text-slate-950 text-xs font-bold shadow-xs transition-colors whitespace-nowrap"
                >
                  <HelpCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  <span>Start Diagram Quiz Mode</span>
                </Link>
                <a
                  href="/downloads/FluxLab_Class10_Science_Diagram_Based_PYQs.pdf"
                  download="FluxLab_Class10_Science_Diagram_Based_PYQs.pdf"
                  className="inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-full border border-emerald-300 dark:border-emerald-600/70 bg-white dark:bg-slate-900 hover:bg-emerald-50 dark:hover:bg-emerald-950/50 text-emerald-900 dark:text-emerald-200 text-xs font-bold transition-colors whitespace-nowrap"
                >
                  <Download className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  <span>Download Free PDF (3.7 MB)</span>
                </a>
              </div>
            </div>

            {/* Branch Filter Pills */}
            <div className="flex flex-wrap items-center gap-2 pt-1">
              {(
                [
                  { id: 'All', label: 'All (13)' },
                  { id: 'Chemistry', label: 'Chemistry (Ch 1–4)' },
                  { id: 'Biology', label: 'Biology (Ch 5–8, 13)' },
                  { id: 'Physics', label: 'Physics (Ch 9–12)' },
                ] as Array<{ id: Science10BranchFilter; label: string }>
              ).map((pill) => {
                const active = science10Branch === pill.id;
                return (
                  <button
                    key={pill.id}
                    type="button"
                    onClick={() => setScience10Branch(pill.id)}
                    aria-pressed={active}
                    className={`px-3.5 py-1.5 rounded-full text-xs font-bold whitespace-nowrap transition-all cursor-pointer ${
                      active
                        ? 'bg-[#0c3b46] text-white dark:bg-cyan-400 dark:text-slate-950 shadow-2xs'
                        : 'bg-slate-100 dark:bg-slate-800 border border-slate-200/80 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-200/80 dark:hover:bg-slate-700'
                    }`}
                  >
                    {pill.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Responsive 1 / 2 / 3 Column Grid of 13 Class X Science Chapter Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {filteredScience10Chapters.map((ch) => {
              const chCode = `Ch ${ch.chapterNo < 10 ? `0${ch.chapterNo}` : ch.chapterNo}`;
              return (
                <article
                  key={ch.slug}
                  className="group rounded-[22px] border border-slate-200/90 dark:border-slate-800 bg-white dark:bg-[#111827] hover:border-[#0c3b46]/40 dark:hover:border-cyan-500/50 p-5 sm:p-6 shadow-2xs hover:shadow-md hover:-translate-y-0.5 transition-all flex flex-col justify-between gap-5"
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

                    <h3
                      className="text-lg font-bold leading-snug text-slate-900 dark:text-white group-hover:text-[#0c3b46] dark:group-hover:text-cyan-300 transition-colors min-h-[2.75rem]"
                      style={{ fontFamily: "'Source Serif 4', Georgia, serif" }}
                    >
                      {ch.title}
                    </h3>

                    <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs font-medium text-slate-600 dark:text-slate-300 tabular-nums">
                      <span className="inline-flex items-center gap-1">
                        <FileText className="w-3.5 h-3.5 text-slate-400 dark:text-slate-500" aria-hidden="true" />
                        {ch.pyqCount} PYQs
                      </span>
                      <span className="text-slate-300 dark:text-slate-600" aria-hidden="true">·</span>
                      <span>{ch.pageCount} Pages</span>
                      <span className="text-slate-300 dark:text-slate-600" aria-hidden="true">·</span>
                      <span className="text-teal-700 dark:text-cyan-300 font-semibold">
                        {ch.quizCount} Quiz Qs
                      </span>
                    </div>
                  </div>

                  {/* Direct Action Buttons */}
                  <div className="pt-3.5 border-t border-slate-200/80 dark:border-slate-800 grid grid-cols-2 gap-2">
                    <button
                      type="button"
                      onClick={() => handleOpenScience10(ch.slug)}
                      className="inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl bg-[#0c3b46] hover:bg-[#114f5c] dark:bg-cyan-400 dark:hover:bg-cyan-300 text-white dark:text-slate-950 text-[11.5px] font-bold transition-colors cursor-pointer whitespace-nowrap"
                    >
                      <BookOpen className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                      <span>Read-Only Bank</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => handleOpenScience10(ch.slug, 'quiz')}
                      className="inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/80 hover:bg-slate-100 dark:hover:bg-slate-700 text-slate-800 dark:text-slate-100 text-[11.5px] font-bold transition-colors cursor-pointer whitespace-nowrap"
                    >
                      <HelpCircle className="w-3.5 h-3.5 shrink-0 text-teal-700 dark:text-cyan-300" aria-hidden="true" />
                      <span>Practice Quiz</span>
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        {/* Divider */}
        <div className="relative pt-4" aria-hidden="true">
          <div className="h-px w-full bg-gradient-to-r from-transparent via-slate-300/90 dark:via-slate-700 to-transparent" />
        </div>

        {/* Class X Mathematics Cross-Portal Handoff to MathAtelier (/mathematics/) */}
        <section id="class-10-math-pyq-bank" aria-label="Class X Mathematics PYQ Bank on MathAtelier" className="space-y-4">
          <div
            id="class-10-math"
            className="scroll-mt-24 rounded-[26px] border border-violet-300/60 dark:border-violet-400/25 bg-gradient-to-br from-white via-violet-50/40 to-indigo-50/40 dark:from-[#0e1424]/85 dark:via-[#14122b]/80 dark:to-[#0f172a]/85 dark:backdrop-blur-md p-6 sm:p-8 shadow-xs space-y-5"
          >
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-violet-100/90 dark:bg-violet-500/15 border border-violet-300/70 dark:border-violet-400/30 text-[11px] font-bold uppercase tracking-[0.12em] text-violet-800 dark:text-violet-200">
                <Sigma className="w-3.5 h-3.5" aria-hidden="true" />
                Moved to MathAtelier · /mathematics/
              </span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/80 dark:bg-white/5 border border-slate-200/80 dark:border-white/10 text-[11px] font-semibold text-slate-600 dark:text-slate-300 tabular-nums">
                14 Chapters Each · 422 Pages · 1,315 Quiz Qs
              </span>
            </div>

            <div className="space-y-2 max-w-3xl">
              <h2
                className="text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white leading-tight"
                style={{ fontFamily: "'Source Serif 4', Georgia, serif" }}
              >
                Class X Mathematics PYQ Banks (Standard 041 &amp; Basic 241)
              </h2>
              <p className="text-sm sm:text-[15px] text-slate-600 dark:text-slate-300 leading-relaxed">
                All Class X Standard (041) and Basic (241) Read-Only PYQ Banks, diagrams, and
                interactive KaTeX quizzes now live natively inside{' '}
                <strong className="font-bold text-violet-800 dark:text-violet-200">MathAtelier</strong>{' '}
                alongside Class IX–XII Mathematics notes and labs.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 pt-1">
              <a
                href="/mathematics/pyq-bank/class-10-math-standard"
                className="group rounded-2xl border border-violet-300/70 dark:border-violet-400/30 bg-white/90 dark:bg-slate-950/65 hover:border-violet-500 dark:hover:border-violet-300/70 px-5 py-4 transition-all flex items-center justify-between gap-4 shadow-2xs hover:shadow-md hover:-translate-y-0.5"
              >
                <div className="space-y-1 min-w-0">
                  <div className="text-sm sm:text-[15px] font-extrabold text-slate-900 dark:text-white group-hover:text-violet-700 dark:group-hover:text-violet-200 transition-colors flex items-center gap-1.5">
                    <span>Standard Math (041)</span>
                    <ArrowUpRight className="w-4 h-4 shrink-0 opacity-75 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" aria-hidden="true" />
                  </div>
                  <p className="text-xs font-medium text-slate-500 dark:text-slate-400 tabular-nums">
                    14 Chapters · 1,321 PYQs · 194 Pages · 646 Quiz Qs
                  </p>
                </div>
                <span className="shrink-0 inline-flex items-center justify-center px-3 py-1.5 rounded-full bg-violet-600 group-hover:bg-violet-700 dark:bg-violet-400 dark:group-hover:bg-violet-300 text-white dark:text-slate-950 text-xs font-bold whitespace-nowrap transition-colors">
                  Open ↗
                </span>
              </a>

              <a
                href="/mathematics/pyq-bank/class-10-math-basic"
                className="group rounded-2xl border border-violet-300/70 dark:border-violet-400/30 bg-white/90 dark:bg-slate-950/65 hover:border-violet-500 dark:hover:border-violet-300/70 px-5 py-4 transition-all flex items-center justify-between gap-4 shadow-2xs hover:shadow-md hover:-translate-y-0.5"
              >
                <div className="space-y-1 min-w-0">
                  <div className="text-sm sm:text-[15px] font-extrabold text-slate-900 dark:text-white group-hover:text-violet-700 dark:group-hover:text-violet-200 transition-colors flex items-center gap-1.5">
                    <span>Basic Math (241)</span>
                    <ArrowUpRight className="w-4 h-4 shrink-0 opacity-75 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" aria-hidden="true" />
                  </div>
                  <p className="text-xs font-medium text-slate-500 dark:text-slate-400 tabular-nums">
                    14 Chapters · 1,399 PYQs · 228 Pages · 669 Quiz Qs
                  </p>
                </div>
                <span className="shrink-0 inline-flex items-center justify-center px-3 py-1.5 rounded-full bg-violet-600 group-hover:bg-violet-700 dark:bg-violet-400 dark:group-hover:bg-violet-300 text-white dark:text-slate-950 text-xs font-bold whitespace-nowrap transition-colors">
                  Open ↗
                </span>
              </a>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};
