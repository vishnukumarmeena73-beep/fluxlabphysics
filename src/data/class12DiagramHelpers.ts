/* ==========================================================================
   SHARED PUBLICATION-GRADE SVG BUILDERS FOR CLASS XII DIAGRAMS (CH 1–5)
   Cohesive palette, unique per-diagram <defs>, zero clipping / collisions.
   ========================================================================== */

export const SCI_FONT_SANS = 'Inter, system-ui, sans-serif';
export const SCI_FONT_SERIF = 'Crimson Pro, Georgia, serif';

export const SCI_PALETTE = {
  ink: '#1e293b',
  muted: '#64748b',
  light: '#94a3b8',
  grid: '#e2e8f0',
  blue: '#2563eb',
  blueDark: '#1d4ed8',
  rose: '#e11d48',
  roseDark: '#be123c',
  emerald: '#059669',
  emeraldDark: '#047857',
  teal: '#0d9488',
  amber: '#d97706',
  amberDark: '#b45309',
  violet: '#7c3aed',
} as const;

/**
 * Wraps diagram primitives inside a self-contained SVG with unique <marker> and
 * <linearGradient> IDs prefixed by `uid`.
 */
export function sciSvg(uid: string, body: string, w = 640, h = 360): string {
  const mk = (suffix: string, color: string) =>
    `<marker id="${uid}-arr-${suffix}" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse"><path d="M 0 1.5 L 9.5 5 L 0 8.5 z" fill="${color}"/></marker>`;

  return `<svg viewBox="0 0 ${w} ${h}" class="w-full h-auto max-w-[640px] mx-auto block select-none" xmlns="http://www.w3.org/2000/svg">
  <defs>
    ${mk('slate', SCI_PALETTE.ink)}
    ${mk('muted', SCI_PALETTE.muted)}
    ${mk('blue', SCI_PALETTE.blue)}
    ${mk('rose', SCI_PALETTE.rose)}
    ${mk('emerald', SCI_PALETTE.emerald)}
    ${mk('teal', SCI_PALETTE.teal)}
    ${mk('amber', SCI_PALETTE.amber)}
    ${mk('violet', SCI_PALETTE.violet)}
    <linearGradient id="${uid}-grad-pole-n" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#ffe4e6"/>
      <stop offset="100%" stop-color="#fecdd3"/>
    </linearGradient>
    <linearGradient id="${uid}-grad-pole-s" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#dbeafe"/>
      <stop offset="100%" stop-color="#bfdbfe"/>
    </linearGradient>
    <linearGradient id="${uid}-grad-metal" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#f8fafc"/>
      <stop offset="50%" stop-color="#cbd5e1"/>
      <stop offset="100%" stop-color="#e2e8f0"/>
    </linearGradient>
    <linearGradient id="${uid}-grad-copper" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#fef3c7"/>
      <stop offset="50%" stop-color="#fde68a"/>
      <stop offset="100%" stop-color="#f59e0b" stop-opacity="0.45"/>
    </linearGradient>
    <linearGradient id="${uid}-grad-gauss" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#eff6ff" stop-opacity="0.72"/>
      <stop offset="100%" stop-color="#dbeafe" stop-opacity="0.38"/>
    </linearGradient>
    <linearGradient id="${uid}-grad-gauss-amber" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#fffbeb" stop-opacity="0.72"/>
      <stop offset="100%" stop-color="#fef3c7" stop-opacity="0.4"/>
    </linearGradient>
    <linearGradient id="${uid}-grad-sheet" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#ffe4e6" stop-opacity="0.82"/>
      <stop offset="100%" stop-color="#fecdd3" stop-opacity="0.62"/>
    </linearGradient>
    <linearGradient id="${uid}-grad-dielectric" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#ecfdf5"/>
      <stop offset="100%" stop-color="#d1fae5"/>
    </linearGradient>
    <linearGradient id="${uid}-grad-area-blue" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#2563eb" stop-opacity="0.18"/>
      <stop offset="100%" stop-color="#2563eb" stop-opacity="0.02"/>
    </linearGradient>
  </defs>
  <rect width="${w}" height="${h}" rx="12" fill="#ffffff"/>
  ${body}
</svg>`;
}

/**
 * Estimates display character count after stripping markup / vector accents / braces
 * so white pill backgrounds fit around labels without overflowing.
 */
function visibleLabelLen(label: string): number {
  return label
    .replace(/<[^>]+>/g, '')
    .replace(/[\u20D7\u0302{}]/g, '')
    .replace(/[_^]/g, '').length;
}

/** Rounded white backing pill + crisp scientific text label. */
export function sciPill(
  x: number,
  y: number,
  label: string,
  opts: {
    color?: string;
    bg?: string;
    border?: string;
    anchor?: 'start' | 'middle' | 'end';
    fontSize?: number;
    fontFamily?: string;
    fontStyle?: 'normal' | 'italic';
    fontWeight?: number | string;
    w?: number;
    h?: number;
    padX?: number;
  } = {}
): string {
  const color = opts.color || SCI_PALETTE.ink;
  const bg = opts.bg || '#ffffff';
  const border = opts.border || '#e2e8f0';
  const anchor = opts.anchor || 'middle';
  const fs = opts.fontSize || 12.5;
  const ff = opts.fontFamily || SCI_FONT_SANS;
  const fw = opts.fontWeight ?? 600;
  const fst = opts.fontStyle ? ` font-style="${opts.fontStyle}"` : '';
  const padX = opts.padX ?? 9;
  const estLen = visibleLabelLen(label);
  const w = opts.w || Math.round(estLen * (fs * 0.57) + padX * 2);
  const h = opts.h || Math.round(fs * 1.65 + 4);
  const rx = anchor === 'middle' ? x - w / 2 : anchor === 'end' ? x - w : x;
  const tx = anchor === 'middle' ? x : anchor === 'end' ? x - padX : x + padX;
  const ry = y - h / 2;

  return `<rect x="${rx.toFixed(1)}" y="${ry.toFixed(1)}" width="${w}" height="${h}" rx="5" fill="${bg}" fill-opacity="0.94" stroke="${border}" stroke-width="0.9"/><text x="${tx.toFixed(1)}" y="${(y + fs * 0.34).toFixed(1)}" text-anchor="${anchor}" font-family="${ff}" font-size="${fs}" font-weight="${fw}"${fst} fill="${color}">${label}</text>`;
}

/** Subtle dashed coordinate grid inside a plot rectangle. */
export function sciGrid(x0: number, yTop: number, x1: number, yBot: number, cols = 5, rows = 4): string {
  const out: string[] = [];
  for (let i = 1; i <= cols; i++) {
    const x = Math.round(x0 + ((x1 - x0) * i) / (cols + 1));
    out.push(`<line x1="${x}" y1="${yTop}" x2="${x}" y2="${yBot}" stroke="${SCI_PALETTE.grid}" stroke-width="1" stroke-dasharray="3 3"/>`);
  }
  for (let j = 1; j <= rows; j++) {
    const y = Math.round(yTop + ((yBot - yTop) * j) / (rows + 1));
    out.push(`<line x1="${x0}" y1="${y}" x2="${x1}" y2="${y}" stroke="${SCI_PALETTE.grid}" stroke-width="1" stroke-dasharray="3 3"/>`);
  }
  return out.join('');
}

/** Subtle panel frame + header pill for side-by-side figures. */
export function sciPanel(
  x: number,
  y: number,
  w: number,
  h: number,
  title: string,
  opts: { accent?: string; bg?: string; border?: string; titleW?: number } = {}
): string {
  const accent = opts.accent || SCI_PALETTE.ink;
  const bg = opts.bg || '#f8fafc';
  const border = opts.border || '#cbd5e1';
  const cx = Math.round(x + w / 2);
  return `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="10" fill="#ffffff" stroke="${border}" stroke-width="1.2"/>
  <rect x="${x}" y="${y}" width="${w}" height="32" rx="10" fill="${bg}"/>
  <rect x="${x}" y="${y + 22}" width="${w}" height="10" fill="${bg}"/>
  <line x1="${x}" y1="${y + 32}" x2="${x + w}" y2="${y + 32}" stroke="${border}" stroke-width="1"/>
  <text x="${cx}" y="${y + 21}" text-anchor="middle" font-family="${SCI_FONT_SANS}" font-size="12" font-weight="700" fill="${accent}">${title}</text>`;
}

/** Highlighted point node with translucent outer halo. */
export function sciDot(x: number, y: number, color: string, r = 4.2): string {
  return `<circle cx="${x}" cy="${y}" r="${r + 3.2}" fill="${color}" fill-opacity="0.16"/><circle cx="${x}" cy="${y}" r="${r}" fill="${color}" stroke="#ffffff" stroke-width="1.5"/>`;
}

/** Point charge node (+ / -) with soft aura and clean symbol. */
export function sciCharge(
  x: number,
  y: number,
  sign: '+' | '−',
  opts: { r?: number; fill?: string; stroke?: string; textColor?: string } = {}
): string {
  const isPos = sign === '+';
  const r = opts.r ?? 12;
  const stroke = opts.stroke || (isPos ? SCI_PALETTE.rose : SCI_PALETTE.blue);
  const fill = opts.fill || (isPos ? '#ffe4e6' : '#dbeafe');
  const tc = opts.textColor || (isPos ? SCI_PALETTE.roseDark : SCI_PALETTE.blueDark);
  return `<circle cx="${x}" cy="${y}" r="${r + 4}" fill="${stroke}" fill-opacity="0.12"/><circle cx="${x}" cy="${y}" r="${r}" fill="${fill}" stroke="${stroke}" stroke-width="2"/><text x="${x}" y="${y + 4.5}" text-anchor="middle" font-family="${SCI_FONT_SANS}" font-size="14" font-weight="800" fill="${tc}">${sign}</text>`;
}

/** Magnetic field vector pointing INTO page (⊗). */
export function sciCrossB(x: number, y: number, r = 10, color: string = SCI_PALETTE.blue): string {
  const d = (r * 0.55).toFixed(1);
  return `<circle cx="${x}" cy="${y}" r="${r}" fill="#eff6ff" stroke="${color}" stroke-width="1.7"/><line x1="${x - +d}" y1="${y - +d}" x2="${x + +d}" y2="${y + +d}" stroke="${color}" stroke-width="1.7" stroke-linecap="round"/><line x1="${x + +d}" y1="${y - +d}" x2="${x - +d}" y2="${y + +d}" stroke="${color}" stroke-width="1.7" stroke-linecap="round"/>`;
}

/** Magnetic field vector pointing OUT OF page (⊙). */
export function sciDotB(x: number, y: number, r = 10, color: string = SCI_PALETTE.rose): string {
  return `<circle cx="${x}" cy="${y}" r="${r}" fill="#fff1f2" stroke="${color}" stroke-width="1.7"/><circle cx="${x}" cy="${y}" r="${Math.max(2.6, r * 0.28).toFixed(1)}" fill="${color}"/>`;
}

/**
 * Generates an accurate IEEE/NCERT zigzag resistor path along ANY line segment (x1,y1)->(x2,y2),
 * keeping straight lead wires at start and end of length `leadFraction` or fixed `bodyLen`.
 */
export function sciResistorPath(
  x1: number,
  y1: number,
  x2: number,
  y2: number,
  opts: { bodyLen?: number; peaks?: number; amp?: number; stroke?: string; strokeWidth?: number } = {}
): string {
  const dx = x2 - x1;
  const dy = y2 - y1;
  const dist = Math.hypot(dx, dy);
  if (dist < 12) return '';
  const ux = dx / dist;
  const uy = dy / dist;
  const nx = -uy;
  const ny = ux;
  const bodyLen = Math.min(opts.bodyLen ?? 64, dist * 0.65);
  const peaks = opts.peaks ?? 6;
  const amp = opts.amp ?? 7.5;
  const startOffset = (dist - bodyLen) / 2;
  const step = bodyLen / (peaks + 1);

  const pts: string[] = [`M ${x1.toFixed(1)} ${y1.toFixed(1)}`];
  const sx = x1 + ux * startOffset;
  const sy = y1 + uy * startOffset;
  pts.push(`L ${sx.toFixed(1)} ${sy.toFixed(1)}`);

  for (let i = 1; i <= peaks; i++) {
    const s = startOffset + step * (i - 0.5);
    const side = i % 2 === 1 ? amp : -amp;
    const px = x1 + ux * s + nx * side;
    const py = y1 + uy * s + ny * side;
    pts.push(`L ${px.toFixed(1)} ${py.toFixed(1)}`);
  }

  const ex = x1 + ux * (startOffset + bodyLen);
  const ey = y1 + uy * (startOffset + bodyLen);
  pts.push(`L ${ex.toFixed(1)} ${ey.toFixed(1)}`);
  pts.push(`L ${x2.toFixed(1)} ${y2.toFixed(1)}`);

  return `<path d="${pts.join(' ')}" fill="none" stroke="${opts.stroke || SCI_PALETTE.ink}" stroke-width="${opts.strokeWidth ?? 2}" stroke-linecap="round" stroke-linejoin="round"/>`;
}

/** Clean standard DC cell symbol (long + plate and short thick - plate) centered at (cx, cy). */
export function sciBatteryCell(
  cx: number,
  cy: number,
  opts: { posOnLeft?: boolean; height?: number; gap?: number } = {}
): string {
  const posOnLeft = opts.posOnLeft ?? true;
  const h = opts.height ?? 34;
  const gap = opts.gap ?? 9;
  const lx = cx - gap / 2;
  const rx = cx + gap / 2;
  const longX = posOnLeft ? lx : rx;
  const shortX = posOnLeft ? rx : lx;
  return `<line x1="${longX}" y1="${cy - h / 2}" x2="${longX}" y2="${cy + h / 2}" stroke="${SCI_PALETTE.rose}" stroke-width="2.4" stroke-linecap="round"/><line x1="${shortX}" y1="${cy - h * 0.28}" x2="${shortX}" y2="${cy + h * 0.28}" stroke="${SCI_PALETTE.ink}" stroke-width="4" stroke-linecap="round"/>`;
}
