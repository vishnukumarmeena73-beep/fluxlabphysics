import React, { useId, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Atom,
  BookOpen,
  Dna,
  FlaskConical,
  Globe2,
  LineChart,
  MonitorCheck,
  Search,
  SlidersHorizontal,
  Sparkles,
  TrendingUp,
} from 'lucide-react';
import { FluxLabLogo } from '../components/FluxLabLogo';
import { HeroUpdatesBar } from '../components/HeroUpdatesBar';
import { NewYear2027Banner } from '../components/NewYear2027Banner';
import { UpdatesRoadmapModal } from '../components/UpdatesRoadmapModal';
import {
  ChemistryPortalDiagram,
  EconomicsPortalDiagram,
  HeroAtmospherePattern,
  MathematicsPortalDiagram,
  PhysicsPortalDiagram,
} from '../components/RealPhysicsDiagrams';
import {
  type StudentTrackId,
  useStudentTrack,
} from '../context/StudentTrackContext';
import {
  STUDENT_TRACK_CATALOG,
  type TrackAccent,
  type TrackDiagramKey,
  type TrackIconKey,
  type TrackLabCard,
  type TrackLinkKind,
  type TrackPyqCard,
  type TrackSubjectCard,
} from '../data/studentTrackCatalog';

export interface HomePageProps {
  onOpenSearch: () => void;
  onOpenPyqBank: () => void;
}

type PrimaryTabId = 'all' | 'class9' | 'class10' | 'class11' | 'class12';

const PRIMARY_TABS: Array<{ id: PrimaryTabId; label: string }> = [
  { id: 'all', label: 'All' },
  { id: 'class9', label: 'Class 9' },
  { id: 'class10', label: 'Class 10' },
  { id: 'class11', label: 'Class 11' },
  { id: 'class12', label: 'Class 12' },
];

function getActivePrimaryTab(track: StudentTrackId): PrimaryTabId {
  if (track === 'class12-science' || track === 'class12-economics') return 'class12';
  return track;
}

function SmartActionLink({
  kind,
  href,
  id,
  className,
  children,
}: {
  kind: TrackLinkKind;
  href: string;
  id?: string;
  className: string;
  children: React.ReactNode;
}) {
  if (kind === 'link') {
    return (
      <Link id={id} to={href} className={className}>
        {children}
      </Link>
    );
  }
  return (
    <a id={id} href={href} className={className}>
      {children}
    </a>
  );
}

function TrackIcon({
  icon,
  className,
}: {
  icon: TrackIconKey;
  className?: string;
}) {
  switch (icon) {
    case 'atom':
      return <Atom className={className} aria-hidden="true" />;
    case 'flask':
      return <FlaskConical className={className} aria-hidden="true" />;
    case 'math':
      return (
        <span
          aria-hidden="true"
          className={`text-xs font-serif italic font-bold leading-none ${className ?? ''}`}
        >
          fx
        </span>
      );
    case 'line-chart':
      return <LineChart className={className} aria-hidden="true" />;
    case 'globe':
      return <Globe2 className={className} aria-hidden="true" />;
    case 'dna':
      return <Dna className={className} aria-hidden="true" />;
    case 'sparkles':
      return <Sparkles className={className} aria-hidden="true" />;
    case 'trending':
      return <TrendingUp className={className} aria-hidden="true" />;
    case 'book':
      return <BookOpen className={className} aria-hidden="true" />;
    case 'sliders':
      return <SlidersHorizontal className={className} aria-hidden="true" />;
  }
}

function PortalDiagram({ diagram }: { diagram: TrackDiagramKey }) {
  switch (diagram) {
    case 'physics':
      return <PhysicsPortalDiagram />;
    case 'chemistry':
      return <ChemistryPortalDiagram />;
    case 'mathematics':
      return <MathematicsPortalDiagram />;
    case 'economics':
      return <EconomicsPortalDiagram />;
  }
}

const PORTAL_ACCENT_STYLES: Record<
  TrackAccent,
  {
    cardHover: string;
    headerBg: string;
    badgeBorder: string;
    badgeText: string;
    dot: string;
    iconText: string;
    brandText: string;
    primaryBtn: string;
    secondaryHover: string;
    jumpText: string;
    labBadge: string;
    labTitleHover: string;
    labCta: string;
    pyqCardBorder: string;
    pyqBadge: string;
    pyqTitleHover: string;
    pyqCta: string;
    pyqSecondaryBtn: string;
    soonCard: string;
    soonBadge: string;
    soonPill: string;
    soonBorderTop: string;
    soonLink: string;
  }
> = {
  cyan: {
    cardHover:
      'hover:border-cyan-500/60 dark:hover:border-cyan-400/50 dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.08),0_16px_36px_-20px_rgba(34,211,238,0.28)] hover:shadow-[0_18px_36px_-16px_rgba(34,211,238,0.28)]',
    headerBg: 'bg-[#0f172a]',
    badgeBorder: 'border-cyan-300/40',
    badgeText: 'text-cyan-100',
    dot: 'bg-cyan-300',
    iconText: 'text-cyan-200',
    brandText: 'text-cyan-700 dark:text-cyan-300',
    primaryBtn:
      'bg-cyan-700 hover:bg-cyan-800 dark:bg-cyan-400 dark:hover:bg-cyan-300 text-white dark:text-slate-950',
    secondaryHover:
      'hover:bg-cyan-50 dark:hover:bg-cyan-400/15 hover:text-cyan-800 dark:hover:text-cyan-200',
    jumpText: 'text-cyan-700 dark:text-cyan-300',
    labBadge:
      'bg-cyan-50 dark:bg-cyan-500/15 border-cyan-200/80 dark:border-cyan-400/30 text-cyan-800 dark:text-cyan-200',
    labTitleHover: 'group-hover:text-cyan-800 dark:group-hover:text-cyan-300',
    labCta: 'text-cyan-700 dark:text-cyan-300',
    pyqCardBorder:
      'border-cyan-500/25 dark:border-cyan-400/25 hover:border-cyan-600/50 dark:hover:border-cyan-300/60 hover:shadow-[0_12px_32px_-12px_rgba(34,211,238,0.28)] focus-visible:ring-cyan-500',
    pyqBadge:
      'bg-cyan-50/90 dark:bg-cyan-500/15 border-cyan-300/70 dark:border-cyan-400/30 text-cyan-800 dark:text-cyan-200',
    pyqTitleHover: 'group-hover:text-cyan-800 dark:group-hover:text-cyan-300',
    pyqCta:
      'bg-[#0c3b46] group-hover:bg-[#114f5c] dark:bg-cyan-400 dark:group-hover:bg-cyan-300 text-white dark:text-slate-950',
    pyqSecondaryBtn:
      'border-cyan-300/80 dark:border-cyan-400/35 bg-cyan-50/90 hover:bg-cyan-100 dark:bg-cyan-500/10 dark:hover:bg-cyan-500/20 text-cyan-800 dark:text-cyan-200',
    soonCard:
      'border-cyan-400/35 dark:border-cyan-400/20 bg-cyan-50/65 dark:bg-cyan-950/25 hover:border-cyan-400/55 dark:hover:border-cyan-400/35',
    soonBadge:
      'bg-cyan-100/80 dark:bg-cyan-500/15 border-cyan-300/60 dark:border-cyan-400/25 text-cyan-800 dark:text-cyan-200',
    soonPill:
      'border-cyan-300/50 dark:border-cyan-300/20 text-cyan-700 dark:text-cyan-200',
    soonBorderTop: 'border-cyan-200/70 dark:border-cyan-400/15',
    soonLink: 'text-cyan-700 hover:text-cyan-900 dark:text-cyan-300 dark:hover:text-cyan-200',
  },
  sky: {
    cardHover:
      'hover:border-sky-500/60 dark:hover:border-sky-400/50 dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.08),0_16px_36px_-20px_rgba(56,189,248,0.28)] hover:shadow-[0_18px_36px_-16px_rgba(56,189,248,0.28)]',
    headerBg: 'bg-[#082f49]',
    badgeBorder: 'border-sky-300/40',
    badgeText: 'text-sky-100',
    dot: 'bg-sky-300',
    iconText: 'text-sky-200',
    brandText: 'text-sky-700 dark:text-sky-300',
    primaryBtn:
      'bg-sky-700 hover:bg-sky-800 dark:bg-sky-400 dark:hover:bg-sky-300 text-white dark:text-slate-950',
    secondaryHover:
      'hover:bg-sky-50 dark:hover:bg-sky-400/15 hover:text-sky-800 dark:hover:text-sky-200',
    jumpText: 'text-sky-700 dark:text-sky-300',
    labBadge:
      'bg-sky-50 dark:bg-sky-500/15 border-sky-200/80 dark:border-sky-400/30 text-sky-800 dark:text-sky-200',
    labTitleHover: 'group-hover:text-sky-800 dark:group-hover:text-sky-300',
    labCta: 'text-sky-700 dark:text-sky-300',
    pyqCardBorder:
      'border-sky-500/30 dark:border-cyan-400/30 hover:border-cyan-500/60 dark:hover:border-cyan-300/65 hover:shadow-[0_12px_32px_-12px_rgba(34,211,238,0.32)] focus-visible:ring-cyan-500',
    pyqBadge:
      'bg-emerald-50/95 dark:bg-emerald-500/15 border-emerald-300/80 dark:border-emerald-400/35 text-emerald-800 dark:text-emerald-200',
    pyqTitleHover: 'group-hover:text-cyan-800 dark:group-hover:text-cyan-300',
    pyqCta:
      'bg-[#0c3b46] group-hover:bg-[#114f5c] dark:bg-cyan-400 dark:group-hover:bg-cyan-300 text-white dark:text-slate-950',
    pyqSecondaryBtn:
      'border-sky-300/80 dark:border-sky-400/35 bg-sky-50/90 hover:bg-sky-100 dark:bg-sky-500/10 dark:hover:bg-sky-500/20 text-sky-800 dark:text-sky-200',
    soonCard:
      'border-sky-400/35 dark:border-sky-400/20 bg-sky-50/65 dark:bg-sky-950/25 hover:border-sky-400/55 dark:hover:border-sky-400/35',
    soonBadge:
      'bg-sky-100/80 dark:bg-sky-500/15 border-sky-300/60 dark:border-sky-400/25 text-sky-800 dark:text-sky-200',
    soonPill:
      'border-sky-300/50 dark:border-sky-300/20 text-sky-700 dark:text-sky-200',
    soonBorderTop: 'border-sky-200/70 dark:border-sky-400/15',
    soonLink: 'text-sky-700 hover:text-sky-900 dark:text-sky-300 dark:hover:text-sky-200',
  },
  teal: {
    cardHover:
      'hover:border-teal-500/60 dark:hover:border-teal-400/50 dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.08),0_16px_36px_-20px_rgba(45,212,191,0.28)] hover:shadow-[0_18px_36px_-16px_rgba(45,212,191,0.28)]',
    headerBg: 'bg-[#064e3b]',
    badgeBorder: 'border-teal-300/40',
    badgeText: 'text-teal-100',
    dot: 'bg-teal-300',
    iconText: 'text-teal-200',
    brandText: 'text-teal-700 dark:text-teal-300',
    primaryBtn:
      'bg-teal-700 hover:bg-teal-800 dark:bg-teal-400 dark:hover:bg-teal-300 text-white dark:text-slate-950',
    secondaryHover:
      'hover:bg-teal-50 dark:hover:bg-teal-400/15 hover:text-teal-800 dark:hover:text-teal-200',
    jumpText: 'text-teal-700 dark:text-teal-300',
    labBadge:
      'bg-teal-50 dark:bg-teal-500/15 border-teal-200/80 dark:border-teal-400/30 text-teal-800 dark:text-teal-200',
    labTitleHover: 'group-hover:text-teal-800 dark:group-hover:text-teal-300',
    labCta: 'text-teal-700 dark:text-teal-300',
    pyqCardBorder:
      'border-teal-500/25 dark:border-teal-400/25 hover:border-teal-600/50 dark:hover:border-teal-300/60 hover:shadow-[0_12px_32px_-12px_rgba(20,184,166,0.28)] focus-visible:ring-teal-500',
    pyqBadge:
      'bg-teal-50/90 dark:bg-teal-500/15 border-teal-300/70 dark:border-teal-400/30 text-teal-800 dark:text-teal-200',
    pyqTitleHover: 'group-hover:text-teal-800 dark:group-hover:text-teal-300',
    pyqCta:
      'bg-teal-700 group-hover:bg-teal-800 dark:bg-teal-400 dark:group-hover:bg-teal-300 text-white dark:text-slate-950',
    pyqSecondaryBtn:
      'border-teal-300/80 dark:border-teal-400/35 bg-teal-50/90 hover:bg-teal-100 dark:bg-teal-500/10 dark:hover:bg-teal-500/20 text-teal-800 dark:text-teal-200',
    soonCard:
      'border-teal-400/35 dark:border-teal-400/20 bg-teal-50/65 dark:bg-teal-950/25 hover:border-teal-400/55 dark:hover:border-teal-400/35',
    soonBadge:
      'bg-teal-100/80 dark:bg-teal-500/15 border-teal-300/60 dark:border-teal-400/25 text-teal-800 dark:text-teal-200',
    soonPill:
      'border-teal-300/50 dark:border-teal-300/20 text-teal-700 dark:text-teal-200',
    soonBorderTop: 'border-teal-200/70 dark:border-teal-400/15',
    soonLink: 'text-teal-700 hover:text-teal-900 dark:text-teal-300 dark:hover:text-teal-200',
  },
  emerald: {
    cardHover:
      'hover:border-emerald-500/60 dark:hover:border-emerald-400/50 dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.08),0_16px_36px_-20px_rgba(16,185,129,0.28)] hover:shadow-[0_18px_36px_-16px_rgba(16,185,129,0.28)]',
    headerBg: 'bg-[#064e3b]',
    badgeBorder: 'border-emerald-300/40',
    badgeText: 'text-emerald-100',
    dot: 'bg-emerald-300',
    iconText: 'text-emerald-200',
    brandText: 'text-emerald-700 dark:text-emerald-300',
    primaryBtn:
      'bg-emerald-700 hover:bg-emerald-800 dark:bg-emerald-400 dark:hover:bg-emerald-300 text-white dark:text-slate-950',
    secondaryHover:
      'hover:bg-emerald-50 dark:hover:bg-emerald-400/15 hover:text-emerald-800 dark:hover:text-emerald-200',
    jumpText: 'text-emerald-700 dark:text-emerald-300',
    labBadge:
      'bg-emerald-50 dark:bg-emerald-500/15 border-emerald-200/80 dark:border-emerald-400/30 text-emerald-800 dark:text-emerald-200',
    labTitleHover: 'group-hover:text-emerald-800 dark:group-hover:text-emerald-300',
    labCta: 'text-emerald-700 dark:text-emerald-300',
    pyqCardBorder:
      'border-emerald-500/25 dark:border-emerald-400/25 hover:border-emerald-600/50 dark:hover:border-emerald-300/60 hover:shadow-[0_12px_32px_-12px_rgba(34,197,94,0.28)] focus-visible:ring-emerald-500',
    pyqBadge:
      'bg-emerald-50/90 dark:bg-emerald-500/15 border-emerald-300/70 dark:border-emerald-400/30 text-emerald-800 dark:text-emerald-200',
    pyqTitleHover: 'group-hover:text-emerald-800 dark:group-hover:text-emerald-300',
    pyqCta:
      'bg-emerald-700 hover:bg-emerald-800 dark:bg-emerald-400 dark:hover:bg-emerald-300 text-white dark:text-slate-950',
    pyqSecondaryBtn:
      'border-emerald-300/80 dark:border-emerald-400/35 bg-emerald-50/90 hover:bg-emerald-100 dark:bg-emerald-500/10 dark:hover:bg-emerald-500/20 text-emerald-800 dark:text-emerald-200',
    soonCard:
      'border-emerald-400/35 dark:border-emerald-400/20 bg-emerald-50/65 dark:bg-emerald-950/25 hover:border-emerald-400/55 dark:hover:border-emerald-400/35',
    soonBadge:
      'bg-emerald-100/80 dark:bg-emerald-500/15 border-emerald-300/60 dark:border-emerald-400/25 text-emerald-800 dark:text-emerald-200',
    soonPill:
      'border-emerald-300/50 dark:border-emerald-300/20 text-emerald-700 dark:text-emerald-200',
    soonBorderTop: 'border-emerald-200/70 dark:border-emerald-400/15',
    soonLink:
      'text-emerald-700 hover:text-emerald-900 dark:text-emerald-300 dark:hover:text-emerald-200',
  },
  violet: {
    cardHover:
      'hover:border-violet-500/60 dark:hover:border-violet-400/50 dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.08),0_16px_36px_-20px_rgba(167,139,250,0.3)] hover:shadow-[0_18px_36px_-16px_rgba(167,139,250,0.3)]',
    headerBg: 'bg-[#1e1b4b]',
    badgeBorder: 'border-violet-300/40',
    badgeText: 'text-violet-100',
    dot: 'bg-violet-300',
    iconText: 'text-violet-200',
    brandText: 'text-violet-700 dark:text-violet-300',
    primaryBtn:
      'bg-violet-700 hover:bg-violet-800 dark:bg-violet-400 dark:hover:bg-violet-300 text-white dark:text-slate-950',
    secondaryHover:
      'hover:bg-violet-50 dark:hover:bg-violet-400/15 hover:text-violet-800 dark:hover:text-violet-200',
    jumpText: 'text-violet-700 dark:text-violet-300',
    labBadge:
      'bg-violet-50 dark:bg-violet-500/15 border-violet-200/80 dark:border-violet-400/30 text-violet-800 dark:text-violet-200',
    labTitleHover: 'group-hover:text-violet-800 dark:group-hover:text-violet-300',
    labCta: 'text-violet-700 dark:text-violet-300',
    pyqCardBorder:
      'border-violet-500/30 dark:border-violet-400/25 hover:border-violet-600/50 dark:hover:border-violet-300/60 hover:shadow-[0_12px_32px_-12px_rgba(167,139,250,0.3)] focus-visible:ring-violet-500',
    pyqBadge:
      'bg-violet-50/90 dark:bg-violet-500/15 border-violet-300/70 dark:border-violet-400/30 text-violet-800 dark:text-violet-200',
    pyqTitleHover: 'group-hover:text-violet-800 dark:group-hover:text-violet-200',
    pyqCta:
      'bg-violet-600 group-hover:bg-violet-700 dark:bg-violet-400 dark:group-hover:bg-violet-300 text-white dark:text-slate-950',
    pyqSecondaryBtn:
      'border-violet-300/80 dark:border-violet-400/35 bg-violet-50/90 hover:bg-violet-100 dark:bg-violet-500/10 dark:hover:bg-violet-500/20 text-violet-800 dark:text-violet-200',
    soonCard:
      'border-violet-400/35 dark:border-violet-400/20 bg-violet-50/65 dark:bg-violet-950/25 hover:border-violet-400/55 dark:hover:border-violet-400/35',
    soonBadge:
      'bg-violet-100/80 dark:bg-violet-500/15 border-violet-300/60 dark:border-violet-400/25 text-violet-800 dark:text-violet-200',
    soonPill:
      'border-violet-300/50 dark:border-violet-300/20 text-violet-700 dark:text-violet-200',
    soonBorderTop: 'border-violet-200/70 dark:border-violet-400/15',
    soonLink:
      'text-violet-700 hover:text-violet-900 dark:text-violet-300 dark:hover:text-violet-200',
  },
  amber: {
    cardHover:
      'hover:border-amber-500/60 dark:hover:border-amber-400/50 dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.08),0_16px_36px_-20px_rgba(251,191,36,0.28)] hover:shadow-[0_18px_36px_-16px_rgba(251,191,36,0.28)]',
    headerBg: 'bg-[#7c2d12]',
    badgeBorder: 'border-amber-300/40',
    badgeText: 'text-amber-100',
    dot: 'bg-amber-300',
    iconText: 'text-amber-200',
    brandText: 'text-amber-700 dark:text-amber-300',
    primaryBtn: 'bg-amber-500 hover:bg-amber-400 text-slate-950',
    secondaryHover:
      'hover:bg-amber-50 dark:hover:bg-amber-400/15 hover:text-amber-900 dark:hover:text-amber-200',
    jumpText: 'text-amber-700 dark:text-amber-300',
    labBadge:
      'bg-amber-50 dark:bg-amber-500/15 border-amber-200/80 dark:border-amber-400/30 text-amber-900 dark:text-amber-200',
    labTitleHover: 'group-hover:text-amber-800 dark:group-hover:text-amber-300',
    labCta: 'text-amber-700 dark:text-amber-300',
    pyqCardBorder:
      'border-amber-500/30 dark:border-amber-400/25 hover:border-amber-600/55 dark:hover:border-amber-300/60 hover:shadow-[0_12px_32px_-12px_rgba(245,158,11,0.3)] focus-visible:ring-amber-500',
    pyqBadge:
      'bg-amber-50/95 dark:bg-amber-500/15 border-amber-300/80 dark:border-amber-400/30 text-amber-900 dark:text-amber-200',
    pyqTitleHover: 'group-hover:text-amber-800 dark:group-hover:text-amber-300',
    pyqCta:
      'bg-amber-500 group-hover:bg-amber-400 dark:bg-amber-400 dark:group-hover:bg-amber-300 text-slate-950',
    pyqSecondaryBtn:
      'border-amber-300/80 dark:border-amber-400/35 bg-amber-50/90 hover:bg-amber-100 dark:bg-amber-500/10 dark:hover:bg-amber-500/20 text-amber-900 dark:text-amber-200',
    soonCard:
      'border-amber-400/35 dark:border-amber-400/20 bg-amber-50/65 dark:bg-amber-950/25 hover:border-amber-400/55 dark:hover:border-amber-400/35',
    soonBadge:
      'bg-amber-100/80 dark:bg-amber-500/15 border-amber-300/60 dark:border-amber-400/25 text-amber-900 dark:text-amber-200',
    soonPill:
      'border-amber-300/50 dark:border-amber-300/20 text-amber-800 dark:text-amber-200',
    soonBorderTop: 'border-amber-200/70 dark:border-amber-400/15',
    soonLink:
      'text-amber-700 hover:text-amber-900 dark:text-amber-300 dark:hover:text-amber-200',
  },
  indigo: {
    cardHover:
      'hover:border-indigo-500/60 dark:hover:border-indigo-400/50 dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.08),0_16px_36px_-20px_rgba(99,102,241,0.28)] hover:shadow-[0_18px_36px_-16px_rgba(99,102,241,0.28)]',
    headerBg: 'bg-[#1e1b4b]',
    badgeBorder: 'border-indigo-300/40',
    badgeText: 'text-indigo-100',
    dot: 'bg-indigo-300',
    iconText: 'text-indigo-200',
    brandText: 'text-indigo-700 dark:text-indigo-300',
    primaryBtn:
      'bg-indigo-700 hover:bg-indigo-800 dark:bg-indigo-400 dark:hover:bg-indigo-300 text-white dark:text-slate-950',
    secondaryHover:
      'hover:bg-indigo-50 dark:hover:bg-indigo-400/15 hover:text-indigo-800 dark:hover:text-indigo-200',
    jumpText: 'text-indigo-700 dark:text-indigo-300',
    labBadge:
      'bg-indigo-50 dark:bg-indigo-500/15 border-indigo-200/80 dark:border-indigo-400/30 text-indigo-800 dark:text-indigo-200',
    labTitleHover: 'group-hover:text-indigo-800 dark:group-hover:text-indigo-300',
    labCta: 'text-indigo-700 dark:text-indigo-300',
    pyqCardBorder:
      'border-indigo-500/30 dark:border-indigo-400/25 hover:border-indigo-600/50 dark:hover:border-indigo-300/60 hover:shadow-[0_12px_32px_-12px_rgba(99,102,241,0.28)] focus-visible:ring-indigo-500',
    pyqBadge:
      'bg-indigo-50/90 dark:bg-indigo-500/15 border-indigo-300/70 dark:border-indigo-400/30 text-indigo-800 dark:text-indigo-200',
    pyqTitleHover: 'group-hover:text-indigo-800 dark:group-hover:text-indigo-300',
    pyqCta:
      'bg-indigo-600 group-hover:bg-indigo-700 dark:bg-indigo-400 dark:group-hover:bg-indigo-300 text-white dark:text-slate-950',
    pyqSecondaryBtn:
      'border-indigo-300/80 dark:border-indigo-400/35 bg-indigo-50/90 hover:bg-indigo-100 dark:bg-indigo-500/10 dark:hover:bg-indigo-500/20 text-indigo-800 dark:text-indigo-200',
    soonCard:
      'border-indigo-400/35 dark:border-indigo-400/20 bg-indigo-50/65 dark:bg-indigo-950/25 hover:border-indigo-400/55 dark:hover:border-indigo-400/35',
    soonBadge:
      'bg-indigo-100/80 dark:bg-indigo-500/15 border-indigo-300/60 dark:border-indigo-400/25 text-indigo-800 dark:text-indigo-200',
    soonPill:
      'border-indigo-300/50 dark:border-indigo-300/20 text-indigo-700 dark:text-indigo-200',
    soonBorderTop: 'border-indigo-200/70 dark:border-indigo-400/15',
    soonLink:
      'text-indigo-700 hover:text-indigo-900 dark:text-indigo-300 dark:hover:text-indigo-200',
  },
  rose: {
    cardHover:
      'hover:border-rose-400/60 dark:hover:border-rose-400/45 dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.08),0_16px_36px_-20px_rgba(251,113,133,0.22)]',
    headerBg: 'bg-[#4c0519]',
    badgeBorder: 'border-rose-300/40',
    badgeText: 'text-rose-100',
    dot: 'bg-rose-300',
    iconText: 'text-rose-200',
    brandText: 'text-rose-700 dark:text-rose-300',
    primaryBtn:
      'bg-rose-100 dark:bg-rose-500/15 text-rose-800 dark:text-rose-200 border border-rose-300/70 dark:border-rose-400/30',
    secondaryHover: '',
    jumpText: 'text-rose-700 dark:text-rose-300',
    labBadge:
      'bg-rose-50 dark:bg-rose-500/15 border-rose-200/80 dark:border-rose-400/30 text-rose-800 dark:text-rose-200',
    labTitleHover: 'group-hover:text-rose-800 dark:group-hover:text-rose-300',
    labCta: 'text-rose-700 dark:text-rose-300',
    pyqCardBorder:
      'border-rose-400/35 dark:border-rose-400/25 hover:border-rose-400/60 dark:hover:border-rose-300/50',
    pyqBadge:
      'bg-rose-100/80 dark:bg-rose-500/15 border-rose-300/60 dark:border-rose-400/25 text-rose-800 dark:text-rose-200',
    pyqTitleHover: 'group-hover:text-rose-800 dark:group-hover:text-rose-300',
    pyqCta: 'bg-rose-600 text-white',
    pyqSecondaryBtn:
      'border-rose-300/80 dark:border-rose-400/35 bg-rose-50/90 text-rose-800 dark:text-rose-200',
    soonCard:
      'border-rose-400/35 dark:border-rose-400/20 bg-rose-50/65 dark:bg-rose-950/25 hover:border-rose-400/55 dark:hover:border-rose-400/35',
    soonBadge:
      'bg-rose-100/80 dark:bg-rose-500/15 border-rose-300/60 dark:border-rose-400/25 text-rose-800 dark:text-rose-200',
    soonPill:
      'border-rose-300/50 dark:border-rose-300/20 text-rose-700 dark:text-rose-200',
    soonBorderTop: 'border-rose-200/70 dark:border-rose-400/15',
    soonLink: 'text-rose-700 hover:text-rose-900 dark:text-rose-300 dark:hover:text-rose-200',
  },
};

function getGridColumnsClass(count: number): string {
  if (count <= 1) return 'grid-cols-1';
  if (count === 2) return 'grid-cols-1 md:grid-cols-2';
  if (count === 3) return 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3';
  return 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-4';
}

function SubjectPortalCard({ card }: { card: TrackSubjectCard }) {
  const s = PORTAL_ACCENT_STYLES[card.accent];

  if (card.comingSoon) {
    return (
      <article className="group rounded-[24px] overflow-hidden bg-rose-50/65 dark:bg-rose-950/20 dark:backdrop-blur-xl border border-dashed border-rose-300/70 dark:border-rose-400/25 shadow-2xs transition-all duration-300 flex flex-col">
        <div className="relative h-32 w-full overflow-hidden bg-gradient-to-br from-[#4c0519] via-[#881337] to-[#3b0764] shrink-0 flex items-center justify-center">
          <Dna className="w-14 h-14 text-rose-200/35" aria-hidden="true" />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950/60 via-transparent to-transparent" />
          <div className="absolute top-3 left-3 right-3 flex items-center justify-between gap-2">
            <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-slate-950/60 border border-rose-300/40 backdrop-blur-md text-[10.5px] font-sans font-bold text-rose-100">
              ✦ {card.badge}
            </span>
            <span className="w-7 h-7 rounded-full bg-slate-950/50 border border-white/20 backdrop-blur-md flex items-center justify-center text-rose-200">
              <TrackIcon icon={card.icon} className="w-3.5 h-3.5" />
            </span>
          </div>
        </div>

        <div className="p-5 flex-1 flex flex-col justify-between gap-4">
          <div className="space-y-1.5">
            <div className="flex items-baseline justify-between gap-2">
              <h3 className="text-xl font-extrabold text-slate-900 dark:text-white tracking-tight">
                {card.subjectName}
              </h3>
              <span className={`text-[11px] font-sans font-semibold whitespace-nowrap ${s.brandText}`}>
                {card.brandLabel}
              </span>
            </div>
            <p className="text-[11.5px] font-sans font-semibold tabular-nums text-slate-500 dark:text-slate-400">
              {card.range}
            </p>
            <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
              {card.description}
            </p>
          </div>

          <div className="pt-1">
            <span className="w-full inline-flex items-center justify-center px-4 py-2.5 rounded-full bg-white/80 dark:bg-white/[0.06] border border-dashed border-rose-300/70 dark:border-rose-400/30 text-xs font-sans font-semibold text-rose-700 dark:text-rose-200 select-none">
              {card.primaryCta.label}
            </span>
          </div>
        </div>
      </article>
    );
  }

  return (
    <article
      className={`group rounded-[24px] overflow-hidden bg-white/92 dark:bg-[#0b1222]/78 dark:backdrop-blur-xl border border-slate-200/90 dark:border-white/[0.1] shadow-[0_6px_24px_-12px_rgba(15,23,42,0.12)] hover:-translate-y-0.5 transition-all duration-300 flex flex-col ${s.cardHover}`}
    >
      <div className={`relative h-32 w-full overflow-hidden shrink-0 ${s.headerBg}`}>
        {card.diagram ? (
          <div className="w-full h-full transition-transform duration-500 group-hover:scale-[1.04]">
            <PortalDiagram diagram={card.diagram} />
          </div>
        ) : null}
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/65 via-slate-950/15 to-transparent" />
        <div className="absolute top-3 left-3 right-3 flex items-center justify-between gap-2">
          <span
            className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-slate-950/60 border backdrop-blur-md text-[10.5px] font-sans font-bold ${s.badgeBorder} ${s.badgeText}`}
          >
            <span className={`w-1.5 h-1.5 rounded-full ${s.dot}`} aria-hidden="true" />
            {card.badge}
          </span>
          <span
            className={`w-7 h-7 rounded-full bg-slate-950/50 border border-white/20 backdrop-blur-md flex items-center justify-center ${s.iconText}`}
          >
            <TrackIcon icon={card.icon} className="w-3.5 h-3.5" />
          </span>
        </div>
      </div>

      <div className="p-5 flex-1 flex flex-col justify-between gap-4">
        <div className="space-y-1.5">
          <div className="flex items-baseline justify-between gap-2">
            <h3 className="text-xl font-extrabold text-slate-900 dark:text-white tracking-tight">
              {card.subjectName}
            </h3>
            <span className={`text-[11px] font-sans font-semibold whitespace-nowrap ${s.brandText}`}>
              {card.brandLabel}
            </span>
          </div>
          <p className="text-[11.5px] font-sans font-semibold tabular-nums text-slate-500 dark:text-slate-400">
            {card.range}
          </p>
          <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
            {card.description}
          </p>
          {card.extraJumps && card.extraJumps.length > 0 && (
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1 pt-0.5">
              {card.extraJumps.map((jump) => (
                <SmartActionLink
                  key={`${card.id}-${jump.href}-${jump.label}`}
                  kind={jump.kind}
                  href={jump.href}
                  className={`inline-flex items-center gap-1 text-[11.5px] font-sans font-semibold hover:underline ${s.jumpText}`}
                >
                  {jump.label} →
                </SmartActionLink>
              ))}
            </div>
          )}
        </div>

        <div className="space-y-2">
          <SmartActionLink
            id={`subject-portal-${card.id}`}
            kind={card.primaryCta.kind}
            href={card.primaryCta.href}
            className={`w-full inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-full text-xs font-sans font-bold shadow-xs transition-colors ${s.primaryBtn}`}
          >
            <span>{card.primaryCta.label}</span>
            {card.primaryCta.kind === 'link' && (
              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
            )}
          </SmartActionLink>
          {card.secondaryLinks.length > 0 && (
            <div className="grid grid-cols-2 gap-2">
              {card.secondaryLinks.map((sec) => (
                <SmartActionLink
                  key={`${card.id}-sec-${sec.label}`}
                  kind={sec.kind}
                  href={sec.href}
                  className={`inline-flex items-center justify-center px-2.5 py-1.5 rounded-xl bg-slate-100/90 dark:bg-white/[0.06] border border-slate-200/80 dark:border-white/[0.1] text-[11px] font-sans font-semibold text-slate-700 dark:text-slate-200 transition-colors whitespace-nowrap ${s.secondaryHover}`}
                >
                  {sec.label}
                </SmartActionLink>
              ))}
            </div>
          )}
        </div>
      </div>
    </article>
  );
}

function LabCard({ lab }: { lab: TrackLabCard }) {
  const s = PORTAL_ACCENT_STYLES[lab.accent];
  return (
    <SmartActionLink
      kind={lab.kind}
      href={lab.href}
      className={`group rounded-[22px] p-5 bg-white/92 dark:bg-[#0b1222]/78 dark:backdrop-blur-xl border border-slate-200/90 dark:border-white/[0.1] shadow-2xs hover:shadow-lg hover:-translate-y-0.5 transition-all flex flex-col justify-between gap-4 ${s.cardHover}`}
    >
      <div className="space-y-2.5">
        <div className="flex items-center justify-between gap-2">
          <span
            className={`inline-flex items-center px-2.5 py-0.5 rounded-full border text-[10.5px] font-sans font-bold ${s.labBadge}`}
          >
            {lab.subjectBadge}
          </span>
          <TrackIcon icon={lab.icon} className={`w-4 h-4 ${s.labCta}`} />
        </div>
        <h3
          className={`text-base font-extrabold text-slate-900 dark:text-white leading-snug transition-colors ${s.labTitleHover}`}
        >
          {lab.title}
        </h3>
        <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
          {lab.description}
        </p>
      </div>
      <span className={`inline-flex items-center gap-1 text-xs font-sans font-bold ${s.labCta}`}>
        <span>{lab.ctaLabel}</span>
        {lab.kind === 'link' && (
          <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" aria-hidden="true" />
        )}
      </span>
    </SmartActionLink>
  );
}

function PyqRowCard({
  card,
  onOpenPyqBank,
}: {
  card: TrackPyqCard;
  onOpenPyqBank: () => void;
}) {
  const s = PORTAL_ACCENT_STYLES[card.accent];
  const bgClass = card.isFeaturedGradient
    ? 'bg-gradient-to-r from-white/95 via-cyan-50/45 to-white/95 dark:from-[#0b1529]/85 dark:via-[#0d1f38]/80 dark:to-[#0b1222]/85'
    : 'bg-white/92 dark:bg-[#0b1222]/78';

  const body = (
    <>
      <div className="space-y-1.5 min-w-0 flex-1">
        <div className="flex flex-wrap items-center gap-2">
          <span
            className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full border font-sans text-[10.5px] font-bold uppercase tracking-[0.11em] ${s.pyqBadge}`}
          >
            {card.isFeaturedGradient && (
              <span className="w-1.5 h-1.5 rounded-full bg-current" aria-hidden="true" />
            )}
            <span>{card.badge}</span>
          </span>
          {card.statusBadge && (
            <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-emerald-50/95 dark:bg-emerald-500/15 border border-emerald-300/80 dark:border-emerald-400/35 font-sans text-[10.5px] font-bold uppercase tracking-[0.11em] text-emerald-800 dark:text-emerald-200 whitespace-nowrap">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-600 dark:bg-emerald-300" aria-hidden="true" />
              <span>{card.statusBadge}</span>
            </span>
          )}
          {card.meta && (
            <span className="font-sans text-[11.5px] font-semibold text-slate-600 dark:text-slate-300 tabular-nums">
              {card.meta}
            </span>
          )}
        </div>
        <h3
          className={`text-lg sm:text-xl font-extrabold tracking-tight text-slate-900 dark:text-white transition-colors ${s.pyqTitleHover}`}
        >
          {card.title}
        </h3>
        <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed max-w-2xl">
          {card.description}
        </p>
        {card.metaChips && card.metaChips.length > 0 && (
          <div className="flex flex-wrap items-center gap-2 pt-0.5">
            {card.metaChips.map((chip) => (
              <span
                key={chip}
                className="inline-flex items-center px-2.5 py-0.5 rounded-full bg-slate-100/90 dark:bg-white/[0.06] border border-slate-200/90 dark:border-white/[0.12] font-sans text-[11px] font-semibold text-slate-700 dark:text-slate-200 tabular-nums"
              >
                {chip}
              </span>
            ))}
          </div>
        )}
      </div>
    </>
  );

  // Cards with secondary CTA render as container with two distinct links
  if (card.secondaryCta) {
    return (
      <div
        className={`group w-full rounded-2xl px-5 sm:px-6 py-5 border backdrop-blur-xl shadow-2xs hover:-translate-y-0.5 transition-all text-left flex flex-col sm:flex-row sm:items-center justify-between gap-4 ${bgClass} ${s.pyqCardBorder}`}
      >
        <SmartActionLink
          kind={card.ctaKind}
          href={card.ctaHref}
          className="space-y-1.5 min-w-0 flex-1 focus:outline-none focus-visible:ring-2 rounded-xl"
        >
          {body}
        </SmartActionLink>
        <div className="flex flex-wrap items-center gap-2 shrink-0 self-start sm:self-center">
          <SmartActionLink
            kind={card.secondaryCta.kind}
            href={card.secondaryCta.href}
            className={`inline-flex items-center justify-center px-3.5 py-2 rounded-full border text-xs font-sans font-semibold whitespace-nowrap transition-colors tabular-nums ${s.pyqSecondaryBtn}`}
          >
            {card.secondaryCta.label}
          </SmartActionLink>
          <SmartActionLink
            kind={card.ctaKind}
            href={card.ctaHref}
            className={`inline-flex items-center justify-center gap-1.5 px-4 sm:px-5 py-2.5 rounded-full text-xs sm:text-[13px] font-sans font-semibold shadow-xs transition-colors whitespace-nowrap ${s.pyqCta}`}
          >
            <span>{card.ctaLabel}</span>
            {card.ctaKind === 'link' && (
              <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" aria-hidden="true" />
            )}
          </SmartActionLink>
        </div>
      </div>
    );
  }

  if (card.onClickAction === 'open-physics-pyq') {
    return (
      <button
        type="button"
        onClick={onOpenPyqBank}
        className={`group w-full rounded-2xl px-5 sm:px-6 py-5 border backdrop-blur-xl shadow-2xs hover:-translate-y-0.5 transition-all text-left flex flex-col sm:flex-row sm:items-center justify-between gap-4 cursor-pointer focus:outline-none focus-visible:ring-2 ${bgClass} ${s.pyqCardBorder}`}
      >
        {body}
        <span
          className={`inline-flex items-center justify-center gap-1.5 px-4 sm:px-5 py-2.5 rounded-full text-xs sm:text-[13px] font-sans font-semibold shadow-xs transition-colors whitespace-nowrap shrink-0 self-start sm:self-center ${s.pyqCta}`}
        >
          <span>{card.ctaLabel}</span>
          <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" aria-hidden="true" />
        </span>
      </button>
    );
  }

  return (
    <SmartActionLink
      kind={card.ctaKind}
      href={card.ctaHref}
      className={`group w-full rounded-2xl px-5 sm:px-6 py-5 border backdrop-blur-xl shadow-2xs hover:-translate-y-0.5 transition-all text-left flex flex-col sm:flex-row sm:items-center justify-between gap-4 focus:outline-none focus-visible:ring-2 ${bgClass} ${s.pyqCardBorder}`}
    >
      {body}
      <span
        className={`inline-flex items-center justify-center gap-1.5 px-4 sm:px-5 py-2.5 rounded-full text-xs sm:text-[13px] font-sans font-semibold shadow-xs transition-colors whitespace-nowrap shrink-0 self-start sm:self-center ${s.pyqCta}`}
      >
        <span>{card.ctaLabel}</span>
        {card.ctaKind === 'link' && (
          <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" aria-hidden="true" />
        )}
      </span>
    </SmartActionLink>
  );
}

function getFeaturedGradientClass(accent: TrackAccent): string {
  switch (accent) {
    case 'teal':
      return 'bg-gradient-to-br from-white/95 via-teal-50/55 to-white/95 dark:from-[#0b1529]/85 dark:via-[#082226]/80 dark:to-[#0b1222]/85';
    case 'violet':
      return 'bg-gradient-to-br from-white/95 via-violet-50/55 to-white/95 dark:from-[#0b1529]/85 dark:via-[#191433]/80 dark:to-[#0b1222]/85';
    case 'emerald':
      return 'bg-gradient-to-br from-white/95 via-emerald-50/55 to-white/95 dark:from-[#0b1529]/85 dark:via-[#0a231b]/80 dark:to-[#0b1222]/85';
    default:
      return 'bg-gradient-to-br from-white/95 via-cyan-50/55 to-white/95 dark:from-[#0b1529]/85 dark:via-[#0d1f38]/80 dark:to-[#0b1222]/85';
  }
}

function JeeFeaturedCard({ card }: { card: TrackPyqCard }) {
  const s = PORTAL_ACCENT_STYLES[card.accent];
  const bgClass = getFeaturedGradientClass(card.accent);

  return (
    <SmartActionLink
      kind={card.ctaKind}
      href={card.ctaHref}
      className={`group h-full w-full rounded-2xl p-5 sm:p-6 border backdrop-blur-xl shadow-2xs hover:-translate-y-0.5 transition-all text-left flex flex-col justify-between gap-5 focus:outline-none focus-visible:ring-2 ${bgClass} ${s.pyqCardBorder}`}
    >
      <div className="space-y-2 min-w-0">
        <div className="flex flex-wrap items-center gap-2">
          <span
            className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full border font-sans text-[10.5px] font-bold uppercase tracking-[0.11em] ${s.pyqBadge}`}
          >
            <span className="w-1.5 h-1.5 rounded-full bg-current" aria-hidden="true" />
            <span>{card.badge}</span>
          </span>
        </div>
        <h3
          className={`text-lg font-extrabold tracking-tight text-slate-900 dark:text-white leading-snug transition-colors ${s.pyqTitleHover}`}
        >
          {card.title}
        </h3>
        {card.meta && (
          <p className="font-sans text-[11.5px] font-semibold text-slate-600 dark:text-slate-300 tabular-nums">
            {card.meta}
          </p>
        )}
        <p className="text-xs sm:text-[13px] text-slate-600 dark:text-slate-300 leading-relaxed">
          {card.description}
        </p>
      </div>

      <span
        className={`w-full inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-full text-xs sm:text-[13px] font-sans font-semibold shadow-xs transition-colors whitespace-nowrap ${s.pyqCta}`}
      >
        <span>{card.ctaLabel}</span>
        {card.ctaKind === 'link' && (
          <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" aria-hidden="true" />
        )}
      </span>
    </SmartActionLink>
  );
}

function ComingSoonPyqCard({ card }: { card: TrackPyqCard }) {
  const s = PORTAL_ACCENT_STYLES[card.accent];
  return (
    <div
      className={`rounded-2xl px-5 sm:px-6 py-5 border border-dashed backdrop-blur-xl transition-all flex flex-col justify-between gap-4 ${s.soonCard}`}
    >
      <div className="space-y-2">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span
            className={`inline-flex items-center px-2.5 py-0.5 rounded-full border font-sans text-[10.5px] font-bold uppercase tracking-[0.11em] ${s.soonBadge}`}
          >
            {card.badge}
          </span>
          <span
            className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-white/80 dark:bg-white/5 border text-[10.5px] font-sans font-semibold whitespace-nowrap select-none ${s.soonPill}`}
          >
            ✦ Coming Soon
          </span>
        </div>
        <h3 className="text-base sm:text-lg font-extrabold tracking-tight text-slate-900 dark:text-slate-100">
          {card.title}
        </h3>
        <p className="text-xs sm:text-[13px] text-slate-600 dark:text-slate-300/90 leading-relaxed">
          {card.description}
        </p>
      </div>
      <div className={`pt-3 border-t flex flex-wrap items-center justify-between gap-2 ${s.soonBorderTop}`}>
        <span className="inline-flex items-center px-2.5 py-1 rounded-full bg-white/70 dark:bg-white/5 border border-slate-200/70 dark:border-white/10 text-[11px] font-sans font-medium tabular-nums text-slate-600 dark:text-slate-400 select-none">
          {card.comingSoonFooterNote ?? 'In Production · 2026–27'}
        </span>
        {card.ctaHref && card.ctaLabel && (
          <SmartActionLink
            kind={card.ctaKind}
            href={card.ctaHref}
            className={`inline-flex items-center gap-1 text-xs font-sans font-semibold transition-colors whitespace-nowrap ${s.soonLink}`}
          >
            {card.ctaLabel}
          </SmartActionLink>
        )}
      </div>
    </div>
  );
}

export const HomePage: React.FC<HomePageProps> = ({
  onOpenSearch,
  onOpenPyqBank,
}) => {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '');
  const { track, setTrack, resetTrack } = useStudentTrack();
  const [isUpdatesOpen, setIsUpdatesOpen] = useState(false);

  const config = STUDENT_TRACK_CATALOG[track];
  const activePrimaryTab = getActivePrimaryTab(track);
  const isClass12Active = activePrimaryTab === 'class12';
  const isFiltered = track !== 'all';

  const handlePrimaryTabClick = (tab: PrimaryTabId) => {
    if (tab === 'class12') {
      if (!isClass12Active) {
        setTrack('class12-science');
      }
      return;
    }
    setTrack(tab);
  };

  const handlePrimaryTabKeyDown = (
    e: React.KeyboardEvent<HTMLDivElement>,
  ) => {
    if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
    e.preventDefault();
    const currentIndex = PRIMARY_TABS.findIndex((t) => t.id === activePrimaryTab);
    const delta = e.key === 'ArrowRight' ? 1 : -1;
    const nextIndex = (currentIndex + delta + PRIMARY_TABS.length) % PRIMARY_TABS.length;
    handlePrimaryTabClick(PRIMARY_TABS[nextIndex].id);
  };

  const subjectsGridClass = getGridColumnsClass(config.subjects.length);
  const labsGridClass = getGridColumnsClass(config.labs.length);
  const featuredJeeCards = config.pyqCards.filter(
    (card) => card.isFeaturedGradient && card.id.includes('jee'),
  );
  const useJeeThreeColGrid = featuredJeeCards.length === 3;
  const remainingPyqCards = useJeeThreeColGrid
    ? config.pyqCards.filter((card) => !featuredJeeCards.includes(card))
    : config.pyqCards;
  const comingSoonCount = config.pyqComingSoonCards?.length ?? 0;

  return (
    <div className="relative min-h-screen w-full bg-transparent text-slate-900 dark:text-slate-100 transition-colors duration-200 pb-16">
      <div className="relative z-10">
        {/* Auto-expiring New Year 2027 greeting strip (Home / only, expires Jan 7 2027) */}
        <NewYear2027Banner />

        {/* ==================== SECTION A: TRACK-AWARE HERO & SEARCH ==================== */}
        <section
          aria-label="FluxLab Multi-Subject Learning Hub Hero"
          className="relative overflow-hidden bg-gradient-to-br from-[#0f172a] via-[#172540] to-[#0f2936] dark:from-[#060b18]/44 dark:via-[#0a1224]/38 dark:to-[#060e1f]/44 dark:backdrop-blur-md dark:border-b dark:border-white/[0.08] text-white rounded-b-[28px] sm:rounded-b-[36px] shadow-[0_18px_48px_-24px_rgba(15,23,42,0.72)] pt-7 pb-8 md:pt-9 md:pb-10"
        >
          <HeroAtmospherePattern />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 left-1/5 w-80 h-80 rounded-full bg-cyan-400/10 blur-3xl"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-24 right-1/5 w-80 h-80 rounded-full bg-violet-400/10 blur-3xl"
          />

          <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col items-center text-center">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/10 border border-white/18 backdrop-blur-md text-[11px] font-sans font-semibold tracking-wide text-slate-100 mb-3.5">
              <FluxLabLogo size={18} showWordmark={false} />
              <span>{config.heroBadge}</span>
            </div>

            <h1
              className="text-3xl sm:text-4xl md:text-[2.85rem] font-bold tracking-tight text-white max-w-3xl leading-[1.12]"
              style={{ fontFamily: "'Source Serif 4', Georgia, serif" }}
            >
              {config.headline}
            </h1>

            <p className="mt-2.5 text-sm sm:text-[15.5px] text-slate-200/90 max-w-2xl leading-relaxed">
              {config.subheadline}
            </p>

            {/* Primary Student Track Selector (Zero-Login Personalisation) */}
            <div className="mt-5 w-full flex flex-col items-center gap-2.5">
              <div
                role="tablist"
                aria-label="Personalise workspace by student class"
                onKeyDown={handlePrimaryTabKeyDown}
                className="inline-flex flex-wrap items-center justify-center gap-0.5 sm:gap-1 p-1 rounded-full bg-white/10 border border-white/20 backdrop-blur-xl shadow-md shadow-slate-950/20 max-w-full"
              >
                {PRIMARY_TABS.map((tab) => {
                  const selected = activePrimaryTab === tab.id;
                  return (
                    <button
                      key={tab.id}
                      id={`hero-track-tab-${tab.id}`}
                      type="button"
                      role="tab"
                      aria-selected={selected}
                      onClick={() => handlePrimaryTabClick(tab.id)}
                      className={`px-2.5 sm:px-4 py-1.5 rounded-full text-[11.5px] sm:text-[13px] font-sans font-bold whitespace-nowrap transition-all cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300 ${
                        selected
                          ? 'bg-white text-slate-950 shadow-sm'
                          : 'text-slate-100/90 hover:bg-white/14 hover:text-white'
                      }`}
                    >
                      {tab.label}
                    </button>
                  );
                })}
              </div>

              {/* Conditional Inline Class 12 Stream Pills */}
              {isClass12Active && (
                <div
                  role="tablist"
                  aria-label="Choose Class 12 stream"
                  className="inline-flex flex-wrap items-center justify-center gap-1.5 p-1 rounded-full bg-slate-950/45 border border-white/18 backdrop-blur-md transition-all"
                >
                  <button
                    id="hero-stream-science"
                    type="button"
                    role="tab"
                    aria-selected={track === 'class12-science'}
                    onClick={() => setTrack('class12-science')}
                    className={`inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full text-xs font-sans font-bold whitespace-nowrap transition-all cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300 ${
                      track === 'class12-science'
                        ? 'bg-cyan-400 text-slate-950 shadow-xs'
                        : 'text-cyan-100 hover:bg-white/12'
                    }`}
                  >
                    <Atom className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                    <span>Science (PCMB)</span>
                  </button>
                  <button
                    id="hero-stream-economics"
                    type="button"
                    role="tab"
                    aria-selected={track === 'class12-economics'}
                    onClick={() => setTrack('class12-economics')}
                    className={`inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full text-xs font-sans font-bold whitespace-nowrap transition-all cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-300 ${
                      track === 'class12-economics'
                        ? 'bg-amber-400 text-slate-950 shadow-xs'
                        : 'text-amber-100 hover:bg-white/12'
                    }`}
                  >
                    <LineChart className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                    <span>Social Science (Economics)</span>
                  </button>
                </div>
              )}

              {/* Subtle Reset Line When Filtered */}
              {isFiltered && (
                <p
                  id="hero-track-reset-banner"
                  className="text-xs font-sans text-slate-200/90 flex flex-wrap items-center justify-center gap-1.5"
                >
                  <span>Showing {config.label} view</span>
                  <span aria-hidden="true" className="opacity-55">•</span>
                  <button
                    type="button"
                    onClick={resetTrack}
                    className="font-semibold text-cyan-200 hover:text-white underline underline-offset-2 cursor-pointer transition-colors"
                  >
                    Show all subjects
                  </button>
                </p>
              )}
            </div>

            {/* Cross-Subject Search Bar */}
            <div className="w-full max-w-2xl mt-5">
              <button
                type="button"
                id="hero-global-search-pill"
                onClick={onOpenSearch}
                aria-label="Search chapters, labs, formulas, or PYQs across all subjects (Ctrl+K)"
                className="group w-full flex items-center justify-between gap-3 rounded-full bg-white/14 hover:bg-white/20 focus-visible:bg-white/22 border border-white/25 hover:border-white/40 backdrop-blur-xl px-5 py-3 text-left shadow-lg shadow-slate-950/25 transition-all cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300"
              >
                <span className="flex items-center gap-3 min-w-0">
                  <Search className="w-4 h-4 text-slate-200 shrink-0 group-hover:scale-105 transition-transform" aria-hidden="true" />
                  <span className="text-sm text-white/92 truncate">
                    Search chapters, labs, formulas, or PYQs across all 4 subjects...
                  </span>
                </span>
                <kbd className="hidden sm:inline-flex items-center px-2.5 py-0.5 rounded-full bg-white/15 border border-white/20 text-[11px] font-sans font-semibold tabular-nums text-slate-100 shrink-0">
                  Ctrl+K
                </kbd>
              </button>
            </div>

            {/* Interactive Release & Updates Bar */}
            <HeroUpdatesBar
              onOpenModal={() => setIsUpdatesOpen(true)}
              isModalOpen={isUpdatesOpen}
            />
          </div>
        </section>

        {/* ==================== MAIN TRACK-SCOPED SECTIONS ==================== */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12 sm:space-y-14 mt-8 md:mt-10">
          {/* ==================== SECTION B: SUBJECT PORTAL CARDS ==================== */}
          <section aria-labelledby={`${uid}-subjects-heading`}>
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 mb-5">
              <div>
                <p className="text-[11px] font-sans font-bold uppercase tracking-[0.16em] text-slate-500 dark:text-slate-400">
                  {config.subjectsEyebrow}
                </p>
                <h2
                  id={`${uid}-subjects-heading`}
                  className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 dark:text-white leading-tight mt-0.5"
                  style={{ fontFamily: "'Source Serif 4', Georgia, serif" }}
                >
                  {config.subjectsHeading}
                </h2>
              </div>

              {isFiltered && (
                <button
                  type="button"
                  onClick={resetTrack}
                  className="self-start sm:self-auto text-xs font-sans font-semibold text-slate-600 dark:text-slate-300 hover:text-cyan-700 dark:hover:text-cyan-300 transition-colors cursor-pointer whitespace-nowrap"
                >
                  Show all subjects →
                </button>
              )}
            </div>

            <div className={`grid ${subjectsGridClass} gap-4`}>
              {config.subjects.map((card) => (
                <SubjectPortalCard key={card.id} card={card} />
              ))}
            </div>

            {/* Quiet Coming-Soon Teaser Strip (All Tracks View — zero regression) */}
            {config.showBiologyStrip && (
              <div className="mt-3.5 rounded-xl px-4 py-2.5 border border-dashed border-rose-300/60 dark:border-rose-400/25 bg-rose-50/55 dark:bg-rose-950/20 backdrop-blur-md flex flex-wrap items-center justify-between gap-2">
                <p className="text-xs sm:text-[13px] text-slate-700 dark:text-slate-200 leading-snug">
                  <strong className="font-bold text-slate-900 dark:text-white">
                    Biology (CBSE Class XII · Code 044)
                  </strong>{' '}
                  <span className="text-slate-500 dark:text-slate-400">
                    — NCERT Diagrams, Genetics &amp; Board PYQ Archive
                  </span>
                </p>
                <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-white/85 dark:bg-white/5 border border-rose-300/60 dark:border-rose-300/25 text-[10.5px] font-sans font-semibold text-rose-700 dark:text-rose-200 whitespace-nowrap select-none">
                  ✦ Coming Soon
                </span>
              </div>
            )}
          </section>

          {/* ==================== SECTION C: FEATURED INTERACTIVE LABS ==================== */}
          {config.labs.length > 0 && (
            <section aria-labelledby={`${uid}-labs-heading`}>
              <div className="mb-5">
                <p className="text-[11px] font-sans font-bold uppercase tracking-[0.16em] text-slate-500 dark:text-slate-400">
                  {config.labsEyebrow}
                </p>
                <h2
                  id={`${uid}-labs-heading`}
                  className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 dark:text-white leading-tight mt-0.5"
                  style={{ fontFamily: "'Source Serif 4', Georgia, serif" }}
                >
                  {config.labsHeading}
                </h2>
              </div>

              <div className={`grid ${labsGridClass} gap-4`}>
                {config.labs.map((lab) => (
                  <LabCard key={lab.id} lab={lab} />
                ))}
              </div>
            </section>
          )}

          {/* ==================== SECTION D: PYQ BANK & QUIZ HUB (Hidden if empty) ==================== */}
          {config.pyqCards.length > 0 && (
            <section aria-labelledby={`${uid}-pyq-hub-heading`}>
              <div className="mb-5">
                <p className="text-[11px] font-sans font-bold uppercase tracking-[0.16em] text-slate-500 dark:text-slate-400">
                  {config.pyqEyebrow ?? 'CBSE Board Archives'}
                </p>
                <h2
                  id={`${uid}-pyq-hub-heading`}
                  className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 dark:text-white leading-tight mt-0.5"
                  style={{ fontFamily: "'Source Serif 4', Georgia, serif" }}
                >
                  {config.pyqHeading ?? 'PYQ Bank & Quiz Hub'}
                </h2>
              </div>

              <div className="space-y-3.5">
                {useJeeThreeColGrid && (
                  <>
                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-3.5">
                      {featuredJeeCards.map((card) => (
                        <JeeFeaturedCard key={card.id} card={card} />
                      ))}
                    </div>

                    {/* Prominent NTA JEE Main CBT Mock Test Engine Launcher */}
                    <Link
                      to="/jee-test"
                      className="group w-full rounded-[22px] p-5 sm:p-6 bg-gradient-to-r from-[#0f172a] via-[#1e3a8a] to-[#0f766e] hover:from-[#0c1426] hover:via-[#1d4ed8] hover:to-[#0d9488] border border-blue-400/35 text-white shadow-[0_14px_36px_-18px_rgba(29,78,216,0.55)] hover:-translate-y-0.5 transition-all flex flex-col lg:flex-row lg:items-center justify-between gap-4 focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
                    >
                      <div className="space-y-1.5 max-w-3xl">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-white/15 border border-white/25 text-[10.5px] font-sans font-bold uppercase tracking-wider text-amber-200">
                            <MonitorCheck className="w-3.5 h-3.5" aria-hidden="true" />
                            NEW · Authentic NTA Interface
                          </span>
                          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full bg-white/10 border border-white/15 text-[10.5px] font-sans font-semibold tabular-nums text-blue-100">
                            +4 / −1 • 5-State Palette • On-Screen Keypad
                          </span>
                        </div>
                        <h3 className="text-lg sm:text-xl font-extrabold tracking-tight text-white leading-snug">
                          NTA JEE Main CBT Mock Test (Full PCM 75 Qs • Subject-Wise 25 Qs • Topic-Wise)
                        </h3>
                        <p className="text-xs sm:text-sm text-blue-100/95 leading-relaxed">
                          Take timed JEE Main Paper 1 mocks powered by all 5,576 live Physics, Chemistry &amp; Mathematics PYQs — complete with countdown timer, scorecard breakdown, and stacked KaTeX solutions.
                        </p>
                      </div>
                      <span className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full bg-white text-[#0f172a] group-hover:bg-amber-300 text-xs sm:text-sm font-extrabold shadow-sm transition-colors whitespace-nowrap shrink-0 self-start lg:self-center">
                        <span>Launch CBT Mock Test</span>
                        <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" aria-hidden="true" />
                      </span>
                    </Link>
                  </>
                )}
                {remainingPyqCards.map((card) => (
                  <PyqRowCard
                    key={card.id}
                    card={card}
                    onOpenPyqBank={onOpenPyqBank}
                  />
                ))}
              </div>

              {config.pyqComingSoonCards && config.pyqComingSoonCards.length > 0 && (
                <div
                  className={`grid grid-cols-1 ${comingSoonCount > 1 ? 'md:grid-cols-2' : ''} gap-3.5 mt-3.5`}
                >
                  {config.pyqComingSoonCards.map((card) => (
                    <ComingSoonPyqCard key={card.id} card={card} />
                  ))}
                </div>
              )}
            </section>
          )}

          {/* ==================== FOUNDER & OWNER ATTRIBUTION CARD ==================== */}
          <section
            aria-label="Founder and Owner Attribution"
            className="mt-14 rounded-2xl border px-5 py-5 sm:px-7 sm:py-6 flex flex-col sm:flex-row items-start sm:items-center gap-4 sm:gap-6"
            style={{
              backgroundColor: 'var(--study-surface)',
              borderColor: 'var(--study-border)',
            }}
          >
            {/* Minimalist Monogram Emblem (AM) */}
            <div
              aria-hidden="true"
              className="relative w-14 h-14 sm:w-16 sm:h-16 rounded-2xl border shrink-0 flex items-center justify-center select-none"
              style={{
                background:
                  'linear-gradient(135deg, color-mix(in srgb, #c89436 14%, var(--study-panel)), color-mix(in srgb, var(--study-accent) 14%, var(--study-panel)))',
                borderColor:
                  'color-mix(in srgb, #c89436 42%, var(--study-accent) 32%)',
              }}
            >
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-[4px] rounded-[11px] border"
                style={{
                  borderColor:
                    'color-mix(in srgb, var(--study-accent) 24%, #c89436 22%)',
                }}
              />
              <span
                className="relative font-serif text-xl sm:text-[22px] font-bold tracking-[0.06em] leading-none"
                style={{ color: 'var(--study-ink)' }}
              >
                AM
              </span>
            </div>

            {/* Founder Identity, Credential & Mission */}
            <div className="min-w-0 flex-1 space-y-1">
              <p
                className="text-[10.5px] font-sans font-bold uppercase tracking-[0.16em]"
                style={{ color: 'var(--study-accent)' }}
              >
                Founder &amp; Owner
              </p>
              <h2
                className="font-serif text-2xl sm:text-[25px] font-bold tracking-tight leading-tight"
                style={{
                  color: 'var(--study-ink)',
                  fontFamily: "'Source Serif 4', 'Crimson Pro', Georgia, serif",
                }}
              >
                Abhishek Meena
              </h2>
              <p
                className="text-xs sm:text-[13.5px] font-sans font-medium leading-snug"
                style={{ color: 'var(--study-ink)' }}
              >
                B.Tech in Aerospace Engineering, IIT Mumbai
              </p>
              <p
                className="text-xs sm:text-[13px] font-sans leading-relaxed pt-0.5"
                style={{ color: 'var(--study-ink-muted)' }}
              >
                Creating free, high-rigour NCERT study notes, interactive labs, and verified CBSE &amp; JEE Main PYQ archives for Classes IX–XII.
              </p>
            </div>
          </section>

          {/* ==================== SECTION E: NEUTRAL MULTI-SUBJECT FOOTER ==================== */}
          <footer className="mt-8 pt-8 border-t border-slate-200/90 dark:border-white/10 space-y-6">
            <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
              <div className="space-y-2">
                <FluxLabLogo size={28} showWordmark={true} />
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  FluxLab Learning Hub — Equal-peer CBSE Classes IX–XII portals across Physics, Chemistry, Mathematics &amp; Economics.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-xs font-sans font-semibold">
                <Link to="/physics" className="text-slate-600 dark:text-slate-300 hover:text-cyan-700 dark:hover:text-cyan-300 transition-colors">
                  Physics
                </Link>
                <a href="/chemistry/" className="text-slate-600 dark:text-slate-300 hover:text-teal-700 dark:hover:text-teal-300 transition-colors">
                  Chemistry
                </a>
                <a href="/mathematics/" className="text-slate-600 dark:text-slate-300 hover:text-violet-700 dark:hover:text-violet-300 transition-colors">
                  Mathematics
                </a>
                <a href="/economics/" className="text-slate-600 dark:text-slate-300 hover:text-amber-700 dark:hover:text-amber-300 transition-colors">
                  Economics
                </a>
                <span className="hidden sm:inline text-slate-300 dark:text-slate-700">|</span>
                <Link to="/pyq-bank" className="text-slate-600 dark:text-slate-300 hover:text-cyan-700 dark:hover:text-cyan-300 transition-colors">
                  Physics PYQs
                </Link>
                <Link to="/pyq-bank/class-10-science" className="text-slate-600 dark:text-slate-300 hover:text-emerald-700 dark:hover:text-emerald-300 transition-colors">
                  Science X PYQs
                </Link>
                <Link to="/pyq-bank/class-10-science-diagrams" className="text-emerald-700 dark:text-emerald-300 hover:text-emerald-800 dark:hover:text-emerald-200 transition-colors">
                  Diagram PYQs + Quiz
                </Link>
                <a href="/chemistry/pyq-bank" className="text-slate-600 dark:text-slate-300 hover:text-teal-700 dark:hover:text-teal-300 transition-colors">
                  Chemistry PYQs ↗
                </a>
                <a href="/mathematics/pyq-bank" className="text-slate-600 dark:text-slate-300 hover:text-violet-700 dark:hover:text-violet-300 transition-colors">
                  Math X PYQs ↗
                </a>
                <a href="/economics/pyq-bank" className="text-slate-600 dark:text-slate-300 hover:text-amber-700 dark:hover:text-amber-300 transition-colors">
                  Economics PYQs ↗
                </a>
                <span className="inline-flex items-center px-2.5 py-1 rounded-full text-[11px] font-sans font-semibold tabular-nums bg-white/90 dark:bg-slate-950/65 border border-slate-200 dark:border-white/10 text-slate-600 dark:text-slate-300">
                  NCERT Rationalised 2026–27
                </span>
              </div>
            </div>

            <div
              className="pt-5 border-t flex items-center justify-center lg:justify-start text-[11.5px] font-sans leading-relaxed text-center lg:text-left"
              style={{
                borderColor: 'var(--study-border)',
                color: 'var(--study-ink-muted)',
              }}
            >
              <p className="lg:whitespace-nowrap">
                &copy; 2027 FluxLab · Owned &amp; Founded by Abhishek Meena (B.Tech in Aerospace Engineering, IIT Mumbai)
              </p>
            </div>
          </footer>
        </div>
      </div>

      <UpdatesRoadmapModal
        isOpen={isUpdatesOpen}
        onClose={() => setIsUpdatesOpen(false)}
      />
    </div>
  );
};
