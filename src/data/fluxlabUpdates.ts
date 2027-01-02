export interface FluxLabLiveUpdate {
  id: string;
  /** ISO date string in 'YYYY-MM-DD' format */
  date: string;
  title: string;
  summary: string;
  /** Optional concise inline metadata chip shown beside the headline in the hero ticker */
  metaTag?: string;
  href: string;
  external?: boolean;
  tag: 'NEW' | 'LIVE';
  badgeLabel?: string;
  primaryCtaLabel?: string;
  secondaryCta?: {
    label: string;
    href: string;
    download?: string;
  };
}

export interface FluxLabComingSoonItem {
  id: string;
  title: string;
  summary: string;
  status: 'In Progress' | 'Planned';
  subject: string;
}

export const LIVE_UPDATES: FluxLabLiveUpdate[] = [
  {
    id: 'class-12-cs-083-pyq-studio',
    date: '2027-01-02',
    title: 'Class XII Computer Science (Code 083) — 2026–27 Interactive PYQ Studio',
    summary:
      '8 chapters, 231 verified PYQs (2022–2027), live editable Pyodide Python 3 execution with virtual files, live sql.js SQL labs, Spot-the-Error diffs & interactive Network Case Studies.',
    metaTag: '8 Ch • 231 PYQs • Live Python & SQL',
    href: '/pyq-bank/class-12-computer-science',
    tag: 'NEW',
    badgeLabel: 'NEW • CLASS XII CS (083)',
  },
  {
    id: 'jee-main-cbt-mock-engine',
    date: '2026-12-31',
    title: 'NTA JEE Main CBT Mock Engine — Full PCM, Subject & Topic Tests',
    summary:
      'Authentic NTA Paper 1 simulator with 75-Q Full PCM mocks (180m), 25-Q Subject mocks (60m), Topic quizzes, 5-state palette, numeric keypad, live timer, scorecard & worked solutions.',
    metaTag: 'Full PCM • 75 Qs • 180m',
    href: '/jee-test',
    tag: 'NEW',
    badgeLabel: 'NEW • NTA CBT ENGINE',
    primaryCtaLabel: 'Start Mock Test',
  },
  {
    id: 'class-10-science-diagram-pyq-bank',
    date: '2026-12-31',
    title: 'Class X Science Diagram-Based PYQ Bank PDF & Interactive Quiz Mode',
    summary:
      '236 verified diagram-based CBSE PYQs (2022–2027) across Biology, Physics & Chemistry with 251 cropped diagrams, free 104-page watermarked PDF download, and 68 interactive diagram MCQs with instant solutions.',
    metaTag: '104-Page PDF • 68 Quiz Qs',
    href: '/pyq-bank/class-10-science-diagrams',
    tag: 'NEW',
    badgeLabel: 'NEW • CLASS X SCIENCE',
    primaryCtaLabel: 'Open Quiz & PDF',
    secondaryCta: {
      label: 'Download Free PDF (3.7 MB)',
      href: '/downloads/FluxLab_Class10_Science_Diagram_Based_PYQs.pdf',
      download: 'FluxLab_Class10_Science_Diagram_Based_PYQs.pdf',
    },
  },
  {
    id: 'class-12-accountancy-055-pyq',
    date: '2026-12-31',
    title: 'Class XII Accountancy (Code 055) — 2026–27 PYQ Bank',
    summary:
      '11 chapters, 1,600 PYQs, 4,196 marks, 371 pages & 790 interactive quiz Qs (760 MCQ + 30 A–R) in EconAtelier.',
    metaTag: '11 Ch • 790 Quiz Qs',
    href: '/economics/pyq-bank/class-12-accountancy',
    external: true,
    tag: 'LIVE',
  },
  {
    id: 'class-12-maths-041-pyq',
    date: '2026-12-31',
    title: 'Class XII Mathematics (Code 041) PYQ Bank & 713 Quizzes',
    summary: '13 chapters, 1,591 PYQs, 202 read-only pages & 713 worked-solution quizzes in MathAtelier.',
    metaTag: '13 Ch • 713 Quiz Qs',
    href: '/mathematics/pyq-bank/class-12-math',
    external: true,
    tag: 'LIVE',
  },
  {
    id: 'jee-main-pyq-trilogy-2026',
    date: '2026-12-30',
    title: 'JEE Main 2017–2026 PYQ Trilogy (5,576 PYQs)',
    summary:
      'Physics (2,126), Chemistry (1,686), & Mathematics (1,764) with syllabus filters & solutions.',
    metaTag: '5,576 PYQs',
    href: '/jee-physics',
    tag: 'NEW',
  },
  {
    id: 'jee-main-math-pyq-2026',
    date: '2026-12-29',
    title: 'JEE Main Mathematics PYQ Bank (1,764 PYQs)',
    summary: '14 chapters, 64 shifts.',
    metaTag: '14 Ch • 64 Shifts',
    href: '/mathematics/jee-mathematics',
    external: true,
    tag: 'NEW',
  },
  {
    id: 'jee-main-chem-pyq-2026',
    date: '2026-12-28',
    title: 'JEE Main Chemistry PYQ Bank (1,686 PYQs · 237 Diagrams)',
    summary: '21 chapters, 64 shifts.',
    metaTag: '21 Ch • 237 Diagrams',
    href: '/chemistry/jee-chemistry',
    external: true,
    tag: 'NEW',
  },
  {
    id: 'class-10-maths-pyq-banks',
    date: '2026-12-24',
    title: 'Class X Maths Standard & Basic PYQ Banks',
    summary: 'Live in MathAtelier.',
    metaTag: 'Std (041) & Basic (241)',
    href: '/mathematics/pyq-bank',
    external: true,
    tag: 'LIVE',
  },
];

export const COMING_SOON: FluxLabComingSoonItem[] = [
  {
    id: 'bioatelier-class-12-biology-044',
    title: 'BioAtelier — Class XII Biology (044)',
    summary: 'Dedicated Biology portal & PYQ Bank.',
    status: 'Planned',
    subject: 'Biology',
  },
];

const MS_PER_DAY = 86_400_000;
const SHORT_MONTHS = [
  'Jan',
  'Feb',
  'Mar',
  'Apr',
  'May',
  'Jun',
  'Jul',
  'Aug',
  'Sep',
  'Oct',
  'Nov',
  'Dec',
];

function toLocalMidnight(isoDate: string): Date | null {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(isoDate.trim());
  if (match) {
    const year = Number(match[1]);
    const month = Number(match[2]) - 1;
    const day = Number(match[3]);
    const local = new Date(year, month, day);
    if (
      local.getFullYear() === year &&
      local.getMonth() === month &&
      local.getDate() === day
    ) {
      return local;
    }
    return null;
  }

  const parsed = new Date(isoDate);
  if (Number.isNaN(parsed.getTime())) return null;
  return new Date(parsed.getFullYear(), parsed.getMonth(), parsed.getDate());
}

/**
 * Pure helper checking whether an ISO date ('YYYY-MM-DD') falls within the
 * rolling last `days` days relative to today's local date.
 */
export function isWithinLastDays(isoDate: string, days = 10): boolean {
  const target = toLocalMidnight(isoDate);
  if (!target) return false;
  const now = new Date();
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const diffDays = (today.getTime() - target.getTime()) / MS_PER_DAY;
  // Allow -1 day tolerance so releases published in UTC+ timezones remain visible globally on release day.
  return diffDays >= -1 && diffDays <= days;
}

/** Formats 'YYYY-MM-DD' into a crisp label such as '30 Dec' (adds year if different). */
export function formatUpdateDate(isoDate: string): string {
  const target = toLocalMidnight(isoDate);
  if (!target) return isoDate;
  const day = target.getDate();
  const month = SHORT_MONTHS[target.getMonth()];
  const currentYear = new Date().getFullYear();
  return target.getFullYear() === currentYear
    ? `${day} ${month}`
    : `${day} ${month} ${target.getFullYear()}`;
}

export function splitLiveUpdates(
  updates: FluxLabLiveUpdate[] = LIVE_UPDATES,
  days = 10,
): {
  recentUpdates: FluxLabLiveUpdate[];
  earlierUpdates: FluxLabLiveUpdate[];
  latestUpdate: FluxLabLiveUpdate | undefined;
} {
  const sorted = [...updates].sort((a, b) => {
    const aTime = toLocalMidnight(a.date)?.getTime() ?? 0;
    const bTime = toLocalMidnight(b.date)?.getTime() ?? 0;
    return bTime - aTime;
  });

  const recentUpdates: FluxLabLiveUpdate[] = [];
  const earlierUpdates: FluxLabLiveUpdate[] = [];

  for (const item of sorted) {
    if (isWithinLastDays(item.date, days)) {
      recentUpdates.push(item);
    } else {
      earlierUpdates.push(item);
    }
  }

  return {
    recentUpdates,
    earlierUpdates,
    latestUpdate: sorted[0],
  };
}
