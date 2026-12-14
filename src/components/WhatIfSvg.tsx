import React, { useId } from 'react';

interface WhatIfSvgProps {
  caseId: string;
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

function sampleHelix(
  xStart: number,
  xEnd: number,
  yCenter: number,
  rx: number,
  ry: number,
  turns: number,
  steps = 120,
): string {
  const cmds: string[] = [];
  for (let i = 0; i <= steps; i++) {
    const t = i / steps;
    const angle = t * turns * 2 * Math.PI;
    const x = xStart + (xEnd - xStart) * t + rx * Math.sin(angle);
    const y = yCenter - ry * Math.cos(angle);
    cmds.push(`${i === 0 ? 'M' : 'L'} ${x.toFixed(2)} ${y.toFixed(2)}`);
  }
  return cmds.join(' ');
}

function sampleSine(
  xStart: number,
  xEnd: number,
  yMid: number,
  amp: number,
  waves: number,
  steps = 72,
): string {
  const cmds: string[] = [];
  for (let i = 0; i <= steps; i++) {
    const t = i / steps;
    const x = xStart + (xEnd - xStart) * t;
    const y = yMid - amp * Math.sin(t * waves * 2 * Math.PI);
    cmds.push(`${i === 0 ? 'M' : 'L'} ${x.toFixed(2)} ${y.toFixed(2)}`);
  }
  return cmds.join(' ');
}

const biconvexPath = (cx: number, cy: number, halfW: number, halfH: number) =>
  `M ${cx} ${cy - halfH} Q ${cx + halfW} ${cy} ${cx} ${cy + halfH} Q ${cx - halfW} ${cy} ${cx} ${cy - halfH} Z`;

const planoLeftPath = (cx: number, cy: number, halfW: number, halfH: number) =>
  `M ${cx} ${cy - halfH} L ${cx} ${cy + halfH} Q ${cx - halfW} ${cy} ${cx} ${cy - halfH} Z`;

const planoRightPath = (cx: number, cy: number, halfW: number, halfH: number) =>
  `M ${cx} ${cy - halfH} Q ${cx + halfW} ${cy} ${cx} ${cy + halfH} Z`;

const biconcavePath = (cx: number, cy: number, halfW: number, halfH: number) =>
  `M ${cx - halfW} ${cy - halfH} L ${cx + halfW} ${cy - halfH} Q ${cx + 4} ${cy} ${cx + halfW} ${cy + halfH} L ${cx - halfW} ${cy + halfH} Q ${cx - 4} ${cy} ${cx - halfW} ${cy - halfH} Z`;

export const WhatIfSvg: React.FC<WhatIfSvgProps> = ({ caseId, title }) => {
  const uid = useId().replace(/:/g, '');
  const arrowCyan = `wi-ac-${caseId}-${uid}`;
  const arrowRose = `wi-ar-${caseId}-${uid}`;
  const arrowAmber = `wi-aa-${caseId}-${uid}`;
  const arrowEmerald = `wi-ae-${caseId}-${uid}`;
  const arrowIndigo = `wi-ai-${caseId}-${uid}`;
  const arrowInk = `wi-ak-${caseId}-${uid}`;

  const renderMagnetChip = (
    x: number,
    y: number,
    w: number,
    h: number,
    horizontal = true,
  ) => {
    if (horizontal) {
      const half = w / 2;
      return (
        <g>
          <rect x={x} y={y} width={half} height={h} rx="2" className="wi-fill-rose wi-rose-s" strokeWidth="1.4" />
          <rect x={x + half} y={y} width={half} height={h} rx="2" className="wi-fill-cyan wi-cyan-s" strokeWidth="1.4" />
          <text x={x + half / 2} y={y + h / 2 + 3.5} textAnchor="middle" fontSize="9.5" fontWeight="700" className="wi-rose-f">
            N
          </text>
          <text x={x + half + half / 2} y={y + h / 2 + 3.5} textAnchor="middle" fontSize="9.5" fontWeight="700" className="wi-cyan-f">
            S
          </text>
        </g>
      );
    }
    const half = h / 2;
    return (
      <g>
        <rect x={x} y={y} width={w} height={half} rx="2" className="wi-fill-cyan wi-cyan-s" strokeWidth="1.4" />
        <rect x={x} y={y + half} width={w} height={half} rx="2" className="wi-fill-rose wi-rose-s" strokeWidth="1.4" />
        <text x={x + w / 2} y={y + half / 2 + 3.5} textAnchor="middle" fontSize="9" fontWeight="700" className="wi-cyan-f">
          S
        </text>
        <text x={x + w / 2} y={y + half + half / 2 + 3.5} textAnchor="middle" fontSize="9" fontWeight="700" className="wi-rose-f">
          N
        </text>
      </g>
    );
  };

  const renderCapacitorScene = ({
    hasDielectric,
    doubleSep,
    batteryConnected,
  }: {
    hasDielectric: boolean;
    doubleSep: boolean;
    batteryConnected: boolean;
  }) => {
    // Left: Before (plate sep 34px), Right: After
    const beforeX1 = 62;
    const beforeX2 = 96;
    const afterW = doubleSep ? 66 : 36;
    const afterX1 = doubleSep ? 236 : 252;
    const afterX2 = afterX1 + afterW;
    const fieldLinesY = [56, 74, 92, 110];
    const showHalfField = doubleSep && batteryConnected;

    return (
      <g>
        {/* BEFORE */}
        <text x="79" y="24" textAnchor="middle" fontSize="9.5" fontWeight="700" className="wi-muted">
          Before (C<Sub after=", V">0</Sub><Sub after=", U">0</Sub><Sub after=")">0</Sub>
        </text>
        <line x1="28" y1="84" x2={beforeX1} y2="84" className="wi-ink-s" strokeWidth="1.6" />
        <line x1={beforeX2} y1="84" x2="128" y2="84" className="wi-ink-s" strokeWidth="1.6" />
        <rect x={beforeX1 - 5} y="44" width="5" height="80" rx="1" className="wi-plate" strokeWidth="1.3" />
        <rect x={beforeX2} y="44" width="5" height="80" rx="1" className="wi-plate" strokeWidth="1.3" />
        {fieldLinesY.map((fy) => (
          <line
            key={`bf-${fy}`}
            x1={beforeX1 + 2}
            y1={fy}
            x2={beforeX2 - 3}
            y2={fy}
            className="wi-cyan-s"
            strokeWidth="1.3"
            markerEnd={`url(#${arrowCyan})`}
          />
        ))}
        {/* Before Battery */}
        <polyline points="28,84 28,154 70,154" fill="none" className="wi-ink-s" strokeWidth="1.4" />
        <polyline points="128,84 128,154 88,154" fill="none" className="wi-ink-s" strokeWidth="1.4" />
        <line x1="70" y1="143" x2="70" y2="165" className="wi-cyan-s" strokeWidth="2.2" />
        <line x1="80" y1="148" x2="80" y2="160" className="wi-rose-s" strokeWidth="2.2" />
        <text x="79" y="182" textAnchor="middle" fontSize="9" fontWeight="600" className="wi-muted">
          V<Sub after=" (d)">0</Sub>
        </text>

        {/* TRANSITION */}
        <line x1="146" y1="84" x2="176" y2="84" className="wi-amber-s" strokeWidth="2.2" markerEnd={`url(#${arrowAmber})`} />
        <text x="161" y="72" textAnchor="middle" fontSize="9" fontWeight="700" className="wi-amber-f">
          {hasDielectric ? '+K Slab' : 'd → 2d'}
        </text>

        {/* AFTER */}
        <text x="276" y="24" textAnchor="middle" fontSize="9.6" fontWeight="700" className="wi-cyan-f">
          {batteryConnected ? 'Battery Connected (V const)' : 'Disconnected (q const)'}
        </text>
        <line x1="198" y1="84" x2={afterX1} y2="84" className="wi-ink-s" strokeWidth="1.6" />
        <line x1={afterX2} y1="84" x2="346" y2="84" className="wi-ink-s" strokeWidth="1.6" />
        {hasDielectric && (
          <rect
            x={afterX1 + 2}
            y="46"
            width={afterW - 4}
            height="76"
            rx="2"
            className="wi-slab"
            strokeWidth="1.4"
          />
        )}
        <rect x={afterX1 - 5} y="44" width="5" height="80" rx="1" className="wi-plate" strokeWidth="1.3" />
        <rect x={afterX2} y="44" width="5" height="80" rx="1" className="wi-plate" strokeWidth="1.3" />
        {(showHalfField ? [64, 102] : fieldLinesY).map((fy) => (
          <line
            key={`af-${fy}`}
            x1={afterX1 + 3}
            y1={fy}
            x2={afterX2 - 4}
            y2={fy}
            className={!batteryConnected && hasDielectric ? 'wi-amber-s' : 'wi-cyan-s'}
            strokeWidth={showHalfField || (!batteryConnected && hasDielectric) ? '1.15' : '1.45'}
            markerEnd={`url(#${!batteryConnected && hasDielectric ? arrowAmber : arrowCyan})`}
          />
        ))}
        {hasDielectric && (
          <text x={(afterX1 + afterX2) / 2} y="39" textAnchor="middle" fontSize="9.2" fontWeight="700" className="wi-cyan-f">
            Dielectric K
          </text>
        )}
        {doubleSep && (
          <text x={(afterX1 + afterX2) / 2} y="39" textAnchor="middle" fontSize="9.2" fontWeight="700" className="wi-amber-f">
            Separation = 2d
          </text>
        )}

        {/* Battery Connected vs Switch Cut */}
        {batteryConnected ? (
          <g>
            <polyline points="198,84 198,154 264,154" fill="none" className="wi-ink-s" strokeWidth="1.4" />
            <polyline points="346,84 346,154 282,154" fill="none" className="wi-ink-s" strokeWidth="1.4" />
            <line x1="264" y1="143" x2="264" y2="165" className="wi-cyan-s" strokeWidth="2.2" />
            <line x1="274" y1="148" x2="274" y2="160" className="wi-rose-s" strokeWidth="2.2" />
            <text x="272" y="182" textAnchor="middle" fontSize="9.2" fontWeight="700" className="wi-emerald-f">
              {hasDielectric ? 'C↑ q↑ U↑ • V, E Same' : 'C↓ q↓ E↓ U↓ • V Same'}
            </text>
          </g>
        ) : (
          <g>
            <polyline points="198,84 198,154 248,154" fill="none" className="wi-guide" strokeWidth="1.3" strokeDasharray="3 3" />
            <polyline points="346,84 346,154 294,154" fill="none" className="wi-guide" strokeWidth="1.3" strokeDasharray="3 3" />
            <circle cx="248" cy="154" r="3" className="wi-rose-f" />
            <circle cx="294" cy="154" r="3" className="wi-rose-f" />
            <line x1="248" y1="154" x2="284" y2="138" className="wi-rose-s" strokeWidth="2" strokeLinecap="round" />
            <text x="272" y="182" textAnchor="middle" fontSize="9.2" fontWeight="700" className="wi-amber-f">
              {hasDielectric ? 'C↑ V↓ E↓ U↓ • q Same' : 'C↓ V↑ U↑ • q, E Same'}
            </text>
          </g>
        )}
      </g>
    );
  };

  const renderScene = () => {
    switch (caseId) {
      /* ==================== CARD 1: ELECTRIC FIELD & GAUSS ==================== */
      case 'wi-field-intersect': {
        return (
          <g>
            <path d="M 46 154 Q 124 136, 182 104 T 318 46" fill="none" className="wi-cyan-s wi-glow" strokeWidth="2.6" strokeLinecap="round" />
            <path d="M 46 52 Q 124 72, 182 104 T 318 162" fill="none" className="wi-indigo-s wi-glow" strokeWidth="2.6" strokeLinecap="round" />
            {/* Conflicting Tangents at P=(182, 104) */}
            <line x1="182" y1="104" x2="262" y2="52" className="wi-rose-s" strokeWidth="2.2" strokeDasharray="4 2" markerEnd={`url(#${arrowRose})`} />
            <line x1="182" y1="104" x2="262" y2="156" className="wi-rose-s" strokeWidth="2.2" strokeDasharray="4 2" markerEnd={`url(#${arrowRose})`} />
            <circle cx="182" cy="104" r="10" className="wi-fill-rose wi-rose-s" strokeWidth="1.5" />
            <line x1="176" y1="98" x2="188" y2="110" className="wi-rose-s" strokeWidth="2.4" strokeLinecap="round" />
            <line x1="188" y1="98" x2="176" y2="110" className="wi-rose-s" strokeWidth="2.4" strokeLinecap="round" />
            <text x="164" y="108" textAnchor="end" fontSize="10.2" fontWeight="700" className="wi-ink">
              P
            </text>
            <text x="266" y="42" fontSize="9.8" fontWeight="700" className="wi-rose-f wi-halo">
              E<Sub after=" (Tangent 1)">1</Sub>
            </text>
            <text x="266" y="174" fontSize="9.8" fontWeight="700" className="wi-rose-f wi-halo">
              E<Sub after=" (Tangent 2)">2</Sub>
            </text>
            <text x="190" y="194" textAnchor="middle" fontSize="9.8" fontWeight="700" className="wi-rose-f">
              2 directions at 1 point → Physically Impossible
            </text>
          </g>
        );
      }

      case 'wi-gauss-double-r': {
        const cx = 148;
        const cy = 104;
        const angles = [0, 45, 90, 135, 180, 225, 270, 315];
        return (
          <g>
            <circle cx={cx} cy={cy} r="76" className="wi-fill-emerald wi-emerald-s" strokeWidth="2" />
            <circle cx={cx} cy={cy} r="40" className="wi-fill-cyan wi-cyan-s" strokeWidth="1.9" strokeDasharray="4 3" />
            {angles.map((deg) => {
              const rad = (deg * Math.PI) / 180;
              return (
                <line
                  key={deg}
                  x1={cx + Math.cos(rad) * 14}
                  y1={cy + Math.sin(rad) * 14}
                  x2={cx + Math.cos(rad) * 86}
                  y2={cy + Math.sin(rad) * 86}
                  className="wi-cyan-s"
                  strokeWidth="1.4"
                  markerEnd={`url(#${arrowCyan})`}
                />
              );
            })}
            <circle cx={cx} cy={cy} r="10" className="wi-fill-amber wi-amber-s" strokeWidth="1.6" />
            <text x={cx} y={cy + 3.5} textAnchor="middle" fontSize="10" fontWeight="700" className="wi-amber-f">
              +q
            </text>
            <text x={cx + 31} y={cy - 31} fontSize="9.5" fontWeight="700" className="wi-cyan-f wi-halo">
              R
            </text>
            <text x={cx + 58} y={cy - 58} fontSize="9.5" fontWeight="700" className="wi-emerald-f wi-halo">
              2R
            </text>
            <text x="256" y="76" fontSize="9.8" fontWeight="700" className="wi-cyan-f">
              Same 8 rays pierce both
            </text>
            <text x="256" y="106" fontSize="10" fontWeight="700" className="wi-emerald-f">
              Φ = q<Sub after=" / ε">in</Sub><Sub after=" (Same)">0</Sub>
            </text>
            <text x="256" y="136" fontSize="9.8" fontWeight="700" className="wi-rose-f">
              Surface E → E / 4
            </text>
          </g>
        );
      }

      case 'wi-gauss-sphere-cube': {
        return (
          <g>
            {/* Sphere */}
            <circle cx="94" cy="102" r="46" className="wi-fill-cyan wi-cyan-s" strokeWidth="2" />
            {[0, 60, 120, 180, 240, 300].map((d) => {
              const r = (d * Math.PI) / 180;
              return (
                <line
                  key={`sp-${d}`}
                  x1={94 + Math.cos(r) * 12}
                  y1={102 + Math.sin(r) * 12}
                  x2={94 + Math.cos(r) * 56}
                  y2={102 + Math.sin(r) * 56}
                  className="wi-cyan-s"
                  strokeWidth="1.35"
                  markerEnd={`url(#${arrowCyan})`}
                />
              );
            })}
            <circle cx="94" cy="102" r="9" className="wi-fill-amber wi-amber-s" strokeWidth="1.5" />
            <text x="94" y="105.5" textAnchor="middle" fontSize="9.5" fontWeight="700" className="wi-amber-f">
              +q
            </text>
            <text x="94" y="176" textAnchor="middle" fontSize="9.5" fontWeight="700" className="wi-cyan-f">
              Sphere (Uniform E)
            </text>

            <line x1="164" y1="102" x2="196" y2="102" className="wi-amber-s" strokeWidth="2.2" markerEnd={`url(#${arrowAmber})`} />

            {/* Cube */}
            <polygon points="222,68 294,68 318,48 246,48" className="wi-fill-indigo wi-indigo-s" strokeWidth="1.6" />
            <polygon points="294,68 318,48 318,120 294,140" className="wi-fill-indigo wi-indigo-s" strokeWidth="1.6" />
            <rect x="222" y="68" width="72" height="72" className="wi-fill-indigo wi-indigo-s" strokeWidth="1.8" />
            <circle cx="268" cy="96" r="9" className="wi-fill-amber wi-amber-s" strokeWidth="1.5" />
            <text x="268" y="99.5" textAnchor="middle" fontSize="9.5" fontWeight="700" className="wi-amber-f">
              +q
            </text>
            <line x1="268" y1="84" x2="268" y2="36" className="wi-cyan-s" strokeWidth="1.4" markerEnd={`url(#${arrowCyan})`} />
            <line x1="280" y1="96" x2="334" y2="96" className="wi-cyan-s" strokeWidth="1.4" markerEnd={`url(#${arrowCyan})`} />
            <line x1="268" y1="108" x2="268" y2="156" className="wi-cyan-s" strokeWidth="1.4" markerEnd={`url(#${arrowCyan})`} />
            <line x1="256" y1="96" x2="206" y2="96" className="wi-cyan-s" strokeWidth="1.4" markerEnd={`url(#${arrowCyan})`} />
            <text x="270" y="176" textAnchor="middle" fontSize="9.5" fontWeight="700" className="wi-indigo-f">
              Cube (Same Φ, E Varies)
            </text>
          </g>
        );
      }

      case 'wi-gauss-dipole': {
        return (
          <g>
            <ellipse cx="190" cy="100" rx="116" ry="64" className="wi-fill-cyan wi-guide" strokeWidth="1.9" strokeDasharray="5 3" />
            {/* Field curves exiting +q and entering -q */}
            <path d="M 148 100 C 170 64, 210 64, 232 100" fill="none" className="wi-cyan-s" strokeWidth="1.8" markerEnd={`url(#${arrowCyan})`} />
            <path d="M 148 100 C 170 136, 210 136, 232 100" fill="none" className="wi-cyan-s" strokeWidth="1.8" markerEnd={`url(#${arrowCyan})`} />
            <path d="M 140 88 C 110 38, 86 24, 54 28" fill="none" className="wi-emerald-s" strokeWidth="1.6" markerEnd={`url(#${arrowEmerald})`} />
            <path d="M 140 112 C 110 162, 86 176, 54 172" fill="none" className="wi-emerald-s" strokeWidth="1.6" markerEnd={`url(#${arrowEmerald})`} />
            <path d="M 326 28 C 294 24, 270 38, 240 88" fill="none" className="wi-rose-s" strokeWidth="1.6" markerEnd={`url(#${arrowRose})`} />
            <path d="M 326 172 C 294 176, 270 162, 240 112" fill="none" className="wi-rose-s" strokeWidth="1.6" markerEnd={`url(#${arrowRose})`} />
            <circle cx="144" cy="100" r="11" className="wi-fill-amber wi-amber-s" strokeWidth="1.6" />
            <text x="144" y="103.5" textAnchor="middle" fontSize="9.8" fontWeight="700" className="wi-amber-f">
              +q
            </text>
            <circle cx="236" cy="100" r="11" className="wi-fill-indigo wi-indigo-s" strokeWidth="1.6" />
            <text x="236" y="103.5" textAnchor="middle" fontSize="9.8" fontWeight="700" className="wi-indigo-f">
              −q
            </text>
            <text x="64" y="96" fontSize="9.2" fontWeight="700" className="wi-emerald-f wi-halo">
              +Φ<Sub>out</Sub>
            </text>
            <text x="318" y="96" textAnchor="end" fontSize="9.2" fontWeight="700" className="wi-rose-f wi-halo">
              −Φ<Sub>in</Sub>
            </text>
            <text x="190" y="190" textAnchor="middle" fontSize="9.8" fontWeight="700" className="wi-cyan-f">
              q<Sub after=" = 0 → Φ = 0, Yet Surface E ≠ 0">in</Sub>
            </text>
          </g>
        );
      }

      /* ==================== CARD 2: EQUIPOTENTIALS & DIPOLE ==================== */
      case 'wi-eq-intersect': {
        return (
          <g>
            <path d="M 90 168 Q 140 94, 246 44" fill="none" className="wi-cyan-s wi-glow" strokeWidth="2.6" strokeLinecap="round" />
            <path d="M 88 46 Q 152 108, 254 166" fill="none" className="wi-indigo-s wi-glow" strokeWidth="2.6" strokeLinecap="round" />
            {/* Crossing point ~ (158, 102) */}
            <circle cx="158" cy="102" r="10" className="wi-fill-rose wi-rose-s" strokeWidth="1.5" />
            <line x1="152" y1="96" x2="164" y2="108" className="wi-rose-s" strokeWidth="2.3" strokeLinecap="round" />
            <line x1="164" y1="96" x2="152" y2="108" className="wi-rose-s" strokeWidth="2.3" strokeLinecap="round" />
            <text x="256" y="48" fontSize="9.8" fontWeight="700" className="wi-cyan-f">
              Surface V<Sub>1</Sub>
            </text>
            <text x="262" y="168" fontSize="9.8" fontWeight="700" className="wi-indigo-f">
              Surface V<Sub>2</Sub>
            </text>
            <text x="196" y="106" fontSize="9.6" fontWeight="700" className="wi-rose-f">
              Both V<Sub after=" & V">1</Sub><Sub after=" at P?">2</Sub>
            </text>
            <text x="190" y="194" textAnchor="middle" fontSize="9.8" fontWeight="700" className="wi-rose-f">
              Single point cannot have two potentials → Impossible
            </text>
          </g>
        );
      }

      case 'wi-eq-move-charge': {
        return (
          <g>
            {/* Equipotential Plane */}
            <rect x="134" y="34" width="14" height="142" rx="6" className="wi-fill-cyan wi-cyan-s" strokeWidth="1.9" />
            {[56, 86, 116, 146].map((y) => (
              <line
                key={`ef-${y}`}
                x1="152"
                y1={y}
                x2="236"
                y2={y}
                className="wi-indigo-s"
                strokeWidth="1.6"
                markerEnd={`url(#${arrowIndigo})`}
              />
            ))}
            {/* Move along plane A -> B */}
            <circle cx="141" cy="144" r="4.5" className="wi-amber-f" />
            <circle cx="141" cy="60" r="4.5" className="wi-emerald-f" />
            <line x1="141" y1="138" x2="141" y2="68" className="wi-emerald-s" strokeWidth="2.4" markerEnd={`url(#${arrowEmerald})`} />
            {/* 90 deg corner */}
            <polyline points="148,116 160,116 160,104" fill="none" className="wi-ink-s" strokeWidth="1.3" />
            <text x="122" y="148" textAnchor="end" fontSize="9.8" fontWeight="700" className="wi-amber-f">
              A (q<Sub after=")">0</Sub>
            </text>
            <text x="122" y="64" textAnchor="end" fontSize="9.8" fontWeight="700" className="wi-emerald-f">
              B
            </text>
            <text x="206" y="46" fontSize="9.4" fontWeight="700" className="wi-indigo-f">
              E ⊥ Surface (90°)
            </text>
            <text x="256" y="96" fontSize="9.8" fontWeight="700" className="wi-cyan-f">
              ΔV = V<Sub after=" − V">B</Sub><Sub after=" = 0">A</Sub>
            </text>
            <text x="256" y="122" fontSize="10" fontWeight="700" className="wi-emerald-f">
              W = q<Sub after="ΔV = 0 J">0</Sub>
            </text>
          </g>
        );
      }

      case 'wi-dipole-uniform-e': {
        return (
          <g>
            {[46, 82, 118, 154].map((y) => (
              <line
                key={`ue-${y}`}
                x1="34"
                y1={y}
                x2="258"
                y2={y}
                className="wi-cyan-s"
                strokeWidth="1.35"
                opacity="0.7"
                markerEnd={`url(#${arrowCyan})`}
              />
            ))}
            {/* Tilted dipole */}
            <line x1="120" y1="132" x2="188" y2="68" className="wi-ink-s" strokeWidth="3.2" strokeLinecap="round" />
            <line x1="120" y1="132" x2="64" y2="132" className="wi-rose-s" strokeWidth="2.4" markerEnd={`url(#${arrowRose})`} />
            <line x1="188" y1="68" x2="244" y2="68" className="wi-emerald-s" strokeWidth="2.4" markerEnd={`url(#${arrowEmerald})`} />
            <path d="M 164 114 A 24 24 0 0 0 180 94" fill="none" className="wi-amber-s" strokeWidth="2" markerEnd={`url(#${arrowAmber})`} />
            <circle cx="120" cy="132" r="8" className="wi-fill-rose wi-rose-s" strokeWidth="1.5" />
            <circle cx="188" cy="68" r="8" className="wi-fill-emerald wi-emerald-s" strokeWidth="1.5" />
            <text x="120" y="135" textAnchor="middle" fontSize="8.8" fontWeight="700" className="wi-rose-f">
              −q
            </text>
            <text x="188" y="71" textAnchor="middle" fontSize="8.8" fontWeight="700" className="wi-emerald-f">
              +q
            </text>
            <text x="86" y="148" textAnchor="middle" fontSize="9.2" fontWeight="700" className="wi-rose-f wi-halo">
              −qE
            </text>
            <text x="218" y="57" textAnchor="middle" fontSize="9.2" fontWeight="700" className="wi-emerald-f wi-halo">
              +qE
            </text>
            <text x="276" y="88" fontSize="9.8" fontWeight="700" className="wi-ink">
              F<Sub after=" = 0">net</Sub>
            </text>
            <text x="276" y="114" fontSize="9.8" fontWeight="700" className="wi-amber-f">
              Torque τ ≠ 0
            </text>
            <text x="276" y="136" fontSize="9" fontWeight="600" className="wi-muted">
              (Rotates only)
            </text>
          </g>
        );
      }

      case 'wi-dipole-nonuniform-e': {
        return (
          <g>
            {/* Converging E lines (stronger on right) */}
            <line x1="34" y1="36" x2="252" y2="70" className="wi-cyan-s" strokeWidth="1.4" opacity="0.72" markerEnd={`url(#${arrowCyan})`} />
            <line x1="34" y1="80" x2="252" y2="92" className="wi-cyan-s" strokeWidth="1.4" opacity="0.72" markerEnd={`url(#${arrowCyan})`} />
            <line x1="34" y1="124" x2="252" y2="114" className="wi-cyan-s" strokeWidth="1.4" opacity="0.72" markerEnd={`url(#${arrowCyan})`} />
            <line x1="34" y1="168" x2="252" y2="136" className="wi-cyan-s" strokeWidth="1.4" opacity="0.72" markerEnd={`url(#${arrowCyan})`} />
            <line x1="112" y1="130" x2="178" y2="72" className="wi-ink-s" strokeWidth="3.2" strokeLinecap="round" />
            <line x1="112" y1="130" x2="80" y2="130" className="wi-rose-s" strokeWidth="2.2" markerEnd={`url(#${arrowRose})`} />
            <line x1="178" y1="72" x2="246" y2="72" className="wi-emerald-s" strokeWidth="2.8" markerEnd={`url(#${arrowEmerald})`} />
            <path d="M 156 114 A 22 22 0 0 0 172 94" fill="none" className="wi-amber-s" strokeWidth="2" markerEnd={`url(#${arrowAmber})`} />
            <circle cx="112" cy="130" r="8" className="wi-fill-rose wi-rose-s" strokeWidth="1.5" />
            <circle cx="178" cy="72" r="8" className="wi-fill-emerald wi-emerald-s" strokeWidth="1.5" />
            <text x="112" y="133" textAnchor="middle" fontSize="8.8" fontWeight="700" className="wi-rose-f">
              −q
            </text>
            <text x="178" y="75" textAnchor="middle" fontSize="8.8" fontWeight="700" className="wi-emerald-f">
              +q
            </text>
            <text x="94" y="148" textAnchor="middle" fontSize="9" fontWeight="700" className="wi-rose-f wi-halo">
              qE<Sub>1</Sub>
            </text>
            <text x="218" y="51" textAnchor="middle" fontSize="9.2" fontWeight="700" className="wi-emerald-f wi-halo">
              qE<Sub after=" (Bigger)">2</Sub>
            </text>
            <text x="272" y="86" fontSize="9.8" fontWeight="700" className="wi-emerald-f">
              F<Sub after=" ≠ 0">net</Sub>
            </text>
            <text x="272" y="110" fontSize="9.8" fontWeight="700" className="wi-amber-f">
              Torque τ ≠ 0
            </text>
            <text x="272" y="132" fontSize="9" fontWeight="600" className="wi-muted">
              (Shifts + Rotates)
            </text>
          </g>
        );
      }

      /* ==================== CARD 3: CAPACITOR PERTURBATIONS ==================== */
      case 'wi-cap-dielectric-conn':
        return renderCapacitorScene({ hasDielectric: true, doubleSep: false, batteryConnected: true });
      case 'wi-cap-dielectric-disc':
        return renderCapacitorScene({ hasDielectric: true, doubleSep: false, batteryConnected: false });
      case 'wi-cap-double-d-conn':
        return renderCapacitorScene({ hasDielectric: false, doubleSep: true, batteryConnected: true });
      case 'wi-cap-double-d-disc':
        return renderCapacitorScene({ hasDielectric: false, doubleSep: true, batteryConnected: false });

      /* ==================== CARD 4: CIRCUITS & RESISTANCE ==================== */
      case 'wi-wire-stretch-2l': {
        return (
          <g>
            {/* Original Wire (L, A) */}
            <rect x="44" y="70" width="84" height="44" rx="6" className="wi-fill-amber wi-amber-s" strokeWidth="2" />
            <text x="86" y="96" textAnchor="middle" fontSize="10" fontWeight="700" className="wi-amber-f">
              L, Area A
            </text>
            <text x="86" y="54" textAnchor="middle" fontSize="9.6" fontWeight="700" className="wi-ink">
              Resistance R
            </text>

            <line x1="142" y1="92" x2="170" y2="92" className="wi-cyan-s" strokeWidth="2.2" markerEnd={`url(#${arrowCyan})`} />
            <text x="156" y="78" textAnchor="middle" fontSize="9" fontWeight="700" className="wi-cyan-f">
              Stretch
            </text>

            {/* Stretched Wire (2L, A/2) */}
            <rect x="182" y="81" width="168" height="22" rx="4" className="wi-fill-cyan wi-cyan-s" strokeWidth="2" />
            <text x="266" y="96" textAnchor="middle" fontSize="9.6" fontWeight="700" className="wi-cyan-f">
              Length 2L, Area A/2
            </text>
            <text x="266" y="64" textAnchor="middle" fontSize="10" fontWeight="700" className="wi-emerald-f">
              New R′ = 4R
            </text>
            <text x="190" y="164" textAnchor="middle" fontSize="9.6" fontWeight="700" className="wi-muted">
              Volume (A · L) Constant → R′ = n<Sup after=" R = 4R">2</Sup> • ρ Unchanged
            </text>
          </g>
        );
      }

      case 'wi-temp-metal-semi': {
        return (
          <g>
            {/* Left: Metal (Cu) */}
            <text x="100" y="30" textAnchor="middle" fontSize="9.8" fontWeight="700" className="wi-cyan-f">
              Metal (Cu): T↑ ⇒ τ↓ ⇒ ρ↑
            </text>
            <line x1="50" y1="158" x2="50" y2="48" className="wi-ink-s" strokeWidth="1.6" markerEnd={`url(#${arrowInk})`} />
            <line x1="46" y1="154" x2="162" y2="154" className="wi-ink-s" strokeWidth="1.6" markerEnd={`url(#${arrowInk})`} />
            <path d="M 54 146 Q 108 134, 152 60" fill="none" className="wi-cyan-s wi-glow" strokeWidth="2.8" strokeLinecap="round" />
            <text x="38" y="56" textAnchor="end" fontSize="9.6" fontWeight="700" className="wi-ink">
              ρ
            </text>
            <text x="160" y="170" textAnchor="end" fontSize="9.6" fontWeight="700" className="wi-ink">
              T
            </text>
            <text x="106" y="102" textAnchor="end" fontSize="9.2" fontWeight="700" className="wi-cyan-f">
              α &gt; 0
            </text>

            <line x1="190" y1="36" x2="190" y2="176" className="wi-guide" strokeWidth="1" strokeDasharray="3 3" />

            {/* Right: Semiconductor (Si) */}
            <text x="282" y="30" textAnchor="middle" fontSize="9.8" fontWeight="700" className="wi-rose-f">
              Semi (Si): T↑ ⇒ n↑↑ ⇒ ρ↓
            </text>
            <line x1="230" y1="158" x2="230" y2="48" className="wi-ink-s" strokeWidth="1.6" markerEnd={`url(#${arrowInk})`} />
            <line x1="226" y1="154" x2="342" y2="154" className="wi-ink-s" strokeWidth="1.6" markerEnd={`url(#${arrowInk})`} />
            <path d="M 236 60 Q 262 126, 336 144" fill="none" className="wi-rose-s wi-glow" strokeWidth="2.8" strokeLinecap="round" />
            <text x="218" y="56" textAnchor="end" fontSize="9.6" fontWeight="700" className="wi-ink">
              ρ
            </text>
            <text x="340" y="170" textAnchor="end" fontSize="9.6" fontWeight="700" className="wi-ink">
              T
            </text>
            <text x="304" y="102" fontSize="9.2" fontWeight="700" className="wi-rose-f">
              α &lt; 0
            </text>
          </g>
        );
      }

      case 'wi-wheatstone-swap': {
        // Diamond A=(100,96), B=(190,36), C=(280,96), D=(190,156)
        return (
          <g>
            {/* Outer Bridge Arms */}
            <line x1="100" y1="96" x2="190" y2="36" className="wi-cyan-s" strokeWidth="2" />
            <line x1="190" y1="36" x2="280" y2="96" className="wi-cyan-s" strokeWidth="2" />
            <line x1="100" y1="96" x2="190" y2="156" className="wi-cyan-s" strokeWidth="2" />
            <line x1="190" y1="156" x2="280" y2="96" className="wi-cyan-s" strokeWidth="2" />
            {/* Galvanometer across B-D */}
            <line x1="190" y1="36" x2="190" y2="156" className="wi-emerald-s" strokeWidth="2" />
            <circle cx="190" cy="96" r="14" className="wi-panel wi-emerald-s" strokeWidth="2" />
            <text x="190" y="100" textAnchor="middle" fontSize="10.2" fontWeight="700" className="wi-emerald-f">
              G
            </text>
            {/* Outer Battery A-C */}
            <polyline points="100,96 72,96 72,182 178,182" fill="none" className="wi-ink-s" strokeWidth="1.5" />
            <polyline points="280,96 308,96 308,182 196,182" fill="none" className="wi-ink-s" strokeWidth="1.5" />
            <line x1="178" y1="172" x2="178" y2="192" className="wi-amber-s" strokeWidth="2.2" />
            <line x1="186" y1="176" x2="186" y2="188" className="wi-rose-s" strokeWidth="2" />
            {/* Labels */}
            <text x="136" y="56" textAnchor="end" fontSize="9.6" fontWeight="700" className="wi-ink">
              R<Sub>1</Sub>
            </text>
            <text x="244" y="56" fontSize="9.6" fontWeight="700" className="wi-ink">
              R<Sub>2</Sub>
            </text>
            <text x="136" y="142" textAnchor="end" fontSize="9.6" fontWeight="700" className="wi-ink">
              R<Sub>3</Sub>
            </text>
            <text x="244" y="142" fontSize="9.6" fontWeight="700" className="wi-ink">
              R<Sub>4</Sub>
            </text>
            <text x="190" y="24" textAnchor="middle" fontSize="9.4" fontWeight="700" className="wi-amber-f">
              Swap Cell ↔ G: R<Sub after="R">1</Sub><Sub after=" = R">4</Sub><Sub after="R">2</Sub><Sub after=" Holds → I">3</Sub><Sub after=" = 0">g</Sub>
            </text>
          </g>
        );
      }

      case 'wi-cell-open-short': {
        return (
          <g>
            {/* Open Circuit */}
            <text x="100" y="28" textAnchor="middle" fontSize="9.8" fontWeight="700" className="wi-cyan-f">
              Open Circuit (R → ∞)
            </text>
            <rect x="44" y="58" width="112" height="72" rx="8" fill="none" className="wi-guide" strokeWidth="1.5" />
            {/* Break top wire with open switch */}
            <line x1="80" y1="58" x2="120" y2="58" className="wi-panel" strokeWidth="4" />
            <circle cx="84" cy="58" r="3" className="wi-cyan-f" />
            <circle cx="116" cy="58" r="3" className="wi-cyan-f" />
            <line x1="84" y1="58" x2="110" y2="42" className="wi-cyan-s" strokeWidth="2" />
            {/* Cell bottom */}
            <rect x="74" y="122" width="52" height="16" className="wi-panel" strokeWidth="0" />
            <line x1="92" y1="118" x2="92" y2="142" className="wi-amber-s" strokeWidth="2.4" />
            <line x1="104" y1="124" x2="104" y2="136" className="wi-ink-s" strokeWidth="2" />
            <text x="100" y="168" textAnchor="middle" fontSize="9.6" fontWeight="700" className="wi-cyan-f">
              I = 0 • V = ε
            </text>

            {/* Short Circuit */}
            <text x="282" y="28" textAnchor="middle" fontSize="9.8" fontWeight="700" className="wi-rose-f">
              Dead Short (R = 0)
            </text>
            <rect x="226" y="58" width="112" height="72" rx="8" fill="none" className="wi-rose-s" strokeWidth="2" />
            <line x1="258" y1="58" x2="306" y2="58" className="wi-rose-s" strokeWidth="2.4" markerEnd={`url(#${arrowRose})`} />
            <rect x="256" y="122" width="52" height="16" className="wi-panel" strokeWidth="0" />
            <line x1="274" y1="118" x2="274" y2="142" className="wi-amber-s" strokeWidth="2.4" />
            <line x1="286" y1="124" x2="286" y2="136" className="wi-ink-s" strokeWidth="2" />
            <text x="282" y="168" textAnchor="middle" fontSize="9.6" fontWeight="700" className="wi-rose-f">
              V = 0 • I<Sub after=" = ε / r">max</Sub>
            </text>
          </g>
        );
      }

      /* ==================== CARD 5: MAGNETISM & MATTER ==================== */
      case 'wi-charge-enters-b': {
        const helixPath = sampleHelix(250, 344, 108, 9, 26, 3.2);
        return (
          <g>
            {/* 0 deg Line */}
            <text x="64" y="34" textAnchor="middle" fontSize="9.4" fontWeight="700" className="wi-cyan-f">
              θ = 0° (Line)
            </text>
            <line x1="24" y1="108" x2="104" y2="108" className="wi-cyan-s wi-glow" strokeWidth="2.6" markerEnd={`url(#${arrowCyan})`} />
            <circle cx="34" cy="108" r="5" className="wi-amber-f" />

            {/* 90 deg Circle */}
            <text x="176" y="34" textAnchor="middle" fontSize="9.4" fontWeight="700" className="wi-indigo-f">
              θ = 90° (Circle)
            </text>
            <circle cx="176" cy="108" r="34" className="wi-fill-indigo wi-indigo-s wi-glow" strokeWidth="2.5" />
            <polygon points="174,70 183,74 174,78" className="wi-indigo-f" />
            <text x="176" y="112" textAnchor="middle" fontSize="8.8" fontWeight="600" className="wi-indigo-f">
              r = mv/qB
            </text>

            {/* Oblique Helix */}
            <text x="298" y="34" textAnchor="middle" fontSize="9.4" fontWeight="700" className="wi-emerald-f">
              0° &lt; θ &lt; 90° (Helix)
            </text>
            <path d={helixPath} fill="none" className="wi-emerald-s wi-glow" strokeWidth="2.4" strokeLinecap="round" />

            <text x="190" y="186" textAnchor="middle" fontSize="9.6" fontWeight="700" className="wi-amber-f">
              In ALL 3 paths: Speed v &amp; Kinetic Energy Stay Constant (W<Sub after=" = 0)">B</Sub>
            </text>
          </g>
        );
      }

      case 'wi-parallel-wires': {
        return (
          <g>
            {/* Left: Same direction ATTRACT */}
            <text x="98" y="26" textAnchor="middle" fontSize="9.8" fontWeight="700" className="wi-emerald-f">
              Same I → ATTRACT
            </text>
            <line x1="68" y1="164" x2="68" y2="48" className="wi-cyan-s wi-glow" strokeWidth="3" markerEnd={`url(#${arrowCyan})`} />
            <line x1="128" y1="164" x2="128" y2="48" className="wi-cyan-s wi-glow" strokeWidth="3" markerEnd={`url(#${arrowCyan})`} />
            <line x1="68" y1="106" x2="92" y2="106" className="wi-emerald-s" strokeWidth="2.2" markerEnd={`url(#${arrowEmerald})`} />
            <line x1="128" y1="106" x2="104" y2="106" className="wi-emerald-s" strokeWidth="2.2" markerEnd={`url(#${arrowEmerald})`} />
            <text x="58" y="88" textAnchor="end" fontSize="9.2" fontWeight="700" className="wi-cyan-f">
              I<Sub>1</Sub>
            </text>
            <text x="138" y="88" fontSize="9.2" fontWeight="700" className="wi-cyan-f">
              I<Sub>2</Sub>
            </text>

            <line x1="190" y1="30" x2="190" y2="180" className="wi-guide" strokeWidth="1" strokeDasharray="3 3" />

            {/* Right: Opposite direction REPEL */}
            <text x="282" y="26" textAnchor="middle" fontSize="9.8" fontWeight="700" className="wi-rose-f">
              Opposite I → REPEL
            </text>
            <line x1="252" y1="164" x2="252" y2="48" className="wi-cyan-s wi-glow" strokeWidth="3" markerEnd={`url(#${arrowCyan})`} />
            <line x1="312" y1="44" x2="312" y2="160" className="wi-amber-s wi-glow" strokeWidth="3" markerEnd={`url(#${arrowAmber})`} />
            <line x1="252" y1="106" x2="222" y2="106" className="wi-rose-s" strokeWidth="2.2" markerEnd={`url(#${arrowRose})`} />
            <line x1="312" y1="106" x2="342" y2="106" className="wi-rose-s" strokeWidth="2.2" markerEnd={`url(#${arrowRose})`} />

            <text x="190" y="190" textAnchor="middle" fontSize="9.5" fontWeight="700" className="wi-ink">
              Equal magnitude forces always: F<Sub after=" = F">12</Sub><Sub>21</Sub>
            </text>
          </g>
        );
      }

      case 'wi-magnet-cut': {
        return (
          <g>
            <text x="82" y="34" textAnchor="middle" fontSize="9.4" fontWeight="700" className="wi-muted">
              Original (m, l → M)
            </text>
            {renderMagnetChip(32, 86, 100, 32, true)}
            <line x1="142" y1="90" x2="178" y2="62" className="wi-cyan-s" strokeWidth="2" markerEnd={`url(#${arrowCyan})`} />
            <line x1="142" y1="112" x2="178" y2="142" className="wi-indigo-s" strokeWidth="2" markerEnd={`url(#${arrowIndigo})`} />

            {/* Longitudinal Cut */}
            <text x="274" y="28" textAnchor="middle" fontSize="9.2" fontWeight="700" className="wi-cyan-f">
              Along Length (m/2, l → M/2)
            </text>
            {renderMagnetChip(194, 38, 100, 18, true)}
            {renderMagnetChip(194, 62, 100, 18, true)}
            <text x="304" y="64" fontSize="9.2" fontWeight="700" className="wi-cyan-f">
              Each M/2
            </text>

            {/* Transverse Cut */}
            <text x="274" y="120" textAnchor="middle" fontSize="9.2" fontWeight="700" className="wi-indigo-f">
              Transverse Cut (m, l/2 → M/2)
            </text>
            {renderMagnetChip(194, 132, 48, 28, true)}
            {renderMagnetChip(252, 132, 48, 28, true)}
            <text x="308" y="150" fontSize="9.2" fontWeight="700" className="wi-indigo-f">
              Each M/2
            </text>

            <text x="190" y="192" textAnchor="middle" fontSize="9.4" fontWeight="700" className="wi-rose-f">
              Every fragment keeps both N &amp; S poles (Monopole Impossible)
            </text>
          </g>
        );
      }

      case 'wi-dia-para-b': {
        return (
          <g>
            {/* Left: Diamagnetic */}
            <text x="98" y="26" textAnchor="middle" fontSize="9.6" fontWeight="700" className="wi-rose-f">
              Diamagnetic (Strong → Weak)
            </text>
            <rect x="28" y="80" width="24" height="44" rx="4" className="wi-fill-rose wi-rose-s" strokeWidth="1.5" />
            <rect x="142" y="80" width="24" height="44" rx="4" className="wi-fill-cyan wi-cyan-s" strokeWidth="1.5" />
            <text x="40" y="106" textAnchor="middle" fontSize="9.5" fontWeight="700" className="wi-rose-f">
              N
            </text>
            <text x="154" y="106" textAnchor="middle" fontSize="9.5" fontWeight="700" className="wi-cyan-f">
              S
            </text>
            {/* Diamagnetic rod pushed vertically / perpendicular */}
            <rect x="89" y="62" width="16" height="48" rx="7" className="wi-fill-amber wi-amber-s" strokeWidth="2" />
            <line x1="97" y1="58" x2="97" y2="38" className="wi-rose-s" strokeWidth="2.1" markerEnd={`url(#${arrowRose})`} />
            <text x="98" y="168" textAnchor="middle" fontSize="9.2" fontWeight="600" className="wi-muted">
              χ &lt; 0 • Aligns ⊥ to B
            </text>

            <line x1="190" y1="30" x2="190" y2="180" className="wi-guide" strokeWidth="1" strokeDasharray="3 3" />

            {/* Right: Paramagnetic */}
            <text x="282" y="26" textAnchor="middle" fontSize="9.6" fontWeight="700" className="wi-emerald-f">
              Paramagnetic (Weak → Strong)
            </text>
            <rect x="212" y="80" width="24" height="44" rx="4" className="wi-fill-rose wi-rose-s" strokeWidth="1.5" />
            <rect x="326" y="80" width="24" height="44" rx="4" className="wi-fill-cyan wi-cyan-s" strokeWidth="1.5" />
            <text x="224" y="106" textAnchor="middle" fontSize="9.5" fontWeight="700" className="wi-rose-f">
              N
            </text>
            <text x="338" y="106" textAnchor="middle" fontSize="9.5" fontWeight="700" className="wi-cyan-f">
              S
            </text>
            <rect x="256" y="94" width="52" height="16" rx="7" className="wi-fill-emerald wi-emerald-s" strokeWidth="2" />
            <text x="282" y="168" textAnchor="middle" fontSize="9.2" fontWeight="600" className="wi-muted">
              χ &gt; 0 • Aligns ∥ to B
            </text>
          </g>
        );
      }

      /* ==================== CARD 6: EMI & AC TRAPS ==================== */
      case 'wi-magnet-closed-slit': {
        return (
          <g>
            {/* Left: Closed Ring */}
            <text x="98" y="24" textAnchor="middle" fontSize="9.8" fontWeight="700" className="wi-cyan-f">
              Closed Ring (I ≠ 0)
            </text>
            {renderMagnetChip(84, 42, 28, 52, false)}
            <ellipse cx="98" cy="136" rx="44" ry="16" className="wi-fill-cyan wi-cyan-s" strokeWidth="2.8" />
            <line x1="98" y1="126" x2="98" y2="100" className="wi-amber-s" strokeWidth="2.4" markerEnd={`url(#${arrowAmber})`} />
            <text x="150" y="114" fontSize="8.8" fontWeight="700" className="wi-amber-f">
              Lenz Drag
            </text>
            <text x="98" y="184" textAnchor="middle" fontSize="9.8" fontWeight="700" className="wi-cyan-f">
              Slowed Fall (a &lt; g)
            </text>

            <line x1="190" y1="28" x2="190" y2="188" className="wi-guide" strokeWidth="1" strokeDasharray="3 3" />

            {/* Right: Slit Ring */}
            <text x="282" y="24" textAnchor="middle" fontSize="9.8" fontWeight="700" className="wi-emerald-f">
              Slit Ring (e ≠ 0, I = 0)
            </text>
            {renderMagnetChip(268, 42, 28, 52, false)}
            <path d="M 322 142 A 44 16 0 1 1 322 130" fill="none" className="wi-emerald-s" strokeWidth="2.8" strokeLinecap="round" />
            <text x="330" y="130" fontSize="9" fontWeight="700" className="wi-rose-f">
              +
            </text>
            <text x="330" y="148" fontSize="9" fontWeight="700" className="wi-rose-f">
              − (Slit)
            </text>
            <line x1="282" y1="100" x2="282" y2="130" className="wi-emerald-s" strokeWidth="2.4" markerEnd={`url(#${arrowEmerald})`} />
            <text x="282" y="184" textAnchor="middle" fontSize="9.8" fontWeight="700" className="wi-emerald-f">
              Free Fall (Exact a = g)
            </text>
          </g>
        );
      }

      case 'wi-ac-iron-core-bulb': {
        return (
          <g>
            {/* Soft iron core sliding left into solenoid */}
            <rect x="64" y="64" width="106" height="28" rx="4" className="wi-core" strokeWidth="1.6" />
            <text x="117" y="82" textAnchor="middle" fontSize="9.4" fontWeight="700" className="wi-ink">
              Soft Iron Core
            </text>
            <line x1="56" y1="78" x2="30" y2="78" className="wi-cyan-s" strokeWidth="2" markerEnd={`url(#${arrowCyan})`} />
            {/* Solenoid Coils */}
            {[96, 114, 132, 150, 168].map((cx) => (
              <ellipse
                key={`coil-${cx}`}
                cx={cx}
                cy="78"
                rx="6"
                ry="22"
                fill="none"
                className="wi-amber-s"
                strokeWidth="2.2"
              />
            ))}
            {/* Circuit Loop + Dim Bulb + AC */}
            <polyline points="90,78 48,78 48,158 148,158" fill="none" className="wi-ink-s" strokeWidth="1.7" />
            <polyline points="174,78 264,78 264,158 184,158" fill="none" className="wi-ink-s" strokeWidth="1.7" />
            {/* AC Source */}
            <circle cx="166" cy="158" r="16" className="wi-panel wi-cyan-s" strokeWidth="1.8" />
            <text x="166" y="162" textAnchor="middle" fontSize="13" fontWeight="700" className="wi-cyan-f">
              ~
            </text>
            {/* Dim Bulb on right */}
            <circle cx="264" cy="118" r="16" className="wi-fill-amber wi-amber-s" strokeWidth="1.8" opacity="0.55" />
            <path d="M 256 122 Q 264 106, 272 122" fill="none" className="wi-amber-s" strokeWidth="1.8" />
            <text x="290" y="114" fontSize="9.8" fontWeight="700" className="wi-amber-f">
              Bulb Dims!
            </text>
            <text x="290" y="132" fontSize="9" fontWeight="600" className="wi-muted">
              L↑ ⇒ X<Sub after="↑ ⇒ I↓">L</Sub>
            </text>
          </g>
        );
      }

      case 'wi-ac-freq-doubled': {
        return (
          <g>
            <text x="190" y="24" textAnchor="middle" fontSize="9.8" fontWeight="700" className="wi-ink">
              AC Supply Frequency Doubled (ν → 2ν at Fixed V<Sub after=")">rms</Sub>
            </text>
            {/* Pure R */}
            <rect x="52" y="96" width="52" height="58" rx="6" className="wi-fill-cyan wi-cyan-s" strokeWidth="2" />
            <text x="78" y="86" textAnchor="middle" fontSize="9.6" fontWeight="700" className="wi-cyan-f">
              I Same
            </text>
            <text x="78" y="174" textAnchor="middle" fontSize="9.8" fontWeight="700" className="wi-ink">
              Pure R
            </text>

            {/* Pure L */}
            <rect x="164" y="124" width="52" height="30" rx="6" className="wi-fill-rose wi-rose-s" strokeWidth="2" />
            <text x="190" y="114" textAnchor="middle" fontSize="9.6" fontWeight="700" className="wi-rose-f">
              I / 2 (↓)
            </text>
            <text x="190" y="174" textAnchor="middle" fontSize="9.8" fontWeight="700" className="wi-ink">
              Pure L
            </text>

            {/* Pure C */}
            <rect x="276" y="48" width="52" height="106" rx="6" className="wi-fill-emerald wi-emerald-s" strokeWidth="2" />
            <text x="302" y="39" textAnchor="middle" fontSize="9.6" fontWeight="700" className="wi-emerald-f">
              2I (↑)
            </text>
            <text x="302" y="174" textAnchor="middle" fontSize="9.8" fontWeight="700" className="wi-ink">
              Pure C
            </text>
            <line x1="36" y1="154" x2="346" y2="154" className="wi-ink-s" strokeWidth="1.5" />
          </g>
        );
      }

      case 'wi-dc-transformer': {
        return (
          <g>
            {/* Laminated Core Frame */}
            <rect x="122" y="46" width="136" height="104" rx="6" fill="none" className="wi-core" strokeWidth="12" />
            {/* Primary Windings + DC Source */}
            <polyline points="42,76 116,76 116,120 42,120" fill="none" className="wi-rose-s" strokeWidth="2" />
            <line x1="42" y1="76" x2="42" y2="92" className="wi-rose-s" strokeWidth="1.8" />
            <line x1="42" y1="104" x2="42" y2="120" className="wi-rose-s" strokeWidth="1.8" />
            <line x1="30" y1="92" x2="54" y2="92" className="wi-rose-s" strokeWidth="2.4" />
            <line x1="36" y1="102" x2="48" y2="102" className="wi-rose-s" strokeWidth="2.2" />
            <text x="42" y="62" textAnchor="middle" fontSize="9.4" fontWeight="700" className="wi-rose-f">
              DC (X<Sub after=" = 0)">L</Sub>
            </text>
            <text x="82" y="144" textAnchor="middle" fontSize="9" fontWeight="700" className="wi-rose-f">
              Coil Overheats!
            </text>

            {/* Steady Flux Label */}
            <text x="190" y="102" textAnchor="middle" fontSize="9.5" fontWeight="700" className="wi-amber-f">
              dΦ/dt = 0
            </text>

            {/* Secondary + Unlit Bulb */}
            <polyline points="264,76 328,76 328,120 264,120" fill="none" className="wi-guide" strokeWidth="1.8" />
            <circle cx="328" cy="98" r="14" className="wi-panel wi-guide" strokeWidth="1.6" />
            <text x="328" y="64" textAnchor="middle" fontSize="9.4" fontWeight="700" className="wi-muted">
              V<Sub after=" = 0">s</Sub>
            </text>
            <text x="190" y="182" textAnchor="middle" fontSize="9.4" fontWeight="700" className="wi-rose-f">
              Steady DC: No Secondary Output + Primary Winding Can Burn
            </text>
          </g>
        );
      }

      /* ==================== CARD 7: CONVEX LENS CUTS & COVERINGS ==================== */
      case 'wi-lens-half-covered': {
        return (
          <g>
            <line x1="28" y1="106" x2="348" y2="106" className="wi-guide" strokeWidth="1.1" strokeDasharray="4 3" />
            {/* Full Lens + Top Half Masked */}
            <path d={biconvexPath(150, 106, 20, 56)} className="wi-slab" strokeWidth="1.8" />
            <rect x="134" y="48" width="32" height="58" rx="4" className="wi-plate" strokeWidth="1.8" />
            <text x="150" y="40" textAnchor="middle" fontSize="9.2" fontWeight="700" className="wi-muted">
              Opaque Cover
            </text>
            {/* Object & Rays through Lower Uncovered Half */}
            <line x1="68" y1="106" x2="68" y2="66" className="wi-amber-s" strokeWidth="2.4" markerEnd={`url(#${arrowAmber})`} />
            <line x1="68" y1="66" x2="150" y2="78" className="wi-rose-s" strokeWidth="1.2" strokeDasharray="3 3" opacity="0.6" />
            <polyline points="68,66 150,106 300,152" fill="none" className="wi-cyan-s" strokeWidth="1.8" />
            <polyline points="68,66 150,136 300,152" fill="none" className="wi-cyan-s" strokeWidth="1.8" />
            {/* Inverted Complete Image */}
            <line x1="300" y1="106" x2="300" y2="152" className="wi-emerald-s wi-glow" strokeWidth="2.5" markerEnd={`url(#${arrowEmerald})`} />
            <text x="68" y="56" textAnchor="middle" fontSize="9.2" fontWeight="700" className="wi-amber-f">
              Object
            </text>
            <text x="300" y="172" textAnchor="middle" fontSize="9.4" fontWeight="700" className="wi-emerald-f">
              Full Image (I / 2 Intensity)
            </text>
          </g>
        );
      }

      case 'wi-lens-cut-vertical': {
        return (
          <g>
            <text x="86" y="30" textAnchor="middle" fontSize="9.6" fontWeight="700" className="wi-cyan-f">
              Intact (f, Power P)
            </text>
            <path d={biconvexPath(86, 102, 24, 52)} className="wi-slab" strokeWidth="1.8" />
            <line x1="86" y1="46" x2="86" y2="158" className="wi-rose-s" strokeWidth="1.6" strokeDasharray="4 3" />

            <line x1="128" y1="102" x2="164" y2="102" className="wi-amber-s" strokeWidth="2" markerEnd={`url(#${arrowAmber})`} />
            <text x="146" y="90" textAnchor="middle" fontSize="8.8" fontWeight="700" className="wi-amber-f">
              Split
            </text>

            <text x="270" y="30" textAnchor="middle" fontSize="9.6" fontWeight="700" className="wi-emerald-f">
              Two Plano-Convex Halves
            </text>
            <path d={planoLeftPath(226, 102, 22, 52)} className="wi-slab" strokeWidth="1.8" />
            <path d={planoRightPath(306, 102, 22, 52)} className="wi-slab" strokeWidth="1.8" />
            <text x="218" y="172" textAnchor="middle" fontSize="9.4" fontWeight="700" className="wi-emerald-f">
              f′ = 2f, P/2
            </text>
            <text x="312" y="172" textAnchor="middle" fontSize="9.4" fontWeight="700" className="wi-emerald-f">
              f′ = 2f, P/2
            </text>
          </g>
        );
      }

      case 'wi-lens-cut-horizontal': {
        return (
          <g>
            <text x="86" y="30" textAnchor="middle" fontSize="9.6" fontWeight="700" className="wi-cyan-f">
              Intact (R<Sub after=", R">1</Sub><Sub after=")">2</Sub>
            </text>
            <path d={biconvexPath(86, 102, 24, 52)} className="wi-slab" strokeWidth="1.8" />
            <line x1="56" y1="102" x2="116" y2="102" className="wi-rose-s" strokeWidth="1.6" strokeDasharray="4 3" />

            <line x1="128" y1="102" x2="164" y2="102" className="wi-amber-s" strokeWidth="2" markerEnd={`url(#${arrowAmber})`} />

            <text x="272" y="30" textAnchor="middle" fontSize="9.6" fontWeight="700" className="wi-emerald-f">
              Radii R<Sub after=", R">1</Sub><Sub after=" Intact">2</Sub>
            </text>
            <path d="M 244 46 Q 270 68 258 90 L 230 90 Q 218 68 244 46 Z" className="wi-slab" strokeWidth="1.7" />
            <path d="M 230 116 L 258 116 Q 270 138 244 160 Q 218 138 230 116 Z" className="wi-slab" strokeWidth="1.7" />
            <text x="316" y="96" fontSize="9.6" fontWeight="700" className="wi-emerald-f">
              f Same!
            </text>
            <text x="316" y="116" fontSize="9.4" fontWeight="700" className="wi-muted">
              P Same
            </text>
            <text x="244" y="182" textAnchor="middle" fontSize="9.2" fontWeight="700" className="wi-amber-f">
              Intensity Halves Only (I / 2)
            </text>
          </g>
        );
      }

      case 'wi-lens-convex-concave': {
        return (
          <g>
            <line x1="28" y1="104" x2="352" y2="104" className="wi-guide" strokeWidth="1.1" strokeDasharray="4 3" />
            <path d={biconvexPath(158, 104, 18, 52)} className="wi-slab" strokeWidth="1.8" />
            <path d={biconcavePath(178, 104, 12, 52)} className="wi-fill-indigo wi-indigo-s" strokeWidth="1.8" />
            {[72, 136].map((ry) => (
              <line key={`cc-${ry}`} x1="42" y1={ry} x2="334" y2={ry} className="wi-cyan-s wi-glow" strokeWidth="2" markerEnd={`url(#${arrowCyan})`} />
            ))}
            <text x="150" y="38" textAnchor="end" fontSize="9.4" fontWeight="700" className="wi-cyan-f">
              +f (+P)
            </text>
            <text x="186" y="38" fontSize="9.4" fontWeight="700" className="wi-indigo-f">
              −f (−P)
            </text>
            <text x="190" y="182" textAnchor="middle" fontSize="9.6" fontWeight="700" className="wi-emerald-f">
              Net Power P = 0 → F = ∞ (Plane Glass Slab)
            </text>
          </g>
        );
      }

      /* ==================== CARD 8: LENS IMMERSION & WAVELENGTH ==================== */
      case 'wi-lens-water': {
        return (
          <g>
            <rect x="44" y="34" width="292" height="134" rx="10" className="wi-fill-cyan wi-guide" strokeWidth="1.2" strokeDasharray="3 3" />
            <line x1="28" y1="104" x2="352" y2="104" className="wi-guide" strokeWidth="1.1" strokeDasharray="4 3" />
            <path d={biconvexPath(122, 104, 18, 48)} className="wi-slab" strokeWidth="1.8" />
            {[74, 134].map((ry) => (
              <polyline
                key={`lw-${ry}`}
                points={`48,${ry} 122,${ry} 316,104`}
                fill="none"
                className="wi-cyan-s wi-glow"
                strokeWidth="2"
              />
            ))}
            {/* Air reference dashed rays */}
            <line x1="122" y1="74" x2="188" y2="104" className="wi-guide" strokeWidth="1.2" strokeDasharray="3 3" />
            <circle cx="188" cy="104" r="3.4" className="wi-muted" />
            <circle cx="316" cy="104" r="4" className="wi-amber-f" />
            <text x="64" y="52" fontSize="9.2" fontWeight="700" className="wi-cyan-f">
              Water (n = 1.33 &lt; n<Sub after=" = 1.5)">g</Sub>
            </text>
            <text x="188" y="122" textAnchor="middle" fontSize="8.8" fontWeight="700" className="wi-muted">
              f<Sub>air</Sub>
            </text>
            <text x="316" y="124" textAnchor="middle" fontSize="9.6" fontWeight="700" className="wi-amber-f">
              f<Sub after=" ≈ 4f">w</Sub><Sub>air</Sub>
            </text>
            <text x="190" y="188" textAnchor="middle" fontSize="9.4" fontWeight="700" className="wi-emerald-f">
              Stays Converging • Focal Length Increases 4×
            </text>
          </g>
        );
      }

      case 'wi-lens-same-index': {
        return (
          <g>
            <rect x="44" y="34" width="292" height="134" rx="10" className="wi-fill-indigo wi-guide" strokeWidth="1.2" strokeDasharray="3 3" />
            <line x1="28" y1="104" x2="352" y2="104" className="wi-guide" strokeWidth="1.1" strokeDasharray="4 3" />
            <path d={biconvexPath(172, 104, 18, 48)} fill="none" className="wi-guide" strokeWidth="1.6" strokeDasharray="4 3" />
            {[74, 134].map((ry) => (
              <line key={`si-${ry}`} x1="48" y1={ry} x2="332" y2={ry} className="wi-indigo-s wi-glow" strokeWidth="2.1" markerEnd={`url(#${arrowIndigo})`} />
            ))}
            <text x="64" y="52" fontSize="9.2" fontWeight="700" className="wi-indigo-f">
              Same Liquid (n<Sub after=" = n">l</Sub><Sub after=" = 1.5)">g</Sub>
            </text>
            <text x="190" y="188" textAnchor="middle" fontSize="9.5" fontWeight="700" className="wi-indigo-f">
              Zero Refraction (f → ∞, P = 0) • Lens Turns Invisible!
            </text>
          </g>
        );
      }

      case 'wi-lens-denser-liquid': {
        return (
          <g>
            <rect x="44" y="34" width="292" height="134" rx="10" className="wi-fill-amber wi-guide" strokeWidth="1.2" strokeDasharray="3 3" />
            <line x1="28" y1="104" x2="352" y2="104" className="wi-guide" strokeWidth="1.1" strokeDasharray="4 3" />
            <path d={biconvexPath(162, 104, 18, 48)} className="wi-slab" strokeWidth="1.8" />
            {/* Diverging outward in CS2 */}
            <polyline points="52,76 162,76 312,48" fill="none" className="wi-amber-s wi-glow" strokeWidth="2.2" markerEnd={`url(#${arrowAmber})`} />
            <polyline points="52,132 162,132 312,160" fill="none" className="wi-amber-s wi-glow" strokeWidth="2.2" markerEnd={`url(#${arrowAmber})`} />
            <line x1="162" y1="76" x2="86" y2="104" className="wi-rose-s" strokeWidth="1.2" strokeDasharray="3 3" />
            <line x1="162" y1="132" x2="86" y2="104" className="wi-rose-s" strokeWidth="1.2" strokeDasharray="3 3" />
            <circle cx="86" cy="104" r="3.6" className="wi-rose-f" />
            <text x="64" y="52" fontSize="9.2" fontWeight="700" className="wi-amber-f">
              CS<Sub after=" (n = 1.63 &gt; n">2</Sub><Sub after=")">g</Sub>
            </text>
            <text x="86" y="122" textAnchor="middle" fontSize="9" fontWeight="700" className="wi-rose-f">
              Virtual F (−)
            </text>
            <text x="190" y="188" textAnchor="middle" fontSize="9.5" fontWeight="700" className="wi-rose-f">
              Nature Reverses! Convex Glass Diverges Like a Concave Lens
            </text>
          </g>
        );
      }

      case 'wi-red-vs-blue-light': {
        return (
          <g>
            <line x1="28" y1="108" x2="352" y2="108" className="wi-guide" strokeWidth="1.1" strokeDasharray="4 3" />
            <path d={biconvexPath(112, 108, 18, 52)} className="wi-slab" strokeWidth="1.8" />
            {/* Incident beam */}
            <line x1="36" y1="76" x2="112" y2="76" className="wi-ink-s" strokeWidth="2.2" />
            <line x1="36" y1="140" x2="112" y2="140" className="wi-ink-s" strokeWidth="2.2" />
            {/* Violet/Blue steeper focus */}
            <polyline points="112,76 218,108 112,140" fill="none" className="wi-indigo-s wi-glow" strokeWidth="2.1" />
            {/* Red gentler longer focus */}
            <polyline points="112,76 308,108 112,140" fill="none" className="wi-rose-s wi-glow" strokeWidth="2.1" />
            <circle cx="218" cy="108" r="4" className="wi-indigo-f" />
            <circle cx="308" cy="108" r="4" className="wi-rose-f" />
            <text x="218" y="126" textAnchor="middle" fontSize="9.5" fontWeight="700" className="wi-indigo-f">
              F<Sub after=" (n">V</Sub><Sub after=" Larger)">V</Sub>
            </text>
            <text x="308" y="126" textAnchor="middle" fontSize="9.5" fontWeight="700" className="wi-rose-f">
              F<Sub after=" (n">R</Sub><Sub after=" Smaller)">R</Sub>
            </text>
            <text x="190" y="182" textAnchor="middle" fontSize="9.5" fontWeight="700" className="wi-ink">
              Red Light (λ↑ ⇒ n↓): Lens f<Sub after=" &gt; f">R</Sub><Sub after=" • Prism δ">V</Sub><Sub after=" &lt; δ">R</Sub><Sub>V</Sub>
            </text>
          </g>
        );
      }

      /* ==================== CARD 9: YDSE PERTURBATIONS ==================== */
      case 'wi-ydse-water': {
        const airWave = sampleSine(42, 166, 102, 26, 2.5);
        const waterWave = sampleSine(214, 338, 102, 26, 4.2);
        return (
          <g>
            <text x="104" y="30" textAnchor="middle" fontSize="9.6" fontWeight="700" className="wi-amber-f">
              In Air (λ, Wider β)
            </text>
            <path d={airWave} fill="none" className="wi-amber-s wi-glow" strokeWidth="2.5" strokeLinecap="round" />
            <text x="104" y="156" textAnchor="middle" fontSize="9.2" fontWeight="700" className="wi-amber-f">
              β = λD / d
            </text>

            <line x1="190" y1="28" x2="190" y2="176" className="wi-guide" strokeWidth="1" strokeDasharray="3 3" />

            <rect x="202" y="42" width="148" height="100" rx="8" className="wi-fill-cyan wi-guide" strokeWidth="1" strokeDasharray="3 3" />
            <text x="276" y="30" textAnchor="middle" fontSize="9.6" fontWeight="700" className="wi-cyan-f">
              In Water (n = 1.33)
            </text>
            <path d={waterWave} fill="none" className="wi-cyan-s wi-glow" strokeWidth="2.5" strokeLinecap="round" />
            <text x="276" y="156" textAnchor="middle" fontSize="9.2" fontWeight="700" className="wi-cyan-f">
              β′ = β / n &amp; θ′ = θ / n
            </text>
            <text x="190" y="188" textAnchor="middle" fontSize="9.2" fontWeight="600" className="wi-muted">
              Light slows in water (λ′ = λ/n) → Fringes pack closer!
            </text>
          </g>
        );
      }

      case 'wi-ydse-d-vs-D': {
        return (
          <g>
            {/* Case A: d -> 2d */}
            <text x="98" y="28" textAnchor="middle" fontSize="9.6" fontWeight="700" className="wi-rose-f">
              Slit Gap d → 2d
            </text>
            <rect x="34" y="42" width="6" height="44" className="wi-plate" />
            <rect x="34" y="100" width="6" height="44" className="wi-plate" />
            <line x1="42" y1="64" x2="156" y2="92" className="wi-rose-s" strokeWidth="1.5" />
            <line x1="42" y1="122" x2="156" y2="92" className="wi-rose-s" strokeWidth="1.5" />
            <line x1="158" y1="42" x2="158" y2="146" className="wi-ink-s" strokeWidth="2.2" />
            <text x="98" y="168" textAnchor="middle" fontSize="9.4" fontWeight="700" className="wi-rose-f">
              β → β / 2 • θ → θ / 2
            </text>

            <line x1="190" y1="24" x2="190" y2="180" className="wi-guide" strokeWidth="1" strokeDasharray="3 3" />

            {/* Case B: D -> 2D */}
            <text x="284" y="28" textAnchor="middle" fontSize="9.6" fontWeight="700" className="wi-emerald-f">
              Screen D → 2D
            </text>
            <rect x="216" y="70" width="6" height="44" className="wi-plate" />
            <line x1="222" y1="84" x2="346" y2="56" className="wi-emerald-s" strokeWidth="1.6" />
            <line x1="222" y1="100" x2="346" y2="128" className="wi-emerald-s" strokeWidth="1.6" />
            <line x1="348" y1="42" x2="348" y2="146" className="wi-emerald-s" strokeWidth="2.2" />
            <text x="284" y="168" textAnchor="middle" fontSize="9.4" fontWeight="700" className="wi-emerald-f">
              β → 2β • θ Same!
            </text>
          </g>
        );
      }

      case 'wi-ydse-white-light': {
        return (
          <g>
            {/* Central bright white band */}
            <rect x="174" y="38" width="32" height="106" rx="4" className="wi-panel wi-ink-s" strokeWidth="1.8" />
            <text x="190" y="96" textAnchor="middle" fontSize="9.4" fontWeight="700" className="wi-ink">
              WHITE
            </text>
            {/* Inner Violet + Outer Red fringes */}
            <rect x="148" y="42" width="12" height="98" rx="2" className="wi-fill-indigo wi-indigo-s" strokeWidth="1.3" />
            <rect x="220" y="42" width="12" height="98" rx="2" className="wi-fill-indigo wi-indigo-s" strokeWidth="1.3" />
            <rect x="128" y="42" width="14" height="98" rx="2" className="wi-fill-rose wi-rose-s" strokeWidth="1.3" />
            <rect x="238" y="42" width="14" height="98" rx="2" className="wi-fill-rose wi-rose-s" strokeWidth="1.3" />
            <rect x="52" y="46" width="66" height="90" rx="4" className="wi-surface" strokeWidth="1.2" />
            <rect x="262" y="46" width="66" height="90" rx="4" className="wi-surface" strokeWidth="1.2" />
            <text x="85" y="95" textAnchor="middle" fontSize="8.8" fontWeight="600" className="wi-muted">
              Uniform
            </text>
            <text x="295" y="95" textAnchor="middle" fontSize="8.8" fontWeight="600" className="wi-muted">
              Uniform
            </text>
            <text x="190" y="166" textAnchor="middle" fontSize="9.4" fontWeight="700" className="wi-cyan-f">
              x = 0: White (Δx = 0) • Violet Nearest • Red Farthest
            </text>
            <text x="190" y="186" textAnchor="middle" fontSize="9" fontWeight="600" className="wi-muted">
              Coloured fringes near centre wash into uniform illumination
            </text>
          </g>
        );
      }

      case 'wi-ydse-incoherent': {
        return (
          <g>
            {/* Left: 1 Slit Closed -> Diffraction */}
            <text x="98" y="28" textAnchor="middle" fontSize="9.6" fontWeight="700" className="wi-cyan-f">
              1 Slit Closed → Diffraction
            </text>
            <path d="M 30 144 C 52 144, 62 128, 70 138 C 78 144, 84 44, 98 44 C 112 44, 118 144, 126 138 C 134 128, 144 144, 166 144" fill="none" className="wi-cyan-s wi-glow" strokeWidth="2.5" />
            <text x="98" y="168" textAnchor="middle" fontSize="9" fontWeight="600" className="wi-muted">
              Wide central peak (2λD/a)
            </text>

            <line x1="190" y1="26" x2="190" y2="178" className="wi-guide" strokeWidth="1" strokeDasharray="3 3" />

            {/* Right: 2 Bulbs -> Incoherent Uniform */}
            <text x="282" y="28" textAnchor="middle" fontSize="9.6" fontWeight="700" className="wi-amber-f">
              2 Independent Bulbs
            </text>
            <circle cx="248" cy="70" r="14" className="wi-fill-amber wi-amber-s" strokeWidth="1.8" />
            <circle cx="316" cy="70" r="14" className="wi-fill-amber wi-amber-s" strokeWidth="1.8" />
            <line x1="216" y1="138" x2="348" y2="138" className="wi-amber-s wi-glow" strokeWidth="2.8" />
            <text x="282" y="126" textAnchor="middle" fontSize="9.2" fontWeight="700" className="wi-amber-f">
              Flat I = I<Sub after=" + I">1</Sub><Sub>2</Sub>
            </text>
            <text x="282" y="168" textAnchor="middle" fontSize="9" fontWeight="600" className="wi-muted">
              No sustained interference
            </text>
          </g>
        );
      }

      /* ==================== CARD 10: DUAL NATURE TWISTS ==================== */
      case 'wi-pe-intensity-2x': {
        return (
          <g>
            <line x1="184" y1="176" x2="184" y2="26" className="wi-ink-s" strokeWidth="1.6" markerEnd={`url(#${arrowInk})`} />
            <line x1="48" y1="168" x2="338" y2="168" className="wi-ink-s" strokeWidth="1.6" markerEnd={`url(#${arrowInk})`} />
            {/* 2I Curve */}
            <path d="M 88 168 C 120 166, 150 56, 204 54 L 328 54" fill="none" className="wi-cyan-s wi-glow" strokeWidth="2.8" strokeLinecap="round" />
            {/* 1I Curve */}
            <path d="M 88 168 C 122 167, 152 112, 204 110 L 328 110" fill="none" className="wi-amber-s wi-glow" strokeWidth="2.6" strokeLinecap="round" />
            <circle cx="88" cy="168" r="4" className="wi-rose-f" />
            <text x="88" y="186" textAnchor="middle" fontSize="9.6" fontWeight="700" className="wi-rose-f">
              −V<Sub after=" (Same!)">0</Sub>
            </text>
            <text x="278" y="46" textAnchor="middle" fontSize="9.6" fontWeight="700" className="wi-cyan-f">
              2I (Double Intensity)
            </text>
            <text x="278" y="100" textAnchor="middle" fontSize="9.6" fontWeight="700" className="wi-amber-f">
              I (Original)
            </text>
            <text x="174" y="34" textAnchor="end" fontSize="10" fontWeight="700" className="wi-ink">
              Photocurrent
            </text>
            <text x="342" y="184" textAnchor="end" fontSize="9.6" fontWeight="700" className="wi-ink">
              +V
            </text>
          </g>
        );
      }

      case 'wi-pe-freq-up': {
        return (
          <g>
            <line x1="204" y1="176" x2="204" y2="26" className="wi-ink-s" strokeWidth="1.6" markerEnd={`url(#${arrowInk})`} />
            <line x1="48" y1="168" x2="342" y2="168" className="wi-ink-s" strokeWidth="1.6" markerEnd={`url(#${arrowInk})`} />
            <path d="M 68 168 C 110 164, 150 64, 218 64 L 332 64" fill="none" className="wi-cyan-s wi-glow" strokeWidth="2.8" strokeLinecap="round" />
            <path d="M 122 168 C 154 162, 180 64, 218 64" fill="none" className="wi-amber-s wi-glow" strokeWidth="2.6" strokeLinecap="round" />
            <circle cx="68" cy="168" r="3.8" className="wi-cyan-f" />
            <circle cx="122" cy="168" r="3.8" className="wi-amber-f" />
            <text x="68" y="186" textAnchor="middle" fontSize="9.4" fontWeight="700" className="wi-cyan-f">
              −V<Sub>02</Sub>
            </text>
            <text x="122" y="186" textAnchor="middle" fontSize="9.4" fontWeight="700" className="wi-amber-f">
              −V<Sub>01</Sub>
            </text>
            <text x="278" y="54" textAnchor="middle" fontSize="9.6" fontWeight="700" className="wi-emerald-f">
              Same Saturation I<Sub>sat</Sub>
            </text>
            <text x="108" y="96" fontSize="9.5" fontWeight="700" className="wi-cyan-f">
              ν<Sub after=" &gt; ν">2</Sub><Sub>1</Sub>
            </text>
          </g>
        );
      }

      case 'wi-pe-below-thresh': {
        return (
          <g>
            <rect x="196" y="42" width="18" height="122" rx="3" className="wi-plate" strokeWidth="1.8" />
            <text x="205" y="34" textAnchor="middle" fontSize="9.2" fontWeight="700" className="wi-muted">
              Metal (φ<Sub after=")">0</Sub>
            </text>
            {/* Weak red photon squiggles bouncing away */}
            <path d={sampleSine(56, 188, 74, 6, 3.5)} fill="none" className="wi-rose-s" strokeWidth="2.1" markerEnd={`url(#${arrowRose})`} />
            <path d={sampleSine(56, 188, 126, 6, 3.5)} fill="none" className="wi-rose-s" strokeWidth="2.1" markerEnd={`url(#${arrowRose})`} />
            <text x="116" y="58" textAnchor="middle" fontSize="9.5" fontWeight="700" className="wi-rose-f">
              hν &lt; φ<Sub after=" (Red photons)">0</Sub>
            </text>
            <text x="292" y="94" textAnchor="middle" fontSize="10.2" fontWeight="700" className="wi-rose-f">
              0 Electrons!
            </text>
            <text x="292" y="114" textAnchor="middle" fontSize="9.2" fontWeight="600" className="wi-muted">
              I = 0 mA even at
            </text>
            <text x="292" y="130" textAnchor="middle" fontSize="9.2" fontWeight="600" className="wi-muted">
              extreme brightness
            </text>
          </g>
        );
      }

      case 'wi-debroglie-4v': {
        const longWave = sampleSine(36, 166, 98, 22, 2);
        const shortWave = sampleSine(214, 344, 98, 22, 4);
        return (
          <g>
            <text x="101" y="34" textAnchor="middle" fontSize="9.6" fontWeight="700" className="wi-amber-f">
              Potential V (p, λ)
            </text>
            <path d={longWave} fill="none" className="wi-amber-s wi-glow" strokeWidth="2.6" strokeLinecap="round" />
            <text x="101" y="150" textAnchor="middle" fontSize="9.4" fontWeight="700" className="wi-amber-f">
              λ = h / p
            </text>

            <line x1="176" y1="98" x2="204" y2="98" className="wi-cyan-s" strokeWidth="2.2" markerEnd={`url(#${arrowCyan})`} />
            <text x="190" y="84" textAnchor="middle" fontSize="9" fontWeight="700" className="wi-cyan-f">
              4V
            </text>

            <text x="279" y="34" textAnchor="middle" fontSize="9.6" fontWeight="700" className="wi-cyan-f">
              Potential 4V (2p, λ / 2)
            </text>
            <path d={shortWave} fill="none" className="wi-cyan-s wi-glow" strokeWidth="2.6" strokeLinecap="round" />
            <text x="279" y="150" textAnchor="middle" fontSize="9.4" fontWeight="700" className="wi-cyan-f">
              λ′ = λ / 2 • p′ = 2p
            </text>
            <text x="190" y="184" textAnchor="middle" fontSize="9.2" fontWeight="600" className="wi-muted">
              λ ∝ 1 / √V → Quadruple voltage to halve wavelength
            </text>
          </g>
        );
      }

      /* ==================== CARD 11: ATOMS & NUCLEI ==================== */
      case 'wi-bohr-2-to-1': {
        return (
          <g>
            <circle cx="132" cy="105" r="72" fill="none" className="wi-indigo-s" strokeWidth="1.8" strokeDasharray="5 3" />
            <circle cx="132" cy="105" r="32" className="wi-fill-cyan wi-cyan-s wi-glow" strokeWidth="2" />
            <circle cx="132" cy="105" r="8" className="wi-rose-f" />
            <text x="132" y="108" textAnchor="middle" fontSize="8.8" fontWeight="700" className="wi-ink wi-halo">
              +Ze
            </text>
            {/* Jump arrow from n=2 to n=1 */}
            <circle cx="132" cy="33" r="4.5" className="wi-indigo-f" />
            <line x1="132" y1="39" x2="132" y2="67" className="wi-amber-s" strokeWidth="2.3" markerEnd={`url(#${arrowAmber})`} />
            <circle cx="132" cy="73" r="4.5" className="wi-cyan-f" />
            {/* Emitted photon wave out */}
            <path d={sampleSine(146, 224, 52, 5, 3.5)} fill="none" className="wi-amber-s wi-glow" strokeWidth="2" markerEnd={`url(#${arrowAmber})`} />
            <text x="232" y="55" fontSize="9.6" fontWeight="700" className="wi-amber-f">
              10.2 eV Photon (UV)
            </text>
            <text x="232" y="92" fontSize="9.6" fontWeight="700" className="wi-cyan-f">
              r → r/4 • v → 2v
            </text>
            <text x="232" y="116" fontSize="9.6" fontWeight="700" className="wi-emerald-f">
              Kinetic K → 4K (↑)
            </text>
            <text x="232" y="140" fontSize="9.6" fontWeight="700" className="wi-rose-f">
              Total E &amp; U Drop (↓)
            </text>
            <text x="132" y="194" textAnchor="middle" fontSize="9" fontWeight="700" className="wi-indigo-f">
              n = 2 → n = 1
            </text>
          </g>
        );
      }

      case 'wi-rutherford-b0': {
        return (
          <g>
            <line x1="36" y1="104" x2="344" y2="104" className="wi-guide" strokeWidth="1.2" strokeDasharray="4 3" />
            <circle cx="294" cy="104" r="22" className="wi-fill-rose wi-rose-s" strokeWidth="2" />
            <text x="294" y="108" textAnchor="middle" fontSize="10" fontWeight="700" className="wi-rose-f">
              +Ze
            </text>
            {/* Alpha particle incoming & rebounding */}
            <line x1="60" y1="96" x2="210" y2="96" className="wi-cyan-s wi-glow" strokeWidth="2.3" markerEnd={`url(#${arrowCyan})`} />
            <line x1="210" y1="112" x2="60" y2="112" className="wi-amber-s wi-glow" strokeWidth="2.3" markerEnd={`url(#${arrowAmber})`} />
            <path d="M 210 96 A 8 8 0 0 1 210 112" fill="none" className="wi-rose-s" strokeWidth="2.3" />
            <circle cx="218" cy="104" r="4" className="wi-emerald-f" />
            <line x1="218" y1="104" x2="218" y2="144" className="wi-guide" strokeWidth="1.1" strokeDasharray="3 2" />
            <line x1="294" y1="126" x2="294" y2="144" className="wi-guide" strokeWidth="1.1" strokeDasharray="3 2" />
            <text x="256" y="156" textAnchor="middle" fontSize="9.4" fontWeight="700" className="wi-emerald-f">
              ← r<Sub after=" →">0</Sub>
            </text>
            <text x="130" y="82" textAnchor="middle" fontSize="9.4" fontWeight="700" className="wi-cyan-f">
              Head-on α (b = 0)
            </text>
            <text x="130" y="132" textAnchor="middle" fontSize="9.4" fontWeight="700" className="wi-amber-f">
              Rebounds (θ = 180°)
            </text>
          </g>
        );
      }

      case 'wi-nucleus-8a': {
        return (
          <g>
            <circle cx="96" cy="98" r="24" className="wi-fill-indigo wi-indigo-s wi-glow" strokeWidth="2" />
            <text x="96" y="102" textAnchor="middle" fontSize="9.6" fontWeight="700" className="wi-indigo-f">
              A (R)
            </text>
            <line x1="142" y1="98" x2="180" y2="98" className="wi-cyan-s" strokeWidth="2.2" markerEnd={`url(#${arrowCyan})`} />
            <text x="161" y="86" textAnchor="middle" fontSize="9.2" fontWeight="700" className="wi-cyan-f">
              × 8 A
            </text>

            <circle cx="258" cy="98" r="48" className="wi-fill-cyan wi-cyan-s wi-glow" strokeWidth="2.2" />
            <text x="258" y="96" textAnchor="middle" fontSize="9.8" fontWeight="700" className="wi-cyan-f">
              8A
            </text>
            <text x="258" y="112" textAnchor="middle" fontSize="9.2" fontWeight="700" className="wi-cyan-f">
              R′ = 2R
            </text>
            <text x="190" y="176" textAnchor="middle" fontSize="9.6" fontWeight="700" className="wi-emerald-f">
              Vol → 8V, Radius → 2R, Yet Density ρ Same!
            </text>
          </g>
        );
      }

      case 'wi-fusion-vs-fission': {
        return (
          <g>
            <line x1="52" y1="168" x2="52" y2="26" className="wi-ink-s" strokeWidth="1.6" markerEnd={`url(#${arrowInk})`} />
            <line x1="48" y1="164" x2="342" y2="164" className="wi-ink-s" strokeWidth="1.6" markerEnd={`url(#${arrowInk})`} />
            <path d="M 64 146 L 80 78 L 96 104 L 116 64 L 182 46 L 260 56 L 326 68" fill="none" className="wi-indigo-s wi-glow" strokeWidth="2.6" strokeLinejoin="round" />
            <circle cx="182" cy="46" r="4.2" className="wi-emerald-f" />
            <text x="182" y="34" textAnchor="middle" fontSize="9.4" fontWeight="700" className="wi-emerald-f">
              Fe<Sup after=" Peak (8.75 MeV)">56</Sup>
            </text>
            <line x1="70" y1="146" x2="108" y2="96" className="wi-cyan-s" strokeWidth="2.2" markerEnd={`url(#${arrowCyan})`} />
            <text x="116" y="114" fontSize="9.2" fontWeight="700" className="wi-cyan-f">
              Fusion ↑
            </text>
            <line x1="316" y1="92" x2="236" y2="66" className="wi-rose-s" strokeWidth="2.2" markerEnd={`url(#${arrowRose})`} />
            <text x="276" y="106" textAnchor="middle" fontSize="9.2" fontWeight="700" className="wi-rose-f">
              ← Fission
            </text>
            <text x="196" y="186" textAnchor="middle" fontSize="9.2" fontWeight="700" className="wi-emerald-f">
              Both Gain BE/A &amp; Lose Mass (Q = Δmc<Sup after=" &gt; 0)">2</Sup>
            </text>
          </g>
        );
      }

      /* ==================== CARD 12: SEMICONDUCTORS ==================== */
      case 'wi-diode-forward': {
        return (
          <g>
            {/* Narrowed Depletion Band */}
            <rect x="64" y="54" width="114" height="58" rx="4" className="wi-fill-rose wi-rose-s" strokeWidth="1.7" />
            <rect x="178" y="54" width="24" height="58" className="wi-surface" strokeWidth="1.4" strokeDasharray="3 2" />
            <rect x="202" y="54" width="114" height="58" rx="4" className="wi-fill-cyan wi-cyan-s" strokeWidth="1.7" />
            <text x="116" y="88" textAnchor="middle" fontSize="11" fontWeight="700" className="wi-rose-f">
              p (+ Holes →)
            </text>
            <text x="262" y="88" textAnchor="middle" fontSize="11" fontWeight="700" className="wi-cyan-f">
              n (← e<Sup after=")">−</Sup>
            </text>
            <text x="190" y="42" textAnchor="middle" fontSize="9.2" fontWeight="700" className="wi-emerald-f">
              Thin W (Barrier ↓)
            </text>
            {/* Battery p(+)-n(-) */}
            <polyline points="64,84 44,84 44,154 176,154" fill="none" className="wi-ink-s" strokeWidth="1.6" />
            <polyline points="316,84 336,84 336,154 196,154" fill="none" className="wi-ink-s" strokeWidth="1.6" />
            <line x1="176" y1="142" x2="176" y2="166" className="wi-rose-s" strokeWidth="2.4" />
            <line x1="188" y1="148" x2="188" y2="160" className="wi-cyan-s" strokeWidth="2.2" />
            <text x="190" y="186" textAnchor="middle" fontSize="9.5" fontWeight="700" className="wi-emerald-f">
              Strong Majority Current (mA) Flows Easily
            </text>
          </g>
        );
      }

      case 'wi-diode-reverse': {
        return (
          <g>
            {/* Widened Depletion Band */}
            <rect x="64" y="54" width="76" height="58" rx="4" className="wi-fill-rose wi-rose-s" strokeWidth="1.7" />
            <rect x="140" y="54" width="100" height="58" className="wi-fill-amber wi-amber-s" strokeWidth="1.6" strokeDasharray="4 2" />
            <rect x="240" y="54" width="76" height="58" rx="4" className="wi-fill-cyan wi-cyan-s" strokeWidth="1.7" />
            <text x="102" y="88" textAnchor="middle" fontSize="10.2" fontWeight="700" className="wi-rose-f">
              ← p
            </text>
            <text x="278" y="88" textAnchor="middle" fontSize="10.2" fontWeight="700" className="wi-cyan-f">
              n →
            </text>
            <text x="190" y="88" textAnchor="middle" fontSize="9.4" fontWeight="700" className="wi-amber-f">
              Wide W (V<Sub after=" ↑)">B</Sub>
            </text>
            {/* Reverse Battery p(-)-n(+) */}
            <polyline points="64,84 44,84 44,154 182,154" fill="none" className="wi-ink-s" strokeWidth="1.6" />
            <polyline points="316,84 336,84 336,154 198,154" fill="none" className="wi-ink-s" strokeWidth="1.6" />
            <line x1="182" y1="148" x2="182" y2="160" className="wi-rose-s" strokeWidth="2.2" />
            <line x1="192" y1="142" x2="192" y2="166" className="wi-cyan-s" strokeWidth="2.4" />
            <text x="190" y="186" textAnchor="middle" fontSize="9.5" fontWeight="700" className="wi-rose-f">
              Majority Blocked • Only Tiny Minority Drift (μA)
            </text>
          </g>
        );
      }

      case 'wi-doping-increased': {
        return (
          <g>
            {/* Light Doping */}
            <text x="98" y="30" textAnchor="middle" fontSize="9.4" fontWeight="700" className="wi-muted">
              Light Doping
            </text>
            <rect x="34" y="48" width="128" height="44" rx="4" className="wi-surface" strokeWidth="1.5" />
            <rect x="74" y="48" width="48" height="44" className="wi-fill-amber wi-amber-s" strokeWidth="1.4" />
            <text x="98" y="74" textAnchor="middle" fontSize="8.8" fontWeight="700" className="wi-amber-f">
              Wide W
            </text>

            {/* Heavy Doping */}
            <text x="282" y="30" textAnchor="middle" fontSize="9.4" fontWeight="700" className="wi-emerald-f">
              Heavy Doping (N↑↑)
            </text>
            <rect x="218" y="48" width="128" height="44" rx="4" className="wi-fill-cyan wi-cyan-s" strokeWidth="1.7" />
            <rect x="275" y="48" width="14" height="44" className="wi-fill-rose wi-rose-s" strokeWidth="1.4" />
            <text x="282" y="114" textAnchor="middle" fontSize="9.4" fontWeight="700" className="wi-rose-f">
              Narrow W
            </text>

            <line x1="170" y1="70" x2="206" y2="70" className="wi-emerald-s" strokeWidth="2.2" markerEnd={`url(#${arrowEmerald})`} />
            <text x="190" y="168" textAnchor="middle" fontSize="9.6" fontWeight="700" className="wi-emerald-f">
              Conductivity σ Surges ↑ • Depletion Width Shrinks ↓
            </text>
          </g>
        );
      }

      case 'wi-semi-0k': {
        return (
          <g>
            {/* Conduction Band Empty */}
            <rect x="86" y="42" width="208" height="36" rx="4" className="wi-surface" strokeWidth="1.6" strokeDasharray="4 3" />
            <text x="190" y="64" textAnchor="middle" fontSize="9.6" fontWeight="700" className="wi-muted">
              Conduction Band (0 Free Electrons)
            </text>
            {/* Energy Gap */}
            <line x1="190" y1="82" x2="190" y2="114" className="wi-rose-s" strokeWidth="1.5" strokeDasharray="3 2" />
            <text x="198" y="102" fontSize="9.2" fontWeight="700" className="wi-rose-f">
              E<Sub after=" ≈ 1.1 eV (Empty Gap)">g</Sub>
            </text>
            {/* Valence Band Full */}
            <rect x="86" y="118" width="208" height="36" rx="4" className="wi-fill-indigo wi-indigo-s" strokeWidth="1.8" />
            <text x="190" y="140" textAnchor="middle" fontSize="9.6" fontWeight="700" className="wi-indigo-f">
              Valence Band (100% Locked Bonds)
            </text>
            <text x="190" y="182" textAnchor="middle" fontSize="9.8" fontWeight="700" className="wi-rose-f">
              At T = 0 K: Pure Semiconductor = Perfect INSULATOR
            </text>
          </g>
        );
      }

      /* ==================== CARD 13: CLASS X LIGHT ==================== */
      case 'wi-x-normal-incidence': {
        return (
          <g>
            <rect x="96" y="86" width="188" height="62" rx="4" className="wi-slab" strokeWidth="1.8" />
            <line x1="190" y1="24" x2="190" y2="184" className="wi-cyan-s wi-glow" strokeWidth="2.8" markerEnd={`url(#${arrowCyan})`} />
            <polyline points="190,74 202,74 202,86" fill="none" className="wi-ink-s" strokeWidth="1.4" />
            <text x="202" y="54" fontSize="9.4" fontWeight="700" className="wi-cyan-f">
              ∠i = 0° (Along Normal)
            </text>
            <text x="142" y="121" textAnchor="middle" fontSize="9.4" fontWeight="700" className="wi-ink">
              Glass (n = 1.5)
            </text>
            <text x="237" y="121" textAnchor="middle" fontSize="9.4" fontWeight="700" className="wi-ink">
              v↓ &amp; λ↓
            </text>
            <text x="204" y="170" fontSize="9.4" fontWeight="700" className="wi-emerald-f">
              ∠r = 0° (Undeviated!)
            </text>
          </g>
        );
      }

      case 'wi-x-mirror-half': {
        return (
          <g>
            <line x1="28" y1="106" x2="328" y2="106" className="wi-guide" strokeWidth="1.1" strokeDasharray="4 3" />
            {/* Concave mirror */}
            <path d="M 272 42 Q 302 106 272 170" fill="none" className="wi-cyan-s wi-glow" strokeWidth="3.2" strokeLinecap="round" />
            {/* Black cover on lower half */}
            <path d="M 284 106 Q 282 138 272 170" fill="none" className="wi-ink-s" strokeWidth="7" strokeLinecap="round" opacity="0.65" />
            <text x="304" y="142" fontSize="8.8" fontWeight="700" className="wi-muted">
              Covered
            </text>
            {/* Object & rays using upper mirror */}
            <line x1="76" y1="106" x2="76" y2="62" className="wi-amber-s" strokeWidth="2.4" markerEnd={`url(#${arrowAmber})`} />
            <polyline points="76,62 284,62 158,150" fill="none" className="wi-cyan-s" strokeWidth="1.8" />
            <polyline points="76,62 287,96 158,150" fill="none" className="wi-cyan-s" strokeWidth="1.8" />
            <line x1="158" y1="106" x2="158" y2="150" className="wi-emerald-s wi-glow" strokeWidth="2.4" markerEnd={`url(#${arrowEmerald})`} />
            <text x="158" y="174" textAnchor="middle" fontSize="9.4" fontWeight="700" className="wi-emerald-f">
              Full Image • Brightness Halves
            </text>
          </g>
        );
      }

      case 'wi-x-inside-focus': {
        return (
          <g>
            <line x1="26" y1="126" x2="354" y2="126" className="wi-guide" strokeWidth="1.1" strokeDasharray="4 3" />
            <path d={biconvexPath(226, 126, 16, 54)} className="wi-slab" strokeWidth="1.8" />
            {/* Focus F */}
            <circle cx="152" cy="126" r="3.4" className="wi-ink" />
            <text x="152" y="142" textAnchor="middle" fontSize="9.4" fontWeight="700" className="wi-muted">
              F
            </text>
            {/* Object inside F */}
            <line x1="184" y1="126" x2="184" y2="96" className="wi-amber-s" strokeWidth="2.4" markerEnd={`url(#${arrowAmber})`} />
            {/* Diverging rays + virtual backtrace */}
            <polyline points="184,96 226,96 314,132" fill="none" className="wi-cyan-s" strokeWidth="1.8" />
            <line x1="184" y1="96" x2="314" y2="148" className="wi-cyan-s" strokeWidth="1.8" />
            <line x1="184" y1="96" x2="96" y2="48" className="wi-emerald-s" strokeWidth="1.5" strokeDasharray="4 3" />
            <line x1="226" y1="96" x2="96" y2="48" className="wi-emerald-s" strokeWidth="1.5" strokeDasharray="4 3" />
            {/* Giant virtual erect image */}
            <line x1="96" y1="126" x2="96" y2="48" className="wi-emerald-s wi-glow" strokeWidth="2.8" strokeDasharray="5 2" markerEnd={`url(#${arrowEmerald})`} />
            <text x="96" y="36" textAnchor="middle" fontSize="9.4" fontWeight="700" className="wi-emerald-f">
              Virtual, Erect &amp; Magnified!
            </text>
          </g>
        );
      }

      case 'wi-x-air-to-glass': {
        return (
          <g>
            <rect x="40" y="100" width="300" height="72" rx="4" className="wi-slab" strokeWidth="1.6" />
            <line x1="186" y1="24" x2="186" y2="182" className="wi-guide" strokeWidth="1.3" strokeDasharray="4 3" />
            <line x1="88" y1="36" x2="186" y2="100" className="wi-amber-s wi-glow" strokeWidth="2.5" markerEnd={`url(#${arrowAmber})`} />
            <line x1="186" y1="100" x2="240" y2="168" className="wi-cyan-s wi-glow" strokeWidth="2.5" markerEnd={`url(#${arrowCyan})`} />
            <text x="92" y="80" fontSize="9.4" fontWeight="700" className="wi-amber-f">
              Air (n = 1)
            </text>
            <text x="160" y="64" fontSize="9.4" fontWeight="700" className="wi-ink">
              i
            </text>
            <text x="196" y="146" fontSize="9.4" fontWeight="700" className="wi-cyan-f">
              r &lt; i
            </text>
            <text x="276" y="124" fontSize="9.2" fontWeight="700" className="wi-cyan-f">
              v↓ &amp; λ↓
            </text>
            <text x="276" y="142" fontSize="9.2" fontWeight="700" className="wi-emerald-f">
              ν Constant!
            </text>
          </g>
        );
      }

      /* ==================== CARD 14: CLASS X EYE & SCATTERING ==================== */
      case 'wi-x-no-atmosphere': {
        return (
          <g>
            <rect x="44" y="28" width="292" height="128" rx="10" fill="#090d16" stroke="#334155" strokeWidth="1.6" />
            <circle cx="116" cy="84" r="24" fill="#fbbf24" />
            {[
              [210, 56],
              [268, 46],
              [304, 88],
              [244, 114],
              [172, 48],
              [70, 48],
            ].map(([sx, sy], i) => (
              <circle key={`st-${i}`} cx={sx} cy={sy} r="2.2" fill="#f8fafc" />
            ))}
            <text x="248" y="84" textAnchor="middle" fontSize="10" fontWeight="700" fill="#f8fafc">
              Pitch BLACK Sky
            </text>
            <text x="248" y="102" textAnchor="middle" fontSize="9" fill="#94a3b8">
              Zero Air Molecules
            </text>
            <text x="190" y="182" textAnchor="middle" fontSize="9.5" fontWeight="700" className="wi-ink">
              No Scattering → Sky Looks Completely Black Even at Noon
            </text>
          </g>
        );
      }

      case 'wi-x-myopia': {
        return (
          <g>
            {/* Concave Corrective Lens */}
            <path d={biconcavePath(112, 102, 12, 44)} className="wi-slab" strokeWidth="1.8" />
            {/* Elongated Eyeball */}
            <ellipse cx="238" cy="102" rx="64" ry="44" className="wi-surface" strokeWidth="2" />
            <path d={biconvexPath(180, 102, 9, 28)} className="wi-fill-indigo wi-indigo-s" strokeWidth="1.5" />
            {/* Rays diverged slightly -> hit retina */}
            <polyline points="42,84 112,84 180,76 302,102" fill="none" className="wi-emerald-s wi-glow" strokeWidth="2" />
            <polyline points="42,120 112,120 180,128 302,102" fill="none" className="wi-emerald-s wi-glow" strokeWidth="2" />
            {/* Uncorrected dashed focus IN FRONT of retina */}
            <line x1="180" y1="84" x2="262" y2="102" className="wi-rose-s" strokeWidth="1.4" strokeDasharray="3 3" />
            <line x1="180" y1="120" x2="262" y2="102" className="wi-rose-s" strokeWidth="1.4" strokeDasharray="3 3" />
            <circle cx="262" cy="102" r="3.6" className="wi-rose-f" />
            <circle cx="302" cy="102" r="3.6" className="wi-emerald-f" />
            <text x="112" y="44" textAnchor="middle" fontSize="9.2" fontWeight="700" className="wi-cyan-f">
              Concave (P &lt; 0)
            </text>
            <text x="242" y="168" textAnchor="middle" fontSize="9.4" fontWeight="700" className="wi-rose-f">
              Before: Focus In Front of Retina
            </text>
            <text x="312" y="96" fontSize="8.8" fontWeight="700" className="wi-emerald-f">
              Retina
            </text>
          </g>
        );
      }

      case 'wi-x-hypermetropia': {
        return (
          <g>
            {/* Convex Corrective Lens */}
            <path d={biconvexPath(112, 102, 13, 44)} className="wi-slab" strokeWidth="1.8" />
            {/* Short Eyeball */}
            <ellipse cx="222" cy="102" rx="46" ry="44" className="wi-surface" strokeWidth="2" />
            <path d={biconvexPath(180, 102, 9, 28)} className="wi-fill-indigo wi-indigo-s" strokeWidth="1.5" />
            <circle cx="48" cy="102" r="3.5" className="wi-amber-f" />
            <polyline points="48,102 112,78 180,82 268,102" fill="none" className="wi-emerald-s wi-glow" strokeWidth="2" />
            <polyline points="48,102 112,126 180,122 268,102" fill="none" className="wi-emerald-s wi-glow" strokeWidth="2" />
            {/* Uncorrected focus BEHIND retina */}
            <line x1="180" y1="86" x2="314" y2="102" className="wi-rose-s" strokeWidth="1.4" strokeDasharray="3 3" />
            <line x1="180" y1="118" x2="314" y2="102" className="wi-rose-s" strokeWidth="1.4" strokeDasharray="3 3" />
            <circle cx="314" cy="102" r="3.6" className="wi-rose-f" />
            <circle cx="268" cy="102" r="3.6" className="wi-emerald-f" />
            <text x="112" y="44" textAnchor="middle" fontSize="9.2" fontWeight="700" className="wi-cyan-f">
              Convex (P &gt; 0)
            </text>
            <text x="314" y="88" textAnchor="middle" fontSize="9" fontWeight="700" className="wi-rose-f">
              Behind Retina
            </text>
            <text x="190" y="176" textAnchor="middle" fontSize="9.2" fontWeight="700" className="wi-emerald-f">
              Convex Lens Pulls Focus Cleanly Back Onto Retina
            </text>
          </g>
        );
      }

      case 'wi-x-double-prism': {
        return (
          <g>
            {/* Prism 1 (Base down) */}
            <polygon points="104,154 144,64 184,154" className="wi-slab" strokeWidth="1.8" />
            {/* Prism 2 (Inverted, Base up) */}
            <polygon points="200,58 280,58 240,148" className="wi-slab" strokeWidth="1.8" />
            {/* Incoming White */}
            <line x1="36" y1="118" x2="122" y2="108" className="wi-ink-s" strokeWidth="3" />
            {/* Dispersed Rainbow Band */}
            <line x1="164" y1="104" x2="218" y2="96" className="wi-rose-s" strokeWidth="2.2" />
            <line x1="166" y1="110" x2="222" y2="108" className="wi-emerald-s" strokeWidth="2.2" />
            <line x1="168" y1="116" x2="226" y2="120" className="wi-indigo-s" strokeWidth="2.2" />
            {/* Recombined White */}
            <line x1="258" y1="106" x2="344" y2="96" className="wi-ink-s" strokeWidth="3" markerEnd={`url(#${arrowInk})`} />
            <text x="64" y="100" textAnchor="middle" fontSize="9.4" fontWeight="700" className="wi-ink">
              White
            </text>
            <text x="324" y="76" textAnchor="middle" fontSize="9.4" fontWeight="700" className="wi-emerald-f">
              White Recombined!
            </text>
            <text x="190" y="182" textAnchor="middle" fontSize="9.2" fontWeight="600" className="wi-muted">
              Newton’s Double Prism: Inverted Prism Recombines VIBGYOR
            </text>
          </g>
        );
      }

      /* ==================== CARD 15: CLASS X ELECTRICITY ==================== */
      case 'wi-x-series-parallel-home': {
        return (
          <g>
            {/* Left: Series Broken */}
            <text x="98" y="24" textAnchor="middle" fontSize="9.6" fontWeight="700" className="wi-rose-f">
              Series (1 Fuse → All Off)
            </text>
            <rect x="34" y="42" width="128" height="104" rx="6" fill="none" className="wi-guide" strokeWidth="1.5" />
            <circle cx="72" cy="42" r="10" className="wi-panel wi-rose-s" strokeWidth="1.8" />
            <circle cx="124" cy="42" r="10" className="wi-panel wi-guide" strokeWidth="1.6" />
            <line x1="66" y1="36" x2="78" y2="48" className="wi-rose-s" strokeWidth="2" />
            <line x1="78" y1="36" x2="66" y2="48" className="wi-rose-s" strokeWidth="2" />
            <text x="98" y="98" textAnchor="middle" fontSize="9" fontWeight="700" className="wi-rose-f">
              V splits • Both Dark
            </text>
            <text x="98" y="168" textAnchor="middle" fontSize="9.2" fontWeight="700" className="wi-muted">
              220 V Series Loop
            </text>

            <line x1="190" y1="24" x2="190" y2="178" className="wi-guide" strokeWidth="1" strokeDasharray="3 3" />

            {/* Right: Parallel Full 220V */}
            <text x="282" y="24" textAnchor="middle" fontSize="9.6" fontWeight="700" className="wi-emerald-f">
              Parallel (Siblings Stay Lit)
            </text>
            <polyline points="224,146 224,48 340,48 340,146" fill="none" className="wi-ink-s" strokeWidth="1.6" />
            <line x1="224" y1="98" x2="340" y2="98" className="wi-ink-s" strokeWidth="1.6" />
            <line x1="224" y1="146" x2="340" y2="146" className="wi-ink-s" strokeWidth="1.6" />
            <circle cx="282" cy="48" r="10" className="wi-panel wi-rose-s" strokeWidth="1.8" />
            <line x1="276" y1="42" x2="288" y2="54" className="wi-rose-s" strokeWidth="2" />
            <line x1="288" y1="42" x2="276" y2="54" className="wi-rose-s" strokeWidth="2" />
            <circle cx="282" cy="98" r="10" className="wi-fill-amber wi-amber-s wi-glow" strokeWidth="2.2" />
            <text x="282" y="168" textAnchor="middle" fontSize="9.2" fontWeight="700" className="wi-emerald-f">
              Full 220 V Across Each
            </text>
          </g>
        );
      }

      case 'wi-x-copper-fuse': {
        return (
          <g>
            {/* Top: Real Fuse */}
            <text x="190" y="26" textAnchor="middle" fontSize="9.4" fontWeight="700" className="wi-emerald-f">
              Proper Fuse (Low MP Tin-Lead Alloy)
            </text>
            <line x1="64" y1="54" x2="162" y2="54" className="wi-ink-s" strokeWidth="2" />
            <line x1="218" y1="54" x2="316" y2="54" className="wi-ink-s" strokeWidth="2" />
            <line x1="162" y1="54" x2="180" y2="48" className="wi-emerald-s" strokeWidth="1.8" />
            <line x1="202" y1="60" x2="218" y2="54" className="wi-emerald-s" strokeWidth="1.8" />
            <text x="190" y="76" textAnchor="middle" fontSize="9" fontWeight="700" className="wi-emerald-f">
              Melts Open at Overload (Safe!)
            </text>

            {/* Bottom: Thick Copper Trap */}
            <text x="190" y="116" textAnchor="middle" fontSize="9.4" fontWeight="700" className="wi-rose-f">
              Thick Copper Wire (1085°C High MP!)
            </text>
            <line x1="64" y1="142" x2="316" y2="142" className="wi-rose-s wi-glow" strokeWidth="5.5" />
            <text x="190" y="172" textAnchor="middle" fontSize="9.6" fontWeight="700" className="wi-rose-f">
              Refuses to Melt → Appliance Overheats / Fire Hazard!
            </text>
          </g>
        );
      }

      case 'wi-x-wire-cut-3-parallel': {
        return (
          <g>
            <text x="92" y="48" textAnchor="middle" fontSize="9.8" fontWeight="700" className="wi-amber-f">
              Original Wire (R)
            </text>
            <rect x="34" y="84" width="116" height="20" rx="4" className="wi-fill-amber wi-amber-s" strokeWidth="1.8" />
            <line x1="72" y1="78" x2="72" y2="110" className="wi-rose-s" strokeWidth="1.6" strokeDasharray="3 2" />
            <line x1="110" y1="78" x2="110" y2="110" className="wi-rose-s" strokeWidth="1.6" strokeDasharray="3 2" />

            <line x1="164" y1="94" x2="196" y2="94" className="wi-cyan-s" strokeWidth="2.2" markerEnd={`url(#${arrowCyan})`} />

            {/* 3 in parallel */}
            <text x="278" y="32" textAnchor="middle" fontSize="9.6" fontWeight="700" className="wi-cyan-f">
              3 Pieces (R/3 Each) in Parallel
            </text>
            <line x1="216" y1="54" x2="216" y2="134" className="wi-ink-s" strokeWidth="2" />
            <line x1="340" y1="54" x2="340" y2="134" className="wi-ink-s" strokeWidth="2" />
            {[54, 94, 134].map((ry) => (
              <g key={`wp-${ry}`}>
                <line x1="216" y1={ry} x2="340" y2={ry} className="wi-ink-s" strokeWidth="1.4" />
                <rect x="242" y={ry - 9} width="72" height="18" rx="3" className="wi-fill-cyan wi-cyan-s" strokeWidth="1.6" />
                <text x="278" y={ry + 3.5} textAnchor="middle" fontSize="8.8" fontWeight="700" className="wi-cyan-f">
                  R / 3
                </text>
              </g>
            ))}
            <text x="190" y="176" textAnchor="middle" fontSize="9.8" fontWeight="700" className="wi-emerald-f">
              R<Sub after=" = R / 9 • Current Scales 9×!">eq</Sub>
            </text>
          </g>
        );
      }

      case 'wi-x-length-diam-2x': {
        return (
          <g>
            <text x="86" y="42" textAnchor="middle" fontSize="9.6" fontWeight="700" className="wi-amber-f">
              Original (L, d → R)
            </text>
            <rect x="46" y="84" width="80" height="22" rx="4" className="wi-fill-amber wi-amber-s" strokeWidth="1.8" />

            <line x1="140" y1="95" x2="170" y2="95" className="wi-cyan-s" strokeWidth="2.2" markerEnd={`url(#${arrowCyan})`} />

            <text x="264" y="42" textAnchor="middle" fontSize="9.6" fontWeight="700" className="wi-cyan-f">
              2L &amp; 2d (Area = 4A!)
            </text>
            <rect x="184" y="66" width="160" height="58" rx="6" className="wi-fill-cyan wi-cyan-s" strokeWidth="2" />
            <text x="264" y="99" textAnchor="middle" fontSize="9.8" fontWeight="700" className="wi-cyan-f">
              R′ = ρ(2L) / (4A) = R / 2
            </text>
            <text x="190" y="168" textAnchor="middle" fontSize="9.4" fontWeight="700" className="wi-emerald-f">
              Resistance Halves (R / 2) • Resistivity ρ Unchanged
            </text>
          </g>
        );
      }

      /* ==================== CARD 16: CLASS X MAGNETIC & SAFETY ==================== */
      case 'wi-x-mag-intersect': {
        return (
          <g>
            <path d="M 46 154 Q 124 134, 182 102 T 318 46" fill="none" className="wi-cyan-s wi-glow" strokeWidth="2.6" strokeLinecap="round" />
            <path d="M 46 52 Q 124 72, 182 102 T 318 162" fill="none" className="wi-indigo-s wi-glow" strokeWidth="2.6" strokeLinecap="round" />
            <line x1="182" y1="102" x2="260" y2="54" className="wi-rose-s" strokeWidth="2.2" strokeDasharray="4 2" markerEnd={`url(#${arrowRose})`} />
            <line x1="182" y1="102" x2="260" y2="152" className="wi-rose-s" strokeWidth="2.2" strokeDasharray="4 2" markerEnd={`url(#${arrowRose})`} />
            <circle cx="182" cy="102" r="10" className="wi-fill-rose wi-rose-s" strokeWidth="1.6" />
            <line x1="176" y1="96" x2="188" y2="108" className="wi-rose-s" strokeWidth="2.3" strokeLinecap="round" />
            <line x1="188" y1="96" x2="176" y2="108" className="wi-rose-s" strokeWidth="2.3" strokeLinecap="round" />
            <text x="266" y="42" fontSize="9.6" fontWeight="700" className="wi-rose-f wi-halo">
              Compass N Way 1
            </text>
            <text x="266" y="172" fontSize="9.6" fontWeight="700" className="wi-rose-f wi-halo">
              Compass N Way 2
            </text>
            <text x="190" y="194" textAnchor="middle" fontSize="9.6" fontWeight="700" className="wi-rose-f">
              Compass cannot point 2 directions at once → Impossible!
            </text>
          </g>
        );
      }

      case 'wi-x-wire-i-reversed-2x': {
        return (
          <g>
            {/* Wire I up -> CCW */}
            <text x="98" y="28" textAnchor="middle" fontSize="9.6" fontWeight="700" className="wi-cyan-f">
              Current ↑ I (CCW Field)
            </text>
            <ellipse cx="98" cy="112" rx="54" ry="22" fill="none" className="wi-cyan-s wi-glow" strokeWidth="2.2" />
            <line x1="98" y1="158" x2="98" y2="50" className="wi-amber-s" strokeWidth="3" markerEnd={`url(#${arrowAmber})`} />
            <polygon points="104,130 95,134 104,138" className="wi-cyan-f" />

            <line x1="190" y1="26" x2="190" y2="180" className="wi-guide" strokeWidth="1" strokeDasharray="3 3" />

            {/* Reversed/2I -> CW */}
            <text x="282" y="28" textAnchor="middle" fontSize="9.6" fontWeight="700" className="wi-rose-f">
              Reversed / 2I (Flips CW)
            </text>
            <ellipse cx="282" cy="112" rx="54" ry="22" fill="none" className="wi-rose-s wi-glow" strokeWidth="2.6" />
            <line x1="282" y1="50" x2="282" y2="158" className="wi-rose-s" strokeWidth="3" markerEnd={`url(#${arrowRose})`} />
            <polygon points="276,130 285,134 276,138" className="wi-rose-f" />
            <text x="190" y="188" textAnchor="middle" fontSize="9.4" fontWeight="700" className="wi-emerald-f">
              2I Doubles B (2B) • 2r Halves B (B / 2)
            </text>
          </g>
        );
      }

      case 'wi-x-short-circuit': {
        return (
          <g>
            <text x="54" y="64" fontSize="9.6" fontWeight="700" className="wi-rose-f">
              Live (220 V)
            </text>
            <text x="54" y="128" fontSize="9.6" fontWeight="700" className="wi-ink">
              Neutral (0 V)
            </text>
            <line x1="54" y1="74" x2="296" y2="74" className="wi-rose-s" strokeWidth="2.4" />
            <line x1="54" y1="114" x2="296" y2="114" className="wi-ink-s" strokeWidth="2.2" />
            {/* Short fault touching point */}
            <line x1="190" y1="74" x2="190" y2="114" className="wi-amber-s wi-glow" strokeWidth="3.2" />
            <circle cx="190" cy="94" r="11" className="wi-fill-amber wi-rose-s" strokeWidth="1.8" />
            <text x="190" y="98" textAnchor="middle" fontSize="9.2" fontWeight="700" className="wi-rose-f">
              R≈0
            </text>
            {/* Broken fuse box */}
            <rect x="278" y="62" width="46" height="24" rx="4" className="wi-panel wi-emerald-s" strokeWidth="1.8" />
            <text x="301" y="78" textAnchor="middle" fontSize="8.8" fontWeight="700" className="wi-emerald-f">
              MCB Off
            </text>
            <text x="190" y="168" textAnchor="middle" fontSize="9.6" fontWeight="700" className="wi-rose-f">
              Direct Live–Neutral Contact → Giant Current Surge Trips Fuse!
            </text>
          </g>
        );
      }

      case 'wi-x-no-earth-wire':
      default: {
        return (
          <g>
            {/* No Earth Wire */}
            <text x="98" y="28" textAnchor="middle" fontSize="9.6" fontWeight="700" className="wi-rose-f">
              No Earth Wire
            </text>
            <rect x="52" y="54" width="92" height="54" rx="8" className="wi-fill-rose wi-rose-s" strokeWidth="2.2" />
            <text x="98" y="84" textAnchor="middle" fontSize="9.8" fontWeight="700" className="wi-rose-f">
              220 V Body!
            </text>
            <text x="98" y="138" textAnchor="middle" fontSize="9.4" fontWeight="700" className="wi-rose-f">
              Severe Electric Shock!
            </text>

            <line x1="190" y1="26" x2="190" y2="178" className="wi-guide" strokeWidth="1" strokeDasharray="3 3" />

            {/* Green Earth Wire */}
            <text x="282" y="28" textAnchor="middle" fontSize="9.6" fontWeight="700" className="wi-emerald-f">
              Green Earth Wire
            </text>
            <rect x="236" y="54" width="92" height="54" rx="8" className="wi-fill-emerald wi-emerald-s" strokeWidth="2.2" />
            <text x="282" y="84" textAnchor="middle" fontSize="9.8" fontWeight="700" className="wi-emerald-f">
              0 V Safe Body
            </text>
            <line x1="282" y1="108" x2="282" y2="146" className="wi-emerald-s" strokeWidth="2.4" />
            <line x1="264" y1="146" x2="300" y2="146" className="wi-emerald-s" strokeWidth="2.2" />
            <line x1="270" y1="152" x2="294" y2="152" className="wi-emerald-s" strokeWidth="1.8" />
            <line x1="276" y1="158" x2="288" y2="158" className="wi-emerald-s" strokeWidth="1.5" />
            <text x="282" y="180" textAnchor="middle" fontSize="9" fontWeight="600" className="wi-emerald-f">
              Grounded Safely
            </text>
          </g>
        );
      }
    }
  };

  return (
    <svg
      key={caseId}
      viewBox="0 0 380 210"
      className="wi-svg wi-fade-in"
      role="img"
      aria-label={title}
    >
      <defs>
        <marker id={arrowCyan} viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5.2" markerHeight="5.2" orient="auto-start-reverse">
          <path d="M 1 2 L 9 5 L 1 8 z" className="wi-cyan-f" />
        </marker>
        <marker id={arrowRose} viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5.2" markerHeight="5.2" orient="auto-start-reverse">
          <path d="M 1 2 L 9 5 L 1 8 z" className="wi-rose-f" />
        </marker>
        <marker id={arrowAmber} viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5.2" markerHeight="5.2" orient="auto-start-reverse">
          <path d="M 1 2 L 9 5 L 1 8 z" className="wi-amber-f" />
        </marker>
        <marker id={arrowEmerald} viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5.2" markerHeight="5.2" orient="auto-start-reverse">
          <path d="M 1 2 L 9 5 L 1 8 z" className="wi-emerald-f" />
        </marker>
        <marker id={arrowIndigo} viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5.2" markerHeight="5.2" orient="auto-start-reverse">
          <path d="M 1 2 L 9 5 L 1 8 z" className="wi-indigo-f" />
        </marker>
        <marker id={arrowInk} viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5.2" markerHeight="5.2" orient="auto-start-reverse">
          <path d="M 1 2 L 9 5 L 1 8 z" className="wi-ink" />
        </marker>
      </defs>
      {renderScene()}
    </svg>
  );
};
