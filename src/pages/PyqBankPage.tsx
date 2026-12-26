import React from 'react';
import {
  ArrowLeft,
  ArrowRight,
  BookOpenCheck,
  Clock,
  FileText,
  Layers,
  ShieldCheck,
} from 'lucide-react';
import { PYQ_BANK_CHAPTERS, PYQ_BANK_SUMMARY } from '../data/pyqBankCatalog';

export interface PyqBankPageProps {
  onNavigateExplore: () => void;
  onOpenChapter: (slug: string) => void;
}

export const PyqBankPage: React.FC<PyqBankPageProps> = ({
  onNavigateExplore,
  onOpenChapter,
}) => {
  const readyCount = PYQ_BANK_CHAPTERS.filter((c) => c.status === 'ready').length;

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
      </div>
    </div>
  );
};
