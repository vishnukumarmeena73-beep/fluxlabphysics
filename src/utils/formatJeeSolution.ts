import { renderJeePhysicsMath } from './jeePhysicsMath';

export interface FormattedSolutionLine {
  text: string;
  isConclusion: boolean;
  isEquationHeavy: boolean;
}

export interface FormattedPhysicsSolution {
  lines: FormattedSolutionLine[];
}

const ABBR_DOT_SENTINEL = '\u0001DOT\u0001';
const ESC_DOLLAR_SENTINEL = '\u0001DOLLAR\u0001';

const ABBREVIATIONS_REGEX =
  /\b(i\.e|e\.g|w\.r\.t|Eq|eq|Fig|fig|vs|approx|St|No|Ref|Dr|Mr|Mrs|Prof|etc)\./gi;

const TRANSITION_SPLIT_REGEX =
  /(?<=[.,;:])\s+(?=(?:For the lower\b|For the upper\b|Case\s+\d+\b|Case\s+[IVX]+\b|For\s*\([IVX]+\)|Statement\s+[IVX]+\b|Now,|Next,|Thus\b|Hence\b|Therefore\b))/g;

const CONCLUSION_START_REGEX =
  /^(?:Thus|Hence|Therefore|So|Finally|Correct\s+(?:option|answer)|Answer|Option)\b/i;

const CONCLUSION_FINAL_RESULT_REGEX =
  /\b(?:correct\s+(?:option|answer)|final\s+answer|option\s*\(?[A-D]\)?)\b/i;

function escapeHtmlText(raw: string): string {
  return raw
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function protectAbbreviations(text: string): string {
  return text.replace(ABBREVIATIONS_REGEX, (match) =>
    match.replace(/\./g, ABBR_DOT_SENTINEL),
  );
}

function restoreAbbreviations(text: string): string {
  return text.split(ABBR_DOT_SENTINEL).join('.');
}

function isProtectedStart(text: string): boolean {
  return /^(?:Case\s+\d+\b|Case\s+[IVX]+\b|For\s*\([IVX]+\)|Statement\s+[IVX]+\b|Thus\b|Hence\b|Therefore\b|So\b|Finally\b)/i.test(
    text.trim(),
  );
}

function restoreMathTokens(text: string, tokens: string[]): string {
  return text.replace(/__M(\d+)__/g, (_match, idxStr: string) => {
    const idx = Number(idxStr);
    return tokens[idx] ?? '';
  });
}

function computeIsEquationHeavy(maskedLine: string, mathTokens: string[]): boolean {
  const restored = restoreMathTokens(maskedLine, mathTokens).trim();
  if (!restored) return false;

  let mathChars = 0;
  let chainSignals = 0;

  const placeholderMatches = maskedLine.match(/__M(\d+)__/g) ?? [];
  for (const ph of placeholderMatches) {
    const idx = Number(ph.slice(3, -2));
    const token = mathTokens[idx] ?? '';
    mathChars += token.length;

    const eqMatches = token.match(/=/g);
    const arrowMatches = token.match(/\\(?:Rightarrow|implies|Longrightarrow|iff)/g);
    chainSignals += (eqMatches?.length ?? 0) + (arrowMatches?.length ?? 0);
  }

  // Also detect plain-text chained '=' or '=>' outside math tokens
  const proseOnly = maskedLine.replace(/__M\d+__/g, '');
  chainSignals += (proseOnly.match(/=>/g)?.length ?? 0);

  if (chainSignals >= 2) return true;
  if (restored.length > 0 && mathChars / restored.length > 0.6) return true;

  return false;
}

/**
 * Pure LaTeX-safe formatter converting a raw JEE Physics solution string into
 * clean, continuous textbook derivation lines (zero step labels, zero bullets).
 */
export function formatPhysicsSolution(raw: string | null | undefined): FormattedPhysicsSolution {
  if (!raw || !String(raw).trim()) {
    return { lines: [] };
  }

  // 1. Protect escaped \$ literals and mask all $$...$$ and $...$ math tokens first
  const mathTokens: string[] = [];
  const maskToken = (token: string): string => {
    const idx = mathTokens.length;
    mathTokens.push(token);
    return `__M${idx}__`;
  };

  let working = String(raw).replace(/\\\$/g, ESC_DOLLAR_SENTINEL);
  working = working.replace(/\$\$[\s\S]+?\$\$/g, (m) => maskToken(m));
  working = working.replace(/\$[^$\n]+?\$/g, (m) => maskToken(m));

  // 2. Remove stray spaces before punctuation outside math (prevents orphan periods/commas)
  working = working.replace(/[ \t]+([.,;:])/g, '$1');

  // 3. Protect common abbreviations (i.e., e.g., w.r.t., Eq., Fig., vs.) before splitting
  working = protectAbbreviations(working);

  // 4. Split on explicit newlines first, then sentence boundaries and clear transition markers
  const rawParagraphs = working
    .split(/\r?\n+/)
    .map((p) => p.trim())
    .filter(Boolean);

  const chunks: string[] = [];
  for (const para of rawParagraphs) {
    const sentenceParts = para
      .split(/(?<=[.?!])\s+(?=[A-Z([]|__M\d+__)/)
      .map((s) => s.trim())
      .filter(Boolean);

    for (const part of sentenceParts) {
      const subParts = part
        .split(TRANSITION_SPLIT_REGEX)
        .map((sp) => sp.trim())
        .filter(Boolean);
      for (const sp of subParts) {
        chunks.push(sp);
      }
    }
  }

  // 5. Merge any tiny orphan fragment (< 25 chars restored) into its neighbor
  const mergedMasked: string[] = [];
  for (let i = 0; i < chunks.length; i++) {
    const current = chunks[i];
    const currentRestored = restoreMathTokens(
      restoreAbbreviations(current),
      mathTokens,
    ).trim();
    const isFinal = i === chunks.length - 1;

    if (
      currentRestored.length < 25 &&
      !isFinal &&
      !isProtectedStart(current)
    ) {
      if (mergedMasked.length > 0 && i === chunks.length - 2 && isProtectedStart(chunks[i + 1])) {
        mergedMasked[mergedMasked.length - 1] = `${mergedMasked[mergedMasked.length - 1]} ${current}`;
      } else {
        chunks[i + 1] = `${current} ${chunks[i + 1]}`;
      }
      continue;
    }

    mergedMasked.push(current);
  }

  // Handle single trailing orphan when there's a previous line and it's not a conclusion
  if (mergedMasked.length >= 2) {
    const lastIdx = mergedMasked.length - 1;
    const last = mergedMasked[lastIdx];
    const lastRestored = restoreMathTokens(
      restoreAbbreviations(last),
      mathTokens,
    ).trim();
    if (
      lastRestored.length < 18 &&
      !CONCLUSION_START_REGEX.test(lastRestored) &&
      !lastRestored.includes('=')
    ) {
      mergedMasked[lastIdx - 1] = `${mergedMasked[lastIdx - 1]} ${last}`;
      mergedMasked.pop();
    }
  }

  // 6. Restore math tokens and classify each derivation line
  const lines: FormattedSolutionLine[] = mergedMasked
    .map((masked, idx) => {
      const restored = restoreMathTokens(
        restoreAbbreviations(masked),
        mathTokens,
      )
        .split(ESC_DOLLAR_SENTINEL)
        .join('\\$')
        .trim();

      if (!restored) return null;

      const isFinal = idx === mergedMasked.length - 1;
      const isConclusion =
        isFinal &&
        mergedMasked.length >= 2 &&
        (CONCLUSION_START_REGEX.test(restored) ||
          CONCLUSION_FINAL_RESULT_REGEX.test(restored));

      const isEquationHeavy =
        !isConclusion && computeIsEquationHeavy(masked, mathTokens);

      return {
        text: restored,
        isConclusion,
        isEquationHeavy,
      };
    })
    .filter((entry): entry is FormattedSolutionLine => entry !== null);

  return { lines };
}

/**
 * Renders a single formatted solution line via KaTeX while gluing any immediate
 * trailing punctuation (., ; :) to inline $...$ spans using `whitespace-nowrap`
 * so a period or comma can never wrap alone onto the next line.
 */
export function renderJeeSolutionLineHtml(lineText: string): string {
  if (!lineText) return '';

  const protectedText = lineText.replace(/\\\$/g, ESC_DOLLAR_SENTINEL);
  const parts: string[] = [];
  const mathRegex = /(\$\$[\s\S]+?\$\$|\$[^$\n]+?\$)([.,;:])?/g;

  let lastIndex = 0;
  let match: RegExpExecArray | null;

  while ((match = mathRegex.exec(protectedText)) !== null) {
    if (match.index > lastIndex) {
      const prose = protectedText
        .slice(lastIndex, match.index)
        .split(ESC_DOLLAR_SENTINEL)
        .join('\\$');
      parts.push(renderJeePhysicsMath(prose));
    }

    const mathExpr = match[1];
    const trailingPunct = match[2] ?? '';
    const isDisplay = mathExpr.startsWith('$$');

    if (isDisplay) {
      parts.push(renderJeePhysicsMath(mathExpr));
      if (trailingPunct) {
        parts.push(escapeHtmlText(trailingPunct));
      }
    } else {
      const katexHtml = renderJeePhysicsMath(mathExpr);
      if (trailingPunct) {
        parts.push(
          `<span class="whitespace-nowrap">${katexHtml}${escapeHtmlText(trailingPunct)}</span>`,
        );
      } else {
        parts.push(katexHtml);
      }
    }

    lastIndex = match.index + match[0].length;
  }

  if (lastIndex < protectedText.length) {
    const tail = protectedText
      .slice(lastIndex)
      .split(ESC_DOLLAR_SENTINEL)
      .join('\\$');
    parts.push(renderJeePhysicsMath(tail));
  }

  return parts.join('');
}
