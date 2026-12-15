import React, { useEffect, useId, useMemo, useState } from 'react';
import type { CurriculumClass } from '../components/ExploreHub';
import {
  RAY_OPTICS_QUESTIONS,
  RAY_OPTICS_STORAGE_KEY,
  RayOpticsCheckField,
} from '../data/rayOpticsPracticeData';
import { trackEvent } from '../utils/analytics';

interface RayOpticsPracticePageProps {
  initialQuestionNumber?: number | null;
  onNavigateExplore: () => void;
  onNavigateStudy: (
    classLevel: CurriculumClass,
    chapterNum?: number,
    category?: string,
    entryId?: string,
  ) => void;
  onQuestionChange?: (questionNumber: number) => void;
}

type Q6SliceMode = 'intact' | 'vLeft' | 'vRight' | 'horiz';

interface SimParamsState {
  q1: { muG: number; muL: number; R: number };
  q2: { muL: number; u: number; exploded: boolean };
  q3: { u1: number; d1: number; d2: number };
  q4: { iDeg: number; A: number; inWater: boolean };
  q5: { iDeg: number; mu: number; A: number };
  q6: { R1: number; R2: number; mu: number; mode: Q6SliceMode };
  q7: { f1: number; f2: number; u: number };
  q8: { u1: number; d: number };
  q9: { A: number; iDeg: number };
  q10: { A: number; iDeg: number };
}

interface PersistedPracticeProgress {
  verified: boolean[];
  userInputs: Array<Record<string, string>>;
}

interface CheckFeedbackItem {
  key: string;
  labelHtml: string;
  unit: string;
  status: 'empty' | 'ok' | 'wrong';
  val?: number;
}

interface ReadoutItem {
  labelHtml: string;
  value: string;
  toneClass: string;
}

interface PresetItem {
  label: string;
  active: boolean;
  onClick: () => void;
}

interface SliderItem {
  id: string;
  labelHtml: string;
  min: number;
  max: number;
  step: number;
  value: number;
  unit: string;
  onChange: (val: number) => void;
}

interface SvgPalette {
  canvasBg: string;
  cardBg: string;
  cardBorder: string;
  ink: string;
  textMuted: string;
  textSubtle: string;
  axis: string;
  blue: string;
  blueStrong: string;
  skyText: string;
  emerald: string;
  emeraldText: string;
  amber: string;
  amberText: string;
  red: string;
  slateText: string;
  glassStroke: string;
  glassStop1: string;
  glassStop2: string;
  liquidStop1: string;
  liquidStop2: string;
  removedFill: string;
  removedStroke: string;
  concaveDivFill: string;
  dotHighlightStroke: string;
  tankAir: string;
  tankWater: string;
  tankInvisible: string;
  tankDenser: string;
  tankStrokeAir: string;
  tankStrokeFluid: string;
  infoCardBg: string;
  infoCardBorder: string;
  badgeNormalBg: string;
  badgeNormalStroke: string;
  badgeNormalText: string;
  badgeTirBg: string;
  badgeTirStroke: string;
  badgeTirText: string;
  badgeGrazingBg: string;
  badgeGrazingStroke: string;
  badgeGrazingText: string;
  badgeMinBg: string;
  badgeMinStroke: string;
  badgeMinText: string;
}

const LIGHT_SVG_PALETTE: SvgPalette = {
  canvasBg: '#f8fafc',
  cardBg: '#ffffff',
  cardBorder: '#e2e8f0',
  ink: '#0f172a',
  textMuted: '#475569',
  textSubtle: '#64748b',
  axis: '#94a3b8',
  blue: '#2563eb',
  blueStrong: '#1d4ed8',
  skyText: '#0369a1',
  emerald: '#059669',
  emeraldText: '#047857',
  amber: '#d97706',
  amberText: '#b45309',
  red: '#dc2626',
  slateText: '#334155',
  glassStroke: '#0284c7',
  glassStop1: '#bae6fd',
  glassStop2: '#7dd3fc',
  liquidStop1: '#fef3c7',
  liquidStop2: '#fde68a',
  removedFill: '#f1f5f9',
  removedStroke: '#cbd5e1',
  concaveDivFill: '#fef3c7',
  dotHighlightStroke: '#ffffff',
  tankAir: '#f8fafc',
  tankWater: '#e0f2fe',
  tankInvisible: '#ecfdf5',
  tankDenser: '#fef3c7',
  tankStrokeAir: '#cbd5e1',
  tankStrokeFluid: '#93c5fd',
  infoCardBg: '#ffffff',
  infoCardBorder: '#e2e8f0',
  badgeNormalBg: '#eff6ff',
  badgeNormalStroke: '#93c5fd',
  badgeNormalText: '#1d4ed8',
  badgeTirBg: '#fef2f2',
  badgeTirStroke: '#fca5a5',
  badgeTirText: '#dc2626',
  badgeGrazingBg: '#fffbeb',
  badgeGrazingStroke: '#fcd34d',
  badgeGrazingText: '#b45309',
  badgeMinBg: '#ecfdf5',
  badgeMinStroke: '#6ee7b7',
  badgeMinText: '#047857',
};

const DARK_SVG_PALETTE: SvgPalette = {
  canvasBg: '#0b111e',
  cardBg: '#111827',
  cardBorder: '#1e293b',
  ink: '#f1f5f9',
  textMuted: '#cbd5e1',
  textSubtle: '#94a3b8',
  axis: '#475569',
  blue: '#38bdf8',
  blueStrong: '#60a5fa',
  skyText: '#7dd3fc',
  emerald: '#34d399',
  emeraldText: '#6ee7b7',
  amber: '#fbbf24',
  amberText: '#fcd34d',
  red: '#fb7185',
  slateText: '#e2e8f0',
  glassStroke: '#38bdf8',
  glassStop1: '#0284c7',
  glassStop2: '#0ea5e9',
  liquidStop1: '#f59e0b',
  liquidStop2: '#d97706',
  removedFill: '#1e293b',
  removedStroke: '#475569',
  concaveDivFill: 'rgba(245, 158, 11, 0.22)',
  dotHighlightStroke: '#0b111e',
  tankAir: '#0f172a',
  tankWater: 'rgba(14, 165, 233, 0.14)',
  tankInvisible: 'rgba(16, 185, 129, 0.14)',
  tankDenser: 'rgba(245, 158, 11, 0.14)',
  tankStrokeAir: '#334155',
  tankStrokeFluid: '#0284c7',
  infoCardBg: '#111827',
  infoCardBorder: '#334155',
  badgeNormalBg: 'rgba(56, 189, 248, 0.14)',
  badgeNormalStroke: 'rgba(56, 189, 248, 0.45)',
  badgeNormalText: '#7dd3fc',
  badgeTirBg: 'rgba(244, 63, 94, 0.16)',
  badgeTirStroke: 'rgba(251, 113, 133, 0.5)',
  badgeTirText: '#fda4af',
  badgeGrazingBg: 'rgba(245, 158, 11, 0.18)',
  badgeGrazingStroke: 'rgba(251, 191, 36, 0.5)',
  badgeGrazingText: '#fde68a',
  badgeMinBg: 'rgba(16, 185, 129, 0.16)',
  badgeMinStroke: 'rgba(52, 211, 153, 0.5)',
  badgeMinText: '#6ee7b7',
};

const DEFAULT_SIM_STATE: SimParamsState = {
  q1: { muG: 1.5, muL: 1.65, R: 20 },
  q2: { muL: 1.6, u: 40, exploded: false },
  q3: { u1: 30, d1: 5, d2: 10 },
  q4: { iDeg: 45, A: 60, inWater: false },
  q5: { iDeg: 48.6, mu: 1.5, A: 60 },
  q6: { R1: 15, R2: 30, mu: 1.5, mode: 'intact' },
  q7: { f1: 30, f2: -20, u: 30 },
  q8: { u1: 30, d: 45 },
  q9: { A: 60, iDeg: 60 },
  q10: { A: 60, iDeg: 50 },
};

const DEG = Math.PI / 180;
const RAD = 180 / Math.PI;
const TOTAL_QUESTIONS = RAY_OPTICS_QUESTIONS.length;

function createEmptyProgress(): PersistedPracticeProgress {
  return {
    verified: Array(TOTAL_QUESTIONS).fill(false),
    userInputs: Array.from({ length: TOTAL_QUESTIONS }, () => ({})),
  };
}

function loadPersistedProgress(): PersistedPracticeProgress {
  try {
    const raw = localStorage.getItem(RAY_OPTICS_STORAGE_KEY);
    if (!raw) return createEmptyProgress();
    const parsed = JSON.parse(raw) as Partial<PersistedPracticeProgress>;
    const verified = Array.from({ length: TOTAL_QUESTIONS }, (_, i) =>
      Boolean(Array.isArray(parsed.verified) ? parsed.verified[i] : false),
    );
    const userInputs = Array.from({ length: TOTAL_QUESTIONS }, (_, i) => {
      const item = Array.isArray(parsed.userInputs) ? parsed.userInputs[i] : null;
      if (!item || typeof item !== 'object') return {};
      const clean: Record<string, string> = {};
      for (const [k, v] of Object.entries(item)) {
        if (typeof v === 'string' || typeof v === 'number') {
          clean[k] = String(v);
        }
      }
      return clean;
    });
    return { verified, userInputs };
  } catch {
    return createEmptyProgress();
  }
}

function fmt(val: number, dec = 2): string {
  if (!Number.isFinite(val)) return '∞';
  const rounded = Number(val.toFixed(dec));
  return Object.is(rounded, -0) ? (0).toFixed(dec) : rounded.toFixed(dec);
}

function fmtSigned(val: number, dec = 2): string {
  if (!Number.isFinite(val)) return '∞';
  const s = fmt(val, dec);
  return val > 0 ? `+${s}` : s;
}

function MidArrow({
  x1,
  y1,
  x2,
  y2,
  color,
}: {
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  color: string;
}) {
  const mx = (x1 + x2) / 2;
  const my = (y1 + y2) / 2;
  const ang = Math.atan2(y2 - y1, x2 - x1);
  const len = 7;
  const a1 = ang - 2.55;
  const a2 = ang + 2.55;
  const d = `M ${(mx + len * Math.cos(a1)).toFixed(1)} ${(my + len * Math.sin(a1)).toFixed(1)} L ${mx.toFixed(1)} ${my.toFixed(1)} L ${(mx + len * Math.cos(a2)).toFixed(1)} ${(my + len * Math.sin(a2)).toFixed(1)}`;
  return (
    <path
      d={d}
      fill="none"
      stroke={color}
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  );
}

interface PrismTraceResult {
  valid: boolean;
  tir: boolean;
  grazing: boolean;
  r1: number;
  r2: number;
  ic: number;
  e: number;
  delta: number;
  dm: number;
  im: number;
}

function tracePrism(A_deg: number, muRel: number, i_deg: number): PrismTraceResult {
  const A = A_deg * DEG;
  const i = i_deg * DEG;
  const sinR1 = Math.sin(i) / muRel;
  if (Math.abs(sinR1) > 1) {
    return {
      valid: false,
      tir: true,
      grazing: false,
      r1: NaN,
      r2: NaN,
      ic: muRel > 1 ? Math.asin(1 / muRel) * RAD : 90,
      e: NaN,
      delta: NaN,
      dm: NaN,
      im: NaN,
    };
  }
  const r1 = Math.asin(sinR1);
  const r2 = A - r1;
  const ic = muRel > 1 ? Math.asin(1 / muRel) : Math.PI / 2;
  const sinE = muRel * Math.sin(r2);
  const tir = sinE > 1.0001 || r2 > ic + 1e-4;
  const e = tir ? NaN : Math.asin(Math.min(1, Math.max(-1, sinE)));
  const delta = tir ? NaN : i + e - A;

  const sinHalf = muRel * Math.sin(A / 2);
  const dm = sinHalf <= 1 ? (2 * Math.asin(sinHalf) - A) * RAD : NaN;
  const im = sinHalf <= 1 ? Math.asin(sinHalf) * RAD : NaN;

  return {
    valid: true,
    tir,
    grazing: !tir && Math.abs(e * RAD - 90) < 1.2,
    r1: r1 * RAD,
    r2: r2 * RAD,
    ic: ic * RAD,
    e: e * RAD,
    delta: delta * RAD,
    dm,
    im,
  };
}

function SharedSvgDefs({ uid, pal, isDark }: { uid: string; pal: SvgPalette; isDark: boolean }) {
  return (
    <defs>
      <marker id={`${uid}-arr-blue`} viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
        <path d="M 0 1.5 L 9 5 L 0 8.5 z" fill={pal.blue} />
      </marker>
      <marker id={`${uid}-arr-emerald`} viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
        <path d="M 0 1.5 L 9 5 L 0 8.5 z" fill={pal.emerald} />
      </marker>
      <marker id={`${uid}-arr-red`} viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
        <path d="M 0 1.5 L 9 5 L 0 8.5 z" fill={pal.red} />
      </marker>
      <marker id={`${uid}-arr-amber`} viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
        <path d="M 0 1.5 L 9 5 L 0 8.5 z" fill={pal.amber} />
      </marker>
      <marker id={`${uid}-arr-slate`} viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
        <path d="M 0 1.5 L 9 5 L 0 8.5 z" fill={isDark ? pal.ink : '#475569'} />
      </marker>
      <linearGradient id={`${uid}-glassGrad`} x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor={pal.glassStop1} stopOpacity={isDark ? 0.36 : 0.72} />
        <stop offset="100%" stopColor={pal.glassStop2} stopOpacity={isDark ? 0.2 : 0.48} />
      </linearGradient>
      <linearGradient id={`${uid}-liquidGrad`} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor={pal.liquidStop1} stopOpacity={isDark ? 0.32 : 0.65} />
        <stop offset="100%" stopColor={pal.liquidStop2} stopOpacity={isDark ? 0.2 : 0.45} />
      </linearGradient>
    </defs>
  );
}

function PrismRayDiagram({
  uid,
  pal,
  cx,
  topY,
  height,
  A_deg,
  muRel,
  i_deg,
  inWater,
  res,
}: {
  uid: string;
  pal: SvgPalette;
  cx: number;
  topY: number;
  height: number;
  A_deg: number;
  muRel: number;
  i_deg: number;
  inWater: boolean;
  res: PrismTraceResult;
}) {
  const halfA = (A_deg / 2) * DEG;
  const halfBase = height * Math.tan(halfA);
  const ax = cx;
  const ay = topY;
  const bx = cx - halfBase;
  const by = topY + height;
  const cxR = cx + halfBase;
  const cyR = topY + height;

  const ldx = bx - ax;
  const ldy = by - ay;
  const n1x = -Math.cos(halfA);
  const n1y = -Math.sin(halfA);

  const px = ax + 0.48 * ldx;
  const py = ay + 0.48 * ldy;

  const n1Ang = Math.atan2(n1y, n1x);
  const incFromAng = n1Ang - i_deg * DEG;
  const rayLen = 105;
  const xIn = px + rayLen * Math.cos(incFromAng);
  const yIn = py + rayLen * Math.sin(incFromAng);

  const r1Rad = res.r1 * DEG;
  const insideAng = n1Ang + Math.PI - r1Rad;
  const idx = Math.cos(insideAng);
  const idy = Math.sin(insideAng);

  const rdx = cxR - ax;
  const rdy = cyR - ay;
  const det = idx * -rdy - idy * -rdx;
  const safeDet = Math.abs(det) < 1e-6 ? 1e-6 : det;
  const tHit = ((ax - px) * -rdy - (ay - py) * -rdx) / safeDet;
  const qx = px + tHit * idx;
  const qy = py + tHit * idy;

  const n2x = Math.cos(halfA);
  const n2y = -Math.sin(halfA);
  const n2Ang = Math.atan2(n2y, n2x);

  const isMin = !res.tir && Number.isFinite(res.im) && Math.abs(i_deg - res.im) < 0.7;
  const innerCol = res.tir ? pal.red : isMin ? pal.emerald : pal.blue;

  let outSegment: React.ReactNode = null;
  if (res.tir) {
    const in2x = -n2x;
    const in2y = -n2y;
    const dot = idx * in2x + idy * in2y;
    const refx = idx - 2 * dot * in2x;
    const refy = idy - 2 * dot * in2y;
    const safeRefY = Math.abs(refy) < 1e-4 ? (refy >= 0 ? 1e-4 : -1e-4) : refy;
    const tBase = (by - qy) / safeRefY;
    const dist = Math.max(20, Math.min(tBase > 0 ? tBase : 140, 140));
    const rx = qx + dist * refx;
    const ry = qy + dist * refy;
    outSegment = (
      <>
        <line x1={qx.toFixed(1)} y1={qy.toFixed(1)} x2={rx.toFixed(1)} y2={ry.toFixed(1)} stroke={pal.red} strokeWidth={2.4} />
        <MidArrow x1={qx} y1={qy} x2={rx} y2={ry} color={pal.red} />
        <text x={(qx + 14).toFixed(1)} y={(qy - 10).toFixed(1)} className="svg-label" fontSize={11} fontWeight={700} fill={pal.red}>
          TIR! (r₂ &gt; i<tspan dy="3" fontSize="8.5">c</tspan><tspan dy="-3">)</tspan>
        </text>
      </>
    );
  } else {
    const outAng = n2Ang + res.e * DEG;
    const xOut = qx + rayLen * Math.cos(outAng);
    const yOut = qy + rayLen * Math.sin(outAng);
    const outCol = res.grazing ? pal.amber : isMin ? pal.emerald : pal.blue;

    const incDirX = (px - xIn) / rayLen;
    const incDirY = (py - yIn) / rayLen;
    const extX = px + 140 * incDirX;
    const extY = py + 140 * incDirY;
    const backX = qx - 85 * Math.cos(outAng);
    const backY = qy - 85 * Math.sin(outAng);

    outSegment = (
      <>
        <line x1={px.toFixed(1)} y1={py.toFixed(1)} x2={extX.toFixed(1)} y2={extY.toFixed(1)} stroke={pal.axis} strokeWidth={1.2} strokeDasharray="4,4" />
        <line x1={qx.toFixed(1)} y1={qy.toFixed(1)} x2={backX.toFixed(1)} y2={backY.toFixed(1)} stroke={pal.axis} strokeWidth={1.2} strokeDasharray="4,4" />
        <line x1={qx.toFixed(1)} y1={qy.toFixed(1)} x2={xOut.toFixed(1)} y2={yOut.toFixed(1)} stroke={outCol} strokeWidth={2.4} />
        <MidArrow x1={qx} y1={qy} x2={xOut} y2={yOut} color={outCol} />
      </>
    );
  }

  return (
    <g>
      {inWater && (
        <>
          <rect x={14} y={16} width={360} height={334} rx={10} fill={pal.tankWater} stroke={pal.tankStrokeFluid} strokeWidth={1.2} />
          <text x={26} y={36} className="svg-label" fontSize={11} fontWeight={600} fill={pal.skyText}>
            Immersed in Water (μ<tspan dy="3" fontSize="8.5">w</tspan><tspan dy="-3"> = 1.33)</tspan>
          </text>
        </>
      )}

      {/* Prism Body */}
      <polygon
        points={`${ax},${ay} ${bx.toFixed(1)},${by} ${cxR.toFixed(1)},${cyR}`}
        fill={`url(#${uid}-glassGrad)`}
        stroke={pal.glassStroke}
        strokeWidth={2.2}
      />
      <text x={ax} y={ay - 10} textAnchor="middle" className="svg-label" fontSize={12} fontWeight={700} fill={pal.skyText}>
        A = {A_deg}°
      </text>
      <text x={(bx - 12).toFixed(1)} y={by + 14} className="svg-label" fontSize={12} fontWeight={600} fill={pal.textMuted}>
        B
      </text>
      <text x={(cxR + 4).toFixed(1)} y={cyR + 14} className="svg-label" fontSize={12} fontWeight={600} fill={pal.textMuted}>
        C
      </text>

      {/* Normals N1 and N2 */}
      <line
        x1={(px + 42 * n1x).toFixed(1)}
        y1={(py + 42 * n1y).toFixed(1)}
        x2={(px - 42 * n1x).toFixed(1)}
        y2={(py - 42 * n1y).toFixed(1)}
        stroke={pal.textSubtle}
        strokeWidth={1.2}
        strokeDasharray="3,3"
      />
      <line
        x1={(qx + 42 * n2x).toFixed(1)}
        y1={(qy + 42 * n2y).toFixed(1)}
        x2={(qx - 42 * n2x).toFixed(1)}
        y2={(qy - 42 * n2y).toFixed(1)}
        stroke={pal.textSubtle}
        strokeWidth={1.2}
        strokeDasharray="3,3"
      />

      {/* Incident Ray */}
      <line x1={xIn.toFixed(1)} y1={yIn.toFixed(1)} x2={px.toFixed(1)} y2={py.toFixed(1)} stroke={pal.blue} strokeWidth={2.4} />
      <MidArrow x1={xIn} y1={yIn} x2={px} y2={py} color={pal.blue} />

      {/* Internal Ray PQ */}
      <line x1={px.toFixed(1)} y1={py.toFixed(1)} x2={qx.toFixed(1)} y2={qy.toFixed(1)} stroke={innerCol} strokeWidth={2.4} />
      <MidArrow x1={px} y1={py} x2={qx} y2={qy} color={innerCol} />

      {outSegment}

      <circle cx={px.toFixed(1)} cy={py.toFixed(1)} r={3} fill={pal.ink} />
      <circle cx={qx.toFixed(1)} cy={qy.toFixed(1)} r={3} fill={pal.ink} />

      {isMin && (
        <text x={cx} y={by - 12} textAnchor="middle" className="svg-label" fontSize={11} fontWeight={700} fill={pal.emerald}>
          Ray parallel to base BC (δ = δ<tspan dy="3" fontSize="8.5">m</tspan><tspan dy="-3">)</tspan>
        </text>
      )}
    </g>
  );
}

export const RayOpticsPracticePage: React.FC<RayOpticsPracticePageProps> = ({
  initialQuestionNumber = null,
  onNavigateExplore,
  onNavigateStudy,
  onQuestionChange,
}) => {
  const uid = useId().replace(/:/g, '');
  const [isDark, setIsDark] = useState<boolean>(() =>
    typeof document !== 'undefined' ? document.documentElement.classList.contains('dark') : false,
  );

  useEffect(() => {
    if (typeof document === 'undefined' || typeof MutationObserver === 'undefined') return;
    const sync = () => setIsDark(document.documentElement.classList.contains('dark'));
    sync();
    const obs = new MutationObserver(sync);
    obs.observe(document.documentElement, { attributes: true, attributeFilter: ['class'] });
    return () => obs.disconnect();
  }, []);

  const pal = isDark ? DARK_SVG_PALETTE : LIGHT_SVG_PALETTE;

  const [activeQ, setActiveQ] = useState<number>(() => {
    if (
      typeof initialQuestionNumber === 'number' &&
      Number.isInteger(initialQuestionNumber) &&
      initialQuestionNumber >= 1 &&
      initialQuestionNumber <= TOTAL_QUESTIONS
    ) {
      return initialQuestionNumber - 1;
    }
    return 0;
  });

  const [progress, setProgress] = useState<PersistedPracticeProgress>(() => loadPersistedProgress());
  const [solutionOpen, setSolutionOpen] = useState<boolean[]>(() => Array(TOTAL_QUESTIONS).fill(false));
  const [sim, setSim] = useState<SimParamsState>(DEFAULT_SIM_STATE);
  const [checkFeedbackByQ, setCheckFeedbackByQ] = useState<Record<number, CheckFeedbackItem[] | undefined>>({});

  // Persist verified status and inputs cleanly in localStorage
  useEffect(() => {
    try {
      localStorage.setItem(RAY_OPTICS_STORAGE_KEY, JSON.stringify(progress));
    } catch {
      // Ignore storage quota or private browsing errors
    }
  }, [progress]);

  // Sync deep-link ?q=1..10 when URL query changes
  useEffect(() => {
    if (
      typeof initialQuestionNumber === 'number' &&
      Number.isInteger(initialQuestionNumber) &&
      initialQuestionNumber >= 1 &&
      initialQuestionNumber <= TOTAL_QUESTIONS
    ) {
      const targetIdx = initialQuestionNumber - 1;
      setActiveQ(targetIdx);
      window.scrollTo({ top: 0 });
    }
  }, [initialQuestionNumber]);

  const currentQuestion = RAY_OPTICS_QUESTIONS[activeQ] ?? RAY_OPTICS_QUESTIONS[0];
  const verifiedCount = progress.verified.filter(Boolean).length;
  const isCurrentVerified = Boolean(progress.verified[activeQ]);
  const isCurrentSolutionOpen = Boolean(solutionOpen[activeQ]);
  const currentInputs = progress.userInputs[activeQ] || {};
  const currentFeedback = checkFeedbackByQ[activeQ];

  const selectQuestion = (idx: number) => {
    const clamped = Math.max(0, Math.min(TOTAL_QUESTIONS - 1, idx));
    setActiveQ(clamped);
    onQuestionChange?.(clamped + 1);
  };

  const handleResetProgress = () => {
    const fresh = createEmptyProgress();
    setProgress(fresh);
    setCheckFeedbackByQ({});
    try {
      localStorage.removeItem(RAY_OPTICS_STORAGE_KEY);
    } catch {
      // ignore
    }
    trackEvent('ray_optics_practice_reset');
  };

  const handleInputChange = (key: string, value: string) => {
    setProgress((prev) => {
      const nextInputs = prev.userInputs.map((entry, idx) =>
        idx === activeQ ? { ...entry, [key]: value } : entry,
      );
      return { ...prev, userInputs: nextInputs };
    });
  };

  const handleVerifySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    let allCorrect = true;
    const items: CheckFeedbackItem[] = currentQuestion.checks.map((c: RayOpticsCheckField) => {
      const raw = currentInputs[c.key];
      const val = parseFloat(raw);
      if (raw === undefined || raw.trim() === '' || Number.isNaN(val)) {
        allCorrect = false;
        return { key: c.key, labelHtml: c.labelHtml, unit: c.unit, status: 'empty' };
      }
      const ok = Math.abs(val - c.expected) <= c.tol;
      if (!ok) allCorrect = false;
      return {
        key: c.key,
        labelHtml: c.labelHtml,
        unit: c.unit,
        status: ok ? 'ok' : 'wrong',
        val,
      };
    });

    setProgress((prev) => {
      const nextVerified = prev.verified.map((v, i) => (i === activeQ ? allCorrect : v));
      return { ...prev, verified: nextVerified };
    });
    setCheckFeedbackByQ((prev) => ({ ...prev, [activeQ]: items }));

    trackEvent('ray_optics_practice_verify', {
      question: currentQuestion.questionNumber,
      all_correct: allCorrect,
    });
  };

  const handleResetCurrentSim = () => {
    setSim((prev) => {
      if (activeQ === 0) return { ...prev, q1: { ...DEFAULT_SIM_STATE.q1 } };
      if (activeQ === 1) return { ...prev, q2: { ...DEFAULT_SIM_STATE.q2 } };
      if (activeQ === 2) return { ...prev, q3: { ...DEFAULT_SIM_STATE.q3 } };
      if (activeQ === 3) return { ...prev, q4: { ...DEFAULT_SIM_STATE.q4 } };
      if (activeQ === 4) return { ...prev, q5: { ...DEFAULT_SIM_STATE.q5 } };
      if (activeQ === 5) return { ...prev, q6: { ...DEFAULT_SIM_STATE.q6 } };
      if (activeQ === 6) return { ...prev, q7: { ...DEFAULT_SIM_STATE.q7 } };
      if (activeQ === 7) return { ...prev, q8: { ...DEFAULT_SIM_STATE.q8 } };
      if (activeQ === 8) return { ...prev, q9: { ...DEFAULT_SIM_STATE.q9 } };
      return { ...prev, q10: { ...DEFAULT_SIM_STATE.q10 } };
    });
  };

  // Compute active SVG scene, readouts, presets, and sliders for the active question (Q1..Q10)
  const activeSimView = useMemo<{
    svgContent: React.ReactNode;
    readouts: ReadoutItem[];
    presets: PresetItem[];
    sliders: SliderItem[];
  }>(() => {
    if (activeQ === 0) {
      const { muG, muL, R } = sim.q1;
      const invF = (muG / muL - 1) * (2 / R);
      const f = Math.abs(invF) < 1e-6 ? Infinity : 1 / invF;
      const powerD = invF * 100;
      const nature = !Number.isFinite(f)
        ? 'Plane Plate (Invisible)'
        : f > 0
        ? 'Converging (Convex)'
        : 'Diverging (Concave)';
      const natureTone = !Number.isFinite(f)
        ? 'text-slate-700 dark:text-slate-300'
        : f > 0
        ? 'text-emerald-700 dark:text-emerald-400'
        : 'text-amber-700 dark:text-amber-400';

      const cx = 340;
      const cy = 185;
      const pxPerCm = 2.0;
      const tankFill =
        muL <= 1.02
          ? pal.tankAir
          : muL < muG
          ? pal.tankWater
          : Math.abs(muL - muG) < 0.005
          ? pal.tankInvisible
          : pal.tankDenser;
      const tankStroke = muL <= 1.02 ? pal.tankStrokeAir : pal.tankStrokeFluid;
      const rayColor = !Number.isFinite(f) ? pal.textSubtle : f > 0 ? pal.blue : pal.amber;
      const rayYs = [-72, -38, 38, 72];
      const lensBulge = Math.max(14, Math.min(34, 480 / R));
      const clipId = `${uid}-tankClip`;

      const fx = Number.isFinite(f) ? cx + f * pxPerCm : NaN;
      const focusCol = f > 0 ? pal.emerald : pal.amber;

      return {
        svgContent: (
          <>
            <SharedSvgDefs uid={uid} pal={pal} isDark={isDark} />
            <clipPath id={clipId}>
              <rect x={30} y={64} width={620} height={270} rx={6} />
            </clipPath>

            <rect x={28} y={34} width={624} height={302} rx={10} fill={tankFill} stroke={tankStroke} strokeWidth={1.5} />
            <text x={44} y={56} className="svg-label" fontSize={12} fontWeight={600} fill={pal.textMuted}>
              Surrounding Medium: μₗ = {fmt(muL, 2)}{' '}
              {muL <= 1.01 ? '(Air)' : Math.abs(muL - 1.33) < 0.01 ? '(Water)' : ''}
            </text>
            <text x={636} y={56} textAnchor="end" className="svg-label" fontSize={12} fontWeight={600} fill={pal.skyText}>
              Glass Lens: μ<tspan dy="3" fontSize="9">g</tspan>
              <tspan dy="-3">
                {' '}
                = {fmt(muG, 2)}, R = {R} cm
              </tspan>
            </text>

            <line x1={35} y1={cy} x2={645} y2={cy} stroke={pal.axis} strokeWidth={1.2} strokeDasharray="6,4" />
            <text x={44} y={cy - 6} className="svg-label" fontSize={11} fill={pal.textSubtle}>
              Principal Axis
            </text>

            <g clipPath={`url(#${clipId})`}>
              {rayYs.map((dy) => {
                const y0 = cy + dy;
                if (!Number.isFinite(f)) {
                  return (
                    <g key={dy}>
                      <line x1={40} y1={y0} x2={cx} y2={y0} stroke={pal.blue} strokeWidth={2} />
                      <MidArrow x1={40} y1={y0} x2={cx} y2={y0} color={pal.blue} />
                      <line x1={cx} y1={y0} x2={640} y2={y0} stroke={rayColor} strokeWidth={2} />
                      <MidArrow x1={cx} y1={y0} x2={640} y2={y0} color={rayColor} />
                    </g>
                  );
                }
                if (f > 0) {
                  const slope = (cy - y0) / (fx - cx);
                  const xEnd = 640;
                  const yEnd = y0 + slope * (xEnd - cx);
                  const arrowEndX = Math.min(fx, 560);
                  const arrowEndY = y0 + slope * (arrowEndX - cx);
                  return (
                    <g key={dy}>
                      <line x1={40} y1={y0} x2={cx} y2={y0} stroke={pal.blue} strokeWidth={2} />
                      <MidArrow x1={40} y1={y0} x2={cx} y2={y0} color={pal.blue} />
                      <line x1={cx} y1={y0} x2={xEnd} y2={Number(yEnd.toFixed(1))} stroke={rayColor} strokeWidth={2} />
                      <MidArrow x1={cx} y1={y0} x2={arrowEndX} y2={arrowEndY} color={rayColor} />
                    </g>
                  );
                }
                const slope = (y0 - cy) / (cx - fx);
                const xEnd = 640;
                const yEnd = y0 + slope * (xEnd - cx);
                const fxClamped = Math.max(45, fx);
                const fyClamped = y0 - slope * (cx - fxClamped);
                return (
                  <g key={dy}>
                    <line x1={40} y1={y0} x2={cx} y2={y0} stroke={pal.blue} strokeWidth={2} />
                    <MidArrow x1={40} y1={y0} x2={cx} y2={y0} color={pal.blue} />
                    <line x1={cx} y1={y0} x2={xEnd} y2={Number(yEnd.toFixed(1))} stroke={rayColor} strokeWidth={2} />
                    <MidArrow x1={cx} y1={y0} x2={540} y2={y0 + slope * (540 - cx)} color={rayColor} />
                    <line
                      x1={cx}
                      y1={y0}
                      x2={Number(fxClamped.toFixed(1))}
                      y2={Number(fyClamped.toFixed(1))}
                      stroke={rayColor}
                      strokeWidth={1.5}
                      strokeDasharray="5,4"
                      opacity={0.8}
                    />
                  </g>
                );
              })}
            </g>

            <path
              d={`M ${cx} ${cy - 98} Q ${cx + lensBulge} ${cy} ${cx} ${cy + 98} Q ${cx - lensBulge} ${cy} ${cx} ${cy - 98} Z`}
              fill={`url(#${uid}-glassGrad)`}
              stroke={pal.glassStroke}
              strokeWidth={2}
            />
            <circle cx={cx} cy={cy} r={3} fill={pal.ink} />
            <text x={cx} y={cy - 106} textAnchor="middle" className="svg-label" fontSize={12} fontWeight={700} fill={pal.skyText}>
              L (R₁=+{R}, R₂=−{R})
            </text>
            <text x={cx + 8} y={cy + 16} className="svg-math" fontSize={12} fill={pal.slateText}>
              O
            </text>

            {Number.isFinite(f) &&
              (fx >= 45 && fx <= 645 ? (
                <>
                  <circle cx={Number(fx.toFixed(1))} cy={cy} r={5} fill={focusCol} />
                  <text x={Number(fx.toFixed(1))} y={cy + 22} textAnchor="middle" className="svg-label" fontSize={12} fontWeight={700} fill={focusCol}>
                    F ({fmtSigned(f, 1)} cm)
                  </text>
                </>
              ) : (
                <text x={f > 0 ? 620 : 60} y={cy + 22} textAnchor={f > 0 ? 'end' : 'start'} className="svg-label" fontSize={11} fontWeight={700} fill={focusCol}>
                  F at {fmtSigned(f, 1)} cm →
                </text>
              ))}
          </>
        ),
        readouts: [
          {
            labelHtml: 'Focal Length (f<sub>l</sub>)',
            value: Number.isFinite(f) ? `${fmtSigned(f, 1)} cm` : '∞ (Flat)',
            toneClass: 'text-slate-900 dark:text-slate-100',
          },
          {
            labelHtml: 'Optical Power (P)',
            value: `${fmtSigned(powerD, 2)} D`,
            toneClass: 'text-slate-900 dark:text-slate-100',
          },
          {
            labelHtml: 'Relative Index (μ<sub>g</sub>/μ<sub>l</sub>)',
            value: fmt(muG / muL, 3),
            toneClass: 'text-slate-900 dark:text-slate-100',
          },
          {
            labelHtml: 'Lens Nature',
            value: nature,
            toneClass: natureTone,
          },
        ],
        presets: [
          {
            label: 'Air (μₗ = 1.00)',
            active: Math.abs(muL - 1.0) < 0.005,
            onClick: () => setSim((p) => ({ ...p, q1: { ...p.q1, muL: 1.0 } })),
          },
          {
            label: 'Water (μₗ = 1.33)',
            active: Math.abs(muL - 1.33) < 0.005,
            onClick: () => setSim((p) => ({ ...p, q1: { ...p.q1, muL: 1.33 } })),
          },
          {
            label: 'Invisible (μₗ = 1.50)',
            active: Math.abs(muL - 1.5) < 0.005,
            onClick: () => setSim((p) => ({ ...p, q1: { ...p.q1, muL: 1.5 } })),
          },
          {
            label: 'Question (μₗ = 1.65)',
            active: Math.abs(muL - 1.65) < 0.005,
            onClick: () => setSim((p) => ({ ...p, q1: { ...p.q1, muL: 1.65 } })),
          },
        ],
        sliders: [
          {
            id: 'q1-mul',
            labelHtml: 'Liquid Refractive Index μₗ',
            min: 1.0,
            max: 1.8,
            step: 0.01,
            value: muL,
            unit: '',
            onChange: (v) => setSim((p) => ({ ...p, q1: { ...p.q1, muL: v } })),
          },
          {
            id: 'q1-mug',
            labelHtml: 'Glass Refractive Index μ<sub>g</sub>',
            min: 1.4,
            max: 1.7,
            step: 0.01,
            value: muG,
            unit: '',
            onChange: (v) => setSim((p) => ({ ...p, q1: { ...p.q1, muG: v } })),
          },
          {
            id: 'q1-R',
            labelHtml: 'Radius of Curvature R',
            min: 10,
            max: 35,
            step: 1,
            value: R,
            unit: ' cm',
            onChange: (v) => setSim((p) => ({ ...p, q1: { ...p.q1, R: v } })),
          },
        ],
      };
    }

    if (activeQ === 1) {
      const { muL, u, exploded } = sim.q2;
      const R = 20;
      const fGlass = 20;
      const invFl = (muL - 1) * (-2 / R);
      const fl = Math.abs(invFl) < 1e-6 ? Infinity : 1 / invFl;
      const invFeq = 1 / fGlass + invFl + 1 / fGlass;
      const Feq = Math.abs(invFeq) < 1e-6 ? Infinity : 1 / invFeq;
      const Peq = invFeq * 100;

      const invV = invFeq - 1 / u;
      const v = Math.abs(invV) < 1e-6 ? Infinity : 1 / invV;
      const m = Number.isFinite(v) ? v / -u : Infinity;

      const cx = 310;
      const cy = 190;
      const scale = 3.2;
      const objX = Math.max(45, cx - u * scale);
      const objH = 54;
      const objTopY = cy - objH;
      const gap = exploded ? 36 : 0;

      let raysNode: React.ReactNode = null;
      let imgNode: React.ReactNode = null;

      if (Number.isFinite(v)) {
        const rawImgX = cx + v * scale;
        const clampedImgX = Math.max(45, Math.min(640, rawImgX));
        const imgTopY = cy - m * objH;
        const clampedImgTopY = Math.max(36, Math.min(340, imgTopY));

        if (v > 0) {
          const slope1 = (imgTopY - objTopY) / (rawImgX - cx);
          const slope2 = (imgTopY - objTopY) / (rawImgX - objX);
          const endX = Math.min(645, rawImgX);
          const y1End = objTopY + slope1 * (endX - cx);
          const y2End = objTopY + slope2 * (endX - objX);
          raysNode = (
            <>
              <line x1={Number(objX.toFixed(1))} y1={objTopY} x2={cx} y2={objTopY} stroke={pal.blue} strokeWidth={2} />
              <MidArrow x1={objX} y1={objTopY} x2={cx} y2={objTopY} color={pal.blue} />
              <line x1={cx} y1={objTopY} x2={Number(endX.toFixed(1))} y2={Number(y1End.toFixed(1))} stroke={pal.blue} strokeWidth={2} />
              <MidArrow x1={cx} y1={objTopY} x2={endX} y2={y1End} color={pal.blue} />
              <line x1={Number(objX.toFixed(1))} y1={objTopY} x2={Number(endX.toFixed(1))} y2={Number(y2End.toFixed(1))} stroke={pal.emerald} strokeWidth={1.8} />
              <MidArrow x1={objX} y1={objTopY} x2={cx} y2={cy} color={pal.emerald} />
            </>
          );
          if (rawImgX <= 645) {
            imgNode = (
              <>
                <line x1={Number(rawImgX.toFixed(1))} y1={cy} x2={Number(rawImgX.toFixed(1))} y2={Number(clampedImgTopY.toFixed(1))} stroke={pal.red} strokeWidth={3} markerEnd={`url(#${uid}-arr-red)`} />
                <text x={Number(rawImgX.toFixed(1))} y={clampedImgTopY > cy ? clampedImgTopY + 16 : clampedImgTopY - 10} textAnchor="middle" className="svg-label" fontSize={12} fontWeight={700} fill={pal.red}>
                  I (v={fmtSigned(v, 1)} cm)
                </text>
              </>
            );
          } else {
            imgNode = (
              <text x={635} y={cy + 30} textAnchor="end" className="svg-label" fontSize={11} fontWeight={700} fill={pal.red}>
                Real Image at v = +{fmt(v, 1)} cm →
              </text>
            );
          }
        } else {
          const slope1 = (objTopY - imgTopY) / (cx - rawImgX);
          const slope2 = (cy - objTopY) / (cx - objX);
          const xEnd = 640;
          raysNode = (
            <>
              <line x1={Number(objX.toFixed(1))} y1={objTopY} x2={cx} y2={objTopY} stroke={pal.blue} strokeWidth={2} />
              <MidArrow x1={objX} y1={objTopY} x2={cx} y2={objTopY} color={pal.blue} />
              <line x1={cx} y1={objTopY} x2={xEnd} y2={Number((objTopY + slope1 * (xEnd - cx)).toFixed(1))} stroke={pal.blue} strokeWidth={2} />
              <line x1={Number(objX.toFixed(1))} y1={objTopY} x2={xEnd} y2={Number((cy + slope2 * (xEnd - cx)).toFixed(1))} stroke={pal.emerald} strokeWidth={1.8} />
              <line x1={cx} y1={objTopY} x2={Number(clampedImgX.toFixed(1))} y2={Number(clampedImgTopY.toFixed(1))} stroke={pal.blue} strokeWidth={1.4} strokeDasharray="5,4" />
              <line x1={cx} y1={cy} x2={Number(clampedImgX.toFixed(1))} y2={Number(clampedImgTopY.toFixed(1))} stroke={pal.emerald} strokeWidth={1.4} strokeDasharray="5,4" />
            </>
          );
          imgNode = (
            <>
              <line x1={Number(clampedImgX.toFixed(1))} y1={cy} x2={Number(clampedImgX.toFixed(1))} y2={Number(clampedImgTopY.toFixed(1))} stroke={pal.amber} strokeWidth={2.5} strokeDasharray="5,3" markerEnd={`url(#${uid}-arr-amber)`} />
              <text x={Number(clampedImgX.toFixed(1))} y={clampedImgTopY - 10} textAnchor="middle" className="svg-label" fontSize={11} fontWeight={700} fill={pal.amber}>
                Virtual I ({fmtSigned(v, 1)} cm)
              </text>
            </>
          );
        }
      } else {
        const slope = (cy - objTopY) / (cx - objX);
        raysNode = (
          <>
            <line x1={Number(objX.toFixed(1))} y1={objTopY} x2={cx} y2={objTopY} stroke={pal.blue} strokeWidth={2} />
            <line x1={cx} y1={objTopY} x2={640} y2={Number((objTopY + slope * (640 - cx)).toFixed(1))} stroke={pal.blue} strokeWidth={2} />
            <line x1={Number(objX.toFixed(1))} y1={objTopY} x2={640} y2={Number((cy + slope * (640 - cx)).toFixed(1))} stroke={pal.emerald} strokeWidth={1.8} />
          </>
        );
        imgNode = (
          <text x={635} y={cy + 26} textAnchor="end" className="svg-label" fontSize={12} fontWeight={700} fill={pal.emerald}>
            Parallel beam (Image at ∞)
          </text>
        );
      }

      const fx = Number.isFinite(Feq) ? cx + Feq * scale : NaN;

      return {
        svgContent: (
          <>
            <SharedSvgDefs uid={uid} pal={pal} isDark={isDark} />
            <line x1={25} y1={cy} x2={655} y2={cy} stroke={pal.axis} strokeWidth={1.2} strokeDasharray="6,4" />
            <text x={34} y={34} className="svg-label" fontSize={12} fontWeight={600} fill={pal.textMuted}>
              Glass Lenses: f₁ = f₂ = +20 cm (μ<tspan dy="3" fontSize="9">g</tspan><tspan dy="-3"> = 1.50)</tspan>
            </text>
            <text x={646} y={34} textAnchor="end" className="svg-label" fontSize={12} fontWeight={600} fill={pal.amberText}>
              Trapped Liquid: μₗ = {fmt(muL, 2)}
            </text>

            {/* Liquid Equiconcave Lens */}
            <path
              d={`M ${cx - 16} ${cy - 92} Q ${cx - 2} ${cy} ${cx - 16} ${cy + 92} L ${cx + 16} ${cy + 92} Q ${cx + 2} ${cy} ${cx + 16} ${cy - 92} Z`}
              fill={muL <= 1.01 ? 'none' : `url(#${uid}-liquidGrad)`}
              stroke={muL <= 1.01 ? pal.removedStroke : pal.amber}
              strokeWidth={1.8}
              strokeDasharray={muL <= 1.01 ? '4,3' : undefined}
            />
            <path d={`M ${cx - 16 - gap} ${cy - 92} Q ${cx - 2 - gap} ${cy} ${cx - 16 - gap} ${cy + 92} Q ${cx - 30 - gap} ${cy} ${cx - 16 - gap} ${cy - 92} Z`} fill={`url(#${uid}-glassGrad)`} stroke={pal.glassStroke} strokeWidth={2} />
            <path d={`M ${cx + 16 + gap} ${cy - 92} Q ${cx + 30 + gap} ${cy} ${cx + 16 + gap} ${cy + 92} Q ${cx + 2 + gap} ${cy} ${cx + 16 + gap} ${cy - 92} Z`} fill={`url(#${uid}-glassGrad)`} stroke={pal.glassStroke} strokeWidth={2} />
            <text x={cx - 16 - gap} y={cy - 102} textAnchor="middle" className="svg-label" fontSize={11} fontWeight={700} fill={pal.skyText}>
              L₁
            </text>
            <text x={cx} y={cy - 102} textAnchor="middle" className="svg-label" fontSize={11} fontWeight={700} fill={pal.amberText}>
              L<tspan dy="3" fontSize="8.5">liq</tspan>
            </text>
            <text x={cx + 16 + gap} y={cy - 102} textAnchor="middle" className="svg-label" fontSize={11} fontWeight={700} fill={pal.skyText}>
              L₂
            </text>

            {raysNode}

            {Number.isFinite(Feq) && fx > 45 && fx < 640 && (
              <>
                <circle cx={Number(fx.toFixed(1))} cy={cy} r={4} fill={pal.blue} />
                <text x={Number(fx.toFixed(1))} y={cy + 18} textAnchor="middle" className="svg-label" fontSize={11} fontWeight={600} fill={pal.blue}>
                  F<tspan dy="3" fontSize="8.5">eq</tspan><tspan dy="-3"> ({fmtSigned(Feq, 1)})</tspan>
                </text>
              </>
            )}

            <line x1={Number(objX.toFixed(1))} y1={cy} x2={Number(objX.toFixed(1))} y2={objTopY} stroke={pal.ink} strokeWidth={3} markerEnd={`url(#${uid}-arr-slate)`} />
            <text x={Number(objX.toFixed(1))} y={objTopY - 10} textAnchor="middle" className="svg-label" fontSize={12} fontWeight={700} fill={pal.ink}>
              O (u=−{u} cm)
            </text>

            {imgNode}
          </>
        ),
        readouts: [
          {
            labelHtml: 'Liquid Lens (f<sub>l</sub>)',
            value: Number.isFinite(fl) ? `${fmtSigned(fl, 2)} cm` : '∞',
            toneClass: 'text-amber-700 dark:text-amber-400',
          },
          {
            labelHtml: 'Equivalent F<sub>eq</sub>',
            value: Number.isFinite(Feq) ? `${fmtSigned(Feq, 2)} cm` : '∞',
            toneClass: 'text-blue-700 dark:text-sky-400',
          },
          {
            labelHtml: 'Net Power (P<sub>eq</sub>)',
            value: `${fmtSigned(Peq, 2)} D`,
            toneClass: 'text-slate-900 dark:text-slate-100',
          },
          {
            labelHtml: 'Final Image (v)',
            value: Number.isFinite(v) ? `${fmtSigned(v, 2)} cm` : '∞',
            toneClass: v > 0 ? 'text-red-600 dark:text-rose-400' : 'text-amber-700 dark:text-amber-400',
          },
        ],
        presets: [
          {
            label: 'Air Gap (μₗ = 1.00)',
            active: Math.abs(muL - 1.0) < 0.005,
            onClick: () => setSim((p) => ({ ...p, q2: { ...p.q2, muL: 1.0 } })),
          },
          {
            label: 'Water (μₗ = 1.33)',
            active: Math.abs(muL - 1.33) < 0.005,
            onClick: () => setSim((p) => ({ ...p, q2: { ...p.q2, muL: 1.33 } })),
          },
          {
            label: 'Question (μₗ = 1.60)',
            active: Math.abs(muL - 1.6) < 0.005,
            onClick: () => setSim((p) => ({ ...p, q2: { ...p.q2, muL: 1.6, u: 40 } })),
          },
          {
            label: exploded ? 'Show In-Contact View' : 'Explode 3-Lens View',
            active: exploded,
            onClick: () => setSim((p) => ({ ...p, q2: { ...p.q2, exploded: !p.q2.exploded } })),
          },
        ],
        sliders: [
          {
            id: 'q2-mul',
            labelHtml: 'Trapped Liquid Index μₗ',
            min: 1.0,
            max: 1.9,
            step: 0.01,
            value: muL,
            unit: '',
            onChange: (val) => setSim((p) => ({ ...p, q2: { ...p.q2, muL: val } })),
          },
          {
            id: 'q2-u',
            labelHtml: 'Object Distance |u|',
            min: 15,
            max: 75,
            step: 1,
            value: u,
            unit: ' cm',
            onChange: (val) => setSim((p) => ({ ...p, q2: { ...p.q2, u: val } })),
          },
        ],
      };
    }

    if (activeQ === 2) {
      const { u1, d1, d2 } = sim.q3;
      const f1 = 10;
      const f2 = -10;
      const f3 = 30;
      const invV1 = 1 / f1 - 1 / u1;
      const v1 = Math.abs(invV1) < 1e-6 ? Infinity : 1 / invV1;
      const u2 = Number.isFinite(v1) ? v1 - d1 : Infinity;
      const invV2 = 1 / f2 + (Number.isFinite(u2) ? 1 / u2 : 0);
      const v2 = Math.abs(invV2) < 1e-6 ? Infinity : 1 / invV2;
      const u3 = Number.isFinite(v2) ? v2 - d2 : -Infinity;
      const invV3 = 1 / f3 + (Number.isFinite(u3) ? 1 / u3 : 0);
      const v3 = Math.abs(invV3) < 1e-6 ? Infinity : 1 / invV3;

      const cy = 190;
      const scale = 5.6;
      const xL1 = 230;
      const xL2 = xL1 + d1 * scale;
      const xL3 = xL2 + d2 * scale;
      const xO = Math.max(30, xL1 - u1 * scale);
      const y1Hit = 52;

      return {
        svgContent: (
          <>
            <SharedSvgDefs uid={uid} pal={pal} isDark={isDark} />
            <line x1={20} y1={cy} x2={660} y2={cy} stroke={pal.axis} strokeWidth={1.2} strokeDasharray="6,4" />

            <path d={`M ${xL1} ${cy - 86} Q ${xL1 + 11} ${cy} ${xL1} ${cy + 86} Q ${xL1 - 11} ${cy} ${xL1} ${cy - 86} Z`} fill={`url(#${uid}-glassGrad)`} stroke={pal.glassStroke} strokeWidth={2} />
            <text x={xL1} y={cy - 95} textAnchor="middle" className="svg-label" fontSize={11} fontWeight={700} fill={pal.skyText}>
              L₁ (+10)
            </text>

            <path d={`M ${xL2 - 8} ${cy - 86} Q ${xL2 - 1} ${cy} ${xL2 - 8} ${cy + 86} L ${xL2 + 8} ${cy + 86} Q ${xL2 + 1} ${cy} ${xL2 + 8} ${cy - 86} Z`} fill={pal.concaveDivFill} stroke={pal.amber} strokeWidth={2} />
            <text x={Number(xL2.toFixed(1))} y={cy - 95} textAnchor="middle" className="svg-label" fontSize={11} fontWeight={700} fill={pal.amberText}>
              L₂ (−10)
            </text>

            <path d={`M ${xL3} ${cy - 86} Q ${xL3 + 10} ${cy} ${xL3} ${cy + 86} Q ${xL3 - 10} ${cy} ${xL3} ${cy - 86} Z`} fill={`url(#${uid}-glassGrad)`} stroke={pal.glassStroke} strokeWidth={2} />
            <text x={Number(xL3.toFixed(1))} y={cy - 95} textAnchor="middle" className="svg-label" fontSize={11} fontWeight={700} fill={pal.skyText}>
              L₃ (+30)
            </text>

            <line x1={xL1} y1={312} x2={Number(xL2.toFixed(1))} y2={312} stroke={pal.textSubtle} strokeWidth={1.2} />
            <text x={Number(((xL1 + xL2) / 2).toFixed(1))} y={328} textAnchor="middle" className="svg-label" fontSize={11} fill={pal.textMuted}>
              d₁={d1}
            </text>
            <line x1={Number(xL2.toFixed(1))} y1={312} x2={Number(xL3.toFixed(1))} y2={312} stroke={pal.textSubtle} strokeWidth={1.2} />
            <text x={Number(((xL2 + xL3) / 2).toFixed(1))} y={328} textAnchor="middle" className="svg-label" fontSize={11} fill={pal.textMuted}>
              d₂={d2} cm
            </text>

            {[1, -1].map((sgn) => {
              const y1 = sgn * y1Hit;
              const slope0 = y1 / u1;
              const slope1 = slope0 - y1 / f1;
              const y2 = y1 + slope1 * d1;
              const slope2 = slope1 - y2 / f2;
              const y3 = y2 + slope2 * d2;
              const slope3 = slope2 - y3 / f3;

              let xEnd = 655;
              let yEnd = cy - (y3 + slope3 * ((xEnd - xL3) / scale));
              if (Number.isFinite(v3) && v3 > 0) {
                const xI3 = xL3 + v3 * scale;
                if (xI3 <= 655) {
                  xEnd = xI3;
                  yEnd = cy;
                }
              }

              return (
                <g key={sgn}>
                  <line x1={Number(xO.toFixed(1))} y1={cy} x2={xL1} y2={Number((cy - y1).toFixed(1))} stroke={pal.blue} strokeWidth={2} />
                  {sgn === 1 && <MidArrow x1={xO} y1={cy} x2={xL1} y2={cy - y1} color={pal.blue} />}

                  <line x1={xL1} y1={Number((cy - y1).toFixed(1))} x2={Number(xL2.toFixed(1))} y2={Number((cy - y2).toFixed(1))} stroke={pal.blue} strokeWidth={2} />

                  {Number.isFinite(v1) && v1 > d1 && v1 < 60 && (
                    <line
                      x1={Number(xL2.toFixed(1))}
                      y1={Number((cy - y2).toFixed(1))}
                      x2={Number((xL1 + v1 * scale).toFixed(1))}
                      y2={cy}
                      stroke={pal.amber}
                      strokeWidth={1.4}
                      strokeDasharray="4,4"
                    />
                  )}

                  <line x1={Number(xL2.toFixed(1))} y1={Number((cy - y2).toFixed(1))} x2={Number(xL3.toFixed(1))} y2={Number((cy - y3).toFixed(1))} stroke={pal.emerald} strokeWidth={2} />
                  {sgn === 1 && <MidArrow x1={xL2} y1={cy - y2} x2={xL3} y2={cy - y3} color={pal.emerald} />}

                  <line x1={Number(xL3.toFixed(1))} y1={Number((cy - y3).toFixed(1))} x2={Number(xEnd.toFixed(1))} y2={Number(yEnd.toFixed(1))} stroke={pal.red} strokeWidth={2} />
                  {sgn === 1 && <MidArrow x1={xL3} y1={cy - y3} x2={xEnd} y2={yEnd} color={pal.red} />}
                </g>
              );
            })}

            <circle cx={Number(xO.toFixed(1))} cy={cy} r={5} fill={pal.ink} />
            <text x={Number(xO.toFixed(1))} y={cy + 22} textAnchor="middle" className="svg-label" fontSize={12} fontWeight={700} fill={pal.ink}>
              O (−{u1})
            </text>

            {Number.isFinite(v1) && v1 > 0 && xL1 + v1 * scale < 640 && (
              <>
                <circle cx={Number((xL1 + v1 * scale).toFixed(1))} cy={cy} r={4.5} fill={pal.amber} />
                <text x={Number((xL1 + v1 * scale).toFixed(1))} y={cy + 20} textAnchor="middle" className="svg-label" fontSize={11} fontWeight={700} fill={pal.amberText}>
                  I₁ (virtual obj)
                </text>
              </>
            )}

            {Number.isFinite(v3) &&
              v3 > 0 &&
              (xL3 + v3 * scale <= 655 ? (
                <>
                  <circle cx={Number((xL3 + v3 * scale).toFixed(1))} cy={cy} r={5} fill={pal.red} />
                  <text x={Number((xL3 + v3 * scale).toFixed(1))} y={cy - 12} textAnchor="middle" className="svg-label" fontSize={12} fontWeight={700} fill={pal.red}>
                    I₃ (+{fmt(v3, 1)} cm)
                  </text>
                </>
              ) : (
                <text x={650} y={cy - 12} textAnchor="end" className="svg-label" fontSize={11} fontWeight={700} fill={pal.red}>
                  I₃ at +{fmt(v3, 1)} cm →
                </text>
              ))}
          </>
        ),
        readouts: [
          {
            labelHtml: 'Image I₁ (from L₁)',
            value: Number.isFinite(v1) ? `${fmtSigned(v1, 1)} cm` : '∞',
            toneClass: 'text-slate-900 dark:text-slate-100',
          },
          {
            labelHtml: 'Object u₂ (for L₂)',
            value: Number.isFinite(u2) ? `${fmtSigned(u2, 1)} cm` : '∞',
            toneClass: 'text-amber-700 dark:text-amber-400',
          },
          {
            labelHtml: 'Image I₂ (from L₂)',
            value: Number.isFinite(v2) ? `${fmtSigned(v2, 1)} cm` : '∞ (Parallel)',
            toneClass: 'text-emerald-700 dark:text-emerald-400',
          },
          {
            labelHtml: 'Final Image v₃ (from L₃)',
            value: Number.isFinite(v3) ? `${fmtSigned(v3, 1)} cm` : '∞',
            toneClass: 'text-red-600 dark:text-rose-400',
          },
        ],
        presets: [
          {
            label: 'Question Values (d₂ = 10 cm)',
            active: u1 === 30 && d1 === 5 && d2 === 10,
            onClick: () => setSim((p) => ({ ...p, q3: { u1: 30, d1: 5, d2: 10 } })),
          },
          {
            label: 'Double d₂ (d₂ = 20 cm)',
            active: u1 === 30 && d1 === 5 && d2 === 20,
            onClick: () => setSim((p) => ({ ...p, q3: { u1: 30, d1: 5, d2: 20 } })),
          },
          {
            label: 'Closer Object (u₁ = 20 cm)',
            active: u1 === 20,
            onClick: () => setSim((p) => ({ ...p, q3: { ...p.q3, u1: 20 } })),
          },
        ],
        sliders: [
          {
            id: 'q3-u1',
            labelHtml: 'Object Distance |u₁|',
            min: 15,
            max: 40,
            step: 1,
            value: u1,
            unit: ' cm',
            onChange: (v) => setSim((p) => ({ ...p, q3: { ...p.q3, u1: v } })),
          },
          {
            id: 'q3-d1',
            labelHtml: 'Separation d₁ (L₁–L₂)',
            min: 2,
            max: 14,
            step: 1,
            value: d1,
            unit: ' cm',
            onChange: (v) => setSim((p) => ({ ...p, q3: { ...p.q3, d1: v } })),
          },
          {
            id: 'q3-d2',
            labelHtml: 'Separation d₂ (L₂–L₃)',
            min: 5,
            max: 24,
            step: 1,
            value: d2,
            unit: ' cm',
            onChange: (v) => setSim((p) => ({ ...p, q3: { ...p.q3, d2: v } })),
          },
        ],
      };
    }

    if (activeQ === 3) {
      const { iDeg, A, inWater } = sim.q4;
      const muGlass = Math.SQRT2;
      const muRel = inWater ? muGlass / 1.33 : muGlass;
      const res = tracePrism(A, muRel, iDeg);

      const gx0 = 420;
      const gy0 = 295;
      const gw = 225;
      const gh = 220;
      let pathD = '';
      let first = true;
      for (let ang = 2; ang <= 88; ang += 1) {
        const pt = tracePrism(A, muRel, ang);
        if (!pt.tir && Number.isFinite(pt.delta) && pt.delta >= 0 && pt.delta <= 65) {
          const px = gx0 + (ang / 90) * gw;
          const py = gy0 - (pt.delta / 65) * gh;
          pathD += first ? `M ${px.toFixed(1)} ${py.toFixed(1)}` : ` L ${px.toFixed(1)} ${py.toFixed(1)}`;
          first = false;
        }
      }

      const cxDot = gx0 + (iDeg / 90) * gw;
      const cyDot = !res.tir && Number.isFinite(res.delta) ? gy0 - (Math.min(65, Math.max(0, res.delta)) / 65) * gh : NaN;
      const mx = Number.isFinite(res.im) ? gx0 + (res.im / 90) * gw : NaN;
      const my = Number.isFinite(res.dm) ? gy0 - (res.dm / 65) * gh : NaN;

      return {
        svgContent: (
          <>
            <SharedSvgDefs uid={uid} pal={pal} isDark={isDark} />
            <PrismRayDiagram uid={uid} pal={pal} cx={195} topY={76} height={215} A_deg={A} muRel={muRel} i_deg={iDeg} inWater={inWater} res={res} />

            <rect x={390} y={24} width={275} height={316} rx={10} fill={pal.infoCardBg} stroke={pal.infoCardBorder} strokeWidth={1.2} />
            <text x={528} y={46} textAnchor="middle" className="svg-label" fontSize={12} fontWeight={700} fill={pal.ink}>
              Deviation Curve (δ vs i)
            </text>
            <line x1={gx0} y1={gy0} x2={gx0 + gw} y2={gy0} stroke={pal.textMuted} strokeWidth={1.4} />
            <line x1={gx0} y1={gy0} x2={gx0} y2={gy0 - gh} stroke={pal.textMuted} strokeWidth={1.4} />
            <text x={gx0 + gw / 2} y={gy0 + 26} textAnchor="middle" className="svg-label" fontSize={11} fill={pal.textMuted}>
              Angle of Incidence i (°)
            </text>
            <text x={gx0 - 12} y={gy0 - gh - 6} textAnchor="middle" className="svg-label" fontSize={11} fill={pal.textMuted}>
              δ (°)
            </text>

            <text x={gx0 + gw * (30 / 90)} y={gy0 + 13} textAnchor="middle" className="svg-label" fontSize={9.5} fill={pal.textSubtle}>
              30°
            </text>
            <text x={gx0 + gw * (60 / 90)} y={gy0 + 13} textAnchor="middle" className="svg-label" fontSize={9.5} fill={pal.textSubtle}>
              60°
            </text>
            <text x={gx0 - 6} y={gy0 - gh * (30 / 65) + 3} textAnchor="end" className="svg-label" fontSize={9.5} fill={pal.textSubtle}>
              30°
            </text>
            <text x={gx0 - 6} y={gy0 - gh * (60 / 65) + 3} textAnchor="end" className="svg-label" fontSize={9.5} fill={pal.textSubtle}>
              60°
            </text>

            <path d={pathD} fill="none" stroke={pal.blueStrong} strokeWidth={2.2} />

            {Number.isFinite(mx) && Number.isFinite(my) && (
              <>
                <circle cx={Number(mx.toFixed(1))} cy={Number(my.toFixed(1))} r={4} fill={pal.emerald} />
                <text x={Number((mx + 6).toFixed(1))} y={Number((my + 14).toFixed(1))} className="svg-label" fontSize={10.5} fontWeight={700} fill={pal.emerald}>
                  δ<tspan dy="3" fontSize="8">m</tspan><tspan dy="-3">={fmt(res.dm, 1)}°</tspan>
                </text>
              </>
            )}

            {!res.tir && Number.isFinite(cyDot) && (
              <>
                <line x1={Number(cxDot.toFixed(1))} y1={gy0} x2={Number(cxDot.toFixed(1))} y2={Number(cyDot.toFixed(1))} stroke={pal.blue} strokeWidth={1.2} strokeDasharray="3,3" />
                <line x1={gx0} y1={Number(cyDot.toFixed(1))} x2={Number(cxDot.toFixed(1))} y2={Number(cyDot.toFixed(1))} stroke={pal.blue} strokeWidth={1.2} strokeDasharray="3,3" />
                <circle cx={Number(cxDot.toFixed(1))} cy={Number(cyDot.toFixed(1))} r={5} fill={pal.blue} stroke={pal.dotHighlightStroke} strokeWidth={1.5} />
              </>
            )}
          </>
        ),
        readouts: [
          {
            labelHtml: 'Incidence / Emergence',
            value: `i=${fmt(iDeg, 1)}°, e=${res.tir ? 'TIR' : fmt(res.e, 1) + '°'}`,
            toneClass: 'text-slate-900 dark:text-slate-100',
          },
          {
            labelHtml: 'Internal Angles (r₁, r₂)',
            value: `${fmt(res.r1, 1)}°, ${fmt(res.r2, 1)}°`,
            toneClass: 'text-slate-900 dark:text-slate-100',
          },
          {
            labelHtml: 'Current Deviation (δ)',
            value: res.tir ? 'TIR' : `${fmt(res.delta, 2)}°`,
            toneClass: 'text-blue-700 dark:text-sky-400',
          },
          {
            labelHtml: 'Minimum Deviation (δ<sub>m</sub>)',
            value: `${fmt(res.dm, 2)}° (at i=${fmt(res.im, 1)}°)`,
            toneClass: 'text-emerald-700 dark:text-emerald-400',
          },
        ],
        presets: [
          {
            label: 'Air: Min Deviation (i = 45°)',
            active: !inWater && Math.abs(iDeg - 45) < 0.5,
            onClick: () => setSim((p) => ({ ...p, q4: { iDeg: 45, A: 60, inWater: false } })),
          },
          {
            label: 'Air: Asymmetric (i = 65°)',
            active: !inWater && Math.abs(iDeg - 65) < 0.5,
            onClick: () => setSim((p) => ({ ...p, q4: { iDeg: 65, A: 60, inWater: false } })),
          },
          {
            label: 'Immerse in Water (μw = 1.33)',
            active: inWater,
            onClick: () =>
              setSim((p) => {
                const nextWater = !p.q4.inWater;
                return { ...p, q4: { ...p.q4, inWater: nextWater, iDeg: nextWater ? 32.1 : 45 } };
              }),
          },
        ],
        sliders: [
          {
            id: 'q4-i',
            labelHtml: 'Angle of Incidence i',
            min: 15,
            max: 85,
            step: 0.5,
            value: iDeg,
            unit: '°',
            onChange: (v) => setSim((p) => ({ ...p, q4: { ...p.q4, iDeg: v } })),
          },
          {
            id: 'q4-A',
            labelHtml: 'Prism Angle A',
            min: 45,
            max: 70,
            step: 1,
            value: A,
            unit: '°',
            onChange: (v) => setSim((p) => ({ ...p, q4: { ...p.q4, A: v } })),
          },
        ],
      };
    }

    if (activeQ === 4) {
      const { iDeg, mu, A } = sim.q5;
      const res = tracePrism(A, mu, iDeg);
      const icDeg = Math.asin(1 / mu) * RAD;
      const r1Min = A - icDeg;
      const sinImin = mu * Math.sin(r1Min * DEG);
      const iMinDeg = sinImin <= 1 ? Math.asin(sinImin) * RAD : NaN;

      let statusNode: React.ReactNode = 'Normal Emergence';
      let statusBg = pal.badgeNormalBg;
      let statusStroke = pal.badgeNormalStroke;
      let statusText = pal.badgeNormalText;
      if (res.tir) {
        statusNode = (
          <>
            Total Internal Reflection (r₂ &gt; i<tspan dy="2.5" fontSize="7.5">c</tspan><tspan dy="-2.5">)</tspan>
          </>
        );
        statusBg = pal.badgeTirBg;
        statusStroke = pal.badgeTirStroke;
        statusText = pal.badgeTirText;
      } else if (res.grazing) {
        statusNode = 'Grazing Emergence (e ≈ 90°)';
        statusBg = pal.badgeGrazingBg;
        statusStroke = pal.badgeGrazingStroke;
        statusText = pal.badgeGrazingText;
      } else if (Math.abs(iDeg - res.im) < 0.7) {
        statusNode = 'Minimum Deviation (i = e)';
        statusBg = pal.badgeMinBg;
        statusStroke = pal.badgeMinStroke;
        statusText = pal.badgeMinText;
      }

      return {
        svgContent: (
          <>
            <SharedSvgDefs uid={uid} pal={pal} isDark={isDark} />
            <PrismRayDiagram uid={uid} pal={pal} cx={270} topY={62} height={235} A_deg={A} muRel={mu} i_deg={iDeg} inWater={false} res={res} />

            <rect x={468} y={34} width={194} height={196} rx={10} fill={pal.infoCardBg} stroke={pal.infoCardBorder} strokeWidth={1.2} />
            <text x={482} y={58} className="svg-label" fontSize={11.5} fontWeight={700} fill={pal.ink}>
              Prism Thresholds (μ = {fmt(mu, 2)})
            </text>
            <line x1={482} y1={68} x2={648} y2={68} stroke={pal.infoCardBorder} strokeWidth={1} />
            <text x={482} y={90} className="svg-label" fontSize={11} fill={pal.textMuted}>
              Critical Angle i<tspan dy="3" fontSize="8.5">c</tspan><tspan dy="-3">:</tspan>
            </text>
            <text x={648} y={90} textAnchor="end" className="svg-label" fontSize={11.5} fontWeight={700} fill={pal.ink}>
              {fmt(icDeg, 2)}°
            </text>

            <text x={482} y={114} className="svg-label" fontSize={11} fill={pal.textMuted}>
              Limiting i<tspan dy="3" fontSize="8.5">min</tspan><tspan dy="-3">:</tspan>
            </text>
            <text x={648} y={114} textAnchor="end" className="svg-label" fontSize={11.5} fontWeight={700} fill={pal.amberText}>
              {fmt(iMinDeg, 2)}°
            </text>

            <text x={482} y={138} className="svg-label" fontSize={11} fill={pal.textMuted}>
              Min Dev i<tspan dy="3" fontSize="8.5">m</tspan><tspan dy="-3">:</tspan>
            </text>
            <text x={648} y={138} textAnchor="end" className="svg-label" fontSize={11.5} fontWeight={700} fill={pal.emerald}>
              {fmt(res.im, 2)}°
            </text>

            <text x={482} y={162} className="svg-label" fontSize={11} fill={pal.textMuted}>
              Min Deviation δ<tspan dy="3" fontSize="8.5">m</tspan><tspan dy="-3">:</tspan>
            </text>
            <text x={648} y={162} textAnchor="end" className="svg-label" fontSize={11.5} fontWeight={700} fill={pal.emerald}>
              {fmt(res.dm, 2)}°
            </text>

            <rect x={480} y={180} width={170} height={36} rx={6} fill={statusBg} stroke={statusStroke} strokeWidth={1} />
            <text x={565} y={202} textAnchor="middle" className="svg-label" fontSize={10.2} fontWeight={700} fill={statusText}>
              {statusNode}
            </text>
          </>
        ),
        readouts: [
          {
            labelHtml: 'Incidence (i)',
            value: `${fmt(iDeg, 1)}°`,
            toneClass: 'text-slate-900 dark:text-slate-100',
          },
          {
            labelHtml: 'r₁ / r₂ at Faces',
            value: `${fmt(res.r1, 2)}° / ${fmt(res.r2, 2)}°`,
            toneClass: res.tir ? 'text-red-600 dark:text-rose-400' : 'text-slate-900 dark:text-slate-100',
          },
          {
            labelHtml: 'Emergence (e)',
            value: res.tir ? 'TIR (No emergence)' : `${fmt(res.e, 1)}°`,
            toneClass: res.tir ? 'text-red-600 dark:text-rose-400' : 'text-blue-700 dark:text-sky-400',
          },
          {
            labelHtml: 'Deviation (δ)',
            value: res.tir ? 'Reflected' : `${fmt(res.delta, 2)}°`,
            toneClass: 'text-emerald-700 dark:text-emerald-400',
          },
        ],
        presets: [
          {
            label: 'Part (c): TIR at i = 20°',
            active: Math.abs(iDeg - 20) < 0.3,
            onClick: () => setSim((p) => ({ ...p, q5: { ...p.q5, iDeg: 20 } })),
          },
          {
            label: 'Part (b): Grazing iₘᵢₙ = 27.9°',
            active: Math.abs(iDeg - 27.9) < 0.3,
            onClick: () => setSim((p) => ({ ...p, q5: { ...p.q5, iDeg: 27.9 } })),
          },
          {
            label: 'Part (a): Min Dev iₘ = 48.6°',
            active: Math.abs(iDeg - 48.6) < 0.3,
            onClick: () => setSim((p) => ({ ...p, q5: { ...p.q5, iDeg: 48.6 } })),
          },
        ],
        sliders: [
          {
            id: 'q5-i',
            labelHtml: 'Angle of Incidence i',
            min: 5,
            max: 85,
            step: 0.1,
            value: iDeg,
            unit: '°',
            onChange: (v) => setSim((p) => ({ ...p, q5: { ...p.q5, iDeg: v } })),
          },
          {
            id: 'q5-mu',
            labelHtml: 'Prism Refractive Index μ',
            min: 1.35,
            max: 1.75,
            step: 0.01,
            value: mu,
            unit: '',
            onChange: (v) => setSim((p) => ({ ...p, q5: { ...p.q5, mu: v } })),
          },
        ],
      };
    }

    if (activeQ === 5) {
      const { R1, R2, mu, mode } = sim.q6;
      let invF = 0;
      let modeDesc = '';
      if (mode === 'intact') {
        invF = (mu - 1) * (1 / R1 + 1 / R2);
        modeDesc = `Intact: R₁ = +${R1} cm, R₂ = −${R2} cm`;
      } else if (mode === 'vLeft') {
        invF = (mu - 1) * (1 / R1);
        modeDesc = `Vertical Left Slice: R₁ = +${R1} cm, R₂ = ∞`;
      } else if (mode === 'vRight') {
        invF = (mu - 1) * (1 / R2);
        modeDesc = `Vertical Right Slice: R₁ = ∞, R₂ = −${R2} cm`;
      } else {
        invF = (mu - 1) * (1 / R1 + 1 / R2);
        modeDesc = `Horizontal Cut: R₁ = +${R1}, R₂ = −${R2} (Half Aperture)`;
      }
      const f = Math.abs(invF) < 1e-6 ? Infinity : 1 / invF;
      const P = invF * 100;
      const intensityText = mode === 'horiz' ? '50% (Half Area)' : '100% (Full)';

      const cx = 250;
      const cy = 185;
      const pxPerCm = 5.4;
      const fx = Math.min(655, cx + f * pxPerCm);
      const allRayYs = [-74, -44, -18, 18, 44, 74];
      const bLeft = Math.max(14, Math.min(34, 420 / R1));
      const bRight = Math.max(10, Math.min(28, 420 / R2));

      return {
        svgContent: (
          <>
            <SharedSvgDefs uid={uid} pal={pal} isDark={isDark} />
            <line x1={25} y1={cy} x2={660} y2={cy} stroke={pal.axis} strokeWidth={1.2} strokeDasharray="6,4" />
            <text x={34} y={34} className="svg-label" fontSize={12} fontWeight={600} fill={pal.skyText}>
              {modeDesc}
            </text>
            <text x={650} y={34} textAnchor="end" className="svg-label" fontSize={12} fontWeight={600} fill={pal.textMuted}>
              Glass μ = {fmt(mu, 2)}
            </text>

            {allRayYs.map((dy) => {
              const y0 = cy + dy;
              const blocked = mode === 'horiz' && dy > 0;
              if (blocked) {
                return (
                  <line
                    key={dy}
                    x1={40}
                    y1={y0}
                    x2={cx - 12}
                    y2={y0}
                    stroke={pal.removedStroke}
                    strokeWidth={1.5}
                    strokeDasharray="4,4"
                  />
                );
              }
              const slope = (cy - y0) / (cx + f * pxPerCm - cx);
              const xEnd = Math.min(655, cx + f * pxPerCm + 45);
              const yEnd = y0 + slope * (xEnd - cx);
              return (
                <g key={dy}>
                  <line x1={40} y1={y0} x2={cx} y2={y0} stroke={pal.blue} strokeWidth={2} />
                  {Math.abs(dy) === 44 && <MidArrow x1={40} y1={y0} x2={cx} y2={y0} color={pal.blue} />}
                  <line x1={cx} y1={y0} x2={Number(xEnd.toFixed(1))} y2={Number(yEnd.toFixed(1))} stroke={pal.emerald} strokeWidth={2} />
                  {Math.abs(dy) === 44 && (
                    <MidArrow x1={cx} y1={y0} x2={Math.min(fx, 600)} y2={y0 + slope * (Math.min(fx, 600) - cx)} color={pal.emerald} />
                  )}
                </g>
              );
            })}

            {mode === 'intact' && (
              <path d={`M ${cx} ${cy - 94} Q ${cx + bRight} ${cy} ${cx} ${cy + 94} Q ${cx - bLeft} ${cy} ${cx} ${cy - 94} Z`} fill={`url(#${uid}-glassGrad)`} stroke={pal.glassStroke} strokeWidth={2} />
            )}
            {mode === 'vLeft' && (
              <path d={`M ${cx} ${cy - 94} L ${cx} ${cy + 94} Q ${cx - bLeft} ${cy} ${cx} ${cy - 94} Z`} fill={`url(#${uid}-glassGrad)`} stroke={pal.glassStroke} strokeWidth={2} />
            )}
            {mode === 'vRight' && (
              <path d={`M ${cx} ${cy - 94} Q ${cx + bRight} ${cy} ${cx} ${cy + 94} Z`} fill={`url(#${uid}-glassGrad)`} stroke={pal.glassStroke} strokeWidth={2} />
            )}
            {mode === 'horiz' && (
              <>
                <path
                  d={`M ${cx} ${cy - 94} Q ${cx + bRight * 0.65} ${cy - 47} ${cx + bRight * 0.5} ${cy} L ${cx - bLeft * 0.5} ${cy} Q ${cx - bLeft * 0.65} ${cy - 47} ${cx} ${cy - 94} Z`}
                  fill={`url(#${uid}-glassGrad)`}
                  stroke={pal.glassStroke}
                  strokeWidth={2}
                />
                <rect x={cx - 24} y={cy + 2} width={48} height={94} fill={pal.removedFill} stroke={pal.removedStroke} strokeDasharray="4,3" />
                <text x={cx} y={cy + 56} textAnchor="middle" className="svg-label" fontSize={10} fill={pal.textSubtle}>
                  Removed
                </text>
              </>
            )}

            {cx + f * pxPerCm <= 645 ? (
              <>
                <circle cx={Number((cx + f * pxPerCm).toFixed(1))} cy={cy} r={5} fill={pal.red} />
                <text x={Number((cx + f * pxPerCm).toFixed(1))} y={cy + 22} textAnchor="middle" className="svg-label" fontSize={12} fontWeight={700} fill={pal.red}>
                  F (+{fmt(f, 1)} cm)
                </text>
              </>
            ) : (
              <text x={650} y={cy + 22} textAnchor="end" className="svg-label" fontSize={11.5} fontWeight={700} fill={pal.red}>
                F at +{fmt(f, 1)} cm →
              </text>
            )}
          </>
        ),
        readouts: [
          { labelHtml: 'Focal Length (f)', value: `${fmtSigned(f, 2)} cm`, toneClass: 'text-red-600 dark:text-rose-400' },
          { labelHtml: 'Optical Power (P)', value: `${fmtSigned(P, 2)} D`, toneClass: 'text-blue-700 dark:text-sky-400' },
          { labelHtml: 'Image Brightness', value: intensityText, toneClass: 'text-slate-900 dark:text-slate-100' },
          { labelHtml: 'f₁ + f₂ Check', value: '1/f = 1/f₁ + 1/f₂', toneClass: 'text-emerald-700 dark:text-emerald-400' },
        ],
        presets: [
          {
            label: 'Intact Lens (f=+20)',
            active: mode === 'intact',
            onClick: () => setSim((p) => ({ ...p, q6: { ...p.q6, mode: 'intact' } })),
          },
          {
            label: 'Vertical Left (f₁=+30)',
            active: mode === 'vLeft',
            onClick: () => setSim((p) => ({ ...p, q6: { ...p.q6, mode: 'vLeft' } })),
          },
          {
            label: 'Vertical Right (f₂=+60)',
            active: mode === 'vRight',
            onClick: () => setSim((p) => ({ ...p, q6: { ...p.q6, mode: 'vRight' } })),
          },
          {
            label: 'Horizontal Cut (f=+20)',
            active: mode === 'horiz',
            onClick: () => setSim((p) => ({ ...p, q6: { ...p.q6, mode: 'horiz' } })),
          },
        ],
        sliders: [
          {
            id: 'q6-R1',
            labelHtml: 'Left Radius R₁',
            min: 10,
            max: 35,
            step: 1,
            value: R1,
            unit: ' cm',
            onChange: (v) => setSim((p) => ({ ...p, q6: { ...p.q6, R1: v } })),
          },
          {
            id: 'q6-R2',
            labelHtml: 'Right Radius |R₂|',
            min: 15,
            max: 50,
            step: 1,
            value: R2,
            unit: ' cm',
            onChange: (v) => setSim((p) => ({ ...p, q6: { ...p.q6, R2: v } })),
          },
          {
            id: 'q6-mu',
            labelHtml: 'Glass Refractive Index μ',
            min: 1.4,
            max: 1.7,
            step: 0.01,
            value: mu,
            unit: '',
            onChange: (v) => setSim((p) => ({ ...p, q6: { ...p.q6, mu: v } })),
          },
        ],
      };
    }

    if (activeQ === 6) {
      const { f1, f2, u } = sim.q7;
      const invFeq = 1 / f1 + 1 / f2;
      const Feq = Math.abs(invFeq) < 1e-6 ? Infinity : 1 / invFeq;
      const Peq = invFeq * 100;
      const invV = invFeq - 1 / u;
      const v = Math.abs(invV) < 1e-6 ? Infinity : 1 / invV;
      const m = Number.isFinite(v) ? v / -u : Infinity;
      const hi = Number.isFinite(m) ? 4.0 * m : Infinity;

      const cx = 340;
      const cy = 195;
      const scale = 3.6;
      const objX = Math.max(45, cx - u * scale);
      const objH = 56;
      const objTopY = cy - objH;

      let raysNode: React.ReactNode = null;
      let imgNode: React.ReactNode = null;

      if (Number.isFinite(v)) {
        const rawImgX = cx + v * scale;
        const clampedImgX = Math.max(45, Math.min(640, rawImgX));
        const imgTopY = cy - m * objH;
        const clampedImgTopY = Math.max(38, Math.min(340, imgTopY));

        if (v < 0) {
          const slope1 = (objTopY - imgTopY) / (cx - rawImgX);
          const slope2 = (cy - objTopY) / (cx - objX);
          raysNode = (
            <>
              <line x1={Number(objX.toFixed(1))} y1={objTopY} x2={cx} y2={objTopY} stroke={pal.blue} strokeWidth={2} />
              <MidArrow x1={objX} y1={objTopY} x2={cx} y2={objTopY} color={pal.blue} />
              <line x1={cx} y1={objTopY} x2={640} y2={Number((objTopY + slope1 * (640 - cx)).toFixed(1))} stroke={pal.blue} strokeWidth={2} />
              <line x1={Number(objX.toFixed(1))} y1={objTopY} x2={640} y2={Number((cy + slope2 * (640 - cx)).toFixed(1))} stroke={pal.emerald} strokeWidth={1.8} />
              <line x1={cx} y1={objTopY} x2={Number(clampedImgX.toFixed(1))} y2={Number(clampedImgTopY.toFixed(1))} stroke={pal.blue} strokeWidth={1.4} strokeDasharray="5,4" />
              <line x1={cx} y1={cy} x2={Number(clampedImgX.toFixed(1))} y2={Number(clampedImgTopY.toFixed(1))} stroke={pal.emerald} strokeWidth={1.4} strokeDasharray="5,4" />
            </>
          );
          imgNode = (
            <>
              <line x1={Number(clampedImgX.toFixed(1))} y1={cy} x2={Number(clampedImgX.toFixed(1))} y2={Number(clampedImgTopY.toFixed(1))} stroke={pal.amber} strokeWidth={2.8} strokeDasharray="5,3" markerEnd={`url(#${uid}-arr-amber)`} />
              <text x={Number(clampedImgX.toFixed(1))} y={clampedImgTopY - 10} textAnchor="middle" className="svg-label" fontSize={11.5} fontWeight={700} fill={pal.amberText}>
                Virtual I (v={fmt(v, 1)} cm)
              </text>
            </>
          );
        } else {
          const slope1 = (imgTopY - objTopY) / (rawImgX - cx);
          const slope2 = (imgTopY - objTopY) / (rawImgX - objX);
          const endX = Math.min(645, rawImgX);
          raysNode = (
            <>
              <line x1={Number(objX.toFixed(1))} y1={objTopY} x2={cx} y2={objTopY} stroke={pal.blue} strokeWidth={2} />
              <MidArrow x1={objX} y1={objTopY} x2={cx} y2={objTopY} color={pal.blue} />
              <line x1={cx} y1={objTopY} x2={Number(endX.toFixed(1))} y2={Number((objTopY + slope1 * (endX - cx)).toFixed(1))} stroke={pal.blue} strokeWidth={2} />
              <line x1={Number(objX.toFixed(1))} y1={objTopY} x2={Number(endX.toFixed(1))} y2={Number((objTopY + slope2 * (endX - objX)).toFixed(1))} stroke={pal.emerald} strokeWidth={1.8} />
            </>
          );
          imgNode =
            rawImgX <= 645 ? (
              <>
                <line x1={Number(rawImgX.toFixed(1))} y1={cy} x2={Number(rawImgX.toFixed(1))} y2={Number(clampedImgTopY.toFixed(1))} stroke={pal.red} strokeWidth={3} markerEnd={`url(#${uid}-arr-red)`} />
                <text x={Number(rawImgX.toFixed(1))} y={clampedImgTopY + 16} textAnchor="middle" className="svg-label" fontSize={11.5} fontWeight={700} fill={pal.red}>
                  Real I (v=+{fmt(v, 1)} cm)
                </text>
              </>
            ) : (
              <text x={640} y={cy + 28} textAnchor="end" className="svg-label" fontSize={11.5} fontWeight={700} fill={pal.red}>
                Real I at v = +{fmt(v, 1)} cm →
              </text>
            );
        }
      }

      return {
        svgContent: (
          <>
            <SharedSvgDefs uid={uid} pal={pal} isDark={isDark} />
            <line x1={25} y1={cy} x2={655} y2={cy} stroke={pal.axis} strokeWidth={1.2} strokeDasharray="6,4" />
            <text x={34} y={34} className="svg-label" fontSize={12} fontWeight={600} fill={pal.skyText}>
              Convex L₁ (f₁=+{f1} cm) + Concave L₂ (f₂={f2} cm)
            </text>
            <text x={646} y={34} textAnchor="end" className="svg-label" fontSize={12} fontWeight={600} fill={Peq >= 0 ? pal.emerald : pal.amberText}>
              {Math.abs(Peq) < 0.02 ? 'Zero Power (Flat)' : Peq > 0 ? 'Net Converging' : 'Net Diverging'}
            </text>

            <path d={`M ${cx - 8} ${cy - 92} Q ${cx + 5} ${cy} ${cx - 8} ${cy + 92} Q ${cx - 21} ${cy} ${cx - 8} ${cy - 92} Z`} fill={`url(#${uid}-glassGrad)`} stroke={pal.glassStroke} strokeWidth={2} />
            <path d={`M ${cx + 2} ${cy - 92} Q ${cx + 8} ${cy} ${cx + 2} ${cy + 92} L ${cx + 18} ${cy + 92} Q ${cx + 12} ${cy} ${cx + 18} ${cy - 92} Z`} fill={pal.concaveDivFill} stroke={pal.amber} strokeWidth={2} />
            <text x={cx - 10} y={cy - 100} textAnchor="middle" className="svg-label" fontSize={11} fontWeight={700} fill={pal.skyText}>
              L₁
            </text>
            <text x={cx + 12} y={cy - 100} textAnchor="middle" className="svg-label" fontSize={11} fontWeight={700} fill={pal.amberText}>
              L₂
            </text>

            {raysNode}

            <line x1={Number(objX.toFixed(1))} y1={cy} x2={Number(objX.toFixed(1))} y2={objTopY} stroke={pal.ink} strokeWidth={3} markerEnd={`url(#${uid}-arr-slate)`} />
            <text x={Number(objX.toFixed(1))} y={objTopY - 10} textAnchor="middle" className="svg-label" fontSize={11.5} fontWeight={700} fill={pal.ink}>
              O (u=−{u})
            </text>
            {imgNode}
          </>
        ),
        readouts: [
          {
            labelHtml: 'Equivalent F<sub>eq</sub>',
            value: Number.isFinite(Feq) ? `${fmtSigned(Feq, 1)} cm` : '∞',
            toneClass: 'text-blue-700 dark:text-sky-400',
          },
          {
            labelHtml: 'Net Power (P<sub>eq</sub>)',
            value: `${fmtSigned(Peq, 2)} D`,
            toneClass: 'text-slate-900 dark:text-slate-100',
          },
          {
            labelHtml: 'Image Distance (v)',
            value: Number.isFinite(v) ? `${fmtSigned(v, 1)} cm` : '∞',
            toneClass: v > 0 ? 'text-red-600 dark:text-rose-400' : 'text-amber-700 dark:text-amber-400',
          },
          {
            labelHtml: 'Image Height (h<sub>i</sub>)',
            value: Number.isFinite(hi) ? `${fmtSigned(hi, 2)} cm` : '∞',
            toneClass: 'text-emerald-700 dark:text-emerald-400',
          },
        ],
        presets: [
          {
            label: 'Question (f₂ = −20 cm)',
            active: f1 === 30 && Math.abs(f2 + 20) < 0.2,
            onClick: () => setSim((p) => ({ ...p, q7: { f1: 30, f2: -20, u: 30 } })),
          },
          {
            label: 'Zero Power (f₂ = −30 cm)',
            active: f1 === 30 && Math.abs(f2 + 30) < 0.2,
            onClick: () => setSim((p) => ({ ...p, q7: { f1: 30, f2: -30, u: 30 } })),
          },
          {
            label: 'Part (c): +1.0 D (f₂ = −42.9)',
            active: f1 === 30 && Math.abs(f2 + 42.9) < 0.3,
            onClick: () => setSim((p) => ({ ...p, q7: { f1: 30, f2: -42.9, u: 30 } })),
          },
        ],
        sliders: [
          {
            id: 'q7-f1',
            labelHtml: 'Convex Focal Length f₁',
            min: 15,
            max: 50,
            step: 1,
            value: f1,
            unit: ' cm',
            onChange: (v) => setSim((p) => ({ ...p, q7: { ...p.q7, f1: v } })),
          },
          {
            id: 'q7-f2',
            labelHtml: 'Concave Focal Length f₂',
            min: -60,
            max: -10,
            step: 0.1,
            value: f2,
            unit: ' cm',
            onChange: (v) => setSim((p) => ({ ...p, q7: { ...p.q7, f2: v } })),
          },
          {
            id: 'q7-u',
            labelHtml: 'Object Distance |u|',
            min: 15,
            max: 70,
            step: 1,
            value: u,
            unit: ' cm',
            onChange: (v) => setSim((p) => ({ ...p, q7: { ...p.q7, u: v } })),
          },
        ],
      };
    }

    if (activeQ === 7) {
      const { u1, d } = sim.q8;
      const f1 = 15;
      const f2 = 20;
      const invV1 = 1 / f1 - 1 / u1;
      const v1 = Math.abs(invV1) < 1e-6 ? Infinity : 1 / invV1;
      const m1 = Number.isFinite(v1) ? v1 / -u1 : Infinity;

      const u2 = Number.isFinite(v1) ? v1 - d : -Infinity;
      const invV2 = 1 / f2 + (Number.isFinite(u2) ? 1 / u2 : 0);
      const v2 = Math.abs(invV2) < 1e-6 ? Infinity : 1 / invV2;
      const m2 = Number.isFinite(v2) && Number.isFinite(u2) && Math.abs(u2) > 1e-6 ? v2 / u2 : Infinity;
      const mTot = Number.isFinite(m1) && Number.isFinite(m2) ? m1 * m2 : Infinity;

      const cy = 190;
      const scale = 3.4;
      const xL1 = 220;
      const xL2 = xL1 + d * scale;
      const xO = Math.max(35, xL1 - u1 * scale);
      const hO = 26;
      const xI1 = xL1 + v1 * scale;
      const hI1 = m1 * hO;

      let raysNode: React.ReactNode = null;
      let imgNode: React.ReactNode = null;

      if (Number.isFinite(v1) && xI1 > xL1 && xI1 < 640) {
        const rawXI2 = Number.isFinite(v2) ? xL2 + v2 * scale : NaN;
        const clampedXI2 = Number.isFinite(rawXI2) ? Math.max(45, Math.min(645, rawXI2)) : NaN;
        const hI2 = Number.isFinite(mTot) ? Math.max(-130, Math.min(130, mTot * hO)) : 0;

        let l2Rays: React.ReactNode = null;
        if (Number.isFinite(v2)) {
          if (v2 < 0) {
            const slopeA = (cy - hI1 - (cy - hI2)) / (xL2 - rawXI2);
            const slopeB = (cy - (cy - hI1)) / (xL2 - xI1);
            const xEnd = 650;
            l2Rays = (
              <>
                <line x1={Number(xL2.toFixed(1))} y1={Number((cy - hI1).toFixed(1))} x2={xEnd} y2={Number((cy - hI1 + slopeA * (xEnd - xL2)).toFixed(1))} stroke={pal.amber} strokeWidth={1.8} />
                <line x1={Number(xI1.toFixed(1))} y1={Number((cy - hI1).toFixed(1))} x2={xEnd} y2={Number((cy + slopeB * (xEnd - xL2)).toFixed(1))} stroke={pal.red} strokeWidth={1.5} />
                <line x1={Number(xL2.toFixed(1))} y1={Number((cy - hI1).toFixed(1))} x2={Number(clampedXI2.toFixed(1))} y2={Number((cy - hI2).toFixed(1))} stroke={pal.amber} strokeWidth={1.3} strokeDasharray="4,4" />
                <line x1={Number(xL2.toFixed(1))} y1={cy} x2={Number(clampedXI2.toFixed(1))} y2={Number((cy - hI2).toFixed(1))} stroke={pal.red} strokeWidth={1.3} strokeDasharray="4,4" />
              </>
            );
            imgNode = (
              <>
                <line x1={Number(xI1.toFixed(1))} y1={cy} x2={Number(xI1.toFixed(1))} y2={Number((cy - hI1).toFixed(1))} stroke={pal.emerald} strokeWidth={2.6} markerEnd={`url(#${uid}-arr-emerald)`} />
                <text x={Number(xI1.toFixed(1))} y={Number((cy - hI1 + 16).toFixed(1))} textAnchor="middle" className="svg-label" fontSize={11} fontWeight={700} fill={pal.emeraldText}>
                  I₁ (+{fmt(v1, 0)})
                </text>
                <line x1={Number(clampedXI2.toFixed(1))} y1={cy} x2={Number(clampedXI2.toFixed(1))} y2={Number((cy - hI2).toFixed(1))} stroke={pal.red} strokeWidth={2.6} strokeDasharray="5,3" markerEnd={`url(#${uid}-arr-red)`} />
                <text x={Number(clampedXI2.toFixed(1))} y={Number((cy - hI2 + (hI2 < 0 ? 15 : -10)).toFixed(1))} textAnchor="middle" className="svg-label" fontSize={11} fontWeight={700} fill={pal.red}>
                  Virtual I₂ (v₂={fmt(v2, 0)} cm)
                </text>
              </>
            );
          } else {
            const endX = Math.min(650, rawXI2);
            const slopeA = (cy - hI2 - (cy - hI1)) / (rawXI2 - xL2);
            l2Rays = (
              <line x1={Number(xL2.toFixed(1))} y1={Number((cy - hI1).toFixed(1))} x2={Number(endX.toFixed(1))} y2={Number((cy - hI1 + slopeA * (endX - xL2)).toFixed(1))} stroke={pal.amber} strokeWidth={1.8} />
            );
            imgNode = (
              <>
                <line x1={Number(xI1.toFixed(1))} y1={cy} x2={Number(xI1.toFixed(1))} y2={Number((cy - hI1).toFixed(1))} stroke={pal.emerald} strokeWidth={2.6} markerEnd={`url(#${uid}-arr-emerald)`} />
                <text x={Number(xI1.toFixed(1))} y={Number((cy - hI1 + 16).toFixed(1))} textAnchor="middle" className="svg-label" fontSize={11} fontWeight={700} fill={pal.emeraldText}>
                  I₁ (+{fmt(v1, 0)})
                </text>
                {rawXI2 <= 650 ? (
                  <>
                    <line x1={Number(rawXI2.toFixed(1))} y1={cy} x2={Number(rawXI2.toFixed(1))} y2={Number((cy - hI2).toFixed(1))} stroke={pal.red} strokeWidth={2.8} markerEnd={`url(#${uid}-arr-red)`} />
                    <text x={Number(rawXI2.toFixed(1))} y={Number((cy - hI2 - 10).toFixed(1))} textAnchor="middle" className="svg-label" fontSize={11} fontWeight={700} fill={pal.red}>
                      Real I₂ (+{fmt(v2, 0)})
                    </text>
                  </>
                ) : (
                  <text x={648} y={cy - 18} textAnchor="end" className="svg-label" fontSize={11} fontWeight={700} fill={pal.red}>
                    Real I₂ at +{fmt(v2, 1)} cm →
                  </text>
                )}
              </>
            );
          }
        } else {
          imgNode = (
            <>
              <line x1={Number(xI1.toFixed(1))} y1={cy} x2={Number(xI1.toFixed(1))} y2={Number((cy - hI1).toFixed(1))} stroke={pal.emerald} strokeWidth={2.6} markerEnd={`url(#${uid}-arr-emerald)`} />
              <text x={Number(xI1.toFixed(1))} y={Number((cy - hI1 + 16).toFixed(1))} textAnchor="middle" className="svg-label" fontSize={11} fontWeight={700} fill={pal.emeraldText}>
                I₁ (+{fmt(v1, 0)})
              </text>
            </>
          );
        }

        raysNode = (
          <>
            <line x1={Number(xO.toFixed(1))} y1={cy - hO} x2={xL1} y2={cy - hO} stroke={pal.blue} strokeWidth={1.8} />
            <line x1={xL1} y1={cy - hO} x2={Number(xI1.toFixed(1))} y2={Number((cy - hI1).toFixed(1))} stroke={pal.blue} strokeWidth={1.8} />
            <line x1={Number(xO.toFixed(1))} y1={cy - hO} x2={Number(xI1.toFixed(1))} y2={Number((cy - hI1).toFixed(1))} stroke={pal.emerald} strokeWidth={1.5} />
            <line x1={Number(xI1.toFixed(1))} y1={Number((cy - hI1).toFixed(1))} x2={Number(xL2.toFixed(1))} y2={Number((cy - hI1).toFixed(1))} stroke={pal.amber} strokeWidth={1.8} />
            {l2Rays}
          </>
        );
      }

      return {
        svgContent: (
          <>
            <SharedSvgDefs uid={uid} pal={pal} isDark={isDark} />
            <line x1={20} y1={cy} x2={660} y2={cy} stroke={pal.axis} strokeWidth={1.2} strokeDasharray="6,4" />
            <text x={30} y={32} className="svg-label" fontSize={12} fontWeight={600} fill={pal.skyText}>
              L₁ (f₁=+15 cm), L₂ (f₂=+20 cm), Separation d = {d} cm
            </text>

            <path d={`M ${xL1} ${cy - 92} Q ${xL1 + 11} ${cy} ${xL1} ${cy + 92} Q ${xL1 - 11} ${cy} ${xL1} ${cy - 92} Z`} fill={`url(#${uid}-glassGrad)`} stroke={pal.glassStroke} strokeWidth={2} />
            <text x={xL1} y={cy - 100} textAnchor="middle" className="svg-label" fontSize={11} fontWeight={700} fill={pal.skyText}>
              L₁ (+15)
            </text>

            <path
              d={`M ${xL2.toFixed(1)} ${cy - 92} Q ${(xL2 + 10).toFixed(1)} ${cy} ${xL2.toFixed(1)} ${cy + 92} Q ${(xL2 - 10).toFixed(1)} ${cy} ${xL2.toFixed(1)} ${cy - 92} Z`}
              fill={`url(#${uid}-glassGrad)`}
              stroke={pal.glassStroke}
              strokeWidth={2}
            />
            <text x={Number(xL2.toFixed(1))} y={cy - 100} textAnchor="middle" className="svg-label" fontSize={11} fontWeight={700} fill={pal.skyText}>
              L₂ (+20)
            </text>

            {raysNode}

            <line x1={Number(xO.toFixed(1))} y1={cy} x2={Number(xO.toFixed(1))} y2={cy - hO} stroke={pal.ink} strokeWidth={3} markerEnd={`url(#${uid}-arr-slate)`} />
            <text x={Number(xO.toFixed(1))} y={cy - hO - 10} textAnchor="middle" className="svg-label" fontSize={11} fontWeight={700} fill={pal.ink}>
              O (−{u1})
            </text>
            {imgNode}
          </>
        ),
        readouts: [
          {
            labelHtml: 'Image I₁ (from L₁)',
            value: `${fmtSigned(v1, 1)} cm`,
            toneClass: 'text-emerald-700 dark:text-emerald-400',
          },
          {
            labelHtml: 'Object u₂ (for L₂)',
            value: `${fmtSigned(u2, 1)} cm`,
            toneClass: 'text-slate-900 dark:text-slate-100',
          },
          {
            labelHtml: 'Final Image v₂',
            value: Number.isFinite(v2) ? `${fmtSigned(v2, 1)} cm` : '∞',
            toneClass: 'text-red-600 dark:text-rose-400',
          },
          {
            labelHtml: 'Net Magnification (m)',
            value: Number.isFinite(mTot) ? `${fmtSigned(mTot, 2)}×` : '∞',
            toneClass: 'text-blue-700 dark:text-sky-400',
          },
        ],
        presets: [
          {
            label: 'Question (d = 45 cm, Virtual I₂)',
            active: u1 === 30 && d === 45,
            onClick: () => setSim((p) => ({ ...p, q8: { u1: 30, d: 45 } })),
          },
          {
            label: 'I₁ at Focus (d = 50 cm, I₂ at ∞)',
            active: u1 === 30 && d === 50,
            onClick: () => setSim((p) => ({ ...p, q8: { u1: 30, d: 50 } })),
          },
          {
            label: 'Real Final Image (d = 65 cm)',
            active: u1 === 30 && d === 65,
            onClick: () => setSim((p) => ({ ...p, q8: { u1: 30, d: 65 } })),
          },
        ],
        sliders: [
          {
            id: 'q8-u1',
            labelHtml: 'Object Distance |u₁|',
            min: 20,
            max: 45,
            step: 1,
            value: u1,
            unit: ' cm',
            onChange: (v) => setSim((p) => ({ ...p, q8: { ...p.q8, u1: v } })),
          },
          {
            id: 'q8-d',
            labelHtml: 'Lens Separation d',
            min: 36,
            max: 75,
            step: 1,
            value: d,
            unit: ' cm',
            onChange: (v) => setSim((p) => ({ ...p, q8: { ...p.q8, d: v } })),
          },
        ],
      };
    }

    if (activeQ === 8) {
      const { A, iDeg } = sim.q9;
      const mu = Math.sqrt(3);
      const icDeg = Math.asin(1 / mu) * RAD;
      const Amax = 2 * icDeg;
      const res = tracePrism(A, mu, iDeg);

      const noEmergence = A > Amax;
      const badgeFill = noEmergence || res.tir ? pal.badgeTirBg : pal.badgeMinBg;
      const badgeStroke = noEmergence || res.tir ? pal.badgeTirStroke : pal.badgeMinStroke;
      const badgeCol = noEmergence || res.tir ? pal.badgeTirText : pal.badgeMinText;

      let statusNode: React.ReactNode = 'Ray Emerges Normally';
      if (noEmergence) {
        statusNode = (
          <>
            A &gt; 2i<tspan dy="2.5" fontSize="7.5">c</tspan><tspan dy="-2.5">: No Emergence Possible!</tspan>
          </>
        );
      } else if (res.tir) {
        statusNode = 'TIR at Face 2 (Increase i)';
      } else if (Math.abs(iDeg - res.im) < 0.8) {
        statusNode = (
          <>
            Minimum Deviation (δ<tspan dy="2.5" fontSize="7.5">m</tspan><tspan dy="-2.5"> = {fmt(res.dm, 1)}°)</tspan>
          </>
        );
      }

      return {
        svgContent: (
          <>
            <SharedSvgDefs uid={uid} pal={pal} isDark={isDark} />
            <PrismRayDiagram uid={uid} pal={pal} cx={260} topY={62} height={232} A_deg={A} muRel={mu} i_deg={iDeg} inWater={false} res={res} />

            <rect x={462} y={34} width={200} height={196} rx={10} fill={pal.infoCardBg} stroke={pal.infoCardBorder} strokeWidth={1.2} />
            <text x={476} y={58} className="svg-label" fontSize={11.5} fontWeight={700} fill={pal.ink}>
              Glass μ = √3 (1.732)
            </text>
            <line x1={476} y1={68} x2={648} y2={68} stroke={pal.infoCardBorder} strokeWidth={1} />
            <text x={476} y={90} className="svg-label" fontSize={11} fill={pal.textMuted}>
              Critical Angle i<tspan dy="3" fontSize="8.5">c</tspan><tspan dy="-3">:</tspan>
            </text>
            <text x={648} y={90} textAnchor="end" className="svg-label" fontSize={11.5} fontWeight={700} fill={pal.ink}>
              {fmt(icDeg, 2)}°
            </text>
            <text x={476} y={114} className="svg-label" fontSize={11} fill={pal.textMuted}>
              Limit A<tspan dy="3" fontSize="8.5">max</tspan><tspan dy="-3"> = 2i</tspan><tspan dy="3" fontSize="8.5">c</tspan><tspan dy="-3">:</tspan>
            </text>
            <text x={648} y={114} textAnchor="end" className="svg-label" fontSize={11.5} fontWeight={700} fill={pal.amberText}>
              {fmt(Amax, 2)}°
            </text>
            <text x={476} y={138} className="svg-label" fontSize={11} fill={pal.textMuted}>
              Current Prism A:
            </text>
            <text x={648} y={138} textAnchor="end" className="svg-label" fontSize={11.5} fontWeight={700} fill={noEmergence ? pal.red : pal.skyText}>
              {fmt(A, 1)}°
            </text>
            <text x={476} y={162} className="svg-label" fontSize={11} fill={pal.textMuted}>
              Min Deviation δ<tspan dy="3" fontSize="8.5">m</tspan><tspan dy="-3">:</tspan>
            </text>
            <text x={648} y={162} textAnchor="end" className="svg-label" fontSize={11.5} fontWeight={700} fill={pal.emerald}>
              {Number.isFinite(res.dm) ? `${fmt(res.dm, 1)}°` : 'None (TIR)'}
            </text>
            <rect x={474} y={180} width={176} height={36} rx={6} fill={badgeFill} stroke={badgeStroke} strokeWidth={1} />
            <text x={562} y={202} textAnchor="middle" className="svg-label" fontSize={10.2} fontWeight={700} fill={badgeCol}>
              {statusNode}
            </text>
          </>
        ),
        readouts: [
          {
            labelHtml: 'Incidence / Emergence',
            value: `i=${fmt(iDeg, 1)}°, e=${res.tir ? 'TIR' : fmt(res.e, 1) + '°'}`,
            toneClass: 'text-slate-900 dark:text-slate-100',
          },
          {
            labelHtml: 'Internal Angles (r₁, r₂)',
            value: `${fmt(res.r1, 1)}°, ${fmt(res.r2, 1)}°`,
            toneClass: res.tir ? 'text-red-600 dark:text-rose-400' : 'text-slate-900 dark:text-slate-100',
          },
          {
            labelHtml: 'Deviation (δ)',
            value: res.tir ? 'TIR' : `${fmt(res.delta, 1)}°`,
            toneClass: 'text-blue-700 dark:text-sky-400',
          },
          {
            labelHtml: 'Emergence Limit A<sub>max</sub>',
            value: `${fmt(Amax, 2)}°`,
            toneClass: 'text-amber-700 dark:text-amber-400',
          },
        ],
        presets: [
          {
            label: 'Question: A = 60°, i = 60° (δₘ = A)',
            active: Math.abs(A - 60) < 0.3 && Math.abs(iDeg - 60) < 0.5,
            onClick: () => setSim((p) => ({ ...p, q9: { A: 60, iDeg: 60 } })),
          },
          {
            label: 'At Limit: A = 70°, i = 85°',
            active: Math.abs(A - 70) < 0.3,
            onClick: () => setSim((p) => ({ ...p, q9: { A: 70, iDeg: 85 } })),
          },
          {
            label: 'Beyond Limit: A = 74° (Always TIR)',
            active: Math.abs(A - 74) < 0.3,
            onClick: () => setSim((p) => ({ ...p, q9: { A: 74, iDeg: 85 } })),
          },
        ],
        sliders: [
          {
            id: 'q9-A',
            labelHtml: 'Prism Angle A',
            min: 45,
            max: 78,
            step: 0.5,
            value: A,
            unit: '°',
            onChange: (v) => setSim((p) => ({ ...p, q9: { ...p.q9, A: v } })),
          },
          {
            id: 'q9-i',
            labelHtml: 'Angle of Incidence i',
            min: 20,
            max: 88,
            step: 0.5,
            value: iDeg,
            unit: '°',
            onChange: (v) => setSim((p) => ({ ...p, q9: { ...p.q9, iDeg: v } })),
          },
        ],
      };
    }

    // Q10
    const { A, iDeg } = sim.q10;
    const mu = 1.532;
    const res = tracePrism(A, mu, iDeg);
    const thinDm = (mu - 1) * A;
    const approxErr = Number.isFinite(res.dm) ? Math.abs(res.dm - thinDm) : NaN;

    return {
      svgContent: (
        <>
          <SharedSvgDefs uid={uid} pal={pal} isDark={isDark} />
          <PrismRayDiagram uid={uid} pal={pal} cx={245} topY={62} height={232} A_deg={A} muRel={mu} i_deg={iDeg} inWater={false} res={res} />

          <rect x={448} y={34} width={214} height={208} rx={10} fill={pal.infoCardBg} stroke={pal.infoCardBorder} strokeWidth={1.2} />
          <text x={462} y={58} className="svg-label" fontSize={11.5} fontWeight={700} fill={pal.ink}>
            Exact vs. Thin-Prism (μ=1.532)
          </text>
          <line x1={462} y1={68} x2={648} y2={68} stroke={pal.infoCardBorder} strokeWidth={1} />
          <text x={462} y={92} className="svg-label" fontSize={11} fill={pal.textMuted}>
            Exact δ<tspan dy="3" fontSize="8.5">m</tspan><tspan dy="-3">:</tspan>
          </text>
          <text x={648} y={92} textAnchor="end" className="svg-label" fontSize={12} fontWeight={700} fill={pal.emerald}>
            {Number.isFinite(res.dm) ? `${fmt(res.dm, 2)}°` : '—'}
          </text>
          <text x={462} y={118} className="svg-label" fontSize={11} fill={pal.textMuted}>
            Thin Approx (μ−1)A:
          </text>
          <text x={648} y={118} textAnchor="end" className="svg-label" fontSize={12} fontWeight={700} fill={pal.blue}>
            {fmt(thinDm, 2)}°
          </text>
          <text x={462} y={144} className="svg-label" fontSize={11} fill={pal.textMuted}>
            Formula Difference:
          </text>
          <text x={648} y={144} textAnchor="end" className="svg-label" fontSize={11.5} fontWeight={700} fill={approxErr < 0.2 ? pal.emerald : pal.amberText}>
            {Number.isFinite(approxErr) ? `${fmt(approxErr, 2)}°` : '—'}
          </text>
          <text x={462} y={170} className="svg-label" fontSize={11} fill={pal.textMuted}>
            Critical Angle i<tspan dy="3" fontSize="8.5">c</tspan><tspan dy="-3">:</tspan>
          </text>
          <text x={648} y={170} textAnchor="end" className="svg-label" fontSize={11.5} fontWeight={700} fill={pal.ink}>
            {fmt(res.ic, 2)}°
          </text>
          <rect
            x={460}
            y={188}
            width={190}
            height={38}
            rx={6}
            fill={res.tir ? pal.badgeTirBg : pal.badgeNormalBg}
            stroke={res.tir ? pal.badgeTirStroke : pal.badgeNormalStroke}
            strokeWidth={1}
          />
          <text x={555} y={211} textAnchor="middle" className="svg-label" fontSize={10.5} fontWeight={700} fill={res.tir ? pal.badgeTirText : pal.badgeNormalText}>
            {res.tir ? (
              <>
                TIR at Face 2 (r₂ = {fmt(res.r2, 1)}° &gt; i<tspan dy="2.5" fontSize="7.5">c</tspan><tspan dy="-2.5">)</tspan>
              </>
            ) : A <= 10 ? (
              'Thin-Prism Regime Accurate ✓'
            ) : (
              'Large-Angle Prism Regime'
            )}
          </text>
        </>
      ),
      readouts: [
        {
          labelHtml: 'Prism Angle (A)',
          value: `${fmt(A, 1)}°`,
          toneClass: 'text-slate-900 dark:text-slate-100',
        },
        {
          labelHtml: 'Internal (r₁, r₂)',
          value: `${fmt(res.r1, 1)}°, ${fmt(res.r2, 1)}°`,
          toneClass: res.tir ? 'text-red-600 dark:text-rose-400' : 'text-slate-900 dark:text-slate-100',
        },
        {
          labelHtml: 'Exact δ<sub>m</sub>',
          value: Number.isFinite(res.dm) ? `${fmt(res.dm, 2)}°` : '—',
          toneClass: 'text-emerald-700 dark:text-emerald-400',
        },
        {
          labelHtml: 'Thin Approx (μ−1)A',
          value: `${fmt(thinDm, 2)}°`,
          toneClass: 'text-blue-700 dark:text-sky-400',
        },
      ],
      presets: [
        {
          label: 'Part (a): A=60°, i=50° (δₘ=40°)',
          active: Math.abs(A - 60) < 0.3 && Math.abs(iDeg - 50) < 0.5,
          onClick: () => setSim((p) => ({ ...p, q10: { A: 60, iDeg: 50 } })),
        },
        {
          label: 'Part (b): Normal Incidence i=0° (TIR)',
          active: Math.abs(A - 60) < 0.3 && Math.abs(iDeg) < 0.5,
          onClick: () => setSim((p) => ({ ...p, q10: { A: 60, iDeg: 0 } })),
        },
        {
          label: "Part (c): Thin Prism A'=6°",
          active: Math.abs(A - 6) < 0.3,
          onClick: () => setSim((p) => ({ ...p, q10: { A: 6, iDeg: 4.6 } })),
        },
      ],
      sliders: [
        {
          id: 'q10-A',
          labelHtml: 'Prism Angle A',
          min: 4,
          max: 65,
          step: 1,
          value: A,
          unit: '°',
          onChange: (v) => setSim((p) => ({ ...p, q10: { ...p.q10, A: v } })),
        },
        {
          id: 'q10-i',
          labelHtml: 'Angle of Incidence i',
          min: 0,
          max: 80,
          step: 0.5,
          value: iDeg,
          unit: '°',
          onChange: (v) => setSim((p) => ({ ...p, q10: { ...p.q10, iDeg: v } })),
        },
      ],
    };
  }, [activeQ, sim, pal, isDark, uid]);

  return (
    <div className="ray-practice min-h-[calc(100vh-4rem)] bg-[#FAFAFA] dark:bg-[#090D16] text-slate-900 dark:text-slate-100 transition-colors">
      {/* Sub-header & Question Navigation */}
      <header className="bg-white/95 dark:bg-[#0D1322]/95 border-b border-slate-200 dark:border-slate-800 transition-colors">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4 space-y-3.5">
          {/* Top Breadcrumb + Back Link */}
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
            <div className="flex items-center gap-2">
              <button
                type="button"
                id="practice-back-to-ch9-btn"
                onClick={() => onNavigateStudy('XII', 9)}
                className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/80 hover:bg-indigo-50 dark:hover:bg-slate-800 hover:border-indigo-300 dark:hover:border-sky-700 text-slate-700 dark:text-slate-200 font-semibold transition-colors cursor-pointer"
              >
                <span aria-hidden="true">←</span>
                <span>Back to Ch 9 Notes</span>
              </button>
              <button
                type="button"
                onClick={onNavigateExplore}
                className="hidden sm:inline-flex items-center px-2.5 py-1 rounded-full text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white transition-colors cursor-pointer"
              >
                Explore Hub
              </button>
            </div>
            <span className="text-[11px] font-semibold uppercase tracking-wider text-blue-700 dark:text-cyan-400">
              CBSE Class XII Physics (Code 042) &middot; 2026–27 Syllabus
            </span>
          </div>

          {/* Title & Score / Reset / Prev-Next Row */}
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h1 className="font-editorial text-2xl sm:text-3xl font-medium tracking-tight text-slate-900 dark:text-white">
                Chapter 9: Ray Optics — Interactive Problem Set
              </h1>
            </div>
            <div className="flex flex-wrap items-center gap-2 sm:gap-2.5">
              <div
                id="practice-score-badge"
                className="text-xs sm:text-sm font-medium px-3 py-1.5 rounded-full bg-slate-100 dark:bg-slate-800/90 text-slate-700 dark:text-slate-200 border border-slate-200 dark:border-slate-700 tabular-nums"
              >
                Verified:{' '}
                <span id="verified-count" className="font-bold text-blue-700 dark:text-cyan-400">
                  {verifiedCount}
                </span>{' '}
                / {TOTAL_QUESTIONS}
              </div>
              <button
                id="practice-reset-progress-btn"
                type="button"
                onClick={handleResetProgress}
                className="px-2.5 py-1.5 text-xs font-semibold rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-[#111827] text-slate-600 dark:text-slate-300 hover:text-rose-700 dark:hover:text-rose-400 hover:border-rose-300 dark:hover:border-rose-700 transition-colors cursor-pointer"
                title="Clear all saved answers and verified badges"
              >
                Reset Progress
              </button>
              <button
                id="practice-prev-btn"
                type="button"
                disabled={activeQ === 0}
                onClick={() => selectQuestion(activeQ - 1)}
                className="px-2.5 py-1.5 text-xs sm:text-sm font-medium rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#111827] text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed"
                title="Previous Question"
              >
                ← Prev
              </button>
              <button
                id="practice-next-btn"
                type="button"
                disabled={activeQ === TOTAL_QUESTIONS - 1}
                onClick={() => selectQuestion(activeQ + 1)}
                className="px-2.5 py-1.5 text-xs sm:text-sm font-medium rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#111827] text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed"
                title="Next Question"
              >
                Next →
              </button>
            </div>
          </div>

          {/* Question Navigation Tabs */}
          <nav id="practice-question-tabs" className="flex flex-wrap gap-1.5" aria-label="Questions">
            {RAY_OPTICS_QUESTIONS.map((q, idx) => {
              const isActive = idx === activeQ;
              const isDone = Boolean(progress.verified[idx]);
              return (
                <button
                  key={q.id}
                  type="button"
                  data-question-tab={q.questionNumber}
                  onClick={() => selectQuestion(idx)}
                  aria-current={isActive ? 'step' : undefined}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all flex items-center gap-1.5 cursor-pointer ${
                    isActive
                      ? 'bg-blue-600 dark:bg-cyan-500 text-white dark:text-slate-950 shadow-sm'
                      : 'bg-slate-100 dark:bg-slate-800/80 text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700 font-medium'
                  }`}
                >
                  <span>{q.shortTab}</span>
                  {isDone && (
                    <span
                      className={`font-bold ${
                        isActive
                          ? 'text-emerald-200 dark:text-emerald-950'
                          : 'text-emerald-600 dark:text-emerald-400'
                      }`}
                    >
                      ✓
                    </span>
                  )}
                </button>
              );
            })}
          </nav>
        </div>
      </header>

      {/* Main Split Workspace */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 py-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
          {/* Left Column: Question Statement, Answer Check & Solution */}
          <section className="lg:col-span-5 space-y-4">
            <article className="bg-white dark:bg-[#111827] rounded-xl border border-slate-200 dark:border-slate-800 shadow-xs p-5">
              <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                <span className="inline-flex items-center px-2.5 py-0.5 rounded-md text-xs font-bold bg-blue-50 dark:bg-cyan-950/60 text-blue-700 dark:text-cyan-300 border border-blue-200 dark:border-cyan-800/60">
                  Question {currentQuestion.questionNumber} of {TOTAL_QUESTIONS}
                </span>
                <span className="text-xs font-medium text-slate-500 dark:text-slate-400">
                  {currentQuestion.topic}
                </span>
              </div>
              <h2 className="text-base sm:text-lg font-bold text-slate-900 dark:text-white mb-3 leading-snug">
                {currentQuestion.title}
              </h2>
              <div
                className="text-sm text-slate-700 dark:text-slate-300 space-y-2.5 leading-relaxed"
                dangerouslySetInnerHTML={{ __html: currentQuestion.bodyHtml }}
              />
            </article>

            {/* Self-Check Numerical Verification Card */}
            <section className="bg-white dark:bg-[#111827] rounded-xl border border-slate-200 dark:border-slate-800 shadow-xs p-5">
              <div className="flex items-center justify-between gap-2 mb-3">
                <h3 className="text-sm font-bold text-slate-900 dark:text-white">
                  Check Your Calculations
                </h3>
                <span
                  className={`text-xs ${
                    currentFeedback
                      ? isCurrentVerified
                        ? 'font-semibold text-emerald-700 dark:text-emerald-400'
                        : 'font-semibold text-amber-700 dark:text-amber-400'
                      : isCurrentVerified
                      ? 'font-semibold text-emerald-700 dark:text-emerald-400'
                      : 'font-medium text-slate-500 dark:text-slate-400'
                  }`}
                >
                  {currentFeedback
                    ? isCurrentVerified
                      ? 'All parts verified ✓'
                      : 'Review highlighted parts'
                    : isCurrentVerified
                    ? 'All parts verified ✓'
                    : 'Enter values to verify'}
                </span>
              </div>

              <form onSubmit={handleVerifySubmit} className="space-y-3">
                <div className="space-y-2.5">
                  {currentQuestion.checks.map((c) => (
                    <div
                      key={`${currentQuestion.id}-${c.key}`}
                      className="flex flex-col sm:flex-row sm:items-center justify-between gap-1.5"
                    >
                      <label
                        htmlFor={`chk-${currentQuestion.id}-${c.key}`}
                        className="text-xs font-medium text-slate-700 dark:text-slate-300"
                        dangerouslySetInnerHTML={{ __html: c.labelHtml }}
                      />
                      <div className="flex items-center gap-1.5">
                        <input
                          id={`chk-${currentQuestion.id}-${c.key}`}
                          name={c.key}
                          type="number"
                          step="any"
                          placeholder={c.placeholder}
                          value={currentInputs[c.key] ?? ''}
                          onChange={(e) => handleInputChange(c.key, e.target.value)}
                          className="w-32 px-2.5 py-1.5 text-xs sm:text-sm rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#090D16] text-slate-900 dark:text-slate-100 placeholder-slate-400 dark:placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500 dark:focus:ring-cyan-400"
                        />
                        <span className="text-xs text-slate-500 dark:text-slate-400 w-6">
                          {c.unit}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="flex flex-wrap items-center gap-2 pt-1">
                  <button
                    type="submit"
                    className="px-4 py-2 rounded-lg bg-blue-600 hover:bg-blue-700 dark:bg-cyan-500 dark:hover:bg-cyan-400 text-white dark:text-slate-950 text-xs sm:text-sm font-semibold shadow-2xs transition cursor-pointer"
                  >
                    Verify Answers
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setSolutionOpen((prev) => prev.map((v, i) => (i === activeQ ? !v : v)))
                    }
                    className="px-3.5 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800/80 hover:bg-slate-50 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-200 text-xs sm:text-sm font-medium transition cursor-pointer"
                  >
                    {isCurrentSolutionOpen ? 'Hide Step-by-Step Solution' : 'Show Step-by-Step Solution'}
                  </button>
                </div>
              </form>

              {currentFeedback && (
                <div
                  className={`mt-3 text-xs sm:text-sm p-3 rounded-lg border space-y-1 ${
                    isCurrentVerified
                      ? 'bg-emerald-50 dark:bg-emerald-950/40 border-emerald-200 dark:border-emerald-800/70'
                      : 'bg-slate-50 dark:bg-slate-900/70 border-slate-200 dark:border-slate-800'
                  }`}
                >
                  {currentFeedback.map((fb) => {
                    if (fb.status === 'empty') {
                      return (
                        <div key={fb.key} className="text-amber-700 dark:text-amber-400">
                          • <span dangerouslySetInnerHTML={{ __html: fb.labelHtml }} />: Enter a numerical value.
                        </div>
                      );
                    }
                    if (fb.status === 'ok') {
                      return (
                        <div key={fb.key} className="text-emerald-700 dark:text-emerald-400 font-medium">
                          ✓ <span dangerouslySetInnerHTML={{ __html: fb.labelHtml }} />: Correct ({fb.val}
                          {fb.unit ? ` ${fb.unit}` : ''})
                        </div>
                      );
                    }
                    return (
                      <div key={fb.key} className="text-red-600 dark:text-rose-400">
                        ✗ <span dangerouslySetInnerHTML={{ __html: fb.labelHtml }} />: Check sign/calculation (use the interactive diagram or solution to verify).
                      </div>
                    );
                  })}
                </div>
              )}
            </section>

            {/* Step-by-Step CBSE Solution */}
            {isCurrentSolutionOpen && (
              <section className="bg-white dark:bg-[#111827] rounded-xl border border-blue-200 dark:border-cyan-900/70 shadow-xs p-5">
                <div className="flex items-center justify-between gap-2 mb-2">
                  <h3 className="text-sm font-bold text-blue-900 dark:text-cyan-300">
                    Step-by-Step CBSE Solution
                  </h3>
                  <span className="text-xs text-blue-600 dark:text-cyan-400 font-medium">
                    NCERT Sign Convention
                  </span>
                </div>
                <div
                  className="text-sm text-slate-700 dark:text-slate-300 space-y-2 leading-relaxed"
                  dangerouslySetInnerHTML={{ __html: currentQuestion.solutionHtml }}
                />
              </section>
            )}
          </section>

          {/* Right Column: Interactive Optical Diagram & Controls */}
          <section className="lg:col-span-7 space-y-4">
            <div className="bg-white dark:bg-[#111827] rounded-xl border border-slate-200 dark:border-slate-800 shadow-xs overflow-hidden">
              <div className="px-4 py-3 border-b border-slate-200 dark:border-slate-800 bg-slate-50/90 dark:bg-[#0D1322] flex flex-wrap items-center justify-between gap-2">
                <div className="min-w-0">
                  <h3 className="text-sm font-bold text-slate-900 dark:text-white">
                    {currentQuestion.simTitle}
                  </h3>
                  <p
                    className="text-xs text-slate-500 dark:text-slate-400"
                    dangerouslySetInnerHTML={{ __html: currentQuestion.simSubtitleHtml }}
                  />
                </div>
                <button
                  type="button"
                  onClick={handleResetCurrentSim}
                  className="px-3 py-1.5 rounded-lg text-xs font-semibold bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-700 transition shrink-0 cursor-pointer"
                >
                  Reset to Question Values
                </button>
              </div>

              {/* Responsive Theme-Aware SVG Canvas */}
              <div className="p-3 bg-white dark:bg-[#111827]">
                <svg
                  viewBox="0 0 680 370"
                  className="w-full h-auto rounded-lg border border-slate-100 dark:border-slate-800 bg-slate-50/50 dark:bg-[#0b111e]"
                  role="img"
                  aria-label={currentQuestion.simTitle}
                >
                  {activeSimView.svgContent}
                </svg>
              </div>

              {/* Live Calculated Readouts */}
              <div className="px-4 py-3 bg-slate-50/80 dark:bg-[#0D1322] border-t border-slate-200 dark:border-slate-800 grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                {activeSimView.readouts.map((ro, idx) => (
                  <div
                    key={idx}
                    className="bg-white dark:bg-[#111827] rounded-lg p-2.5 border border-slate-200 dark:border-slate-800"
                  >
                    <div
                      className="text-[11px] text-slate-500 dark:text-slate-400"
                      dangerouslySetInnerHTML={{ __html: ro.labelHtml }}
                    />
                    <div className={`text-xs sm:text-sm font-bold ${ro.toneClass}`}>
                      {ro.value}
                    </div>
                  </div>
                ))}
              </div>

              {/* Interactive Presets & Sliders */}
              <div className="p-4 border-t border-slate-200 dark:border-slate-800 space-y-3">
                <div className="flex flex-wrap items-center gap-1.5">
                  <span className="text-xs font-semibold text-slate-500 dark:text-slate-400 mr-1">
                    Quick Presets:
                  </span>
                  {activeSimView.presets.map((p) => (
                    <button
                      key={p.label}
                      type="button"
                      onClick={p.onClick}
                      className={`px-2.5 py-1 rounded-md text-xs transition cursor-pointer ${
                        p.active
                          ? 'font-semibold bg-blue-600 dark:bg-cyan-500 text-white dark:text-slate-950 shadow-2xs'
                          : 'font-medium bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
                      }`}
                    >
                      {p.label}
                    </button>
                  ))}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {activeSimView.sliders.map((s) => {
                    const decimals = s.step < 1 ? (s.step < 0.1 ? 2 : 1) : 0;
                    return (
                      <div key={s.id} className="space-y-1">
                        <div className="flex items-center justify-between text-xs">
                          <label
                            htmlFor={s.id}
                            className="font-medium text-slate-700 dark:text-slate-300"
                            dangerouslySetInnerHTML={{ __html: s.labelHtml }}
                          />
                          <span className="font-bold text-blue-700 dark:text-cyan-400 tabular-nums">
                            {fmt(s.value, decimals)}
                            {s.unit}
                          </span>
                        </div>
                        <input
                          id={s.id}
                          type="range"
                          min={s.min}
                          max={s.max}
                          step={s.step}
                          value={s.value}
                          onChange={(e) => s.onChange(parseFloat(e.target.value))}
                          className="w-full cursor-pointer accent-blue-600 dark:accent-cyan-400"
                        />
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </section>
        </div>
      </main>
    </div>
  );
};
