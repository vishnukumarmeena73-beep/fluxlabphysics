import React from 'react';
import { ArrowRight, BookOpen, CheckCircle2, Sparkles } from 'lucide-react';
import { getChapterConceptMeta } from '../ChapterConceptDiagrams';
import type { ChapterCatalogItem } from './hubCatalog';
import { getChapterTelemetry, resolveChapterTheme } from './branchThemes';

interface ChapterCardProps {
  chapter: ChapterCatalogItem;
  onSelect: () => void;
}

function formatChapterPillCode(num: number): string {
  return `CH ${num < 10 ? `0${num}` : num}`;
}

export const ChapterCard: React.FC<ChapterCardProps> = ({ chapter, onSelect }) => {
  const concept = getChapterConceptMeta(chapter.classLevel, chapter.num);
  const { theme, eyebrow } = resolveChapterTheme(concept?.branchTag);
  const telemetry = getChapterTelemetry(chapter.classLevel, chapter.num);
  const formula = concept?.formula ?? '';

  const showLiveLab = Boolean(telemetry?.hasLiveLab);
  const showPracticeSet = Boolean(telemetry?.hasPracticeSet);

  const handlePointerMove = (e: React.MouseEvent<HTMLButtonElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    e.currentTarget.style.setProperty('--mx', `${x}px`);
    e.currentTarget.style.setProperty('--my', `${y}px`);
  };

  const cssVars = {
    '--card-accent': theme.primary,
    '--card-accent-2': theme.secondary,
    '--card-spotlight-dark': theme.spotlightDark,
    '--card-spotlight-light': theme.spotlightLight,
    '--card-hover-shadow-dark': theme.hoverShadowDark,
    '--card-hover-shadow-light': theme.hoverShadowLight,
  } as React.CSSProperties;

  return (
    <button
      type="button"
      onClick={onSelect}
      onMouseMove={handlePointerMove}
      style={cssVars}
      className="chapter-card-shell group relative w-full rounded-2xl overflow-hidden text-left flex flex-col cursor-pointer bg-white/95 dark:bg-[#0b1222]/85 dark:backdrop-blur-xl border border-slate-200/90 dark:border-white/[0.09] shadow-[0_6px_24px_-8px_rgba(15,23,42,0.08)] dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.12),0_12px_32px_-16px_rgba(2,6,23,0.72)] hover:-translate-y-1 transition-all duration-300 ease-out focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 focus-visible:ring-offset-2 focus-visible:ring-offset-white dark:focus-visible:ring-offset-[#02040d]"
    >
      {/* Subtle top specular accent beam illuminating on hover */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[2px] z-30 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
        style={{
          background: `linear-gradient(90deg, transparent 0%, ${theme.primary} 32%, ${theme.secondary} 68%, transparent 100%)`,
          boxShadow: `0 0 12px ${theme.primary}`,
        }}
      />

      {/* Lightweight pointer-follow radial glass spotlight (desktop fine pointer only) */}
      <span
        aria-hidden="true"
        className="chapter-card-spotlight pointer-events-none absolute inset-0 z-20 transition-opacity duration-300"
      />

      {/* Seamless Atmospheric Artwork Stage */}
      <div className="relative h-40 sm:h-44 w-full overflow-hidden select-none shrink-0 bg-[#0b1222]">
        {/* Deep branch radial spotlight — light mode studio plate */}
        <div
          aria-hidden="true"
          className="absolute inset-0 dark:hidden"
          style={{ background: theme.stageBgLight }}
        />
        {/* Deep branch radial spotlight — dark mode seamless cosmic stage */}
        <div
          aria-hidden="true"
          className="hidden dark:block absolute inset-0"
          style={{ background: theme.stageBgDark }}
        />

        {/* Subtle radially masked coordinate dot-matrix (zero harsh grid box edges) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-25"
          style={{
            backgroundImage:
              'radial-gradient(rgba(255, 255, 255, 0.72) 1px, transparent 1px)',
            backgroundSize: '18px 18px',
            maskImage:
              'radial-gradient(ellipse 76% 78% at 50% 48%, rgba(0,0,0,1) 0%, rgba(0,0,0,0.45) 58%, transparent 100%)',
            WebkitMaskImage:
              'radial-gradient(ellipse 76% 78% at 50% 48%, rgba(0,0,0,1) 0%, rgba(0,0,0,0.45) 58%, transparent 100%)',
          }}
        />

        {/* Centered unique core-concept SVG schematic */}
        <div className="relative z-10 h-full w-full flex items-center justify-center px-3 pt-7 pb-6 scale-105 group-hover:scale-110 transition-transform duration-500 ease-out">
          {concept?.renderSvg()}
        </div>

        {/* Smooth bottom vignette blending artwork cleanly into card body */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-16 z-10 dark:hidden bg-gradient-to-t from-slate-950/55 via-slate-950/18 to-transparent"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none hidden dark:block absolute inset-x-0 bottom-0 h-20 z-10 bg-gradient-to-t from-[#0b1222] via-[#0b1222]/40 to-transparent"
        />

        {/* Top floating overlays: CH XX (left) + dynamic Live Lab badge (right) */}
        <div className="absolute top-3 inset-x-3 z-20 flex items-center justify-between gap-2">
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-slate-950/60 backdrop-blur-md border border-white/15 font-mono text-[11px] font-semibold tracking-wider text-white/95 shadow-xs">
            <span
              aria-hidden="true"
              className="w-1.5 h-1.5 rounded-full shrink-0"
              style={{
                backgroundColor: theme.primary,
                boxShadow: `0 0 8px ${theme.primary}`,
              }}
            />
            {formatChapterPillCode(chapter.num)}
          </span>

          {(showLiveLab || showPracticeSet) && (
            <span
              className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full backdrop-blur-md border text-[10.5px] font-semibold tracking-wide whitespace-nowrap shadow-xs"
              style={
                showPracticeSet
                  ? {
                      background:
                        'linear-gradient(135deg, rgba(245, 158, 11, 0.24) 0%, rgba(20, 184, 166, 0.24) 100%)',
                      borderColor: 'rgba(252, 211, 77, 0.44)',
                      color: '#fef3c7',
                    }
                  : {
                      backgroundColor: theme.labBadgeBg,
                      borderColor: theme.labBadgeBorder,
                      color: theme.labBadgeText,
                    }
              }
            >
              <span
                aria-hidden="true"
                className="live-lab-dot w-1.5 h-1.5 rounded-full shrink-0"
                style={{
                  backgroundColor: showPracticeSet ? '#fcd34d' : theme.primary,
                  boxShadow: `0 0 8px ${showPracticeSet ? '#fbbf24' : theme.primary}`,
                }}
              />
              {showPracticeSet ? '✦ Live Lab · Practice' : '✦ Live Lab'}
            </span>
          )}
        </div>

        {/* Bottom-right frosted formula glass chip */}
        {formula && (
          <div className="absolute bottom-2.5 right-3 z-20">
            <span
              className="inline-flex items-center px-2.5 py-1 rounded-lg bg-slate-950/70 backdrop-blur-md border font-mono text-[11px] font-medium whitespace-nowrap shadow-xs"
              style={{
                borderColor: theme.formulaBorderColor,
                color: theme.formulaTextColor,
              }}
            >
              {formula}
            </span>
          </div>
        )}
      </div>

      {/* Editorial Card Body & Smart Live Telemetry */}
      <div className="relative z-10 p-4 sm:p-5 pt-3.5 sm:pt-4 flex-1 flex flex-col justify-between">
        <div className="space-y-1.5">
          <p
            className={`text-[10px] font-bold uppercase tracking-[0.15em] leading-none ${theme.eyebrowTextClass}`}
          >
            {eyebrow}
          </p>
          <h3
            className={`text-[1.06rem] sm:text-[1.12rem] font-semibold leading-snug tracking-tight text-slate-900 dark:text-slate-50 min-h-[2.75rem] line-clamp-2 transition-colors duration-200 ${theme.titleHoverClass}`}
          >
            {chapter.title}
          </h3>
        </div>

        {/* Hairline separator + live micro-stats + circular frosted action button */}
        <div className="border-t border-slate-200/80 dark:border-white/[0.07] pt-3 mt-3 flex items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 min-w-0 text-[11.5px] font-medium text-slate-600 dark:text-slate-300/90 tabular-nums">
            {telemetry && telemetry.mcqs > 0 ? (
              <>
                <span className="inline-flex items-center gap-1 whitespace-nowrap">
                  <BookOpen
                    className="w-3 h-3 shrink-0 opacity-75"
                    style={{ color: theme.primary }}
                    aria-hidden="true"
                  />
                  {telemetry.notes} Notes
                </span>
                <span className="inline-flex items-center gap-1 whitespace-nowrap">
                  <Sparkles
                    className="w-3 h-3 shrink-0 opacity-80"
                    style={{ color: theme.secondary }}
                    aria-hidden="true"
                  />
                  {telemetry.cbqs} CBQs
                </span>
                <span className="inline-flex items-center gap-1 whitespace-nowrap font-semibold text-slate-800 dark:text-slate-100">
                  <CheckCircle2
                    className="w-3 h-3 shrink-0"
                    style={{ color: theme.primary }}
                    aria-hidden="true"
                  />
                  {telemetry.mcqs} MCQs
                </span>
              </>
            ) : telemetry ? (
              <>
                <span className="inline-flex items-center gap-1 whitespace-nowrap">
                  <BookOpen
                    className="w-3 h-3 shrink-0 opacity-75"
                    style={{ color: theme.primary }}
                    aria-hidden="true"
                  />
                  {telemetry.notes} Notes
                </span>
                <span className="text-slate-300 dark:text-white/20" aria-hidden="true">
                  ·
                </span>
                <span className="inline-flex items-center gap-1 whitespace-nowrap">
                  <Sparkles
                    className="w-3 h-3 shrink-0 opacity-75"
                    style={{ color: theme.secondary }}
                    aria-hidden="true"
                  />
                  {telemetry.cbqs} CBQs
                </span>
              </>
            ) : (
              <span>Notes · CBQ</span>
            )}
          </div>

          <span
            aria-hidden="true"
            className={`chapter-card-arrow w-8 h-8 rounded-full shrink-0 flex items-center justify-center bg-slate-100 dark:bg-white/[0.06] border border-slate-200/90 dark:border-white/10 text-slate-600 dark:text-slate-200 transition-all duration-300 group-hover:border-transparent ${theme.arrowHoverTextClass}`}
          >
            <ArrowRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-0.5" />
          </span>
        </div>
      </div>
    </button>
  );
};
