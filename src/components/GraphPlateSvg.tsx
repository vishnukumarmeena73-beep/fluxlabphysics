import React, { useId } from 'react';
import type { PolarityOption } from '../data/graphsAtlasData';

interface GraphPlateSvgProps {
  plateId: string;
  caseId?: string;
  polarity?: PolarityOption;
  title: string;
  variant?: 'card' | 'zoom';
}

type MapFn = (v: number) => number;

/** Sample a continuous curve y = fn(x) smoothly across [xMin, xMax]. */
function sampleCurve(
  fn: (x: number) => number,
  xMin: number,
  xMax: number,
  steps: number,
  mapX: MapFn,
  mapY: MapFn,
): string {
  const cmds: string[] = [];
  for (let i = 0; i <= steps; i++) {
    const x = xMin + ((xMax - xMin) * i) / steps;
    const yVal = fn(x);
    if (!Number.isFinite(yVal)) continue;
    cmds.push(`${cmds.length === 0 ? 'M' : 'L'} ${mapX(x).toFixed(2)} ${mapY(yVal).toFixed(2)}`);
  }
  return cmds.join(' ');
}

/** Build a closed SVG path under y = fn(x) down/up to a baseline value for gradient fills. */
function sampleAreaPath(
  fn: (x: number) => number,
  xMin: number,
  xMax: number,
  steps: number,
  mapX: MapFn,
  mapY: MapFn,
  baselineYVal: number,
): string {
  const curve = sampleCurve(fn, xMin, xMax, steps, mapX, mapY);
  if (!curve) return '';
  const baseY = mapY(baselineYVal).toFixed(2);
  return `${curve} L ${mapX(xMax).toFixed(2)} ${baseY} L ${mapX(xMin).toFixed(2)} ${baseY} Z`;
}

/** Sample a parametric curve (x(t), y(t)) for vertical-tangent shapes like x^(1/2). */
function sampleParametric(
  pointFn: (t: number) => [number, number],
  tMin: number,
  tMax: number,
  steps: number,
): string {
  const cmds: string[] = [];
  for (let i = 0; i <= steps; i++) {
    const t = tMin + ((tMax - tMin) * i) / steps;
    const [x, y] = pointFn(t);
    if (!Number.isFinite(x) || !Number.isFinite(y)) continue;
    cmds.push(`${cmds.length === 0 ? 'M' : 'L'} ${x.toFixed(2)} ${y.toFixed(2)}`);
  }
  return cmds.join(' ');
}

function buildDottedGrid(
  x0: number,
  yBottom: number,
  x1: number,
  yTop: number,
  cols = 5,
  rows = 4,
) {
  const lines: React.ReactNode[] = [];
  for (let c = 1; c < cols; c++) {
    const x = x0 + ((x1 - x0) * c) / cols;
    lines.push(
      <line
        key={`vc-${c}`}
        x1={x}
        y1={yTop}
        x2={x}
        y2={yBottom}
        className="ga-grid"
        strokeWidth="0.9"
        strokeDasharray="2 3"
      />,
    );
  }
  for (let r = 1; r < rows; r++) {
    const y = yTop + ((yBottom - yTop) * r) / rows;
    lines.push(
      <line
        key={`hr-${r}`}
        x1={x0}
        y1={y}
        x2={x1}
        y2={y}
        className="ga-grid"
        strokeWidth="0.9"
        strokeDasharray="2 3"
      />,
    );
  }
  return lines;
}

/** SVG typographic subscript span (never renders literal underscores). */
const Sub: React.FC<{ children: React.ReactNode; after?: string }> = ({ children, after }) => (
  <>
    <tspan dy="3.4" fontSize="7.8">
      {children}
    </tspan>
    {after ? <tspan dy="-3.4">{after}</tspan> : null}
  </>
);

/** SVG typographic superscript span (never renders literal carets). */
const Sup: React.FC<{ children: React.ReactNode; after?: string }> = ({ children, after }) => (
  <>
    <tspan dy="-3.6" fontSize="7.8">
      {children}
    </tspan>
    {after ? <tspan dy="3.6">{after}</tspan> : null}
  </>
);

export const GraphPlateSvg: React.FC<GraphPlateSvgProps> = ({
  plateId,
  caseId,
  polarity = 'both',
  title,
  variant = 'card',
}) => {
  const uid = useId().replace(/:/g, '');
  const activeId = caseId || plateId;
  const scopeId = `${plateId}-${caseId || 'base'}-${uid}`;

  const arrowId = `arrow-${scopeId}`;
  const gradCyanId = `grad-cyan-${scopeId}`;
  const gradIndigoId = `grad-indigo-${scopeId}`;
  const gradRoseUpId = `grad-rose-up-${scopeId}`;
  const gradAmberId = `grad-amber-${scopeId}`;
  const gradEmeraldId = `grad-emerald-${scopeId}`;

  const renderQuad1Axes = ({
    x0 = 58,
    y0 = 192,
    x1 = 350,
    y1 = 22,
    yLabel,
    xLabel,
    originLabel = 'O',
    showGrid = true,
  }: {
    x0?: number;
    y0?: number;
    x1?: number;
    y1?: number;
    yLabel: React.ReactNode;
    xLabel: React.ReactNode;
    originLabel?: React.ReactNode;
    showGrid?: boolean;
  }) => (
    <g>
      {showGrid && buildDottedGrid(x0, y0, x1 - 12, y1 + 12)}
      <line
        x1={x0}
        y1={y0 + 6}
        x2={x0}
        y2={y1}
        className="ga-axis"
        strokeWidth="1.65"
        markerEnd={`url(#${arrowId})`}
      />
      <line
        x1={x0 - 6}
        y1={y0}
        x2={x1}
        y2={y0}
        className="ga-axis"
        strokeWidth="1.65"
        markerEnd={`url(#${arrowId})`}
      />
      {originLabel !== null && originLabel !== '' && (
        <text x={x0 - 9} y={y0 + 14} textAnchor="end" fontSize="10" fontWeight="600" className="ga-muted">
          {originLabel}
        </text>
      )}
      <text x={x0 - 10} y={y1 + 8} textAnchor="end" fontSize="10.8" fontWeight="700" className="ga-ink">
        {yLabel}
      </text>
      <text x={x1} y={y0 + 18} textAnchor="end" fontSize="10.8" fontWeight="700" className="ga-ink">
        {xLabel}
      </text>
    </g>
  );

  const renderBipolarAxes = ({
    x0 = 58,
    y0 = 115,
    x1 = 338,
    yTop = 20,
    yBottom = 210,
    yTopLabel,
    yBotLabel,
    xLabel,
  }: {
    x0?: number;
    y0?: number;
    x1?: number;
    yTop?: number;
    yBottom?: number;
    yTopLabel: React.ReactNode;
    yBotLabel: React.ReactNode;
    xLabel: React.ReactNode;
  }) => (
    <g>
      {buildDottedGrid(x0, yBottom - 10, x1 - 10, yTop + 12, 5, 4)}
      {/* Positive vertical axis up */}
      <line
        x1={x0}
        y1={yBottom}
        x2={x0}
        y2={yTop}
        className="ga-axis"
        strokeWidth="1.65"
        markerEnd={`url(#${arrowId})`}
      />
      {/* Zero horizontal axis right */}
      <line
        x1={x0 - 6}
        y1={y0}
        x2={x1}
        y2={y0}
        className="ga-axis"
        strokeWidth="1.65"
        markerEnd={`url(#${arrowId})`}
      />
      <text x={x0 - 9} y={y0 + 4} textAnchor="end" fontSize="10" fontWeight="600" className="ga-muted">
        0
      </text>
      <text x={x0 - 9} y={yTop + 10} textAnchor="end" fontSize="10.5" fontWeight="700" className="ga-ink">
        {yTopLabel}
      </text>
      <text x={x0 - 9} y={yBottom - 3} textAnchor="end" fontSize="10.5" fontWeight="700" className="ga-ink">
        {yBotLabel}
      </text>
      <text x={x1 + 6} y={y0 + 4} textAnchor="start" fontSize="10.8" fontWeight="700" className="ga-ink">
        {xLabel}
      </text>
    </g>
  );

  const renderQuad4Axes = ({
    x0 = 64,
    y0 = 38,
    x1 = 342,
    yBottom = 208,
    yLabel,
    xLabel,
  }: {
    x0?: number;
    y0?: number;
    x1?: number;
    yBottom?: number;
    yLabel: React.ReactNode;
    xLabel: React.ReactNode;
  }) => (
    <g>
      {buildDottedGrid(x0, yBottom - 10, x1 - 12, y0, 5, 4)}
      <line
        x1={x0}
        y1={yBottom}
        x2={x0}
        y2={20}
        className="ga-axis"
        strokeWidth="1.65"
        markerEnd={`url(#${arrowId})`}
      />
      <line
        x1={x0 - 6}
        y1={y0}
        x2={x1}
        y2={y0}
        className="ga-axis"
        strokeWidth="1.65"
        markerEnd={`url(#${arrowId})`}
      />
      <text x={x0 - 8} y={y0 + 4} textAnchor="end" fontSize="10" fontWeight="600" className="ga-muted">
        0
      </text>
      <text x={x0 - 10} y={27} textAnchor="end" fontSize="10.5" fontWeight="700" className="ga-ink">
        {yLabel}
      </text>
      <text x={x1 + 6} y={y0 + 4} textAnchor="start" fontSize="10.8" fontWeight="700" className="ga-ink">
        {xLabel}
      </text>
    </g>
  );

  const renderMiniAxes = (
    x0: number,
    y0: number,
    x1: number,
    y1: number,
    yLabel: React.ReactNode,
    xLabel: React.ReactNode,
  ) => (
    <g>
      <line
        x1={x0}
        y1={y0 + 4}
        x2={x0}
        y2={y1}
        className="ga-axis"
        strokeWidth="1.4"
        markerEnd={`url(#${arrowId})`}
      />
      <line
        x1={x0 - 4}
        y1={y0}
        x2={x1}
        y2={y0}
        className="ga-axis"
        strokeWidth="1.4"
        markerEnd={`url(#${arrowId})`}
      />
      <text x={x0 + 7} y={y1 + 8} fontSize="9.8" fontWeight="700" className="ga-ink">
        {yLabel}
      </text>
      <text x={x1 - 2} y={y0 + 14} textAnchor="end" fontSize="9.8" fontWeight="700" className="ga-ink">
        {xLabel}
      </text>
    </g>
  );

  const opacityPos = polarity === 'negative' ? 0.14 : 1;
  const opacityNeg = polarity === 'positive' ? 0.14 : 1;

  const renderGraphBody = () => {
    switch (activeId) {
      /* ==================== 1. ELECTROSTATIC POTENTIAL ENERGY (U) ==================== */
      case 'u-vs-r':
      case 'g12-electrostatic-potential-energy': {
        const mapX = (r: number) => 66 + ((r - 0.25) / 1.95) * 260;
        const mapY = (u: number) => 115 - u * 84;
        const fnPos = (r: number) => 0.24 / r;
        const fnNeg = (r: number) => -0.24 / r;
        const posCurve = sampleCurve(fnPos, 0.26, 2.2, 72, mapX, mapY);
        const posArea = sampleAreaPath(fnPos, 0.26, 2.2, 72, mapX, mapY, 0);
        const negCurve = sampleCurve(fnNeg, 0.26, 2.2, 72, mapX, mapY);
        const negArea = sampleAreaPath(fnNeg, 0.26, 2.2, 72, mapX, mapY, 0);
        return (
          <g>
            {renderBipolarAxes({ yTopLabel: '+U', yBotLabel: '−U', xLabel: 'r' })}
            <g opacity={opacityPos}>
              <path d={posArea} fill={`url(#${gradCyanId})`} />
              <path d={posCurve} fill="none" className="ga-cyan-s ga-glow" strokeWidth="2.8" strokeLinecap="round" />
              {polarity !== 'negative' && (
                <text x="160" y="54" fontSize="9.8" fontWeight="700" className="ga-cyan-f ga-halo">
                  Like (q<Sub after="q">1</Sub><Sub after=" > 0">2</Sub>)
                </text>
              )}
            </g>
            <g opacity={opacityNeg}>
              <path d={negArea} fill={`url(#${gradRoseUpId})`} />
              <path d={negCurve} fill="none" className="ga-rose-s ga-glow" strokeWidth="2.8" strokeLinecap="round" />
              {polarity !== 'positive' && (
                <text x="160" y="186" fontSize="9.8" fontWeight="700" className="ga-rose-f ga-halo">
                  Unlike (q<Sub after="q">1</Sub><Sub after=" < 0">2</Sub>)
                </text>
              )}
            </g>
          </g>
        );
      }

      case 'u-vs-inv-r': {
        return (
          <g>
            {renderBipolarAxes({ yTopLabel: '+U', yBotLabel: '−U', xLabel: '1/r' })}
            <g opacity={opacityPos}>
              <polygon points="58,115 316,35 316,115" fill={`url(#${gradCyanId})`} />
              <line x1="58" y1="115" x2="316" y2="35" className="ga-cyan-s ga-glow" strokeWidth="2.8" strokeLinecap="round" />
              {polarity !== 'negative' && (
                <text x="176" y="48" fontSize="9.8" fontWeight="700" className="ga-cyan-f ga-halo">
                  Slope = +kq<Sub after="q">1</Sub><Sub>2</Sub>
                </text>
              )}
            </g>
            <g opacity={opacityNeg}>
              <polygon points="58,115 316,195 316,115" fill={`url(#${gradRoseUpId})`} />
              <line x1="58" y1="115" x2="316" y2="195" className="ga-rose-s ga-glow" strokeWidth="2.8" strokeLinecap="round" />
              {polarity !== 'positive' && (
                <text x="176" y="188" fontSize="9.8" fontWeight="700" className="ga-rose-f ga-halo">
                  Slope = −k|q<Sub after="q">1</Sub><Sub after="|">2</Sub>
                </text>
              )}
            </g>
          </g>
        );
      }

      case 'u-vs-inv-r2': {
        // Parametric (t^2, ±t) gives silky-smooth square-root parabola near origin vertical tangent
        const posSqrt = sampleParametric((t) => [58 + 258 * t * t, 115 - 80 * t], 0, 1, 75);
        const posArea = `${posSqrt} L 316 115 L 58 115 Z`;
        const negSqrt = sampleParametric((t) => [58 + 258 * t * t, 115 + 80 * t], 0, 1, 75);
        const negArea = `${negSqrt} L 316 115 L 58 115 Z`;
        return (
          <g>
            {renderBipolarAxes({
              yTopLabel: '+U',
              yBotLabel: '−U',
              xLabel: (
                <>
                  1/r<Sup>2</Sup>
                </>
              ),
            })}
            <g opacity={opacityPos}>
              <path d={posArea} fill={`url(#${gradCyanId})`} />
              <path d={posSqrt} fill="none" className="ga-cyan-s ga-glow" strokeWidth="2.8" strokeLinecap="round" />
              {polarity !== 'negative' && (
                <text x="156" y="46" fontSize="9.8" fontWeight="700" className="ga-cyan-f ga-halo">
                  U ∝ +√(1/r<Sup after=")">2</Sup>
                </text>
              )}
            </g>
            <g opacity={opacityNeg}>
              <path d={negArea} fill={`url(#${gradRoseUpId})`} />
              <path d={negSqrt} fill="none" className="ga-rose-s ga-glow" strokeWidth="2.8" strokeLinecap="round" />
              {polarity !== 'positive' && (
                <text x="156" y="192" fontSize="9.8" fontWeight="700" className="ga-rose-f ga-halo">
                  U ∝ −√(1/r<Sup after=")">2</Sup>
                </text>
              )}
            </g>
          </g>
        );
      }

      /* ==================== 2. ELECTRIC POTENTIAL (V) ==================== */
      case 'v-vs-r':
      case 'g12-electric-potential': {
        const mapX = (r: number) => 66 + ((r - 0.25) / 1.95) * 260;
        const mapY = (v: number) => 115 - v * 84;
        const posPath = sampleCurve((r) => 0.24 / r, 0.26, 2.2, 72, mapX, mapY);
        const posArea = sampleAreaPath((r) => 0.24 / r, 0.26, 2.2, 72, mapX, mapY, 0);
        const negPath = sampleCurve((r) => -0.24 / r, 0.26, 2.2, 72, mapX, mapY);
        const negArea = sampleAreaPath((r) => -0.24 / r, 0.26, 2.2, 72, mapX, mapY, 0);
        return (
          <g>
            {renderBipolarAxes({ yTopLabel: '+V', yBotLabel: '−V', xLabel: 'r' })}
            <path d={posArea} fill={`url(#${gradCyanId})`} />
            <path d={negArea} fill={`url(#${gradRoseUpId})`} />
            <path d={posPath} fill="none" className="ga-cyan-s ga-glow" strokeWidth="2.8" strokeLinecap="round" />
            <path d={negPath} fill="none" className="ga-rose-s ga-glow" strokeWidth="2.8" strokeLinecap="round" />
            <text x="166" y="54" fontSize="10" fontWeight="700" className="ga-cyan-f ga-halo">
              +q (Slope = −E)
            </text>
            <text x="166" y="186" fontSize="10" fontWeight="700" className="ga-rose-f ga-halo">
              −q (V &lt; 0)
            </text>
          </g>
        );
      }

      case 'v-vs-inv-r': {
        return (
          <g>
            {renderBipolarAxes({ yTopLabel: '+V', yBotLabel: '−V', xLabel: '1/r' })}
            {/* +q2 > +q1 */}
            <line x1="58" y1="115" x2="256" y2="30" className="ga-cyan-s ga-glow" strokeWidth="2.8" strokeLinecap="round" />
            <line x1="58" y1="115" x2="318" y2="70" className="ga-indigo-s ga-glow" strokeWidth="2.4" strokeLinecap="round" />
            {/* -q2, -q1 */}
            <line x1="58" y1="115" x2="256" y2="200" className="ga-rose-s ga-glow" strokeWidth="2.8" strokeLinecap="round" />
            <line x1="58" y1="115" x2="318" y2="160" className="ga-amber-s ga-glow" strokeWidth="2.4" strokeLinecap="round" />
            <text x="262" y="34" fontSize="9.8" fontWeight="700" className="ga-cyan-f">
              +q<Sub>2</Sub>
            </text>
            <text x="322" y="70" fontSize="9.8" fontWeight="700" className="ga-indigo-f">
              +q<Sub>1</Sub>
            </text>
            <text x="262" y="204" fontSize="9.8" fontWeight="700" className="ga-rose-f">
              −q<Sub>2</Sub>
            </text>
            <text x="322" y="164" fontSize="9.8" fontWeight="700" className="ga-amber-f">
              −q<Sub>1</Sub>
            </text>
            <text x="148" y="42" fontSize="9" fontWeight="600" className="ga-muted ga-halo">
              |q<Sub after="| > |q">2</Sub><Sub after="|">1</Sub>
            </text>
          </g>
        );
      }

      case 'v-vs-inv-r2': {
        const posSqrt = sampleParametric((t) => [58 + 258 * t * t, 115 - 80 * t], 0, 1, 75);
        const posArea = `${posSqrt} L 316 115 L 58 115 Z`;
        const negSqrt = sampleParametric((t) => [58 + 258 * t * t, 115 + 80 * t], 0, 1, 75);
        const negArea = `${negSqrt} L 316 115 L 58 115 Z`;
        return (
          <g>
            {renderBipolarAxes({
              yTopLabel: '+V',
              yBotLabel: '−V',
              xLabel: (
                <>
                  1/r<Sup>2</Sup>
                </>
              ),
            })}
            <path d={posArea} fill={`url(#${gradCyanId})`} />
            <path d={negArea} fill={`url(#${gradRoseUpId})`} />
            <path d={posSqrt} fill="none" className="ga-cyan-s ga-glow" strokeWidth="2.8" strokeLinecap="round" />
            <path d={negSqrt} fill="none" className="ga-rose-s ga-glow" strokeWidth="2.8" strokeLinecap="round" />
            <text x="164" y="48" fontSize="9.8" fontWeight="700" className="ga-cyan-f ga-halo">
              V ∝ +√(1/r<Sup after=")">2</Sup>
            </text>
            <text x="164" y="190" fontSize="9.8" fontWeight="700" className="ga-rose-f ga-halo">
              V ∝ −√(1/r<Sup after=")">2</Sup>
            </text>
          </g>
        );
      }

      case 'v-shell': {
        const rPx = 152;
        const mapX = (r: number) => 58 + r * (rPx - 58);
        const mapY = (v: number) => 192 - v * 134;
        const decayPath = sampleCurve((r) => 1 / r, 1, 2.95, 70, mapX, mapY);
        const outerArea = sampleAreaPath((r) => 1 / r, 1, 2.95, 70, mapX, mapY, 0);
        return (
          <g>
            {renderQuad1Axes({ yLabel: 'V', xLabel: 'r' })}
            <rect x="58" y="58" width={rPx - 58} height="134" fill={`url(#${gradEmeraldId})`} />
            <path d={outerArea} fill={`url(#${gradCyanId})`} />
            <line x1={rPx} y1="58" x2={rPx} y2="192" className="ga-guide" strokeWidth="1.2" strokeDasharray="4 3" />
            <line x1="58" y1="58" x2={rPx} y2="58" className="ga-emerald-s ga-glow" strokeWidth="3" strokeLinecap="round" />
            <path d={decayPath} fill="none" className="ga-cyan-s ga-glow" strokeWidth="2.8" strokeLinecap="round" />
            <circle cx={rPx} cy="58" r="4" className="ga-emerald-f" />
            <text x={rPx} y="210" textAnchor="middle" fontSize="10.5" fontWeight="700" className="ga-ink">
              R
            </text>
            <text x="50" y="62" textAnchor="end" fontSize="9.8" fontWeight="700" className="ga-emerald-f">
              kQ/R
            </text>
            <text x="105" y="46" textAnchor="middle" fontSize="9.5" fontWeight="700" className="ga-emerald-f ga-halo">
              Constant (E = 0)
            </text>
            <text x="248" y="106" fontSize="10.2" fontWeight="700" className="ga-cyan-f ga-halo">
              V ∝ 1/r
            </text>
          </g>
        );
      }

      case 'v-e-overlay': {
        // Intersection at r = 1m -> (x = 152, y = 126)
        const mapX = (r: number) => 58 + r * 94;
        const mapY = (val: number) => 192 - val * 66;
        const vPath = sampleCurve((r) => 1 / r, 0.45, 2.95, 75, mapX, mapY);
        const ePath = sampleCurve((r) => 1 / (r * r), 0.65, 2.95, 75, mapX, mapY);
        return (
          <g>
            {renderQuad1Axes({ yLabel: 'V, E', xLabel: 'r (m)' })}
            <line x1="152" y1="126" x2="152" y2="192" className="ga-guide" strokeWidth="1.2" strokeDasharray="4 3" />
            <path d={vPath} fill="none" className="ga-indigo-s ga-glow" strokeWidth="2.7" strokeLinecap="round" />
            <path d={ePath} fill="none" className="ga-rose-s ga-glow" strokeWidth="2.7" strokeLinecap="round" />
            <circle cx="152" cy="126" r="4" className="ga-amber-f" />
            <text x="152" y="210" textAnchor="middle" fontSize="10" fontWeight="700" className="ga-ink">
              r = 1 m
            </text>
            <text x="128" y="48" fontSize="10" fontWeight="700" className="ga-rose-f ga-halo">
              E ∝ 1/r<Sup>2</Sup>
            </text>
            <text x="246" y="138" fontSize="10" fontWeight="700" className="ga-indigo-f ga-halo">
              V ∝ 1/r
            </text>
            <text x="246" y="88" fontSize="9.6" fontWeight="700" className="ga-rose-f ga-halo">
              For r &gt; 1: E &lt; V
            </text>
          </g>
        );
      }

      /* ==================== 3. ELECTRIC FIELD (E) ==================== */
      case 'e-vs-r':
      case 'g12-electric-field': {
        const mapX = (r: number) => 58 + r * 92;
        const mapY = (val: number) => 192 - val * 144;
        const eCurve = sampleCurve((r) => 0.25 / (r * r), 0.5, 3.0, 80, mapX, mapY);
        const workStrip = sampleAreaPath((r) => 0.25 / (r * r), 0.9, 1.85, 50, mapX, mapY, 0);
        const x1Px = mapX(0.9);
        const x2Px = mapX(1.85);
        return (
          <g>
            {renderQuad1Axes({ yLabel: 'E', xLabel: 'r' })}
            <path d={workStrip} fill={`url(#${gradCyanId})`} />
            <line x1={x1Px} y1={mapY(0.25 / 0.81)} x2={x1Px} y2="192" className="ga-guide" strokeWidth="1.1" strokeDasharray="3 3" />
            <line x1={x2Px} y1={mapY(0.25 / (1.85 * 1.85))} x2={x2Px} y2="192" className="ga-guide" strokeWidth="1.1" strokeDasharray="3 3" />
            <path d={eCurve} fill="none" className="ga-cyan-s ga-glow" strokeWidth="2.9" strokeLinecap="round" />
            <text x={x1Px} y="209" textAnchor="middle" fontSize="9.8" fontWeight="700" className="ga-muted">
              r<Sub>1</Sub>
            </text>
            <text x={x2Px} y="209" textAnchor="middle" fontSize="9.8" fontWeight="700" className="ga-muted">
              r<Sub>2</Sub>
            </text>
            <text x="196" y="72" fontSize="10.2" fontWeight="700" className="ga-cyan-f ga-halo">
              E ∝ 1/r<Sup>2</Sup>
            </text>
            <text x={(x1Px + x2Px) / 2} y="176" textAnchor="middle" fontSize="9.2" fontWeight="700" className="ga-cyan-f ga-halo">
              Area = −ΔV
            </text>
          </g>
        );
      }

      case 'e-vs-inv-r': {
        const mapX = (u: number) => 58 + u * 268;
        const mapY = (val: number) => 192 - val * 144;
        const para = sampleCurve((u) => u * u, 0, 1, 75, mapX, mapY);
        const paraArea = sampleAreaPath((u) => u * u, 0, 1, 75, mapX, mapY, 0);
        return (
          <g>
            {renderQuad1Axes({ yLabel: 'E', xLabel: '1/r' })}
            <path d={paraArea} fill={`url(#${gradIndigoId})`} />
            <path d={para} fill="none" className="ga-indigo-s ga-glow" strokeWidth="2.9" strokeLinecap="round" />
            <text x="166" y="84" fontSize="10" fontWeight="700" className="ga-indigo-f ga-halo">
              E ∝ (1/r)<Sup after=" (Parabola)">2</Sup>
            </text>
          </g>
        );
      }

      case 'e-vs-inv-r2': {
        return (
          <g>
            {renderQuad1Axes({
              yLabel: 'E',
              xLabel: (
                <>
                  1/r<Sup>2</Sup>
                </>
              ),
            })}
            <polygon points="58,192 266,38 266,192" fill={`url(#${gradCyanId})`} />
            <line x1="58" y1="192" x2="266" y2="38" className="ga-cyan-s ga-glow" strokeWidth="2.9" strokeLinecap="round" />
            <line x1="58" y1="192" x2="326" y2="96" className="ga-indigo-s ga-glow" strokeWidth="2.5" strokeLinecap="round" />
            <text x="272" y="42" fontSize="10" fontWeight="700" className="ga-cyan-f">
              q<Sub after=" (Larger slope)">2</Sub>
            </text>
            <text x="328" y="92" fontSize="10" fontWeight="700" className="ga-indigo-f">
              q<Sub>1</Sub>
            </text>
          </g>
        );
      }

      case 'e-shell': {
        const rPx = 148;
        const mapX = (r: number) => 58 + r * (rPx - 58);
        const mapY = (e: number) => 192 - e * 134;
        const decay = sampleCurve((r) => 1 / (r * r), 1, 3.05, 72, mapX, mapY);
        const outerArea = sampleAreaPath((r) => 1 / (r * r), 1, 3.05, 72, mapX, mapY, 0);
        return (
          <g>
            {renderQuad1Axes({ yLabel: 'E', xLabel: 'r' })}
            <path d={outerArea} fill={`url(#${gradCyanId})`} />
            <line x1={rPx} y1="58" x2={rPx} y2="192" className="ga-guide" strokeWidth="1.2" strokeDasharray="4 3" />
            <line x1="58" y1="58" x2={rPx} y2="58" className="ga-guide" strokeWidth="1.1" strokeDasharray="3 3" />
            <line x1="58" y1="192" x2={rPx - 3} y2="192" className="ga-emerald-s ga-glow" strokeWidth="3.2" strokeLinecap="round" />
            <path d={decay} fill="none" className="ga-cyan-s ga-glow" strokeWidth="2.9" strokeLinecap="round" />
            <circle cx={rPx} cy="192" r="3.8" className="ga-card ga-emerald-s" strokeWidth="2" />
            <circle cx={rPx} cy="58" r="4" className="ga-cyan-f" />
            <text x={rPx} y="210" textAnchor="middle" fontSize="10.5" fontWeight="700" className="ga-ink">
              R
            </text>
            <text x="50" y="61" textAnchor="end" fontSize="9.5" fontWeight="700" className="ga-cyan-f">
              kQ/R<Sup>2</Sup>
            </text>
            <text x="102" y="178" textAnchor="middle" fontSize="9.6" fontWeight="700" className="ga-emerald-f">
              E = 0
            </text>
            <text x="242" y="112" fontSize="10.2" fontWeight="700" className="ga-cyan-f ga-halo">
              E ∝ 1/r<Sup>2</Sup>
            </text>
          </g>
        );
      }

      case 'e-wire-sheet': {
        const mapX = (r: number) => 58 + r * 92;
        const mapY = (val: number) => 192 - val * 134;
        const wireCurve = sampleCurve((r) => 0.38 / r, 0.36, 2.95, 72, mapX, mapY);
        return (
          <g>
            {renderQuad1Axes({ yLabel: 'E', xLabel: 'r' })}
            <rect x="58" y="96" width="276" height="96" fill={`url(#${gradAmberId})`} opacity="0.55" />
            <line x1="58" y1="96" x2="334" y2="96" className="ga-amber-s ga-glow" strokeWidth="2.8" strokeLinecap="round" />
            <path d={wireCurve} fill="none" className="ga-cyan-s ga-glow" strokeWidth="2.8" strokeLinecap="round" />
            <text x="132" y="48" fontSize="9.8" fontWeight="700" className="ga-cyan-f ga-halo">
              Line Wire: E ∝ 1/r
            </text>
            <text x="246" y="84" textAnchor="middle" fontSize="9.8" fontWeight="700" className="ga-amber-f ga-halo">
              Sheet: E = σ/2ε<Sub after=" (Const)">0</Sub>
            </text>
          </g>
        );
      }

      /* ==================== 4. ELECTROSTATIC FORCE (F) ==================== */
      case 'f-vs-r':
      case 'g12-coulomb-force': {
        const mapX = (r: number) => 66 + ((r - 0.35) / 1.95) * 260;
        const mapY = (f: number) => 115 - f * 84;
        const fnPos = (r: number) => 0.14 / (r * r);
        const fnNeg = (r: number) => -0.14 / (r * r);
        const posCurve = sampleCurve(fnPos, 0.38, 2.25, 75, mapX, mapY);
        const posStrip = sampleAreaPath(fnPos, 0.72, 1.45, 45, mapX, mapY, 0);
        const negCurve = sampleCurve(fnNeg, 0.38, 2.25, 75, mapX, mapY);
        const negArea = sampleAreaPath(fnNeg, 0.38, 2.25, 75, mapX, mapY, 0);
        return (
          <g>
            {renderBipolarAxes({ yTopLabel: '+F', yBotLabel: '−F', xLabel: 'r' })}
            <g opacity={opacityPos}>
              <path d={posStrip} fill={`url(#${gradCyanId})`} />
              <path d={posCurve} fill="none" className="ga-cyan-s ga-glow" strokeWidth="2.8" strokeLinecap="round" />
              {polarity !== 'negative' && (
                <text x="166" y="54" fontSize="9.8" fontWeight="700" className="ga-cyan-f ga-halo">
                  Repulsive (+F) • Area = W
                </text>
              )}
            </g>
            <g opacity={opacityNeg}>
              <path d={negArea} fill={`url(#${gradRoseUpId})`} />
              <path d={negCurve} fill="none" className="ga-rose-s ga-glow" strokeWidth="2.8" strokeLinecap="round" />
              {polarity !== 'positive' && (
                <text x="166" y="186" fontSize="9.8" fontWeight="700" className="ga-rose-f ga-halo">
                  Attractive (−F ∝ −1/r<Sup after=")">2</Sup>
                </text>
              )}
            </g>
          </g>
        );
      }

      case 'f-vs-inv-r': {
        const mapX = (u: number) => 58 + u * 260;
        const posPara = sampleCurve((u) => u * u, 0, 1, 70, mapX, (y) => 115 - y * 82);
        const posArea = sampleAreaPath((u) => u * u, 0, 1, 70, mapX, (y) => 115 - y * 82, 0);
        const negPara = sampleCurve((u) => -u * u, 0, 1, 70, mapX, (y) => 115 - y * 82);
        const negArea = sampleAreaPath((u) => -u * u, 0, 1, 70, mapX, (y) => 115 - y * 82, 0);
        return (
          <g>
            {renderBipolarAxes({ yTopLabel: '+F', yBotLabel: '−F', xLabel: '1/r' })}
            <g opacity={opacityPos}>
              <path d={posArea} fill={`url(#${gradCyanId})`} />
              <path d={posPara} fill="none" className="ga-cyan-s ga-glow" strokeWidth="2.8" strokeLinecap="round" />
              {polarity !== 'negative' && (
                <text x="164" y="48" fontSize="9.8" fontWeight="700" className="ga-cyan-f ga-halo">
                  +F ∝ (1/r)<Sup after=" (Parabola)">2</Sup>
                </text>
              )}
            </g>
            <g opacity={opacityNeg}>
              <path d={negArea} fill={`url(#${gradRoseUpId})`} />
              <path d={negPara} fill="none" className="ga-rose-s ga-glow" strokeWidth="2.8" strokeLinecap="round" />
              {polarity !== 'positive' && (
                <text x="164" y="190" fontSize="9.8" fontWeight="700" className="ga-rose-f ga-halo">
                  −F ∝ −(1/r)<Sup>2</Sup>
                </text>
              )}
            </g>
          </g>
        );
      }

      case 'f-vs-inv-r2': {
        return (
          <g>
            {renderBipolarAxes({
              yTopLabel: '+F',
              yBotLabel: '−F',
              xLabel: (
                <>
                  1/r<Sup>2</Sup>
                </>
              ),
            })}
            <g opacity={opacityPos}>
              <line x1="58" y1="115" x2="262" y2="30" className="ga-cyan-s ga-glow" strokeWidth="2.8" strokeLinecap="round" />
              <line x1="58" y1="115" x2="318" y2="72" className="ga-indigo-s ga-glow" strokeWidth="2.3" strokeLinecap="round" />
              {polarity !== 'negative' && (
                <>
                  <text x="268" y="34" fontSize="9.5" fontWeight="700" className="ga-cyan-f">
                    Pair A (Larger |q<Sub after="q">1</Sub><Sub after="|)">2</Sub>
                  </text>
                  <text x="320" y="68" fontSize="9" fontWeight="700" className="ga-indigo-f">
                    Pair C
                  </text>
                </>
              )}
            </g>
            <g opacity={opacityNeg}>
              <line x1="58" y1="115" x2="294" y2="196" className="ga-rose-s ga-glow" strokeWidth="2.8" strokeLinecap="round" />
              {polarity !== 'positive' && (
                <text x="206" y="192" fontSize="9.5" fontWeight="700" className="ga-rose-f ga-halo">
                  Pair B (Attractive)
                </text>
              )}
            </g>
          </g>
        );
      }

      /* ==================== 4B. CAPACITOR STUDIO ==================== */
      case 'cap-q-v':
      case 'g12-capacitor-studio': {
        return (
          <g>
            {renderQuad1Axes({ yLabel: 'q', xLabel: 'V' })}
            <polygon points="58,192 232,44 232,192" fill={`url(#${gradCyanId})`} opacity="0.55" />
            <line x1="232" y1="44" x2="232" y2="192" className="ga-guide" strokeWidth="1.15" strokeDasharray="4 3" />
            <line x1="58" y1="192" x2="232" y2="44" className="ga-cyan-s ga-glow" strokeWidth="2.9" strokeLinecap="round" />
            <line x1="58" y1="192" x2="328" y2="134" className="ga-indigo-s ga-glow" strokeWidth="2.7" strokeLinecap="round" />
            <circle cx="232" cy="44" r="3.4" className="ga-cyan-f" />
            <text x="240" y="47" fontSize="9.8" fontWeight="700" className="ga-cyan-f">
              C<Sub after=" (C">1</Sub><Sub after=" > C">1</Sub><Sub after=")">2</Sub>
            </text>
            <text x="328" y="124" textAnchor="end" fontSize="9.8" fontWeight="700" className="ga-indigo-f">
              C<Sub>2</Sub>
            </text>
            <text x="150" y="76" textAnchor="end" fontSize="9.4" fontWeight="700" className="ga-cyan-f ga-halo">
              Slope = C
            </text>
            <text x="190" y="118" textAnchor="middle" fontSize="9.2" fontWeight="700" className="ga-cyan-f">
              Area = ½qV = U
            </text>
          </g>
        );
      }

      case 'cap-u-c-const-v': {
        const x1 = 136;
        const y1 = 148.9;
        const x2 = 266;
        const y2 = 76.8;
        return (
          <g>
            {renderQuad1Axes({ yLabel: 'U', xLabel: 'C' })}
            <polygon points="58,192 318,48 318,192" fill={`url(#${gradCyanId})`} opacity="0.45" />
            <line x1="58" y1="192" x2="318" y2="48" className="ga-cyan-s ga-glow" strokeWidth="2.9" strokeLinecap="round" />
            <line x1={x1} y1={y1} x2={x1} y2="192" className="ga-guide" strokeWidth="1.15" strokeDasharray="3 3" />
            <line x1={x2} y1={y2} x2={x2} y2="192" className="ga-guide" strokeWidth="1.15" strokeDasharray="3 3" />
            <circle cx={x1} cy={y1} r="3.4" className="ga-indigo-f" />
            <circle cx={x2} cy={y2} r="3.8" className="ga-emerald-f" />
            <text x={x1} y="210" textAnchor="middle" fontSize="9.5" fontWeight="700" className="ga-indigo-f">
              C<Sub>0</Sub>
            </text>
            <text x={x2} y="210" textAnchor="middle" fontSize="9.5" fontWeight="700" className="ga-emerald-f">
              KC<Sub>0</Sub>
            </text>
            <text x="72" y="42" fontSize="9.2" fontWeight="700" className="ga-cyan-f">
              V = const (Connected)
            </text>
            <text x="176" y="102" textAnchor="end" fontSize="9.5" fontWeight="700" className="ga-cyan-f ga-halo">
              Slope = ½V<Sup>2</Sup>
            </text>
            <text x={x2 - 8} y={y2 - 14} textAnchor="end" fontSize="9.6" fontWeight="700" className="ga-emerald-f ga-halo">
              U′ = KU
            </text>
          </g>
        );
      }

      case 'cap-u-c-const-q': {
        const mapX = (c: number) => 58 + c * 96;
        const mapY = (u: number) => 192 - u * 56;
        const uPath = sampleCurve((c) => 1 / c, 0.42, 2.85, 80, mapX, mapY);
        const uArea = sampleAreaPath((c) => 1 / c, 0.42, 2.85, 80, mapX, mapY, 0);
        const x1 = mapX(0.72);
        const y1 = mapY(1 / 0.72);
        const x2 = mapX(1.8);
        const y2 = mapY(1 / 1.8);
        return (
          <g>
            {renderQuad1Axes({ yLabel: 'U', xLabel: 'C' })}
            <path d={uArea} fill={`url(#${gradIndigoId})`} opacity="0.55" />
            <line x1={x1} y1={y1} x2={x1} y2="192" className="ga-guide" strokeWidth="1.1" strokeDasharray="3 3" />
            <line x1="58" y1={y1} x2={x1} y2={y1} className="ga-guide" strokeWidth="1.1" strokeDasharray="3 3" />
            <line x1={x2} y1={y2} x2={x2} y2="192" className="ga-guide" strokeWidth="1.1" strokeDasharray="3 3" />
            <line x1="58" y1={y2} x2={x2} y2={y2} className="ga-guide" strokeWidth="1.1" strokeDasharray="3 3" />
            <path d={uPath} fill="none" className="ga-indigo-s ga-glow" strokeWidth="2.9" strokeLinecap="round" />
            <circle cx={x1} cy={y1} r="3.5" className="ga-cyan-f" />
            <circle cx={x2} cy={y2} r="3.6" className="ga-rose-f" />
            <text x={x1} y="210" textAnchor="middle" fontSize="9.4" fontWeight="700" className="ga-cyan-f">
              C<Sub>0</Sub>
            </text>
            <text x={x2} y="210" textAnchor="middle" fontSize="9.4" fontWeight="700" className="ga-rose-f">
              KC<Sub>0</Sub>
            </text>
            <text x="49" y={y1 + 3} textAnchor="end" fontSize="9.2" fontWeight="700" className="ga-cyan-f">
              U<Sub>0</Sub>
            </text>
            <text x="49" y={y2 + 3} textAnchor="end" fontSize="9" fontWeight="700" className="ga-rose-f">
              U<Sub after="/K">0</Sub>
            </text>
            <text x="334" y="42" textAnchor="end" fontSize="9.2" fontWeight="700" className="ga-indigo-f">
              q = const (Disconnected)
            </text>
            <text x="206" y="106" fontSize="9.6" fontWeight="700" className="ga-indigo-f ga-halo">
              U ∝ 1/C
            </text>
          </g>
        );
      }

      case 'cap-c-inv-d': {
        return (
          <g>
            {renderQuad1Axes({ yLabel: 'C', xLabel: '1/d' })}
            <line x1="58" y1="192" x2="252" y2="44" className="ga-cyan-s ga-glow" strokeWidth="2.9" strokeLinecap="round" />
            <line x1="58" y1="192" x2="328" y2="114" className="ga-amber-s ga-glow" strokeWidth="2.7" strokeLinecap="round" />
            <text x="258" y="46" fontSize="9.6" fontWeight="700" className="ga-cyan-f">
              Area A<Sub after=" (Larger)">2</Sub>
            </text>
            <text x="328" y="102" textAnchor="end" fontSize="9.6" fontWeight="700" className="ga-amber-f">
              Area A<Sub>1</Sub>
            </text>
            <text x="148" y="80" textAnchor="end" fontSize="9.4" fontWeight="700" className="ga-cyan-f ga-halo">
              Slope = ε<Sub after="A">0</Sub>
            </text>
          </g>
        );
      }

      /* ==================== 5. RESISTIVITY VS T ==================== */
      case 'g12-resistivity-vs-t': {
        const cuCurve = sampleCurve((u) => Math.pow(u, 1.75), 0, 1, 45, (u) => 26 + u * 80, (y) => 156 - y * 96);
        const siCurve = sampleCurve((u) => Math.exp(-3.1 * u), 0, 1, 45, (u) => 270 + u * 84, (y) => 156 - y * 96);
        return (
          <g>
            <rect x="12" y="18" width="110" height="190" rx="8" className="ga-card" strokeWidth="1" />
            <text x="67" y="35" textAnchor="middle" fontSize="9.8" fontWeight="700" className="ga-cyan-f">
              Copper (Cu)
            </text>
            {renderMiniAxes(26, 158, 112, 48, 'ρ', 'T')}
            <path d={cuCurve} fill="none" className="ga-cyan-s ga-glow" strokeWidth="2.6" strokeLinecap="round" />
            <text x="67" y="192" textAnchor="middle" fontSize="8.8" fontWeight="600" className="ga-muted">
              Nonlinear α &gt; 0
            </text>

            <rect x="135" y="18" width="110" height="190" rx="8" className="ga-card" strokeWidth="1" />
            <text x="190" y="35" textAnchor="middle" fontSize="9.8" fontWeight="700" className="ga-amber-f">
              Nichrome
            </text>
            {renderMiniAxes(149, 158, 235, 48, 'ρ', 'T')}
            <line x1="149" y1="76" x2="230" y2="62" className="ga-amber-s ga-glow" strokeWidth="2.6" strokeLinecap="round" />
            <text x="190" y="192" textAnchor="middle" fontSize="8.8" fontWeight="600" className="ga-muted">
              Large ρ<Sub after=", tiny slope">0</Sub>
            </text>

            <rect x="258" y="18" width="110" height="190" rx="8" className="ga-card" strokeWidth="1" />
            <text x="313" y="35" textAnchor="middle" fontSize="9.8" fontWeight="700" className="ga-rose-f">
              Silicon (Si)
            </text>
            {renderMiniAxes(272, 158, 358, 48, 'ρ', 'T')}
            <path d={siCurve} fill="none" className="ga-rose-s ga-glow" strokeWidth="2.6" strokeLinecap="round" />
            <text x="313" y="192" textAnchor="middle" fontSize="8.8" fontWeight="600" className="ga-muted">
              Drops steeply (α &lt; 0)
            </text>
          </g>
        );
      }

      /* ==================== 6. ELECTRIC CELL V-I ==================== */
      case 'g12-cell-vi': {
        return (
          <g>
            {renderQuad1Axes({ yLabel: 'V', xLabel: 'I' })}
            <polygon points="58,52 300,192 58,192" fill={`url(#${gradIndigoId})`} opacity="0.65" />
            <line x1="58" y1="52" x2="300" y2="192" className="ga-indigo-s ga-glow" strokeWidth="2.9" strokeLinecap="round" />
            <circle cx="58" cy="52" r="3.8" className="ga-indigo-f" />
            <circle cx="300" cy="192" r="3.8" className="ga-indigo-f" />
            <text x="48" y="56" textAnchor="end" fontSize="11.5" fontWeight="700" className="ga-indigo-f">
              ε
            </text>
            <text x="300" y="211" textAnchor="middle" fontSize="10" fontWeight="700" className="ga-indigo-f">
              I<Sub after=" = ε/r">max</Sub>
            </text>
            <text x="206" y="110" fontSize="10.2" fontWeight="700" className="ga-rose-f ga-halo">
              Slope = −r
            </text>
          </g>
        );
      }

      /* ==================== 7. MAGNETIC AXIAL PROFILES STUDIO ==================== */
      case 'mag-wire':
      case 'g12-thick-wire-b': {
        const aPx = 152;
        const mapX = (r: number) => 58 + r * (aPx - 58);
        const mapY = (b: number) => 192 - b * 134;
        const decay = sampleCurve((r) => 1 / r, 1, 2.95, 70, mapX, mapY);
        const outerArea = sampleAreaPath((r) => 1 / r, 1, 2.95, 70, mapX, mapY, 0);
        return (
          <g>
            {renderQuad1Axes({ yLabel: 'B', xLabel: 'r' })}
            <polygon points={`58,192 ${aPx},58 ${aPx},192`} fill={`url(#${gradCyanId})`} />
            <path d={outerArea} fill={`url(#${gradIndigoId})`} />
            <line x1={aPx} y1="58" x2={aPx} y2="192" className="ga-guide" strokeWidth="1.2" strokeDasharray="4 3" />
            <line x1="58" y1="192" x2={aPx} y2="58" className="ga-cyan-s ga-glow" strokeWidth="2.9" strokeLinecap="round" />
            <path d={decay} fill="none" className="ga-indigo-s ga-glow" strokeWidth="2.9" strokeLinecap="round" />
            <circle cx={aPx} cy="58" r="4" className="ga-amber-f" />
            <text x={aPx} y="210" textAnchor="middle" fontSize="10.5" fontWeight="700" className="ga-ink">
              r = a
            </text>
            <text x={aPx + 10} y="50" fontSize="9.8" fontWeight="700" className="ga-amber-f ga-halo">
              Peak μ<Sub after="I / 2πa">0</Sub>
            </text>
            <text x="118" y="132" textAnchor="end" fontSize="9.8" fontWeight="700" className="ga-cyan-f ga-halo">
              B ∝ r
            </text>
            <text x="248" y="114" fontSize="10.2" fontWeight="700" className="ga-indigo-f ga-halo">
              B ∝ 1/r
            </text>
          </g>
        );
      }

      case 'mag-loop': {
        const x0 = 190;
        const mapX = (u: number) => x0 + u * 48;
        const mapY = (b: number) => 190 - b * 132;
        const bell = (u: number) => 1 / Math.pow(1 + u * u, 1.5);
        const bellPath = sampleCurve(bell, -3, 3, 90, mapX, mapY);
        const bellArea = sampleAreaPath(bell, -3, 3, 90, mapX, mapY, 0);
        return (
          <g>
            {buildDottedGrid(46, 190, 334, 42, 6, 4)}
            <line x1={x0} y1="196" x2={x0} y2="22" className="ga-axis" strokeWidth="1.65" markerEnd={`url(#${arrowId})`} />
            <line x1="36" y1="190" x2="352" y2="190" className="ga-axis" strokeWidth="1.65" markerEnd={`url(#${arrowId})`} />
            <path d={bellArea} fill={`url(#${gradCyanId})`} opacity="0.58" />
            <path d={bellPath} fill="none" className="ga-cyan-s ga-glow" strokeWidth="2.9" strokeLinecap="round" />
            <circle cx={x0} cy="58" r="4" className="ga-amber-f" />
            <text x={x0 - 10} y="30" textAnchor="end" fontSize="10.8" fontWeight="700" className="ga-ink">
              B
            </text>
            <text x="358" y="194" textAnchor="start" fontSize="10.5" fontWeight="700" className="ga-ink">
              x
            </text>
            <text x={mapX(-3)} y="208" textAnchor="middle" fontSize="9.2" fontWeight="600" className="ga-muted">
              −3R
            </text>
            <text x={mapX(-1)} y="208" textAnchor="middle" fontSize="9.2" fontWeight="600" className="ga-muted">
              −R
            </text>
            <text x={x0} y="208" textAnchor="middle" fontSize="9.6" fontWeight="700" className="ga-ink">
              O
            </text>
            <text x={mapX(1)} y="208" textAnchor="middle" fontSize="9.2" fontWeight="600" className="ga-muted">
              +R
            </text>
            <text x={mapX(3)} y="208" textAnchor="middle" fontSize="9.2" fontWeight="600" className="ga-muted">
              +3R
            </text>
            <text x={x0 + 10} y="48" fontSize="9.6" fontWeight="700" className="ga-amber-f ga-halo">
              B<Sub after=" = μ">0</Sub><Sub after="I / 2R">0</Sub>
            </text>
            <text x="270" y="128" fontSize="9.2" fontWeight="600" className="ga-cyan-f">
              Symmetric (B &gt; 0)
            </text>
          </g>
        );
      }

      case 'mag-solenoid': {
        const x0 = 190;
        const rA = 0.16;
        const solRaw = (u: number) =>
          0.5 *
          ((1 + u) / Math.sqrt(rA * rA + (1 + u) * (1 + u)) +
            (1 - u) / Math.sqrt(rA * rA + (1 - u) * (1 - u)));
        const b0Val = solRaw(0);
        const normSol = (u: number) => solRaw(u) / b0Val;
        const mapX = (u: number) => x0 + u * 72;
        const mapY = (b: number) => 190 - b * 130;
        const solPath = sampleCurve(normSol, -2.0, 2.0, 90, mapX, mapY);
        const solArea = sampleAreaPath(normSol, -2.0, 2.0, 90, mapX, mapY, 0);
        const yEnd = mapY(normSol(1));
        return (
          <g>
            {buildDottedGrid(46, 190, 334, 42, 6, 4)}
            <line x1={x0} y1="196" x2={x0} y2="22" className="ga-axis" strokeWidth="1.65" markerEnd={`url(#${arrowId})`} />
            <line x1="36" y1="190" x2="352" y2="190" className="ga-axis" strokeWidth="1.65" markerEnd={`url(#${arrowId})`} />
            <path d={solArea} fill={`url(#${gradCyanId})`} opacity="0.52" />
            <line x1={mapX(-1)} y1="54" x2={mapX(-1)} y2="190" className="ga-guide" strokeWidth="1.15" strokeDasharray="4 3" />
            <line x1={mapX(1)} y1="54" x2={mapX(1)} y2="190" className="ga-guide" strokeWidth="1.15" strokeDasharray="4 3" />
            <line x1={mapX(-1)} y1={yEnd} x2={mapX(1)} y2={yEnd} className="ga-guide" strokeWidth="1.1" strokeDasharray="3 3" />
            <path d={solPath} fill="none" className="ga-cyan-s ga-glow" strokeWidth="2.9" strokeLinecap="round" />
            <circle cx={mapX(-1)} cy={yEnd} r="4" className="ga-amber-f" />
            <circle cx={mapX(1)} cy={yEnd} r="4" className="ga-amber-f" />
            <text x={x0 - 10} y="30" textAnchor="end" fontSize="10.8" fontWeight="700" className="ga-ink">
              B
            </text>
            <text x="358" y="194" textAnchor="start" fontSize="10.5" fontWeight="700" className="ga-ink">
              x
            </text>
            <text x={mapX(-1)} y="208" textAnchor="middle" fontSize="9.4" fontWeight="700" className="ga-ink">
              −L/2
            </text>
            <text x={x0} y="208" textAnchor="middle" fontSize="9.4" fontWeight="700" className="ga-muted">
              O
            </text>
            <text x={mapX(1)} y="208" textAnchor="middle" fontSize="9.4" fontWeight="700" className="ga-ink">
              +L/2
            </text>
            <text x={x0 + 8} y="47" fontSize="9.6" fontWeight="700" className="ga-cyan-f ga-halo">
              B<Sub after=" = μ">0</Sub><Sub after="nI (Uniform)">0</Sub>
            </text>
            <text x={mapX(-1) - 10} y={yEnd - 4} textAnchor="end" fontSize="9.6" fontWeight="700" className="ga-amber-f">
              B<Sub after="/2">0</Sub>
            </text>
            <text x={mapX(1) + 10} y={yEnd - 4} textAnchor="start" fontSize="9.6" fontWeight="700" className="ga-amber-f">
              B<Sub after="/2">0</Sub>
            </text>
          </g>
        );
      }

      /* ==================== 8. AC STUDIO ==================== */
      case 'ac-reactance':
      case 'g12-ac-studio': {
        const mapX = (u: number) => 58 + u * 98;
        const mapY = (y: number) => 192 - y * 68;
        const xcPath = sampleCurve((u) => 1 / u, 0.45, 2.85, 72, mapX, mapY);
        const xcArea = sampleAreaPath((u) => 1 / u, 0.45, 2.85, 72, mapX, mapY, 0);
        return (
          <g>
            {renderQuad1Axes({ yLabel: 'X', xLabel: 'ν' })}
            <path d={xcArea} fill={`url(#${gradRoseUpId})`} opacity="0.55" />
            <line x1="156" y1="124" x2="156" y2="192" className="ga-guide" strokeWidth="1.2" strokeDasharray="4 3" />
            <line x1="58" y1="192" x2="334" y2="38" className="ga-indigo-s ga-glow" strokeWidth="2.8" strokeLinecap="round" />
            <path d={xcPath} fill="none" className="ga-rose-s ga-glow" strokeWidth="2.8" strokeLinecap="round" />
            <circle cx="156" cy="124" r="4" className="ga-emerald-f" />
            <text x="156" y="210" textAnchor="middle" fontSize="10.2" fontWeight="700" className="ga-emerald-f">
              ν<Sub after=" (X">0</Sub><Sub after=" = X">L</Sub><Sub after=")">C</Sub>
            </text>
            <text x="314" y="42" textAnchor="end" fontSize="10" fontWeight="700" className="ga-indigo-f ga-halo">
              X<Sub after=" = 2πνL">L</Sub>
            </text>
            <text x="322" y="156" textAnchor="end" fontSize="10" fontWeight="700" className="ga-rose-f ga-halo">
              X<Sub after=" = 1/(2πνC)">C</Sub>
            </text>
          </g>
        );
      }

      case 'ac-resonance': {
        // Exact LCR current resonance I(u) = 1 / sqrt(1 + Q^2 (u - 1/u)^2), u = w/w0
        const mapX = (u: number) => 62 + ((u - 0.35) / 1.5) * 268;
        const w0Px = mapX(1);
        const fnR1 = (u: number) => 1 / Math.sqrt(1 + 14 * Math.pow(u - 1 / u, 2));
        const fnR2 = (u: number) => 0.62 / Math.sqrt(1 + 5.2 * Math.pow(u - 1 / u, 2));
        const cR1 = sampleCurve(fnR1, 0.35, 1.85, 85, mapX, (v) => 192 - v * 142);
        const aR1 = sampleAreaPath(fnR1, 0.35, 1.85, 85, mapX, (v) => 192 - v * 142, 0);
        const cR2 = sampleCurve(fnR2, 0.35, 1.85, 85, mapX, (v) => 192 - v * 142);
        return (
          <g>
            {renderQuad1Axes({
              yLabel: (
                <>
                  I<Sub>m</Sub>
                </>
              ),
              xLabel: 'ω',
            })}
            <path d={aR1} fill={`url(#${gradCyanId})`} />
            <line x1={w0Px} y1="48" x2={w0Px} y2="192" className="ga-guide" strokeWidth="1.2" strokeDasharray="4 3" />
            <path d={cR1} fill="none" className="ga-cyan-s ga-glow" strokeWidth="2.9" strokeLinecap="round" />
            <path d={cR2} fill="none" className="ga-amber-s ga-glow" strokeWidth="2.5" strokeLinecap="round" />
            <circle cx={w0Px} cy="50" r="3.8" className="ga-cyan-f" />
            <circle cx={w0Px} cy={192 - 0.62 * 142} r="3.5" className="ga-amber-f" />
            <text x={w0Px} y="210" textAnchor="middle" fontSize="10.2" fontWeight="700" className="ga-ink">
              ω<Sub after=" = 1/√(LC)">0</Sub>
            </text>
            <text x={w0Px + 14} y="56" fontSize="9.8" fontWeight="700" className="ga-cyan-f ga-halo">
              Low R<Sub after=" (Sharp)">1</Sub>
            </text>
            <text x={w0Px + 16} y="106" fontSize="9.8" fontWeight="700" className="ga-amber-f ga-halo">
              High R<Sub after=" (Broad)">2</Sub>
            </text>
          </g>
        );
      }

      case 'ac-impedance': {
        // Exact Z(u) = sqrt(rMin^2 + (u - 1/u)^2), smooth minimum at u = 1 (omega_0)
        const mapX = (u: number) => 62 + ((u - 0.42) / 1.48) * 268;
        const w0Px = mapX(1);
        const zFn = (u: number) => Math.sqrt(0.32 * 0.32 + 0.55 * Math.pow(u - 1 / u, 2));
        const mapY = (z: number) => 192 - Math.min(z, 1.45) * 100;
        const zPath = sampleCurve(zFn, 0.44, 1.88, 85, mapX, mapY);
        const yFloor = mapY(0.32);
        return (
          <g>
            {renderQuad1Axes({ yLabel: 'Z', xLabel: 'ω' })}
            <line x1="58" y1={yFloor} x2={w0Px} y2={yFloor} className="ga-guide" strokeWidth="1.2" strokeDasharray="4 3" />
            <line x1={w0Px} y1={yFloor} x2={w0Px} y2="192" className="ga-guide" strokeWidth="1.2" strokeDasharray="4 3" />
            <path d={zPath} fill="none" className="ga-indigo-s ga-glow" strokeWidth="2.9" strokeLinecap="round" />
            <circle cx={w0Px} cy={yFloor} r="4" className="ga-amber-f" />
            <text x="50" y={yFloor + 4} textAnchor="end" fontSize="10" fontWeight="700" className="ga-amber-f">
              R
            </text>
            <text x={w0Px} y="210" textAnchor="middle" fontSize="10.2" fontWeight="700" className="ga-ink">
              ω<Sub>0</Sub>
            </text>
            <text x={w0Px} y={yFloor - 16} textAnchor="middle" fontSize="9.6" fontWeight="700" className="ga-amber-f ga-halo">
              Z<Sub after=" = R">min</Sub>
            </text>
            <text x="258" y="86" fontSize="9.5" fontWeight="700" className="ga-indigo-f ga-halo">
              X<Sub after=" &gt; X">L</Sub><Sub>C</Sub>
            </text>
          </g>
        );
      }

      /* ==================== 9. PRISM DEVIATION ==================== */
      case 'g12-prism-deviation': {
        // Real refractive prism curve (n=1.5, A=60°): i_min = arcsin(n*sin(A/2)) = 48.59°
        const A = (60 * Math.PI) / 180;
        const n = 1.5;
        const deltaDeg = (iDeg: number) => {
          const iRad = (iDeg * Math.PI) / 180;
          const r1 = Math.asin(Math.sin(iRad) / n);
          const r2 = A - r1;
          const sinE = n * Math.sin(r2);
          if (Math.abs(sinE) > 0.999) return NaN;
          const eDeg = (Math.asin(sinE) * 180) / Math.PI;
          return iDeg + eDeg - 60;
        };
        const mapX = (iDeg: number) => 76 + ((iDeg - 28) / 60) * 250;
        const mapY = (dDeg: number) => 192 - ((dDeg - 30) / 36) * 145;
        const dPath = sampleCurve(deltaDeg, 29, 86, 80, mapX, mapY);
        const minIPx = mapX(48.59);
        const minDPx = mapY(deltaDeg(48.59));
        // Iso-deviation line at d = 44°
        const dIsoPx = mapY(44);
        const i1Px = mapX(35.2);
        const i2Px = mapX(68.2);
        return (
          <g>
            {renderQuad1Axes({ yLabel: 'δ', xLabel: 'i' })}
            <line x1="58" y1={minDPx} x2={minIPx} y2={minDPx} className="ga-guide" strokeWidth="1.2" strokeDasharray="4 3" />
            <line x1={minIPx} y1={minDPx} x2={minIPx} y2="192" className="ga-guide" strokeWidth="1.2" strokeDasharray="4 3" />
            <line x1={i1Px} y1={dIsoPx} x2={i2Px} y2={dIsoPx} className="ga-amber-s" strokeWidth="1.2" strokeDasharray="3 3" />
            <path d={dPath} fill="none" className="ga-indigo-s ga-glow" strokeWidth="2.9" strokeLinecap="round" />
            <circle cx={minIPx} cy={minDPx} r="4" className="ga-rose-f" />
            <circle cx={i1Px} cy={dIsoPx} r="3" className="ga-amber-f" />
            <circle cx={i2Px} cy={dIsoPx} r="3" className="ga-amber-f" />
            <text x="50" y={minDPx + 4} textAnchor="end" fontSize="10.5" fontWeight="700" className="ga-rose-f">
              δ<Sub>m</Sub>
            </text>
            <text x={minIPx} y="210" textAnchor="middle" fontSize="10" fontWeight="700" className="ga-ink">
              i = e
            </text>
            <text x={i1Px + 6} y={dIsoPx - 7} fontSize="9.2" fontWeight="700" className="ga-amber-f">
              i<Sub>1</Sub>
            </text>
            <text x={i2Px - 8} y={dIsoPx - 7} textAnchor="end" fontSize="9.2" fontWeight="700" className="ga-amber-f">
              i<Sub after=" = e">2</Sub>
            </text>
          </g>
        );
      }

      /* ==================== 9B. OPTICAL BENCH / CONVEX LENS STUDIO ==================== */
      case 'lens-uv':
      case 'g12-convex-lens-studio': {
        const fPx = 44;
        const mapX = (u: number) => 58 + u * fPx;
        const mapY = (v: number) => 192 - v * fPx;
        const uvPath = sampleCurve((u) => u / (u - 1), 1.24, 6.2, 80, mapX, mapY);
        const xF = mapX(1);
        const yF = mapY(1);
        const x2F = mapX(2);
        const y2F = mapY(2);
        return (
          <g>
            {renderQuad1Axes({ yLabel: '|v|', xLabel: '|u|' })}
            <line x1={xF} y1="36" x2={xF} y2="192" className="ga-guide" strokeWidth="1.2" strokeDasharray="4 3" />
            <line x1="58" y1={yF} x2="336" y2={yF} className="ga-guide" strokeWidth="1.2" strokeDasharray="4 3" />
            <line x1="58" y1="192" x2="226" y2="24" className="ga-amber-s" strokeWidth="1.3" strokeDasharray="5 3" />
            <path d={uvPath} fill="none" className="ga-cyan-s ga-glow" strokeWidth="2.9" strokeLinecap="round" />
            <line x1={x2F} y1={y2F} x2={x2F} y2="192" className="ga-guide" strokeWidth="1" strokeDasharray="2 2" />
            <line x1="58" y1={y2F} x2={x2F} y2={y2F} className="ga-guide" strokeWidth="1" strokeDasharray="2 2" />
            <circle cx={x2F} cy={y2F} r="3.8" className="ga-rose-f" />
            <text x={xF} y="210" textAnchor="middle" fontSize="9.8" fontWeight="700" className="ga-muted">
              f
            </text>
            <text x={x2F} y="210" textAnchor="middle" fontSize="10" fontWeight="700" className="ga-rose-f">
              2f
            </text>
            <text x="49" y={yF + 4} textAnchor="end" fontSize="9.8" fontWeight="700" className="ga-muted">
              f
            </text>
            <text x="49" y={y2F + 4} textAnchor="end" fontSize="10" fontWeight="700" className="ga-rose-f">
              2f
            </text>
            <text x={x2F + 12} y={y2F - 6} fontSize="9.8" fontWeight="700" className="ga-rose-f ga-halo">
              (2f, 2f)
            </text>
            <text x="218" y="42" fontSize="9" fontWeight="700" className="ga-amber-f">
              45° (|v| = |u|)
            </text>
          </g>
        );
      }

      case 'lens-inv-v-u': {
        const x0 = 286;
        const y0 = 178;
        const sc = 124;
        const xInt = x0 - sc;
        const yInt = y0 - sc;
        return (
          <g>
            {buildDottedGrid(46, y0, x0, 30, 5, 4)}
            <line x1={x0} y1="206" x2={x0} y2="20" className="ga-axis" strokeWidth="1.65" markerEnd={`url(#${arrowId})`} />
            <line x1="36" y1={y0} x2="352" y2={y0} className="ga-axis" strokeWidth="1.65" markerEnd={`url(#${arrowId})`} />
            <line x1={xInt - 20} y1={y0 + 20} x2={xInt} y2={y0} className="ga-guide" strokeWidth="1.2" strokeDasharray="4 3" />
            <line x1={x0} y1={yInt} x2={x0 + 22} y2={yInt - 22} className="ga-guide" strokeWidth="1.2" strokeDasharray="4 3" />
            <line x1={xInt} y1={y0} x2={x0} y2={yInt} className="ga-cyan-s ga-glow" strokeWidth="3" strokeLinecap="round" />
            <circle cx={xInt} cy={y0} r="4" className="ga-amber-f" />
            <circle cx={x0} cy={yInt} r="4" className="ga-emerald-f" />
            <text x={x0 + 10} y="28" fontSize="10.5" fontWeight="700" className="ga-ink">
              1/v
            </text>
            <text x="352" y="196" textAnchor="end" fontSize="10.5" fontWeight="700" className="ga-ink">
              +1/u
            </text>
            <text x={x0 + 9} y={y0 + 14} fontSize="9.6" fontWeight="600" className="ga-muted">
              O
            </text>
            <text x={xInt} y="196" textAnchor="middle" fontSize="9.6" fontWeight="700" className="ga-amber-f">
              −1/f
            </text>
            <text x={x0 + 10} y={yInt + 4} fontSize="9.6" fontWeight="700" className="ga-emerald-f">
              +1/f
            </text>
            <text x="206" y="98" textAnchor="end" fontSize="9.6" fontWeight="700" className="ga-cyan-f ga-halo">
              Slope = +1 (45°)
            </text>
            <text x="72" y="52" fontSize="9" fontWeight="600" className="ga-muted">
              Real Image (Q-II)
            </text>
          </g>
        );
      }

      case 'lens-m-v': {
        const x0 = 64;
        const y0 = 115;
        const fPx = 104;
        const mPx = 54;
        const xF = x0 + fPx;
        const x2F = x0 + 2 * fPx;
        const xEnd = x0 + 2.4 * fPx;
        const yEnd = y0 + 1.4 * mPx;
        return (
          <g>
            {buildDottedGrid(x0, 200, 336, 30, 5, 4)}
            <line x1={x0} y1="210" x2={x0} y2="20" className="ga-axis" strokeWidth="1.65" markerEnd={`url(#${arrowId})`} />
            <line x1={x0 - 6} y1={y0} x2="344" y2={y0} className="ga-axis" strokeWidth="1.65" markerEnd={`url(#${arrowId})`} />
            <line x1={x2F} y1={y0} x2={x2F} y2={y0 + mPx} className="ga-guide" strokeWidth="1.1" strokeDasharray="3 3" />
            <line x1={x0} y1={y0 + mPx} x2={x2F} y2={y0 + mPx} className="ga-guide" strokeWidth="1.1" strokeDasharray="3 3" />
            <line x1={x0} y1={y0 - mPx} x2={xEnd} y2={yEnd} className="ga-cyan-s ga-glow" strokeWidth="2.9" strokeLinecap="round" />
            <circle cx={x0} cy={y0 - mPx} r="3.6" className="ga-amber-f" />
            <circle cx={xF} cy={y0} r="3.6" className="ga-emerald-f" />
            <circle cx={x2F} cy={y0 + mPx} r="3.8" className="ga-rose-f" />
            <text x={x0 - 10} y="29" textAnchor="end" fontSize="10.8" fontWeight="700" className="ga-ink">
              m
            </text>
            <text x="350" y={y0 + 4} fontSize="10.8" fontWeight="700" className="ga-ink">
              v
            </text>
            <text x={x0 - 10} y={y0 - mPx + 4} textAnchor="end" fontSize="9.6" fontWeight="700" className="ga-amber-f">
              +1
            </text>
            <text x={x0 - 10} y={y0 + 4} textAnchor="end" fontSize="9.6" fontWeight="600" className="ga-muted">
              0
            </text>
            <text x={x0 - 10} y={y0 + mPx + 4} textAnchor="end" fontSize="9.6" fontWeight="700" className="ga-rose-f">
              −1
            </text>
            <text x={xF - 8} y={y0 + 18} textAnchor="end" fontSize="9.6" fontWeight="700" className="ga-emerald-f">
              (f, 0)
            </text>
            <text x={x2F} y={y0 - 10} textAnchor="middle" fontSize="9.6" fontWeight="700" className="ga-rose-f">
              2f
            </text>
            <text x={x2F + 10} y={y0 + mPx - 6} fontSize="9.4" fontWeight="700" className="ga-rose-f">
              (2f, −1)
            </text>
            <text x="242" y="62" fontSize="9.6" fontWeight="700" className="ga-cyan-f">
              Slope = −1/f
            </text>
          </g>
        );
      }

      /* ==================== 10. YDSE VS DIFFRACTION ==================== */
      case 'g12-ydse-vs-diffraction': {
        const ydseFn = (x: number) => Math.pow(Math.cos(((x - 190) / 36) * Math.PI), 2);
        const diffFn = (x: number) => {
          const beta = ((x - 190) / 60) * Math.PI;
          const sinc = Math.abs(beta) < 0.001 ? 1 : Math.sin(beta) / beta;
          return sinc * sinc;
        };
        const ydsePath = sampleCurve(ydseFn, 40, 340, 100, (x) => x, (v) => 94 - 46 * v);
        const ydseArea = sampleAreaPath(ydseFn, 40, 340, 100, (x) => x, (v) => 94 - 46 * v, 0);
        const diffPath = sampleCurve(diffFn, 40, 340, 110, (x) => x, (v) => 192 - 52 * v);
        const diffArea = sampleAreaPath(diffFn, 40, 340, 110, (x) => x, (v) => 192 - 52 * v, 0);
        return (
          <g>
            {/* Top Panel: YDSE */}
            <rect x="14" y="12" width="352" height="94" rx="8" className="ga-card" strokeWidth="1" />
            <text x="26" y="29" fontSize="9.8" fontWeight="700" className="ga-cyan-f">
              YDSE Interference (Uniform Peaks 4I<Sub after=")">0</Sub>
            </text>
            <path d={ydseArea} fill={`url(#${gradCyanId})`} />
            <line x1="34" y1="94" x2="348" y2="94" className="ga-axis" strokeWidth="1.2" />
            <line x1="190" y1="98" x2="190" y2="40" className="ga-guide" strokeWidth="1" strokeDasharray="3 3" />
            <path d={ydsePath} fill="none" className="ga-cyan-s ga-glow" strokeWidth="2.3" strokeLinecap="round" />

            {/* Bottom Panel: Diffraction */}
            <rect x="14" y="114" width="352" height="104" rx="8" className="ga-card" strokeWidth="1" />
            <text x="26" y="132" fontSize="9.8" fontWeight="700" className="ga-rose-f">
              Single-Slit Diffraction (2× Central Width)
            </text>
            <path d={diffArea} fill={`url(#${gradRoseUpId})`} opacity="0.65" />
            <line x1="34" y1="192" x2="348" y2="192" className="ga-axis" strokeWidth="1.2" />
            <line x1="190" y1="196" x2="190" y2="136" className="ga-guide" strokeWidth="1" strokeDasharray="3 3" />
            <path d={diffPath} fill="none" className="ga-rose-s ga-glow" strokeWidth="2.4" strokeLinecap="round" />
            <text x="130" y="208" textAnchor="middle" fontSize="9" fontWeight="600" className="ga-muted">
              −λ/a
            </text>
            <text x="250" y="208" textAnchor="middle" fontSize="9" fontWeight="600" className="ga-muted">
              +λ/a
            </text>
          </g>
        );
      }

      /* ==================== 11. PHOTOELECTRIC STUDIO ==================== */
      case 'pe-v0-nu':
      case 'g12-photoelectric-studio': {
        return (
          <g>
            {renderQuad1Axes({
              y0: 142,
              yLabel: (
                <>
                  V<Sub>0</Sub>
                </>
              ),
              xLabel: 'ν',
              originLabel: '0',
            })}
            <line x1="58" y1="184" x2="124" y2="142" className="ga-cyan-s" strokeWidth="1.6" strokeDasharray="4 3" />
            <line x1="124" y1="142" x2="262" y2="54" className="ga-cyan-s ga-glow" strokeWidth="2.8" strokeLinecap="round" />
            <line x1="106" y1="192" x2="188" y2="142" className="ga-amber-s" strokeWidth="1.6" strokeDasharray="4 3" />
            <line x1="188" y1="142" x2="324" y2="54" className="ga-amber-s ga-glow" strokeWidth="2.8" strokeLinecap="round" />
            <circle cx="124" cy="142" r="3.4" className="ga-cyan-f" />
            <circle cx="188" cy="142" r="3.4" className="ga-amber-f" />
            <text x="124" y="158" textAnchor="middle" fontSize="9.8" fontWeight="700" className="ga-cyan-f">
              ν<Sub>0A</Sub>
            </text>
            <text x="188" y="158" textAnchor="middle" fontSize="9.8" fontWeight="700" className="ga-amber-f">
              ν<Sub>0B</Sub>
            </text>
            <text x="234" y="46" fontSize="9.8" fontWeight="700" className="ga-cyan-f">
              Metal A
            </text>
            <text x="306" y="46" fontSize="9.8" fontWeight="700" className="ga-amber-f">
              Metal B
            </text>
            <text x="48" y="186" textAnchor="end" fontSize="9.2" fontWeight="700" className="ga-cyan-f">
              −φ<Sub after="/e">0A</Sub>
            </text>
            <text x="272" y="120" fontSize="9.8" fontWeight="700" className="ga-ink">
              Slope = h/e
            </text>
          </g>
        );
      }

      case 'pe-iv-intensity': {
        const y0 = 186;
        const mapX = (v: number) => 168 + v * 72;
        const vStop = -1.18;
        const vSat = 2.25;
        const satCurve = (t: number) => (1 - Math.exp(-5.4 * Math.pow(t, 1.15))) / (1 - Math.exp(-5.4));
        const sat2 = sampleCurve((v) => satCurve((v - vStop) / (vSat - vStop)), vStop, vSat, 75, mapX, (s) => y0 - 122 * s);
        const sat1 = sampleCurve((v) => satCurve((v - vStop) / (vSat - vStop)), vStop, vSat, 75, mapX, (s) => y0 - 70 * s);
        const vStopPx = mapX(vStop);
        return (
          <g>
            {buildDottedGrid(38, y0, 340, 34, 5, 4)}
            <line x1="168" y1="196" x2="168" y2="22" className="ga-axis" strokeWidth="1.65" markerEnd={`url(#${arrowId})`} />
            <line x1="34" y1={y0} x2="350" y2={y0} className="ga-axis" strokeWidth="1.65" markerEnd={`url(#${arrowId})`} />
            <path d={sat2} fill="none" className="ga-cyan-s ga-glow" strokeWidth="2.9" strokeLinecap="round" />
            <path d={sat1} fill="none" className="ga-indigo-s ga-glow" strokeWidth="2.6" strokeLinecap="round" />
            <circle cx={vStopPx} cy={y0} r="3.6" className="ga-rose-f" />
            <text x="178" y="32" fontSize="10.2" fontWeight="700" className="ga-ink">
              Photocurrent I
            </text>
            <text x="350" y="204" textAnchor="end" fontSize="10.2" fontWeight="700" className="ga-ink">
              Collector Potential V
            </text>
            <text x={vStopPx} y="204" textAnchor="middle" fontSize="9.8" fontWeight="700" className="ga-rose-f">
              −V<Sub>0</Sub>
            </text>
            <text x="312" y="54" textAnchor="end" fontSize="9.8" fontWeight="700" className="ga-cyan-f ga-halo">
              Higher Intensity (I<Sub after=")">2</Sub>
            </text>
            <text x="312" y="106" textAnchor="end" fontSize="9.8" fontWeight="700" className="ga-indigo-f ga-halo">
              Lower Intensity (I<Sub after=")">1</Sub>
            </text>
          </g>
        );
      }

      case 'pe-iv-frequency': {
        const y0 = 186;
        const mapX = (v: number) => 204 + v * 68;
        const v02 = -1.85;
        const v01 = -1.12;
        const vSat = 1.95;
        const satCurve = (t: number) => (1 - Math.exp(-5.6 * Math.pow(t, 1.15))) / (1 - Math.exp(-5.6));
        const c2 = sampleCurve((v) => satCurve((v - v02) / (vSat - v02)), v02, vSat, 80, mapX, (s) => y0 - 106 * s);
        const c1 = sampleCurve((v) => satCurve((v - v01) / (vSat - v01)), v01, vSat, 80, mapX, (s) => y0 - 106 * s);
        const v02Px = mapX(v02);
        const v01Px = mapX(v01);
        return (
          <g>
            {buildDottedGrid(38, y0, 340, 34, 5, 4)}
            <line x1="204" y1="196" x2="204" y2="22" className="ga-axis" strokeWidth="1.65" markerEnd={`url(#${arrowId})`} />
            <line x1="34" y1={y0} x2="350" y2={y0} className="ga-axis" strokeWidth="1.65" markerEnd={`url(#${arrowId})`} />
            <path d={c2} fill="none" className="ga-amber-s ga-glow" strokeWidth="2.8" strokeLinecap="round" />
            <path d={c1} fill="none" className="ga-emerald-s ga-glow" strokeWidth="2.6" strokeLinecap="round" />
            <circle cx={v02Px} cy={y0} r="3.5" className="ga-amber-f" />
            <circle cx={v01Px} cy={y0} r="3.5" className="ga-emerald-f" />
            <text x="214" y="32" fontSize="10.2" fontWeight="700" className="ga-ink">
              Photocurrent I
            </text>
            <text x="350" y="204" textAnchor="end" fontSize="10.2" fontWeight="700" className="ga-ink">
              Collector Potential V
            </text>
            <text x={v02Px} y="204" textAnchor="middle" fontSize="9.6" fontWeight="700" className="ga-amber-f">
              −V<Sub>02</Sub>
            </text>
            <text x={v01Px} y="204" textAnchor="middle" fontSize="9.6" fontWeight="700" className="ga-emerald-f">
              −V<Sub>01</Sub>
            </text>
            <text x="332" y="68" textAnchor="end" fontSize="9.8" fontWeight="700" className="ga-muted ga-halo">
              Same I<Sub>sat</Sub>
            </text>
            <text x="122" y="88" textAnchor="middle" fontSize="9.6" fontWeight="700" className="ga-amber-f ga-halo">
              Higher ν<Sub>2</Sub>
            </text>
          </g>
        );
      }

      case 'pe-kmax-nu': {
        return (
          <g>
            {renderQuad1Axes({
              y0: 142,
              yLabel: (
                <>
                  K<Sub>max</Sub>
                </>
              ),
              xLabel: 'ν',
              originLabel: '0',
            })}
            <line x1="58" y1="184" x2="124" y2="142" className="ga-cyan-s" strokeWidth="1.6" strokeDasharray="4 3" />
            <line x1="124" y1="142" x2="262" y2="54" className="ga-cyan-s ga-glow" strokeWidth="2.8" strokeLinecap="round" />
            <line x1="106" y1="192" x2="188" y2="142" className="ga-indigo-s" strokeWidth="1.6" strokeDasharray="4 3" />
            <line x1="188" y1="142" x2="324" y2="54" className="ga-indigo-s ga-glow" strokeWidth="2.8" strokeLinecap="round" />
            <circle cx="124" cy="142" r="3.4" className="ga-cyan-f" />
            <circle cx="188" cy="142" r="3.4" className="ga-indigo-f" />
            <text x="124" y="158" textAnchor="middle" fontSize="9.8" fontWeight="700" className="ga-cyan-f">
              ν<Sub>0A</Sub>
            </text>
            <text x="188" y="158" textAnchor="middle" fontSize="9.8" fontWeight="700" className="ga-indigo-f">
              ν<Sub>0B</Sub>
            </text>
            <text x="234" y="46" fontSize="9.8" fontWeight="700" className="ga-cyan-f">
              Metal A
            </text>
            <text x="306" y="46" fontSize="9.8" fontWeight="700" className="ga-indigo-f">
              Metal B
            </text>
            <text x="48" y="186" textAnchor="end" fontSize="9.2" fontWeight="700" className="ga-cyan-f">
              −φ<Sub>0A</Sub>
            </text>
            <text x="276" y="120" fontSize="9.8" fontWeight="700" className="ga-amber-f">
              Slope = h
            </text>
          </g>
        );
      }

      /* ==================== 11B. DE BROGLIE MATTER WAVES STUDIO ==================== */
      case 'db-lam-p':
      case 'g12-de-broglie-studio': {
        const mapX = (p: number) => 58 + p * 96;
        const mapY = (l: number) => 192 - l * 56;
        const lPath = sampleCurve((p) => 1 / p, 0.42, 2.85, 80, mapX, mapY);
        const lArea = sampleAreaPath((p) => 1 / p, 0.42, 2.85, 80, mapX, mapY, 0);
        const xR = mapX(1.25);
        const yR = mapY(1 / 1.25);
        return (
          <g>
            {renderQuad1Axes({ yLabel: 'λ', xLabel: 'p' })}
            <path d={lArea} fill={`url(#${gradCyanId})`} opacity="0.52" />
            <rect x="58" y={yR} width={xR - 58} height={192 - yR} fill={`url(#${gradIndigoId})`} opacity="0.4" />
            <line x1={xR} y1={yR} x2={xR} y2="192" className="ga-guide" strokeWidth="1.15" strokeDasharray="4 3" />
            <line x1="58" y1={yR} x2={xR} y2={yR} className="ga-guide" strokeWidth="1.15" strokeDasharray="4 3" />
            <path d={lPath} fill="none" className="ga-cyan-s ga-glow" strokeWidth="2.9" strokeLinecap="round" />
            <circle cx={xR} cy={yR} r="3.6" className="ga-indigo-f" />
            <text x={(58 + xR) / 2} y="176" textAnchor="middle" fontSize="9.4" fontWeight="700" className="ga-indigo-f">
              Area = pλ = h
            </text>
            <text x="192" y="88" fontSize="10" fontWeight="700" className="ga-cyan-f ga-halo">
              λ = h / p
            </text>
          </g>
        );
      }

      case 'db-lam-inv-p': {
        return (
          <g>
            {renderQuad1Axes({ yLabel: 'λ', xLabel: '1/p' })}
            <polygon points="58,192 318,48 318,192" fill={`url(#${gradCyanId})`} opacity="0.45" />
            <line x1="58" y1="192" x2="318" y2="48" className="ga-cyan-s ga-glow" strokeWidth="3" strokeLinecap="round" />
            <text x="180" y="96" textAnchor="end" fontSize="9.8" fontWeight="700" className="ga-cyan-f ga-halo">
              Slope = h (Universal)
            </text>
            <text x="236" y="152" textAnchor="middle" fontSize="9.4" fontWeight="700" className="ga-indigo-f">
              Same line for e<Sup after=", p, α">−</Sup>
            </text>
          </g>
        );
      }

      case 'db-lam-inv-sqrtv': {
        const xEnd = 262;
        const maxDy = 142;
        const yP = 192 - maxDy;
        const yD = 192 - maxDy * Math.SQRT1_2;
        const yA = 192 - maxDy / (2 * Math.SQRT2);
        return (
          <g>
            {renderQuad1Axes({ yLabel: 'λ', xLabel: '1/√V' })}
            <line x1="58" y1="192" x2={xEnd} y2={yP} className="ga-cyan-s ga-glow" strokeWidth="2.9" strokeLinecap="round" />
            <line x1="58" y1="192" x2={xEnd} y2={yD} className="ga-indigo-s ga-glow" strokeWidth="2.8" strokeLinecap="round" />
            <line x1="58" y1="192" x2={xEnd} y2={yA} className="ga-amber-s ga-glow" strokeWidth="2.8" strokeLinecap="round" />
            <text x={xEnd + 8} y={yP + 3} fontSize="9.5" fontWeight="700" className="ga-cyan-f">
              Proton (1)
            </text>
            <text x={xEnd + 8} y={yD + 3} fontSize="9.5" fontWeight="700" className="ga-indigo-f">
              Deuteron (1/√2)
            </text>
            <text x={xEnd + 8} y={yA + 3} fontSize="9.5" fontWeight="700" className="ga-amber-f">
              α (1/2√2)
            </text>
            <text x="72" y="42" fontSize="9.2" fontWeight="600" className="ga-muted">
              Slope = h / √(2mq)
            </text>
          </g>
        );
      }

      /* ==================== 12. BINDING ENERGY PER NUCLEON ==================== */
      case 'g12-binding-energy': {
        // Explicit nuclide landmarks He4, Li6, C12, N14, O16, Fe56 (8.75 MeV), U238 (7.6 MeV)
        const anchors: Array<[number, number]> = [
          [66, 170],
          [76, 72],
          [85, 114],
          [96, 68],
          [106, 90],
          [118, 62],
          [134, 60],
          [156, 48],
          [184, 46],
          [224, 52],
          [276, 61],
          [332, 72],
        ];
        const curvePts = anchors.map(([x, y], idx) => `${idx === 0 ? 'M' : 'L'} ${x} ${y}`).join(' ');
        const areaPts = `${curvePts} L 332 192 L 66 192 Z`;
        return (
          <g>
            {renderQuad1Axes({ yLabel: 'BE/A', xLabel: 'A' })}
            <rect x="62" y="34" width="66" height="158" fill={`url(#${gradCyanId})`} opacity="0.55" />
            <rect x="242" y="34" width="94" height="158" fill={`url(#${gradRoseUpId})`} opacity="0.35" />
            <path d={areaPts} fill={`url(#${gradIndigoId})`} opacity="0.45" />
            <path d={curvePts} fill="none" className="ga-indigo-s ga-glow" strokeWidth="2.7" strokeLinejoin="round" strokeLinecap="round" />
            <circle cx="76" cy="72" r="2.8" className="ga-amber-f" />
            <circle cx="96" cy="68" r="2.8" className="ga-amber-f" />
            <circle cx="118" cy="62" r="2.8" className="ga-amber-f" />
            <circle cx="184" cy="46" r="3.8" className="ga-emerald-f" />
            <circle cx="332" cy="72" r="3.2" className="ga-rose-f" />
            <text x="74" y="61" textAnchor="middle" fontSize="8.6" fontWeight="700" className="ga-amber-f">
              He<Sup>4</Sup>
            </text>
            <text x="96" y="57" textAnchor="middle" fontSize="8.6" fontWeight="700" className="ga-amber-f">
              C<Sup>12</Sup>
            </text>
            <text x="120" y="52" textAnchor="middle" fontSize="8.6" fontWeight="700" className="ga-amber-f">
              O<Sup>16</Sup>
            </text>
            <text x="184" y="36" textAnchor="middle" fontSize="9.6" fontWeight="700" className="ga-emerald-f">
              Fe<Sup after=" (8.75 MeV)">56</Sup>
            </text>
            <text x="326" y="88" textAnchor="end" fontSize="9.2" fontWeight="700" className="ga-rose-f">
              U<Sup>238</Sup>
            </text>
            <text x="95" y="178" textAnchor="middle" fontSize="9" fontWeight="700" className="ga-cyan-f">
              FUSION
            </text>
            <text x="289" y="178" textAnchor="middle" fontSize="9" fontWeight="700" className="ga-rose-f">
              FISSION
            </text>
          </g>
        );
      }

      /* ==================== 12B. NUCLEAR FORCE PE & SIZE STUDIO ==================== */
      case 'nuc-pe-r':
      case 'g12-nuclear-force-size-studio': {
        const r0 = 0.8;
        const aM = 2.45;
        const peMeV = (r: number) => {
          const e = Math.exp(-aM * (r - r0));
          return 100 * (e * e - 2 * e);
        };
        const mapX = (r: number) => 64 + (r / 3.2) * 268;
        const mapY = (u: number) => 104 - (u / 100) * 78;
        const pePath = sampleCurve(peMeV, 0.44, 3.15, 90, mapX, mapY);
        const wellArea = sampleAreaPath(peMeV, 0.517, 3.15, 70, mapX, mapY, 0);
        const xMinR = mapX(0.8);
        const yMinU = mapY(-100);
        return (
          <g>
            {buildDottedGrid(64, 198, 336, 28, 5, 4)}
            <line x1="64" y1="210" x2="64" y2="20" className="ga-axis" strokeWidth="1.65" markerEnd={`url(#${arrowId})`} />
            <line x1="58" y1="104" x2="348" y2="104" className="ga-axis" strokeWidth="1.65" markerEnd={`url(#${arrowId})`} />
            <path d={wellArea} fill={`url(#${gradCyanId})`} opacity="0.58" />
            <line x1={xMinR} y1="104" x2={xMinR} y2={yMinU} className="ga-guide" strokeWidth="1.15" strokeDasharray="3 3" />
            <line x1="64" y1={yMinU} x2={xMinR} y2={yMinU} className="ga-guide" strokeWidth="1.15" strokeDasharray="3 3" />
            <path d={pePath} fill="none" className="ga-cyan-s ga-glow" strokeWidth="2.9" strokeLinecap="round" />
            <circle cx={xMinR} cy={yMinU} r="4" className="ga-emerald-f" />
            <text x="56" y="28" textAnchor="end" fontSize="10" fontWeight="700" className="ga-ink">
              U (MeV)
            </text>
            <text x="350" y="120" textAnchor="end" fontSize="10.2" fontWeight="700" className="ga-ink">
              r (fm)
            </text>
            <text x="56" y="108" textAnchor="end" fontSize="9.4" fontWeight="600" className="ga-muted">
              0
            </text>
            <text x="56" y={yMinU + 4} textAnchor="end" fontSize="9.4" fontWeight="700" className="ga-emerald-f">
              −100
            </text>
            <text x={xMinR} y="93" textAnchor="middle" fontSize="9.4" fontWeight="700" className="ga-emerald-f">
              r<Sub after=" ≈ 0.8">0</Sub>
            </text>
            <text x="128" y="46" fontSize="9.2" fontWeight="700" className="ga-rose-f">
              Repulsive (r &lt; r<Sub after=")">0</Sub>
            </text>
            <text x="238" y="152" textAnchor="middle" fontSize="9.4" fontWeight="700" className="ga-cyan-f">
              Attractive (r &gt; r<Sub after=")">0</Sub>
            </text>
          </g>
        );
      }

      case 'nuc-r-a13': {
        return (
          <g>
            {renderQuad1Axes({
              yLabel: 'R (fm)',
              xLabel: (
                <>
                  A<Sup>1/3</Sup>
                </>
              ),
              x0: 66,
            })}
            <polygon points="66,192 318,50 318,192" fill={`url(#${gradCyanId})`} opacity="0.45" />
            <line x1="146" y1="147" x2="246" y2="147" className="ga-guide" strokeWidth="1.15" strokeDasharray="3 3" />
            <line x1="246" y1="90.5" x2="246" y2="147" className="ga-guide" strokeWidth="1.15" strokeDasharray="3 3" />
            <line x1="66" y1="192" x2="318" y2="50" className="ga-cyan-s ga-glow" strokeWidth="3" strokeLinecap="round" />
            <text x="192" y="92" textAnchor="end" fontSize="9.8" fontWeight="700" className="ga-cyan-f ga-halo">
              R = R<Sub after=" A">0</Sub><Sup>1/3</Sup>
            </text>
            <text x="254" y="124" fontSize="9.4" fontWeight="700" className="ga-indigo-f">
              Slope = R<Sub after=" ≈ 1.2 fm">0</Sub>
            </text>
          </g>
        );
      }

      case 'nuc-rho-a': {
        return (
          <g>
            {renderQuad1Axes({ yLabel: 'ρ', xLabel: 'A' })}
            <rect x="58" y="84" width="272" height="108" fill={`url(#${gradEmeraldId})`} opacity="0.65" />
            <line x1="58" y1="84" x2="330" y2="84" className="ga-emerald-s ga-glow" strokeWidth="3" strokeLinecap="round" />
            <circle cx="96" cy="84" r="3.4" className="ga-emerald-f" />
            <circle cx="192" cy="84" r="3.4" className="ga-emerald-f" />
            <circle cx="304" cy="84" r="3.4" className="ga-emerald-f" />
            <text x="96" y="102" textAnchor="middle" fontSize="8.8" fontWeight="700" className="ga-muted">
              He<Sup>4</Sup>
            </text>
            <text x="192" y="102" textAnchor="middle" fontSize="8.8" fontWeight="700" className="ga-muted">
              Fe<Sup>56</Sup>
            </text>
            <text x="304" y="102" textAnchor="middle" fontSize="8.8" fontWeight="700" className="ga-muted">
              U<Sup>238</Sup>
            </text>
            <text x="194" y="66" textAnchor="middle" fontSize="9.6" fontWeight="700" className="ga-emerald-f ga-halo">
              ρ ≈ 2.3 × 10<Sup after=" kg/m">17</Sup><Sup>3</Sup>
            </text>
            <text x="194" y="156" textAnchor="middle" fontSize="9.4" fontWeight="600" className="ga-muted">
              Constant (Independent of A, Slope = 0)
            </text>
          </g>
        );
      }

      /* ==================== 13. P-N JUNCTION DIODE I-V ==================== */
      case 'g12-pn-diode-iv': {
        // Forward bias (Quad I): smooth exponential exp(k * V) above knee
        const fwd = sampleCurve((v) => Math.max(0, 0.04 * (Math.exp(3.4 * v) - 1)), 0, 1.0, 55, (v) => 182 + v * 124, (i) => 122 - Math.min(i, 1.15) * 78);
        // Reverse bias (Quad III): small saturation + steep breakdown at x=94
        const rev = sampleCurve((u) => (u < 0.72 ? 0.08 * (1 - Math.exp(-9 * u)) : 0.08 + 0.9 * Math.pow((u - 0.72) / 0.28, 3.8)), 0, 0.96, 60, (u) => 182 - u * 96, (i) => 122 + Math.min(i, 0.85) * 92);
        return (
          <g>
            {buildDottedGrid(42, 204, 344, 24, 6, 4)}
            <line x1="182" y1="210" x2="182" y2="20" className="ga-axis" strokeWidth="1.65" markerEnd={`url(#${arrowId})`} />
            <line x1="34" y1="122" x2="352" y2="122" className="ga-axis" strokeWidth="1.65" markerEnd={`url(#${arrowId})`} />
            <path d={fwd} fill="none" className="ga-cyan-s ga-glow" strokeWidth="2.9" strokeLinecap="round" />
            <path d={rev} fill="none" className="ga-rose-s ga-glow" strokeWidth="2.8" strokeLinecap="round" />
            <circle cx="254" cy="122" r="3" className="ga-amber-f" />
            <line x1="94" y1="122" x2="94" y2="142" className="ga-guide" strokeWidth="1.1" strokeDasharray="3 2" />
            <text x="256" y="138" textAnchor="middle" fontSize="9.2" fontWeight="700" className="ga-amber-f">
              0.7 V (Knee)
            </text>
            <text x="192" y="30" fontSize="9.8" fontWeight="700" className="ga-cyan-f">
              +I (mA)
            </text>
            <text x="348" y="113" textAnchor="end" fontSize="9.8" fontWeight="700" className="ga-ink">
              +V (V)
            </text>
            <text x="94" y="112" textAnchor="middle" fontSize="9.2" fontWeight="700" className="ga-rose-f ga-halo">
              −V<Sub>br</Sub>
            </text>
            <text x="174" y="204" textAnchor="end" fontSize="9.8" fontWeight="700" className="ga-rose-f">
              −I (μA)
            </text>
            <text x="36" y="112" fontSize="9.4" fontWeight="700" className="ga-ink">
              −V
            </text>
            <text x="138" y="152" textAnchor="middle" fontSize="8.8" fontWeight="600" className="ga-muted">
              μA scale (zoomed)
            </text>
          </g>
        );
      }

      /* ==================== CLASS XI PLATES ==================== */
      case 'g11-kinematics-vt': {
        return (
          <g>
            {renderQuad1Axes({ yLabel: 'v', xLabel: 't' })}
            <polygon points="58,192 58,132 308,46 308,192" fill={`url(#${gradCyanId})`} />
            <line x1="58" y1="132" x2="308" y2="46" className="ga-cyan-s ga-glow" strokeWidth="2.9" strokeLinecap="round" />
            <line x1="58" y1="132" x2="308" y2="132" className="ga-guide" strokeWidth="1.2" strokeDasharray="4 3" />
            <line x1="308" y1="46" x2="308" y2="192" className="ga-guide" strokeWidth="1.2" strokeDasharray="4 3" />
            <circle cx="58" cy="132" r="3.6" className="ga-cyan-f" />
            <text x="48" y="136" textAnchor="end" fontSize="10.8" fontWeight="700" className="ga-cyan-f">
              u
            </text>
            <text x="308" y="210" textAnchor="middle" fontSize="10.2" fontWeight="700" className="ga-ink">
              t
            </text>
            <text x="180" y="76" textAnchor="middle" fontSize="10.2" fontWeight="700" className="ga-indigo-f ga-halo">
              Slope = a
            </text>
            <text x="186" y="166" textAnchor="middle" fontSize="10.2" fontWeight="700" className="ga-cyan-f">
              Area = Displacement s
            </text>
          </g>
        );
      }

      case 'g11-friction-vs-force': {
        return (
          <g>
            {renderQuad1Axes({
              yLabel: 'f',
              xLabel: (
                <>
                  F<Sub>app</Sub>
                </>
              ),
            })}
            <line x1="164" y1="54" x2="164" y2="192" className="ga-guide" strokeWidth="1.1" strokeDasharray="3 3" />
            <line x1="58" y1="54" x2="164" y2="54" className="ga-guide" strokeWidth="1.1" strokeDasharray="3 3" />
            <line x1="58" y1="88" x2="164" y2="88" className="ga-guide" strokeWidth="1.1" strokeDasharray="3 3" />
            <path d="M 58 192 L 164 54 L 170 88 L 328 88" fill="none" className="ga-indigo-s ga-glow" strokeWidth="2.9" strokeLinejoin="round" strokeLinecap="round" />
            <circle cx="164" cy="54" r="3.8" className="ga-rose-f" />
            <text x="49" y="58" textAnchor="end" fontSize="9.4" fontWeight="700" className="ga-rose-f">
              f<Sub>max</Sub>
            </text>
            <text x="49" y="92" textAnchor="end" fontSize="9.8" fontWeight="700" className="ga-emerald-f">
              f<Sub>k</Sub>
            </text>
            <text x="114" y="148" textAnchor="middle" fontSize="9.6" fontWeight="700" className="ga-indigo-f ga-halo">
              f<Sub after=" = F (45°)">s</Sub>
            </text>
            <text x="252" y="76" textAnchor="middle" fontSize="9.8" fontWeight="700" className="ga-emerald-f">
              Kinetic f<Sub after=" = μ">k</Sub><Sub after=" N">k</Sub>
            </text>
          </g>
        );
      }

      case 'g11-shm-energy': {
        const x0 = 190;
        const hw = 114;
        const uPath = sampleCurve((u) => u * u, -1, 1, 80, (u) => x0 + hw * u, (v) => 190 - 130 * v);
        const kPath = sampleCurve((u) => 1 - u * u, -1, 1, 80, (u) => x0 + hw * u, (v) => 190 - 130 * v);
        const xCross = hw / Math.SQRT2;
        return (
          <g>
            {buildDottedGrid(46, 190, 334, 42, 6, 4)}
            <line x1={x0} y1="196" x2={x0} y2="22" className="ga-axis" strokeWidth="1.65" markerEnd={`url(#${arrowId})`} />
            <line x1="36" y1="190" x2="346" y2="190" className="ga-axis" strokeWidth="1.65" markerEnd={`url(#${arrowId})`} />
            <line x1={x0 - hw} y1="60" x2={x0 + hw} y2="60" className="ga-emerald-s ga-glow" strokeWidth="2.3" strokeDasharray="5 3" />
            <path d={uPath} fill="none" className="ga-indigo-s ga-glow" strokeWidth="2.8" strokeLinecap="round" />
            <path d={kPath} fill="none" className="ga-cyan-s ga-glow" strokeWidth="2.8" strokeLinecap="round" />
            <circle cx={x0 - xCross} cy="125" r="3.6" className="ga-amber-f" />
            <circle cx={x0 + xCross} cy="125" r="3.6" className="ga-amber-f" />
            <text x={x0 + 9} y="31" fontSize="10.5" fontWeight="700" className="ga-ink">
              Energy
            </text>
            <text x="346" y="208" textAnchor="end" fontSize="10.5" fontWeight="700" className="ga-ink">
              x
            </text>
            <text x={x0 - hw} y="208" textAnchor="middle" fontSize="9.8" fontWeight="700" className="ga-ink">
              −A
            </text>
            <text x={x0 + hw} y="208" textAnchor="middle" fontSize="9.8" fontWeight="700" className="ga-ink">
              +A
            </text>
            <text x={x0 + xCross} y="208" textAnchor="middle" fontSize="9" fontWeight="700" className="ga-amber-f">
              +A/√2
            </text>
            <text x={x0 - xCross} y="208" textAnchor="middle" fontSize="9" fontWeight="700" className="ga-amber-f">
              −A/√2
            </text>
            <text x={x0 - 84} y="50" fontSize="9.6" fontWeight="700" className="ga-emerald-f">
              Total E = ½kA<Sup>2</Sup>
            </text>
            <text x={x0 + 48} y="96" fontSize="9.6" fontWeight="700" className="ga-indigo-f">
              U
            </text>
            <text x={x0 + 24} y="73" fontSize="9.6" fontWeight="700" className="ga-cyan-f">
              K
            </text>
          </g>
        );
      }

      /* ==================== GRAVITATION STUDIO ==================== */
      case 'grav-g-r':
      case 'g11-gravity-vs-r':
      case 'g11-gravitation-studio': {
        const rPx = 154;
        const mapX = (r: number) => 58 + r * (rPx - 58);
        const mapY = (g: number) => 192 - g * 134;
        const decay = sampleCurve((r) => 1 / (r * r), 1, 2.95, 72, mapX, mapY);
        const outerArea = sampleAreaPath((r) => 1 / (r * r), 1, 2.95, 72, mapX, mapY, 0);
        return (
          <g>
            {renderQuad1Axes({ yLabel: 'g', xLabel: 'r' })}
            <polygon points={`58,192 ${rPx},58 ${rPx},192`} fill={`url(#${gradCyanId})`} />
            <path d={outerArea} fill={`url(#${gradIndigoId})`} />
            <line x1={rPx} y1="58" x2={rPx} y2="192" className="ga-guide" strokeWidth="1.2" strokeDasharray="4 3" />
            <line x1="58" y1="192" x2={rPx} y2="58" className="ga-cyan-s ga-glow" strokeWidth="2.9" strokeLinecap="round" />
            <path d={decay} fill="none" className="ga-indigo-s ga-glow" strokeWidth="2.9" strokeLinecap="round" />
            <circle cx={rPx} cy="58" r="4" className="ga-emerald-f" />
            <text x={rPx} y="210" textAnchor="middle" fontSize="10.5" fontWeight="700" className="ga-ink">
              R<Sub>E</Sub>
            </text>
            <text x="49" y="62" textAnchor="end" fontSize="10" fontWeight="700" className="ga-emerald-f">
              g<Sub>s</Sub>
            </text>
            <text x="116" y="134" textAnchor="end" fontSize="9.8" fontWeight="700" className="ga-cyan-f ga-halo">
              g ∝ r
            </text>
            <text x="248" y="114" fontSize="10.2" fontWeight="700" className="ga-indigo-f ga-halo">
              g ∝ 1/r<Sup>2</Sup>
            </text>
          </g>
        );
      }

      case 'grav-vg-r': {
        // Exact Earth potential: V_in = -0.5 * (3 - r^2) [from -1.5 to -1], V_out = -1 / r
        const rPx = 158;
        const mapX = (r: number) => 64 + r * (rPx - 64);
        const mapY = (v: number) => 38 - v * 96; // v in [-1.5, 0] -> y in [182, 38]
        const fnAll = (r: number) => (r <= 1 ? -0.5 * (3 - r * r) : -1 / r);
        const inPath = sampleCurve(fnAll, 0, 1, 45, mapX, mapY);
        const outPath = sampleCurve(fnAll, 1, 2.95, 65, mapX, mapY);
        const fullArea = sampleAreaPath(fnAll, 0, 2.95, 90, mapX, mapY, 0);
        const surfY = mapY(-1);
        const centerY = mapY(-1.5);
        return (
          <g>
            {renderQuad4Axes({
              yLabel: (
                <>
                  V<Sub>g</Sub>
                </>
              ),
              xLabel: 'r',
            })}
            <path d={fullArea} fill={`url(#${gradRoseUpId})`} opacity="0.65" />
            <line x1={rPx} y1="38" x2={rPx} y2={surfY} className="ga-guide" strokeWidth="1.2" strokeDasharray="4 3" />
            <line x1="64" y1={surfY} x2={rPx} y2={surfY} className="ga-guide" strokeWidth="1.1" strokeDasharray="3 3" />
            <path d={inPath} fill="none" className="ga-amber-s ga-glow" strokeWidth="2.9" strokeLinecap="round" />
            <path d={outPath} fill="none" className="ga-rose-s ga-glow" strokeWidth="2.9" strokeLinecap="round" />
            <circle cx="64" cy={centerY} r="3.6" className="ga-amber-f" />
            <circle cx={rPx} cy={surfY} r="4" className="ga-rose-f" />
            <text x={rPx} y="28" textAnchor="middle" fontSize="10.2" fontWeight="700" className="ga-ink">
              R<Sub>E</Sub>
            </text>
            <text x="55" y={surfY + 4} textAnchor="end" fontSize="9.2" fontWeight="700" className="ga-rose-f">
              −GM/R<Sub>E</Sub>
            </text>
            <text x="55" y={centerY + 4} textAnchor="end" fontSize="9.2" fontWeight="700" className="ga-amber-f">
              −1.5 GM/R<Sub>E</Sub>
            </text>
            <text x="252" y="114" fontSize="9.8" fontWeight="700" className="ga-rose-f ga-halo">
              −GM/r (Pure Q-IV)
            </text>
          </g>
        );
      }

      case 'grav-ug-r': {
        const mapX = (r: number) => 70 + ((r - 0.35) / 2.05) * 260;
        const mapY = (u: number) => 38 - u * 140;
        const uFn = (r: number) => -0.36 / r;
        const uPath = sampleCurve(uFn, 0.38, 2.35, 75, mapX, mapY);
        const uArea = sampleAreaPath(uFn, 0.38, 2.35, 75, mapX, mapY, 0);
        return (
          <g>
            {renderQuad4Axes({
              yLabel: (
                <>
                  U<Sub>g</Sub>
                </>
              ),
              xLabel: 'r',
            })}
            <path d={uArea} fill={`url(#${gradRoseUpId})`} />
            <path d={uPath} fill="none" className="ga-rose-s ga-glow" strokeWidth="2.9" strokeLinecap="round" />
            <text x="192" y="138" fontSize="10" fontWeight="700" className="ga-rose-f ga-halo">
              U<Sub after=" = −GMm/r">g</Sub>
            </text>
            <text x="206" y="164" fontSize="9.2" fontWeight="600" className="ga-muted ga-halo">
              Strictly Attractive (Q-IV)
            </text>
          </g>
        );
      }

      /* ==================== STRESS STRAIN ==================== */
      case 'g11-stress-strain': {
        return (
          <g>
            {renderQuad1Axes({ yLabel: 'σ', xLabel: 'ε' })}
            <polygon points="58,192 106,92 106,192" fill={`url(#${gradCyanId})`} />
            <line x1="58" y1="192" x2="106" y2="92" className="ga-cyan-s ga-glow" strokeWidth="2.9" strokeLinecap="round" />
            <path
              d="M 106 92 Q 116 76, 130 72 C 154 68, 160 82, 182 76 C 220 62, 248 48, 278 48 C 304 48, 320 68, 330 88"
              fill="none"
              className="ga-indigo-s ga-glow"
              strokeWidth="2.8"
              strokeLinecap="round"
            />
            <circle cx="106" cy="92" r="3.4" className="ga-cyan-f" />
            <circle cx="130" cy="72" r="3.5" className="ga-emerald-f" />
            <circle cx="278" cy="48" r="3.7" className="ga-amber-f" />
            <circle cx="330" cy="88" r="3.7" className="ga-rose-f" />
            <text x="98" y="88" textAnchor="end" fontSize="9.8" fontWeight="700" className="ga-cyan-f">
              A
            </text>
            <text x="132" y="59" textAnchor="middle" fontSize="9.6" fontWeight="700" className="ga-emerald-f">
              B (Yield)
            </text>
            <text x="278" y="38" textAnchor="middle" fontSize="9.6" fontWeight="700" className="ga-amber-f">
              D (UTS)
            </text>
            <text x="330" y="106" textAnchor="middle" fontSize="9.4" fontWeight="700" className="ga-rose-f">
              E (Fracture)
            </text>
            <text x="86" y="176" textAnchor="middle" fontSize="9" fontWeight="700" className="ga-cyan-f">
              ½σε
            </text>
          </g>
        );
      }

      /* ==================== FLUID DYNAMICS & CAPILLARITY STUDIO ==================== */
      case 'fluid-terminal-vt':
      case 'g11-fluids-studio': {
        const mapX = (t: number) => 58 + (t / 4.6) * 268;
        const mapY = (v: number) => 192 - v * 134;
        const vtFn = (t: number) => 1 - Math.exp(-t);
        const vtPath = sampleCurve(vtFn, 0, 4.6, 80, mapX, mapY);
        const vtArea = sampleAreaPath(vtFn, 0, 4.6, 80, mapX, mapY, 0);
        return (
          <g>
            {renderQuad1Axes({ yLabel: 'v', xLabel: 't' })}
            <path d={vtArea} fill={`url(#${gradCyanId})`} opacity="0.52" />
            <line x1="58" y1="58" x2="332" y2="58" className="ga-amber-s" strokeWidth="1.5" strokeDasharray="5 3" />
            <path d={vtPath} fill="none" className="ga-cyan-s ga-glow" strokeWidth="3" strokeLinecap="round" />
            <text x="49" y="62" textAnchor="end" fontSize="10" fontWeight="700" className="ga-amber-f">
              v<Sub>t</Sub>
            </text>
            <text x="328" y="48" textAnchor="end" fontSize="9.4" fontWeight="700" className="ga-amber-f">
              v = v<Sub after=" (a = 0)">t</Sub>
            </text>
            <text x="242" y="128" textAnchor="middle" fontSize="9.4" fontWeight="700" className="ga-cyan-f">
              F<Sub after=" + F">v</Sub><Sub after=" = W at v">B</Sub><Sub>t</Sub>
            </text>
          </g>
        );
      }

      case 'fluid-capillary-jurin': {
        const x1 = 146;
        const y1 = 143.2;
        const x2 = 248;
        const y2 = 86.8;
        return (
          <g>
            {renderQuad1Axes({ yLabel: 'h', xLabel: '1/a' })}
            <polygon points="58,192 318,48 318,192" fill={`url(#${gradCyanId})`} opacity="0.45" />
            <line x1={x1} y1={y1} x2={x1} y2="192" className="ga-guide" strokeWidth="1.1" strokeDasharray="3 3" />
            <line x1={x2} y1={y2} x2={x2} y2="192" className="ga-guide" strokeWidth="1.1" strokeDasharray="3 3" />
            <line x1="58" y1="192" x2="318" y2="48" className="ga-cyan-s ga-glow" strokeWidth="3" strokeLinecap="round" />
            <circle cx={x1} cy={y1} r="3.4" className="ga-indigo-f" />
            <circle cx={x2} cy={y2} r="3.6" className="ga-cyan-f" />
            <text x={x1} y="210" textAnchor="middle" fontSize="9.2" fontWeight="700" className="ga-muted">
              1/a<Sub>2</Sub>
            </text>
            <text x={x2} y="210" textAnchor="middle" fontSize="9.2" fontWeight="700" className="ga-cyan-f">
              1/a<Sub after=" (a">1</Sub><Sub after=" < a">1</Sub><Sub after=")">2</Sub>
            </text>
            <text x="190" y="74" textAnchor="end" fontSize="9.4" fontWeight="700" className="ga-cyan-f ga-halo">
              Slope = 2S cos θ / ρg
            </text>
            <text x="236" y="154" textAnchor="middle" fontSize="9.4" fontWeight="700" className="ga-indigo-f">
              h ∝ 1/a (Jurin’s Law)
            </text>
          </g>
        );
      }

      /* ==================== ANOMALOUS WATER ==================== */
      case 'g11-anomalous-water': {
        const mapX = (t: number) => 58 + (t / 10) * 218;
        // Asymmetric smooth density peak around 4°C
        const rhoFn = (t: number) => (t <= 4 ? 1 - 0.36 * Math.pow((4 - t) / 4, 2) : 1 - 0.68 * Math.pow((t - 4) / 6, 1.85));
        const mapY = (val: number) => 54 + (1 - val) * 145;
        const rPath = sampleCurve(rhoFn, 0, 10, 75, mapX, mapY);
        const rArea = sampleAreaPath(rhoFn, 0, 10, 75, mapX, mapY, 0.05);
        const x4 = mapX(4);
        const x10 = mapX(10);
        const y10 = mapY(rhoFn(10));
        return (
          <g>
            {renderQuad1Axes({ yLabel: 'ρ', xLabel: 'T (°C)', originLabel: '' })}
            <path d={rArea} fill={`url(#${gradCyanId})`} opacity="0.55" />
            <line x1={x4} y1="54" x2={x4} y2="192" className="ga-guide" strokeWidth="1.2" strokeDasharray="4 3" />
            <line x1={x10} y1={y10} x2={x10} y2="192" className="ga-guide" strokeWidth="1.1" strokeDasharray="3 3" />
            <line x1="58" y1="54" x2={x4} y2="54" className="ga-guide" strokeWidth="1.2" strokeDasharray="4 3" />
            <path d={rPath} fill="none" className="ga-cyan-s ga-glow" strokeWidth="2.9" strokeLinecap="round" />
            <circle cx={x4} cy="54" r="4" className="ga-emerald-f" />
            <text x="58" y="210" textAnchor="middle" fontSize="9.8" fontWeight="700" className="ga-muted">
              0°C
            </text>
            <text x={x4} y="210" textAnchor="middle" fontSize="10.2" fontWeight="700" className="ga-emerald-f">
              4°C
            </text>
            <text x={x10} y="210" textAnchor="middle" fontSize="9.8" fontWeight="700" className="ga-muted">
              10°C
            </text>
            <text x={x4 + 10} y="44" fontSize="9.8" fontWeight="700" className="ga-emerald-f ga-halo">
              ρ<Sub after=" = 1000 kg/m">max</Sub><Sup>3</Sup>
            </text>
          </g>
        );
      }

      /* ==================== BLACKBODY RADIATION (REAL PLANCK LAW) ==================== */
      case 'g11-blackbody-wien': {
        // Real Planck Law normalized: E(lam, T) = norm / (lam^5 * (exp(b/(lam*T)) - 1)), b = 4.965114
        const bWien = 4.965114;
        const planckRaw = (lam: number, T: number) => {
          const z = bWien / (lam * T);
          if (z > 40) return 0;
          return 1 / (Math.pow(lam, 5) * (Math.exp(z) - 1));
        };
        const T2 = 1.24;
        const T1 = 0.96;
        const lamM2 = 1 / T2; // peak ~ 0.806
        const lamM1 = 1 / T1; // peak ~ 1.042
        const maxPeak = planckRaw(lamM2, T2);
        const normPlanck2 = (lam: number) => planckRaw(lam, T2) / maxPeak;
        const normPlanck1 = (lam: number) => planckRaw(lam, T1) / maxPeak;

        const mapX = (lam: number) => 60 + ((lam - 0.16) / 2.15) * 282;
        const mapY = (v: number) => 192 - v * 142;

        const hotPath = sampleCurve(normPlanck2, 0.18, 2.28, 90, mapX, mapY);
        const hotArea = sampleAreaPath(normPlanck2, 0.18, 2.28, 90, mapX, mapY, 0);
        const coolPath = sampleCurve(normPlanck1, 0.2, 2.28, 90, mapX, mapY);
        const coolArea = sampleAreaPath(normPlanck1, 0.2, 2.28, 90, mapX, mapY, 0);

        const xM2 = mapX(lamM2);
        const yM2 = mapY(normPlanck2(lamM2));
        const xM1 = mapX(lamM1);
        const yM1 = mapY(normPlanck1(lamM1));
        return (
          <g>
            {renderQuad1Axes({
              yLabel: (
                <>
                  E<Sub>λ</Sub>
                </>
              ),
              xLabel: 'λ',
            })}
            <path d={hotArea} fill={`url(#${gradCyanId})`} opacity="0.65" />
            <path d={coolArea} fill={`url(#${gradAmberId})`} opacity="0.55" />
            <line x1={xM2} y1={yM2} x2={xM2} y2="192" className="ga-cyan-s" strokeWidth="1.2" strokeDasharray="3 3" />
            <line x1={xM1} y1={yM1} x2={xM1} y2="192" className="ga-amber-s" strokeWidth="1.2" strokeDasharray="3 3" />
            <path d={hotPath} fill="none" className="ga-cyan-s ga-glow" strokeWidth="2.8" strokeLinecap="round" />
            <path d={coolPath} fill="none" className="ga-amber-s ga-glow" strokeWidth="2.6" strokeLinecap="round" />
            <circle cx={xM2} cy={yM2} r="3.6" className="ga-cyan-f" />
            <circle cx={xM1} cy={yM1} r="3.6" className="ga-amber-f" />
            <text x={xM2} y="210" textAnchor="middle" fontSize="9.6" fontWeight="700" className="ga-cyan-f">
              λ<Sub>m2</Sub>
            </text>
            <text x={xM1 + 4} y="210" textAnchor="middle" fontSize="9.6" fontWeight="700" className="ga-amber-f">
              λ<Sub>m1</Sub>
            </text>
            <text x={xM2 + 16} y="44" fontSize="9.8" fontWeight="700" className="ga-cyan-f ga-halo">
              T<Sub after=" (Hotter)">2</Sub>
            </text>
            <text x={xM1 + 26} y={yM1 - 6} fontSize="9.8" fontWeight="700" className="ga-amber-f ga-halo">
              T<Sub after=" (Cooler)">1</Sub>
            </text>
          </g>
        );
      }

      /* ==================== ISOTHERMAL VS ADIABATIC ==================== */
      case 'g11-isothermal-adiabatic': {
        const mapX = (r: number) => 58 + r * 42;
        const mapY = (p: number) => 192 - p * 140;
        const isoFn = (r: number) => 1 / r;
        const adiFn = (r: number) => 1 / Math.pow(r, 1.45);
        const isoPath = sampleCurve(isoFn, 1, 6.4, 72, mapX, mapY);
        const adiPath = sampleCurve(adiFn, 1, 6.4, 72, mapX, mapY);
        const isoArea = sampleAreaPath(isoFn, 1, 6.4, 72, mapX, mapY, 0);
        const x1 = mapX(1);
        const y1 = mapY(1);
        return (
          <g>
            {renderQuad1Axes({ yLabel: 'P', xLabel: 'V' })}
            <path d={isoArea} fill={`url(#${gradCyanId})`} opacity="0.55" />
            <line x1={x1} y1={y1} x2={x1} y2="192" className="ga-guide" strokeWidth="1.1" strokeDasharray="3 3" />
            <path d={isoPath} fill="none" className="ga-cyan-s ga-glow" strokeWidth="2.8" strokeLinecap="round" />
            <path d={adiPath} fill="none" className="ga-rose-s ga-glow" strokeWidth="2.8" strokeLinecap="round" />
            <circle cx={x1} cy={y1} r="3.8" className="ga-ink" />
            <text x={x1 + 10} y={y1 - 6} fontSize="9.8" fontWeight="700" className="ga-ink">
              (P<Sub after=", V">1</Sub><Sub after=")">1</Sub>
            </text>
            <text x="242" y="106" fontSize="9.8" fontWeight="700" className="ga-cyan-f ga-halo">
              Isothermal (PV)
            </text>
            <text x="228" y="168" fontSize="9.8" fontWeight="700" className="ga-rose-f ga-halo">
              Adiabatic (PV<Sup after=")">γ</Sup>
            </text>
            <text x={x1} y="210" textAnchor="middle" fontSize="9.8" fontWeight="700" className="ga-ink">
              V<Sub>1</Sub>
            </text>
          </g>
        );
      }

      /* ==================== IDEAL GAS LAWS STUDIO ==================== */
      case 'gas-boyle-pv':
      case 'g11-ideal-gas-studio': {
        const mapX = (v: number) => 58 + (v / 3.1) * 276;
        const mapY = (p: number) => 192 - (p / 2.65) * 146;
        const hotPath = sampleCurve((v) => 1.65 / v, 0.65, 3.0, 80, mapX, mapY);
        const coolPath = sampleCurve((v) => 0.95 / v, 0.56, 3.0, 80, mapX, mapY);
        return (
          <g>
            {renderQuad1Axes({ yLabel: 'P', xLabel: 'V' })}
            <path d={hotPath} fill="none" className="ga-cyan-s ga-glow" strokeWidth="2.9" strokeLinecap="round" />
            <path d={coolPath} fill="none" className="ga-amber-s ga-glow" strokeWidth="2.7" strokeLinecap="round" />
            <text x="174" y="94" fontSize="9.8" fontWeight="700" className="ga-cyan-f ga-halo">
              T<Sub after=" (Hotter)">2</Sub>
            </text>
            <text x="128" y="174" fontSize="9.8" fontWeight="700" className="ga-amber-f ga-halo">
              T<Sub after=" (T">1</Sub><Sub after=" > T">2</Sub><Sub after=")">1</Sub>
            </text>
            <text x="272" y="54" textAnchor="middle" fontSize="9.2" fontWeight="600" className="ga-muted">
              PV = μRT
            </text>
          </g>
        );
      }

      case 'gas-boyle-pinvv': {
        return (
          <g>
            {renderQuad1Axes({ yLabel: 'P', xLabel: '1/V' })}
            <line x1="58" y1="192" x2="96" y2="164" className="ga-cyan-s" strokeWidth="2" strokeDasharray="4 3" />
            <line x1="96" y1="164" x2="260" y2="44" className="ga-cyan-s ga-glow" strokeWidth="2.9" strokeLinecap="round" />
            <line x1="58" y1="192" x2="104" y2="178" className="ga-amber-s" strokeWidth="2" strokeDasharray="4 3" />
            <line x1="104" y1="178" x2="326" y2="108" className="ga-amber-s ga-glow" strokeWidth="2.7" strokeLinecap="round" />
            <text x="266" y="46" fontSize="9.6" fontWeight="700" className="ga-cyan-f">
              T<Sub after=" (Steeper)">2</Sub>
            </text>
            <text x="328" y="100" textAnchor="end" fontSize="9.6" fontWeight="700" className="ga-amber-f">
              T<Sub>1</Sub>
            </text>
            <text x="160" y="84" textAnchor="end" fontSize="9.4" fontWeight="700" className="ga-cyan-f ga-halo">
              Slope = μRT (T<Sub after=" > T">2</Sub><Sub after=")">1</Sub>
            </text>
          </g>
        );
      }

      case 'gas-charles-vt': {
        const xZeroC = 216;
        const yBase = 186;
        const xAbsZero = 74;
        const yInterceptV0 = 114;
        const xEnd = 320;
        const yEnd = 61.3;
        return (
          <g>
            {buildDottedGrid(46, yBase, 336, 32, 6, 4)}
            <line x1={xZeroC} y1="194" x2={xZeroC} y2="20" className="ga-axis" strokeWidth="1.65" markerEnd={`url(#${arrowId})`} />
            <line x1="34" y1={yBase} x2="352" y2={yBase} className="ga-axis" strokeWidth="1.65" markerEnd={`url(#${arrowId})`} />
            <line x1={xAbsZero} y1={yBase - 4} x2={xAbsZero} y2={yBase + 4} className="ga-rose-s" strokeWidth="1.6" />
            <line x1={xAbsZero} y1={yBase} x2={xZeroC} y2={yInterceptV0} className="ga-amber-s" strokeWidth="2.4" strokeDasharray="5 3" strokeLinecap="round" />
            <line x1={xZeroC} y1={yInterceptV0} x2={xEnd} y2={yEnd} className="ga-cyan-s ga-glow" strokeWidth="3" strokeLinecap="round" />
            <circle cx={xAbsZero} cy={yBase} r="4" className="ga-rose-f" />
            <circle cx={xZeroC} cy={yInterceptV0} r="3.8" className="ga-cyan-f" />
            <text x={xZeroC - 10} y="29" textAnchor="end" fontSize="10.8" fontWeight="700" className="ga-ink">
              V
            </text>
            <text x="354" y="203" textAnchor="end" fontSize="10.2" fontWeight="700" className="ga-ink">
              t (°C)
            </text>
            <text x={xZeroC} y="203" textAnchor="middle" fontSize="9.4" fontWeight="600" className="ga-muted">
              0°C
            </text>
            <text x={xAbsZero} y="203" textAnchor="middle" fontSize="9.6" fontWeight="700" className="ga-rose-f">
              −273.15°C
            </text>
            <text x={xZeroC + 10} y={yInterceptV0 + 16} fontSize="9.8" fontWeight="700" className="ga-cyan-f">
              V<Sub>0</Sub>
            </text>
            <text x="140" y="130" textAnchor="end" fontSize="9" fontWeight="700" className="ga-amber-f">
              Extrapolation
            </text>
            <text x={xAbsZero} y="168" fontSize="8.8" fontWeight="700" className="ga-rose-f">
              0 K
            </text>
          </g>
        );
      }

      case 'gas-real-vs-ideal': {
        const x0 = 72;
        const yR = 122;
        const mapX = (p: number) => x0 + p * 252;
        const mapY = (z: number) => yR - z * 66;
        const t1Fn = (p: number) => 0.28 * p + 0.74 * p * p;
        const t2Fn = (p: number) => -0.22 * p + 0.96 * p * p;
        const t3Fn = (p: number) => -1.18 * p + 1.66 * p * p;
        const t1Path = sampleCurve(t1Fn, 0, 1, 70, mapX, mapY);
        const t2Path = sampleCurve(t2Fn, 0, 1, 70, mapX, mapY);
        const t3Path = sampleCurve(t3Fn, 0, 1, 70, mapX, mapY);
        return (
          <g>
            {renderQuad1Axes({ yLabel: 'PV/μT', xLabel: 'P', x0 })}
            <line x1={x0} y1={yR} x2="328" y2={yR} className="ga-emerald-s" strokeWidth="2" strokeDasharray="5 3" />
            <path d={t1Path} fill="none" className="ga-cyan-s ga-glow" strokeWidth="2.8" strokeLinecap="round" />
            <path d={t2Path} fill="none" className="ga-indigo-s ga-glow" strokeWidth="2.6" strokeLinecap="round" />
            <path d={t3Path} fill="none" className="ga-amber-s ga-glow" strokeWidth="2.6" strokeLinecap="round" />
            <circle cx={x0} cy={yR} r="3.6" className="ga-emerald-f" />
            <text x="64" y={yR + 4} textAnchor="end" fontSize="9.8" fontWeight="700" className="ga-emerald-f">
              R
            </text>
            <text x="330" y="57" fontSize="9.4" fontWeight="700" className="ga-cyan-f">
              T<Sub>1</Sub>
            </text>
            <text x="330" y="75" fontSize="9.4" fontWeight="700" className="ga-indigo-f">
              T<Sub>2</Sub>
            </text>
            <text x="330" y="92" fontSize="9.4" fontWeight="700" className="ga-amber-f">
              T<Sub>3</Sub>
            </text>
            <text x="328" y="138" textAnchor="end" fontSize="9.2" fontWeight="700" className="ga-emerald-f">
              Ideal Gas (= R)
            </text>
            <text x="90" y="42" fontSize="9" fontWeight="600" className="ga-muted">
              T<Sub after=" > T">1</Sub><Sub after=" > T">2</Sub><Sub after=" (Converge as P → 0)">3</Sub>
            </text>
          </g>
        );
      }

      /* ==================== SHM PHASE, KINEMATICS & PENDULUM STUDIO ==================== */
      case 'shm-xva-t':
      case 'g11-shm-phase-studio': {
        const x0 = 56;
        const y0 = 120;
        const span = 270;
        const mapX = (u: number) => x0 + (u / (2 * Math.PI)) * span;
        const xCurve = sampleCurve((u) => Math.cos(u), 0, 2 * Math.PI, 90, mapX, (v) => y0 - v * 46);
        const vCurve = sampleCurve((u) => -Math.sin(u), 0, 2 * Math.PI, 90, mapX, (v) => y0 - v * 58);
        const aCurve = sampleCurve((u) => -Math.cos(u), 0, 2 * Math.PI, 90, mapX, (v) => y0 - v * 70);
        const qMarks = [
          { u: Math.PI / 2, label: 'T/4' },
          { u: Math.PI, label: 'T/2' },
          { u: (3 * Math.PI) / 2, label: '3T/4' },
          { u: 2 * Math.PI, label: 'T' },
        ];
        return (
          <g>
            {buildDottedGrid(x0, 200, x0 + span, 44, 4, 4)}
            {qMarks.map((m) => (
              <g key={m.label}>
                <line x1={mapX(m.u)} y1="44" x2={mapX(m.u)} y2="200" className="ga-guide" strokeWidth="1" strokeDasharray="3 3" />
                <text x={mapX(m.u)} y="216" textAnchor="middle" fontSize="9" fontWeight="700" className="ga-muted">
                  {m.label}
                </text>
              </g>
            ))}
            <line x1={x0} y1="202" x2={x0} y2="18" className="ga-axis" strokeWidth="1.65" markerEnd={`url(#${arrowId})`} />
            <line x1={x0 - 6} y1={y0} x2="348" y2={y0} className="ga-axis" strokeWidth="1.65" markerEnd={`url(#${arrowId})`} />
            <path d={aCurve} fill="none" className="ga-rose-s" strokeWidth="2.1" strokeDasharray="5 3" strokeLinecap="round" />
            <path d={vCurve} fill="none" className="ga-amber-s ga-glow" strokeWidth="2.5" strokeLinecap="round" />
            <path d={xCurve} fill="none" className="ga-cyan-s ga-glow" strokeWidth="2.9" strokeLinecap="round" />
            <text x={x0 - 8} y="27" textAnchor="end" fontSize="9.8" fontWeight="700" className="ga-ink">
              x, v, a
            </text>
            <text x="352" y={y0 + 4} fontSize="10.2" fontWeight="700" className="ga-ink">
              t
            </text>
            <text x={x0} y="216" textAnchor="middle" fontSize="9" fontWeight="600" className="ga-muted">
              0
            </text>
            <text x="116" y="29" fontSize="9.2" fontWeight="700" className="ga-cyan-f">
              — x (cos)
            </text>
            <text x="196" y="29" fontSize="9.2" fontWeight="700" className="ga-amber-f">
              — v (−sin)
            </text>
            <text x="278" y="29" fontSize="9.2" fontWeight="700" className="ga-rose-f">
              -- a (−cos)
            </text>
          </g>
        );
      }

      case 'shm-a-x': {
        const x0 = 190;
        const y0 = 115;
        const xMin = 82;
        const xMax = 298;
        const yTop = 46;
        const yBot = 184;
        return (
          <g>
            {buildDottedGrid(46, 198, 334, 32, 6, 4)}
            <line x1={x0} y1="208" x2={x0} y2="20" className="ga-axis" strokeWidth="1.65" markerEnd={`url(#${arrowId})`} />
            <line x1="36" y1={y0} x2="348" y2={y0} className="ga-axis" strokeWidth="1.65" markerEnd={`url(#${arrowId})`} />
            <line x1={xMin} y1={yTop} x2={xMin} y2={y0} className="ga-guide" strokeWidth="1.1" strokeDasharray="3 3" />
            <line x1={xMin} y1={yTop} x2={x0} y2={yTop} className="ga-guide" strokeWidth="1.1" strokeDasharray="3 3" />
            <line x1={xMax} y1={yBot} x2={xMax} y2={y0} className="ga-guide" strokeWidth="1.1" strokeDasharray="3 3" />
            <line x1={x0} y1={yBot} x2={xMax} y2={yBot} className="ga-guide" strokeWidth="1.1" strokeDasharray="3 3" />
            <line x1={xMin} y1={yTop} x2={xMax} y2={yBot} className="ga-cyan-s ga-glow" strokeWidth="3" strokeLinecap="round" />
            <circle cx={xMin} cy={yTop} r="4" className="ga-rose-f" />
            <circle cx={xMax} cy={yBot} r="4" className="ga-rose-f" />
            <text x={x0 - 10} y="29" textAnchor="end" fontSize="10.8" fontWeight="700" className="ga-ink">
              a
            </text>
            <text x="354" y={y0 + 4} fontSize="10.8" fontWeight="700" className="ga-ink">
              x
            </text>
            <text x={xMin} y={y0 + 16} textAnchor="middle" fontSize="9.6" fontWeight="700" className="ga-ink">
              −A
            </text>
            <text x={xMax} y={y0 - 8} textAnchor="middle" fontSize="9.6" fontWeight="700" className="ga-ink">
              +A
            </text>
            <text x={x0 + 8} y={yTop + 4} fontSize="9.4" fontWeight="700" className="ga-rose-f">
              +ω<Sup after="A">2</Sup>
            </text>
            <text x={x0 - 8} y={yBot + 4} textAnchor="end" fontSize="9.4" fontWeight="700" className="ga-rose-f">
              −ω<Sup after="A">2</Sup>
            </text>
            <text x="278" y="54" textAnchor="middle" fontSize="9.6" fontWeight="700" className="ga-cyan-f">
              Slope = −ω<Sup>2</Sup>
            </text>
          </g>
        );
      }

      case 'shm-phase-ellipse': {
        const x0 = 190;
        const y0 = 115;
        const rx = 112;
        const ry = 68;
        const ellipsePath = `${sampleParametric((t) => [x0 + rx * Math.cos(t), y0 - ry * Math.sin(t)], 0, 2 * Math.PI, 90)} Z`;
        return (
          <g>
            {buildDottedGrid(46, 198, 334, 32, 6, 4)}
            <line x1={x0} y1="208" x2={x0} y2="20" className="ga-axis" strokeWidth="1.65" markerEnd={`url(#${arrowId})`} />
            <line x1="36" y1={y0} x2="346" y2={y0} className="ga-axis" strokeWidth="1.65" markerEnd={`url(#${arrowId})`} />
            <path d={ellipsePath} fill={`url(#${gradCyanId})`} opacity="0.32" />
            <path d={ellipsePath} fill="none" className="ga-cyan-s ga-glow" strokeWidth="2.9" />
            <polygon points="212,44 221,48 212,52" className="ga-cyan-f" />
            <polygon points="168,179 159,183 168,187" className="ga-cyan-f" />
            <circle cx={x0 - rx} cy={y0} r="3.6" className="ga-amber-f" />
            <circle cx={x0 + rx} cy={y0} r="3.6" className="ga-amber-f" />
            <circle cx={x0} cy={y0 - ry} r="3.6" className="ga-emerald-f" />
            <circle cx={x0} cy={y0 + ry} r="3.6" className="ga-emerald-f" />
            <text x={x0 - 10} y="29" textAnchor="end" fontSize="10.8" fontWeight="700" className="ga-ink">
              v
            </text>
            <text x="352" y={y0 + 4} fontSize="10.8" fontWeight="700" className="ga-ink">
              x
            </text>
            <text x={x0 - rx - 6} y={y0 + 16} textAnchor="end" fontSize="9.6" fontWeight="700" className="ga-amber-f">
              −A
            </text>
            <text x={x0 + rx + 6} y={y0 + 16} textAnchor="start" fontSize="9.6" fontWeight="700" className="ga-amber-f">
              +A
            </text>
            <text x={x0 + 8} y={y0 - ry - 6} fontSize="9.4" fontWeight="700" className="ga-emerald-f">
              +ωA
            </text>
            <text x={x0 + 8} y={y0 + ry + 13} fontSize="9.4" fontWeight="700" className="ga-emerald-f">
              −ωA
            </text>
            <text x="292" y="42" textAnchor="middle" fontSize="9" fontWeight="600" className="ga-amber-f">
              Circle only if ω = 1
            </text>
          </g>
        );
      }

      case 'shm-pendulum-t2-l': {
        return (
          <g>
            {renderQuad1Axes({
              yLabel: (
                <>
                  T<Sup>2</Sup>
                </>
              ),
              xLabel: 'L',
            })}
            <polygon points="58,192 318,48 318,192" fill={`url(#${gradCyanId})`} opacity="0.45" />
            <line x1="140" y1="146.6" x2="248" y2="146.6" className="ga-guide" strokeWidth="1.15" strokeDasharray="3 3" />
            <line x1="248" y1="86.8" x2="248" y2="146.6" className="ga-guide" strokeWidth="1.15" strokeDasharray="3 3" />
            <line x1="58" y1="192" x2="318" y2="48" className="ga-cyan-s ga-glow" strokeWidth="3" strokeLinecap="round" />
            <text x="190" y="92" textAnchor="end" fontSize="9.6" fontWeight="700" className="ga-cyan-f ga-halo">
              T<Sup after=" = (4π">2</Sup><Sup after="/g)L">2</Sup>
            </text>
            <text x="256" y="122" fontSize="9.4" fontWeight="700" className="ga-indigo-f">
              Slope = 4π<Sup after="/g">2</Sup>
            </text>
          </g>
        );
      }

      /* ==================== CLASS X: OHM STUDIO ==================== */
      case 'c10-vi':
      case 'g10-ohms-studio': {
        return (
          <g>
            {renderQuad1Axes({ yLabel: 'V', xLabel: 'I' })}
            <line x1="58" y1="192" x2="188" y2="42" className="ga-indigo-s" strokeWidth="2.3" strokeDasharray="5 3" strokeLinecap="round" />
            <line x1="58" y1="192" x2="250" y2="56" className="ga-cyan-s ga-glow" strokeWidth="2.9" strokeLinecap="round" />
            <line x1="58" y1="192" x2="314" y2="112" className="ga-amber-s ga-glow" strokeWidth="2.9" strokeLinecap="round" />
            <line x1="58" y1="192" x2="332" y2="152" className="ga-emerald-s" strokeWidth="2.3" strokeDasharray="5 3" strokeLinecap="round" />
            <text x="194" y="48" fontSize="9.5" fontWeight="700" className="ga-indigo-f">
              R<Sub after=" (Series)">s</Sub>
            </text>
            <text x="256" y="61" fontSize="10" fontWeight="700" className="ga-cyan-f">
              R<Sub after=" (Larger)">1</Sub>
            </text>
            <text x="318" y="110" fontSize="10" fontWeight="700" className="ga-amber-f">
              R<Sub>2</Sub>
            </text>
            <text x="320" y="169" textAnchor="end" fontSize="9.5" fontWeight="700" className="ga-emerald-f">
              R<Sub after=" (Parallel)">p</Sub>
            </text>
          </g>
        );
      }

      case 'c10-iv': {
        return (
          <g>
            {renderQuad1Axes({ yLabel: 'I', xLabel: 'V' })}
            <line x1="58" y1="192" x2="184" y2="42" className="ga-emerald-s" strokeWidth="2.3" strokeDasharray="5 3" strokeLinecap="round" />
            <line x1="58" y1="192" x2="250" y2="58" className="ga-amber-s ga-glow" strokeWidth="2.9" strokeLinecap="round" />
            <line x1="58" y1="192" x2="314" y2="114" className="ga-cyan-s ga-glow" strokeWidth="2.9" strokeLinecap="round" />
            <line x1="58" y1="192" x2="332" y2="154" className="ga-indigo-s" strokeWidth="2.3" strokeDasharray="5 3" strokeLinecap="round" />
            <text x="190" y="48" fontSize="9.5" fontWeight="700" className="ga-emerald-f">
              R<Sub after=" (Smallest!)">p</Sub>
            </text>
            <text x="256" y="62" fontSize="10" fontWeight="700" className="ga-amber-f">
              R<Sub after=" (Smaller)">2</Sub>
            </text>
            <text x="318" y="112" fontSize="10" fontWeight="700" className="ga-cyan-f">
              R<Sub>1</Sub>
            </text>
            <text x="320" y="170" textAnchor="end" fontSize="9.5" fontWeight="700" className="ga-indigo-f">
              R<Sub after=" (Series)">s</Sub>
            </text>
          </g>
        );
      }

      case 'c10-joule': {
        const hCurve = sampleCurve((u) => u * u, 0, 1, 50, (u) => 30 + u * 130, (v) => 176 - v * 116);
        const hArea = sampleAreaPath((u) => u * u, 0, 1, 50, (u) => 30 + u * 130, (v) => 176 - v * 116, 0);
        return (
          <g>
            <rect x="12" y="16" width="172" height="198" rx="8" className="ga-card" strokeWidth="1" />
            <text x="98" y="34" textAnchor="middle" fontSize="9.8" fontWeight="700" className="ga-rose-f">
              H vs. I (Parabolic)
            </text>
            <path d={hArea} fill={`url(#${gradRoseUpId})`} opacity="0.55" />
            {renderMiniAxes(30, 176, 172, 46, 'H', 'I')}
            <path d={hCurve} fill="none" className="ga-rose-s ga-glow" strokeWidth="2.7" strokeLinecap="round" />
            <text x="98" y="200" textAnchor="middle" fontSize="9" fontWeight="600" className="ga-muted">
              H ∝ I<Sup after=" (Nonlinear)">2</Sup>
            </text>

            <rect x="196" y="16" width="172" height="198" rx="8" className="ga-card" strokeWidth="1" />
            <text x="282" y="34" textAnchor="middle" fontSize="9.8" fontWeight="700" className="ga-cyan-f">
              H vs. I<Sup after=" (Linear)">2</Sup>
            </text>
            {renderMiniAxes(
              214,
              176,
              356,
              46,
              'H',
              <>
                I<Sup>2</Sup>
              </>,
            )}
            <line x1="214" y1="176" x2="344" y2="54" className="ga-cyan-s ga-glow" strokeWidth="2.8" strokeLinecap="round" />
            <text x="282" y="200" textAnchor="middle" fontSize="9" fontWeight="600" className="ga-muted">
              Slope = Rt
            </text>
          </g>
        );
      }

      /* ==================== MIRROR / LENS HYPERBOLA ==================== */
      case 'g10-mirror-lens-uv': {
        const fPx = 44;
        const mapX = (u: number) => 58 + u * fPx;
        const mapY = (v: number) => 192 - v * fPx;
        const uvFn = (u: number) => u / (u - 1);
        const uvPath = sampleCurve(uvFn, 1.24, 6.2, 80, mapX, mapY);
        const xF = mapX(1);
        const yF = mapY(1);
        const x2F = mapX(2);
        const y2F = mapY(2);
        return (
          <g>
            {renderQuad1Axes({ yLabel: '|v|', xLabel: '|u|' })}
            <line x1={xF} y1="36" x2={xF} y2="192" className="ga-guide" strokeWidth="1.2" strokeDasharray="4 3" />
            <line x1="58" y1={yF} x2="336" y2={yF} className="ga-guide" strokeWidth="1.2" strokeDasharray="4 3" />
            <line x1="58" y1="192" x2="226" y2="24" className="ga-amber-s" strokeWidth="1.3" strokeDasharray="5 3" />
            <path d={uvPath} fill="none" className="ga-cyan-s ga-glow" strokeWidth="2.9" strokeLinecap="round" />
            <line x1={x2F} y1={y2F} x2={x2F} y2="192" className="ga-guide" strokeWidth="1" strokeDasharray="2 2" />
            <line x1="58" y1={y2F} x2={x2F} y2={y2F} className="ga-guide" strokeWidth="1" strokeDasharray="2 2" />
            <circle cx={x2F} cy={y2F} r="3.8" className="ga-rose-f" />
            <text x={xF} y="210" textAnchor="middle" fontSize="9.8" fontWeight="700" className="ga-muted">
              f
            </text>
            <text x={x2F} y="210" textAnchor="middle" fontSize="10" fontWeight="700" className="ga-rose-f">
              2f
            </text>
            <text x="49" y={yF + 4} textAnchor="end" fontSize="9.8" fontWeight="700" className="ga-muted">
              f
            </text>
            <text x="49" y={y2F + 4} textAnchor="end" fontSize="10" fontWeight="700" className="ga-rose-f">
              2f
            </text>
            <text x={x2F + 12} y={y2F - 6} fontSize="9.8" fontWeight="700" className="ga-rose-f ga-halo">
              (2f, 2f) |m|=1
            </text>
          </g>
        );
      }

      /* ==================== MAGNETIC FIELD WIRE (CLASS X) ==================== */
      case 'g10-magnetic-b-ir':
      default: {
        const bCurve = sampleCurve((r) => 1 / r, 1, 5.2, 60, (r) => 214 + ((r - 1) / 4.2) * 130, (b) => 176 - b * 116);
        const bArea = sampleAreaPath((r) => 1 / r, 1, 5.2, 60, (r) => 214 + ((r - 1) / 4.2) * 130, (b) => 176 - b * 116, 0);
        return (
          <g>
            <rect x="12" y="16" width="172" height="198" rx="8" className="ga-card" strokeWidth="1" />
            <text x="98" y="34" textAnchor="middle" fontSize="9.8" fontWeight="700" className="ga-indigo-f">
              A: B vs. I (Fixed r)
            </text>
            {renderMiniAxes(30, 176, 172, 46, 'B', 'I')}
            <line x1="30" y1="176" x2="160" y2="54" className="ga-indigo-s ga-glow" strokeWidth="2.8" strokeLinecap="round" />
            <text x="98" y="200" textAnchor="middle" fontSize="9" fontWeight="600" className="ga-muted">
              B ∝ I (Linear)
            </text>

            <rect x="196" y="16" width="172" height="198" rx="8" className="ga-card" strokeWidth="1" />
            <text x="282" y="34" textAnchor="middle" fontSize="9.8" fontWeight="700" className="ga-cyan-f">
              B: B vs. r (Fixed I)
            </text>
            <path d={bArea} fill={`url(#${gradCyanId})`} opacity="0.6" />
            {renderMiniAxes(214, 176, 356, 46, 'B', 'r')}
            <path d={bCurve} fill="none" className="ga-cyan-s ga-glow" strokeWidth="2.7" strokeLinecap="round" />
            <text x="282" y="200" textAnchor="middle" fontSize="9" fontWeight="600" className="ga-muted">
              B ∝ 1/r (Hyperbolic)
            </text>
          </g>
        );
      }
    }
  };

  return (
    <svg
      key={activeId}
      viewBox="0 0 380 230"
      className={`ga-svg ga-fade-in ${variant === 'zoom' ? 'max-h-[430px]' : ''}`}
      role="img"
      aria-label={title}
    >
      <defs>
        <marker
          id={arrowId}
          viewBox="0 0 10 10"
          refX="8"
          refY="5"
          markerWidth="5.5"
          markerHeight="5.5"
          orient="auto-start-reverse"
        >
          <path d="M 1 2 L 9 5 L 1 8 z" className="ga-axis-f" />
        </marker>
        <linearGradient id={gradCyanId} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopOpacity="0.22" className="ga-grad-cyan" />
          <stop offset="100%" stopOpacity="0.01" className="ga-grad-cyan" />
        </linearGradient>
        <linearGradient id={gradIndigoId} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopOpacity="0.2" className="ga-grad-indigo" />
          <stop offset="100%" stopOpacity="0.01" className="ga-grad-indigo" />
        </linearGradient>
        <linearGradient id={gradAmberId} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopOpacity="0.2" className="ga-grad-amber" />
          <stop offset="100%" stopOpacity="0.01" className="ga-grad-amber" />
        </linearGradient>
        <linearGradient id={gradEmeraldId} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopOpacity="0.16" className="ga-grad-emerald" />
          <stop offset="100%" stopOpacity="0.01" className="ga-grad-emerald" />
        </linearGradient>
        <linearGradient id={gradRoseUpId} x1="0" y1="1" x2="0" y2="0">
          <stop offset="0%" stopOpacity="0.2" className="ga-grad-rose" />
          <stop offset="100%" stopOpacity="0.01" className="ga-grad-rose" />
        </linearGradient>
      </defs>
      {renderGraphBody()}
    </svg>
  );
};
