import React, { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  Bookmark,
  CheckCircle2,
  Image as ImageIcon,
  Layers,
  MonitorCheck,
  RotateCcw,
  Search,
  Sparkles,
  X,
} from 'lucide-react';
import {
  JEE_PHYSICS_CHAPTERS_ORDERED,
  filePathToFileSlug,
  readJeePhysicsProgress,
  type JeePhysicsChapterEntry,
  type JeePhysicsClassLevel,
  type JeePhysicsManifest,
  type JeePhysicsProgressState,
} from '../data/jeePhysicsChapters';

type ClassFilter = 'ALL' | JeePhysicsClassLevel;

export const JeePhysicsHubPage: React.FC = () => {
  const [manifest, setManifest] = useState<JeePhysicsManifest | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const [classFilter, setClassFilter] = useState<ClassFilter>('ALL');
  const [searchQuery, setSearchQuery] = useState('');
  const [bookmarksOnly, setBookmarksOnly] = useState(false);

  const [progress, setProgress] = useState<JeePhysicsProgressState>(() =>
    readJeePhysicsProgress(),
  );

  // Sync progress if user navigates back from a chapter page or updates in another tab
  useEffect(() => {
    setProgress(readJeePhysicsProgress());
    const onStorage = () => setProgress(readJeePhysicsProgress());
    window.addEventListener('storage', onStorage);
    return () => window.removeEventListener('storage', onStorage);
  }, []);

  const loadManifest = () => {
    setLoading(true);
    setError(null);
    fetch('/jee-physics/index.json')
      .then((res) => {
        if (!res.ok) throw new Error(`Failed to load manifest (HTTP ${res.status})`);
        return res.json() as Promise<JeePhysicsManifest>;
      })
      .then((data) => {
        setManifest(data);
        setLoading(false);
      })
      .catch((err: unknown) => {
        setError(err instanceof Error ? err.message : 'Unable to load JEE Main Physics archive.');
        setLoading(false);
      });
  };

  useEffect(() => {
    loadManifest();
  }, []);

  // Index manifest entries by both canonical chapter name and file slug for resilient lookup
  const statsBySlug = useMemo(() => {
    const map = new Map<string, JeePhysicsChapterEntry>();
    if (!manifest) return map;
    for (const entry of manifest.chapters) {
      map.set(filePathToFileSlug(entry.file), entry);
      map.set(entry.chapter.trim().toLowerCase(), entry);
    }
    return map;
  }, [manifest]);

  const totalSolved = useMemo(
    () => Object.keys(progress.attempts).length,
    [progress.attempts],
  );

  const totalCorrect = useMemo(
    () =>
      Object.values(progress.attempts).filter(
        (a) => a.status === 'correct' || a.status === 'dropped',
      ).length,
    [progress.attempts],
  );

  const totalBookmarks = progress.bookmarks.length;

  const bookmarkCountBySlug = useMemo(() => {
    const counts: Record<string, number> = {};
    for (const qId of progress.bookmarks) {
      const slug = progress.bookmarkChapterMap[qId];
      if (slug) counts[slug] = (counts[slug] ?? 0) + 1;
    }
    return counts;
  }, [progress.bookmarks, progress.bookmarkChapterMap]);

  const filteredChapters = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return JEE_PHYSICS_CHAPTERS_ORDERED.filter((ch) => {
      if (classFilter !== 'ALL' && ch.classLevel !== classFilter) return false;
      if (bookmarksOnly && !(bookmarkCountBySlug[ch.urlSlug] > 0)) return false;
      if (q) {
        const hay = `${ch.chapter} class ${ch.classLevel} chapter ${ch.ncertNum}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [classFilter, searchQuery, bookmarksOnly, bookmarkCountBySlug]);

  const xiList = useMemo(
    () => filteredChapters.filter((c) => c.classLevel === 'XI'),
    [filteredChapters],
  );
  const xiiList = useMemo(
    () => filteredChapters.filter((c) => c.classLevel === 'XII'),
    [filteredChapters],
  );

  const totalQuestions = manifest?.total_questions ?? 2126;
  const totalShifts = manifest?.total_shifts ?? 76;
  const totalChapters = manifest?.total_chapters ?? 28;
  const totalDiagrams = manifest?.total_diagrams ?? 422;
  const overallPct = totalQuestions > 0 ? Math.min(100, Math.round((totalSolved / totalQuestions) * 100)) : 0;

  const renderChapterCard = (ch: (typeof JEE_PHYSICS_CHAPTERS_ORDERED)[number]) => {
    const entry =
      statsBySlug.get(ch.fileSlug) ?? statsBySlug.get(ch.chapter.toLowerCase());
    const totalCount = entry?.count ?? 0;
    const inSylCount = entry?.in_syllabus ?? totalCount;
    const outSylCount = entry?.out_of_syllabus ?? 0;
    const diagCount = entry?.diagrams ?? 0;
    const solvedCount = (progress.chapterSolvedIds[ch.urlSlug] ?? []).length;
    const bmCount = bookmarkCountBySlug[ch.urlSlug] ?? 0;
    const denom = inSylCount || totalCount || 1;
    const pct = Math.min(100, Math.round((solvedCount / denom) * 100));

    const targetHref =
      bookmarksOnly && bmCount > 0
        ? `/jee-physics/${ch.urlSlug}?status=bookmarked`
        : `/jee-physics/${ch.urlSlug}`;

    return (
      <Link
        key={ch.urlSlug}
        to={targetHref}
        className="group rounded-[22px] p-5 bg-white/92 dark:bg-[#0b1222]/80 backdrop-blur-xl border border-slate-200/90 dark:border-white/[0.1] hover:border-cyan-500/60 dark:hover:border-cyan-400/50 shadow-2xs hover:shadow-[0_14px_32px_-16px_rgba(34,211,238,0.3)] hover:-translate-y-0.5 transition-all flex flex-col justify-between gap-4 focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500"
      >
        <div className="space-y-2.5">
          <div className="flex items-center justify-between gap-2">
            <span
              className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-[10.5px] font-sans font-bold tracking-wide tabular-nums border normal-case ${
                ch.classLevel === 'XI'
                  ? 'bg-sky-50 dark:bg-sky-500/15 border-sky-200/80 dark:border-sky-400/30 text-sky-800 dark:text-sky-200'
                  : 'bg-indigo-50 dark:bg-indigo-500/15 border-indigo-200/80 dark:border-indigo-400/30 text-indigo-800 dark:text-indigo-200'
              }`}
            >
              Class {ch.classLevel} · Ch {String(ch.ncertNum).padStart(2, '0')}
            </span>

            {bmCount > 0 && (
              <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-amber-50 dark:bg-amber-500/15 border border-amber-300/70 dark:border-amber-400/30 text-[10.5px] font-sans font-bold tabular-nums text-amber-800 dark:text-amber-200">
                <Bookmark className="w-3 h-3 fill-current" aria-hidden="true" />
                {bmCount}
              </span>
            )}
          </div>

          <h3 className="text-[15.5px] sm:text-base font-extrabold tracking-tight text-slate-900 dark:text-white leading-snug group-hover:text-cyan-700 dark:group-hover:text-cyan-300 transition-colors">
            {ch.chapter}
          </h3>

          <div className="flex flex-wrap items-center gap-1.5 text-[11px] font-sans font-semibold tabular-nums">
            <span className="inline-flex items-center px-2 py-0.5 rounded-full bg-slate-100/95 dark:bg-white/[0.06] border border-slate-200/80 dark:border-white/[0.1] text-slate-700 dark:text-slate-200">
              {entry ? `${totalCount} Qs` : '—'}
            </span>
            {entry && outSylCount > 0 ? (
              <span
                className="inline-flex items-center px-2 py-0.5 rounded-full bg-emerald-50 dark:bg-emerald-500/12 border border-emerald-200/80 dark:border-emerald-400/25 text-emerald-800 dark:text-emerald-200"
                title={`${inSylCount} in active syllabus, ${outSylCount} rationalised / out of syllabus`}
              >
                {inSylCount} in syllabus
              </span>
            ) : entry ? (
              <span className="inline-flex items-center px-2 py-0.5 rounded-full bg-emerald-50 dark:bg-emerald-500/12 border border-emerald-200/80 dark:border-emerald-400/25 text-emerald-800 dark:text-emerald-200">
                100% syllabus
              </span>
            ) : null}
            {entry && diagCount > 0 && (
              <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-slate-50 dark:bg-white/[0.04] border border-slate-200/70 dark:border-white/[0.08] text-slate-600 dark:text-slate-300">
                <ImageIcon className="w-3 h-3 shrink-0" aria-hidden="true" />
                {diagCount}
              </span>
            )}
          </div>
        </div>

        <div className="space-y-2 pt-2 border-t border-slate-100 dark:border-white/[0.07]">
          <div className="flex items-center justify-between text-[11px] font-sans font-semibold tabular-nums text-slate-500 dark:text-slate-400">
            <span>
              Solved: <strong className="text-slate-800 dark:text-slate-200">{solvedCount}</strong>
              {entry ? ` / ${inSylCount}` : ''}
            </span>
            <span className="inline-flex items-center gap-1 text-cyan-700 dark:text-cyan-300 font-bold">
              <span>{bookmarksOnly ? 'Review' : 'Practice'}</span>
              <ArrowRight className="w-3 h-3 group-hover:translate-x-0.5 transition-transform" aria-hidden="true" />
            </span>
          </div>
          <div className="h-1.5 w-full rounded-full bg-slate-100 dark:bg-white/[0.08] overflow-hidden">
            <div
              className="h-full rounded-full bg-gradient-to-r from-cyan-500 to-emerald-500 transition-all duration-300"
              style={{ width: `${pct}%` }}
            />
          </div>
        </div>
      </Link>
    );
  };

  return (
    <div className="relative min-h-[calc(100vh-4rem)] w-full bg-transparent text-slate-900 dark:text-slate-100 pb-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 space-y-6">
        {/* Back Breadcrumb */}
        <div className="flex flex-wrap items-center justify-between gap-2">
          <Link
            to="/physics"
            className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-slate-600 dark:text-slate-300 hover:text-cyan-700 dark:hover:text-cyan-300 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            <span>Back to Physics Portal</span>
          </Link>
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white/80 dark:bg-[#0b1222]/75 backdrop-blur-md border border-slate-200/80 dark:border-white/[0.1] text-[11px] font-sans font-semibold text-slate-600 dark:text-slate-300">
            <Sparkles className="w-3.5 h-3.5 text-cyan-600 dark:text-cyan-300" aria-hidden="true" />
            Official NTA Archive · Interactive Mode
          </span>
        </div>

        {/* Compact Hero Header */}
        <header className="rounded-[26px] border border-slate-200/90 dark:border-white/[0.12] bg-white/92 dark:bg-[#0b1222]/82 backdrop-blur-xl p-6 sm:p-8 shadow-sm space-y-5">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-5">
            <div className="space-y-2.5 max-w-3xl">
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-cyan-50 dark:bg-cyan-500/15 border border-cyan-200/80 dark:border-cyan-400/30 text-[11px] font-sans font-bold tracking-wide text-cyan-800 dark:text-cyan-200 normal-case">
                  <Layers className="w-3.5 h-3.5" aria-hidden="true" />
                  JEE Main · Physics Archive
                </span>
                <span className="inline-flex items-center px-2.5 py-1 rounded-full bg-emerald-50 dark:bg-emerald-500/12 border border-emerald-200/80 dark:border-emerald-400/25 text-[11px] font-sans font-semibold text-emerald-800 dark:text-emerald-200 normal-case">
                  NCERT Rationalised Filter Included
                </span>
              </div>

              <h1
                className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-slate-900 dark:text-white leading-tight"
                style={{ fontFamily: "'Source Serif 4', Georgia, serif" }}
              >
                JEE Main Physics PYQ Bank (2017–2026)
              </h1>

              {/* Live Stats Strip */}
              <p className="text-xs sm:text-sm font-sans font-semibold tabular-nums text-slate-600 dark:text-slate-300 flex flex-wrap items-center gap-x-2 gap-y-1">
                <span>{totalQuestions.toLocaleString('en-IN')} Questions</span>
                <span aria-hidden="true" className="text-slate-300 dark:text-slate-600">•</span>
                <span>{totalShifts} Shifts</span>
                <span aria-hidden="true" className="text-slate-300 dark:text-slate-600">•</span>
                <span>{totalChapters} Chapters</span>
                <span aria-hidden="true" className="text-slate-300 dark:text-slate-600">•</span>
                <span>{totalDiagrams} Diagrams</span>
              </p>
            </div>

            {/* Saved Progress Summary Card */}
            <div className="rounded-2xl border border-slate-200/90 dark:border-white/[0.1] bg-slate-50/90 dark:bg-white/[0.04] p-4 sm:min-w-[270px] space-y-3 shrink-0">
              <div className="flex items-center justify-between gap-3 text-xs font-sans">
                <span className="inline-flex items-center gap-1.5 font-bold text-slate-800 dark:text-slate-100">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400" aria-hidden="true" />
                  Saved Progress
                </span>
                <span className="font-bold tabular-nums text-cyan-700 dark:text-cyan-300">
                  {overallPct}%
                </span>
              </div>
              <div className="h-1.5 w-full rounded-full bg-slate-200/90 dark:bg-white/[0.1] overflow-hidden">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-cyan-500 to-emerald-500 transition-all duration-300"
                  style={{ width: `${overallPct}%` }}
                />
              </div>
              <div className="flex items-center justify-between gap-2 text-xs font-sans tabular-nums">
                <span className="text-slate-600 dark:text-slate-300">
                  <strong className="text-slate-900 dark:text-white">{totalSolved}</strong> solved
                  {totalSolved > 0 ? (
                    <span className="text-slate-500 dark:text-slate-400"> ({totalCorrect} right)</span>
                  ) : null}
                </span>
                <button
                  type="button"
                  onClick={() => setBookmarksOnly((prev) => !prev)}
                  aria-pressed={bookmarksOnly}
                  className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-bold transition-colors cursor-pointer whitespace-nowrap ${
                    bookmarksOnly
                      ? 'bg-amber-500 text-slate-950 shadow-xs'
                      : 'bg-amber-50 dark:bg-amber-500/15 border border-amber-300/70 dark:border-amber-400/30 text-amber-900 dark:text-amber-200 hover:bg-amber-100 dark:hover:bg-amber-500/25'
                  }`}
                >
                  <Bookmark className={`w-3 h-3 ${bookmarksOnly ? 'fill-current' : ''}`} aria-hidden="true" />
                  <span>{bookmarksOnly ? 'Showing' : 'Review'} Bookmarks ({totalBookmarks})</span>
                </button>
              </div>
            </div>
          </div>

          <div className="pt-4 border-t border-slate-200/75 dark:border-white/[0.08] flex flex-col lg:flex-row lg:items-center justify-between gap-3 rounded-2xl">
            <div className="inline-flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#0c3b46] text-white dark:bg-cyan-400 dark:text-slate-950 text-xs font-sans font-bold shadow-xs">
                <Layers className="w-3.5 h-3.5" aria-hidden="true" />
                Chapter-Wise PYQ Bank
              </span>
              <Link
                to="/jee-test"
                className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#1d4ed8] hover:bg-blue-800 text-white text-xs font-sans font-bold shadow-sm transition-colors whitespace-nowrap"
              >
                <MonitorCheck className="w-3.5 h-3.5" aria-hidden="true" />
                <span>NTA CBT Test Mode</span>
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </Link>
              <Link
                to="/jee-test?mode=subject&subject=physics"
                className="inline-flex items-center px-3 py-1.5 rounded-full bg-blue-50 dark:bg-blue-500/15 hover:bg-blue-100 dark:hover:bg-blue-500/25 border border-blue-200/90 dark:border-blue-400/30 text-[11px] sm:text-xs font-sans font-bold text-blue-800 dark:text-blue-200 transition-colors whitespace-nowrap"
              >
                Physics Mock (60m)
              </Link>
              <Link
                to="/jee-test?mode=full"
                className="inline-flex items-center px-3 py-1.5 rounded-full bg-teal-50 dark:bg-teal-500/15 hover:bg-teal-100 dark:hover:bg-teal-500/25 border border-teal-200/90 dark:border-teal-400/30 text-[11px] sm:text-xs font-sans font-bold text-teal-800 dark:text-teal-200 transition-colors whitespace-nowrap"
              >
                Full PCM Mock (180m)
              </Link>
            </div>
            <span className="text-[11px] font-sans font-medium text-slate-500 dark:text-slate-400">
              Official +4 / −1 NTA Paper 1 interface with Section B numeric keypad
            </span>
          </div>

          {/* Search & Class Filter Bar */}
          <div className="pt-4 border-t border-slate-200/75 dark:border-white/[0.08] flex flex-col md:flex-row md:items-center justify-between gap-3">
            <div
              role="group"
              aria-label="Filter chapters by NCERT class"
              className="flex flex-wrap items-center gap-1.5"
            >
              {(
                [
                  { id: 'ALL', label: 'All (28)' },
                  { id: 'XI', label: 'Class XI (14)' },
                  { id: 'XII', label: 'Class XII (14)' },
                ] as Array<{ id: ClassFilter; label: string }>
              ).map((tab) => {
                const active = classFilter === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setClassFilter(tab.id)}
                    aria-pressed={active}
                    className={`px-3.5 py-1.5 rounded-full text-xs sm:text-[13px] font-sans font-bold tabular-nums transition-all cursor-pointer whitespace-nowrap ${
                      active
                        ? 'bg-[#0c3b46] text-white dark:bg-cyan-400 dark:text-slate-950 shadow-xs'
                        : 'bg-slate-100/90 dark:bg-white/[0.06] border border-slate-200/80 dark:border-white/[0.1] text-slate-700 dark:text-slate-200 hover:bg-slate-200/70 dark:hover:bg-white/[0.1]'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>

            <div className="relative w-full md:w-80 shrink-0">
              <Search
                className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search chapter name…"
                aria-label="Search JEE Main Physics chapters"
                className="w-full pl-10 pr-9 py-2 rounded-full bg-slate-50 dark:bg-white/[0.05] border border-slate-200 dark:border-white/[0.12] text-xs sm:text-sm text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-cyan-500"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  aria-label="Clear search"
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 rounded-full text-slate-400 hover:text-slate-700 dark:hover:text-white cursor-pointer"
                >
                  <X className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
              )}
            </div>
          </div>
        </header>

        {/* Error Banner */}
        {error && (
          <div className="rounded-2xl border border-rose-300/70 dark:border-rose-500/40 bg-rose-50/90 dark:bg-rose-950/40 backdrop-blur-md p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <p className="text-sm font-bold text-rose-900 dark:text-rose-200">
                Could not load live chapter counts
              </p>
              <p className="text-xs text-rose-700 dark:text-rose-300 mt-0.5">{error}</p>
            </div>
            <button
              type="button"
              onClick={loadManifest}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-rose-700 hover:bg-rose-800 text-white text-xs font-bold cursor-pointer self-start sm:self-center"
            >
              <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
              Retry
            </button>
          </div>
        )}

        {/* Loading Skeleton */}
        {loading && !manifest ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4" aria-busy="true">
            {Array.from({ length: 9 }).map((_, idx) => (
              <div
                key={idx}
                className="h-40 rounded-[22px] border border-slate-200/80 dark:border-white/[0.08] bg-white/70 dark:bg-[#0b1222]/60 animate-pulse p-5 space-y-3"
              >
                <div className="h-5 w-24 rounded-full bg-slate-200 dark:bg-white/10" />
                <div className="h-5 w-3/4 rounded bg-slate-200 dark:bg-white/10" />
                <div className="h-4 w-1/2 rounded bg-slate-200 dark:bg-white/10" />
              </div>
            ))}
          </div>
        ) : filteredChapters.length === 0 ? (
          <div className="rounded-[24px] border border-slate-200/90 dark:border-white/[0.1] bg-white/92 dark:bg-[#0b1222]/80 backdrop-blur-xl p-10 text-center space-y-3">
            <p className="text-base font-bold text-slate-900 dark:text-white">
              {bookmarksOnly && totalBookmarks === 0
                ? 'No bookmarked questions yet'
                : 'No chapters match your current filters'}
            </p>
            <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400">
              {bookmarksOnly && totalBookmarks === 0
                ? 'Bookmark tricky questions while practicing any chapter to review them here.'
                : 'Clear your search query or switch class filter to view all 28 chapters.'}
            </p>
            <button
              type="button"
              onClick={() => {
                setSearchQuery('');
                setClassFilter('ALL');
                setBookmarksOnly(false);
              }}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#0c3b46] text-white dark:bg-cyan-400 dark:text-slate-950 text-xs font-bold cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="space-y-9">
            {xiList.length > 0 && (
              <section aria-label="Class XI Chapters" className="space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2 px-1">
                  <div className="flex items-center gap-3">
                    <span
                      aria-hidden="true"
                      className="w-1 h-6 rounded-full bg-gradient-to-b from-sky-400 to-cyan-500 shrink-0"
                    />
                    <h2 className="text-xl sm:text-2xl font-extrabold tracking-tight text-slate-900 dark:text-white">
                      Class XI Physics
                    </h2>
                    <span className="inline-flex items-center px-2.5 py-0.5 rounded-full bg-white/80 dark:bg-white/[0.07] border border-slate-200/80 dark:border-white/[0.12] text-[11px] font-sans font-semibold tabular-nums text-slate-600 dark:text-slate-200">
                      {xiList.length} Chapters
                    </span>
                  </div>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  {xiList.map(renderChapterCard)}
                </div>
              </section>
            )}

            {xiiList.length > 0 && (
              <section aria-label="Class XII Chapters" className="space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2 px-1">
                  <div className="flex items-center gap-3">
                    <span
                      aria-hidden="true"
                      className="w-1 h-6 rounded-full bg-gradient-to-b from-indigo-400 to-violet-500 shrink-0"
                    />
                    <h2 className="text-xl sm:text-2xl font-extrabold tracking-tight text-slate-900 dark:text-white">
                      Class XII Physics
                    </h2>
                    <span className="inline-flex items-center px-2.5 py-0.5 rounded-full bg-white/80 dark:bg-white/[0.07] border border-slate-200/80 dark:border-white/[0.12] text-[11px] font-sans font-semibold tabular-nums text-slate-600 dark:text-slate-200">
                      {xiiList.length} Chapters
                    </span>
                  </div>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  {xiiList.map(renderChapterCard)}
                </div>
              </section>
            )}
          </div>
        )}
      </div>
    </div>
  );
};
