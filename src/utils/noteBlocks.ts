import type { NoteBlockType, PhysicsEntry } from '../data/types';

export const NOTE_BLOCK_LABELS: Record<NoteBlockType, string> = {
  derivation: 'MATHEMATICAL DERIVATION',
  concept: 'CONCEPTUAL EXPLANATION',
  table: 'COMPARISON & DATA TABLE',
  comparison: 'COMPARISON & DATA TABLE',
  definition: 'DEFINITION & PHYSICAL LAW',
  symbols: 'FORMULAS, SYMBOLS & CONSTANTS',
  formula: 'FORMULAS, SYMBOLS & CONSTANTS',
  application: 'ENGINEERING APPLICATIONS & INSIGHTS',
  applications: 'ENGINEERING APPLICATIONS & INSIGHTS',
};

export interface ResolveBlockLabelOptions {
  explicitLabel?: string;
  blockType?: NoteBlockType;
  category?: string;
  title?: string;
  bodyText?: string;
}

/**
 * Context-aware analysis box title resolver used globally across Study cards.
 * - Rule 1: Honors explicit custom labels declared in data.
 * - Rule 2: Practice tabs (Examples, Exercises, CBQs) ALWAYS use "STEP-BY-STEP SOLUTION".
 * - Rule 3: Chapter Notes use logical content detection — never defaulting to
 *   "CONCEPT & CURVE ANALYSIS" for derivations or general explanations.
 */
export function getAnalysisBoxTitle({
  explicitLabel,
  blockType,
  category = 'derivations',
  title = '',
  bodyText = '',
}: ResolveBlockLabelOptions): string {
  // Rule 1: Explicit custom title
  if (explicitLabel && explicitLabel.trim().length > 0) {
    return explicitLabel.trim().toUpperCase();
  }

  // Rule 2: Practice tabs (Examples, Exercises, CBQs)
  const isDerivCat = category === 'derivations' || category === 'Core Derivations';
  if (!isDerivCat) {
    return 'STEP-BY-STEP SOLUTION';
  }

  const t = title.toLowerCase();
  const b = bodyText.toLowerCase();

  // Rule 3a: Formula Sheet
  if (/formula sheet|complete .*formulas|si units?\s*&?\s*dimensions|summary table/.test(t)) {
    return 'FORMULAS, SYMBOLS & CONSTANTS';
  }

  // Explicit blockType override (except generic 'concept', which we inspect below)
  if (blockType && blockType !== 'concept' && NOTE_BLOCK_LABELS[blockType]) {
    return NOTE_BLOCK_LABELS[blockType];
  }

  // Rule 3b: Dedicated graph / curve analysis block ONLY when specifically titled as one
  const isDedicatedCurveBlock =
    /\b(stress.?strain curve|graph(?:ical)?\s+analysis|curve\s+analysis|v.?i\s+characteristic|characteristic\s+curve|heating\s+curve|cooling\s+curve)\b/.test(
      t,
    );
  if (isDedicatedCurveBlock) {
    return 'GRAPHICAL & CURVE ANALYSIS';
  }

  // Rule 3c: Applications & engineering insights
  if (/application|elastic behaviour|engineering|daily life|beam|crane/.test(t)) {
    return NOTE_BLOCK_LABELS.applications;
  }

  // Rule 3d: Classification & comparison tables
  const hasTable = /<table\b|\|[-:]+\|/i.test(bodyText);
  if (
    hasTable &&
    /comparison|classification|vs\.?|ductile|brittle|elastomer|types of|difference/.test(`${t} ${b.slice(0, 500)}`)
  ) {
    return NOTE_BLOCK_LABELS.comparison;
  }

  // Rule 3e: Mathematical derivation steps / aligned proof equations (expects RAW un-tokenized bodyText)
  const displayEqMatches =
    (bodyText.match(/\$\$/g)?.length ?? 0) / 2 + (bodyText.match(/\\\[/g)?.length ?? 0);
  const hasProofMarkers =
    /\\int\b|\\oint\b|\\sum\b|\\frac\{d|\\dfrac\{d|\\begin\{align(?:ed)?\}|deriv-ch\d+|c11-inline-deriv/.test(
      bodyText,
    );
  const hasStepDerivation =
    (/\bstep\s*1\b|\b1\.\s*\*\*/i.test(bodyText) &&
      (displayEqMatches >= 1 || /\\implies|\\Rightarrow|\\therefore/.test(bodyText))) ||
    (displayEqMatches >= 1 && /\\implies|\\Rightarrow|\\therefore|\\approx/.test(bodyText));
  const titleSignalsDerivation =
    /\b(derivation|derive|prove|proof|vector form|expression for|electric field|potential due to|potential energy|torque|capacitance|gauss'?s law|relation between|lens maker|mirror formula|prism formula|snell'?s law|magnetic field|emf|inductance|impedance|bohr|de broglie|escape speed|orbital|time period|equation of motion|bernoulli|poiseuille|stokes|terminal velocity|excess pressure|capillary|work.?energy theorem)\b/.test(
      t,
    );

  if (
    hasProofMarkers ||
    displayEqMatches >= 2 ||
    hasStepDerivation ||
    /\b(derivation|derive|prove|proof)\b/.test(t) ||
    (titleSignalsDerivation && displayEqMatches >= 1)
  ) {
    return 'MATHEMATICAL DERIVATION';
  }

  // Rule 3f: Pure conceptual / theory / laws / properties / limitations explanation
  return 'CONCEPTUAL EXPLANATION';
}

/**
 * Backwards-compatible alias for getAnalysisBoxTitle.
 */
export function resolveNoteBlockLabel(opts: ResolveBlockLabelOptions): string {
  return getAnalysisBoxTitle(opts);
}

/** Converts common LaTeX commands inside math spans into clean Unicode text for notebooks. */
export function latexToCleanUnicode(raw: string): string {
  let s = raw.trim();

  // Strip surrounding display/inline delimiters if present
  s = s.replace(/^\$\$|\$\$$/g, '').replace(/^\$|\$$/g, '');
  s = s.replace(/^\\\[|\\\]$/g, '').replace(/^\\\(|\\\)$/g, '');

  // Unwrap styling wrappers
  for (let pass = 0; pass < 3; pass++) {
    s = s.replace(/\\(?:text|mathrm|textbf|mathbf|mathit|boxed|operatorname)\{([^{}]*)\}/g, '$1');
    s = s.replace(/\\(?:d?frac)\{([^{}]*)\}\{([^{}]*)\}/g, (_, num: string, den: string) => {
      const n = num.trim();
      const d = den.trim();
      if (n === '1' && d === '2') return '½';
      if (n === '1' && d === '3') return '⅓';
      if (n === '1' && d === '4') return '¼';
      return `(${n})/(${d})`;
    });
    s = s.replace(/\\sqrt\{([^{}]*)\}/g, '√($1)');
  }

  // Common LaTeX symbols -> crisp Unicode
  const replacements: Array<[RegExp, string]> = [
    [/\\left|\\right|\\,|\\;|\\:|\\quad|\\qquad|\\!/g, ' '],
    [/\\implies|\\Rightarrow/g, '⇒'],
    [/\\to|\\rightarrow/g, '→'],
    [/\\propto/g, '∝'],
    [/\\approx/g, '≈'],
    [/\\equiv/g, '≡'],
    [/\\neq/g, '≠'],
    [/\\le(?:q)?/g, '≤'],
    [/\\ge(?:q)?/g, '≥'],
    [/\\ll/g, '≪'],
    [/\\gg/g, '≫'],
    [/\\lt\b/g, '<'],
    [/\\gt\b/g, '>'],
    [/\\pm/g, '±'],
    [/\\times|\\cdot/g, '×'],
    [/\\int_0\^\{([^}]*)\}/g, '∫(0→$1) '],
    [/\\int_([^{\s]+)\^([^{\s]+)/g, '∫($1→$2) '],
    [/\\int\b/g, '∫'],
    [/\\sigma/g, 'σ'],
    [/\\varepsilon|\\epsilon/g, 'ε'],
    [/\\Delta/g, 'Δ'],
    [/\\delta/g, 'δ'],
    [/\\theta/g, 'θ'],
    [/\\lambda/g, 'λ'],
    [/\\nu/g, 'ν'],
    [/\\mu/g, 'μ'],
    [/\\rho/g, 'ρ'],
    [/\\omega/g, 'ω'],
    [/\\phi|\\varphi/g, 'φ'],
    [/\\alpha/g, 'α'],
    [/\\beta/g, 'β'],
    [/\\gamma/g, 'γ'],
    [/\\pi/g, 'π'],
    [/\\eta/g, 'η'],
    [/\\tau/g, 'τ'],
    [/\\infty/g, '∞'],
    [/\\degree|\^\\circ/g, '°'],
    [/%/g, '%'],
    [/\\%/g, '%'],
    [/\\\{/g, '{'],
    [/\\\}/g, '}'],
    [/\\prime/g, '′'],
  ];
  for (const [re, rep] of replacements) {
    s = s.replace(re, rep);
  }

  // Common numeric superscripts & subscripts
  const supMap: Record<string, string> = {
    '0': '⁰',
    '1': '¹',
    '2': '²',
    '3': '³',
    '4': '⁴',
    '5': '⁵',
    '6': '⁶',
    '7': '⁷',
    '8': '⁸',
    '9': '⁹',
    '-': '⁻',
    '+': '⁺',
    'n': 'ⁿ',
  };
  const subMap: Record<string, string> = {
    '0': '₀',
    '1': '₁',
    '2': '₂',
    '3': '₃',
    '4': '₄',
    '5': '₅',
    '6': '₆',
    '7': '₇',
    '8': '₈',
    '9': '₉',
  };

  s = s.replace(/\^\{([0-9+\-n]+)\}/g, (_, g: string) =>
    g
      .split('')
      .map((ch) => supMap[ch] || ch)
      .join(''),
  );
  s = s.replace(/\^([0-9n])/g, (_, ch: string) => supMap[ch] || `^${ch}`);
  s = s.replace(/_\{([0-9]+)\}/g, (_, g: string) =>
    g
      .split('')
      .map((ch) => subMap[ch] || ch)
      .join(''),
  );
  s = s.replace(/_([0-9])/g, (_, ch: string) => subMap[ch] || `_${ch}`);

  // Clean remaining braces / redundant spaces / ASCII minus inside formulas
  s = s.replace(/[{}]/g, '');
  s = s.replace(/(\s)-(\s)/g, '$1−$2');
  s = s.replace(/\s{2,}/g, ' ').trim();
  return s;
}

function extractInlineNodeText(node: Node): string {
  if (node.nodeType === Node.TEXT_NODE) {
    return node.textContent || '';
  }
  if (!(node instanceof HTMLElement)) return '';

  // Skip purely visual SVG diagrams & UI buttons
  if (
    node.tagName === 'BUTTON' ||
    node.tagName === 'SVG' ||
    node.classList.contains('card-copy-btn') ||
    node.classList.contains('card-focus-btn')
  ) {
    return '';
  }

  // Extract clean LaTeX annotation from KaTeX blocks (never duplicated HTML glyphs!)
  if (node.classList.contains('katex')) {
    const ann = node.querySelector('annotation[encoding="application/x-tex"]');
    if (ann?.textContent) {
      return latexToCleanUnicode(ann.textContent);
    }
    const htmlSpan = node.querySelector('.katex-html');
    return (htmlSpan?.textContent || node.textContent || '').trim();
  }

  if (node.classList.contains('katex-display')) {
    const ann = node.querySelector('annotation[encoding="application/x-tex"]');
    if (ann?.textContent) {
      return `\n${latexToCleanUnicode(ann.textContent)}\n`;
    }
  }

  if (node.tagName === 'BR') return '\n';

  return Array.from(node.childNodes).map(extractInlineNodeText).join('');
}

function extractBlockElement(el: HTMLElement): string {
  const tag = el.tagName.toLowerCase();

  if (tag === 'figure' || tag === 'svg' || el.classList.contains('c11-tikz-card')) {
    const cap = el.querySelector('figcaption');
    return cap ? `[${extractInlineNodeText(cap).replace(/\s+/g, ' ').trim()}]\n` : '';
  }

  if (tag === 'table') {
    const rows = Array.from(el.querySelectorAll('tr')).map((tr) =>
      Array.from(tr.querySelectorAll('th, td'))
        .map((cell) => extractInlineNodeText(cell).replace(/\s+/g, ' ').trim())
        .join('\t'),
    );
    return `${rows.join('\n')}\n`;
  }

  if (tag === 'ul' || tag === 'ol') {
    const items = Array.from(el.children)
      .filter((c): c is HTMLElement => c.tagName.toLowerCase() === 'li')
      .map((li, idx) => {
        const prefix = tag === 'ol' ? `${idx + 1}. ` : '• ';
        return `${prefix}${extractInlineNodeText(li).replace(/\s+/g, ' ').trim()}`;
      });
    return `${items.join('\n')}\n`;
  }

  if (/^h[1-6]$/.test(tag)) {
    return `\n${extractInlineNodeText(el).replace(/\s+/g, ' ').trim()}\n`;
  }

  if (el.classList.contains('katex-display')) {
    return `${extractInlineNodeText(el).trim()}\n`;
  }

  if (el.classList.contains('flux-key-eq-wrap')) {
    const mathEl = el.querySelector('.flux-key-eq-math');
    const numEl = el.querySelector('.flux-key-eq-num');
    const metaEl = el.querySelector('.flux-key-eq-meta');
    const legendEl = el.querySelector('.flux-where-legend');
    const parts: string[] = [];
    if (mathEl) {
      const mTxt = extractInlineNodeText(mathEl).replace(/\s+/g, ' ').trim();
      const numTxt = numEl?.textContent?.trim();
      parts.push(numTxt ? `${mTxt}    ${numTxt}` : mTxt);
    }
    if (metaEl?.textContent?.trim()) {
      parts.push(`[${metaEl.textContent.trim()}]`);
    }
    if (legendEl instanceof HTMLElement) {
      parts.push(extractBlockElement(legendEl).trim());
    }
    return `${parts.join('\n')}\n`;
  }

  if (el.classList.contains('flux-key-eq-card')) {
    const mathEl = el.querySelector('.flux-key-eq-math') || el;
    const numEl = el.querySelector('.flux-key-eq-num');
    const mTxt = extractInlineNodeText(mathEl).replace(/\s+/g, ' ').trim();
    const numTxt = numEl?.textContent?.trim();
    return `${numTxt ? `${mTxt}    ${numTxt}` : mTxt}\n`;
  }

  if (el.classList.contains('flux-where-legend')) {
    const title = el.querySelector('.flux-where-title')?.textContent?.trim() || 'Where:';
    const items = Array.from(el.querySelectorAll('.flux-where-item')).map((row) => {
      const sym = row.querySelector('.flux-where-sym');
      const desc = row.querySelector('.flux-where-desc');
      const sTxt = sym ? extractInlineNodeText(sym).replace(/\s+/g, ' ').trim() : '';
      const dTxt = desc ? extractInlineNodeText(desc).replace(/\s+/g, ' ').trim() : '';
      return `• ${sTxt} — ${dTxt}`;
    });
    return `${title}\n${items.join('\n')}\n`;
  }

  if (el.classList.contains('flux-final-eq-box')) {
    const math = el.querySelector('.flux-final-eq-math') || el;
    return `⇒ ${extractInlineNodeText(math).replace(/\s+/g, ' ').trim()}\n`;
  }

  if (el.classList.contains('c11-decl-row')) {
    const label = el.querySelector('.c11-decl-label');
    const math = el.querySelector('.c11-decl-math');
    const lTxt = label ? extractInlineNodeText(label).replace(/\s+/g, ' ').trim() : '';
    const mTxt = math ? extractInlineNodeText(math).replace(/\s+/g, ' ').trim() : '';
    return `• ${lTxt} ${mTxt}\n`;
  }

  if (el.classList.contains('flux-sol-given')) {
    const title = el.querySelector('.flux-sol-kicker')?.textContent?.trim() || 'Given:';
    const items = Array.from(el.querySelectorAll('.flux-sol-given-item')).map((row) =>
      `• ${extractInlineNodeText(row).replace(/\s+/g, ' ').trim()}`,
    );
    return `${title}\n${items.join('\n')}\n`;
  }

  if (el.classList.contains('flux-sol-formula') || el.classList.contains('flux-sol-answer') || el.classList.contains('flux-sol-insight')) {
    const kicker = el.querySelector('.flux-sol-kicker')?.textContent?.trim() || '';
    const clone = el.cloneNode(true) as HTMLElement;
    clone.querySelector('.flux-sol-kicker')?.remove();
    const bodyTxt = extractInlineNodeText(clone).replace(/\s+/g, ' ').trim();
    return `${kicker ? `${kicker} ` : ''}${bodyTxt}\n`;
  }

  if (el.classList.contains('flux-sol-drawer')) {
    const body = el.querySelector('.flux-sol-body');
    if (body instanceof HTMLElement) {
      return `\nSolution:\n${Array.from(body.children)
        .filter((c): c is HTMLElement => c instanceof HTMLElement)
        .map(extractBlockElement)
        .filter(Boolean)
        .join('\n')}\n`;
    }
  }

  // Recurse into generic structural containers
  if (
    ['div', 'section', 'details'].includes(tag) &&
    !el.classList.contains('katex') &&
    el.querySelector('p, table, ul, ol, h2, h3, h4, .katex-display, .c11-decl-row, .c11-tikz-card')
  ) {
    return Array.from(el.children)
      .map((child) => (child instanceof HTMLElement ? extractBlockElement(child) : ''))
      .filter(Boolean)
      .join('\n');
  }

  const txt = extractInlineNodeText(el).replace(/[ \t]+/g, ' ').replace(/\n{3,}/g, '\n\n').trim();
  return txt ? `${txt}\n` : '';
}

/** Extracts clean, notebook-ready Unicode plain text from a rendered Physics note card. */
export function extractCleanNoteText(articleEl: HTMLElement): string {
  const titleEl = articleEl.querySelector('h2');
  const title = titleEl ? extractInlineNodeText(titleEl).replace(/\s+/g, ' ').trim() : '';
  const metaBadge = articleEl.querySelector<HTMLElement>('.card-block-type-pill')?.textContent?.trim() || '';
  const bodyEl = articleEl.querySelector<HTMLElement>('.card-body-slot');

  const lines: string[] = [];
  if (title) lines.push(title);
  if (metaBadge) lines.push(`[${metaBadge}]`);
  if (lines.length > 0) lines.push('—'.repeat(Math.min(48, Math.max(18, title.length))));

  if (bodyEl) {
    const bodyText = Array.from(bodyEl.children)
      .map((child) => (child instanceof HTMLElement ? extractBlockElement(child) : ''))
      .filter(Boolean)
      .join('\n');
    lines.push(bodyText.trim());
  }

  return lines.join('\n').replace(/\n{3,}/g, '\n\n').trim();
}

export async function copyNoteCardToClipboard(articleEl: HTMLElement): Promise<boolean> {
  const cleanText = extractCleanNoteText(articleEl);
  if (!cleanText) return false;
  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(cleanText);
      return true;
    }
  } catch {
    // Fall through to legacy textarea copy
  }
  try {
    const ta = document.createElement('textarea');
    ta.value = cleanText;
    ta.setAttribute('readonly', '');
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    const ok = document.execCommand('copy');
    document.body.removeChild(ta);
    return ok;
  } catch {
    return false;
  }
}

export function resolveEntryBlockLabel(entry?: Partial<PhysicsEntry> | null, bodyText = ''): string {
  if (!entry) {
    return resolveNoteBlockLabel({ bodyText });
  }
  return resolveNoteBlockLabel({
    explicitLabel: entry.blockLabel,
    blockType: entry.blockType,
    category: entry.category,
    title: entry.title,
    bodyText: bodyText || entry.content || '',
  });
}
