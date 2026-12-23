import type { NoteBlockType, PhysicsEntry } from '../data/types';

export const NOTE_BLOCK_LABELS: Record<NoteBlockType, string> = {
  derivation: 'DERIVATION',
  concept: 'CONCEPT & CURVE ANALYSIS',
  table: 'COMPARISON & DATA TABLE',
  comparison: 'COMPARISON & DATA TABLE',
  definition: 'DEFINITION & PHYSICAL LAW',
  symbols: 'SYMBOLS & PHYSICAL QUANTITIES',
  formula: 'SYMBOLS & PHYSICAL QUANTITIES',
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
 * Resolves an accurate uppercase block heading label for any Physics note/derivation block.
 * Never returns the misleading hardcoded "STEP-BY-STEP MATHEMATICAL PROOF" label.
 */
export function resolveNoteBlockLabel({
  explicitLabel,
  blockType,
  category = 'derivations',
  title = '',
  bodyText = '',
}: ResolveBlockLabelOptions): string {
  if (explicitLabel && explicitLabel.trim().length > 0) {
    return explicitLabel.trim().toUpperCase();
  }
  if (blockType && NOTE_BLOCK_LABELS[blockType]) {
    return NOTE_BLOCK_LABELS[blockType];
  }

  const isDerivCat = category === 'derivations' || category === 'Core Derivations';
  if (!isDerivCat) {
    return 'STEP-BY-STEP SOLUTION';
  }

  const t = title.toLowerCase();
  const b = bodyText.toLowerCase();

  // 1. Formula & dimensional summary tables
  if (
    /formula sheet|complete .*formulas|si units?\s*&?\s*dimensions|summary table/.test(t)
  ) {
    return NOTE_BLOCK_LABELS.formula;
  }

  // 2. Real mathematical proof / multi-step calculus derivation
  const hasRealDerivation =
    /\\int\b|\\oint\b|\\sum\b|\\frac\{d|\\dfrac\{d|deriv-ch\d+|c11-inline-deriv/.test(b) ||
    /\b(derivation|derive|prove|proof)\b/.test(t) ||
    (bodyText.match(/\$\$/g)?.length ?? 0) >= 4 ||
    (/\bstep\s*1\b/.test(b) && /\\implies|\\Rightarrow|=/.test(b));

  if (hasRealDerivation && !/stress.?strain curve|applications|formula sheet/.test(t)) {
    return NOTE_BLOCK_LABELS.derivation;
  }

  // 3. Applications & exam notes
  if (/application|elastic behaviour|engineering|daily life|beam|crane|exam note/.test(t)) {
    return NOTE_BLOCK_LABELS.applications;
  }

  // 4. Classification & comparison tables
  const hasTable = /<table\b|\|[-:]+\|/i.test(bodyText);
  if (
    hasTable &&
    /comparison|classification|vs\.?|ductile|brittle|elastomer|types of|difference/.test(`${t} ${b.slice(0, 500)}`)
  ) {
    return NOTE_BLOCK_LABELS.comparison;
  }

  // 5. Key definitions & laws
  if (
    /hooke'?s law|pascal'?s law|newtons? .*law|definition|introduction|elasticity,\s*plasticity|moduli|modulus|poisson|statement/.test(
      t,
    )
  ) {
    return NOTE_BLOCK_LABELS.definition;
  }

  // 6. Concept & curve analysis (also safe default for qualitative notes / bullet summaries)
  if (/curve|graph|region|analysis|diagram|behaviour|behavior|phase/.test(t) || hasTable) {
    return NOTE_BLOCK_LABELS.concept;
  }

  // Final safe fallback: only label as derivation when equation steps truly dominate
  const eqCount = (bodyText.match(/\$\$/g)?.length ?? 0) / 2;
  if (eqCount >= 2 && /\\implies|\\Rightarrow|\\therefore/.test(bodyText)) {
    return NOTE_BLOCK_LABELS.derivation;
  }
  return NOTE_BLOCK_LABELS.concept;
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
