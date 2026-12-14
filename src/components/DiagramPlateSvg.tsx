import React, { useId } from 'react';

interface DiagramPlateSvgProps {
  variantId: string;
  currentStep: 1 | 2 | 3 | 4;
  hideLabels: boolean;
  title: string;
}

const Sub: React.FC<{ children: React.ReactNode; after?: string }> = ({ children, after }) => (
  <>
    <tspan dy="3.2" fontSize="7.6">
      {children}
    </tspan>
    {after ? <tspan dy="-3.2">{after}</tspan> : null}
  </>
);

const Sup: React.FC<{ children: React.ReactNode; after?: string }> = ({ children, after }) => (
  <>
    <tspan dy="-3.4" fontSize="7.6">
      {children}
    </tspan>
    {after ? <tspan dy="3.4">{after}</tspan> : null}
  </>
);

function layerCls(visible: boolean): string {
  return visible ? 'diag-layer' : 'diag-layer diag-layer-hidden';
}

const RayArrow: React.FC<{
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  t?: number;
  cls?: string;
  size?: number;
}> = ({ x1, y1, x2, y2, t = 0.52, cls = 'diag-cyan-f', size = 5.4 }) => {
  const cx = x1 + (x2 - x1) * t;
  const cy = y1 + (y2 - y1) * t;
  const angle = (Math.atan2(y2 - y1, x2 - x1) * 180) / Math.PI;
  const h = size * 0.62;
  return (
    <polygon
      points={`${size},0 ${-size * 0.72},${-h} ${-size * 0.72},${h}`}
      transform={`translate(${cx.toFixed(1)}, ${cy.toFixed(1)}) rotate(${angle.toFixed(1)})`}
      className={cls}
    />
  );
};

const biconvexPath = (cx: number, cy: number, halfW: number, halfH: number) =>
  `M ${cx} ${cy - halfH} Q ${cx + halfW} ${cy} ${cx} ${cy + halfH} Q ${cx - halfW} ${cy} ${cx} ${cy - halfH} Z`;

const biconcavePath = (cx: number, cy: number, halfW: number, halfH: number) =>
  `M ${cx - halfW} ${cy - halfH} L ${cx + halfW} ${cy - halfH} Q ${cx + 3} ${cy} ${cx + halfW} ${cy + halfH} L ${cx - halfW} ${cy + halfH} Q ${cx - 3} ${cy} ${cx - halfW} ${cy - halfH} Z`;

const MirrorWithHatch: React.FC<{
  poleX: number;
  cy?: number;
  halfH?: number;
  type: 'concave' | 'convex';
}> = ({ poleX, cy = 142, halfH = 68, type }) => {
  const bend = type === 'concave' ? -7 : 7;
  const xEdge = poleX + bend;
  const xCtrl = poleX - bend;
  const tickDir = 1; // hatching always on RIGHT (non-reflecting back face)
  const ys = Array.from({ length: 11 }, (_, i) => cy - halfH + 8 + ((halfH * 2 - 16) * i) / 10);
  return (
    <g>
      <path
        d={`M ${xEdge} ${cy - halfH} Q ${xCtrl} ${cy} ${xEdge} ${cy + halfH}`}
        fill="none"
        className="diag-cyan-s diag-glow"
        strokeWidth="3"
        strokeLinecap="round"
      />
      {ys.map((yy, idx) => {
        const u = (yy - cy) / halfH;
        const xx = poleX + bend * u * u;
        return (
          <line
            key={idx}
            x1={(xx + 1.5 * tickDir).toFixed(1)}
            y1={yy.toFixed(1)}
            x2={(xx + 7.5 * tickDir).toFixed(1)}
            y2={(yy - 5).toFixed(1)}
            className="diag-guide"
            strokeWidth="1.2"
          />
        );
      })}
    </g>
  );
};

function sampleSine(
  xStart: number,
  xEnd: number,
  yMid: number,
  amp: number,
  cycles: number,
  steps = 72,
): string {
  const cmds: string[] = [];
  for (let i = 0; i <= steps; i++) {
    const t = i / steps;
    const x = xStart + (xEnd - xStart) * t;
    const y = yMid - amp * Math.sin(t * cycles * 2 * Math.PI);
    cmds.push(`${i === 0 ? 'M' : 'L'} ${x.toFixed(2)} ${y.toFixed(2)}`);
  }
  return cmds.join(' ');
}

function sampleRectifier(
  xStart: number,
  xEnd: number,
  yBase: number,
  amp: number,
  halfCycles: number,
  fullWave: boolean,
  steps = 90,
): string {
  const cmds: string[] = [];
  for (let i = 0; i <= steps; i++) {
    const t = i / steps;
    const x = xStart + (xEnd - xStart) * t;
    const s = Math.sin(t * halfCycles * Math.PI);
    const val = fullWave ? Math.abs(s) : Math.max(0, s);
    const y = yBase - amp * val;
    cmds.push(`${i === 0 ? 'M' : 'L'} ${x.toFixed(2)} ${y.toFixed(2)}`);
  }
  return cmds.join(' ');
}

function coilTurnsPath(
  cx: number,
  yTop: number,
  yBot: number,
  turns: number,
  halfW: number,
): string {
  const step = (yBot - yTop) / turns;
  const parts: string[] = [`M ${(cx - halfW).toFixed(1)} ${yTop.toFixed(1)}`];
  for (let i = 0; i < turns; i++) {
    const y1 = yTop + i * step;
    const ym = y1 + step * 0.5;
    const y2 = y1 + step;
    parts.push(
      `Q ${(cx + halfW).toFixed(1)} ${ym.toFixed(1)} ${(cx - halfW).toFixed(1)} ${y2.toFixed(1)}`,
    );
  }
  return parts.join(' ');
}

const EyeIcon: React.FC<{ x: number; y: number }> = ({ x, y }) => (
  <g transform={`translate(${x}, ${y})`}>
    <path
      d="M -11 -7 Q 0 0 -11 7"
      fill="none"
      className="diag-ink-s"
      strokeWidth="1.6"
      strokeLinecap="round"
    />
    <path
      d="M -8 -5 C -3 -3, -3 3, -8 5"
      fill="none"
      className="diag-cyan-s"
      strokeWidth="1.8"
    />
    <circle cx="-5.5" cy="0" r="2.1" className="diag-ink" />
  </g>
);

export const DiagramPlateSvg: React.FC<DiagramPlateSvgProps> = ({
  variantId,
  currentStep,
  hideLabels,
  title,
}) => {
  const uid = useId().replace(/:/g, '');
  const arrowCyan = `dg-ac-${variantId}-${uid}`;
  const arrowRose = `dg-ar-${variantId}-${uid}`;
  const arrowAmber = `dg-aa-${variantId}-${uid}`;
  const arrowEmerald = `dg-ae-${variantId}-${uid}`;
  const arrowIndigo = `dg-ai-${variantId}-${uid}`;
  const arrowInk = `dg-ak-${variantId}-${uid}`;

  const s1 = layerCls(currentStep >= 1);
  const s2 = layerCls(currentStep >= 2);
  const s3 = layerCls(currentStep >= 3);
  const s4 = layerCls(currentStep >= 4);

  const renderRectifierScene = (mode: 'full-pos' | 'full-neg' | 'half') => {
    const isFull = mode !== 'half';
    const d1On = mode === 'full-pos' || mode === 'half';
    const d2On = mode === 'full-neg';

    const waveX0 = 330;
    const waveX1 = 434;

    return (
      <g>
        {/* STEP 1: Transformer Core & Windings Frame */}
        <g className={s1}>
          {/* AC Input Source Symbol */}
          <circle cx="38" cy="126" r="14" className="diag-panel" strokeWidth="1.6" />
          <path
            d="M 31 126 Q 34.5 119 38 126 T 45 126"
            fill="none"
            className="diag-ink-s"
            strokeWidth="1.6"
          />
          <polyline points="38,112 38,68 62,68" fill="none" className="diag-ink-s" strokeWidth="1.6" />
          <polyline points="38,140 38,184 62,184" fill="none" className="diag-ink-s" strokeWidth="1.6" />
          {/* Primary winding */}
          <path
            d={coilTurnsPath(62, 68, 184, 6, 9)}
            fill="none"
            className="diag-indigo-s"
            strokeWidth="2.1"
          />
          {/* Double laminated iron core */}
          <line x1="80" y1="54" x2="80" y2="198" className="diag-ink-s" strokeWidth="2.4" />
          <line x1="87" y1="54" x2="87" y2="198" className="diag-ink-s" strokeWidth="2.4" />
          {/* Secondary winding */}
          <path
            d={coilTurnsPath(106, 58, 194, 7, 9)}
            fill="none"
            className="diag-ink-s"
            strokeWidth="2.1"
          />
          {/* Secondary leads */}
          <line x1="106" y1="58" x2="144" y2="58" className="diag-ink-s" strokeWidth="1.8" />
          <line x1="106" y1="194" x2="144" y2="194" className="diag-ink-s" strokeWidth="1.8" />
          {isFull ? (
            <>
              <line x1="106" y1="126" x2="162" y2="126" className="diag-ink-s" strokeWidth="1.8" />
              <circle cx="114" cy="126" r="3.2" className="diag-indigo-f" />
              <text x="126" y="117" fontSize="9.2" fontWeight="700" className="diag-indigo-f">
                T
              </text>
            </>
          ) : null}
          <text x="116" y="47" fontSize="9.4" fontWeight="700" className="diag-ink">
            A
          </text>
          <text x="116" y="212" fontSize="9.4" fontWeight="700" className="diag-ink">
            B
          </text>
        </g>

        {/* STEP 2: Diodes & Load Resistor RL */}
        <g className={s2}>
          {isFull ? (
            <>
              {/* Diode D1 on top rail */}
              <g className={d1On ? '' : 'diag-dim'}>
                <polygon
                  points="156,48 156,68 176,58"
                  className={d1On ? 'diag-fill-cyan diag-cyan-s' : 'diag-surface'}
                  strokeWidth="1.8"
                />
                <line
                  x1="176"
                  y1="47"
                  x2="176"
                  y2="69"
                  className={d1On ? 'diag-cyan-s' : 'diag-ink-s'}
                  strokeWidth="2.4"
                />
              </g>
              {/* Diode D2 on bottom rail */}
              <g className={d2On ? '' : 'diag-dim'}>
                <polygon
                  points="156,184 156,204 176,194"
                  className={d2On ? 'diag-fill-cyan diag-cyan-s' : 'diag-surface'}
                  strokeWidth="1.8"
                />
                <line
                  x1="176"
                  y1="183"
                  x2="176"
                  y2="205"
                  className={d2On ? 'diag-cyan-s' : 'diag-ink-s'}
                  strokeWidth="2.4"
                />
              </g>
              {/* Zero-crossing rail wires into common cathode X=(282,126) & through RL across (162..262,126) */}
              <polyline points="176,58 282,58 282,126" fill="none" className="diag-ink-s" strokeWidth="1.7" />
              <polyline points="176,194 282,194 282,126" fill="none" className="diag-ink-s" strokeWidth="1.7" />
              <line x1="258" y1="126" x2="282" y2="126" className="diag-ink-s" strokeWidth="1.7" />
              {/* Load Resistor RL along horizontal middle return (186..250, y=126) */}
              <rect
                x="184"
                y="115"
                width="68"
                height="22"
                rx="4"
                className="diag-fill-emerald diag-emerald-s"
                strokeWidth="1.8"
              />
              <line x1="162" y1="126" x2="184" y2="126" className="diag-ink-s" strokeWidth="1.7" />
              <line x1="252" y1="126" x2="258" y2="126" className="diag-ink-s" strokeWidth="1.7" />
              <circle cx="282" cy="126" r="3.4" className="diag-cyan-f" />
              <text x="166" y="42" textAnchor="middle" fontSize="9.2" fontWeight="700" className="diag-ink">
                D<Sub after={d1On ? ' (ON)' : ' (OFF)'}>1</Sub>
              </text>
              <text x="166" y="220" textAnchor="middle" fontSize="9.2" fontWeight="700" className="diag-ink">
                D<Sub after={d2On ? ' (ON)' : ' (OFF)'}>2</Sub>
              </text>
              <text x="218" y="129.5" textAnchor="middle" fontSize="9.6" fontWeight="700" className="diag-emerald-f">
                Load R<Sub>L</Sub>
              </text>
              <text x="292" y="130" fontSize="9.4" fontWeight="700" className="diag-ink">
                X
              </text>
              <text x="163" y="114" textAnchor="middle" fontSize="9.2" fontWeight="700" className="diag-ink">
                Y
              </text>
            </>
          ) : (
            <>
              {/* Single Diode D on upper rail */}
              <polygon
                points="158,48 158,68 178,58"
                className="diag-fill-cyan diag-cyan-s"
                strokeWidth="1.8"
              />
              <line x1="178" y1="47" x2="178" y2="69" className="diag-cyan-s" strokeWidth="2.4" />
              <polyline points="178,58 266,58 266,96" fill="none" className="diag-ink-s" strokeWidth="1.8" />
              <polyline points="266,158 266,194 144,194" fill="none" className="diag-ink-s" strokeWidth="1.8" />
              <rect
                x="252"
                y="96"
                width="28"
                height="62"
                rx="4"
                className="diag-fill-emerald diag-emerald-s"
                strokeWidth="1.8"
              />
              <text x="168" y="42" textAnchor="middle" fontSize="9.4" fontWeight="700" className="diag-ink">
                D (ON in +ve)
              </text>
              <text x="290" y="130" fontSize="9.4" fontWeight="700" className="diag-emerald-f">
                R<Sub>L</Sub>
              </text>
              <text x="275" y="92" fontSize="9.2" fontWeight="700" className="diag-ink">
                X
              </text>
              <text x="275" y="168" fontSize="9.2" fontWeight="700" className="diag-ink">
                Y
              </text>
            </>
          )}
        </g>

        {/* STEP 3: Glowing Conducting Path & Current Arrows */}
        <g className={s3}>
          {mode === 'full-pos' && (
            <>
              <polyline
                points="114,58 282,58 282,126 252,126"
                fill="none"
                className="diag-cyan-s diag-glow"
                strokeWidth="2.8"
                strokeLinecap="round"
              />
              <line
                x1="184"
                y1="126"
                x2="114"
                y2="126"
                className="diag-cyan-s diag-glow"
                strokeWidth="2.8"
                strokeLinecap="round"
              />
              <RayArrow x1={114} y1={58} x2={156} y2={58} t={0.55} cls="diag-cyan-f" />
              <RayArrow x1={182} y1={58} x2={278} y2={58} t={0.52} cls="diag-cyan-f" />
              <RayArrow x1={282} y1={58} x2={282} y2={126} t={0.52} cls="diag-cyan-f" />
              <RayArrow x1={276} y1={126} x2={252} y2={126} t={0.5} cls="diag-cyan-f" />
              <RayArrow x1={184} y1={126} x2={132} y2={126} t={0.52} cls="diag-cyan-f" />
              <circle cx="114" cy="58" r="10" className="diag-fill-rose diag-rose-s" strokeWidth="1.2" />
              <text x="114" y="61.5" textAnchor="middle" fontSize="10" fontWeight="800" className="diag-rose-f">
                +
              </text>
              <circle cx="114" cy="194" r="10" className="diag-panel" strokeWidth="1.2" />
              <text x="114" y="197.5" textAnchor="middle" fontSize="10" fontWeight="800" className="diag-muted">
                −
              </text>
              <text x="218" y="152" textAnchor="middle" fontSize="9.2" fontWeight="700" className="diag-cyan-f">
                I flows X → Y through R<Sub>L</Sub>
              </text>
            </>
          )}

          {mode === 'full-neg' && (
            <>
              <polyline
                points="114,194 282,194 282,126 252,126"
                fill="none"
                className="diag-cyan-s diag-glow"
                strokeWidth="2.8"
                strokeLinecap="round"
              />
              <line
                x1="184"
                y1="126"
                x2="114"
                y2="126"
                className="diag-cyan-s diag-glow"
                strokeWidth="2.8"
                strokeLinecap="round"
              />
              <RayArrow x1={114} y1={194} x2={156} y2={194} t={0.55} cls="diag-cyan-f" />
              <RayArrow x1={182} y1={194} x2={278} y2={194} t={0.52} cls="diag-cyan-f" />
              <RayArrow x1={282} y1={194} x2={282} y2={126} t={0.52} cls="diag-cyan-f" />
              <RayArrow x1={276} y1={126} x2={252} y2={126} t={0.5} cls="diag-cyan-f" />
              <RayArrow x1={184} y1={126} x2={132} y2={126} t={0.52} cls="diag-cyan-f" />
              <circle cx="114" cy="58" r="10" className="diag-panel" strokeWidth="1.2" />
              <text x="114" y="61.5" textAnchor="middle" fontSize="10" fontWeight="800" className="diag-muted">
                −
              </text>
              <circle cx="114" cy="194" r="10" className="diag-fill-rose diag-rose-s" strokeWidth="1.2" />
              <text x="114" y="197.5" textAnchor="middle" fontSize="10" fontWeight="800" className="diag-rose-f">
                +
              </text>
              <text x="218" y="152" textAnchor="middle" fontSize="9.2" fontWeight="700" className="diag-cyan-f">
                STILL X → Y through R<Sub>L</Sub>!
              </text>
            </>
          )}

          {mode === 'half' && (
            <>
              <polyline
                points="114,58 266,58 266,194 114,194"
                fill="none"
                className="diag-cyan-s diag-glow"
                strokeWidth="2.8"
                strokeLinecap="round"
              />
              <RayArrow x1={114} y1={58} x2={156} y2={58} t={0.55} cls="diag-cyan-f" />
              <RayArrow x1={182} y1={58} x2={266} y2={58} t={0.5} cls="diag-cyan-f" />
              <RayArrow x1={266} y1={58} x2={266} y2={96} t={0.55} cls="diag-cyan-f" />
              <RayArrow x1={266} y1={194} x2={126} y2={194} t={0.5} cls="diag-cyan-f" />
              <circle cx="114" cy="58" r="10" className="diag-fill-rose diag-rose-s" strokeWidth="1.2" />
              <text x="114" y="61.5" textAnchor="middle" fontSize="10" fontWeight="800" className="diag-rose-f">
                +
              </text>
              <circle cx="114" cy="194" r="10" className="diag-panel" strokeWidth="1.2" />
              <text x="114" y="197.5" textAnchor="middle" fontSize="10" fontWeight="800" className="diag-muted">
                −
              </text>
              <text x="190" y="178" textAnchor="middle" fontSize="9" fontWeight="700" className="diag-amber-f">
                Blocks −ve half completely
              </text>
            </>
          )}
        </g>

        {/* STEP 4: Synchronized AC Input & Pulsating DC Waveforms */}
        <g className={s4}>
          {/* Top Input AC Frame */}
          <rect x="316" y="34" width="128" height="84" rx="8" className="diag-panel" strokeWidth="1.2" />
          <text x="380" y="48" textAnchor="middle" fontSize="8.8" fontWeight="700" className="diag-indigo-f">
            Input AC Signal
          </text>
          <line x1={waveX0} y1="84" x2={waveX1} y2="84" className="diag-guide" strokeWidth="1" />
          <path
            d={sampleSine(waveX0, waveX1, 84, 21, 1.5)}
            fill="none"
            className="diag-indigo-s"
            strokeWidth="2.1"
            strokeLinecap="round"
          />
          <text x={waveX0 + 17} y="75" textAnchor="middle" fontSize="8" fontWeight="700" className="diag-muted">
            +
          </text>
          <text x={waveX0 + 52} y="98" textAnchor="middle" fontSize="8" fontWeight="700" className="diag-muted">
            −
          </text>
          <text x={waveX0 + 86} y="75" textAnchor="middle" fontSize="8" fontWeight="700" className="diag-muted">
            +
          </text>

          {/* Bottom Output DC Frame */}
          <rect x="316" y="132" width="128" height="94" rx="8" className="diag-panel" strokeWidth="1.2" />
          <text x="380" y="147" textAnchor="middle" fontSize="8.8" fontWeight="700" className="diag-emerald-f">
            {isFull ? 'Full-Wave DC Out' : 'Half-Wave DC Out'}
          </text>
          <line x1={waveX0} y1="202" x2={waveX1} y2="202" className="diag-guide" strokeWidth="1.2" />
          {/* Vertical sync alignment guides */}
          <line x1={waveX0 + 34.6} y1="60" x2={waveX0 + 34.6} y2="208" className="diag-guide" strokeWidth="0.9" strokeDasharray="3 3" />
          <line x1={waveX0 + 69.3} y1="60" x2={waveX0 + 69.3} y2="208" className="diag-guide" strokeWidth="0.9" strokeDasharray="3 3" />

          <path
            d={sampleRectifier(waveX0, waveX1, 202, 34, 3, isFull)}
            fill="none"
            className="diag-emerald-s diag-glow"
            strokeWidth="2.4"
            strokeLinecap="round"
          />

          {/* Highlight active pulse */}
          {mode === 'full-pos' && (
            <circle cx={waveX0 + 17.3} cy="168" r="4" className="diag-rose-f" />
          )}
          {mode === 'full-neg' && (
            <circle cx={waveX0 + 52} cy="168" r="4" className="diag-cyan-f" />
          )}
          {mode === 'half' && (
            <text x={waveX0 + 52} y="194" textAnchor="middle" fontSize="8" fontWeight="700" className="diag-amber-f">
              Zero Gap
            </text>
          )}
          <text x="380" y="218" textAnchor="middle" fontSize="8.2" fontWeight="700" className="diag-muted">
            {isFull ? 'fₒ = 2fᵢ (Zero ripples lost)' : 'fₒ = fᵢ (50% duty)'}
          </text>
        </g>
      </g>
    );
  };

  const renderConcaveMirrorCase = (mode: string) => {
    const isPF = mode === 'diag-x-cm-pf';
    const P = isPF ? 284 : 356;
    const F = isPF ? 212 : 288;
    const C = isPF ? 140 : 220;
    const cy = 142;

    return (
      <g>
        {/* STEP 1: Principal Axis, Hatched Concave Mirror & Equally Spaced P, F, C */}
        <g className={s1}>
          <line x1="20" y1={cy} x2={isPF ? 440 : 396} y2={cy} className="diag-guide" strokeWidth="1.2" strokeDasharray="5 3" />
          <MirrorWithHatch poleX={P} cy={cy} halfH={68} type="concave" />
          <circle cx={P} cy={cy} r="2.8" className="diag-ink" />
          <circle cx={F} cy={cy} r="3" className="diag-indigo-f" />
          <circle cx={C} cy={cy} r="3" className="diag-rose-f" />
          <text x={P + 8} y={cy + 13} fontSize="9" fontWeight="700" className="diag-ink">
            P
          </text>
          <text x={F} y={cy + 14} textAnchor="middle" fontSize="9" fontWeight="700" className="diag-indigo-f diag-halo">
            F
          </text>
          <text x={C} y={cy + 14} textAnchor="middle" fontSize="9" fontWeight="700" className="diag-rose-f diag-halo">
            C
          </text>
        </g>

        {/* Cases 1-6: Step 2 (Object & Incident Rays) + Step 3 (Reflected Rays & Dashed Virtuals) + Step 4 (Image & Nature) */}
        {mode === 'diag-x-cm-inf' && (
          <>
            <g className={s2}>
              <line x1="48" y1="98" x2="352" y2="98" className="diag-amber-s" strokeWidth="1.9" />
              <line x1="48" y1="186" x2="352" y2="186" className="diag-amber-s" strokeWidth="1.9" />
              <RayArrow x1={48} y1={98} x2={352} y2={98} t={0.48} cls="diag-amber-f" />
              <RayArrow x1={48} y1={186} x2={352} y2={186} t={0.48} cls="diag-amber-f" />
              <text x="86" y="88" fontSize="8.8" fontWeight="700" className="diag-amber-f">
                Rays from ∞
              </text>
            </g>
            <g className={s3}>
              <line x1="352" y1="98" x2="218" y2="190" className="diag-cyan-s diag-glow" strokeWidth="1.9" />
              <line x1="352" y1="186" x2="218" y2="94" className="diag-cyan-s diag-glow" strokeWidth="1.9" />
              <RayArrow x1={352} y1={98} x2={288} y2={142} t={0.52} cls="diag-cyan-f" />
              <RayArrow x1={352} y1={186} x2={288} y2={142} t={0.52} cls="diag-cyan-f" />
            </g>
            <g className={s4}>
              <circle cx={F} cy={cy} r="4.6" className="diag-emerald-f" />
              <text x="200" y="34" textAnchor="middle" fontSize="9.4" fontWeight="700" className="diag-emerald-f">
                Image at F: Real, Inverted, Point-Sized
              </text>
            </g>
          </>
        )}

        {mode === 'diag-x-cm-beyond-c' && (
          <>
            <g className={s2}>
              <line x1="152" y1={cy} x2="152" y2="94" className="diag-amber-s" strokeWidth="2.4" markerEnd={`url(#${arrowAmber})`} />
              <line x1="152" y1="94" x2="352" y2="94" className="diag-amber-s" strokeWidth="1.7" />
              <line x1="152" y1="94" x2="355" y2="166" className="diag-amber-s" strokeWidth="1.7" />
              <RayArrow x1={152} y1={94} x2={352} y2={94} t={0.5} cls="diag-amber-f" size={4.5} />
              <RayArrow x1={152} y1={94} x2={288} y2={142} t={0.5} cls="diag-amber-f" size={4.5} />
              <text x="144" y="156" textAnchor="end" fontSize="8.8" fontWeight="700" className="diag-amber-f">
                A
              </text>
              <text x="144" y="96" textAnchor="end" fontSize="8.8" fontWeight="700" className="diag-amber-f">
                B
              </text>
            </g>
            <g className={s3}>
              <line x1="352" y1="94" x2="220" y2="190" className="diag-cyan-s" strokeWidth="1.8" />
              <line x1="355" y1="166" x2="194" y2="166" className="diag-cyan-s" strokeWidth="1.8" />
              <RayArrow x1={352} y1={94} x2={254} y2={166} t={0.44} cls="diag-cyan-f" size={4.6} />
              <RayArrow x1={355} y1={166} x2={254} y2={166} t={0.5} cls="diag-cyan-f" size={4.6} />
            </g>
            <g className={s4}>
              <line x1="254" y1={cy} x2="254" y2="166" className="diag-emerald-s diag-glow" strokeWidth="2.4" markerEnd={`url(#${arrowEmerald})`} />
              <text x="254" y="134" textAnchor="middle" fontSize="8.6" fontWeight="700" className="diag-emerald-f">
                A′
              </text>
              <text x="254" y="180" textAnchor="middle" fontSize="8.6" fontWeight="700" className="diag-emerald-f">
                B′
              </text>
              <text x="200" y="34" textAnchor="middle" fontSize="9.4" fontWeight="700" className="diag-emerald-f">
                Between C &amp; F: Real, Inverted, Diminished
              </text>
            </g>
          </>
        )}

        {mode === 'diag-x-cm-at-c' && (
          <>
            <g className={s2}>
              <line x1="220" y1={cy} x2="220" y2="96" className="diag-amber-s" strokeWidth="2.4" markerEnd={`url(#${arrowAmber})`} />
              <line x1="220" y1="96" x2="352" y2="96" className="diag-amber-s" strokeWidth="1.7" />
              <line x1="220" y1="96" x2="352" y2="188" className="diag-amber-s" strokeWidth="1.7" />
              <RayArrow x1={220} y1={96} x2={352} y2={96} t={0.5} cls="diag-amber-f" size={4.5} />
              <RayArrow x1={220} y1={96} x2={288} y2={142} t={0.52} cls="diag-amber-f" size={4.5} />
              <text x="210" y="152" textAnchor="end" fontSize="8.8" fontWeight="700" className="diag-amber-f">
                A
              </text>
              <text x="212" y="96" textAnchor="end" fontSize="8.8" fontWeight="700" className="diag-amber-f">
                B
              </text>
            </g>
            <g className={s3}>
              <line x1="352" y1="96" x2="186" y2="212" className="diag-cyan-s" strokeWidth="1.8" />
              <line x1="352" y1="188" x2="178" y2="188" className="diag-cyan-s" strokeWidth="1.8" />
              <RayArrow x1={352} y1={96} x2={220} y2={188} t={0.4} cls="diag-cyan-f" size={4.6} />
              <RayArrow x1={352} y1={188} x2={220} y2={188} t={0.5} cls="diag-cyan-f" size={4.6} />
            </g>
            <g className={s4}>
              <line x1="220" y1={cy} x2="220" y2="188" className="diag-emerald-s diag-glow" strokeWidth="2.4" markerEnd={`url(#${arrowEmerald})`} />
              <text x="210" y="192" textAnchor="end" fontSize="8.6" fontWeight="700" className="diag-emerald-f">
                B′
              </text>
              <text x="200" y="34" textAnchor="middle" fontSize="9.4" fontWeight="700" className="diag-emerald-f">
                At C: Real, Inverted, Same Size (m = −1)
              </text>
            </g>
          </>
        )}

        {mode === 'diag-x-cm-cf' && (
          <>
            <g className={s2}>
              <line x1="254" y1={cy} x2="254" y2="116" className="diag-amber-s" strokeWidth="2.4" markerEnd={`url(#${arrowAmber})`} />
              <line x1="254" y1="116" x2="354" y2="116" className="diag-amber-s" strokeWidth="1.7" />
              <line x1="254" y1="116" x2="352" y2="194" className="diag-amber-s" strokeWidth="1.7" />
              <RayArrow x1={254} y1={116} x2={354} y2={116} t={0.5} cls="diag-amber-f" size={4.4} />
              <RayArrow x1={254} y1={116} x2={288} y2={142} t={0.52} cls="diag-amber-f" size={4.4} />
              <text x="254" y="154" textAnchor="middle" fontSize="8.6" fontWeight="700" className="diag-amber-f">
                A
              </text>
              <text x="254" y="108" textAnchor="middle" fontSize="8.6" fontWeight="700" className="diag-amber-f">
                B
              </text>
            </g>
            <g className={s3}>
              <line x1="354" y1="116" x2="122" y2="206" className="diag-cyan-s" strokeWidth="1.8" />
              <line x1="352" y1="194" x2="122" y2="194" className="diag-cyan-s" strokeWidth="1.8" />
              <RayArrow x1={354} y1={116} x2={152} y2={194} t={0.44} cls="diag-cyan-f" size={4.6} />
              <RayArrow x1={352} y1={194} x2={152} y2={194} t={0.54} cls="diag-cyan-f" size={4.6} />
            </g>
            <g className={s4}>
              <line x1="152" y1={cy} x2="152" y2="194" className="diag-emerald-s diag-glow" strokeWidth="2.5" markerEnd={`url(#${arrowEmerald})`} />
              <text x="152" y="133" textAnchor="middle" fontSize="8.6" fontWeight="700" className="diag-emerald-f">
                A′
              </text>
              <text x="152" y="210" textAnchor="middle" fontSize="8.6" fontWeight="700" className="diag-emerald-f">
                B′
              </text>
              <text x="200" y="34" textAnchor="middle" fontSize="9.4" fontWeight="700" className="diag-emerald-f">
                Beyond C: Real, Inverted, Enlarged (|m| &gt; 1)
              </text>
            </g>
          </>
        )}

        {mode === 'diag-x-cm-at-f' && (
          <>
            <g className={s2}>
              <line x1={F} y1={cy} x2={F} y2="106" className="diag-amber-s" strokeWidth="2.4" markerEnd={`url(#${arrowAmber})`} />
              <line x1={F} y1="106" x2="354" y2="106" className="diag-amber-s" strokeWidth="1.7" />
              <line x1={F} y1="106" x2="350" y2="73" className="diag-amber-s" strokeWidth="1.7" />
              <RayArrow x1={F} y1={106} x2={354} y2={106} t={0.5} cls="diag-amber-f" size={4.4} />
              <RayArrow x1={F} y1={106} x2={350} y2={73} t={0.5} cls="diag-amber-f" size={4.4} />
              <text x={F - 6} y="106" textAnchor="end" fontSize="8.6" fontWeight="700" className="diag-amber-f">
                B
              </text>
              <text x={F - 6} y="154" textAnchor="end" fontSize="8.6" fontWeight="700" className="diag-amber-f">
                A
              </text>
            </g>
            <g className={s3}>
              <line x1="354" y1="106" x2="178" y2="202" className="diag-cyan-s diag-glow" strokeWidth="1.8" />
              <line x1="350" y1="73" x2="152" y2="178" className="diag-cyan-s diag-glow" strokeWidth="1.8" />
              <RayArrow x1={354} y1={106} x2={178} y2={202} t={0.62} cls="diag-cyan-f" size={4.6} />
              <RayArrow x1={220} y1={142} x2={152} y2={178} t={0.55} cls="diag-cyan-f" size={4.6} />
            </g>
            <g className={s4}>
              <text x="128" y="206" textAnchor="end" fontSize="8.8" fontWeight="700" className="diag-cyan-f">
                Parallel Rays → ∞
              </text>
              <text x="200" y="34" textAnchor="middle" fontSize="9.4" fontWeight="700" className="diag-emerald-f">
                At F: Real, Inverted, Infinitely Enlarged (To ∞)
              </text>
            </g>
          </>
        )}

        {mode === 'diag-x-cm-pf' && (
          <>
            <g className={s2}>
              <line x1="248" y1={cy} x2="248" y2="116" className="diag-amber-s" strokeWidth="2.4" markerEnd={`url(#${arrowAmber})`} />
              {/* Ray 1 to Pole P(284, 142) */}
              <line x1="248" y1="116" x2={P} y2={cy} className="diag-amber-s" strokeWidth="1.7" />
              {/* Ray 2 normal from C via B(248, 116) to mirror (282, 108) */}
              <line x1="248" y1="116" x2="282" y2="108" className="diag-amber-s" strokeWidth="1.7" />
              <RayArrow x1={248} y1={116} x2={P} y2={cy} t={0.48} cls="diag-amber-f" size={4.3} />
              <RayArrow x1={248} y1={116} x2={282} y2={108} t={0.52} cls="diag-amber-f" size={4.3} />
              <text x="242" y="153" textAnchor="end" fontSize="8.6" fontWeight="700" className="diag-amber-f">
                A
              </text>
              <text x="243" y="114" textAnchor="end" fontSize="8.6" fontWeight="700" className="diag-amber-f">
                B
              </text>
            </g>
            <g className={s3}>
              {/* Solid Reflected Diverging Rays in Front (Left) */}
              <line x1={P} y1={cy} x2="186" y2="213" className="diag-cyan-s" strokeWidth="1.8" />
              <line x1="282" y1="108" x2="94" y2="153" className="diag-cyan-s" strokeWidth="1.8" />
              <RayArrow x1={P} y1={cy} x2={186} y2={213} t={0.56} cls="diag-cyan-f" size={4.6} />
              <RayArrow x1={180} y1={132.4} x2={94} y2={153} t={0.56} cls="diag-cyan-f" size={4.6} />
              {/* STRICTLY DASHED Backward Virtual Extensions Behind Mirror */}
              <line x1={P} y1={cy} x2="356" y2="90" className="diag-indigo-s" strokeWidth="1.5" strokeDasharray="5 4" />
              <line x1="282" y1="108" x2="356" y2="90" className="diag-indigo-s" strokeWidth="1.5" strokeDasharray="5 4" />
            </g>
            <g className={s4}>
              {/* Erect Virtual Magnified Image Behind Mirror */}
              <line x1="356" y1={cy} x2="356" y2="90" className="diag-indigo-s diag-glow" strokeWidth="2.5" strokeDasharray="4 2" markerEnd={`url(#${arrowIndigo})`} />
              <text x="364" y="154" fontSize="8.8" fontWeight="700" className="diag-indigo-f">
                A′
              </text>
              <text x="364" y="92" fontSize="8.8" fontWeight="700" className="diag-indigo-f">
                B′
              </text>
              <text x="230" y="34" textAnchor="middle" fontSize="9.4" fontWeight="700" className="diag-indigo-f">
                Between P &amp; F: Virtual, Erect, Magnified (Dentist Mirror)
              </text>
            </g>
          </>
        )}
      </g>
    );
  };

  const renderConvexLensCase = (mode: string) => {
    const isF1O = mode === 'diag-x-cl-f1-o';
    const O = isF1O ? 280 : 230;
    const f = isF1O ? 63 : 54;
    const F1 = O - f;
    const twoF1 = O - 2 * f;
    const F2 = O + f;
    const twoF2 = O + 2 * f;
    const cy = 142;

    return (
      <g>
        {/* STEP 1: Axis, Slim Biconvex Lens & Symmetric Marks */}
        <g className={s1}>
          <line x1="18" y1={cy} x2="442" y2={cy} className="diag-guide" strokeWidth="1.2" strokeDasharray="5 3" />
          <line x1={O} y1="62" x2={O} y2="222" className="diag-guide" strokeWidth="1" strokeDasharray="3 3" />
          <path d={biconvexPath(O, cy, 13, 76)} className="diag-slab" strokeWidth="2" />
          {[
            { xx: twoF1, lbl: '2F', sub: '1' },
            { xx: F1, lbl: 'F', sub: '1' },
            { xx: O, lbl: 'O', sub: '' },
            { xx: F2, lbl: 'F', sub: '2' },
            ...(twoF2 <= 430 ? [{ xx: twoF2, lbl: '2F', sub: '2' }] : []),
          ].map((pt, i) => (
            <g key={i}>
              <circle cx={pt.xx} cy={cy} r="2.7" className={pt.xx === O ? 'diag-ink' : 'diag-indigo-f'} />
              <text
                x={pt.xx === O ? pt.xx + 7 : pt.xx}
                y={cy + 14}
                textAnchor={pt.xx === O ? 'start' : 'middle'}
                fontSize="8.6"
                fontWeight="700"
                className={pt.xx === O ? 'diag-ink diag-halo' : 'diag-indigo-f diag-halo'}
              >
                {pt.lbl}
                {pt.sub ? <Sub>{pt.sub}</Sub> : null}
              </text>
            </g>
          ))}
        </g>

        {mode === 'diag-x-cl-inf' && (
          <>
            <g className={s2}>
              <line x1="34" y1="96" x2={O} y2="96" className="diag-amber-s" strokeWidth="1.9" />
              <line x1="34" y1="188" x2={O} y2="188" className="diag-amber-s" strokeWidth="1.9" />
              <RayArrow x1={34} y1={96} x2={O} y2={96} t={0.5} cls="diag-amber-f" />
              <RayArrow x1={34} y1={188} x2={O} y2={188} t={0.5} cls="diag-amber-f" />
              <text x="88" y="85" textAnchor="middle" fontSize="8.8" fontWeight="700" className="diag-amber-f">
                Rays from ∞
              </text>
            </g>
            <g className={s3}>
              <line x1={O} y1="96" x2={F2 + 64} y2="196.5" className="diag-cyan-s diag-glow" strokeWidth="1.9" />
              <line x1={O} y1="188" x2={F2 + 64} y2="87.5" className="diag-cyan-s diag-glow" strokeWidth="1.9" />
              <RayArrow x1={O} y1={96} x2={F2} y2={cy} t={0.52} cls="diag-cyan-f" />
              <RayArrow x1={O} y1={188} x2={F2} y2={cy} t={0.52} cls="diag-cyan-f" />
            </g>
            <g className={s4}>
              <circle cx={F2} cy={cy} r="4.6" className="diag-emerald-f" />
              <text x="230" y="34" textAnchor="middle" fontSize="9.4" fontWeight="700" className="diag-emerald-f">
                At F<Sub after=": Real, Inverted, Point-Sized">2</Sub>
              </text>
            </g>
          </>
        )}

        {mode === 'diag-x-cl-beyond-2f' && (
          <>
            <g className={s2}>
              <line x1="68" y1={cy} x2="68" y2="94" className="diag-amber-s" strokeWidth="2.4" markerEnd={`url(#${arrowAmber})`} />
              <line x1="68" y1="94" x2={O} y2="94" className="diag-amber-s" strokeWidth="1.7" />
              <line x1="68" y1="94" x2={O} y2={cy} className="diag-amber-s" strokeWidth="1.7" />
              <RayArrow x1={68} y1={94} x2={O} y2={94} t={0.5} cls="diag-amber-f" size={4.5} />
              <RayArrow x1={68} y1={94} x2={O} y2={cy} t={0.5} cls="diag-amber-f" size={4.5} />
              <text x="68" y="154" textAnchor="middle" fontSize="8.6" fontWeight="700" className="diag-amber-f">
                A
              </text>
              <text x="68" y="86" textAnchor="middle" fontSize="8.6" fontWeight="700" className="diag-amber-f">
                B
              </text>
            </g>
            <g className={s3}>
              <line x1={O} y1="94" x2="344" y2="195.3" className="diag-cyan-s" strokeWidth="1.8" />
              <line x1={O} y1={cy} x2="365" y2="182" className="diag-cyan-s" strokeWidth="1.8" />
              <RayArrow x1={O} y1={94} x2={311} y2={166} t={0.44} cls="diag-cyan-f" size={4.6} />
              <RayArrow x1={O} y1={cy} x2={311} y2={166} t={0.52} cls="diag-cyan-f" size={4.6} />
            </g>
            <g className={s4}>
              <line x1="311" y1={cy} x2="311" y2="166" className="diag-emerald-s diag-glow" strokeWidth="2.4" markerEnd={`url(#${arrowEmerald})`} />
              <text x="311" y="134" textAnchor="middle" fontSize="8.6" fontWeight="700" className="diag-emerald-f">
                A′
              </text>
              <text x="311" y="180" textAnchor="middle" fontSize="8.6" fontWeight="700" className="diag-emerald-f">
                B′
              </text>
              <text x="230" y="34" textAnchor="middle" fontSize="9.4" fontWeight="700" className="diag-emerald-f">
                Between F<Sub after=" &amp; 2F">2</Sub><Sub after=": Real, Inverted, Diminished">2</Sub>
              </text>
            </g>
          </>
        )}

        {mode === 'diag-x-cl-at-2f' && (
          <>
            <g className={s2}>
              <line x1={twoF1} y1={cy} x2={twoF1} y2="102" className="diag-amber-s" strokeWidth="2.4" markerEnd={`url(#${arrowAmber})`} />
              <line x1={twoF1} y1="102" x2={O} y2="102" className="diag-amber-s" strokeWidth="1.7" />
              <line x1={twoF1} y1="102" x2={O} y2={cy} className="diag-amber-s" strokeWidth="1.7" />
              <RayArrow x1={twoF1} y1={102} x2={O} y2={102} t={0.5} cls="diag-amber-f" size={4.5} />
              <RayArrow x1={twoF1} y1={102} x2={O} y2={cy} t={0.5} cls="diag-amber-f" size={4.5} />
              <text x={twoF1 - 7} y="153" textAnchor="end" fontSize="8.6" fontWeight="700" className="diag-amber-f">
                A
              </text>
              <text x={twoF1 - 7} y="102" textAnchor="end" fontSize="8.6" fontWeight="700" className="diag-amber-f">
                B
              </text>
            </g>
            <g className={s3}>
              <line x1={O} y1="102" x2="365" y2="202" className="diag-cyan-s" strokeWidth="1.8" />
              <line x1={O} y1={cy} x2="365" y2="192" className="diag-cyan-s" strokeWidth="1.8" />
              <RayArrow x1={O} y1={102} x2={twoF2} y2={182} t={0.44} cls="diag-cyan-f" size={4.6} />
              <RayArrow x1={O} y1={cy} x2={twoF2} y2={182} t={0.52} cls="diag-cyan-f" size={4.6} />
            </g>
            <g className={s4}>
              <line x1={twoF2} y1={cy} x2={twoF2} y2="182" className="diag-emerald-s diag-glow" strokeWidth="2.4" markerEnd={`url(#${arrowEmerald})`} />
              <text x={twoF2 + 8} y="185" fontSize="8.6" fontWeight="700" className="diag-emerald-f">
                B′
              </text>
              <text x="230" y="34" textAnchor="middle" fontSize="9.4" fontWeight="700" className="diag-emerald-f">
                At 2F<Sub after=": Real, Inverted, Same Size (m = −1)">2</Sub>
              </text>
            </g>
          </>
        )}

        {mode === 'diag-x-cl-f1-2f1' && (
          <>
            <g className={s2}>
              <line x1="149" y1={cy} x2="149" y2="116" className="diag-amber-s" strokeWidth="2.4" markerEnd={`url(#${arrowAmber})`} />
              <line x1="149" y1="116" x2={O} y2="116" className="diag-amber-s" strokeWidth="1.7" />
              <line x1="149" y1="116" x2={O} y2={cy} className="diag-amber-s" strokeWidth="1.7" />
              <RayArrow x1={149} y1={116} x2={O} y2={116} t={0.5} cls="diag-amber-f" size={4.4} />
              <RayArrow x1={149} y1={116} x2={O} y2={cy} t={0.5} cls="diag-amber-f" size={4.4} />
              <text x="149" y="154" textAnchor="middle" fontSize="8.6" fontWeight="700" className="diag-amber-f">
                A
              </text>
              <text x="149" y="109" textAnchor="middle" fontSize="8.6" fontWeight="700" className="diag-amber-f">
                B
              </text>
            </g>
            <g className={s3}>
              <line x1={O} y1="116" x2="412" y2="203.6" className="diag-cyan-s" strokeWidth="1.8" />
              <line x1={O} y1={cy} x2="412" y2="200.4" className="diag-cyan-s" strokeWidth="1.8" />
              <RayArrow x1={O} y1={116} x2={392} y2={194} t={0.55} cls="diag-cyan-f" size={4.6} />
              <RayArrow x1={O} y1={cy} x2={392} y2={194} t={0.55} cls="diag-cyan-f" size={4.6} />
            </g>
            <g className={s4}>
              <line x1="392" y1={cy} x2="392" y2="194" className="diag-emerald-s diag-glow" strokeWidth="2.5" markerEnd={`url(#${arrowEmerald})`} />
              <text x="392" y="133" textAnchor="middle" fontSize="8.6" fontWeight="700" className="diag-emerald-f">
                A′
              </text>
              <text x="392" y="209" textAnchor="middle" fontSize="8.6" fontWeight="700" className="diag-emerald-f">
                B′
              </text>
              <text x="230" y="34" textAnchor="middle" fontSize="9.4" fontWeight="700" className="diag-emerald-f">
                Beyond 2F<Sub after=": Real, Inverted, Enlarged (Projector)">2</Sub>
              </text>
            </g>
          </>
        )}

        {mode === 'diag-x-cl-at-f1' && (
          <>
            <g className={s2}>
              <line x1={F1} y1={cy} x2={F1} y2="108" className="diag-amber-s" strokeWidth="2.4" markerEnd={`url(#${arrowAmber})`} />
              <line x1={F1} y1="108" x2={O} y2="108" className="diag-amber-s" strokeWidth="1.7" />
              <line x1={F1} y1="108" x2={O} y2={cy} className="diag-amber-s" strokeWidth="1.7" />
              <RayArrow x1={F1} y1={108} x2={O} y2={108} t={0.5} cls="diag-amber-f" size={4.4} />
              <RayArrow x1={F1} y1={108} x2={O} y2={cy} t={0.5} cls="diag-amber-f" size={4.4} />
              <text x={F1 - 7} y="153" textAnchor="end" fontSize="8.6" fontWeight="700" className="diag-amber-f">
                A
              </text>
              <text x={F1 - 7} y="108" textAnchor="end" fontSize="8.6" fontWeight="700" className="diag-amber-f">
                B
              </text>
            </g>
            <g className={s3}>
              <line x1={O} y1="108" x2="365" y2="193" className="diag-cyan-s diag-glow" strokeWidth="1.9" />
              <line x1={O} y1={cy} x2="338" y2="210" className="diag-cyan-s diag-glow" strokeWidth="1.9" />
              <RayArrow x1={O} y1={108} x2={365} y2={193} t={0.56} cls="diag-cyan-f" size={4.6} />
              <RayArrow x1={O} y1={cy} x2={338} y2={210} t={0.56} cls="diag-cyan-f" size={4.6} />
            </g>
            <g className={s4}>
              <text x="372" y="210" fontSize="8.8" fontWeight="700" className="diag-cyan-f">
                Parallel Exit → ∞
              </text>
              <text x="230" y="34" textAnchor="middle" fontSize="9.4" fontWeight="700" className="diag-emerald-f">
                At F<Sub after=": Real, Inverted, Highly Enlarged (To ∞)">1</Sub>
              </text>
            </g>
          </>
        )}

        {mode === 'diag-x-cl-f1-o' && (
          <>
            <g className={s2}>
              <line x1="238" y1={cy} x2="238" y2="122" className="diag-amber-s" strokeWidth="2.4" markerEnd={`url(#${arrowAmber})`} />
              <line x1="238" y1="122" x2={O} y2="122" className="diag-amber-s" strokeWidth="1.7" />
              <line x1="238" y1="122" x2={O} y2={cy} className="diag-amber-s" strokeWidth="1.7" />
              <RayArrow x1={238} y1={122} x2={O} y2={122} t={0.5} cls="diag-amber-f" size={4.3} />
              <RayArrow x1={238} y1={122} x2={O} y2={cy} t={0.5} cls="diag-amber-f" size={4.3} />
              <text x="238" y="153" textAnchor="middle" fontSize="8.6" fontWeight="700" className="diag-amber-f">
                A
              </text>
              <text x="238" y="114" textAnchor="middle" fontSize="8.6" fontWeight="700" className="diag-amber-f">
                B
              </text>
            </g>
            <g className={s3}>
              {/* Real Diverging Refracted Rays Right */}
              <line x1={O} y1="122" x2="396" y2="158.8" className="diag-cyan-s" strokeWidth="1.8" />
              <line x1={O} y1={cy} x2="396" y2="197.2" className="diag-cyan-s" strokeWidth="1.8" />
              <RayArrow x1={O} y1={122} x2={396} y2={158.8} t={0.56} cls="diag-cyan-f" size={4.6} />
              <RayArrow x1={O} y1={cy} x2={396} y2={197.2} t={0.56} cls="diag-cyan-f" size={4.6} />
              {/* STRICTLY DASHED Backward Virtual Extensions Left */}
              <line x1={O} y1="122" x2={twoF1} y2="82" className="diag-indigo-s" strokeWidth="1.5" strokeDasharray="5 4" />
              <line x1="238" y1="122" x2={twoF1} y2="82" className="diag-indigo-s" strokeWidth="1.5" strokeDasharray="5 4" />
              <EyeIcon x={410} y={176} />
            </g>
            <g className={s4}>
              <line x1={twoF1} y1={cy} x2={twoF1} y2="82" className="diag-indigo-s diag-glow" strokeWidth="2.5" strokeDasharray="4 2" markerEnd={`url(#${arrowIndigo})`} />
              <text x={twoF1 - 7} y="138" textAnchor="end" fontSize="8.8" fontWeight="700" className="diag-indigo-f">
                A′
              </text>
              <text x={twoF1} y="73" textAnchor="middle" fontSize="8.8" fontWeight="700" className="diag-indigo-f">
                B′ (Magnified)
              </text>
              <text x="230" y="34" textAnchor="middle" fontSize="9.4" fontWeight="700" className="diag-indigo-f">
                Between F<Sub after=" &amp; O: Virtual, Erect, Magnified (Magnifier)">1</Sub>
              </text>
            </g>
          </>
        )}
      </g>
    );
  };

  const renderScene = () => {
    switch (variantId) {
      /* ==================== PLATE 1: EQUIPOTENTIAL SURFACES ==================== */
      case 'diag-eq-point-uniform': {
        return (
          <g>
            {/* STEP 1: Point charge +q (Left) & Uniform Region Frame (Right) */}
            <g className={s1}>
              <line x1="230" y1="22" x2="230" y2="226" className="diag-guide" strokeWidth="1.2" strokeDasharray="4 4" />
              <circle cx="116" cy="124" r="12" className="diag-fill-rose diag-rose-s" strokeWidth="1.8" />
              <text x="116" y="128" textAnchor="middle" fontSize="11" fontWeight="800" className="diag-rose-f">
                +q
              </text>
              <text x="116" y="28" textAnchor="middle" fontSize="9.8" fontWeight="700" className="diag-ink">
                Point Charge (+q)
              </text>
              <text x="342" y="28" textAnchor="middle" fontSize="9.8" fontWeight="700" className="diag-ink">
                Uniform Electric Field
              </text>
            </g>

            {/* STEP 2: Electric Field Lines with Arrowheads */}
            <g className={s2}>
              {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => {
                const rad = (deg * Math.PI) / 180;
                const x1 = 116 + 15 * Math.cos(rad);
                const y1 = 124 + 15 * Math.sin(rad);
                const x2 = 116 + 90 * Math.cos(rad);
                const y2 = 124 + 90 * Math.sin(rad);
                return (
                  <line
                    key={deg}
                    x1={x1.toFixed(1)}
                    y1={y1.toFixed(1)}
                    x2={x2.toFixed(1)}
                    y2={y2.toFixed(1)}
                    className="diag-rose-s"
                    strokeWidth="1.5"
                    markerEnd={`url(#${arrowRose})`}
                  />
                );
              })}

              {[66, 104, 144, 182].map((yy) => (
                <line
                  key={yy}
                  x1="258"
                  y1={yy}
                  x2="424"
                  y2={yy}
                  className="diag-cyan-s"
                  strokeWidth="1.8"
                  markerEnd={`url(#${arrowCyan})`}
                />
              ))}
              <text x="412" y="54" textAnchor="end" fontSize="9.4" fontWeight="700" className="diag-cyan-f">
                Uniform E →
              </text>
            </g>

            {/* STEP 3: Increasing Radial Circles & Parallel Vertical Planes */}
            <g className={s3}>
              <circle cx="116" cy="124" r="26" fill="none" className="diag-indigo-s" strokeWidth="1.7" strokeDasharray="4 3" />
              <circle cx="116" cy="124" r="49" fill="none" className="diag-indigo-s" strokeWidth="1.7" strokeDasharray="4 3" />
              <circle cx="116" cy="124" r="80" fill="none" className="diag-indigo-s" strokeWidth="1.7" strokeDasharray="4 3" />

              {[292, 342, 392].map((xx) => (
                <line
                  key={xx}
                  x1={xx}
                  y1="52"
                  x2={xx}
                  y2="196"
                  className="diag-indigo-s"
                  strokeWidth="2.1"
                  strokeDasharray="5 3"
                />
              ))}
            </g>

            {/* STEP 4: V1 > V2 > V3 Labels & 90-degree Markers */}
            <g className={s4}>
              {/* 90-deg square markers */}
              <polyline points="206,124 206,116 196,116" fill="none" className="diag-emerald-s" strokeWidth="1.2" />
              <polyline points="342,104 350,104 350,96" fill="none" className="diag-emerald-s" strokeWidth="1.2" />
              <text x="136" y="103" fontSize="8.8" fontWeight="700" className="diag-indigo-f diag-halo">
                V<Sub>1</Sub>
              </text>
              <text x="152" y="83" fontSize="8.8" fontWeight="700" className="diag-indigo-f diag-halo">
                V<Sub>2</Sub>
              </text>
              <text x="176" y="61" fontSize="8.8" fontWeight="700" className="diag-indigo-f diag-halo">
                V<Sub>3</Sub>
              </text>
              <text x="292" y="210" textAnchor="middle" fontSize="8.8" fontWeight="700" className="diag-indigo-f">
                V<Sub>1</Sub>
              </text>
              <text x="342" y="210" textAnchor="middle" fontSize="8.8" fontWeight="700" className="diag-indigo-f">
                V<Sub>2</Sub>
              </text>
              <text x="392" y="210" textAnchor="middle" fontSize="8.8" fontWeight="700" className="diag-indigo-f">
                V<Sub>3</Sub>
              </text>
              <text x="116" y="242" textAnchor="middle" fontSize="8.8" fontWeight="700" className="diag-muted">
                Outward gap grows (r<Sub after=" − r">3</Sub><Sub after=" > r">2</Sub><Sub after=" − r">2</Sub><Sub>1</Sub>)
              </text>
              <text x="342" y="242" textAnchor="middle" fontSize="8.8" fontWeight="700" className="diag-emerald-f">
                V<Sub after=" > V">1</Sub><Sub after=" > V">2</Sub><Sub after=" (E ⊥ Plane)">3</Sub>
              </text>
            </g>
          </g>
        );
      }

      case 'diag-eq-dipole': {
        return (
          <g>
            {/* STEP 1: +q and -q charges on axis */}
            <g className={s1}>
              <line x1="28" y1="126" x2="432" y2="126" className="diag-guide" strokeWidth="1" strokeDasharray="3 3" />
              <circle cx="152" cy="126" r="12" className="diag-fill-rose diag-rose-s" strokeWidth="1.8" />
              <text x="152" y="130" textAnchor="middle" fontSize="11" fontWeight="800" className="diag-rose-f">
                +q
              </text>
              <circle cx="308" cy="126" r="12" className="diag-fill-cyan diag-cyan-s" strokeWidth="1.8" />
              <text x="308" y="130" textAnchor="middle" fontSize="11" fontWeight="800" className="diag-cyan-f">
                −q
              </text>
            </g>

            {/* STEP 2: Field Lines from +q to -q */}
            <g className={s2}>
              <line x1="166" y1="126" x2="292" y2="126" className="diag-rose-s" strokeWidth="1.6" />
              <RayArrow x1={166} y1={126} x2={292} y2={126} t={0.5} cls="diag-rose-f" />
              {[
                'M 158 115 Q 230 62 302 115',
                'M 152 113 Q 230 22 308 113',
                'M 158 137 Q 230 190 302 137',
                'M 152 139 Q 230 230 308 139',
              ].map((d, i) => (
                <path key={i} d={d} fill="none" className="diag-rose-s" strokeWidth="1.5" />
              ))}
              {/* Arrowheads at curve apexes x=230 */}
              <polygon points="235,88 226,84 226,92" className="diag-rose-f" />
              <polygon points="235,67 226,63 226,71" className="diag-rose-f" />
              <polygon points="235,164 226,160 226,168" className="diag-rose-f" />
              <polygon points="235,185 226,181 226,189" className="diag-rose-f" />
              <line x1="138" y1="126" x2="48" y2="126" className="diag-rose-s" strokeWidth="1.5" markerEnd={`url(#${arrowRose})`} />
              <line x1="412" y1="126" x2="324" y2="126" className="diag-rose-s" strokeWidth="1.5" markerEnd={`url(#${arrowRose})`} />
            </g>

            {/* STEP 3: Squeezed Equipotential Contours + V=0 Midplane */}
            <g className={s3}>
              {/* V=0 vertical plane */}
              <line x1="230" y1="30" x2="230" y2="222" className="diag-indigo-s" strokeWidth="2.2" strokeDasharray="5 3" />
              {/* Left loops squeezed closer toward midplane */}
              <ellipse cx="146" cy="126" rx="22" ry="25" fill="none" className="diag-indigo-s" strokeWidth="1.6" strokeDasharray="4 3" />
              <ellipse cx="136" cy="126" rx="38" ry="44" fill="none" className="diag-indigo-s" strokeWidth="1.6" strokeDasharray="4 3" />
              <ellipse cx="121" cy="126" rx="57" ry="68" fill="none" className="diag-indigo-s" strokeWidth="1.6" strokeDasharray="4 3" />
              {/* Right loops symmetric */}
              <ellipse cx="314" cy="126" rx="22" ry="25" fill="none" className="diag-cyan-s" strokeWidth="1.6" strokeDasharray="4 3" />
              <ellipse cx="324" cy="126" rx="38" ry="44" fill="none" className="diag-cyan-s" strokeWidth="1.6" strokeDasharray="4 3" />
              <ellipse cx="339" cy="126" rx="57" ry="68" fill="none" className="diag-cyan-s" strokeWidth="1.6" strokeDasharray="4 3" />
            </g>

            {/* STEP 4: Labels */}
            <g className={s4}>
              <text x="230" y="23" textAnchor="middle" fontSize="9.4" fontWeight="700" className="diag-indigo-f">
                V = 0 Plane
              </text>
              <text x="90" y="70" textAnchor="end" fontSize="9" fontWeight="700" className="diag-indigo-f">
                +V Shells
              </text>
              <text x="372" y="70" fontSize="9" fontWeight="700" className="diag-cyan-f">
                −V Shells
              </text>
              <text x="230" y="244" textAnchor="middle" fontSize="9" fontWeight="700" className="diag-muted">
                Crowded between +q &amp; −q (Strongest E) • Sparser on outer sides
              </text>
            </g>
          </g>
        );
      }

      case 'diag-eq-two-positive': {
        return (
          <g>
            {/* STEP 1: Two +q charges & Neutral Point N */}
            <g className={s1}>
              <line x1="28" y1="126" x2="432" y2="126" className="diag-guide" strokeWidth="1" strokeDasharray="3 3" />
              <circle cx="152" cy="126" r="12" className="diag-fill-rose diag-rose-s" strokeWidth="1.8" />
              <text x="152" y="130" textAnchor="middle" fontSize="11" fontWeight="800" className="diag-rose-f">
                +q
              </text>
              <circle cx="308" cy="126" r="12" className="diag-fill-rose diag-rose-s" strokeWidth="1.8" />
              <text x="308" y="130" textAnchor="middle" fontSize="11" fontWeight="800" className="diag-rose-f">
                +q
              </text>
              <circle cx="230" cy="126" r="4" className="diag-panel diag-amber-s" strokeWidth="1.6" />
            </g>

            {/* STEP 2: Repelled Field Lines */}
            <g className={s2}>
              {/* Outer axial */}
              <line x1="138" y1="126" x2="50" y2="126" className="diag-rose-s" strokeWidth="1.6" markerEnd={`url(#${arrowRose})`} />
              <line x1="322" y1="126" x2="410" y2="126" className="diag-rose-s" strokeWidth="1.6" markerEnd={`url(#${arrowRose})`} />
              {/* Repelled upward/downward lines curving away from x=230 */}
              {[
                'M 164 120 Q 214 114 218 38',
                'M 164 132 Q 214 138 218 214',
                'M 296 120 Q 246 114 242 38',
                'M 296 132 Q 246 138 242 214',
                'M 146 113 Q 112 72 68 46',
                'M 146 139 Q 112 180 68 206',
                'M 314 113 Q 348 72 392 46',
                'M 314 139 Q 348 180 392 206',
              ].map((d, idx) => (
                <path key={idx} d={d} fill="none" className="diag-rose-s" strokeWidth="1.5" markerEnd={`url(#${arrowRose})`} />
              ))}
            </g>

            {/* STEP 3: Equipotential Shells (Bulged inward, tighter outside) */}
            <g className={s3}>
              <ellipse cx="158" cy="126" rx="22" ry="23" fill="none" className="diag-indigo-s" strokeWidth="1.6" strokeDasharray="4 3" />
              <ellipse cx="164" cy="126" rx="37" ry="40" fill="none" className="diag-indigo-s" strokeWidth="1.6" strokeDasharray="4 3" />
              <ellipse cx="302" cy="126" rx="22" ry="23" fill="none" className="diag-indigo-s" strokeWidth="1.6" strokeDasharray="4 3" />
              <ellipse cx="296" cy="126" rx="37" ry="40" fill="none" className="diag-indigo-s" strokeWidth="1.6" strokeDasharray="4 3" />
              {/* Merged peanut outer equipotential enclosing both */}
              <path
                d="M 230 74 C 266 56, 376 58, 376 126 C 376 194, 266 196, 230 178 C 194 196, 84 194, 84 126 C 84 58, 194 56, 230 74 Z"
                fill="none"
                className="diag-indigo-s"
                strokeWidth="1.8"
                strokeDasharray="5 3"
              />
            </g>

            {/* STEP 4: Null point N & Summary */}
            <g className={s4}>
              <text x="230" y="143" textAnchor="middle" fontSize="9.2" fontWeight="700" className="diag-amber-f diag-halo">
                N (E = 0)
              </text>
              <text x="230" y="26" textAnchor="middle" fontSize="9.2" fontWeight="700" className="diag-indigo-f">
                Equipotentials Bulge Apart Inside
              </text>
              <text x="230" y="244" textAnchor="middle" fontSize="9" fontWeight="700" className="diag-muted">
                Wider spacing near centre N (E → 0) • Crowded outside
              </text>
            </g>
          </g>
        );
      }

      /* ==================== PLATE 2: BALANCED WHEATSTONE BRIDGE ==================== */
      case 'diag-wheatstone-balanced': {
        return (
          <g>
            {/* STEP 1: Diamond Loop A-B-C-D with Resistors R1..R4 */}
            <g className={s1}>
              {/* 4 Arm lines passing cleanly through resistor pills */}
              <line x1="126" y1="116" x2="230" y2="42" className="diag-ink-s" strokeWidth="1.9" />
              <line x1="230" y1="42" x2="334" y2="116" className="diag-ink-s" strokeWidth="1.9" />
              <line x1="126" y1="116" x2="230" y2="190" className="diag-ink-s" strokeWidth="1.9" />
              <line x1="230" y1="190" x2="334" y2="116" className="diag-ink-s" strokeWidth="1.9" />
              {/* Clean resistor blocks aligned along diagonals */}
              <rect x="160" y="70" width="36" height="16" rx="3" transform="rotate(-35.5 178 78)" className="diag-fill-cyan diag-cyan-s" strokeWidth="1.6" />
              <rect x="264" y="70" width="36" height="16" rx="3" transform="rotate(35.5 282 78)" className="diag-fill-cyan diag-cyan-s" strokeWidth="1.6" />
              <rect x="160" y="146" width="36" height="16" rx="3" transform="rotate(35.5 178 154)" className="diag-fill-indigo diag-indigo-s" strokeWidth="1.6" />
              <rect x="264" y="146" width="36" height="16" rx="3" transform="rotate(-35.5 282 154)" className="diag-fill-indigo diag-indigo-s" strokeWidth="1.6" />
              {/* Corner Nodes */}
              <circle cx="126" cy="116" r="4" className="diag-ink" />
              <circle cx="230" cy="42" r="4" className="diag-ink" />
              <circle cx="334" cy="116" r="4" className="diag-ink" />
              <circle cx="230" cy="190" r="4" className="diag-ink" />
            </g>

            {/* STEP 2: Central Galvanometer G & External Battery */}
            <g className={s2}>
              {/* Diagonal B-D */}
              <line x1="230" y1="42" x2="230" y2="98" className="diag-ink-s" strokeWidth="1.8" />
              <line x1="230" y1="134" x2="230" y2="190" className="diag-ink-s" strokeWidth="1.8" />
              <circle cx="230" cy="116" r="18" className="diag-panel diag-emerald-s" strokeWidth="2" />
              <text x="230" y="120.5" textAnchor="middle" fontSize="12" fontWeight="800" className="diag-emerald-f">
                G
              </text>
              {/* External DC source across A-C bottom loop */}
              <polyline points="126,116 96,116 96,226 206,226" fill="none" className="diag-ink-s" strokeWidth="1.7" />
              <polyline points="242,226 364,226 364,116 334,116" fill="none" className="diag-ink-s" strokeWidth="1.7" />
              {/* Battery Plates + Key */}
              <line x1="206" y1="214" x2="206" y2="238" className="diag-rose-s" strokeWidth="2.8" />
              <line x1="215" y1="220" x2="215" y2="232" className="diag-ink-s" strokeWidth="2.8" />
              <circle cx="234" cy="226" r="3" className="diag-ink" />
              <line x1="215" y1="226" x2="234" y2="226" className="diag-ink-s" strokeWidth="1.6" />
              <text x="200" y="210" textAnchor="end" fontSize="9.6" fontWeight="700" className="diag-rose-f">
                ε
              </text>
              <text x="234" y="243" textAnchor="middle" fontSize="8.8" fontWeight="700" className="diag-muted">
                K<Sub>1</Sub>
              </text>
            </g>

            {/* STEP 3: Current Arrows & Null Condition Ig = 0 */}
            <g className={s3}>
              <RayArrow x1={96} y1={226} x2={96} y2={116} t={0.48} cls="diag-rose-f" />
              <RayArrow x1={126} y1={116} x2={160} y2={92} t={0.65} cls="diag-cyan-f" />
              <RayArrow x1={300} y1={92} x2={334} y2={116} t={0.45} cls="diag-cyan-f" />
              <RayArrow x1={126} y1={116} x2={160} y2={140} t={0.65} cls="diag-indigo-f" />
              <RayArrow x1={300} y1={140} x2={334} y2={116} t={0.45} cls="diag-indigo-f" />
              <RayArrow x1={364} y1={116} x2={364} y2={226} t={0.55} cls="diag-rose-f" />

              <rect x="253" y="106" width="54" height="20" rx="5" className="diag-fill-emerald diag-emerald-s" strokeWidth="1.2" />
              <text x="280" y="119.5" textAnchor="middle" fontSize="9.4" fontWeight="700" className="diag-emerald-f">
                I<Sub after=" = 0">g</Sub>
              </text>
            </g>

            {/* STEP 4: Node Labels, Currents & Ratio Callout */}
            <g className={s4}>
              <text x="115" y="108" textAnchor="end" fontSize="10" fontWeight="800" className="diag-ink">
                A
              </text>
              <text x="241" y="38" fontSize="10" fontWeight="800" className="diag-ink">
                B
              </text>
              <text x="345" y="108" fontSize="10" fontWeight="800" className="diag-ink">
                C
              </text>
              <text x="230" y="205" textAnchor="middle" fontSize="10" fontWeight="800" className="diag-ink">
                D
              </text>

              <text x="155" y="64" textAnchor="end" fontSize="9.6" fontWeight="700" className="diag-cyan-f">
                R<Sub after=" (I₁)">1</Sub>
              </text>
              <text x="305" y="64" fontSize="9.6" fontWeight="700" className="diag-cyan-f">
                R<Sub after=" (I₁)">2</Sub>
              </text>
              <text x="155" y="170" textAnchor="end" fontSize="9.6" fontWeight="700" className="diag-indigo-f">
                R<Sub after=" (I₂)">3</Sub>
              </text>
              <text x="305" y="170" fontSize="9.6" fontWeight="700" className="diag-indigo-f">
                R<Sub after=" (I₂)">4</Sub>
              </text>
              <text x="82" y="176" textAnchor="end" fontSize="9.2" fontWeight="700" className="diag-rose-f">
                I
              </text>
              <text x="378" y="176" fontSize="9.2" fontWeight="700" className="diag-rose-f">
                I
              </text>
              <text x="230" y="18" textAnchor="middle" fontSize="9.4" fontWeight="700" className="diag-emerald-f">
                Null Deflection: V<Sub after=" = V">B</Sub><Sub after=" ⇒ R₁/R₂ = R₃/R₄">D</Sub>
              </text>
            </g>
          </g>
        );
      }

      /* ==================== PLATE 3: MOVING-COIL GALVANOMETER ==================== */
      case 'diag-galv-front': {
        return (
          <g>
            {/* STEP 1: Concave N-S Poles + Soft-Iron Core */}
            <g className={s1}>
              {/* Concave N Pole */}
              <path
                d="M 78 72 L 138 72 Q 112 126 138 180 L 78 180 Z"
                className="diag-fill-rose diag-rose-s"
                strokeWidth="2"
              />
              {/* Concave S Pole */}
              <path
                d="M 308 72 L 368 72 L 368 180 L 308 180 Q 334 126 308 72 Z"
                className="diag-fill-cyan diag-cyan-s"
                strokeWidth="2"
              />
              {/* Central Cylindrical Soft-Iron Core */}
              <rect x="192" y="84" width="62" height="84" rx="10" className="diag-core" strokeWidth="1.8" />
              <ellipse cx="223" cy="84" rx="31" ry="8" className="diag-panel diag-ink-s" strokeWidth="1.4" />
            </g>

            {/* STEP 2: Rectangular Coil PQRS + Torsion Spindle + Hairspring */}
            <g className={s2}>
              {/* Multi-turn Rectangular Frame */}
              <rect
                x="178"
                y="74"
                width="90"
                height="104"
                rx="4"
                fill="none"
                className="diag-amber-s"
                strokeWidth="2.8"
              />
              <rect
                x="182"
                y="78"
                width="82"
                height="96"
                rx="3"
                fill="none"
                className="diag-amber-s"
                strokeWidth="1.4"
              />
              {/* Spindle + Hairspring Sp */}
              <line x1="223" y1="54" x2="223" y2="74" className="diag-ink-s" strokeWidth="2.4" />
              <line x1="223" y1="178" x2="223" y2="196" className="diag-ink-s" strokeWidth="2.2" />
              {/* Spiral hairspring at bottom */}
              <path
                d="M 223 196 C 234 196, 236 208, 223 210 C 209 211, 206 196, 223 192"
                fill="none"
                className="diag-indigo-s"
                strokeWidth="1.8"
              />
              <line x1="223" y1="42" x2="176" y2="42" className="diag-ink-s" strokeWidth="1.4" />
              <line x1="234" y1="208" x2="274" y2="208" className="diag-ink-s" strokeWidth="1.4" />
            </g>

            {/* STEP 3: Scale, Pointer Needle, Field & Current Arrows */}
            <g className={s3}>
              {/* Scale Arc at top */}
              <path
                d="M 152 50 Q 223 14 294 50"
                fill="none"
                className="diag-ink-s"
                strokeWidth="2.4"
              />
              {[0, 0.25, 0.5, 0.75, 1].map((t, idx) => {
                const px = (1 - t) * (1 - t) * 152 + 2 * (1 - t) * t * 223 + t * t * 294;
                const py = (1 - t) * (1 - t) * 50 + 2 * (1 - t) * t * 14 + t * t * 50;
                return (
                  <line
                    key={idx}
                    x1={px.toFixed(1)}
                    y1={(py - 4).toFixed(1)}
                    x2={px.toFixed(1)}
                    y2={(py + 3).toFixed(1)}
                    className="diag-ink-s"
                    strokeWidth="1.4"
                  />
                );
              })}
              {/* Pointer Needle tilted right */}
              <line
                x1="223"
                y1="74"
                x2="255"
                y2="34"
                className="diag-rose-s diag-glow"
                strokeWidth="2.2"
                markerEnd={`url(#${arrowRose})`}
              />
              {/* Field arrows across gaps */}
              <line x1="128" y1="126" x2="174" y2="126" className="diag-teal-s" strokeWidth="1.8" markerEnd={`url(#${arrowEmerald})`} />
              <line x1="272" y1="126" x2="318" y2="126" className="diag-teal-s" strokeWidth="1.8" markerEnd={`url(#${arrowEmerald})`} />
              {/* Coil current arrows */}
              <RayArrow x1={178} y1={164} x2={178} y2={88} t={0.5} cls="diag-amber-f" />
              <RayArrow x1={268} y1={88} x2={268} y2={164} t={0.5} cls="diag-amber-f" />
            </g>

            {/* STEP 4: Labels */}
            <g className={s4}>
              <text x="102" y="131" textAnchor="middle" fontSize="14" fontWeight="800" className="diag-rose-f">
                N
              </text>
              <text x="344" y="131" textAnchor="middle" fontSize="14" fontWeight="800" className="diag-cyan-f">
                S
              </text>
              <text x="172" y="68" textAnchor="end" fontSize="9.2" fontWeight="700" className="diag-ink">
                P
              </text>
              <text x="275" y="68" fontSize="9.2" fontWeight="700" className="diag-ink">
                S
              </text>
              <text x="172" y="186" textAnchor="end" fontSize="9.2" fontWeight="700" className="diag-ink">
                Q
              </text>
              <text x="275" y="186" fontSize="9.2" fontWeight="700" className="diag-ink">
                R
              </text>
              <text x="223" y="130" textAnchor="middle" fontSize="8.8" fontWeight="700" className="diag-ink">
                Soft-Iron
              </text>
              <text x="223" y="142" textAnchor="middle" fontSize="8.8" fontWeight="700" className="diag-ink">
                Core
              </text>
              <text x="282" y="212" fontSize="9" fontWeight="700" className="diag-indigo-f">
                Hairspring S<Sub after=" (T₂)">p</Sub>
              </text>
              <text x="170" y="45" textAnchor="end" fontSize="9" fontWeight="700" className="diag-ink">
                T<Sub>1</Sub>
              </text>
              <text x="296" y="34" fontSize="9.2" fontWeight="700" className="diag-rose-f">
                Pointer &amp; Scale
              </text>
              <text x="230" y="242" textAnchor="middle" fontSize="9.4" fontWeight="700" className="diag-emerald-f">
                τ = NIAB = kφ ⇒ Concave Poles Make Field Radial
              </text>
            </g>
          </g>
        );
      }

      case 'diag-galv-radial': {
        return (
          <g>
            {/* STEP 1: Top-view Concave Poles + Soft Iron Core */}
            <g className={s1}>
              {/* Left Concave N Pole Shoe */}
              <path
                d="M 46 66 L 106 66 A 84 84 0 0 0 106 198 L 46 198 Z"
                className="diag-fill-rose diag-rose-s"
                strokeWidth="2"
              />
              {/* Right Concave S Pole Shoe */}
              <path
                d="M 284 66 A 84 84 0 0 1 284 198 L 326 198 L 326 66 Z"
                className="diag-fill-cyan diag-cyan-s"
                strokeWidth="2"
              />
              {/* Soft-iron circular core at center (195, 132) */}
              <circle cx="195" cy="132" r="34" className="diag-core" strokeWidth="2" />
            </g>

            {/* STEP 2: Radial Field Lines Converging on Core Centre */}
            <g className={s2}>
              {[-36, -18, 0, 18, 36].map((deg) => {
                const rad = (deg * Math.PI) / 180;
                const cos = Math.cos(rad);
                const sin = Math.sin(rad);
                return (
                  <g key={deg}>
                    {/* Left radial N -> core */}
                    <line
                      x1={(195 - 88 * cos).toFixed(1)}
                      y1={(132 - 88 * sin).toFixed(1)}
                      x2={(195 - 38 * cos).toFixed(1)}
                      y2={(132 - 38 * sin).toFixed(1)}
                      className="diag-emerald-s"
                      strokeWidth="1.6"
                      markerEnd={`url(#${arrowEmerald})`}
                    />
                    {/* Right radial core -> S */}
                    <line
                      x1={(195 + 38 * cos).toFixed(1)}
                      y1={(132 + 38 * sin).toFixed(1)}
                      x2={(195 + 88 * cos).toFixed(1)}
                      y2={(132 + 88 * sin).toFixed(1)}
                      className="diag-emerald-s"
                      strokeWidth="1.6"
                      markerEnd={`url(#${arrowEmerald})`}
                    />
                  </g>
                );
              })}
            </g>

            {/* STEP 3: Coil Plane Aligning Along Radii Across Rotations */}
            <g className={s3}>
              {/* Primary rotated coil position */}
              <line x1="146" y1="108" x2="244" y2="156" className="diag-amber-s diag-glow" strokeWidth="3.2" strokeLinecap="round" />
              <circle cx="146" cy="108" r="5" className="diag-panel diag-amber-s" strokeWidth="1.6" />
              <text x="146" y="111.5" textAnchor="middle" fontSize="8" fontWeight="900" className="diag-amber-f">
                •
              </text>
              <circle cx="244" cy="156" r="5" className="diag-panel diag-amber-s" strokeWidth="1.6" />
              <text x="244" y="159" textAnchor="middle" fontSize="8" fontWeight="800" className="diag-amber-f">
                ×
              </text>
              {/* Alternate dashed rotated coil position */}
              <line x1="146" y1="156" x2="244" y2="108" className="diag-indigo-s" strokeWidth="1.8" strokeDasharray="4 3" />
            </g>

            {/* STEP 4: Annotations & Linear Scale Proof Card */}
            <g className={s4}>
              <text x="72" y="137" textAnchor="middle" fontSize="14" fontWeight="800" className="diag-rose-f">
                N
              </text>
              <text x="307" y="137" textAnchor="middle" fontSize="14" fontWeight="800" className="diag-cyan-f">
                S
              </text>
              <text x="195" y="186" textAnchor="middle" fontSize="8.8" fontWeight="700" className="diag-ink">
                Soft-Iron Core
              </text>
              <text x="195" y="42" textAnchor="middle" fontSize="9.4" fontWeight="700" className="diag-emerald-f">
                All Radial Field Lines Point Through Core Centre
              </text>

              <rect x="338" y="66" width="110" height="132" rx="8" className="diag-panel" strokeWidth="1.4" />
              <text x="393" y="88" textAnchor="middle" fontSize="9.4" fontWeight="700" className="diag-amber-f">
                Why Radial B?
              </text>
              <text x="393" y="112" textAnchor="middle" fontSize="8.8" fontWeight="600" className="diag-ink">
                Coil Plane ∥ B
              </text>
              <text x="393" y="130" textAnchor="middle" fontSize="8.8" fontWeight="600" className="diag-ink">
                at ALL angles
              </text>
              <text x="393" y="154" textAnchor="middle" fontSize="9.2" fontWeight="700" className="diag-emerald-f">
                sin 90° = 1
              </text>
              <text x="393" y="178" textAnchor="middle" fontSize="9.2" fontWeight="700" className="diag-indigo-f">
                Linear Scale: φ ∝ I
              </text>
            </g>
          </g>
        );
      }

      /* ==================== PLATE 4: AC GENERATOR ==================== */
      case 'diag-ac-gen-main': {
        return (
          <g>
            {/* STEP 1: Magnetic Poles N & S + Central Axis */}
            <g className={s1}>
              <rect x="20" y="54" width="42" height="92" rx="4" className="diag-fill-rose diag-rose-s" strokeWidth="1.8" />
              <rect x="234" y="54" width="42" height="92" rx="4" className="diag-fill-cyan diag-cyan-s" strokeWidth="1.8" />
              <line x1="148" y1="22" x2="148" y2="218" className="diag-guide" strokeWidth="1.2" strokeDasharray="4 3" />
              {/* Faint B field arrows */}
              <line x1="66" y1="100" x2="94" y2="100" className="diag-emerald-s" strokeWidth="1.5" markerEnd={`url(#${arrowEmerald})`} />
              <line x1="202" y1="100" x2="230" y2="100" className="diag-emerald-s" strokeWidth="1.5" markerEnd={`url(#${arrowEmerald})`} />
              <text x="41" y="105" textAnchor="middle" fontSize="13" fontWeight="800" className="diag-rose-f">
                N
              </text>
              <text x="255" y="105" textAnchor="middle" fontSize="13" fontWeight="800" className="diag-cyan-f">
                S
              </text>
            </g>

            {/* STEP 2: Rotating Rectangular Armature ABCD & Rotation Arrow */}
            <g className={s2}>
              {/* Tilted Armature Polygon */}
              <polygon
                points="106,66 190,48 190,132 106,150"
                className="diag-fill-amber diag-amber-s"
                strokeWidth="2.4"
              />
              {/* Curved ω arrow at top */}
              <path
                d="M 124 34 A 24 10 0 1 1 172 34"
                fill="none"
                className="diag-indigo-s"
                strokeWidth="1.8"
                markerEnd={`url(#${arrowIndigo})`}
              />
            </g>

            {/* STEP 3: Twin Complete Slip Rings R1 & R2 + Carbon Brushes + Load */}
            <g className={s3}>
              {/* Lead wires from A & D through slip ring centres */}
              <line x1="126" y1="146" x2="126" y2="172" className="diag-ink-s" strokeWidth="1.8" />
              <line x1="170" y1="136" x2="170" y2="198" className="diag-ink-s" strokeWidth="1.8" />

              {/* Complete Slip Rings R1 & R2 */}
              <ellipse cx="148" cy="172" rx="22" ry="7" className="diag-fill-amber diag-amber-s" strokeWidth="2" />
              <ellipse cx="148" cy="198" rx="22" ry="7" className="diag-fill-amber diag-amber-s" strokeWidth="2" />

              {/* Stationary Carbon Brushes B1 & B2 */}
              <rect x="116" y="167" width="10" height="10" rx="1.5" className="diag-core" strokeWidth="1.4" />
              <rect x="170" y="193" width="10" height="10" rx="1.5" className="diag-core" strokeWidth="1.4" />

              {/* External Load Loop with Arrows */}
              <polyline points="116,172 90,172 90,230 228,230" fill="none" className="diag-cyan-s" strokeWidth="1.8" />
              <polyline points="180,198 272,198 272,230 256,230" fill="none" className="diag-cyan-s" strokeWidth="1.8" />
              <rect x="212" y="220" width="44" height="18" rx="4" className="diag-fill-emerald diag-emerald-s" strokeWidth="1.6" />

              {/* Current Arrows on Armature & Load */}
              <RayArrow x1={106} y1={150} x2={106} y2={66} t={0.5} cls="diag-rose-f" />
              <RayArrow x1={190} y1={48} x2={190} y2={132} t={0.5} cls="diag-rose-f" />
              <RayArrow x1={126} y1={230} x2={200} y2={230} t={0.52} cls="diag-cyan-f" />
            </g>

            {/* STEP 4: Labels + Inset e = e0 sin(ωt) Graph */}
            <g className={s4}>
              <text x="148" y="20" textAnchor="middle" fontSize="9.4" fontWeight="700" className="diag-indigo-f">
                ω (Rotation)
              </text>
              <text x="98" y="64" textAnchor="end" fontSize="9.2" fontWeight="700" className="diag-ink">
                B
              </text>
              <text x="197" y="47" fontSize="9.2" fontWeight="700" className="diag-ink">
                C
              </text>
              <text x="98" y="156" textAnchor="end" fontSize="9.2" fontWeight="700" className="diag-ink">
                A
              </text>
              <text x="197" y="138" fontSize="9.2" fontWeight="700" className="diag-ink">
                D
              </text>
              <text x="108" y="164" textAnchor="end" fontSize="8.8" fontWeight="700" className="diag-ink">
                B<Sub>1</Sub>
              </text>
              <text x="184" y="191" fontSize="8.8" fontWeight="700" className="diag-ink">
                B<Sub>2</Sub>
              </text>
              <text x="192" y="176" fontSize="8.6" fontWeight="700" className="diag-amber-f">
                Slip Rings R<Sub after=", R">1</Sub><Sub>2</Sub>
              </text>
              <text x="234" y="232.5" textAnchor="middle" fontSize="8.8" fontWeight="700" className="diag-emerald-f">
                Load R
              </text>

              {/* Inset Waveform Card */}
              <rect x="294" y="42" width="152" height="154" rx="10" className="diag-panel" strokeWidth="1.3" />
              <text x="370" y="62" textAnchor="middle" fontSize="9.4" fontWeight="700" className="diag-cyan-f">
                e = e<Sub after=" sin(ωt)">0</Sub>
              </text>
              <line x1="312" y1="68" x2="312" y2="178" className="diag-ink-s" strokeWidth="1.3" markerEnd={`url(#${arrowInk})`} />
              <line x1="306" y1="124" x2="438" y2="124" className="diag-ink-s" strokeWidth="1.3" markerEnd={`url(#${arrowInk})`} />
              <path
                d={sampleSine(312, 424, 124, 38, 1)}
                fill="none"
                className="diag-cyan-s diag-glow"
                strokeWidth="2.4"
                strokeLinecap="round"
              />
              {/* T/4, T/2, 3T/4, T ticks */}
              <line x1="340" y1="86" x2="340" y2="128" className="diag-guide" strokeWidth="1" strokeDasharray="3 3" />
              <line x1="396" y1="124" x2="396" y2="162" className="diag-guide" strokeWidth="1" strokeDasharray="3 3" />
              <text x="340" y="138" textAnchor="middle" fontSize="7.6" fontWeight="700" className="diag-muted">
                T/4
              </text>
              <text x="368" y="138" textAnchor="middle" fontSize="7.6" fontWeight="700" className="diag-muted">
                T/2
              </text>
              <text x="396" y="138" textAnchor="middle" fontSize="7.6" fontWeight="700" className="diag-muted">
                3T/4
              </text>
              <text x="424" y="138" textAnchor="middle" fontSize="7.6" fontWeight="700" className="diag-muted">
                T
              </text>
              <text x="307" y="90" textAnchor="end" fontSize="7.8" fontWeight="700" className="diag-rose-f">
                +e<Sub>0</Sub>
              </text>
              <text x="307" y="166" textAnchor="end" fontSize="7.8" fontWeight="700" className="diag-rose-f">
                −e<Sub>0</Sub>
              </text>
            </g>
          </g>
        );
      }

      /* ==================== PLATE 5: TRANSFORMER ==================== */
      case 'diag-tr-step-up':
      case 'diag-tr-step-down': {
        const isUp = variantId === 'diag-tr-step-up';
        const priTurns = isUp ? 4 : 9;
        const secTurns = isUp ? 9 : 4;
        return (
          <g>
            {/* STEP 1: Rectangular Hollow Laminated Soft-Iron Core */}
            <g className={s1}>
              <path
                d="M 146 42 H 314 V 206 H 146 Z M 182 78 V 170 H 278 V 78 Z"
                fillRule="evenodd"
                className="diag-core"
                strokeWidth="2"
              />
              {/* Lamination lines */}
              {[154, 162, 170, 286, 294, 302].map((xx) => (
                <line
                  key={xx}
                  x1={xx}
                  y1="44"
                  x2={xx}
                  y2="204"
                  className="diag-guide"
                  strokeWidth="0.9"
                  strokeDasharray="3 3"
                />
              ))}
            </g>

            {/* STEP 2: Wound Primary & Secondary Coils + AC Source + Load RL */}
            <g className={s2}>
              {/* Primary Source AC */}
              <circle cx="52" cy="124" r="16" className="diag-panel" strokeWidth="1.8" />
              <path d="M 44 124 Q 48 116 52 124 T 60 124" fill="none" className="diag-ink-s" strokeWidth="1.8" />
              <polyline points="52,108 52,72 152,72" fill="none" className="diag-ink-s" strokeWidth="1.8" />
              <polyline points="52,140 52,176 152,176" fill="none" className="diag-ink-s" strokeWidth="1.8" />

              {/* Primary Coil */}
              <path
                d={coilTurnsPath(146, 72, 176, priTurns, 12)}
                fill="none"
                className="diag-indigo-s"
                strokeWidth={isUp ? 2.8 : 1.9}
              />

              {/* Secondary Coil */}
              <path
                d={coilTurnsPath(314, 72, 176, secTurns, 12)}
                fill="none"
                className="diag-cyan-s"
                strokeWidth={isUp ? 1.9 : 2.8}
              />

              {/* Load Resistor RL */}
              <polyline points="308,72 406,72 406,102" fill="none" className="diag-ink-s" strokeWidth="1.8" />
              <polyline points="406,146 406,176 308,176" fill="none" className="diag-ink-s" strokeWidth="1.8" />
              <rect x="388" y="102" width="36" height="44" rx="5" className="diag-fill-emerald diag-emerald-s" strokeWidth="1.8" />
              <text x="406" y="127.5" textAnchor="middle" fontSize="9.6" fontWeight="700" className="diag-emerald-f">
                R<Sub>L</Sub>
              </text>
            </g>

            {/* STEP 3: Closed Dashed Core Magnetic Flux Loop */}
            <g className={s3}>
              <rect
                x="164"
                y="60"
                width="132"
                height="128"
                rx="8"
                fill="none"
                className="diag-amber-s diag-glow"
                strokeWidth="2"
                strokeDasharray="6 4"
              />
              <RayArrow x1={190} y1={60} x2={270} y2={60} t={0.5} cls="diag-amber-f" />
              <RayArrow x1={270} y1={188} x2={190} y2={188} t={0.5} cls="diag-amber-f" />
              <RayArrow x1={82} y1={72} x2={122} y2={72} t={0.5} cls="diag-indigo-f" />
              <RayArrow x1={336} y1={72} x2={376} y2={72} t={0.5} cls="diag-cyan-f" />
            </g>

            {/* STEP 4: Labels & Ratios */}
            <g className={s4}>
              <text x="52" y="160" textAnchor="middle" fontSize="9.4" fontWeight="700" className="diag-ink">
                AC Input (V<Sub>p</Sub>)
              </text>
              <text x="114" y="63" textAnchor="middle" fontSize="9.6" fontWeight="700" className="diag-indigo-f">
                I<Sub>p</Sub>
              </text>
              <text x="346" y="63" textAnchor="middle" fontSize="9.6" fontWeight="700" className="diag-cyan-f">
                I<Sub>s</Sub>
              </text>
              <text x="132" y="128" textAnchor="end" fontSize="9.6" fontWeight="700" className="diag-indigo-f">
                N<Sub>p</Sub>
              </text>
              <text x="328" y="128" fontSize="9.6" fontWeight="700" className="diag-cyan-f">
                N<Sub>s</Sub>
              </text>
              <text x="230" y="29" textAnchor="middle" fontSize="9.6" fontWeight="700" className="diag-amber-f">
                Alternating Flux Φ<Sub after=" in Laminated Soft-Iron Core">B</Sub>
              </text>
              <text x="230" y="236" textAnchor="middle" fontSize="9.6" fontWeight="700" className="diag-emerald-f">
                {isUp
                  ? 'Nₛ > Nₚ  ⇒  Voltage Steps Up (Vₛ > Vₚ), Current Drops (Iₛ < Iₚ)'
                  : 'Nₛ < Nₚ  ⇒  Voltage Steps Down (Vₛ < Vₚ), Current Rises (Iₛ > Iₚ)'}
              </text>
            </g>
          </g>
        );
      }

      /* ==================== PLATE 6: PRISM & SPHERICAL SURFACE ==================== */
      case 'diag-prism-refraction': {
        return (
          <g>
            {/* STEP 1: Equilateral Glass Prism ABC */}
            <g className={s1}>
              <polygon points="230,38 128,214 332,214" className="diag-slab" strokeWidth="2.2" />
              <text x="230" y="28" textAnchor="middle" fontSize="10.4" fontWeight="800" className="diag-ink">
                A
              </text>
              <text x="116" y="220" textAnchor="end" fontSize="10.4" fontWeight="800" className="diag-ink">
                B
              </text>
              <text x="344" y="220" fontSize="10.4" fontWeight="800" className="diag-ink">
                C
              </text>
            </g>

            {/* STEP 2: Perpendicular Normals & Solid Ray Path PQ -> QR -> RS */}
            <g className={s2}>
              {/* Dashed Normals meeting inside */}
              <line x1="118" y1="108" x2="218" y2="167" className="diag-guide" strokeWidth="1.4" strokeDasharray="4 3" />
              <line x1="344" y1="110" x2="242" y2="170" className="diag-guide" strokeWidth="1.4" strokeDasharray="4 3" />
              {/* Real Solid Rays PQ -> QR -> RS */}
              <line x1="68" y1="178" x2="172" y2="140" className="diag-amber-s" strokeWidth="2.4" />
              <line x1="172" y1="140" x2="290" y2="143" className="diag-cyan-s" strokeWidth="2.4" />
              <line x1="290" y1="143" x2="392" y2="188" className="diag-emerald-s" strokeWidth="2.4" />
              {/* Crisp Arrowheads on EVERY Segment */}
              <RayArrow x1={68} y1={178} x2={172} y2={140} t={0.54} cls="diag-amber-f" />
              <RayArrow x1={172} y1={140} x2={290} y2={143} t={0.5} cls="diag-cyan-f" />
              <RayArrow x1={290} y1={143} x2={392} y2={188} t={0.56} cls="diag-emerald-f" />
            </g>

            {/* STEP 3: Dashed Forward & Backward Extensions Intersecting at Angle δ */}
            <g className={s3}>
              {/* Forward extension of PQ past (231, 118) */}
              <line x1="172" y1="140" x2="282" y2="100" className="diag-amber-s" strokeWidth="1.6" strokeDasharray="5 4" />
              {/* Backward extension of SR to intersection (231, 118) */}
              <line x1="290" y1="143" x2="220" y2="112" className="diag-emerald-s" strokeWidth="1.6" strokeDasharray="5 4" />
              {/* Angle δ arc highlight */}
              <path d="M 248 112 A 18 18 0 0 1 247 125" fill="none" className="diag-rose-s diag-glow" strokeWidth="2.2" />
              <circle cx="231" cy="118" r="2.6" className="diag-rose-f" />
            </g>

            {/* STEP 4: Clean Angle & Vertex Labels */}
            <g className={s4}>
              <text x="64" y="180" textAnchor="end" fontSize="9.4" fontWeight="700" className="diag-amber-f">
                P
              </text>
              <text x="163" y="138" textAnchor="end" fontSize="9.4" fontWeight="700" className="diag-ink">
                Q
              </text>
              <text x="299" y="141" fontSize="9.4" fontWeight="700" className="diag-ink">
                R
              </text>
              <text x="400" y="191" fontSize="9.4" fontWeight="700" className="diag-emerald-f">
                S
              </text>
              <text x="114" y="104" textAnchor="end" fontSize="8.8" fontWeight="700" className="diag-muted">
                N<Sub>1</Sub>
              </text>
              <text x="348" y="106" fontSize="8.8" fontWeight="700" className="diag-muted">
                N<Sub>2</Sub>
              </text>
              <text x="132" y="142" textAnchor="end" fontSize="9.4" fontWeight="700" className="diag-amber-f">
                i
              </text>
              <text x="196" y="149" fontSize="8.8" fontWeight="700" className="diag-cyan-f">
                r<Sub>1</Sub>
              </text>
              <text x="266" y="151" fontSize="8.8" fontWeight="700" className="diag-cyan-f">
                r<Sub>2</Sub>
              </text>
              <text x="330" y="145" fontSize="9.4" fontWeight="700" className="diag-emerald-f">
                e
              </text>
              <text x="255" y="121" fontSize="10.2" fontWeight="800" className="diag-rose-f">
                δ
              </text>
              <text x="230" y="242" textAnchor="middle" fontSize="9.4" fontWeight="700" className="diag-ink">
                r<Sub after=" + r">1</Sub><Sub after=" = A   •   i + e = A + δ">2</Sub>
              </text>
            </g>
          </g>
        );
      }

      case 'diag-spherical-surface': {
        return (
          <g>
            {/* STEP 1: Principal Axis & Convex Boundary (n1 | n2) + Pole P + Centre C */}
            <g className={s1}>
              {/* Denser Medium Glass Shade Right of Arc */}
              <path d="M 192 48 A 104 104 0 0 0 192 228 L 430 228 L 430 48 Z" className="diag-slab" strokeWidth="0" />
              <path d="M 192 48 A 104 104 0 0 0 192 228" fill="none" className="diag-cyan-s" strokeWidth="2.4" />
              <line x1="22" y1="138" x2="436" y2="138" className="diag-guide" strokeWidth="1.2" strokeDasharray="5 3" />
              <circle cx="158" cy="138" r="3" className="diag-ink" />
              <circle cx="262" cy="138" r="3.4" className="diag-indigo-f" />
            </g>

            {/* STEP 2: Point Object O, Incident Ray OM, & Dashed Normal CMN */}
            <g className={s2}>
              <circle cx="58" cy="138" r="4" className="diag-rose-f" />
              {/* Incident Ray O -> M(182,71) */}
              <line x1="58" y1="138" x2="182" y2="71" className="diag-amber-s" strokeWidth="2.2" />
              <RayArrow x1={58} y1={138} x2={182} y2={71} t={0.5} cls="diag-amber-f" />
              {/* Dashed Normal through C(262,138) & M(182,71) extended to N(142,38) */}
              <line x1="262" y1="138" x2="142" y2="38" className="diag-indigo-s" strokeWidth="1.6" strokeDasharray="5 3" />
            </g>

            {/* STEP 3: Refracted Ray MI (bending toward normal) & Drop NM */}
            <g className={s3}>
              <line x1="182" y1="71" x2="394" y2="138" className="diag-emerald-s diag-glow" strokeWidth="2.3" />
              <RayArrow x1={182} y1={71} x2={394} y2={138} t={0.52} cls="diag-emerald-f" />
              <circle cx="394" cy="138" r="4" className="diag-emerald-f" />
              {/* Vertical height drop from M */}
              <line x1="182" y1="71" x2="182" y2="138" className="diag-guide" strokeWidth="1.1" strokeDasharray="3 3" />
            </g>

            {/* STEP 4: Angles α, β, γ, i, r & Distances u, v, R */}
            <g className={s4}>
              <text x="58" y="155" textAnchor="middle" fontSize="9.8" fontWeight="800" className="diag-rose-f">
                O
              </text>
              <text x="150" y="153" textAnchor="end" fontSize="9.2" fontWeight="700" className="diag-ink">
                P
              </text>
              <text x="262" y="154" textAnchor="middle" fontSize="9.8" fontWeight="800" className="diag-indigo-f">
                C
              </text>
              <text x="394" y="155" textAnchor="middle" fontSize="9.8" fontWeight="800" className="diag-emerald-f">
                I
              </text>
              <text x="184" y="61" fontSize="9.4" fontWeight="700" className="diag-ink">
                M
              </text>
              <text x="136" y="34" textAnchor="end" fontSize="9.2" fontWeight="700" className="diag-indigo-f">
                N
              </text>
              <text x="86" y="133" fontSize="8.8" fontWeight="700" className="diag-amber-f">
                α
              </text>
              <text x="348" y="133" fontSize="8.8" fontWeight="700" className="diag-emerald-f">
                β
              </text>
              <text x="238" y="133" fontSize="8.8" fontWeight="700" className="diag-indigo-f">
                γ
              </text>
              <text x="151" y="75" textAnchor="end" fontSize="8.8" fontWeight="700" className="diag-amber-f">
                i
              </text>
              <text x="220" y="96" fontSize="8.8" fontWeight="700" className="diag-emerald-f">
                r
              </text>
              <text x="84" y="34" textAnchor="middle" fontSize="9.2" fontWeight="700" className="diag-muted">
                Rarer (n<Sub>1</Sub>)
              </text>
              <text x="358" y="34" textAnchor="middle" fontSize="9.2" fontWeight="700" className="diag-cyan-f">
                Denser (n<Sub>2</Sub>)
              </text>
              <text x="230" y="246" textAnchor="middle" fontSize="9.4" fontWeight="700" className="diag-ink">
                u = PO (−), v = PI (+), R = PC (+)   ⇒   n<Sub after="/v − n">2</Sub><Sub after="/u = (n">1</Sub><Sub after=" − n">2</Sub><Sub after=")/R">1</Sub>
              </text>
            </g>
          </g>
        );
      }

      /* ==================== PLATE 7: COMPOUND MICROSCOPE ==================== */
      case 'diag-micro-near': {
        return (
          <g>
            {/* STEP 1: Axis + Small Objective Lo(152) + Large Eyepiece Le(302) */}
            <g className={s1}>
              <line x1="18" y1="138" x2="442" y2="138" className="diag-guide" strokeWidth="1.2" strokeDasharray="5 3" />
              <path d={biconvexPath(152, 138, 12, 42)} className="diag-slab" strokeWidth="1.8" />
              <path d={biconvexPath(302, 138, 16, 74)} className="diag-slab" strokeWidth="2" />
              {/* Focus Dots */}
              <circle cx="126" cy="138" r="2.6" className="diag-indigo-f" />
              <circle cx="178" cy="138" r="2.6" className="diag-indigo-f" />
              <circle cx="194" cy="138" r="2.6" className="diag-cyan-f" />
              <circle cx="410" cy="138" r="2.6" className="diag-cyan-f" />
            </g>

            {/* STEP 2: Object AB & Intermediate Real Inverted Image A'B' at x=230 */}
            <g className={s2}>
              {/* Small Object AB */}
              <line x1="113" y1="138" x2="113" y2="124" className="diag-amber-s" strokeWidth="2.4" markerEnd={`url(#${arrowAmber})`} />
              {/* Primary Rays B(113,124) -> A'B'(230,166) */}
              <polyline points="113,124 152,124 230,166" fill="none" className="diag-amber-s" strokeWidth="1.7" />
              <line x1="113" y1="124" x2="230" y2="166" className="diag-amber-s" strokeWidth="1.7" />
              <RayArrow x1={113} y1={124} x2={152} y2={124} t={0.5} cls="diag-amber-f" size={4.4} />
              <RayArrow x1={152} y1={124} x2={230} y2={166} t={0.62} cls="diag-amber-f" size={4.6} />
              <RayArrow x1={113} y1={124} x2={230} y2={166} t={0.68} cls="diag-amber-f" size={4.6} />
              {/* Real inverted A'B' inside Fe(194) */}
              <line x1="230" y1="138" x2="230" y2="166" className="diag-rose-s" strokeWidth="2.4" markerEnd={`url(#${arrowRose})`} />
            </g>

            {/* STEP 3: Diverging Eyepiece Rays & Dashed Virtual Image A''B'' at x=86 */}
            <g className={s3}>
              {/* Ray 1 through Le(302) -> F_e'(410) */}
              <polyline points="230,166 302,166 392,142.7" fill="none" className="diag-cyan-s" strokeWidth="1.9" />
              <RayArrow x1={230} y1={166} x2={302} y2={166} t={0.5} cls="diag-cyan-f" size={4.6} />
              <RayArrow x1={302} y1={166} x2={392} y2={142.7} t={0.56} cls="diag-cyan-f" size={4.8} />
              {/* Ray 2 via optical centre Oe(302,138) */}
              <line x1="230" y1="166" x2="392" y2="103" className="diag-cyan-s" strokeWidth="1.9" />
              <RayArrow x1={302} y1={138} x2={392} y2={103} t={0.56} cls="diag-cyan-f" size={4.8} />
              {/* STRICTLY DASHED Backward Virtual Extensions Meeting Exactly at B''(86,222) */}
              <line x1="302" y1="166" x2="86" y2="222" className="diag-indigo-s" strokeWidth="1.5" strokeDasharray="5 4" />
              <line x1="230" y1="166" x2="86" y2="222" className="diag-indigo-s" strokeWidth="1.5" strokeDasharray="5 4" />
              {/* Final Magnified Virtual Inverted Image A''B'' */}
              <line x1="86" y1="138" x2="86" y2="222" className="diag-indigo-s diag-glow" strokeWidth="2.6" markerEnd={`url(#${arrowIndigo})`} />
              <EyeIcon x={408} y={120} />
            </g>

            {/* STEP 4: Labels & Distance Brackets */}
            <g className={s4}>
              <text x="152" y="88" textAnchor="middle" fontSize="9.4" fontWeight="700" className="diag-ink">
                Objective L<Sub>o</Sub>
              </text>
              <text x="302" y="56" textAnchor="middle" fontSize="9.4" fontWeight="700" className="diag-ink">
                Eyepiece L<Sub>e</Sub>
              </text>
              <text x="113" y="117" textAnchor="middle" fontSize="8.8" fontWeight="700" className="diag-amber-f">
                B
              </text>
              <text x="113" y="150" textAnchor="middle" fontSize="8.8" fontWeight="700" className="diag-amber-f">
                A
              </text>
              <text x="126" y="150" textAnchor="middle" fontSize="8.2" fontWeight="700" className="diag-indigo-f">
                F<Sub>o</Sub>
              </text>
              <text x="194" y="131" textAnchor="middle" fontSize="8.2" fontWeight="700" className="diag-cyan-f">
                F<Sub>e</Sub>
              </text>
              <text x="230" y="131" textAnchor="middle" fontSize="8.8" fontWeight="700" className="diag-rose-f">
                A′
              </text>
              <text x="236" y="177" fontSize="8.8" fontWeight="700" className="diag-rose-f">
                B′
              </text>
              <text x="86" y="130" textAnchor="middle" fontSize="9.2" fontWeight="800" className="diag-indigo-f">
                A′′
              </text>
              <text x="86" y="236" textAnchor="middle" fontSize="9.2" fontWeight="800" className="diag-indigo-f">
                B′′ (Image at D)
              </text>
              <text x="410" y="152" textAnchor="middle" fontSize="8.2" fontWeight="700" className="diag-cyan-f">
                F<Sub>e</Sub>′
              </text>
              <text x="275" y="131" fontSize="8.6" fontWeight="700" className="diag-cyan-f">
                β
              </text>
              {/* Distance Brackets along bottom/top */}
              <line x1="152" y1="226" x2="230" y2="226" className="diag-muted" strokeWidth="1" />
              <line x1="230" y1="226" x2="302" y2="226" className="diag-muted" strokeWidth="1" />
              <text x="191" y="242" textAnchor="middle" fontSize="8.6" fontWeight="700" className="diag-muted">
                v<Sub>o</Sub>
              </text>
              <text x="266" y="242" textAnchor="middle" fontSize="8.6" fontWeight="700" className="diag-muted">
                u<Sub after=" (< f">e</Sub><Sub after=")">e</Sub>
              </text>
              <text x="366" y="242" textAnchor="middle" fontSize="8.6" fontWeight="700" className="diag-indigo-f">
                Near Point D = 25 cm
              </text>
            </g>
          </g>
        );
      }

      case 'diag-micro-infinity': {
        return (
          <g>
            {/* STEP 1: Axis + Lo(152) + Le(310) */}
            <g className={s1}>
              <line x1="22" y1="138" x2="438" y2="138" className="diag-guide" strokeWidth="1.2" strokeDasharray="5 3" />
              <path d={biconvexPath(152, 138, 12, 42)} className="diag-slab" strokeWidth="1.8" />
              <path d={biconvexPath(310, 138, 16, 74)} className="diag-slab" strokeWidth="2" />
              <circle cx="126" cy="138" r="2.6" className="diag-indigo-f" />
              <circle cx="178" cy="138" r="2.6" className="diag-indigo-f" />
              <circle cx="230" cy="138" r="3.2" className="diag-rose-f" />
              <circle cx="390" cy="138" r="2.6" className="diag-cyan-f" />
            </g>

            {/* STEP 2: Object AB & Intermediate Image A'B' Precisely at Fe(230) */}
            <g className={s2}>
              <line x1="113" y1="138" x2="113" y2="124" className="diag-amber-s" strokeWidth="2.4" markerEnd={`url(#${arrowAmber})`} />
              <polyline points="113,124 152,124 230,166" fill="none" className="diag-amber-s" strokeWidth="1.7" />
              <line x1="113" y1="124" x2="230" y2="166" className="diag-amber-s" strokeWidth="1.7" />
              <RayArrow x1={113} y1={124} x2={152} y2={124} t={0.5} cls="diag-amber-f" size={4.4} />
              <RayArrow x1={152} y1={124} x2={230} y2={166} t={0.62} cls="diag-amber-f" size={4.6} />
              <RayArrow x1={113} y1={124} x2={230} y2={166} t={0.68} cls="diag-amber-f" size={4.6} />
              <line x1="230" y1="138" x2="230" y2="166" className="diag-rose-s" strokeWidth="2.4" markerEnd={`url(#${arrowRose})`} />
            </g>

            {/* STEP 3: Strictly Parallel Emergent Rays (To ∞) */}
            <g className={s3}>
              <polyline points="230,166 310,166 404,133" fill="none" className="diag-cyan-s diag-glow" strokeWidth="2" />
              <line x1="230" y1="166" x2="404" y2="105" className="diag-cyan-s diag-glow" strokeWidth="2" />
              <RayArrow x1={230} y1={166} x2={310} y2={166} t={0.5} cls="diag-cyan-f" size={4.6} />
              <RayArrow x1={310} y1={166} x2={404} y2={133} t={0.56} cls="diag-cyan-f" size={4.8} />
              <RayArrow x1={310} y1={138} x2={404} y2={105} t={0.56} cls="diag-cyan-f" size={4.8} />
              {/* Parallel dashed infinity guides */}
              <line x1="310" y1="166" x2="146" y2="223.4" className="diag-indigo-s" strokeWidth="1.4" strokeDasharray="5 4" />
              <line x1="230" y1="166" x2="88" y2="215.7" className="diag-indigo-s" strokeWidth="1.4" strokeDasharray="5 4" />
              <EyeIcon x={418} y={118} />
            </g>

            {/* STEP 4: Labels */}
            <g className={s4}>
              <text x="152" y="88" textAnchor="middle" fontSize="9.4" fontWeight="700" className="diag-ink">
                Objective L<Sub>o</Sub>
              </text>
              <text x="310" y="56" textAnchor="middle" fontSize="9.4" fontWeight="700" className="diag-ink">
                Eyepiece L<Sub>e</Sub>
              </text>
              <text x="113" y="116" textAnchor="middle" fontSize="8.8" fontWeight="700" className="diag-amber-f">
                B
              </text>
              <text x="113" y="150" textAnchor="middle" fontSize="8.8" fontWeight="700" className="diag-amber-f">
                A
              </text>
              <text x="230" y="129" textAnchor="middle" fontSize="8.6" fontWeight="700" className="diag-rose-f">
                A′ at F<Sub>e</Sub>
              </text>
              <text x="236" y="177" fontSize="8.8" fontWeight="700" className="diag-rose-f">
                B′
              </text>
              <text x="390" y="152" textAnchor="middle" fontSize="8.2" fontWeight="700" className="diag-cyan-f">
                F<Sub>e</Sub>′
              </text>
              <text x="120" y="238" textAnchor="middle" fontSize="9" fontWeight="700" className="diag-indigo-f">
                Parallel Rays → Virtual Image at ∞ (Relaxed Eye)
              </text>
              <text x="372" y="86" fontSize="9" fontWeight="700" className="diag-cyan-f">
                Parallel Exit
              </text>
            </g>
          </g>
        );
      }

      /* ==================== PLATE 8: ASTRONOMICAL TELESCOPE ==================== */
      case 'diag-tele-normal': {
        return (
          <g>
            {/* STEP 1: Large Lo(110) + Small Le(334) + Shared Focus Fo≡Fe(274) */}
            <g className={s1}>
              <line x1="18" y1="138" x2="442" y2="138" className="diag-guide" strokeWidth="1.2" strokeDasharray="5 3" />
              <path d={biconvexPath(110, 138, 16, 76)} className="diag-slab" strokeWidth="2" />
              <path d={biconvexPath(334, 138, 11, 42)} className="diag-slab" strokeWidth="1.8" />
              <circle cx="274" cy="138" r="3" className="diag-rose-f" />
              <circle cx="394" cy="138" r="2.5" className="diag-cyan-f" />
            </g>

            {/* STEP 2: Parallel Incoming Rays From ∞ Converging at B'(274,156) */}
            <g className={s2}>
              <polyline points="22,92 110,102 274,156" fill="none" className="diag-amber-s" strokeWidth="1.8" />
              <line x1="22" y1="128" x2="274" y2="156" className="diag-amber-s" strokeWidth="1.8" />
              <polyline points="22,164 110,174 274,156" fill="none" className="diag-amber-s" strokeWidth="1.8" />
              <RayArrow x1={22} y1={92} x2={110} y2={102} t={0.5} cls="diag-amber-f" size={4.5} />
              <RayArrow x1={22} y1={128} x2={110} y2={138} t={0.5} cls="diag-amber-f" size={4.5} />
              <RayArrow x1={22} y1={164} x2={110} y2={174} t={0.5} cls="diag-amber-f" size={4.5} />
              <RayArrow x1={110} y1={102} x2={274} y2={156} t={0.55} cls="diag-amber-f" size={4.6} />
              <RayArrow x1={110} y1={174} x2={274} y2={156} t={0.55} cls="diag-amber-f" size={4.6} />
              {/* Real Inverted Image A'B' at Fo≡Fe */}
              <line x1="274" y1="138" x2="274" y2="156" className="diag-rose-s" strokeWidth="2.4" markerEnd={`url(#${arrowRose})`} />
            </g>

            {/* STEP 3: Parallel Emergent Rays at Angle β + Dashed Guides */}
            <g className={s3}>
              <polyline points="274,156 334,156 404,135" fill="none" className="diag-cyan-s diag-glow" strokeWidth="1.9" />
              <line x1="274" y1="156" x2="404" y2="117" className="diag-cyan-s diag-glow" strokeWidth="1.9" />
              <RayArrow x1={334} y1={156} x2={404} y2={135} t={0.54} cls="diag-cyan-f" size={4.8} />
              <RayArrow x1={334} y1={138} x2={404} y2={117} t={0.54} cls="diag-cyan-f" size={4.8} />
              <line x1="334" y1="156" x2="178" y2="202.8" className="diag-indigo-s" strokeWidth="1.4" strokeDasharray="5 4" />
              <line x1="274" y1="156" x2="148" y2="193.8" className="diag-indigo-s" strokeWidth="1.4" strokeDasharray="5 4" />
              <EyeIcon x={418} y={124} />
            </g>

            {/* STEP 4: Tube Length L = fo + fe & Labels */}
            <g className={s4}>
              <text x="110" y="54" textAnchor="middle" fontSize="9.4" fontWeight="700" className="diag-ink">
                Large Objective L<Sub>o</Sub>
              </text>
              <text x="334" y="88" textAnchor="middle" fontSize="9.4" fontWeight="700" className="diag-ink">
                Eyepiece L<Sub>e</Sub>
              </text>
              <text x="28" y="82" fontSize="8.8" fontWeight="700" className="diag-amber-f">
                Rays from ∞
              </text>
              <text x="72" y="131" fontSize="8.8" fontWeight="700" className="diag-amber-f">
                α
              </text>
              <text x="148" y="149" fontSize="8.8" fontWeight="700" className="diag-amber-f">
                α
              </text>
              <text x="306" y="133" fontSize="8.8" fontWeight="700" className="diag-cyan-f">
                β
              </text>
              <text x="274" y="129" textAnchor="middle" fontSize="8.6" fontWeight="700" className="diag-rose-f">
                F<Sub after=" ≡ F">o</Sub><Sub after=" (A′)">e</Sub>
              </text>
              <text x="274" y="169" textAnchor="middle" fontSize="8.6" fontWeight="700" className="diag-rose-f">
                B′
              </text>
              <text x="394" y="152" textAnchor="middle" fontSize="8.2" fontWeight="700" className="diag-cyan-f">
                F<Sub>e</Sub>′
              </text>
              {/* Tube Length Bracket */}
              <line x1="110" y1="226" x2="274" y2="226" className="diag-ink-s" strokeWidth="1.2" />
              <line x1="274" y1="226" x2="334" y2="226" className="diag-cyan-s" strokeWidth="1.2" />
              <text x="192" y="242" textAnchor="middle" fontSize="9" fontWeight="700" className="diag-ink">
                f<Sub>o</Sub>
              </text>
              <text x="304" y="242" textAnchor="middle" fontSize="9" fontWeight="700" className="diag-cyan-f">
                f<Sub>e</Sub>
              </text>
              <text x="392" y="242" textAnchor="middle" fontSize="9" fontWeight="700" className="diag-emerald-f">
                L = f<Sub after=" + f">o</Sub><Sub>e</Sub>
              </text>
            </g>
          </g>
        );
      }

      case 'diag-tele-near': {
        return (
          <g>
            {/* STEP 1: Large Lo(110) & Closer Small Le(322) so Fo(274) is inside Fe(250) */}
            <g className={s1}>
              <line x1="18" y1="138" x2="442" y2="138" className="diag-guide" strokeWidth="1.2" strokeDasharray="5 3" />
              <path d={biconvexPath(110, 138, 16, 76)} className="diag-slab" strokeWidth="2" />
              <path d={biconvexPath(322, 138, 11, 46)} className="diag-slab" strokeWidth="1.8" />
              <circle cx="250" cy="138" r="2.8" className="diag-cyan-f" />
              <circle cx="274" cy="138" r="2.8" className="diag-rose-f" />
              <circle cx="394" cy="138" r="2.5" className="diag-cyan-f" />
            </g>

            {/* STEP 2: Distant Parallel Beam -> Real A'B' at Fo(274), Strictly Inside Fe(250) */}
            <g className={s2}>
              <polyline points="22,92 110,102 274,156" fill="none" className="diag-amber-s" strokeWidth="1.8" />
              <line x1="22" y1="128" x2="274" y2="156" className="diag-amber-s" strokeWidth="1.8" />
              <polyline points="22,164 110,174 274,156" fill="none" className="diag-amber-s" strokeWidth="1.8" />
              <RayArrow x1={22} y1={92} x2={110} y2={102} t={0.5} cls="diag-amber-f" size={4.5} />
              <RayArrow x1={22} y1={164} x2={110} y2={174} t={0.5} cls="diag-amber-f" size={4.5} />
              <RayArrow x1={110} y1={102} x2={274} y2={156} t={0.55} cls="diag-amber-f" size={4.6} />
              <line x1="274" y1="138" x2="274" y2="156" className="diag-rose-s" strokeWidth="2.4" markerEnd={`url(#${arrowRose})`} />
            </g>

            {/* STEP 3: Diverging Exit Rays & Dashed Backward Virtual Extensions to A''B''(178,192) */}
            <g className={s3}>
              <polyline points="274,156 322,156 398,137" fill="none" className="diag-cyan-s" strokeWidth="1.9" />
              <line x1="274" y1="156" x2="398" y2="109.5" className="diag-cyan-s" strokeWidth="1.9" />
              <RayArrow x1={322} y1={156} x2={398} y2={137} t={0.55} cls="diag-cyan-f" size={4.8} />
              <RayArrow x1={322} y1={138} x2={398} y2={109.5} t={0.55} cls="diag-cyan-f" size={4.8} />
              {/* STRICTLY DASHED Virtual Extensions -> Virtual Image at (178, 192) */}
              <line x1="322" y1="156" x2="178" y2="192" className="diag-indigo-s" strokeWidth="1.5" strokeDasharray="5 4" />
              <line x1="274" y1="156" x2="178" y2="192" className="diag-indigo-s" strokeWidth="1.5" strokeDasharray="5 4" />
              <line x1="178" y1="138" x2="178" y2="192" className="diag-indigo-s diag-glow" strokeWidth="2.6" markerEnd={`url(#${arrowIndigo})`} />
              <EyeIcon x={414} y={122} />
            </g>

            {/* STEP 4: Labels */}
            <g className={s4}>
              <text x="110" y="54" textAnchor="middle" fontSize="9.4" fontWeight="700" className="diag-ink">
                Objective L<Sub>o</Sub>
              </text>
              <text x="322" y="84" textAnchor="middle" fontSize="9.4" fontWeight="700" className="diag-ink">
                Eyepiece L<Sub>e</Sub>
              </text>
              <text x="247" y="131" textAnchor="middle" fontSize="8.4" fontWeight="700" className="diag-cyan-f">
                F<Sub>e</Sub>
              </text>
              <text x="276" y="131" fontSize="8.4" fontWeight="700" className="diag-rose-f">
                F<Sub after=" (A′)">o</Sub>
              </text>
              <text x="278" y="168" fontSize="8.6" fontWeight="700" className="diag-rose-f">
                B′
              </text>
              <text x="178" y="131" textAnchor="middle" fontSize="9" fontWeight="800" className="diag-indigo-f">
                A′′
              </text>
              <text x="178" y="208" textAnchor="middle" fontSize="9.2" fontWeight="800" className="diag-indigo-f">
                B′′ (At D)
              </text>
              <text x="394" y="152" textAnchor="middle" fontSize="8.2" fontWeight="700" className="diag-cyan-f">
                F<Sub>e</Sub>′
              </text>
              <text x="258" y="242" textAnchor="middle" fontSize="9" fontWeight="700" className="diag-emerald-f">
                Tube Length L = f<Sub after=" + u">o</Sub><Sub after="   (u">e</Sub><Sub after=" < f">e</Sub><Sub after=")">e</Sub>
              </text>
            </g>
          </g>
        );
      }

      case 'diag-tele-cassegrain': {
        return (
          <g>
            {/* STEP 1: Concave Paraboloidal Primary Mirror with Central Aperture Hole */}
            <g className={s1}>
              <line x1="24" y1="134" x2="432" y2="134" className="diag-guide" strokeWidth="1.1" strokeDasharray="5 3" />
              {/* Top & Bottom Concave Mirror Segments leaving central aperture y=114..154 */}
              <path
                d="M 328 46 Q 346 80 350 114"
                fill="none"
                className="diag-cyan-s diag-glow"
                strokeWidth="4.4"
                strokeLinecap="round"
              />
              <path
                d="M 328 222 Q 346 188 350 154"
                fill="none"
                className="diag-cyan-s diag-glow"
                strokeWidth="4.4"
                strokeLinecap="round"
              />
              {/* Subtle backing hatching */}
              <path d="M 332 46 Q 350 80 354 114" fill="none" className="diag-guide" strokeWidth="1.4" strokeDasharray="3 2" />
              <path d="M 332 222 Q 350 188 354 154" fill="none" className="diag-guide" strokeWidth="1.4" strokeDasharray="3 2" />
            </g>

            {/* STEP 2: Convex Secondary Mirror + Eyepiece E */}
            <g className={s2}>
              {/* Small Convex Secondary facing right toward primary */}
              <path
                d="M 164 102 Q 178 134 164 166"
                fill="none"
                className="diag-amber-s diag-glow"
                strokeWidth="3.8"
                strokeLinecap="round"
              />
              {/* Eyepiece behind hole */}
              <path d={biconvexPath(398, 134, 9, 24)} className="diag-slab" strokeWidth="1.8" />
              <circle cx="378" cy="134" r="3" className="diag-emerald-f" />
            </g>

            {/* STEP 3: Double Reflection Rays with Arrowheads on ALL 6 Segments */}
            <g className={s3}>
              {/* Upper Ray: Incoming -> Primary(340,68) -> Secondary(171,114) -> Hole -> Focus F(378,134) -> E */}
              <polyline points="42,68 340,68 171,114 378,134 416,129" fill="none" className="diag-indigo-s" strokeWidth="1.9" />
              <RayArrow x1={42} y1={68} x2={340} y2={68} t={0.48} cls="diag-indigo-f" />
              <RayArrow x1={340} y1={68} x2={171} y2={114} t={0.5} cls="diag-indigo-f" />
              <RayArrow x1={171} y1={114} x2={378} y2={134} t={0.54} cls="diag-indigo-f" />
              {/* Lower Ray: Symmetric */}
              <polyline points="42,200 340,200 171,154 378,134 416,139" fill="none" className="diag-indigo-s" strokeWidth="1.9" />
              <RayArrow x1={42} y1={200} x2={340} y2={200} t={0.48} cls="diag-indigo-f" />
              <RayArrow x1={340} y1={200} x2={171} y2={154} t={0.5} cls="diag-indigo-f" />
              <RayArrow x1={171} y1={154} x2={378} y2={134} t={0.54} cls="diag-indigo-f" />
              <EyeIcon x={428} y={134} />
            </g>

            {/* STEP 4: Labels */}
            <g className={s4}>
              <text x="88" y="56" fontSize="9" fontWeight="700" className="diag-indigo-f">
                Incoming Parallel Star Rays
              </text>
              <text x="160" y="94" textAnchor="end" fontSize="9.2" fontWeight="700" className="diag-amber-f">
                Convex Secondary
              </text>
              <text x="332" y="34" textAnchor="middle" fontSize="9.2" fontWeight="700" className="diag-cyan-f">
                Parabolic Primary Mirror
              </text>
              <text x="378" y="156" textAnchor="middle" fontSize="8.8" fontWeight="700" className="diag-emerald-f">
                F
              </text>
              <text x="398" y="103" textAnchor="middle" fontSize="9.2" fontWeight="700" className="diag-ink">
                Eyepiece E
              </text>
              <text x="230" y="244" textAnchor="middle" fontSize="9.2" fontWeight="700" className="diag-emerald-f">
                Zero Chromatic Aberration • Reduced Spherical Aberration
              </text>
            </g>
          </g>
        );
      }

      /* ==================== PLATE 9: P-N JUNCTION RECTIFIERS ==================== */
      case 'diag-rect-full-pos':
        return renderRectifierScene('full-pos');
      case 'diag-rect-full-neg':
        return renderRectifierScene('full-neg');
      case 'diag-rect-half-wave':
        return renderRectifierScene('half');

      /* ==================== PLATE 10: CLASS X CONCAVE MIRROR (6 CASES) ==================== */
      case 'diag-x-cm-inf':
      case 'diag-x-cm-beyond-c':
      case 'diag-x-cm-at-c':
      case 'diag-x-cm-cf':
      case 'diag-x-cm-at-f':
      case 'diag-x-cm-pf':
        return renderConcaveMirrorCase(variantId);

      /* ==================== PLATE 11: CLASS X CONVEX LENS (6 CASES) ==================== */
      case 'diag-x-cl-inf':
      case 'diag-x-cl-beyond-2f':
      case 'diag-x-cl-at-2f':
      case 'diag-x-cl-f1-2f1':
      case 'diag-x-cl-at-f1':
      case 'diag-x-cl-f1-o':
        return renderConvexLensCase(variantId);

      /* ==================== PLATE 12: DIVERGING OPTICS & GLASS SLAB ==================== */
      case 'diag-x-convex-mirror': {
        return (
          <g>
            {/* STEP 1: Axis, Convex Mirror(276) & Virtual F(344), C(412) Behind */}
            <g className={s1}>
              <line x1="20" y1="142" x2="438" y2="142" className="diag-guide" strokeWidth="1.2" strokeDasharray="5 3" />
              <MirrorWithHatch poleX={276} cy={142} halfH={68} type="convex" />
              <circle cx="276" cy="142" r="2.8" className="diag-ink" />
              <circle cx="344" cy="142" r="3" className="diag-indigo-f" />
              <circle cx="412" cy="142" r="3" className="diag-rose-f" />
              <text x="272" y="156" textAnchor="end" fontSize="9" fontWeight="700" className="diag-ink">
                P
              </text>
              <text x="344" y="157" textAnchor="middle" fontSize="9" fontWeight="700" className="diag-indigo-f">
                F
              </text>
              <text x="412" y="157" textAnchor="middle" fontSize="9" fontWeight="700" className="diag-rose-f">
                C
              </text>
            </g>

            {/* STEP 2: Object AB(140) & Incident Rays */}
            <g className={s2}>
              <line x1="140" y1="142" x2="140" y2="94" className="diag-amber-s" strokeWidth="2.4" markerEnd={`url(#${arrowAmber})`} />
              <line x1="140" y1="94" x2="279" y2="94" className="diag-amber-s" strokeWidth="1.7" />
              <line x1="140" y1="94" x2="278" y2="118.3" className="diag-amber-s" strokeWidth="1.7" />
              <RayArrow x1={140} y1={94} x2={279} y2={94} t={0.5} cls="diag-amber-f" size={4.5} />
              <RayArrow x1={140} y1={94} x2={278} y2={118.3} t={0.48} cls="diag-amber-f" size={4.5} />
              <text x="140" y="155" textAnchor="middle" fontSize="8.8" fontWeight="700" className="diag-amber-f">
                A
              </text>
              <text x="140" y="86" textAnchor="middle" fontSize="8.8" fontWeight="700" className="diag-amber-f">
                B
              </text>
            </g>

            {/* STEP 3: Solid Diverging Reflected Rays + Dashed Virtual Guides to F, C */}
            <g className={s3}>
              <line x1="279" y1="94" x2="196" y2="32.7" className="diag-cyan-s" strokeWidth="1.8" />
              <RayArrow x1={279} y1={94} x2={196} y2={32.7} t={0.58} cls="diag-cyan-f" size={4.7} />
              <RayArrow x1={278} y1={118.3} x2={182} y2={101.4} t={0.48} cls="diag-cyan-f" size={4.6} />
              {/* Strictly Dashed Behind Mirror */}
              <line x1="279" y1="94" x2="344" y2="142" className="diag-indigo-s" strokeWidth="1.5" strokeDasharray="5 4" />
              <line x1="278" y1="118.3" x2="412" y2="142" className="diag-indigo-s" strokeWidth="1.5" strokeDasharray="5 4" />
            </g>

            {/* STEP 4: Virtual Erect Diminished A'B' Between P & F */}
            <g className={s4}>
              <line x1="321.5" y1="142" x2="321.5" y2="125.4" className="diag-indigo-s diag-glow" strokeWidth="2.5" strokeDasharray="4 2" markerEnd={`url(#${arrowIndigo})`} />
              <text x="321.5" y="156" textAnchor="middle" fontSize="8.4" fontWeight="700" className="diag-indigo-f">
                A′
              </text>
              <text x="321.5" y="117" textAnchor="middle" fontSize="8.4" fontWeight="700" className="diag-indigo-f">
                B′
              </text>
              <text x="230" y="238" textAnchor="middle" fontSize="9.4" fontWeight="700" className="diag-indigo-f">
                Virtual, Erect, Diminished Between P &amp; F (Vehicle Rear-View)
              </text>
            </g>
          </g>
        );
      }

      case 'diag-x-concave-lens': {
        return (
          <g>
            {/* STEP 1: Axis, Concave Lens(276) & Equal Marks */}
            <g className={s1}>
              <line x1="20" y1="142" x2="438" y2="142" className="diag-guide" strokeWidth="1.2" strokeDasharray="5 3" />
              <line x1="276" y1="62" x2="276" y2="222" className="diag-guide" strokeWidth="1" strokeDasharray="3 3" />
              <path d={biconcavePath(276, 142, 13, 76)} className="diag-slab" strokeWidth="2" />
              {[
                { xx: 140, lbl: '2F', sub: '1' },
                { xx: 208, lbl: 'F', sub: '1' },
                { xx: 276, lbl: 'O', sub: '' },
                { xx: 344, lbl: 'F', sub: '2' },
              ].map((pt, i) => (
                <g key={i}>
                  <circle cx={pt.xx} cy={142} r="2.7" className={pt.xx === 276 ? 'diag-ink' : 'diag-indigo-f'} />
                  <text
                    x={pt.xx === 276 ? pt.xx + 7 : pt.xx}
                    y={156}
                    textAnchor={pt.xx === 276 ? 'start' : 'middle'}
                    fontSize="8.6"
                    fontWeight="700"
                    className={pt.xx === 276 ? 'diag-ink diag-halo' : 'diag-indigo-f diag-halo'}
                  >
                    {pt.lbl}
                    {pt.sub ? <Sub>{pt.sub}</Sub> : null}
                  </text>
                </g>
              ))}
            </g>

            {/* STEP 2: Object AB(140) & Parallel + O Rays */}
            <g className={s2}>
              <line x1="140" y1="142" x2="140" y2="94" className="diag-amber-s" strokeWidth="2.4" markerEnd={`url(#${arrowAmber})`} />
              <line x1="140" y1="94" x2="276" y2="94" className="diag-amber-s" strokeWidth="1.7" />
              <line x1="140" y1="94" x2="276" y2="142" className="diag-amber-s" strokeWidth="1.7" />
              <RayArrow x1={140} y1={94} x2={276} y2={94} t={0.5} cls="diag-amber-f" size={4.5} />
              <RayArrow x1={140} y1={94} x2={276} y2={142} t={0.5} cls="diag-amber-f" size={4.5} />
              <text x="132" y="153" textAnchor="end" fontSize="8.6" fontWeight="700" className="diag-amber-f">
                A
              </text>
              <text x="132" y="94" textAnchor="end" fontSize="8.6" fontWeight="700" className="diag-amber-f">
                B
              </text>
            </g>

            {/* STEP 3: Diverging Right Rays & Dashed Backward Trace to F1(208) */}
            <g className={s3}>
              <line x1="276" y1="94" x2="378" y2="22" className="diag-cyan-s" strokeWidth="1.8" />
              <line x1="276" y1="142" x2="394" y2="183.6" className="diag-cyan-s" strokeWidth="1.8" />
              <RayArrow x1={276} y1={94} x2={378} y2={22} t={0.56} cls="diag-cyan-f" size={4.7} />
              <RayArrow x1={276} y1={142} x2={394} y2={183.6} t={0.56} cls="diag-cyan-f" size={4.7} />
              {/* Strictly Dashed Backward Extension to Left F1 */}
              <line x1="276" y1="94" x2="208" y2="142" className="diag-indigo-s" strokeWidth="1.5" strokeDasharray="5 4" />
            </g>

            {/* STEP 4: Tiny Erect Virtual A'B' Between O & F1 */}
            <g className={s4}>
              <line x1="230.7" y1="142" x2="230.7" y2="126" className="diag-indigo-s diag-glow" strokeWidth="2.4" strokeDasharray="4 2" markerEnd={`url(#${arrowIndigo})`} />
              <text x="230.7" y="156" textAnchor="middle" fontSize="8.2" fontWeight="700" className="diag-indigo-f">
                A′
              </text>
              <text x="225" y="121" textAnchor="end" fontSize="8.4" fontWeight="700" className="diag-indigo-f">
                B′
              </text>
              <text x="230" y="238" textAnchor="middle" fontSize="9.4" fontWeight="700" className="diag-indigo-f">
                Virtual, Erect, Diminished Between O &amp; F<Sub>1</Sub>
              </text>
            </g>
          </g>
        );
      }

      case 'diag-x-glass-slab': {
        return (
          <g>
            {/* STEP 1: Glass Slab PQRS & Entry Normal NN' */}
            <g className={s1}>
              <rect x="134" y="68" width="192" height="106" rx="4" className="diag-slab" strokeWidth="2" />
              <line x1="182" y1="32" x2="182" y2="122" className="diag-guide" strokeWidth="1.4" strokeDasharray="4 3" />
              <text x="126" y="66" textAnchor="end" fontSize="9.2" fontWeight="700" className="diag-ink">
                P
              </text>
              <text x="334" y="66" fontSize="9.2" fontWeight="700" className="diag-ink">
                Q
              </text>
              <text x="334" y="182" fontSize="9.2" fontWeight="700" className="diag-ink">
                R
              </text>
              <text x="126" y="182" textAnchor="end" fontSize="9.2" fontWeight="700" className="diag-ink">
                S
              </text>
            </g>

            {/* STEP 2: Oblique Incident Ray AO & Refracted OO' (r < i) */}
            <g className={s2}>
              <line x1="100" y1="22.9" x2="182" y2="68" className="diag-amber-s" strokeWidth="2.2" />
              <line x1="182" y1="68" x2="216" y2="174" className="diag-cyan-s" strokeWidth="2.2" />
              <RayArrow x1={100} y1={22.9} x2={182} y2={68} t={0.5} cls="diag-amber-f" />
              <RayArrow x1={182} y1={68} x2={216} y2={174} t={0.5} cls="diag-cyan-f" />
            </g>

            {/* STEP 3: Exit Normal MM', Parallel Emergent O'B & Dashed Continuation */}
            <g className={s3}>
              <line x1="216" y1="128" x2="216" y2="216" className="diag-guide" strokeWidth="1.4" strokeDasharray="4 3" />
              <line x1="216" y1="174" x2="316" y2="229" className="diag-emerald-s diag-glow" strokeWidth="2.2" />
              <RayArrow x1={216} y1={174} x2={316} y2={229} t={0.54} cls="diag-emerald-f" />
              {/* Strictly Dashed Original Path Extension */}
              <line x1="182" y1="68" x2="356" y2="163.7" className="diag-amber-s" strokeWidth="1.5" strokeDasharray="5 4" />
            </g>

            {/* STEP 4: Perpendicular Lateral Shift d & Angles i, r, e */}
            <g className={s4}>
              <line x1="292" y1="128.5" x2="255.1" y2="195.5" className="diag-rose-s" strokeWidth="1.8" markerStart={`url(#${arrowRose})`} markerEnd={`url(#${arrowRose})`} />
              <text x="284" y="170" fontSize="9.4" fontWeight="800" className="diag-rose-f diag-halo">
                d (Shift)
              </text>
              <text x="178" y="29" textAnchor="end" fontSize="8.8" fontWeight="700" className="diag-muted">
                N
              </text>
              <text x="220" y="216" fontSize="8.8" fontWeight="700" className="diag-muted">
                M′
              </text>
              <text x="95" y="26" textAnchor="end" fontSize="9" fontWeight="700" className="diag-amber-f">
                A
              </text>
              <text x="323" y="234" fontSize="9" fontWeight="700" className="diag-emerald-f">
                B
              </text>
              <text x="167" y="55" fontSize="8.8" fontWeight="700" className="diag-amber-f">
                ∠i
              </text>
              <text x="188" y="96" fontSize="8.8" fontWeight="700" className="diag-cyan-f">
                ∠r
              </text>
              <text x="225" y="198" fontSize="8.8" fontWeight="700" className="diag-emerald-f">
                ∠e
              </text>
              <text x="230" y="248" textAnchor="middle" fontSize="9.2" fontWeight="700" className="diag-emerald-f">
                Emergent Ray ∥ Original Incident Ray (∠e = ∠i)
              </text>
            </g>
          </g>
        );
      }

      /* ==================== PLATE 13: HUMAN EYE DEFECTS & CORRECTION ==================== */
      case 'diag-x-myopia-defect': {
        return (
          <g>
            {/* STEP 1: Eyeball, Crystalline Lens & Retina */}
            <g className={s1}>
              <line x1="22" y1="132" x2="424" y2="132" className="diag-guide" strokeWidth="1.1" strokeDasharray="4 3" />
              <circle cx="302" cy="132" r="66" className="diag-surface" strokeWidth="2.2" />
              <path d={biconvexPath(242, 132, 9, 28)} className="diag-slab" strokeWidth="1.8" />
            </g>
            {/* STEP 2: Parallel Distant Rays */}
            <g className={s2}>
              <line x1="48" y1="112" x2="242" y2="112" className="diag-amber-s" strokeWidth="2" />
              <line x1="48" y1="152" x2="242" y2="152" className="diag-amber-s" strokeWidth="2" />
              <RayArrow x1={48} y1={112} x2={242} y2={112} t={0.48} cls="diag-amber-f" />
              <RayArrow x1={48} y1={152} x2={242} y2={152} t={0.48} cls="diag-amber-f" />
            </g>
            {/* STEP 3: Early Crossing Inside Vitreous BEFORE Retina */}
            <g className={s3}>
              <line x1="242" y1="112" x2="365" y2="144.6" className="diag-rose-s diag-glow" strokeWidth="2" />
              <line x1="242" y1="152" x2="365" y2="119.4" className="diag-rose-s diag-glow" strokeWidth="2" />
              <RayArrow x1={242} y1={112} x2={318} y2={132} t={0.5} cls="diag-rose-f" size={4.5} />
              <RayArrow x1={242} y1={152} x2={318} y2={132} t={0.5} cls="diag-rose-f" size={4.5} />
              <circle cx="318" cy="132" r="4" className="diag-rose-f" />
            </g>
            {/* STEP 4: Labels */}
            <g className={s4}>
              <text x="116" y="101" textAnchor="middle" fontSize="9.2" fontWeight="700" className="diag-amber-f">
                Parallel Rays from ∞
              </text>
              <text x="318" y="160" textAnchor="middle" fontSize="8.8" fontWeight="700" className="diag-rose-f diag-halo">
                Focus Before Retina
              </text>
              <text x="378" y="136" fontSize="9.2" fontWeight="700" className="diag-ink">
                Retina
              </text>
              <text x="230" y="236" textAnchor="middle" fontSize="9.4" fontWeight="700" className="diag-rose-f">
                Myopia: Distant Image Blurs — Excessive Eye Power / Elongated Eyeball
              </text>
            </g>
          </g>
        );
      }

      case 'diag-x-myopia-corrected': {
        return (
          <g>
            {/* STEP 1: Concave Spectacle Lens(162) + Eyeball + Far Point O(72) */}
            <g className={s1}>
              <line x1="22" y1="132" x2="424" y2="132" className="diag-guide" strokeWidth="1.1" strokeDasharray="4 3" />
              <circle cx="302" cy="132" r="66" className="diag-surface" strokeWidth="2.2" />
              <path d={biconvexPath(242, 132, 9, 28)} className="diag-slab" strokeWidth="1.8" />
              <path d={biconcavePath(162, 132, 9, 34)} className="diag-slab" strokeWidth="2" />
              <circle cx="72" cy="132" r="3.6" className="diag-indigo-f" />
            </g>
            {/* STEP 2: Parallel Rays Pre-Diverged by Concave Lens */}
            <g className={s2}>
              <line x1="36" y1="118" x2="162" y2="118" className="diag-amber-s" strokeWidth="1.9" />
              <line x1="36" y1="146" x2="162" y2="146" className="diag-amber-s" strokeWidth="1.9" />
              <RayArrow x1={36} y1={118} x2={162} y2={118} t={0.48} cls="diag-amber-f" size={4.4} />
              <RayArrow x1={36} y1={146} x2={162} y2={146} t={0.48} cls="diag-amber-f" size={4.4} />
              {/* Diverged real rays reaching cornea eye lens (242, 105.6) & (242, 158.4) */}
              <line x1="162" y1="118" x2="242" y2="105.6" className="diag-cyan-s" strokeWidth="1.9" />
              <line x1="162" y1="146" x2="242" y2="158.4" className="diag-cyan-s" strokeWidth="1.9" />
              <RayArrow x1={162} y1={118} x2={242} y2={105.6} t={0.5} cls="diag-cyan-f" size={4.5} />
              <RayArrow x1={162} y1={146} x2={242} y2={158.4} t={0.5} cls="diag-cyan-f" size={4.5} />
            </g>
            {/* STEP 3: Dashed Origin From O(72) & Sharp Retina Convergence at (368,132) */}
            <g className={s3}>
              <line x1="72" y1="132" x2="162" y2="118" className="diag-indigo-s" strokeWidth="1.5" strokeDasharray="4 3" />
              <line x1="72" y1="132" x2="162" y2="146" className="diag-indigo-s" strokeWidth="1.5" strokeDasharray="4 3" />
              <line x1="242" y1="105.6" x2="367" y2="132" className="diag-emerald-s diag-glow" strokeWidth="2.1" />
              <line x1="242" y1="158.4" x2="367" y2="132" className="diag-emerald-s diag-glow" strokeWidth="2.1" />
              <RayArrow x1={242} y1={105.6} x2={367} y2={132} t={0.52} cls="diag-emerald-f" size={4.6} />
              <RayArrow x1={242} y1={158.4} x2={367} y2={132} t={0.52} cls="diag-emerald-f" size={4.6} />
              <circle cx="367" cy="132" r="4" className="diag-emerald-f" />
            </g>
            {/* STEP 4: Labels */}
            <g className={s4}>
              <text x="72" y="168" textAnchor="middle" fontSize="8.8" fontWeight="700" className="diag-indigo-f">
                Far Point O
              </text>
              <text x="162" y="88" textAnchor="middle" fontSize="9" fontWeight="700" className="diag-cyan-f">
                Concave Lens (P &lt; 0)
              </text>
              <text x="378" y="135" fontSize="9.2" fontWeight="700" className="diag-emerald-f">
                Retina
              </text>
              <text x="230" y="236" textAnchor="middle" fontSize="9.4" fontWeight="700" className="diag-emerald-f">
                Diverging Lens Shifts Virtual Image Back to O ⇒ Sharp Focus on Retina!
              </text>
            </g>
          </g>
        );
      }

      case 'diag-x-hyper-defect': {
        return (
          <g>
            {/* STEP 1: Shortened Eyeball, Eye Lens & Near Point N */}
            <g className={s1}>
              <line x1="24" y1="132" x2="438" y2="132" className="diag-guide" strokeWidth="1.1" strokeDasharray="4 3" />
              <ellipse cx="298" cy="132" rx="60" ry="64" className="diag-surface" strokeWidth="2.2" />
              <path d={biconvexPath(244, 132, 9, 28)} className="diag-slab" strokeWidth="1.8" />
              <circle cx="88" cy="132" r="4" className="diag-amber-f" />
            </g>
            {/* STEP 2: Diverging Rays From N(88,132) */}
            <g className={s2}>
              <line x1="88" y1="132" x2="244" y2="108" className="diag-amber-s" strokeWidth="1.9" />
              <line x1="88" y1="132" x2="244" y2="156" className="diag-amber-s" strokeWidth="1.9" />
              <RayArrow x1={88} y1={132} x2={244} y2={108} t={0.5} cls="diag-amber-f" size={4.5} />
              <RayArrow x1={88} y1={132} x2={244} y2={156} t={0.5} cls="diag-amber-f" size={4.5} />
            </g>
            {/* STEP 3: Real Rays to Back Wall + Dashed Meeting Behind Retina at (414,132) */}
            <g className={s3}>
              {/* Real inside eye wall (x=244..358 -> y=124, 140) */}
              <line x1="244" y1="108" x2="358" y2="124.1" className="diag-rose-s" strokeWidth="2" />
              <line x1="244" y1="156" x2="358" y2="139.9" className="diag-rose-s" strokeWidth="2" />
              <RayArrow x1={244} y1={108} x2={358} y2={124.1} t={0.52} cls="diag-rose-f" size={4.5} />
              <RayArrow x1={244} y1={156} x2={358} y2={139.9} t={0.52} cls="diag-rose-f" size={4.5} />
              {/* Strictly dashed behind retina */}
              <line x1="358" y1="124.1" x2="414" y2="132" className="diag-rose-s" strokeWidth="1.6" strokeDasharray="4 3" />
              <line x1="358" y1="139.9" x2="414" y2="132" className="diag-rose-s" strokeWidth="1.6" strokeDasharray="4 3" />
              <circle cx="414" cy="132" r="4" className="diag-rose-f" />
            </g>
            {/* STEP 4: Labels */}
            <g className={s4}>
              <text x="88" y="152" textAnchor="middle" fontSize="9" fontWeight="700" className="diag-amber-f">
                Near Point N (25 cm)
              </text>
              <text x="414" y="118" textAnchor="middle" fontSize="8.8" fontWeight="700" className="diag-rose-f">
                Behind Retina!
              </text>
              <text x="230" y="236" textAnchor="middle" fontSize="9.4" fontWeight="700" className="diag-rose-f">
                Hypermetropia: Near Reading Rays Focus Behind Retina
              </text>
            </g>
          </g>
        );
      }

      case 'diag-x-hyper-corrected': {
        return (
          <g>
            {/* STEP 1: Convex Lens(176), Eyeball, Normal N(102) & Receded N'(44) */}
            <g className={s1}>
              <line x1="20" y1="132" x2="424" y2="132" className="diag-guide" strokeWidth="1.1" strokeDasharray="4 3" />
              <ellipse cx="302" cy="132" rx="60" ry="64" className="diag-surface" strokeWidth="2.2" />
              <path d={biconvexPath(248, 132, 9, 28)} className="diag-slab" strokeWidth="1.8" />
              <path d={biconvexPath(176, 132, 9, 36)} className="diag-slab" strokeWidth="2" />
              <circle cx="102" cy="132" r="3.6" className="diag-amber-f" />
              <circle cx="44" cy="132" r="3.6" className="diag-indigo-f" />
            </g>
            {/* STEP 2: Diverging Rays From N(102) Hit Convex Lens */}
            <g className={s2}>
              <line x1="102" y1="132" x2="176" y2="114" className="diag-amber-s" strokeWidth="1.9" />
              <line x1="102" y1="132" x2="176" y2="150" className="diag-amber-s" strokeWidth="1.9" />
              <RayArrow x1={102} y1={132} x2={176} y2={114} t={0.5} cls="diag-amber-f" size={4.4} />
              <RayArrow x1={102} y1={132} x2={176} y2={150} t={0.5} cls="diag-amber-f" size={4.4} />
              {/* Pre-converged gentler rays reaching eye lens */}
              <line x1="176" y1="114" x2="248" y2="104.2" className="diag-cyan-s" strokeWidth="1.9" />
              <line x1="176" y1="150" x2="248" y2="159.8" className="diag-cyan-s" strokeWidth="1.9" />
              <RayArrow x1={176} y1={114} x2={248} y2={104.2} t={0.5} cls="diag-cyan-f" size={4.4} />
              <RayArrow x1={176} y1={150} x2={248} y2={159.8} t={0.5} cls="diag-cyan-f" size={4.4} />
            </g>
            {/* STEP 3: Dashed Origin at Receded N'(44) & Sharp Retina Convergence at (362,132) */}
            <g className={s3}>
              <line x1="44" y1="132" x2="176" y2="114" className="diag-indigo-s" strokeWidth="1.5" strokeDasharray="4 3" />
              <line x1="44" y1="132" x2="176" y2="150" className="diag-indigo-s" strokeWidth="1.5" strokeDasharray="4 3" />
              <line x1="248" y1="104.2" x2="362" y2="132" className="diag-emerald-s diag-glow" strokeWidth="2.1" />
              <line x1="248" y1="159.8" x2="362" y2="132" className="diag-emerald-s diag-glow" strokeWidth="2.1" />
              <RayArrow x1={248} y1={104.2} x2={362} y2={132} t={0.5} cls="diag-emerald-f" size={4.6} />
              <RayArrow x1={248} y1={159.8} x2={362} y2={132} t={0.5} cls="diag-emerald-f" size={4.6} />
              <circle cx="362" cy="132" r="4" className="diag-emerald-f" />
            </g>
            {/* STEP 4: Labels */}
            <g className={s4}>
              <text x="102" y="150" textAnchor="middle" fontSize="8.8" fontWeight="700" className="diag-amber-f">
                N (25 cm)
              </text>
              <text x="44" y="150" textAnchor="middle" fontSize="8.8" fontWeight="700" className="diag-indigo-f">
                N′
              </text>
              <text x="176" y="86" textAnchor="middle" fontSize="9" fontWeight="700" className="diag-cyan-f">
                Convex Lens (P &gt; 0)
              </text>
              <text x="374" y="135" fontSize="9.2" fontWeight="700" className="diag-emerald-f">
                Retina
              </text>
              <text x="230" y="236" textAnchor="middle" fontSize="9.4" fontWeight="700" className="diag-emerald-f">
                Converging Lens Forms Virtual N′ Further Back ⇒ Retina Focus!
              </text>
            </g>
          </g>
        );
      }

      /* ==================== PLATE 14: CLASS X PRISM, DISPERSION & RECOMBINATION ==================== */
      case 'diag-x-prism': {
        return (
          <g>
            {/* STEP 1: Upright Prism ABC */}
            <g className={s1}>
              <polygon points="230,38 128,214 332,214" className="diag-slab" strokeWidth="2.2" />
              <text x="230" y="28" textAnchor="middle" fontSize="10.4" fontWeight="800" className="diag-ink">
                A
              </text>
              <text x="116" y="220" textAnchor="end" fontSize="10.4" fontWeight="800" className="diag-ink">
                B
              </text>
              <text x="344" y="220" fontSize="10.4" fontWeight="800" className="diag-ink">
                C
              </text>
            </g>
            {/* STEP 2: Dashed Normals & Rays PE -> EF -> FS */}
            <g className={s2}>
              <line x1="118" y1="108" x2="218" y2="167" className="diag-guide" strokeWidth="1.4" strokeDasharray="4 3" />
              <line x1="344" y1="110" x2="242" y2="170" className="diag-guide" strokeWidth="1.4" strokeDasharray="4 3" />
              <line x1="68" y1="178" x2="172" y2="140" className="diag-amber-s" strokeWidth="2.4" />
              <line x1="172" y1="140" x2="290" y2="143" className="diag-cyan-s" strokeWidth="2.4" />
              <line x1="290" y1="143" x2="392" y2="188" className="diag-emerald-s" strokeWidth="2.4" />
              <RayArrow x1={68} y1={178} x2={172} y2={140} t={0.54} cls="diag-amber-f" />
              <RayArrow x1={172} y1={140} x2={290} y2={143} t={0.5} cls="diag-cyan-f" />
              <RayArrow x1={290} y1={143} x2={392} y2={188} t={0.56} cls="diag-emerald-f" />
            </g>
            {/* STEP 3: Dashed Forward/Backward Extensions at Angle D */}
            <g className={s3}>
              <line x1="172" y1="140" x2="282" y2="100" className="diag-amber-s" strokeWidth="1.6" strokeDasharray="5 4" />
              <line x1="290" y1="143" x2="220" y2="112" className="diag-emerald-s" strokeWidth="1.6" strokeDasharray="5 4" />
              <path d="M 248 112 A 18 18 0 0 1 247 125" fill="none" className="diag-rose-s diag-glow" strokeWidth="2.2" />
              <circle cx="231" cy="118" r="2.6" className="diag-rose-f" />
            </g>
            {/* STEP 4: Class X Labels (P, E, F, S, ∠D) */}
            <g className={s4}>
              <text x="64" y="180" textAnchor="end" fontSize="9.4" fontWeight="700" className="diag-amber-f">
                P
              </text>
              <text x="163" y="138" textAnchor="end" fontSize="9.4" fontWeight="700" className="diag-ink">
                E
              </text>
              <text x="299" y="141" fontSize="9.4" fontWeight="700" className="diag-ink">
                F
              </text>
              <text x="400" y="191" fontSize="9.4" fontWeight="700" className="diag-emerald-f">
                S
              </text>
              <text x="114" y="104" textAnchor="end" fontSize="8.8" fontWeight="700" className="diag-muted">
                N
              </text>
              <text x="348" y="106" fontSize="8.8" fontWeight="700" className="diag-muted">
                M′
              </text>
              <text x="132" y="142" textAnchor="end" fontSize="9.2" fontWeight="700" className="diag-amber-f">
                ∠i
              </text>
              <text x="196" y="149" fontSize="8.8" fontWeight="700" className="diag-cyan-f">
                ∠r
              </text>
              <text x="330" y="145" fontSize="9.2" fontWeight="700" className="diag-emerald-f">
                ∠e
              </text>
              <text x="255" y="121" fontSize="9.8" fontWeight="800" className="diag-rose-f">
                ∠D
              </text>
              <text x="230" y="242" textAnchor="middle" fontSize="9.4" fontWeight="700" className="diag-ink">
                ∠A + ∠D = ∠i + ∠e   •   Ray Bends Twice Toward Base BC
              </text>
            </g>
          </g>
        );
      }

      case 'diag-x-dispersion': {
        const bands = [
          { yEnd: 100, yExit: 122, color: '#e11d48', tag: 'R (Red — Least Bent)' },
          { yEnd: 117, yExit: 128, color: '#f97316', tag: 'O' },
          { yEnd: 134, yExit: 134, color: '#eab308', tag: 'Y' },
          { yEnd: 151, yExit: 140, color: '#10b981', tag: 'G' },
          { yEnd: 168, yExit: 146, color: '#06b6d4', tag: 'B' },
          { yEnd: 185, yExit: 152, color: '#6366f1', tag: 'I' },
          { yEnd: 202, yExit: 158, color: '#8b5cf6', tag: 'V (Violet — Max Bent)' },
        ];
        return (
          <g>
            {/* STEP 1: Prism ABC & White Screen */}
            <g className={s1}>
              <polygon points="182,40 108,212 256,212" className="diag-slab" strokeWidth="2.2" />
              <line x1="346" y1="74" x2="346" y2="218" className="diag-ink-s" strokeWidth="3.2" strokeLinecap="round" />
              <text x="182" y="30" textAnchor="middle" fontSize="9.8" fontWeight="800" className="diag-ink">
                A
              </text>
              <text x="98" y="218" textAnchor="end" fontSize="9.8" fontWeight="800" className="diag-ink">
                B
              </text>
              <text x="264" y="218" fontSize="9.8" fontWeight="800" className="diag-ink">
                C
              </text>
            </g>
            {/* STEP 2: White Light Input */}
            <g className={s2}>
              <line x1="28" y1="146" x2="144" y2="125" className="diag-ink-s" strokeWidth="3.2" />
              <RayArrow x1={28} y1={146} x2={144} y2={125} t={0.5} cls="diag-ink" size={5.8} />
              <text x="72" y="122" textAnchor="middle" fontSize="9.4" fontWeight="700" className="diag-ink">
                White Light
              </text>
            </g>
            {/* STEP 3: Splitting Inside & Emerging Into VIBGYOR Fan onto Screen */}
            <g className={s3}>
              {bands.map((b, i) => {
                const xExit = 182 + ((b.yExit - 40) * 74) / 172;
                return (
                  <g key={i}>
                    <line x1="144" y1="125" x2={xExit.toFixed(1)} y2={b.yExit} stroke={b.color} strokeWidth="2" />
                    <line x1={xExit.toFixed(1)} y1={b.yExit} x2="346" y2={b.yEnd} stroke={b.color} strokeWidth="2.1" />
                    {(i === 0 || i === 3 || i === 6) && (
                      <polygon
                        points="5,0 -3.5,-3 -3.5,3"
                        transform={`translate(${((xExit + 346) / 2).toFixed(1)}, ${((b.yExit + b.yEnd) / 2).toFixed(1)}) rotate(${((Math.atan2(b.yEnd - b.yExit, 346 - xExit) * 180) / Math.PI).toFixed(1)})`}
                        fill={b.color}
                      />
                    )}
                  </g>
                );
              })}
            </g>
            {/* STEP 4: Labels */}
            <g className={s4}>
              {bands.map((b, i) => (
                <text key={i} x="354" y={b.yEnd + 3.5} fontSize="8.8" fontWeight="700" fill={b.color}>
                  {b.tag}
                </text>
              ))}
              <text x="346" y="64" textAnchor="middle" fontSize="9.2" fontWeight="700" className="diag-muted">
                Screen
              </text>
              <text x="230" y="242" textAnchor="middle" fontSize="9.4" fontWeight="700" className="diag-ink">
                Dispersion: Red At Top (Smallest ∠D) → Violet At Bottom (Largest ∠D)
              </text>
            </g>
          </g>
        );
      }

      case 'diag-x-recombination': {
        return (
          <g>
            {/* STEP 1: Upright Prism P1 & Identical Inverted Prism P2 */}
            <g className={s1}>
              <polygon points="178,50 112,198 244,198" className="diag-slab" strokeWidth="2" />
              <polygon points="246,50 378,50 312,198" className="diag-slab" strokeWidth="2" />
              <line x1="428" y1="68" x2="428" y2="190" className="diag-ink-s" strokeWidth="3" strokeLinecap="round" />
            </g>
            {/* STEP 2: White Input & Dispersed Red-Violet Fan Between P1 & P2 */}
            <g className={s2}>
              <line x1="36" y1="142" x2="145" y2="124" className="diag-ink-s" strokeWidth="3" />
              <RayArrow x1={36} y1={142} x2={145} y2={124} t={0.5} cls="diag-ink" size={5.6} />
              {/* Internal & inter-prism dispersed rays */}
              <line x1="145" y1="124" x2="210" y2="122" stroke="#e11d48" strokeWidth="2" />
              <line x1="145" y1="124" x2="215" y2="132" stroke="#10b981" strokeWidth="2" />
              <line x1="145" y1="124" x2="220" y2="144" stroke="#8b5cf6" strokeWidth="2" />
              <line x1="210" y1="122" x2="278" y2="122" stroke="#e11d48" strokeWidth="2" />
              <line x1="215" y1="132" x2="282" y2="132" stroke="#10b981" strokeWidth="2" />
              <line x1="220" y1="144" x2="288" y2="144" stroke="#8b5cf6" strokeWidth="2" />
              <RayArrow x1={210} y1={122} x2={278} y2={122} t={0.5} cls="diag-rose-f" size={4} />
              <RayArrow x1={220} y1={144} x2={288} y2={144} t={0.5} cls="diag-indigo-f" size={4} />
            </g>
            {/* STEP 3: Re-Convergence Inside P2 & Emergent White Light Beam */}
            <g className={s3}>
              <line x1="278" y1="122" x2="348" y2="120" stroke="#e11d48" strokeWidth="2" />
              <line x1="282" y1="132" x2="348" y2="120" stroke="#10b981" strokeWidth="2" />
              <line x1="288" y1="144" x2="348" y2="120" stroke="#8b5cf6" strokeWidth="2" />
              <line x1="348" y1="120" x2="426" y2="108" className="diag-ink-s" strokeWidth="3.2" />
              <RayArrow x1={348} y1={120} x2={426} y2={108} t={0.5} cls="diag-ink" size={5.8} />
              <circle cx="426" cy="108" r="4" className="diag-emerald-f" />
            </g>
            {/* STEP 4: Labels */}
            <g className={s4}>
              <text x="178" y="38" textAnchor="middle" fontSize="9.4" fontWeight="700" className="diag-ink">
                Prism P<Sub>1</Sub>
              </text>
              <text x="312" y="38" textAnchor="middle" fontSize="9.4" fontWeight="700" className="diag-ink">
                Inverted Prism P<Sub>2</Sub>
              </text>
              <text x="72" y="122" textAnchor="middle" fontSize="9" fontWeight="700" className="diag-ink">
                White Light
              </text>
              <text x="394" y="95" textAnchor="middle" fontSize="9" fontWeight="700" className="diag-emerald-f">
                White Beam!
              </text>
              <text x="230" y="238" textAnchor="middle" fontSize="9.2" fontWeight="700" className="diag-emerald-f">
                Newton’s Recombination: Inverted P<Sub after=" Undoes P">2</Sub><Sub after=" Dispersion ⇒ White = 7 Colours">1</Sub>
              </text>
            </g>
          </g>
        );
      }

      /* ==================== PLATE 15: CLASS X MAGNETIC FIELD LINES ==================== */
      case 'diag-x-straight-wire': {
        return (
          <g>
            {/* STEP 1: Horizontal Cardboard Sheet & Straight Vertical Wire */}
            <g className={s1}>
              <polygon points="104,76 354,76 318,168 68,168" className="diag-surface" strokeWidth="1.8" />
              {/* Back/Top Wire Above Card + Loop Below to Battery */}
              <line x1="211" y1="30" x2="211" y2="122" className="diag-amber-s" strokeWidth="3.2" strokeLinecap="round" />
              <line x1="211" y1="168" x2="211" y2="216" className="diag-amber-s" strokeWidth="2.8" />
              <polyline points="211,30 378,30 378,216 211,216" fill="none" className="diag-ink-s" strokeWidth="1.7" />
              {/* Battery + Key */}
              <line x1="370" y1="114" x2="386" y2="114" className="diag-rose-s" strokeWidth="2.8" />
              <line x1="373" y1="122" x2="383" y2="122" className="diag-ink-s" strokeWidth="2.8" />
            </g>
            {/* STEP 2: Current Arrow I Upward */}
            <g className={s2}>
              <RayArrow x1={211} y1={74} x2={211} y2={32} t={0.45} cls="diag-rose-f" size={6} />
              <RayArrow x1={211} y1={216} x2={211} y2={168} t={0.5} cls="diag-rose-f" size={5.4} />
              <text x="199" y="54" textAnchor="end" fontSize="10" fontWeight="800" className="diag-rose-f">
                I ↑
              </text>
            </g>
            {/* STEP 3: Concentric Elliptical Field Lines (Increasing Outward Gap) & ACW Arrows */}
            <g className={s3}>
              {[
                { rx: 25, ry: 9 },
                { rx: 56, ry: 19 },
                { rx: 94, ry: 31 },
              ].map((el, i) => (
                <g key={i}>
                  <ellipse cx="211" cy="122" rx={el.rx} ry={el.ry} fill="none" className="diag-cyan-s diag-glow" strokeWidth="1.9" />
                  {/* Anticlockwise arrowheads: front bottom arrow points RIGHT ->, back top points LEFT <- */}
                  <polygon points={`${215 + 3},${122 + el.ry} ${209},${122 + el.ry - 3.2} ${209},${122 + el.ry + 3.2}`} className="diag-cyan-f" />
                </g>
              ))}
            </g>
            {/* STEP 4: Labels */}
            <g className={s4}>
              <text x="112" y="96" fontSize="8.8" fontWeight="700" className="diag-muted">
                Cardboard
              </text>
              <text x="394" y="120" fontSize="9" fontWeight="700" className="diag-rose-f">
                Battery
              </text>
              <text x="211" y="238" textAnchor="middle" fontSize="9.2" fontWeight="700" className="diag-cyan-f">
                Upward I (Thumb) ⇒ Anticlockwise B Circles • Spacing Grows Outward (B ∝ I/r)
              </text>
            </g>
          </g>
        );
      }

      case 'diag-x-circular-loop': {
        return (
          <g>
            {/* STEP 1: Horizontal Cardboard & Circular Loop Piercing Twice */}
            <g className={s1}>
              <polygon points="88,108 372,108 342,174 58,174" className="diag-surface" strokeWidth="1.8" />
              {/* Upright Circular Wire Loop centered (215, 108, r=58) */}
              <path
                d="M 157 142 A 58 58 0 1 1 273 142"
                fill="none"
                className="diag-amber-s"
                strokeWidth="3.2"
                strokeLinecap="round"
              />
              {/* Bottom circuit leads to DC cell */}
              <polyline points="157,142 157,210 205,210" fill="none" className="diag-ink-s" strokeWidth="1.8" />
              <polyline points="273,142 273,210 225,210" fill="none" className="diag-ink-s" strokeWidth="1.8" />
              <line x1="205" y1="200" x2="205" y2="220" className="diag-rose-s" strokeWidth="2.8" />
              <line x1="215" y1="205" x2="215" y2="215" className="diag-ink-s" strokeWidth="2.8" />
            </g>
            {/* STEP 2: Loop Current Direction Arrows (Up Left -> Down Right) */}
            <g className={s2}>
              <RayArrow x1={157} y1={132} x2={157} y2={92} t={0.5} cls="diag-rose-f" size={5.6} />
              <RayArrow x1={273} y1={92} x2={273} y2={132} t={0.5} cls="diag-rose-f" size={5.6} />
            </g>
            {/* STEP 3: Concentric Rings Near Wires Becoming Straight Parallel Centre Arrows */}
            <g className={s3}>
              {/* Left side loops around (157, 134) */}
              <ellipse cx="157" cy="134" rx="22" ry="12" fill="none" className="diag-cyan-s" strokeWidth="1.6" />
              <ellipse cx="146" cy="134" rx="40" ry="20" fill="none" className="diag-cyan-s" strokeWidth="1.5" />
              {/* Right side loops around (273, 134) */}
              <ellipse cx="273" cy="134" rx="22" ry="12" fill="none" className="diag-cyan-s" strokeWidth="1.6" />
              <ellipse cx="284" cy="134" rx="40" ry="20" fill="none" className="diag-cyan-s" strokeWidth="1.5" />
              {/* Central straight uniform magnetic lines through loop center */}
              <line x1="215" y1="166" x2="215" y2="100" className="diag-emerald-s diag-glow" strokeWidth="2.1" markerEnd={`url(#${arrowEmerald})`} />
              <line x1="202" y1="164" x2="202" y2="104" className="diag-emerald-s" strokeWidth="1.7" markerEnd={`url(#${arrowEmerald})`} />
              <line x1="228" y1="164" x2="228" y2="104" className="diag-emerald-s" strokeWidth="1.7" markerEnd={`url(#${arrowEmerald})`} />
              {/* Loop tangent arrowheads pushing straight up at center */}
              <polygon points="179,130 175.8,137 182.2,137" className="diag-cyan-f" />
              <polygon points="251,130 247.8,137 254.2,137" className="diag-cyan-f" />
            </g>
            {/* STEP 4: Labels */}
            <g className={s4}>
              <text x="148" y="88" textAnchor="end" fontSize="9.2" fontWeight="700" className="diag-rose-f">
                I ↑
              </text>
              <text x="282" y="88" fontSize="9.2" fontWeight="700" className="diag-rose-f">
                I ↓
              </text>
              <text x="215" y="92" textAnchor="middle" fontSize="8.8" fontWeight="700" className="diag-emerald-f diag-halo">
                Straight Uniform B
              </text>
              <text x="230" y="242" textAnchor="middle" fontSize="9.2" fontWeight="700" className="diag-emerald-f">
                Both Arms Push B Same Way Inside Loop Centre (B ∝ nI / r)
              </text>
            </g>
          </g>
        );
      }

      case 'diag-x-solenoid': {
        return (
          <g>
            {/* STEP 1: Insulated Helical Coil Turns & DC Battery Switch Circuit */}
            <g className={s1}>
              {/* Back-to-front helical turns across x=114..346, cy=108 */}
              {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => {
                const x0 = 122 + i * 28;
                return (
                  <g key={i}>
                    <path
                      d={`M ${x0} 76 C ${x0 + 18} 76, ${x0 + 18} 140, ${x0 + 14} 140`}
                      fill="none"
                      className="diag-indigo-s"
                      strokeWidth="1.6"
                      opacity="0.45"
                    />
                    <path
                      d={`M ${x0 + 14} 140 C ${x0 + 10} 140, ${x0 + 12} 76, ${x0 + 28} 76`}
                      fill="none"
                      className="diag-amber-s"
                      strokeWidth="2.8"
                    />
                  </g>
                );
              })}
              {/* DC Circuit below */}
              <polyline points="122,76 96,76 96,214 206,214" fill="none" className="diag-ink-s" strokeWidth="1.7" />
              <polyline points="244,214 364,214 364,76 346,76" fill="none" className="diag-ink-s" strokeWidth="1.7" />
              <line x1="206" y1="203" x2="206" y2="225" className="diag-rose-s" strokeWidth="2.8" />
              <line x1="216" y1="209" x2="216" y2="219" className="diag-ink-s" strokeWidth="2.8" />
              <circle cx="236" cy="214" r="3" className="diag-ink" />
              <line x1="216" y1="214" x2="236" y2="214" className="diag-ink-s" strokeWidth="1.6" />
              <RayArrow x1={96} y1={180} x2={96} y2={110} t={0.5} cls="diag-rose-f" size={4.8} />
            </g>
            {/* STEP 2: Parallel Equidistant Uniform Field Lines Inside Core (S -> N Rightward) */}
            <g className={s2}>
              {[94, 108, 122].map((yy) => (
                <line
                  key={yy}
                  x1="100"
                  y1={yy}
                  x2="362"
                  y2={yy}
                  className="diag-emerald-s diag-glow"
                  strokeWidth="1.8"
                  markerEnd={`url(#${arrowEmerald})`}
                />
              ))}
            </g>
            {/* STEP 3: Closed External Bar-Magnet Loops N -> S Outside */}
            <g className={s3}>
              {/* Outer upper & lower bar-magnet loops (Right N -> Left S outside!) */}
              <path d="M 358 100 C 402 92, 402 36, 230 36 C 58 36, 58 92, 102 100" fill="none" className="diag-cyan-s" strokeWidth="1.8" />
              <path d="M 358 116 C 402 124, 402 180, 230 180 C 58 180, 58 124, 102 116" fill="none" className="diag-cyan-s" strokeWidth="1.8" />
              {/* External arrowheads pointing LEFT (N -> S outside) */}
              <polygon points="222,36 232,31.5 232,40.5" className="diag-cyan-f" />
              <polygon points="222,180 232,175.5 232,184.5" className="diag-cyan-f" />
            </g>
            {/* STEP 4: Labels S, N & Uniform Field Tag */}
            <g className={s4}>
              <text x="110" y="142" textAnchor="end" fontSize="14" fontWeight="800" className="diag-cyan-f">
                S
              </text>
              <text x="352" y="142" fontSize="14" fontWeight="800" className="diag-rose-f">
                N
              </text>
              <text x="230" y="24" textAnchor="middle" fontSize="9" fontWeight="700" className="diag-cyan-f">
                Outside: N → S Closed Loops
              </text>
              <text x="230" y="242" textAnchor="middle" fontSize="9.2" fontWeight="700" className="diag-emerald-f">
                Inside Solenoid: Uniform Parallel Lines (S → N) • Clock Face Rule Marks N / S
              </text>
            </g>
          </g>
        );
      }

      /* ==================== PLATE 16: CLASS X DOMESTIC ELECTRIC CIRCUIT ==================== */
      case 'diag-x-domestic-parallel': {
        return (
          <g>
            {/* STEP 1: Live Wire -> Board Fuse -> kWh Meter & Neutral Return */}
            <g className={s1}>
              {/* Live Line (220 V Red/Rose) through Board Fuse -> Meter -> Dist Box */}
              <line x1="18" y1="68" x2="74" y2="68" className="diag-rose-s" strokeWidth="2.4" />
              <rect x="74" y="59" width="32" height="18" rx="3" className="diag-fill-amber diag-amber-s" strokeWidth="1.6" />
              <line x1="106" y1="68" x2="122" y2="68" className="diag-rose-s" strokeWidth="2.4" />
              {/* Neutral Line (0 V Cyan/Indigo) */}
              <line x1="18" y1="112" x2="122" y2="112" className="diag-indigo-s" strokeWidth="2.2" />
              {/* Electricity Meter Box */}
              <rect x="122" y="54" width="44" height="72" rx="6" className="diag-panel" strokeWidth="1.8" />
              <text x="144" y="88" textAnchor="middle" fontSize="8.2" fontWeight="700" className="diag-ink">
                kWh
              </text>
              <text x="144" y="100" textAnchor="middle" fontSize="7.6" fontWeight="600" className="diag-muted">
                Meter
              </text>
            </g>

            {/* STEP 2: Distribution Box & Grounded Earth Bus */}
            <g className={s2}>
              <line x1="166" y1="68" x2="188" y2="68" className="diag-rose-s" strokeWidth="2.4" />
              <line x1="166" y1="112" x2="188" y2="112" className="diag-indigo-s" strokeWidth="2.2" />
              <rect x="188" y="54" width="48" height="72" rx="6" className="diag-surface" strokeWidth="1.8" />
              <text x="212" y="86" textAnchor="middle" fontSize="7.8" fontWeight="700" className="diag-ink">
                Main
              </text>
              <text x="212" y="98" textAnchor="middle" fontSize="7.8" fontWeight="700" className="diag-ink">
                Box
              </text>
              {/* Green Earth Wire from Grounded Earth Plate */}
              <polyline points="56,192 56,154 434,154" fill="none" className="diag-emerald-s" strokeWidth="2.2" />
              <line x1="40" y1="192" x2="72" y2="192" className="diag-emerald-s" strokeWidth="2.4" />
              <line x1="46" y1="198" x2="66" y2="198" className="diag-emerald-s" strokeWidth="2" />
              <line x1="51" y1="204" x2="61" y2="204" className="diag-emerald-s" strokeWidth="1.6" />
            </g>

            {/* STEP 3: Parallel Bus Bars & 3 Parallel Appliances with Switches STRICTLY on Live Wire */}
            <g className={s3}>
              <line x1="236" y1="68" x2="434" y2="68" className="diag-rose-s" strokeWidth="2.4" />
              <line x1="236" y1="112" x2="434" y2="112" className="diag-indigo-s" strokeWidth="2.2" />
              {[276, 344, 412].map((xx, i) => (
                <g key={i}>
                  {/* Live drop with switch S */}
                  <line x1={xx} y1="68" x2={xx} y2="80" className="diag-rose-s" strokeWidth="1.8" />
                  <circle cx={xx} cy="80" r="2.1" className="diag-rose-f" />
                  <line x1={xx} y1="80" x2={xx + 7} y2="87" className="diag-ink-s" strokeWidth="1.8" />
                  <circle cx={xx} cy="89" r="2.1" className="diag-rose-f" />
                  <line x1={xx} y1="89" x2={xx} y2="96" className="diag-rose-s" strokeWidth="1.8" />
                  {/* Socket / Bulb Load block */}
                  <rect x={xx - 16} y="96" width="32" height="36" rx="5" className="diag-panel diag-cyan-s" strokeWidth="1.6" />
                  <circle cx={xx} cy="106" r="2.3" className="diag-emerald-f" />
                  <circle cx={xx - 6} cy="121" r="2.3" className="diag-rose-f" />
                  <circle cx={xx + 6} cy="121" r="2.3" className="diag-indigo-f" />
                  {/* Neutral drop to 0 V bus */}
                  <line x1={xx + 16} y1="112" x2={xx + 16} y2="112" className="diag-indigo-s" strokeWidth="1.8" />
                  {/* Earth tap */}
                  <line x1={xx} y1="132" x2={xx} y2="154" className="diag-emerald-s" strokeWidth="1.8" />
                </g>
              ))}
              <RayArrow x1={236} y1={68} x2={276} y2={68} t={0.5} cls="diag-rose-f" size={4.4} />
              <RayArrow x1={344} y1={112} x2={276} y2={112} t={0.5} cls="diag-indigo-f" size={4.4} />
            </g>

            {/* STEP 4: Labels */}
            <g className={s4}>
              <text x="90" y="90" textAnchor="middle" fontSize="8.2" fontWeight="700" className="diag-amber-f">
                Board Fuse
              </text>
              <text x="18" y="56" textAnchor="start" fontSize="8.6" fontWeight="700" className="diag-rose-f">
                Live (220 V)
              </text>
              <text x="18" y="127" textAnchor="start" fontSize="8.6" fontWeight="700" className="diag-indigo-f">
                Neutral (0 V)
              </text>
              <text x="86" y="148" fontSize="8.8" fontWeight="700" className="diag-emerald-f">
                Earth Wire (Green)
              </text>
              <text x="344" y="48" textAnchor="middle" fontSize="9" fontWeight="700" className="diag-rose-f">
                Individual Switches on LIVE Wire Only
              </text>
              <text x="242" y="236" textAnchor="middle" fontSize="9.2" fontWeight="700" className="diag-ink">
                Parallel 3-Pin Outlets (220 V Each) • 5 A Lighting &amp; 15 A Power Buses
              </text>
            </g>
          </g>
        );
      }

      case 'diag-x-earthing-fuse':
      default: {
        return (
          <g>
            {/* STEP 1: Metallic Appliance Casing + Live Supply with Series Fuse + Neutral */}
            <g className={s1}>
              <rect x="176" y="64" width="166" height="106" rx="10" className="diag-surface" strokeWidth="2.4" />
              <rect x="206" y="88" width="106" height="58" rx="6" className="diag-panel" strokeWidth="1.6" />
              {/* Live 220 V top rail with Series Fuse box */}
              <line x1="38" y1="92" x2="86" y2="92" className="diag-rose-s" strokeWidth="2.6" />
              <rect x="86" y="80" width="44" height="24" rx="4" className="diag-fill-amber diag-amber-s" strokeWidth="2" />
              <path d="M 90 92 Q 100 84 108 92 T 126 92" fill="none" className="diag-rose-s" strokeWidth="2" />
              <line x1="130" y1="92" x2="206" y2="92" className="diag-rose-s" strokeWidth="2.6" />
              {/* Neutral return 0 V */}
              <polyline points="206,136 38,136" fill="none" className="diag-indigo-s" strokeWidth="2.2" />
            </g>

            {/* STEP 2: Fault Touching Metallic Body + Green Earth Wire */}
            <g className={s2}>
              {/* Live insulation fault contacting metallic top edge */}
              <line x1="190" y1="92" x2="190" y2="66" className="diag-amber-s diag-glow" strokeWidth="3" />
              <circle cx="190" cy="66" r="5" className="diag-rose-f" />
              {/* Green Earth Wire from metal body bottom down to Ground Plate */}
              <line x1="259" y1="170" x2="259" y2="218" className="diag-emerald-s diag-glow" strokeWidth="3" />
              <line x1="236" y1="218" x2="282" y2="218" className="diag-emerald-s" strokeWidth="2.6" />
              <line x1="244" y1="224" x2="274" y2="224" className="diag-emerald-s" strokeWidth="2" />
              <line x1="251" y1="230" x2="267" y2="230" className="diag-emerald-s" strokeWidth="1.6" />
            </g>

            {/* STEP 3: Massive Low-Resistance Surge Arrows Through Earth Blowing Fuse */}
            <g className={s3}>
              <RayArrow x1={48} y1={92} x2={86} y2={92} t={0.5} cls="diag-rose-f" size={5.4} />
              <RayArrow x1={134} y1={92} x2={190} y2={92} t={0.5} cls="diag-rose-f" size={5.4} />
              <RayArrow x1={259} y1={170} x2={259} y2={216} t={0.48} cls="diag-emerald-f" size={5.8} />
              {/* Spark/blow cue over Fuse */}
              <line x1="102" y1="74" x2="114" y2="110" className="diag-rose-s" strokeWidth="2" />
            </g>

            {/* STEP 4: Safety Annotations */}
            <g className={s4}>
              <text x="60" y="79" textAnchor="middle" fontSize="8.8" fontWeight="700" className="diag-rose-f">
                Live 220 V
              </text>
              <text x="108" y="64" textAnchor="middle" fontSize="9" fontWeight="700" className="diag-amber-f">
                Fuse Melts!
              </text>
              <text x="62" y="152" textAnchor="middle" fontSize="8.8" fontWeight="700" className="diag-indigo-f">
                Neutral 0 V
              </text>
              <text x="190" y="52" textAnchor="middle" fontSize="8.8" fontWeight="700" className="diag-rose-f">
                Fault Touches Casing
              </text>
              <text x="259" y="121" textAnchor="middle" fontSize="9.2" fontWeight="700" className="diag-ink">
                Heating Element
              </text>
              <text x="352" y="198" textAnchor="middle" fontSize="9.2" fontWeight="700" className="diag-emerald-f">
                Green Earth Wire
              </text>
              <text x="352" y="212" textAnchor="middle" fontSize="8.6" fontWeight="700" className="diag-muted">
                Holds Body at 0 V
              </text>
            </g>
          </g>
        );
      }
    }
  };

  return (
    <svg
      key={variantId}
      viewBox="0 0 460 260"
      className={`diag-svg ${hideLabels ? 'diag-hide-labels' : ''}`}
      role="img"
      aria-label={title}
    >
      <defs>
        <marker
          id={arrowCyan}
          viewBox="0 0 10 10"
          refX="8"
          refY="5"
          markerWidth="5.2"
          markerHeight="5.2"
          orient="auto-start-reverse"
        >
          <path d="M 1 2 L 9 5 L 1 8 z" className="diag-cyan-f" />
        </marker>
        <marker
          id={arrowRose}
          viewBox="0 0 10 10"
          refX="8"
          refY="5"
          markerWidth="5.2"
          markerHeight="5.2"
          orient="auto-start-reverse"
        >
          <path d="M 1 2 L 9 5 L 1 8 z" className="diag-rose-f" />
        </marker>
        <marker
          id={arrowAmber}
          viewBox="0 0 10 10"
          refX="8"
          refY="5"
          markerWidth="5.2"
          markerHeight="5.2"
          orient="auto-start-reverse"
        >
          <path d="M 1 2 L 9 5 L 1 8 z" className="diag-amber-f" />
        </marker>
        <marker
          id={arrowEmerald}
          viewBox="0 0 10 10"
          refX="8"
          refY="5"
          markerWidth="5.2"
          markerHeight="5.2"
          orient="auto-start-reverse"
        >
          <path d="M 1 2 L 9 5 L 1 8 z" className="diag-emerald-f" />
        </marker>
        <marker
          id={arrowIndigo}
          viewBox="0 0 10 10"
          refX="8"
          refY="5"
          markerWidth="5.2"
          markerHeight="5.2"
          orient="auto-start-reverse"
        >
          <path d="M 1 2 L 9 5 L 1 8 z" className="diag-indigo-f" />
        </marker>
        <marker
          id={arrowInk}
          viewBox="0 0 10 10"
          refX="8"
          refY="5"
          markerWidth="5.2"
          markerHeight="5.2"
          orient="auto-start-reverse"
        >
          <path d="M 1 2 L 9 5 L 1 8 z" className="diag-ink" />
        </marker>
      </defs>
      {renderScene()}
    </svg>
  );
};
