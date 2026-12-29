/**
 * Zero-Error KaTeX Renderer & Option Parser for JEE Main Physics PYQ Bank.
 *
 * Strategy:
 * 1. Extract $$...$$ and $...$ math tokens BEFORE HTML-escaping < / > / & / ".
 * 2. Defensively decode &lt; / &gt; and normalize \AA -> \text{Å} inside math.
 * 3. Render via window.katex.renderToString(..., { throwOnError: false, strict: false }).
 * 4. Escape plain prose safely, convert **bold** and newlines cleanly, then restore math slots.
 */

function escapeHtml(raw: string): string {
  return raw
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function normalizeLatexForKatex(tex: string): string {
  return tex
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&amp;/g, '&')
    // Avoid double-wrapping when source already uses \text{\AA}
    .replace(/\\text\s*\{\s*\\AA\s*\}/g, '\\text{Å}')
    .replace(/\\mathrm\s*\{\s*\\AA\s*\}/g, '\\mathrm{Å}')
    .replace(/\\AA(?![A-Za-z])/g, '\\text{Å}');
}

function renderTexToken(rawTex: string, displayMode: boolean): string {
  const cleaned = normalizeLatexForKatex(rawTex.trim());
  if (!cleaned) return '';

  const katex = typeof window !== 'undefined' ? window.katex : undefined;
  if (katex && typeof katex.renderToString === 'function') {
    try {
      return katex.renderToString(cleaned, {
        displayMode,
        throwOnError: false,
        strict: false,
      });
    } catch {
      return `<span class="font-mono text-[0.9em]">${escapeHtml(cleaned)}</span>`;
    }
  }

  // Graceful fallback before CDN script finishes executing
  const delim = displayMode ? '$$' : '$';
  return `<span class="font-mono text-[0.92em]">${escapeHtml(`${delim}${cleaned}${delim}`)}</span>`;
}

/**
 * Safely renders mixed prose + inline ($...$) and display ($$...$$) LaTeX into HTML.
 */
export function renderJeePhysicsMath(input: string | null | undefined): string {
  if (!input) return '';
  const source = String(input);
  const mathSlots: string[] = [];

  // Placeholder unlikely to appear in physics questions; uses alphanumeric tokens only
  const stash = (tex: string, displayMode: boolean): string => {
    const idx = mathSlots.length;
    mathSlots.push(renderTexToken(tex, displayMode));
    return `\u0000JEEMATH${idx}\u0000`;
  };

  // 1. Protect escaped \$ literals outside math
  const ESC_DOLLAR = '\u0000JEEDOLLAR\u0000';
  let working = source.replace(/\\\$/g, ESC_DOLLAR);

  // 2. Extract display math $$...$$ first (multi-line allowed)
  working = working.replace(/\$\$([\s\S]+?)\$\$/g, (_match, expr: string) =>
    stash(expr, true),
  );

  // 3. Extract inline math $...$ (single line / non-greedy, ignore empty)
  working = working.replace(/\$([^$\n]+?)\$/g, (_match, expr: string) =>
    stash(expr, false),
  );

  // 4. HTML-escape remaining plain prose safely
  let html = escapeHtml(working);

  // 5. Restore escaped dollar signs
  html = html.split(ESC_DOLLAR).join('$');

  // 6. Lightweight inline markdown (**bold**) on prose only
  html = html.replace(/\*\*([^*]+?)\*\*/g, '<strong class="font-semibold text-slate-900 dark:text-white">$1</strong>');

  // 7. Preserve line breaks cleanly
  html = html.replace(/\r?\n/g, '<br />');

  // 8. Re-inject pre-rendered KaTeX HTML (never double-escaped)
  html = html.replace(/\u0000JEEMATH(\d+)\u0000/g, (_m, idxStr: string) => {
    const idx = Number(idxStr);
    return mathSlots[idx] ?? '';
  });

  return html;
}

export interface ParsedJeeOption {
  /** Text/math portion (empty string if option is purely an image path). */
  text: string;
  /** Relative image path under /jee-physics/ (e.g. "diagrams/foo_optA.webp"), or null. */
  imagePath: string | null;
}

/**
 * Handles both bare image paths ("diagrams/foo_optA.webp") and captioned paths
 * ("Curve (A): Steeply decreasing [diagrams/foo_optA.webp]").
 */
export function parseJeeOptionValue(rawValue: string): ParsedJeeOption {
  const trimmed = String(rawValue ?? '').trim();

  // Embedded bracket notation: "Description [diagrams/xyz.webp]"
  const bracketMatch = trimmed.match(/^(.*?)\s*\[([^\[\]]+?\.webp)\]\s*$/i);
  if (bracketMatch) {
    return {
      text: bracketMatch[1].trim(),
      imagePath: bracketMatch[2].trim().replace(/^\/+/, ''),
    };
  }

  // Bare .webp path
  if (/\.webp$/i.test(trimmed) && !/\s/.test(trimmed)) {
    return {
      text: '',
      imagePath: trimmed.replace(/^\/+/, ''),
    };
  }

  return {
    text: trimmed,
    imagePath: null,
  };
}

/**
 * Splits multi-key official NTA answers (e.g. "A/B", "A,C") into normalized uppercase tokens.
 */
export function parseOfficialMcqKeys(correctAnswer: string): string[] {
  const upper = String(correctAnswer ?? '').trim().toUpperCase();
  if (!upper || upper === 'DROPPED') return [];
  return upper
    .split(/[\/,\s]+/)
    .map((k) => k.trim())
    .filter(Boolean);
}

/**
 * Checks a user's numerical answer against the official NTA answer (tolerance <= 0.01 or exact string match).
 */
export function checkNumericalAnswer(userInput: string, officialAnswer: string): boolean {
  const userTrim = userInput.trim();
  const offTrim = String(officialAnswer ?? '').trim();
  if (!userTrim || !offTrim) return false;

  if (userTrim === offTrim) return true;

  const userNum = Number(userTrim);
  const offNum = Number(offTrim);
  if (Number.isFinite(userNum) && Number.isFinite(offNum)) {
    return Math.abs(userNum - offNum) <= 0.01 + 1e-9;
  }

  return false;
}

/**
 * Formats a Shift label cleanly without inventing method spoilers.
 */
export function formatJeeShiftBadge(year: number, session: string, shift: string): string {
  const cleanShift = (shift || '').trim();
  const cleanSession = (session || '').trim();
  if (cleanShift) {
    // Expand "02 Apr Shift 2" style labels naturally with year
    return `${year} • ${cleanShift}`;
  }
  if (cleanSession) return `${year} • ${cleanSession}`;
  return `${year}`;
}
