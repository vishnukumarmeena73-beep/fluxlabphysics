import React, { useState } from 'react';

export interface Class11OutlineSection {
  id: string;
  title: string;
}

export interface Class11OutlineLabMeta {
  badge: string;
  title: string;
  subtitle: string;
}

interface Class11OutlineSidebarProps {
  chapterNum: number;
  chapterTitle: string;
  sections: Class11OutlineSection[];
  activeSectionId: string | null;
  activeCategory: string;
  onSelectSection: (sectionId: string) => void;
  labMeta: Class11OutlineLabMeta | null;
  onLaunchLab: () => void;
  variant: 'desktop' | 'mobile';
}

function splitSectionHeading(rawTitle: string): { numBadge: string | null; label: string } {
  const cleaned = rawTitle.replace(/\s*\(Interactive Studio\)\s*/gi, '').trim();
  const numMatch = cleaned.match(/^(\d+(?:\.\d+)*)(?:\s*[:.—–-]?\s+)(.+)$/);
  if (numMatch) {
    return { numBadge: numMatch[1], label: numMatch[2].trim() };
  }
  const formulaMatch = cleaned.match(/^Formula\s*Sheet\s*[:.—–-]\s*(.+)$/i);
  if (formulaMatch) {
    return { numBadge: 'Formula Sheet', label: formulaMatch[1].trim() };
  }
  const partMatch = cleaned.match(/^(?:Part\s*\d+(?:\s*Practice)?|Practice)\s*[:.—–-]\s*(.+)$/i);
  if (partMatch) {
    return { numBadge: 'Practice', label: partMatch[1].trim() };
  }
  return { numBadge: null, label: cleaned };
}

export const Class11OutlineSidebar: React.FC<Class11OutlineSidebarProps> = ({
  chapterNum,
  chapterTitle,
  sections,
  activeSectionId,
  activeCategory,
  onSelectSection,
  labMeta,
  onLaunchLab,
  variant,
}) => {
  const [mobileOpen, setMobileOpen] = useState(false);

  if (sections.length === 0 && !labMeta) {
    return null;
  }

  const activeSection = sections.find((s) => s.id === activeSectionId) || sections[0] || null;
  const activeParsed = activeSection ? splitSectionHeading(activeSection.title) : null;

  if (variant === 'mobile') {
    return (
      <div className="lg:hidden mb-5">
        <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#090D16] shadow-2xs overflow-hidden">
          <div className="flex items-center justify-between gap-2 p-2.5 sm:px-3.5 overflow-hidden">
            <button
              type="button"
              id="c11-mobile-outline-toggle"
              aria-expanded={mobileOpen}
              onClick={() => setMobileOpen((v) => !v)}
              className="flex-1 min-w-0 overflow-hidden flex items-center justify-between gap-1.5 px-2 py-1.5 rounded-xl hover:bg-slate-50 dark:hover:bg-slate-900/80 transition-colors text-left cursor-pointer"
            >
              <span className="inline-flex items-center gap-1.5 min-w-0 flex-1 overflow-hidden">
                <svg
                  className="w-4 h-4 text-blue-600 dark:text-sky-400 shrink-0"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h12M4 18h8" />
                </svg>
                <span className="text-xs sm:text-sm font-bold text-slate-900 dark:text-slate-100 truncate">
                  NCERT Outline
                </span>
                {activeParsed?.numBadge && (
                  <span className="inline-flex items-center px-1.5 py-0.5 rounded-full text-[10px] font-mono font-bold bg-blue-50 dark:bg-sky-950/70 text-blue-700 dark:text-sky-300 border border-blue-200/80 dark:border-sky-800/70 shrink-0">
                    {activeParsed.numBadge}
                  </span>
                )}
              </span>
              <svg
                className={`w-4 h-4 text-slate-400 shrink-0 transition-transform duration-200 ${
                  mobileOpen ? 'rotate-180' : ''
                }`}
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                viewBox="0 0 24 24"
              >
                <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
              </svg>
            </button>

            {labMeta && (
              <button
                type="button"
                id="c11-mobile-launch-lab-btn"
                onClick={onLaunchLab}
                title={labMeta.title}
                className="inline-flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 dark:bg-sky-500 dark:hover:bg-sky-400 text-white dark:text-slate-950 text-[11px] sm:text-xs font-bold shadow-2xs transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <svg className="w-3.5 h-3.5 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.2" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z" />
                  <path strokeLinecap="round" strokeLinejoin="round" d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <span>Interactive Lab</span>
              </button>
            )}
          </div>

          {mobileOpen && sections.length > 0 && (
            <div className="border-t border-slate-200/80 dark:border-slate-800 px-2.5 py-2 space-y-1 max-h-72 overflow-y-auto bg-[#FAFAFA] dark:bg-[#0B111E]">
              {sections.map((section, idx) => {
                const parsed = splitSectionHeading(section.title);
                const isSubSection = Boolean(parsed.numBadge && /^\d+\.\d+\.\d+$/.test(parsed.numBadge));
                const isActive = activeCategory === 'derivations' && activeSectionId === section.id;
                return (
                  <button
                    key={section.id}
                    type="button"
                    data-outline-id={section.id}
                    onClick={() => {
                      setMobileOpen(false);
                      onSelectSection(section.id);
                    }}
                    className={`w-full text-left py-2 pr-3 rounded-xl text-xs transition-colors flex items-start gap-2.5 cursor-pointer ${
                      isSubSection ? 'pl-6' : 'pl-3'
                    } ${
                      isActive
                        ? 'bg-blue-50 dark:bg-sky-950/60 text-blue-900 dark:text-sky-200 border border-blue-200 dark:border-sky-800/80 font-semibold'
                        : 'text-slate-600 dark:text-slate-300 hover:bg-white dark:hover:bg-slate-900 border border-transparent'
                    }`}
                  >
                    <span
                      className={`font-mono text-[11px] font-bold px-1.5 py-0.5 rounded-md shrink-0 mt-0.5 ${
                        isActive
                          ? 'bg-blue-600 dark:bg-sky-400 text-white dark:text-slate-950'
                          : 'bg-slate-200/70 dark:bg-slate-800 text-slate-600 dark:text-slate-400'
                      }`}
                    >
                      {parsed.numBadge || idx + 1}
                    </span>
                    <span className="leading-snug">{parsed.label}</span>
                  </button>
                );
              })}
            </div>
          )}
        </div>
      </div>
    );
  }

  return (
    <div
      id="c11-desktop-outline-card"
      className="w-full min-w-0 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#090D16] shadow-xs overflow-hidden"
    >
      <div className="px-4 py-3.5 border-b border-slate-200/80 dark:border-slate-800 bg-[#FAFAFA] dark:bg-[#111827]">
        <div className="flex items-center justify-between gap-2 mb-1">
          <span className="text-[10px] font-extrabold uppercase tracking-[0.14em] text-slate-400 dark:text-slate-500">
            NCERT Outline
          </span>
          <span className="inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-mono font-bold border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-300">
            Ch {chapterNum}
          </span>
        </div>
        <h2 className="font-editorial text-[15px] font-semibold leading-snug text-slate-900 dark:text-slate-100 line-clamp-2">
          {chapterTitle}
        </h2>
      </div>

      {sections.length > 0 && (
        <nav
          aria-label="NCERT Chapter Sections"
          className="p-2 max-h-[calc(100vh-22rem)] overflow-y-auto space-y-1"
        >
          {sections.map((section, idx) => {
            const parsed = splitSectionHeading(section.title);
            const isSubSection = Boolean(parsed.numBadge && /^\d+\.\d+\.\d+$/.test(parsed.numBadge));
            const isActive = activeCategory === 'derivations' && activeSectionId === section.id;
            return (
              <button
                key={section.id}
                type="button"
                data-outline-id={section.id}
                onClick={() => onSelectSection(section.id)}
                aria-current={isActive ? 'location' : undefined}
                className={`w-full text-left py-2 pr-2.5 rounded-xl text-xs transition-all flex items-start gap-2 cursor-pointer border-l-2 ${
                  isSubSection ? 'pl-5' : 'pl-2.5'
                } ${
                  isActive
                    ? 'bg-blue-50/90 dark:bg-sky-950/50 text-blue-950 dark:text-sky-100 border-l-blue-600 dark:border-l-sky-400 font-semibold shadow-2xs'
                    : 'text-slate-600 dark:text-slate-400 border-l-transparent hover:bg-slate-50 dark:hover:bg-slate-900/70 hover:text-slate-900 dark:hover:text-slate-200'
                }`}
              >
                <span
                  className={`font-mono text-[10px] font-bold px-1.5 py-0.5 rounded-md shrink-0 mt-0.5 tabular-nums ${
                    isActive
                      ? 'bg-blue-600 dark:bg-sky-400 text-white dark:text-slate-950'
                      : 'bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400'
                  }`}
                >
                  {parsed.numBadge || idx + 1}
                </span>
                <span className="leading-snug line-clamp-2">{parsed.label}</span>
              </button>
            );
          })}
        </nav>
      )}

      {labMeta && (
        <div className="p-3 border-t border-slate-200/80 dark:border-slate-800 bg-[#FAFAFA]/80 dark:bg-[#0D1322]">
          <button
            type="button"
            id="c11-desktop-launch-lab-btn"
            onClick={onLaunchLab}
            className="w-full text-left px-3 py-2.5 rounded-xl border border-indigo-200 dark:border-sky-800/70 bg-gradient-to-br from-indigo-50/90 via-white to-sky-50/70 dark:from-sky-950/50 dark:via-[#111827] dark:to-indigo-950/40 hover:border-indigo-400 dark:hover:border-sky-500 transition-all group cursor-pointer"
          >
            <div className="flex items-center justify-between gap-2">
              <span className="text-[10px] font-extrabold uppercase tracking-wider text-indigo-700 dark:text-sky-400">
                {labMeta.badge}
              </span>
              <span className="inline-flex items-center gap-1 text-[11px] font-bold text-indigo-700 dark:text-sky-300 group-hover:translate-x-0.5 transition-transform">
                Launch Lab
                <span aria-hidden="true">→</span>
              </span>
            </div>
            <p className="text-xs font-semibold text-slate-800 dark:text-slate-100 mt-1 line-clamp-1">
              {labMeta.title}
            </p>
          </button>
        </div>
      )}
    </div>
  );
};
