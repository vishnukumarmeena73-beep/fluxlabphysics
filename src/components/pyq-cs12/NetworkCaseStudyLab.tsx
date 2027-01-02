import React, { useState, useMemo, useEffect } from 'react';
import type { NetworkPayload, NetworkEdge } from '../../types/pyq-cs12';
import { usePhysicsTheme } from '../../context/PhysicsThemeContext';

interface NetworkCaseStudyLabProps {
  networkPayload: NetworkPayload;
}

function edgeKey(a: string, b: string): string {
  return [a, b].sort().join('||');
}

export const NetworkCaseStudyLab: React.FC<NetworkCaseStudyLabProps> = ({
  networkPayload,
}) => {
  const { isDark } = usePhysicsTheme();
  const [showServer, setShowServer] = useState(false);
  const [showMst, setShowMst] = useState(false);
  const [showRepeaters, setShowRepeaters] = useState(false);

  useEffect(() => {
    setShowServer(false);
    setShowMst(false);
    setShowRepeaters(false);
  }, [networkPayload]);

  const {
    organization,
    hqLocation,
    networkBlocks,
    distanceMatrix,
    computerCounts,
    verifiedServerBlock,
    verifiedMstEdges,
    verifiedMstTotalM,
    repeaterLinks,
  } = networkPayload;

  const mstKeys = useMemo(
    () => new Set(verifiedMstEdges.map((e) => edgeKey(e.from, e.to))),
    [verifiedMstEdges]
  );
  const repeaterKeys = useMemo(
    () => new Set(repeaterLinks.map((e) => edgeKey(e.from, e.to))),
    [repeaterLinks]
  );

  // Place campus blocks evenly around a clean circle inside a 520x300 SVG viewBox
  const coords = useMemo(() => {
    const cx = 260;
    const cy = 150;
    const rx = 175;
    const ry = 102;
    const n = Math.max(networkBlocks.length, 1);
    const map: Record<string, { x: number; y: number }> = {};
    networkBlocks.forEach((blk, i) => {
      const angle = -Math.PI / 2 + (2 * Math.PI * i) / n;
      map[blk] = {
        x: cx + rx * Math.cos(angle),
        y: cy + ry * Math.sin(angle),
      };
    });
    return map;
  }, [networkBlocks]);

  const isEdgeHighlighted = (e: NetworkEdge) => mstKeys.has(edgeKey(e.from, e.to));
  const isRepeaterEdge = (e: NetworkEdge) => repeaterKeys.has(edgeKey(e.from, e.to));

  return (
    <div className="space-y-3">
      {/* Header & Interactive Toggles */}
      <div className="rounded-xl border border-violet-300 dark:border-violet-500/30 bg-[var(--study-panel)] p-3.5 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <div className="text-xs font-semibold text-violet-800 dark:text-violet-300">
              Interactive Campus Topology Lab — {organization}
            </div>
            {hqLocation && (
              <div className="text-[11px] text-[var(--study-ink-muted)]">
                Remote Head Office: {hqLocation}
              </div>
            )}
          </div>
          <div className="flex flex-wrap gap-1.5">
            <button
              type="button"
              onClick={() => setShowServer((s) => !s)}
              className={`rounded-md px-2.5 py-1 text-xs font-medium transition-colors cursor-pointer ${
                showServer
                  ? 'bg-amber-500 text-slate-950 font-semibold'
                  : 'bg-[var(--study-surface)] border border-[var(--study-border)] text-[var(--study-ink)] hover:border-amber-500/50'
              }`}
            >
              {showServer ? '★ Server Block Shown' : 'Highlight Server Block'}
            </button>
            <button
              type="button"
              onClick={() => setShowMst((s) => !s)}
              className={`rounded-md px-2.5 py-1 text-xs font-medium transition-colors cursor-pointer ${
                showMst
                  ? 'bg-emerald-600 text-white dark:bg-emerald-500 dark:text-slate-950 font-semibold'
                  : 'bg-[var(--study-surface)] border border-[var(--study-border)] text-[var(--study-ink)] hover:border-emerald-500/50'
              }`}
            >
              {showMst ? `MST Cable: ${verifiedMstTotalM}m` : 'Show Optimal MST Cable'}
            </button>
            <button
              type="button"
              onClick={() => setShowRepeaters((s) => !s)}
              className={`rounded-md px-2.5 py-1 text-xs font-medium transition-colors cursor-pointer ${
                showRepeaters
                  ? 'bg-rose-600 text-white dark:bg-rose-500 font-semibold'
                  : 'bg-[var(--study-surface)] border border-[var(--study-border)] text-[var(--study-ink)] hover:border-rose-500/50'
              }`}
            >
              {showRepeaters
                ? `Repeaters (>100m): ${repeaterLinks.length}`
                : 'Flag Repeaters (>100m)'}
            </button>
          </div>
        </div>

        {/* SVG Campus Graph */}
        <div className="rounded-xl border border-[var(--study-border)] bg-[var(--study-bg)] p-2 overflow-x-auto">
          <svg
            viewBox="0 0 520 300"
            className="w-full max-w-[560px] mx-auto h-auto select-none"
            role="img"
            aria-label={`Campus network graph for ${organization}`}
          >
            {/* Edges */}
            {distanceMatrix.map((edge, idx) => {
              const p1 = coords[edge.from];
              const p2 = coords[edge.to];
              if (!p1 || !p2) return null;
              const inMst = isEdgeHighlighted(edge);
              const needsRep = isRepeaterEdge(edge);

              let stroke = isDark ? '#475569' : '#94a3b8';
              let strokeWidth = 1.5;
              let dash = '4 3';
              let opacity = 0.75;

              if (showMst && inMst) {
                stroke = isDark ? '#10b981' : '#059669';
                strokeWidth = 3.5;
                dash = '';
                opacity = 1;
              } else if (showMst && !inMst) {
                opacity = 0.22;
              }

              if (showRepeaters && needsRep) {
                stroke = isDark ? '#f43f5e' : '#e11d48';
                strokeWidth = 3;
                dash = '6 3';
                opacity = 1;
              }

              const mx = (p1.x + p2.x) / 2;
              const my = (p1.y + p2.y) / 2;

              const labelFill =
                showRepeaters && needsRep
                  ? isDark
                    ? '#fda4af'
                    : '#9f1239'
                  : showMst && inMst
                  ? isDark
                    ? '#6ee7b7'
                    : '#065f46'
                  : 'var(--study-ink)';

              return (
                <g key={idx}>
                  <line
                    x1={p1.x}
                    y1={p1.y}
                    x2={p2.x}
                    y2={p2.y}
                    stroke={stroke}
                    strokeWidth={strokeWidth}
                    strokeDasharray={dash || undefined}
                    opacity={opacity}
                  />
                  <rect
                    x={mx - 22}
                    y={my - 9}
                    width={44}
                    height={18}
                    rx={5}
                    style={{ fill: 'var(--study-surface)' }}
                    stroke={stroke}
                    strokeWidth={1}
                    opacity={opacity < 0.4 ? 0.35 : 0.96}
                  />
                  <text
                    x={mx}
                    y={my + 4}
                    textAnchor="middle"
                    style={{ fill: labelFill }}
                    fontSize="10"
                    fontFamily="monospace"
                    fontWeight="600"
                    opacity={opacity < 0.4 ? 0.35 : 1}
                  >
                    {edge.distanceM}m
                  </text>
                </g>
              );
            })}

            {/* Block Nodes */}
            {networkBlocks.map((blk) => {
              const p = coords[blk];
              if (!p) return null;
              const isServer = showServer && blk === verifiedServerBlock;
              const count = computerCounts[blk];

              const nodeFill = isServer
                ? isDark
                  ? '#451a03'
                  : '#fef3c7'
                : 'var(--study-surface)';
              const nodeStroke = isServer
                ? isDark
                  ? '#f59e0b'
                  : '#d97706'
                : 'var(--study-border)';
              const titleFill = isServer
                ? isDark
                  ? '#fcd34d'
                  : '#78350f'
                : 'var(--study-ink)';
              const subFill = isServer
                ? isDark
                  ? '#fde68a'
                  : '#92400e'
                : 'var(--study-ink-muted)';

              return (
                <g key={blk} transform={`translate(${p.x}, ${p.y})`}>
                  <rect
                    x={-54}
                    y={-22}
                    width={108}
                    height={44}
                    rx={10}
                    style={{ fill: nodeFill, stroke: nodeStroke }}
                    strokeWidth={isServer ? 2.5 : 1.5}
                  />
                  <text
                    x={0}
                    y={-3}
                    textAnchor="middle"
                    style={{ fill: titleFill }}
                    fontSize="10.5"
                    fontWeight="700"
                  >
                    {blk.length > 14 ? `${blk.slice(0, 13)}…` : blk}
                  </text>
                  <text
                    x={0}
                    y={13}
                    textAnchor="middle"
                    style={{ fill: subFill }}
                    fontSize="9.5"
                    fontFamily="monospace"
                  >
                    {count !== undefined ? `${count} PCs` : ''}
                    {isServer ? ' ★ SERVER' : ''}
                  </text>
                </g>
              );
            })}
          </svg>
        </div>

        {/* Verified Summary Strip when toggles active */}
        {(showServer || showMst || showRepeaters) && (
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 text-xs">
            {showServer && (
              <div className="rounded-lg border border-amber-300 bg-amber-50 text-amber-950 dark:border-amber-500/30 dark:bg-amber-950/30 px-3 py-2 dark:text-amber-200">
                <div className="text-[10px] uppercase text-amber-800 dark:text-amber-400 font-semibold">
                  Best Server Location (80–20 Rule)
                </div>
                <div className="font-semibold mt-0.5">
                  {verifiedServerBlock} ({computerCounts[verifiedServerBlock]} computers)
                </div>
              </div>
            )}
            {showMst && (
              <div className="rounded-lg border border-emerald-300 bg-emerald-50 text-emerald-950 dark:border-emerald-500/30 dark:bg-emerald-950/30 px-3 py-2 dark:text-emerald-200">
                <div className="text-[10px] uppercase text-emerald-800 dark:text-emerald-400 font-semibold">
                  Minimum Cable Length (MST)
                </div>
                <div className="font-mono font-semibold mt-0.5">
                  {verifiedMstTotalM} m ({verifiedMstEdges.length} links)
                </div>
              </div>
            )}
            {showRepeaters && (
              <div className="rounded-lg border border-rose-300 bg-rose-50 text-rose-950 dark:border-rose-500/30 dark:bg-rose-950/30 px-3 py-2 dark:text-rose-200">
                <div className="text-[10px] uppercase text-rose-800 dark:text-rose-400 font-semibold">
                  Repeater Links (&gt; 100m)
                </div>
                <div className="mt-0.5">
                  {repeaterLinks.length > 0
                    ? repeaterLinks.map((e) => `${e.from}–${e.to} (${e.distanceM}m)`).join(', ')
                    : 'None required (all MST links ≤ 100m)'}
                </div>
              </div>
            )}
          </div>
        )}
      </div>

      {/* Compact Distance & Computer Count Tables */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        <div className="rounded-xl border border-[var(--study-border)] bg-[var(--study-bg)] overflow-hidden">
          <div className="border-b border-[var(--study-border)] bg-[var(--study-panel)] px-3 py-1.5 text-[11px] font-semibold uppercase tracking-wider text-[var(--study-ink-muted)]">
            Block-to-Block Distances
          </div>
          <table className="w-full text-xs">
            <tbody className="divide-y divide-[var(--study-border)]">
              {distanceMatrix.map((e, i) => (
                <tr key={i} className="text-[var(--study-ink)]">
                  <td className="px-3 py-1.5">{e.from} ↔ {e.to}</td>
                  <td className="px-3 py-1.5 text-right font-mono font-semibold text-cyan-800 dark:text-cyan-300">
                    {e.distanceM} m
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="rounded-xl border border-[var(--study-border)] bg-[var(--study-bg)] overflow-hidden">
          <div className="border-b border-[var(--study-border)] bg-[var(--study-panel)] px-3 py-1.5 text-[11px] font-semibold uppercase tracking-wider text-[var(--study-ink-muted)]">
            Computers per Block
          </div>
          <table className="w-full text-xs">
            <tbody className="divide-y divide-[var(--study-border)]">
              {Object.entries(computerCounts).map(([blk, cnt]) => (
                <tr key={blk} className="text-[var(--study-ink)]">
                  <td className="px-3 py-1.5">{blk}</td>
                  <td className="px-3 py-1.5 text-right font-mono font-semibold text-amber-800 dark:text-amber-300">
                    {cnt}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
