import React, { useEffect, useId, useMemo, useState } from 'react';
import { createPortal } from 'react-dom';
import { Link } from 'react-router-dom';
import { ArrowRight, ChevronDown, Download, ExternalLink, X } from 'lucide-react';
import {
  COMING_SOON,
  type FluxLabLiveUpdate,
  LIVE_UPDATES,
  formatUpdateDate,
  splitLiveUpdates,
} from '../data/fluxlabUpdates';

export interface UpdatesRoadmapModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const RECENT_WINDOW_DAYS = 10;

function ReleaseItemCard({
  item,
  badgeLabel,
  badgeVariant,
  onClose,
}: {
  item: FluxLabLiveUpdate;
  badgeLabel: string;
  badgeVariant: 'new' | 'live' | 'earlier';
  onClose: () => void;
}) {
  const badgeClasses =
    badgeVariant === 'new'
      ? 'bg-emerald-500/12 text-emerald-700 dark:text-emerald-300 border-emerald-500/30'
      : badgeVariant === 'live'
        ? 'bg-sky-500/12 text-sky-700 dark:text-sky-300 border-sky-500/30'
        : 'bg-slate-500/10 text-slate-600 dark:text-slate-300 border-slate-500/25';

  const cardClass =
    'group block rounded-xl border px-4 py-3.5 transition-colors hover:border-teal-600/50 dark:hover:border-teal-400/50 focus:outline-none focus-visible:ring-2 focus-visible:ring-teal-500';
  const cardStyle: React.CSSProperties = {
    backgroundColor: 'var(--study-panel, #F3EFE7)',
    borderColor: 'var(--study-border, #E5E0D5)',
  };

  const inner = (
    <div className="flex items-start justify-between gap-3">
      <div className="min-w-0 space-y-1">
        <div className="flex flex-wrap items-center gap-2">
          <span
            className={`inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-sans font-bold uppercase tracking-[0.1em] border ${badgeClasses}`}
          >
            {badgeLabel}
          </span>
          <span
            className="inline-flex items-center px-2 py-0.5 rounded-full text-[10.5px] font-sans font-medium tabular-nums border"
            style={{
              backgroundColor: 'var(--study-surface, #FFFFFF)',
              borderColor: 'var(--study-border, #E5E0D5)',
              color: 'var(--study-ink-muted, #475569)',
            }}
          >
            {formatUpdateDate(item.date)}
          </span>
        </div>
        <h4
          className="text-sm font-bold font-sans leading-snug"
          style={{ color: 'var(--study-ink, #1E293B)' }}
        >
          {item.title}
        </h4>
        <p
          className="text-xs font-sans leading-relaxed"
          style={{ color: 'var(--study-ink-muted, #475569)' }}
        >
          {item.summary}
        </p>
      </div>

      <span
        className="mt-1 shrink-0 inline-flex items-center justify-center w-7 h-7 rounded-full border transition-colors"
        style={{
          backgroundColor: 'var(--study-surface, #FFFFFF)',
          borderColor: 'var(--study-border, #E5E0D5)',
          color: 'var(--study-accent, #0F766E)',
        }}
        aria-hidden="true"
      >
        {item.external ? (
          <ExternalLink className="w-3.5 h-3.5" />
        ) : (
          <ArrowRight className="w-3.5 h-3.5" />
        )}
      </span>
    </div>
  );

  if (item.secondaryCta) {
    return (
      <div className="rounded-xl border px-4 py-3.5 space-y-3" style={cardStyle}>
        <div className="min-w-0 space-y-1">
          <div className="flex flex-wrap items-center gap-2">
            <span
              className={`inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-sans font-bold uppercase tracking-[0.1em] border ${badgeClasses}`}
            >
              {badgeLabel}
            </span>
            <span
              className="inline-flex items-center px-2 py-0.5 rounded-full text-[10.5px] font-sans font-medium tabular-nums border"
              style={{
                backgroundColor: 'var(--study-surface, #FFFFFF)',
                borderColor: 'var(--study-border, #E5E0D5)',
                color: 'var(--study-ink-muted, #475569)',
              }}
            >
              {formatUpdateDate(item.date)}
            </span>
          </div>
          <h4
            className="text-sm font-bold font-sans leading-snug"
            style={{ color: 'var(--study-ink, #1E293B)' }}
          >
            {item.title}
          </h4>
          <p
            className="text-xs font-sans leading-relaxed"
            style={{ color: 'var(--study-ink-muted, #475569)' }}
          >
            {item.summary}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <Link
            to={item.href}
            onClick={onClose}
            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-emerald-700 hover:bg-emerald-800 dark:bg-emerald-400 dark:hover:bg-emerald-300 text-white dark:text-slate-950 text-[11.5px] font-sans font-bold transition-colors whitespace-nowrap"
          >
            <span>{item.primaryCtaLabel ?? 'Open'}</span>
            <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
          </Link>
          <a
            href={item.secondaryCta.href}
            download={item.secondaryCta.download}
            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full border text-[11.5px] font-sans font-semibold transition-colors whitespace-nowrap hover:border-emerald-600/50 dark:hover:border-emerald-400/50"
            style={{
              backgroundColor: 'var(--study-surface, #FFFFFF)',
              borderColor: 'var(--study-border, #E5E0D5)',
              color: 'var(--study-ink, #1E293B)',
            }}
          >
            <Download className="w-3.5 h-3.5 text-emerald-700 dark:text-emerald-400" aria-hidden="true" />
            <span>{item.secondaryCta.label}</span>
          </a>
        </div>
      </div>
    );
  }

  if (item.external) {
    return (
      <a href={item.href} className={cardClass} style={cardStyle}>
        {inner}
      </a>
    );
  }

  return (
    <Link to={item.href} onClick={onClose} className={cardClass} style={cardStyle}>
      {inner}
    </Link>
  );
}

export const UpdatesRoadmapModal: React.FC<UpdatesRoadmapModalProps> = ({
  isOpen,
  onClose,
}) => {
  const titleId = useId();
  const earlierPanelId = useId();
  const [showEarlier, setShowEarlier] = useState(false);

  const { recentUpdates, earlierUpdates } = useMemo(
    () => splitLiveUpdates(LIVE_UPDATES, RECENT_WINDOW_DAYS),
    [],
  );

  useEffect(() => {
    if (!isOpen) return;
    // Reset collapsible section closed whenever modal opens.
    setShowEarlier(false);

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen || typeof document === 'undefined') return null;

  return createPortal(
    <div
      className="fixed inset-0 z-[80] flex items-center justify-center p-4 sm:p-6 bg-slate-950/65"
      role="dialog"
      aria-modal="true"
      aria-labelledby={titleId}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        className="w-full max-w-2xl max-h-[85vh] rounded-2xl border flex flex-col overflow-hidden"
        style={{
          backgroundColor: 'var(--study-surface, #FFFFFF)',
          borderColor: 'var(--study-border, #E5E0D5)',
          color: 'var(--study-ink, #1E293B)',
        }}
      >
        {/* Header */}
        <div
          className="px-5 sm:px-6 py-4 border-b flex items-center justify-between gap-4 shrink-0"
          style={{
            backgroundColor: 'var(--study-panel, #F3EFE7)',
            borderColor: 'var(--study-border, #E5E0D5)',
          }}
        >
          <div className="min-w-0">
            <h2
              id={titleId}
              className="text-lg sm:text-xl font-bold tracking-tight leading-snug"
              style={{
                fontFamily: "'Source Serif 4', Georgia, serif",
                color: 'var(--study-ink, #1E293B)',
              }}
            >
              Updates &amp; Roadmap
            </h2>
            <p
              className="text-xs font-sans mt-0.5"
              style={{ color: 'var(--study-ink-muted, #475569)' }}
            >
              Latest releases from the last {RECENT_WINDOW_DAYS} days and what is next
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close Updates and Roadmap modal"
            className="w-8 h-8 rounded-full border flex items-center justify-center shrink-0 transition-colors cursor-pointer hover:opacity-80 focus:outline-none focus-visible:ring-2"
            style={{
              backgroundColor: 'var(--study-surface, #FFFFFF)',
              borderColor: 'var(--study-border, #E5E0D5)',
              color: 'var(--study-ink-muted, #475569)',
            }}
          >
            <X className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        {/* Scrollable Content */}
        <div className="px-5 sm:px-6 py-5 overflow-y-auto space-y-6">
          {/* Section 1: Latest Releases (within last 10 days) */}
          <section aria-label="Latest Releases">
            <div className="flex items-center justify-between gap-2 mb-3">
              <h3
                className="text-[11px] font-sans font-bold uppercase tracking-[0.14em]"
                style={{ color: 'var(--study-ink-muted, #475569)' }}
              >
                Latest Releases
              </h3>
              <span
                className="text-[11px] font-sans font-medium tabular-nums"
                style={{ color: 'var(--study-ink-muted, #475569)' }}
              >
                {recentUpdates.length > 0
                  ? `${recentUpdates.length} in last ${RECENT_WINDOW_DAYS} days`
                  : `0 in last ${RECENT_WINDOW_DAYS} days`}
              </span>
            </div>

            {recentUpdates.length > 0 ? (
              <div className="space-y-2.5">
                {recentUpdates.map((item) => (
                  <ReleaseItemCard
                    key={item.id}
                    item={item}
                    badgeLabel={item.badgeLabel ?? 'NEW'}
                    badgeVariant="new"
                    onClose={onClose}
                  />
                ))}
              </div>
            ) : (
              <div
                className="rounded-xl border px-4 py-3 text-xs font-sans"
                style={{
                  backgroundColor: 'var(--study-panel, #F3EFE7)',
                  borderColor: 'var(--study-border, #E5E0D5)',
                  color: 'var(--study-ink-muted, #475569)',
                }}
              >
                No new releases in the last {RECENT_WINDOW_DAYS} days. Expand Earlier Releases below to browse past launches.
              </div>
            )}
          </section>

          {/* Divider */}
          <div
            className="border-t"
            style={{ borderColor: 'var(--study-border, #E5E0D5)' }}
          />

          {/* Section 2: Coming Soon */}
          <section aria-label="Coming Soon">
            <div className="flex items-center justify-between gap-2 mb-3">
              <h3
                className="text-[11px] font-sans font-bold uppercase tracking-[0.14em]"
                style={{ color: 'var(--study-ink-muted, #475569)' }}
              >
                Coming Soon
              </h3>
              <span
                className="text-[11px] font-sans font-medium tabular-nums"
                style={{ color: 'var(--study-ink-muted, #475569)' }}
              >
                {COMING_SOON.length} upcoming
              </span>
            </div>

            <div className="space-y-2.5">
              {COMING_SOON.map((item) => {
                const isInProgress = item.status === 'In Progress';
                return (
                  <div
                    key={item.id}
                    className="rounded-xl border border-dashed px-4 py-3.5"
                    style={{
                      backgroundColor: 'var(--study-surface, #FFFFFF)',
                      borderColor: 'var(--study-border, #E5E0D5)',
                    }}
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-1">
                      <span
                        className="text-[10.5px] font-sans font-semibold uppercase tracking-[0.08em]"
                        style={{ color: 'var(--study-ink-muted, #475569)' }}
                      >
                        {item.subject}
                      </span>
                      <span
                        className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-[10.5px] font-sans font-semibold border ${
                          isInProgress
                            ? 'bg-amber-500/12 text-amber-800 dark:text-amber-300 border-amber-500/30'
                            : 'bg-slate-500/10 text-slate-700 dark:text-slate-300 border-slate-500/25'
                        }`}
                      >
                        {item.status}
                      </span>
                    </div>
                    <h4
                      className="text-sm font-bold font-sans leading-snug"
                      style={{ color: 'var(--study-ink, #1E293B)' }}
                    >
                      {item.title}
                    </h4>
                    <p
                      className="text-xs font-sans leading-relaxed mt-0.5"
                      style={{ color: 'var(--study-ink-muted, #475569)' }}
                    >
                      {item.summary}
                    </p>
                  </div>
                );
              })}
            </div>
          </section>

          {/* Collapsible Section 3: Earlier Releases (older than 10 days) */}
          {earlierUpdates.length > 0 && (
            <section
              aria-label="Earlier Releases"
              className="pt-4 border-t"
              style={{ borderColor: 'var(--study-border, #E5E0D5)' }}
            >
              <button
                type="button"
                id="modal-earlier-releases-toggle"
                aria-expanded={showEarlier}
                aria-controls={earlierPanelId}
                onClick={() => setShowEarlier((prev) => !prev)}
                className="w-full flex items-center justify-between gap-2 rounded-xl border px-3.5 py-2.5 text-left transition-colors cursor-pointer hover:opacity-90 focus:outline-none focus-visible:ring-2 focus-visible:ring-teal-500"
                style={{
                  backgroundColor: 'var(--study-panel, #F3EFE7)',
                  borderColor: 'var(--study-border, #E5E0D5)',
                }}
              >
                <span className="flex items-center gap-2 min-w-0">
                  <span
                    className="text-[11px] font-sans font-bold uppercase tracking-[0.14em]"
                    style={{ color: 'var(--study-ink-muted, #475569)' }}
                  >
                    Earlier Releases
                  </span>
                  <span
                    className="inline-flex items-center px-2 py-0.5 rounded-full text-[10.5px] font-sans font-medium tabular-nums border"
                    style={{
                      backgroundColor: 'var(--study-surface, #FFFFFF)',
                      borderColor: 'var(--study-border, #E5E0D5)',
                      color: 'var(--study-ink-muted, #475569)',
                    }}
                  >
                    {earlierUpdates.length}
                  </span>
                </span>
                <ChevronDown
                  className={`w-4 h-4 shrink-0 transition-transform ${showEarlier ? 'rotate-180' : ''}`}
                  style={{ color: 'var(--study-ink-muted, #475569)' }}
                  aria-hidden="true"
                />
              </button>

              {showEarlier && (
                <div id={earlierPanelId} className="mt-2.5 space-y-2.5">
                  {earlierUpdates.map((item) => (
                    <ReleaseItemCard
                      key={item.id}
                      item={item}
                      badgeLabel={item.tag}
                      badgeVariant={item.tag === 'LIVE' ? 'live' : 'earlier'}
                      onClose={onClose}
                    />
                  ))}
                </div>
              )}
            </section>
          )}
        </div>
      </div>
    </div>,
    document.body,
  );
};
