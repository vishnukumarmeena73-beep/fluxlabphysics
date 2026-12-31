import React, { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';
import {
  COMING_SOON,
  type FluxLabLiveUpdate,
  LIVE_UPDATES,
  formatUpdateDate,
  splitLiveUpdates,
} from '../data/fluxlabUpdates';

export interface HeroUpdatesBarProps {
  onOpenModal: () => void;
  isModalOpen?: boolean;
}

const RECENT_WINDOW_DAYS = 10;
const ROTATE_INTERVAL_MS = 5500;
const LAST_SEEN_STORAGE_KEY = 'fluxlab_last_seen_update_id';

function isCrossAppRoute(item: FluxLabLiveUpdate): boolean {
  return (
    Boolean(item.external) ||
    /^\/(economics|mathematics|chemistry|simulations)(\/|$)/.test(item.href)
  );
}

function readLastSeenId(): string | null {
  try {
    return window.localStorage.getItem(LAST_SEEN_STORAGE_KEY);
  } catch {
    return null;
  }
}

function writeLastSeenId(id: string): void {
  try {
    window.localStorage.setItem(LAST_SEEN_STORAGE_KEY, id);
  } catch {
    // Ignore storage access errors (private browsing / restricted storage)
  }
}

function formatMetaLabel(item: FluxLabLiveUpdate): string {
  if (item.metaTag) return item.metaTag;
  return formatUpdateDate(item.date);
}

export const HeroUpdatesBar: React.FC<HeroUpdatesBarProps> = ({
  onOpenModal,
  isModalOpen = false,
}) => {
  const { recentUpdates, latestUpdate } = useMemo(
    () => splitLiveUpdates(LIVE_UPDATES, RECENT_WINDOW_DAYS),
    [],
  );

  const items = recentUpdates.length > 0 ? recentUpdates : latestUpdate ? [latestUpdate] : [];
  const hasRecentUpdates = recentUpdates.length > 0;
  const totalLiveCount = LIVE_UPDATES.length;

  const comingSoonPreview = useMemo(
    () =>
      COMING_SOON.map((item) =>
        item.title.replace(/\s*PYQ Bank$/i, '').replace(/\s*—.*$/, ''),
      ).join(' · '),
    [],
  );

  const [activeIndex, setActiveIndex] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  const [isFocused, setIsFocused] = useState(false);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);
  const [hasUnread, setHasUnread] = useState(false);

  // Detect user's reduced-motion preference dynamically
  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setPrefersReducedMotion(mq.matches);
    const handler = (e: MediaQueryListEvent) => setPrefersReducedMotion(e.matches);
    mq.addEventListener('change', handler);
    return () => mq.removeEventListener('change', handler);
  }, []);

  // Initialize unread awareness against localStorage
  useEffect(() => {
    if (!latestUpdate) return;
    const lastSeen = readLastSeenId();
    setHasUnread(lastSeen !== latestUpdate.id);
  }, [latestUpdate]);

  // Keep active index bounded if data changes
  useEffect(() => {
    if (items.length === 0) {
      setActiveIndex(0);
    } else if (activeIndex >= items.length) {
      setActiveIndex(0);
    }
  }, [items.length, activeIndex]);

  // Auto-rotate every 5.5s when idle & motion is allowed
  useEffect(() => {
    if (
      items.length <= 1 ||
      isHovered ||
      isFocused ||
      isModalOpen ||
      prefersReducedMotion
    ) {
      return;
    }
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % items.length);
    }, ROTATE_INTERVAL_MS);
    return () => window.clearInterval(timer);
  }, [items.length, isHovered, isFocused, isModalOpen, prefersReducedMotion]);

  if (items.length === 0) return null;

  const activeItem = items[activeIndex] ?? items[0];
  const canStep = items.length > 1;
  const badgeText = hasRecentUpdates
    ? `NEW · ${recentUpdates.length} IN ${RECENT_WINDOW_DAYS} DAYS`
    : 'LATEST';

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + items.length) % items.length);
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % items.length);
  };

  const handleOpenAllUpdates = () => {
    if (latestUpdate) {
      writeLastSeenId(latestUpdate.id);
      setHasUnread(false);
    }
    onOpenModal();
  };

  const handleFocus = () => setIsFocused(true);
  const handleBlur = (e: React.FocusEvent<HTMLDivElement>) => {
    if (!e.currentTarget.contains(e.relatedTarget as Node | null)) {
      setIsFocused(false);
    }
  };

  const metaLabel = formatMetaLabel(activeItem);
  const headlineClass =
    'group/headline inline-flex items-center gap-2 min-w-0 max-w-full text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-300/80 rounded-md';

  const headlineContent = (
    <>
      <span className="text-[13px] sm:text-[13.5px] font-sans font-semibold text-white group-hover/headline:text-emerald-200 group-hover/headline:underline decoration-emerald-300/70 underline-offset-[3px] leading-snug line-clamp-2 sm:line-clamp-1 transition-colors">
        {activeItem.title}
      </span>
      <span className="hidden md:inline-flex items-center px-2 py-0.5 rounded-full text-[10.5px] font-sans font-medium tabular-nums text-slate-200/85 bg-white/[0.07] border border-white/[0.12] whitespace-nowrap shrink-0">
        {metaLabel}
      </span>
    </>
  );

  return (
    <div
      id="hero-updates-strip"
      className="flux-updates-bar relative w-full max-w-4xl mx-auto mt-4 rounded-2xl overflow-hidden text-left"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onFocus={handleFocus}
      onBlur={handleBlur}
      role="region"
      aria-label="Latest FluxLab releases and updates"
    >
      {/* Subtle radial emerald ambient glow behind the NEW badge */}
      <span
        aria-hidden="true"
        className="flux-updates-glow pointer-events-none"
      />

      {/* Primary Row: NEW pill + Clickable Headline + All Updates Pill */}
      <div className="relative z-10 px-3.5 sm:px-4 pt-2.5 pb-2 sm:py-2.5 flex flex-col sm:flex-row sm:items-center gap-2.5 sm:gap-3">
        <div className="flex items-start sm:items-center gap-2.5 min-w-0 flex-1">
          <div className="flex items-center justify-between gap-2 w-full sm:w-auto shrink-0">
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-emerald-500/[0.18] border border-emerald-400/40 text-[10px] font-sans font-bold uppercase tracking-[0.08em] text-emerald-200 leading-none whitespace-nowrap shrink-0">
              <span className="relative flex h-1.5 w-1.5 shrink-0" aria-hidden="true">
                {!prefersReducedMotion && (
                  <span className="absolute inline-flex h-full w-full rounded-full bg-emerald-300 opacity-75 animate-ping" />
                )}
                <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-emerald-300" />
              </span>
              <span className="tabular-nums">{badgeText}</span>
            </span>

            {/* Mobile-only compact meta chip next to badge */}
            <span className="sm:hidden inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-sans font-medium tabular-nums text-slate-200/85 bg-white/[0.07] border border-white/[0.12] whitespace-nowrap shrink-0">
              {metaLabel}
            </span>
          </div>

          {/* Rotating Headline Slot (direct launch link) — desktop/tablet inline */}
          <div
            className="hidden sm:flex items-center min-w-0 flex-1 overflow-hidden min-h-[24px]"
            aria-live="polite"
            aria-atomic="true"
          >
            <div
              key={activeItem.id}
              className="flux-ticker-item min-w-0 flex-1 flex items-center"
            >
              {isCrossAppRoute(activeItem) ? (
                <a href={activeItem.href} className={headlineClass}>
                  {headlineContent}
                </a>
              ) : (
                <Link to={activeItem.href} className={headlineClass}>
                  {headlineContent}
                </Link>
              )}
            </div>
          </div>
        </div>

        {/* Mobile headline row */}
        <div
          className="sm:hidden overflow-hidden min-h-[22px]"
          aria-live="polite"
          aria-atomic="true"
        >
          <div key={`m-${activeItem.id}`} className="flux-ticker-item">
            {isCrossAppRoute(activeItem) ? (
              <a href={activeItem.href} className={headlineClass}>
                <span className="text-[13px] font-sans font-semibold text-white group-hover/headline:text-emerald-200 group-hover/headline:underline decoration-emerald-300/70 underline-offset-[3px] leading-snug line-clamp-2 transition-colors">
                  {activeItem.title}
                </span>
              </a>
            ) : (
              <Link to={activeItem.href} className={headlineClass}>
                <span className="text-[13px] font-sans font-semibold text-white group-hover/headline:text-emerald-200 group-hover/headline:underline decoration-emerald-300/70 underline-offset-[3px] leading-snug line-clamp-2 transition-colors">
                  {activeItem.title}
                </span>
              </Link>
            )}
          </div>
        </div>

        {/* Desktop Tactile Pill Button: All Updates */}
        <button
          type="button"
          id="hero-all-updates-btn"
          onClick={handleOpenAllUpdates}
          aria-label={
            hasUnread
              ? `Open All Updates (${totalLiveCount} releases, unread updates available)`
              : `Open All Updates (${totalLiveCount} releases)`
          }
          className="hidden sm:inline-flex group/btn relative items-center gap-1.5 pl-3 pr-2.5 py-1.5 rounded-full bg-white/[0.11] hover:bg-white/[0.19] active:bg-white/[0.22] border border-white/[0.20] hover:border-white/[0.34] text-[11.5px] font-sans font-semibold text-white whitespace-nowrap shrink-0 shadow-[inset_0_1px_0_rgba(255,255,255,0.16)] transition-all cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-300"
        >
          {hasUnread && (
            <span
              className="w-1.5 h-1.5 rounded-full bg-emerald-300 shadow-[0_0_8px_rgba(110,231,183,0.95)] shrink-0"
              aria-hidden="true"
            />
          )}
          <span>All Updates</span>
          <span className="inline-flex items-center justify-center min-w-[18px] h-[18px] px-1 rounded-full bg-white/[0.14] text-[10px] font-bold tabular-nums text-emerald-100 leading-none">
            {totalLiveCount}
          </span>
          <ArrowRight
            className="w-3.5 h-3.5 text-emerald-200 transition-transform duration-150 group-hover/btn:translate-x-0.5 shrink-0"
            aria-hidden="true"
          />
        </button>
      </div>

      {/* Slim Footer Rail: Ticker Controls + Coming Soon + Mobile Full-Width CTA */}
      <div className="relative z-10 border-t border-white/[0.10] bg-black/[0.12] px-3.5 sm:px-4 py-1.5 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
        <div className="flex items-center justify-between sm:justify-start gap-2.5 min-w-0">
          {/* Manual Ticker Controls */}
          {canStep && (
            <div
              className="inline-flex items-center gap-1 shrink-0"
              role="group"
              aria-label="Recent updates ticker controls"
            >
              <button
                type="button"
                onClick={handlePrev}
                aria-label="Previous update"
                className="w-6 h-6 sm:w-5 sm:h-5 rounded-full inline-flex items-center justify-center text-slate-200/80 hover:text-white hover:bg-white/[0.14] transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-300"
              >
                <ChevronLeft className="w-3.5 h-3.5" aria-hidden="true" />
              </button>

              <div className="inline-flex items-center gap-1 px-0.5">
                {items.map((item, idx) => {
                  const active = idx === activeIndex;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setActiveIndex(idx)}
                      aria-label={`Show update ${idx + 1} of ${items.length}: ${item.title}`}
                      aria-pressed={active}
                      className={`h-1.5 rounded-full transition-all duration-200 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-300 ${
                        active
                          ? 'w-4 bg-emerald-300 shadow-[0_0_6px_rgba(110,231,183,0.7)]'
                          : 'w-1.5 bg-white/30 hover:bg-white/55'
                      }`}
                    />
                  );
                })}
              </div>

              <button
                type="button"
                onClick={handleNext}
                aria-label="Next update"
                className="w-6 h-6 sm:w-5 sm:h-5 rounded-full inline-flex items-center justify-center text-slate-200/80 hover:text-white hover:bg-white/[0.14] transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-300"
              >
                <ChevronRight className="w-3.5 h-3.5" aria-hidden="true" />
              </button>

              <span className="ml-1 text-[10px] font-sans font-medium tabular-nums text-slate-300/80 whitespace-nowrap">
                {activeIndex + 1}/{items.length}
              </span>
            </div>
          )}

          {/* Coming Soon Inline Pill (Desktop + Tablet right / Mobile compact) */}
          {COMING_SOON.length > 0 && (
            <div className="sm:hidden inline-flex items-center gap-1.5 min-w-0">
              <span className="inline-flex items-center px-1.5 py-0.5 rounded bg-amber-400/[0.16] border border-amber-300/35 text-[9.5px] font-sans font-bold uppercase tracking-[0.08em] text-amber-200 leading-none shrink-0">
                SOON
              </span>
              <span className="text-[11px] font-sans text-slate-200/85 truncate">
                {comingSoonPreview}
              </span>
            </div>
          )}
        </div>

        {/* Desktop Coming Soon Inline Right */}
        {COMING_SOON.length > 0 && (
          <div className="hidden sm:inline-flex items-center gap-2 min-w-0 lg:border-l lg:border-white/[0.14] lg:pl-3">
            <span className="inline-flex items-center px-1.5 py-0.5 rounded bg-amber-400/[0.16] border border-amber-300/35 text-[9.5px] font-sans font-bold uppercase tracking-[0.08em] text-amber-200 leading-none shrink-0">
              SOON
            </span>
            <span className="text-[11.5px] font-sans font-medium text-slate-200/90 truncate">
              {comingSoonPreview}
            </span>
          </div>
        )}

        {/* Mobile Full-Width Tactile All Updates Button */}
        <button
          type="button"
          onClick={handleOpenAllUpdates}
          aria-label={
            hasUnread
              ? `Open All Updates (${totalLiveCount} releases, unread updates available)`
              : `Open All Updates (${totalLiveCount} releases)`
          }
          className="sm:hidden group/btn w-full min-h-[36px] inline-flex items-center justify-center gap-2 px-3.5 py-1.5 rounded-full bg-white/[0.11] hover:bg-white/[0.18] active:bg-white/[0.22] border border-white/[0.20] text-[12px] font-sans font-semibold text-white whitespace-nowrap shadow-[inset_0_1px_0_rgba(255,255,255,0.16)] transition-all cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-300"
        >
          {hasUnread && (
            <span
              className="w-1.5 h-1.5 rounded-full bg-emerald-300 shadow-[0_0_8px_rgba(110,231,183,0.95)] shrink-0"
              aria-hidden="true"
            />
          )}
          <span>All Updates</span>
          <span className="inline-flex items-center justify-center min-w-[18px] h-[18px] px-1 rounded-full bg-white/[0.14] text-[10px] font-bold tabular-nums text-emerald-100 leading-none">
            {totalLiveCount}
          </span>
          <ArrowRight
            className="w-3.5 h-3.5 text-emerald-200 transition-transform duration-150 group-hover/btn:translate-x-0.5 shrink-0"
            aria-hidden="true"
          />
        </button>
      </div>
    </div>
  );
};
