export type PyqChapterStatus = 'ready' | 'coming-soon';

export interface PyqBankChapter {
  chapterNo: number;
  slug: string;
  title: string;
  questions: number;
  marks: number;
  pageCount: number;
  imageFolder: string;
  status: PyqChapterStatus;
  quizStatus: 'coming-soon' | 'ready';
  priceInr: number;
  checkoutUrl: string;
}

export const PYQ_BANK_SUMMARY = {
  chapters: 14,
  questions: 1121,
  marks: 2529,
  pages: 217,
  papers: 30,
  span: '2022–2026',
  code: '042',
} as const;

export const PYQ_BANK_CHAPTERS: PyqBankChapter[] = [
  {
    chapterNo: 1,
    slug: 'ch-1-electric-charges',
    title: 'Electric Charges and Fields',
    questions: 70,
    marks: 175,
    pageCount: 15,
    imageFolder: '/pyq-pages/ch01',
    status: 'ready',
    quizStatus: 'coming-soon',
    priceInr: 10,
    checkoutUrl: '',
  },
  {
    chapterNo: 2,
    slug: 'ch-2-electrostatic-potential',
    title: 'Electrostatic Potential and Capacitance',
    questions: 85,
    marks: 248,
    pageCount: 24,
    imageFolder: '/pyq-pages/ch02',
    status: 'ready',
    quizStatus: 'coming-soon',
    priceInr: 10,
    checkoutUrl: '',
  },
  {
    chapterNo: 3,
    slug: 'ch-3-current-electricity',
    title: 'Current Electricity',
    questions: 109,
    marks: 261,
    pageCount: 22,
    imageFolder: '/pyq-pages/ch03',
    status: 'ready',
    quizStatus: 'coming-soon',
    priceInr: 10,
    checkoutUrl: '',
  },
  {
    chapterNo: 4,
    slug: 'ch-4-moving-charges',
    title: 'Moving Charges and Magnetism',
    questions: 123,
    marks: 274,
    pageCount: 22,
    imageFolder: '/pyq-pages/ch04',
    status: 'ready',
    quizStatus: 'coming-soon',
    priceInr: 10,
    checkoutUrl: '',
  },
  {
    chapterNo: 5,
    slug: 'ch-5-magnetism-and-matter',
    title: 'Magnetism and Matter',
    questions: 29,
    marks: 41,
    pageCount: 6,
    imageFolder: '/pyq-pages/ch05',
    status: 'ready',
    quizStatus: 'coming-soon',
    priceInr: 10,
    checkoutUrl: '',
  },
  {
    chapterNo: 6,
    slug: 'ch-6-electromagnetic-induction',
    title: 'Electromagnetic Induction',
    questions: 67,
    marks: 141,
    pageCount: 12,
    imageFolder: '/pyq-pages/ch06',
    status: 'ready',
    quizStatus: 'coming-soon',
    priceInr: 10,
    checkoutUrl: '',
  },
  {
    chapterNo: 7,
    slug: 'ch-7-alternating-current',
    title: 'Alternating Current',
    questions: 85,
    marks: 230,
    pageCount: 14,
    imageFolder: '/pyq-pages/ch07',
    status: 'ready',
    quizStatus: 'coming-soon',
    priceInr: 10,
    checkoutUrl: '',
  },
  {
    chapterNo: 8,
    slug: 'ch-8-em-waves',
    title: 'Electromagnetic Waves',
    questions: 64,
    marks: 109,
    pageCount: 9,
    imageFolder: '/pyq-pages/ch08',
    status: 'ready',
    quizStatus: 'coming-soon',
    priceInr: 10,
    checkoutUrl: '',
  },
  {
    chapterNo: 9,
    slug: 'ch-9-ray-optics',
    title: 'Ray Optics and Optical Instruments',
    questions: 151,
    marks: 395,
    pageCount: 30,
    imageFolder: '/pyq-pages/ch09',
    status: 'ready',
    quizStatus: 'coming-soon',
    priceInr: 10,
    checkoutUrl: '',
  },
  {
    chapterNo: 10,
    slug: 'ch-10-wave-optics',
    title: 'Wave Optics',
    questions: 94,
    marks: 208,
    pageCount: 13,
    imageFolder: '/pyq-pages/ch10',
    status: 'ready',
    quizStatus: 'coming-soon',
    priceInr: 10,
    checkoutUrl: '',
  },
  {
    chapterNo: 11,
    slug: 'ch-11-dual-nature',
    title: 'Dual Nature of Radiation and Matter',
    questions: 89,
    marks: 159,
    pageCount: 18,
    imageFolder: '/pyq-pages/ch11',
    status: 'ready',
    quizStatus: 'coming-soon',
    priceInr: 10,
    checkoutUrl: '',
  },
  {
    chapterNo: 12,
    slug: 'ch-12-atoms',
    title: 'Atoms',
    questions: 44,
    marks: 70,
    pageCount: 8,
    imageFolder: '/pyq-pages/ch12',
    status: 'ready',
    quizStatus: 'coming-soon',
    priceInr: 10,
    checkoutUrl: '',
  },
  {
    chapterNo: 13,
    slug: 'ch-13-nuclei',
    title: 'Nuclei',
    questions: 38,
    marks: 65,
    pageCount: 6,
    imageFolder: '/pyq-pages/ch13',
    status: 'ready',
    quizStatus: 'coming-soon',
    priceInr: 10,
    checkoutUrl: '',
  },
  {
    chapterNo: 14,
    slug: 'ch-14-semiconductors',
    title: 'Semiconductor Electronics',
    questions: 73,
    marks: 153,
    pageCount: 18,
    imageFolder: '/pyq-pages/ch14',
    status: 'ready',
    quizStatus: 'coming-soon',
    priceInr: 10,
    checkoutUrl: '',
  },
];

export function getPyqChapterBySlug(slug: string | null | undefined): PyqBankChapter | null {
  if (!slug) return null;
  const clean = slug.trim().toLowerCase();
  return PYQ_BANK_CHAPTERS.find((ch) => ch.slug === clean) ?? null;
}

export function getPyqChapterByNumber(chapterNo: number): PyqBankChapter | null {
  return PYQ_BANK_CHAPTERS.find((ch) => ch.chapterNo === chapterNo) ?? null;
}
