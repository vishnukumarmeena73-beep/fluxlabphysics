import React, { useState } from 'react';

/** Shared colinear arrowhead polygon generator along (x1,y1)->(x2,y2). */
function rayArrowPoints(
  x1: number,
  y1: number,
  x2: number,
  y2: number,
  t = 0.5,
  len = 8.5,
  halfWidth = 3.8,
): string {
  const dx = x2 - x1;
  const dy = y2 - y1;
  const mag = Math.hypot(dx, dy) || 1;
  const ux = dx / mag;
  const uy = dy / mag;
  const tipX = x1 + dx * t + ux * (len * 0.5);
  const tipY = y1 + dy * t + uy * (len * 0.5);
  const baseX = tipX - ux * len;
  const baseY = tipY - uy * len;
  const px = -uy * halfWidth;
  const py = ux * halfWidth;
  return `${tipX.toFixed(1)},${tipY.toFixed(1)} ${(baseX + px).toFixed(1)},${(baseY + py).toFixed(1)} ${(baseX - px).toFixed(1)},${(baseY - py).toFixed(1)}`;
}

/** Minimalist museum-grade eye observer facing left (default) at (x, y). */
const SvgEyeIcon: React.FC<{ x: number; y: number; rotateDeg?: number; scale?: number }> = ({
  x,
  y,
  rotateDeg = 0,
  scale = 1,
}) => (
  <g transform={`translate(${x} ${y}) rotate(${rotateDeg}) scale(${scale})`} aria-hidden="true">
    <path d="M 14 -10 Q 0 -13 -14 0 Q 0 13 14 10" fill="#0f172a" stroke="#e2e8f0" strokeWidth="1.8" strokeLinecap="round" />
    <ellipse cx="-6.5" cy="0" rx="3.2" ry="6.2" fill="#38bdf8" fillOpacity="0.35" stroke="#7dd3fc" strokeWidth="1.2" />
    <ellipse cx="-7.5" cy="0" rx="1.6" ry="3.4" fill="#e0f2fe" />
    <path d="M 12 -9 L 17 -12 M 13 0 L 18 0 M 12 9 L 17 12" stroke="#94a3b8" strokeWidth="1.2" strokeLinecap="round" />
  </g>
);

const CanvasControlBar: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <div className="px-3 sm:px-4 py-2 border-t border-slate-800/90 bg-[#070B16]/95 backdrop-blur-md flex flex-wrap items-center justify-between gap-x-4 gap-y-2 text-[11px] text-slate-200 font-sans">
    {children}
  </div>
);

/* ============================================================================
 * STORY 1: ANATOMY OF A REFRACTING TELESCOPE (STEPS 1–3)
 * ============================================================================ */

export const TelescopeStep1ObjectiveCanvas: React.FC<{ uid: string }> = ({ uid }) => {
  const [starAngleDeg, setStarAngleDeg] = useState(8);
  const [aperture, setAperture] = useState<'wide' | 'narrow'>('wide');

  const axisY = 134;
  const lensX = 186;
  const fPx = 284;
  const focX = lensX + fPx; // 470
  const startX = 36;
  const alphaRad = (starAngleDeg * Math.PI) / 180;
  const slope = Math.tan(alphaRad);
  const imageTipY = axisY + fPx * slope;

  const isWide = aperture === 'wide';
  const lensHalfH = isWide ? 88 : 56;
  const rayOffsets = isWide ? [-56, 0, 56] : [-32, 0, 32];
  const imgGlowR = isWide ? 24 : 11;
  const imgGlowOp = isWide ? 0.48 : 0.22;

  return (
    <div className="flex flex-col bg-[#0B1120] select-none">
      <svg
        viewBox="0 0 640 272"
        className="w-full h-auto block"
        role="img"
        aria-label="Interactive telescope objective lens focusing parallel starlight to focal plane Fo"
      >
        <defs>
          <linearGradient id={`${uid}-t1-glass`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#67e8f9" stopOpacity="0.46" />
            <stop offset="50%" stopColor="#0284c7" stopOpacity="0.18" />
            <stop offset="100%" stopColor="#818cf8" stopOpacity="0.34" />
          </linearGradient>
          <radialGradient id={`${uid}-t1-focus-glow`} cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#fda4af" stopOpacity="1" />
            <stop offset="50%" stopColor="#f43f5e" stopOpacity="0.55" />
            <stop offset="100%" stopColor="#f43f5e" stopOpacity="0" />
          </radialGradient>
        </defs>

        <rect width="640" height="272" fill="#0B1120" />

        {/* Principal Axis & Focal Plane */}
        <line x1="24" y1={axisY} x2="612" y2={axisY} stroke="#475569" strokeWidth="1.4" strokeDasharray="5 4" />
        <line x1={focX} y1="42" x2={focX} y2="232" stroke="#334155" strokeWidth="1.1" strokeDasharray="3 4" />

        {/* Vertical Dashed Principal Plane through Oo */}
        <line x1={lensX} y1="30" x2={lensX} y2="238" stroke="#64748b" strokeWidth="1.2" strokeDasharray="4 4" opacity="0.7" />

        {/* Objective Lens (Aperture changes with D0 toggle) */}
        <path
          d={`M ${lensX} ${axisY - lensHalfH} Q ${lensX + (isWide ? 24 : 18)} ${axisY} ${lensX} ${axisY + lensHalfH} Q ${lensX - (isWide ? 24 : 18)} ${axisY} ${lensX} ${axisY - lensHalfH} Z`}
          fill={`url(#${uid}-t1-glass)`}
          stroke="#38bdf8"
          strokeWidth="2.3"
        />
        <path
          d={`M ${lensX - 4} ${axisY - lensHalfH + 10} Q ${lensX - (isWide ? 18 : 13)} ${axisY} ${lensX - 4} ${axisY + lensHalfH - 10}`}
          fill="none"
          stroke="#e0f2fe"
          strokeWidth="1.2"
          opacity="0.55"
        />

        {/* Optical Center Oo & Angle α Arc */}
        <circle cx={lensX} cy={axisY} r="3.5" fill="#e0f2fe" stroke="#0f172a" strokeWidth="1" />
        <text x={lensX - 11} y={axisY + 14} textAnchor="end" fill="#cbd5e1" fontSize="11" fontWeight="700">
          O<tspan dy="2.5" fontSize="8.5">o</tspan>
        </text>
        <path
          d={`M ${lensX - 52} ${axisY} A 52 52 0 0 1 ${lensX - 52 * Math.cos(alphaRad)} ${axisY - 52 * Math.sin(alphaRad)}`}
          fill="none"
          stroke="#fde047"
          strokeWidth="1.5"
        />
        <text x={lensX - 66} y={axisY - 8} textAnchor="end" fill="#fde047" fontSize="11" fontWeight="700" fontStyle="italic">
          α = {starAngleDeg}°
        </text>

        {/* Starlight Rays: Parallel Incoming (Yellow) -> Bend at Vertical Plane -> Converge to B' at Fo */}
        {rayOffsets.map((dy, idx) => {
          const hitY = axisY + dy;
          const inY = hitY - (lensX - startX) * slope;
          return (
            <g key={idx}>
              <line x1={startX} y1={inY} x2={lensX} y2={hitY} stroke="#facc15" strokeWidth="2.1" strokeLinecap="round" />
              <polygon points={rayArrowPoints(startX, inY, lensX, hitY, 0.52, 8.5, 3.7)} fill="#facc15" />

              <line x1={lensX} y1={hitY} x2={focX} y2={imageTipY} stroke="#38bdf8" strokeWidth="2.2" strokeLinecap="round" />
              <polygon points={rayArrowPoints(lensX, hitY, focX, imageTipY, 0.56, 8.5, 3.7)} fill="#38bdf8" />
            </g>
          );
        })}

        {/* Image Focus Glow (∝ D0^2) & Red Inverted Arrow A'B' */}
        <circle cx={focX} cy={imageTipY} r={imgGlowR} fill={`url(#${uid}-t1-focus-glow)`} opacity={imgGlowOp} />
        <line x1={focX} y1={axisY} x2={focX} y2={imageTipY - 4} stroke="#f43f5e" strokeWidth="3.2" strokeLinecap="round" />
        <polygon points={rayArrowPoints(focX, axisY, focX, imageTipY, 0.94, 8.5, 4.2)} fill="#f43f5e" />

        {/* Labels at Focal Plane */}
        <circle cx={focX} cy={axisY} r="3.8" fill="#f8fafc" />
        <text x={focX} y={axisY - 12} textAnchor="middle" fill="#cbd5e1" fontSize="11.5" fontWeight="700">
          F<tspan dy="2.5" fontSize="8.5">o</tspan>
          <tspan dy="-2.5"> (A′)</tspan>
        </text>
        <text x={focX + 12} y={imageTipY + 4} textAnchor="start" fill="#fda4af" fontSize="11.5" fontWeight="700">
          B′
        </text>

        {/* Focal Length Dimension Bracket f_o */}
        <line x1={lensX} y1="244" x2={focX} y2="244" stroke="#34d399" strokeWidth="1.6" />
        <line x1={lensX} y1="238" x2={lensX} y2="250" stroke="#34d399" strokeWidth="1.6" />
        <line x1={focX} y1="238" x2={focX} y2="250" stroke="#34d399" strokeWidth="1.6" />
        <polygon points={rayArrowPoints(focX, 244, lensX, 244, 0.96, 6.5, 2.8)} fill="#34d399" />
        <polygon points={rayArrowPoints(lensX, 244, focX, 244, 0.96, 6.5, 2.8)} fill="#34d399" />
        <rect x={(lensX + focX) / 2 - 16} y="235" width="32" height="16" rx="4" fill="#0B1120" />
        <text x={(lensX + focX) / 2} y="247" textAnchor="middle" fill="#6ee7b7" fontSize="11.5" fontWeight="700" fontStyle="italic">
          f<tspan dy="2" fontSize="8.5" fontStyle="normal">o</tspan>
        </text>

        {/* Top-Right Telemetry Tag */}
        <g transform="translate(494, 22)">
          <rect x="0" y="0" width="124" height="24" rx="12" fill="#0f172a" stroke={isWide ? '#38bdf8' : '#64748b'} strokeWidth="1" />
          <text x="62" y="16" textAnchor="middle" fill={isWide ? '#7dd3fc' : '#cbd5e1'} fontSize="10.5" fontWeight="700">
            Brightness: {isWide ? '4× (Wide)' : '1× (Narrow)'}
          </text>
        </g>
      </svg>

      <CanvasControlBar>
        <label className="inline-flex items-center gap-2 cursor-pointer">
          <span className="font-semibold text-slate-300">
            Star Angle (<i className="font-serif">α</i>):
          </span>
          <input
            type="range"
            min={4}
            max={14}
            step={1}
            value={starAngleDeg}
            onChange={(e) => setStarAngleDeg(Number(e.target.value))}
            aria-label="Star angle alpha"
            className="w-24 sm:w-28 accent-amber-400 cursor-pointer"
          />
          <span className="w-7 text-right font-semibold text-amber-300">{starAngleDeg}°</span>
        </label>

        <div className="inline-flex items-center gap-2">
          <span className="font-semibold text-slate-300">
            Aperture (D<sub className="text-[9px]">0</sub>):
          </span>
          <div className="inline-flex rounded-full bg-slate-900 border border-slate-700 p-0.5" role="group" aria-label="Objective aperture width">
            <button
              type="button"
              onClick={() => setAperture('narrow')}
              aria-pressed={aperture === 'narrow'}
              className={`px-2.5 py-0.5 rounded-full font-semibold transition-colors cursor-pointer ${
                aperture === 'narrow' ? 'bg-slate-200 text-slate-950' : 'text-slate-300 hover:text-white'
              }`}
            >
              Narrow
            </button>
            <button
              type="button"
              onClick={() => setAperture('wide')}
              aria-pressed={aperture === 'wide'}
              className={`px-2.5 py-0.5 rounded-full font-semibold transition-colors cursor-pointer ${
                aperture === 'wide' ? 'bg-cyan-400 text-slate-950' : 'text-slate-300 hover:text-white'
              }`}
            >
              Wide
            </button>
          </div>
        </div>
      </CanvasControlBar>
    </div>
  );
};

export const TelescopeStep2AdjustmentCanvas: React.FC<{
  uid: string;
  mode: 'normal' | 'near';
  onModeChange: (m: 'normal' | 'near') => void;
}> = ({ uid, mode, onModeChange }) => {
  const isNear = mode === 'near';
  const axisY = 140;
  const xO = 112;
  const xF = 368; // fo = 256
  const fE = 104;
  const xE = isNear ? 438 : 472; // Near point shifts eyepiece left so A'B' sits inside Fe (u_e = 70 < f_e = 104)
  const xFeLeft = xE - fE;
  const xFeRight = xE + fE;

  // Incoming star rays (alpha = 6.2 deg -> h' = 28px at focal plane xF)
  const hPrime = 28;
  const yTip = axisY + hPrime; // 168
  const slopeIn = hPrime / (xF - xO); // 0.109375

  // Two rays from B'(xF, yTip) through Eyepiece (xE):
  // Ray 1: straight through Oe = (xE, axisY)
  const uE = xE - xF;
  const slopeEye1 = (axisY - yTip) / uE; // negative (goes upward-right)
  // Ray 2: horizontal (xF, yTip) -> (xE, yTip), then refracts through F'_e = (xFeRight, axisY)
  const slopeEye2 = (axisY - yTip) / fE;

  const endRayX = 562;
  const yEnd1 = axisY + (endRayX - xE) * slopeEye1;
  const yEnd2 = yTip + (endRayX - xE) * slopeEye2;

  // Virtual image in Near Point: 1/v = 1/f - 1/u => v = -(uE*fE)/(fE - uE)
  const vE = -(uE * fE) / (fE - uE);
  const xVirt = xE + vE; // ~224.2
  const hDoublePrime = hPrime * (Math.abs(vE) / uE);
  const yVirtTip = axisY + hDoublePrime; // ~229.6 (cleanly above bracket)

  // Dashed extensions for Normal adjustment (parallel back-rays)
  const normBackX = 166;
  const normBackY1 = axisY + (normBackX - xE) * slopeEye1;
  const normBackY2 = yTip + (normBackX - xE) * slopeEye2;

  return (
    <div className="flex flex-col bg-[#0B1120] select-none">
      <svg
        viewBox="0 0 640 278"
        className="w-full h-auto block"
        role="img"
        aria-label="Refracting telescope normal adjustment vs near point ray diagram"
      >
        <defs>
          <linearGradient id={`${uid}-t2-obj`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#67e8f9" stopOpacity="0.45" />
            <stop offset="100%" stopColor="#38bdf8" stopOpacity="0.2" />
          </linearGradient>
          <linearGradient id={`${uid}-t2-eye`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#c4b5fd" stopOpacity="0.48" />
            <stop offset="100%" stopColor="#7c3aed" stopOpacity="0.22" />
          </linearGradient>
        </defs>

        <rect width="640" height="278" fill="#0B1120" />

        {/* Optical Axis */}
        <line x1="22" y1={axisY} x2="616" y2={axisY} stroke="#475569" strokeWidth="1.3" strokeDasharray="5 4" />

        {/* Vertical Dashed Principal Planes */}
        <line x1={xO} y1="42" x2={xO} y2="236" stroke="#475569" strokeWidth="1.1" strokeDasharray="3 4" />
        <line x1={xE} y1="72" x2={xE} y2="210" stroke="#64748b" strokeWidth="1.1" strokeDasharray="3 4" />

        {/* Objective Lens (Oo) */}
        <path
          d={`M ${xO} 54 Q ${xO + 18} ${axisY} ${xO} 226 Q ${xO - 18} ${axisY} ${xO} 54 Z`}
          fill={`url(#${uid}-t2-obj)`}
          stroke="#38bdf8"
          strokeWidth="2.2"
        />
        <circle cx={xO} cy={axisY} r="3" fill="#e0f2fe" />
        <text x={xO - 9} y={axisY + 13} textAnchor="end" fill="#7dd3fc" fontSize="10" fontWeight="700">
          O<tspan dy="2" fontSize="8">o</tspan>
        </text>

        {/* Eyepiece Lens (Oe) */}
        <path
          d={`M ${xE} 82 Q ${xE + 14} ${axisY} ${xE} 198 Q ${xE - 14} ${axisY} ${xE} 82 Z`}
          fill={`url(#${uid}-t2-eye)`}
          stroke="#a78bfa"
          strokeWidth="2.2"
        />
        <circle cx={xE} cy={axisY} r="3" fill="#ede9fe" />
        <text x={xE + 11} y={axisY + 13} textAnchor="start" fill="#ddd6fe" fontSize="10" fontWeight="700">
          O<tspan dy="2" fontSize="8">e</tspan>
        </text>

        {/* Incoming Parallel Yellow Starlight Rays */}
        {[88, axisY].map((hitY, i) => {
          const yStart = hitY - (xO - 32) * slopeIn;
          return (
            <g key={i}>
              <line x1="32" y1={yStart} x2={xO} y2={hitY} stroke="#facc15" strokeWidth="2" />
              <polygon points={rayArrowPoints(32, yStart, xO, hitY, 0.52, 7.5, 3.3)} fill="#facc15" />

              <line x1={xO} y1={hitY} x2={xF} y2={yTip} stroke="#38bdf8" strokeWidth="2" />
              <polygon points={rayArrowPoints(xO, hitY, xF, yTip, 0.54, 7.5, 3.3)} fill="#38bdf8" />
            </g>
          );
        })}

        {/* Angle α arc at Oo */}
        <path
          d={`M ${xO - 40} ${axisY} A 40 40 0 0 1 ${xO - 39.7} ${axisY - 4.4}`}
          fill="none"
          stroke="#fde047"
          strokeWidth="1.4"
        />
        <text x={xO - 46} y={axisY - 7} textAnchor="end" fill="#fde047" fontSize="10.5" fontWeight="700" fontStyle="italic">
          α
        </text>

        {/* Intermediate Real Inverted Image A'B' at Focal Plane xF */}
        <line x1={xF} y1={axisY} x2={xF} y2={yTip - 3} stroke="#f43f5e" strokeWidth="2.8" />
        <polygon points={rayArrowPoints(xF, axisY, xF, yTip, 0.94, 7.5, 3.6)} fill="#f43f5e" />
        <circle cx={xF} cy={axisY} r="3.4" fill="#f8fafc" />
        <text x={xF} y={axisY - 11} textAnchor="middle" fill="#cbd5e1" fontSize="11" fontWeight="700">
          {isNear ? (
            <>
              F<tspan dy="2.5" fontSize="8">o</tspan>
            </>
          ) : (
            <>
              F<tspan dy="2.5" fontSize="8">o</tspan>
              <tspan dy="-2.5"> ≡ F</tspan>
              <tspan dy="2.5" fontSize="8">e</tspan>
            </>
          )}
        </text>
        <text x={xF + 8} y={yTip + 12} textAnchor="start" fill="#fda4af" fontSize="10" fontWeight="700">
          B′
        </text>

        {/* Left Focus F_e Dot When in Near Point Mode */}
        {isNear && (
          <g>
            <circle cx={xFeLeft} cy={axisY} r="3.2" fill="#a78bfa" />
            <text x={xFeLeft} y={axisY - 11} textAnchor="middle" fill="#c4b5fd" fontSize="10.5" fontWeight="700">
              F<tspan dy="2.5" fontSize="8">e</tspan>
            </text>
          </g>
        )}

        {/* Purple Rays from B' through Eyepiece + Emergent Rays toward Eye */}
        <line x1={xF} y1={yTip} x2={xE} y2={axisY} stroke="#a78bfa" strokeWidth="2" />
        <polygon points={rayArrowPoints(xF, yTip, xE, axisY, 0.52, 7, 3.1)} fill="#a78bfa" />
        <line x1={xF} y1={yTip} x2={xE} y2={yTip} stroke="#a78bfa" strokeWidth="2" />
        <polygon points={rayArrowPoints(xF, yTip, xE, yTip, 0.52, 7, 3.1)} fill="#a78bfa" />

        <line x1={xE} y1={axisY} x2={endRayX} y2={yEnd1} stroke="#c4b5fd" strokeWidth="2.2" />
        <polygon points={rayArrowPoints(xE, axisY, endRayX, yEnd1, 0.56, 7.5, 3.4)} fill="#c4b5fd" />
        <line x1={xE} y1={yTip} x2={endRayX} y2={yEnd2} stroke="#c4b5fd" strokeWidth="2.2" />
        <polygon points={rayArrowPoints(xE, yTip, endRayX, yEnd2, 0.56, 7.5, 3.4)} fill="#c4b5fd" />

        {/* Angle β Arc Right of Eyepiece */}
        <path
          d={`M ${xE + 44} ${axisY} A 44 44 0 0 0 ${xE + 44 * Math.cos(Math.atan(Math.abs(slopeEye1)))} ${axisY - 44 * Math.sin(Math.atan(Math.abs(slopeEye1)))}`}
          fill="none"
          stroke="#34d399"
          strokeWidth="1.5"
        />
        <text x={xE + 52} y={axisY - 6} textAnchor="start" fill="#6ee7b7" fontSize="10.5" fontWeight="700" fontStyle="italic">
          β
        </text>

        {/* Faint Dashed Backward Extensions */}
        {isNear ? (
          <g>
            <line x1={xE} y1={axisY} x2={xVirt} y2={yVirtTip} stroke="#c4b5fd" strokeWidth="1.4" strokeDasharray="4 4" opacity="0.6" />
            <line x1={xE} y1={yTip} x2={xVirt} y2={yVirtTip} stroke="#c4b5fd" strokeWidth="1.4" strokeDasharray="4 4" opacity="0.6" />
            {/* Magnified Virtual Inverted Image A''B'' */}
            <line x1={xVirt} y1={axisY} x2={xVirt} y2={yVirtTip - 4} stroke="#fb7185" strokeWidth="2.4" strokeDasharray="4 3" />
            <polygon points={rayArrowPoints(xVirt, axisY, xVirt, yVirtTip, 0.95, 8.5, 4)} fill="#fb7185" />
            <text x={xVirt - 10} y={axisY + 34} textAnchor="end" fill="#fda4af" fontSize="10.5" fontWeight="700">
              A″ (at D)
            </text>
            <text x={xVirt - 10} y={yVirtTip + 3} textAnchor="end" fill="#fda4af" fontSize="10.5" fontWeight="700">
              B″
            </text>
          </g>
        ) : (
          <g>
            <line x1={xE} y1={axisY} x2={normBackX} y2={normBackY1} stroke="#c4b5fd" strokeWidth="1.2" strokeDasharray="4 4" opacity="0.4" />
            <line x1={xE} y1={yTip} x2={normBackX} y2={normBackY2} stroke="#c4b5fd" strokeWidth="1.2" strokeDasharray="4 4" opacity="0.4" />
            <text x={normBackX - 6} y={normBackY1 + 2} textAnchor="end" fill="#94a3b8" fontSize="9.5" fontWeight="600">
              Parallel → −∞
            </text>
          </g>
        )}

        {/* Eye Observer Icon */}
        <SvgEyeIcon x={592} y={(yEnd1 + yEnd2) / 2} rotateDeg={-18} scale={0.95} />

        {/* Split Top Focal Brackets (fo & ue/fe) */}
        <line x1={xO} y1="30" x2={xF} y2="30" stroke="#38bdf8" strokeWidth="1.4" />
        <line x1={xO} y1="25" x2={xO} y2="35" stroke="#38bdf8" strokeWidth="1.4" />
        <line x1={xF} y1="25" x2={xF} y2="35" stroke="#38bdf8" strokeWidth="1.4" />
        <rect x={(xO + xF) / 2 - 14} y="21" width="28" height="16" rx="4" fill="#0B1120" />
        <text x={(xO + xF) / 2} y="33" textAnchor="middle" fill="#7dd3fc" fontSize="11" fontWeight="700" fontStyle="italic">
          f<tspan dy="2" fontSize="8" fontStyle="normal">o</tspan>
        </text>

        <line x1={xF} y1="30" x2={xE} y2="30" stroke="#a78bfa" strokeWidth="1.4" />
        <line x1={xE} y1="25" x2={xE} y2="35" stroke="#a78bfa" strokeWidth="1.4" />
        <rect x={(xF + xE) / 2 - 14} y="21" width="28" height="16" rx="4" fill="#0B1120" />
        <text x={(xF + xE) / 2} y="33" textAnchor="middle" fill="#ddd6fe" fontSize="11" fontWeight="700" fontStyle="italic">
          {isNear ? (
            <>
              u<tspan dy="2" fontSize="8" fontStyle="normal">e</tspan>
            </>
          ) : (
            <>
              f<tspan dy="2" fontSize="8" fontStyle="normal">e</tspan>
            </>
          )}
        </text>

        {/* Bottom Total Tube Length Bracket */}
        <line x1={xO} y1="254" x2={xE} y2="254" stroke="#34d399" strokeWidth="1.6" />
        <line x1={xO} y1="248" x2={xO} y2="260" stroke="#34d399" strokeWidth="1.6" />
        <line x1={xE} y1="248" x2={xE} y2="260" stroke="#34d399" strokeWidth="1.6" />
        <rect x={(xO + xE) / 2 - 44} y="245" width="88" height="16" rx="4" fill="#0B1120" />
        <text x={(xO + xE) / 2} y="257" textAnchor="middle" fill="#6ee7b7" fontSize="11" fontWeight="700" fontStyle="italic">
          {isNear ? (
            <>
              L = f<tspan dy="2" fontSize="8" fontStyle="normal">o</tspan>
              <tspan dy="-2"> + u</tspan>
              <tspan dy="2" fontSize="8" fontStyle="normal">e</tspan>
            </>
          ) : (
            <>
              L = f<tspan dy="2" fontSize="8" fontStyle="normal">o</tspan>
              <tspan dy="-2"> + f</tspan>
              <tspan dy="2" fontSize="8" fontStyle="normal">e</tspan>
            </>
          )}
        </text>
      </svg>

      <CanvasControlBar>
        <div className="inline-flex items-center gap-2">
          <span className="font-semibold text-slate-300">Mode:</span>
          <div className="inline-flex rounded-full bg-slate-900 border border-slate-700 p-0.5" role="group" aria-label="Telescope adjustment mode">
            <button
              type="button"
              onClick={() => onModeChange('normal')}
              aria-pressed={!isNear}
              className={`px-2.5 py-0.5 rounded-full font-semibold transition-colors cursor-pointer ${
                !isNear ? 'bg-violet-400 text-slate-950' : 'text-slate-300 hover:text-white'
              }`}
            >
              Normal Adjustment (∞)
            </button>
            <button
              type="button"
              onClick={() => onModeChange('near')}
              aria-pressed={isNear}
              className={`px-2.5 py-0.5 rounded-full font-semibold transition-colors cursor-pointer ${
                isNear ? 'bg-rose-400 text-slate-950' : 'text-slate-300 hover:text-white'
              }`}
            >
              Near Point (D = 25 cm)
            </button>
          </div>
        </div>

        <span className="font-semibold text-emerald-300">
          {isNear ? '|M| = (f₀ / fₑ)(1 + fₑ / D) • L = f₀ + uₑ' : '|M| = f₀ / fₑ • L = f₀ + fₑ'}
        </span>
      </CanvasControlBar>
    </div>
  );
};

export const TelescopeStep3BuilderCanvas: React.FC<{
  f0: number;
  fe: number;
  onChangeF0: (v: number) => void;
  onChangeFe: (v: number) => void;
}> = ({ f0, fe, onChangeF0, onChangeFe }) => {
  const M = Math.round((f0 / fe) * 10) / 10;
  const L = f0 + fe;

  // Map M (6..90) smoothly to visual display angle beta (12..46 deg)
  const betaDegDisplay = Math.min(46, Math.max(12, 8 + M * 0.44));
  const betaRad = (betaDegDisplay * Math.PI) / 180;
  const vX = 458;
  const vY = 186;
  const rayLen = 148;
  const bRayX = vX - rayLen * Math.cos(betaRad);
  const bRayY = vY - rayLen * Math.sin(betaRad);
  const arcR = 54;
  const bArcX = vX - arcR * Math.cos(betaRad);
  const bArcY = vY - arcR * Math.sin(betaRad);

  // Preview scale inside Saturn/star reticle (M=6 -> small, M=90 -> large)
  const saturnScale = 0.28 + Math.min(1, (M - 6) / 60) * 0.72;

  return (
    <div className="flex flex-col bg-[#0B1120] select-none">
      <svg
        viewBox="0 0 640 264"
        className="w-full h-auto block"
        role="img"
        aria-label="Live telescope builder comparing naked eye angle alpha against magnified eyepiece angle beta"
      >
        <rect width="640" height="264" fill="#0B1120" />

        {/* Left Panel: Naked-Eye Angle alpha */}
        <rect x="22" y="20" width="218" height="224" rx="14" fill="#0f172a" stroke="#334155" strokeWidth="1.4" />
        <text x="131" y="46" textAnchor="middle" fill="#cbd5e1" fontSize="11.5" fontWeight="700">
          Naked-Eye Angle (<tspan fontStyle="italic">α</tspan>)
        </text>
        <line x1="44" y1="158" x2="196" y2="158" stroke="#64748b" strokeWidth="1.6" />
        <line x1="44" y1="138" x2="196" y2="158" stroke="#facc15" strokeWidth="2.2" />
        <polygon points={rayArrowPoints(44, 138, 196, 158, 0.45, 7.5, 3.3)} fill="#facc15" />
        <path d="M 132 149.6 A 64 64 0 0 0 132 158" fill="none" stroke="#38bdf8" strokeWidth="2.2" />
        {/* Clean non-overlapping label outside arc */}
        <text x="122" y="136" textAnchor="end" fill="#7dd3fc" fontSize="11.5" fontWeight="700">
          <tspan fontStyle="italic">α</tspan> = 0.5°
        </text>
        <SvgEyeIcon x={208} y={158} scale={0.85} />
        <text x="131" y="220" textAnchor="middle" fill="#94a3b8" fontSize="10.5">
          Tiny angular span • Dim
        </text>

        {/* Center Transition */}
        <text x="260" y="138" textAnchor="middle" fill="#a78bfa" fontSize="20" fontWeight="800">
          →
        </text>

        {/* Right Panel: Eyepiece Angle beta + Live Saturn Preview */}
        <rect x="280" y="20" width="338" height="224" rx="14" fill="#0f172a" stroke="#8b5cf6" strokeWidth="1.5" />
        <text x="392" y="46" textAnchor="middle" fill="#ddd6fe" fontSize="11.5" fontWeight="700">
          Eyepiece Angle (<tspan fontStyle="italic">β = Mα</tspan>)
        </text>

        {/* Ray Cone + Eye Vertex */}
        <line x1="304" y1={vY} x2={vX} y2={vY} stroke="#64748b" strokeWidth="1.6" />
        <line x1={bRayX} y1={bRayY} x2={vX} y2={vY} stroke="#c4b5fd" strokeWidth="2.5" strokeLinecap="round" />
        <polygon points={rayArrowPoints(bRayX, bRayY, vX, vY, 0.46, 8, 3.6)} fill="#c4b5fd" />
        <path d={`M ${bArcX} ${bArcY} A ${arcR} ${arcR} 0 0 0 ${vX - arcR} ${vY}`} fill="none" stroke="#34d399" strokeWidth="2.2" />
        <text x={vX - arcR - 10} y={vY - 12} textAnchor="end" fill="#6ee7b7" fontSize="11.5" fontWeight="700">
          <tspan fontStyle="italic">β</tspan> ≈ {(0.5 * M).toFixed(0)}° ({M}×)
        </text>
        <SvgEyeIcon x={vX + 12} y={vY} scale={0.88} />

        <text x="390" y="220" textAnchor="middle" fill="#e2e8f0" fontSize="10.5" fontWeight="600">
          Tube L = {L} cm
        </text>

        {/* Circular Eyepiece Saturn Preview */}
        <g transform="translate(556, 134)">
          <circle cx="0" cy="0" r="44" fill="#050814" stroke="#a78bfa" strokeWidth="1.6" />
          <circle cx="-24" cy="-22" r="1" fill="#e2e8f0" opacity="0.6" />
          <circle cx="22" cy="-18" r="1.1" fill="#bae6fd" opacity="0.7" />
          <circle cx="18" cy="24" r="0.9" fill="#fde68a" opacity="0.6" />
          <g transform={`scale(${saturnScale.toFixed(2)}) rotate(-18)`}>
            <ellipse cx="0" cy="0" rx="28" ry="8" fill="none" stroke="#fde68a" strokeWidth="3.2" opacity="0.85" />
            <circle cx="0" cy="0" r="11.5" fill="#fbbf24" stroke="#fef08a" strokeWidth="1.2" />
            <path d="M -28 0 A 28 8 0 0 0 28 0" fill="none" stroke="#fef08a" strokeWidth="3" />
          </g>
          <text x="0" y="60" textAnchor="middle" fill="#c4b5fd" fontSize="9.5" fontWeight="600">
            Eyepiece View
          </text>
        </g>
      </svg>

      <CanvasControlBar>
        <label className="inline-flex items-center gap-2 cursor-pointer">
          <span className="font-semibold text-sky-300">
            <i className="font-serif">f</i><sub className="text-[9px]">o</sub>:
          </span>
          <input
            type="range"
            min={60}
            max={180}
            step={10}
            value={f0}
            onChange={(e) => onChangeF0(Number(e.target.value))}
            aria-label="Objective focal length"
            className="w-20 sm:w-24 accent-sky-400 cursor-pointer"
          />
          <span className="w-11 font-semibold text-slate-100">{f0} cm</span>
        </label>

        <label className="inline-flex items-center gap-2 cursor-pointer">
          <span className="font-semibold text-violet-300">
            <i className="font-serif">f</i><sub className="text-[9px]">e</sub>:
          </span>
          <input
            type="range"
            min={2}
            max={10}
            step={1}
            value={fe}
            onChange={(e) => onChangeFe(Number(e.target.value))}
            aria-label="Eyepiece focal length"
            className="w-20 sm:w-24 accent-violet-400 cursor-pointer"
          />
          <span className="w-9 font-semibold text-slate-100">{fe} cm</span>
        </label>

        <span className="font-bold text-emerald-300">
          M = {M}× &bull; L = {L} cm
        </span>
      </CanvasControlBar>
    </div>
  );
};

/* ============================================================================
 * STORY 2: FROM OERSTED TO ELECTROMAGNETS (STEPS 1–3)
 * ============================================================================ */

export const OerstedStep1WireCanvas: React.FC<{ uid: string }> = ({ uid }) => {
  const [currentDir, setCurrentDir] = useState<'right' | 'left' | 'off'>('right');
  const [strength, setStrength] = useState(3);

  const wireY = 104;
  const cx = 320;
  const isRight = currentDir === 'right';
  const isOff = currentDir === 'off';

  // Deflection strictly proportional to B ~ I/r and reverses on opposite I
  const deflectDeg = isOff
    ? 0
    : (isRight ? 1 : -1) * Math.round((Math.atan(strength * 0.42) * 180) / Math.PI);

  const ringCount = isOff ? 0 : Math.min(3, Math.max(1, Math.ceil(strength * 0.65)));
  const rings = [
    { rx: 32, ry: 44 },
    { rx: 52, ry: 64 },
    { rx: 74, ry: 82 },
  ];

  // Build smooth curved deflection indicator arc below wire on compass
  const compY = 216;
  const indR = 31;
  const radDef = (deflectDeg * Math.PI) / 180;
  const endIndX = cx + indR * Math.sin(radDef);
  const endIndY = compY - indR * Math.cos(radDef);

  return (
    <div className="flex flex-col bg-[#0B1120] select-none">
      <svg
        viewBox="0 0 640 284"
        className="w-full h-auto block"
        role="img"
        aria-label="Oersted straight wire 3D concentric B-field rings obeying Right-Hand Thumb Rule above compass"
      >
        <defs>
          <linearGradient id={`${uid}-o1-wire`} x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#d97706" />
            <stop offset="50%" stopColor="#fbbf24" />
            <stop offset="100%" stopColor="#b45309" />
          </linearGradient>
        </defs>

        <rect width="640" height="284" fill="#0B1120" />
        <g stroke="#1e293b" strokeWidth="1" opacity="0.45">
          <line x1="0" y1="71" x2="640" y2="71" />
          <line x1="0" y1="142" x2="640" y2="142" />
          <line x1="0" y1="213" x2="640" y2="213" />
          <line x1="160" y1="0" x2="160" y2="284" />
          <line x1="320" y1="0" x2="320" y2="284" />
          <line x1="480" y1="0" x2="480" y2="284" />
        </g>

        {/* LAYER 1 (BEHIND WIRE): Back Half of Concentric Rings (Left side: dashed, ↑ when I→, ↓ when ←I) */}
        {!isOff &&
          rings.slice(0, ringCount).map((ring, idx) => (
            <g key={`back-${idx}`} opacity={0.48 + idx * 0.08}>
              <path
                d={`M ${cx} ${wireY - ring.ry} A ${ring.rx} ${ring.ry} 0 0 0 ${cx} ${wireY + ring.ry}`}
                fill="none"
                stroke="#38bdf8"
                strokeWidth={1.6}
                strokeDasharray="4 4"
              />
              {idx === ringCount - 1 && (
                <polygon
                  points={
                    isRight
                      ? rayArrowPoints(cx - ring.rx, wireY + 12, cx - ring.rx, wireY - 12, 0.5, 8.5, 3.8)
                      : rayArrowPoints(cx - ring.rx, wireY - 12, cx - ring.rx, wireY + 12, 0.5, 8.5, 3.8)
                  }
                  fill="#7dd3fc"
                />
              )}
            </g>
          ))}

        {/* LAYER 2: Straight Horizontal Copper Wire + Current Arrows */}
        <rect x="86" y={wireY - 6.5} width="468" height="13" rx="6.5" fill={`url(#${uid}-o1-wire)`} />
        {!isOff && (
          <g>
            {[164, 434].map((xSeg) => {
              const xA = isRight ? xSeg : xSeg + 52;
              const xB = isRight ? xSeg + 52 : xSeg;
              return (
                <g key={xSeg}>
                  <line x1={xA} y1={wireY} x2={xB} y2={wireY} stroke="#fffbeb" strokeWidth="2.4" strokeLinecap="round" />
                  <polygon points={rayArrowPoints(xA, wireY, xB, wireY, 0.9, 8.5, 3.8)} fill="#fffbeb" />
                </g>
              );
            })}
          </g>
        )}

        {/* LAYER 3 (IN FRONT OF WIRE): Front Half of Concentric Rings (Right side: bright solid, ↓ when I→, ↑ when ←I) */}
        {!isOff &&
          rings.slice(0, ringCount).map((ring, idx) => (
            <g key={`front-${idx}`} opacity={0.78 + idx * 0.07}>
              <path
                d={`M ${cx} ${wireY - ring.ry} A ${ring.rx} ${ring.ry} 0 0 1 ${cx} ${wireY + ring.ry}`}
                fill="none"
                stroke="#38bdf8"
                strokeWidth={2 + idx * 0.25}
              />
              {idx === ringCount - 1 && (
                <polygon
                  points={
                    isRight
                      ? rayArrowPoints(cx + ring.rx, wireY - 12, cx + ring.rx, wireY + 12, 0.5, 9, 4)
                      : rayArrowPoints(cx + ring.rx, wireY + 12, cx + ring.rx, wireY - 12, 0.5, 9, 4)
                  }
                  fill="#38bdf8"
                />
              )}
            </g>
          ))}

        {/* Compass Beneath Wire with N / S / E / W Ticks & Deflecting Needle */}
        <circle cx={cx} cy={compY} r="48" fill="#0f172a" stroke="#64748b" strokeWidth="2" />
        <circle cx={cx} cy={compY} r="39" fill="none" stroke="#334155" strokeWidth="1" strokeDasharray="3 3" />
        <text x={cx} y={compY - 32} textAnchor="middle" fill="#cbd5e1" fontSize="9.5" fontWeight="700">
          N
        </text>
        <text x={cx} y={compY + 40} textAnchor="middle" fill="#94a3b8" fontSize="9.5" fontWeight="700">
          S
        </text>
        <text x={cx + 35} y={compY + 3.5} textAnchor="middle" fill="#94a3b8" fontSize="9.5" fontWeight="700">
          E
        </text>
        <text x={cx - 35} y={compY + 3.5} textAnchor="middle" fill="#94a3b8" fontSize="9.5" fontWeight="700">
          W
        </text>

        {/* Subtle Geographic North Line + Deflection Arc */}
        <line x1={cx} y1={compY - 29} x2={cx} y2={compY + 29} stroke="#334155" strokeWidth="1" strokeDasharray="2 2" />
        {!isOff && (
          <path
            d={`M ${cx} ${compY - indR} A ${indR} ${indR} 0 0 ${isRight ? 1 : 0} ${endIndX.toFixed(1)} ${endIndY.toFixed(1)}`}
            fill="none"
            stroke="#fbbf24"
            strokeWidth="1.6"
          />
        )}

        {/* Rotating Compass Needle */}
        <g
          transform={`translate(${cx}, ${compY}) rotate(${deflectDeg})`}
          style={{ transition: 'transform 350ms cubic-bezier(0.22, 1, 0.36, 1)' }}
        >
          <polygon points="0,-32 6.5,0 -6.5,0" fill="#f43f5e" />
          <polygon points="0,32 6.5,0 -6.5,0" fill="#f8fafc" />
          <circle cx="0" cy="0" r="3.8" fill="#0f172a" stroke="#f8fafc" strokeWidth="1.5" />
        </g>

        {/* Crisp Annotation Pills */}
        <g transform="translate(86, 26)">
          <rect x="0" y="0" width="144" height="24" rx="12" fill="#0f172a" stroke="#f59e0b" strokeWidth="1" />
          <text x="72" y="16" textAnchor="middle" fill="#fde68a" fontSize="11" fontWeight="700">
            {isOff ? 'Current: OFF (I = 0)' : isRight ? `Current I = ${strength} A →` : `← Current I = ${strength} A`}
          </text>
        </g>
        <g transform="translate(418, 26)">
          <rect x="0" y="0" width="150" height="24" rx="12" fill="#0f172a" stroke="#38bdf8" strokeWidth="1" />
          <text x="75" y="16" textAnchor="middle" fill="#7dd3fc" fontSize="11" fontWeight="700">
            Right-Hand Thumb Rule
          </text>
        </g>
        <g transform="translate(394, 204)">
          <rect x="0" y="0" width="176" height="24" rx="12" fill="#1e293b" stroke={isOff ? '#64748b' : '#f43f5e'} strokeWidth="1" />
          <text x="88" y="16" textAnchor="middle" fill={isOff ? '#cbd5e1' : '#fda4af'} fontSize="11" fontWeight="700">
            {isOff ? 'Aligned North (0°)' : `Deflects ${isRight ? 'East' : 'West'} (${Math.abs(deflectDeg)}°)`}
          </text>
        </g>
      </svg>

      <CanvasControlBar>
        <div className="inline-flex items-center gap-2">
          <span className="font-semibold text-slate-300">Current Switch:</span>
          <div className="inline-flex rounded-full bg-slate-900 border border-slate-700 p-0.5" role="group" aria-label="Wire current switch">
            {(
              [
                { id: 'off', label: 'OFF' },
                { id: 'right', label: 'I →' },
                { id: 'left', label: '← I' },
              ] as const
            ).map((opt) => (
              <button
                key={opt.id}
                type="button"
                onClick={() => setCurrentDir(opt.id)}
                aria-pressed={currentDir === opt.id}
                className={`px-2.5 py-0.5 rounded-full font-semibold transition-colors cursor-pointer ${
                  currentDir === opt.id ? 'bg-amber-400 text-slate-950' : 'text-slate-300 hover:text-white'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>

        <label className="inline-flex items-center gap-2 cursor-pointer">
          <span className="font-semibold text-slate-300">
            Strength (<i className="font-serif">I</i>):
          </span>
          <input
            type="range"
            min={1}
            max={5}
            step={1}
            value={strength}
            disabled={isOff}
            onChange={(e) => setStrength(Number(e.target.value))}
            aria-label="Current strength I"
            className="w-20 sm:w-24 accent-cyan-400 cursor-pointer disabled:opacity-40"
          />
          <span className="w-8 font-semibold text-cyan-300">{isOff ? '0 A' : `${strength} A`}</span>
        </label>
      </CanvasControlBar>
    </div>
  );
};

export const OerstedStep2SolenoidCanvas: React.FC<{ uid: string }> = ({ uid }) => {
  const [turns, setTurns] = useState(7);
  const [reversed, setReversed] = useState(false);

  // Default reversed=false -> front arrows ↓ -> Right-Hand Grip gives S (Left), N (Right), internal S->N (→)
  const spacing = 30;
  const span = (turns - 1) * spacing;
  const startX = 320 - span / 2;
  const endX = 320 + span / 2;
  const coreLinesY = turns >= 8 ? [118, 134, 150, 166] : turns >= 6 ? [124, 142, 160] : [132, 152];

  const leftPole = reversed ? 'N' : 'S';
  const rightPole = reversed ? 'S' : 'N';
  const internalRight = !reversed; // S -> N points rightward by default

  return (
    <div className="flex flex-col bg-[#0B1120] select-none">
      <svg
        viewBox="0 0 640 280"
        className="w-full h-auto block"
        role="img"
        aria-label="Interactive solenoid showing continuous helical windings, current direction arrows, and S to N internal and N to S external B-field loops"
      >
        <defs>
          <linearGradient id={`${uid}-s2-coil`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#fde047" />
            <stop offset="50%" stopColor="#f59e0b" />
            <stop offset="100%" stopColor="#b45309" />
          </linearGradient>
        </defs>

        <rect width="640" height="280" fill="#0B1120" />

        {/* Top Info Pill (Overlap-Free) */}
        <g transform="translate(178, 8)">
          <rect x="0" y="0" width="284" height="22" rx="11" fill="#0f172a" stroke="#334155" strokeWidth="1" />
          <text x="142" y="14.5" textAnchor="middle" fill="#cbd5e1" fontSize="10.5" fontWeight="700">
            Inside: S → N (Uniform) • Outside: N → S
          </text>
        </g>

        {/* Closed Upper & Lower External Magnetic Field Loops (Always N -> S outside) */}
        <path
          d={`M ${endX + 20} 122 C ${endX + 112} 122, ${endX + 108} 48, 320 48 C ${startX - 108} 48, ${startX - 112} 122, ${startX - 20} 122`}
          fill="none"
          stroke="#38bdf8"
          strokeWidth="1.9"
          opacity="0.72"
        />
        <path
          d={`M ${endX + 20} 162 C ${endX + 112} 162, ${endX + 108} 254, 320 254 C ${startX - 108} 254, ${startX - 112} 162, ${startX - 20} 162`}
          fill="none"
          stroke="#38bdf8"
          strokeWidth="1.9"
          opacity="0.72"
        />
        {/* External N -> S Arrowheads (point left when N is right, right when N is left) */}
        <polygon
          points={internalRight ? rayArrowPoints(342, 48, 298, 48, 0.5, 9, 4) : rayArrowPoints(298, 48, 342, 48, 0.5, 9, 4)}
          fill="#38bdf8"
        />
        <polygon
          points={internalRight ? rayArrowPoints(342, 254, 298, 254, 0.5, 9, 4) : rayArrowPoints(298, 254, 342, 254, 0.5, 9, 4)}
          fill="#38bdf8"
        />

        {/* Feeder Lead Entering Top-Left Behind Core */}
        <path
          d={`M ${startX - 42} 214 L ${startX - 18} 214 L ${startX - 18} 94 L ${startX} 94`}
          fill="none"
          stroke="#b45309"
          strokeWidth="3.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        {/* Back Helical Loops connecting bottom (cx, 190) UP behind core to next top (cx+spacing, 94) */}
        {Array.from({ length: turns - 1 }, (_, i) => {
          const cx = startX + i * spacing;
          return (
            <path
              key={`b-${i}`}
              d={`M ${cx} 190 C ${cx + 8} 190, ${cx + 17} 174, ${cx + 15} 142 C ${cx + 13} 110, ${cx + 22} 94, ${cx + spacing} 94`}
              fill="none"
              stroke="#78350f"
              strokeWidth="4.4"
              strokeLinecap="round"
              opacity="0.78"
            />
          );
        })}

        {/* Uniform Parallel Internal Magnetic Field Lines (Always S -> N inside) */}
        {coreLinesY.map((y) => {
          const x1 = startX - 56;
          const x2 = endX + 56;
          return (
            <g key={y}>
              <line x1={x1} y1={y} x2={x2} y2={y} stroke="#38bdf8" strokeWidth="2.1" opacity="0.92" />
              <polygon
                points={
                  internalRight
                    ? rayArrowPoints(x1, y, x2, y, 0.96, 8.5, 3.8)
                    : rayArrowPoints(x2, y, x1, y, 0.96, 8.5, 3.8)
                }
                fill="#38bdf8"
              />
            </g>
          );
        })}

        {/* Continuous Front Copper Solenoid Turns + Explicit Current Direction Arrows (↓ or ↑) */}
        {Array.from({ length: turns }, (_, i) => {
          const cx = startX + i * spacing;
          return (
            <g key={`f-${i}`}>
              <path
                d={`M ${cx} 94 C ${cx - 8} 110, ${cx - 8} 174, ${cx} 190`}
                fill="none"
                stroke={`url(#${uid}-s2-coil)`}
                strokeWidth="5"
                strokeLinecap="round"
              />
              <polygon
                points={
                  reversed
                    ? rayArrowPoints(cx - 5, 152, cx - 5, 130, 0.55, 7, 3.3)
                    : rayArrowPoints(cx - 5, 130, cx - 5, 152, 0.55, 7, 3.3)
                }
                fill="#fef08a"
              />
            </g>
          );
        })}

        {/* Bottom Exit Wire Lead & +/− Terminal Badges */}
        <path
          d={`M ${endX} 190 L ${endX} 214 L ${endX + 42} 214`}
          fill="none"
          stroke="#f59e0b"
          strokeWidth="3.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <text x={startX - 48} y="218" textAnchor="end" fill={reversed ? '#38bdf8' : '#fda4af'} fontSize="13" fontWeight="800">
          {reversed ? '−' : '+'}
        </text>
        <text x={endX + 48} y="218" textAnchor="start" fill={reversed ? '#fda4af' : '#38bdf8'} fontSize="13" fontWeight="800">
          {reversed ? '+' : '−'}
        </text>

        {/* Left & Right Pole Badges */}
        <g transform={`translate(${Math.max(22, startX - 110)}, 127)`}>
          <rect x="0" y="0" width="44" height="30" rx="9" fill="#1e293b" stroke={leftPole === 'N' ? '#f43f5e' : '#38bdf8'} strokeWidth="1.5" />
          <text x="22" y="20" textAnchor="middle" fill={leftPole === 'N' ? '#fda4af' : '#7dd3fc'} fontSize="14" fontWeight="800">
            {leftPole}
          </text>
        </g>
        <g transform={`translate(${Math.min(574, endX + 66)}, 127)`}>
          <rect x="0" y="0" width="44" height="30" rx="9" fill="#1e293b" stroke={rightPole === 'N' ? '#f43f5e' : '#38bdf8'} strokeWidth="1.5" />
          <text x="22" y="20" textAnchor="middle" fill={rightPole === 'N' ? '#fda4af' : '#7dd3fc'} fontSize="14" fontWeight="800">
            {rightPole}
          </text>
        </g>
      </svg>

      <CanvasControlBar>
        <label className="inline-flex items-center gap-2 cursor-pointer">
          <span className="font-semibold text-amber-300">
            Coil Turns (<i className="font-serif">n</i>):
          </span>
          <input
            type="range"
            min={4}
            max={10}
            step={1}
            value={turns}
            onChange={(e) => setTurns(Number(e.target.value))}
            aria-label="Solenoid coil turns"
            className="w-24 sm:w-28 accent-amber-400 cursor-pointer"
          />
          <span className="w-12 font-semibold text-slate-100">{turns} turns</span>
        </label>

        <button
          type="button"
          onClick={() => setReversed((r) => !r)}
          className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-cyan-400/15 border border-cyan-400/40 text-cyan-200 hover:bg-cyan-400/25 font-semibold transition-colors cursor-pointer"
        >
          <span>⇄ Reverse Current</span>
          <span className="text-[10px] text-amber-300">({reversed ? 'Front ↑' : 'Front ↓'})</span>
        </button>
      </CanvasControlBar>
    </div>
  );
};

export const OerstedStep3ElectromagnetCanvas: React.FC<{ uid: string }> = ({ uid }) => {
  const [coreType, setCoreType] = useState<'iron' | 'air'>('iron');
  const [powered, setPowered] = useState(true);

  const isIron = coreType === 'iron';
  const turns = 8;
  const spacing = 34;
  const startX = 196;
  const endX = startX + (turns - 1) * spacing; // 434

  // Domain positions inside cylinder [x, y, randomAngleWhenOff]
  const domains = [
    [186, 126, -38],
    [252, 126, 44],
    [320, 126, -72],
    [388, 126, 26],
    [454, 126, -54],
    [186, 152, 52],
    [252, 152, -24],
    [320, 152, 66],
    [388, 152, -45],
    [454, 152, 34],
  ];

  const outerLoopCount = !powered ? 0 : isIron ? 2 : 1;

  return (
    <div className="flex flex-col bg-[#0B1120] select-none">
      <svg
        viewBox="0 0 640 288"
        className="w-full h-auto block"
        role="img"
        aria-label="Practical electromagnet comparing air core vs soft iron core and power ON vs OFF domain alignment"
      >
        <defs>
          <linearGradient id={`${uid}-em-iron`} x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#334155" />
            <stop offset="50%" stopColor="#64748b" />
            <stop offset="100%" stopColor="#334155" />
          </linearGradient>
          <linearGradient id={`${uid}-em-coil`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#fde047" />
            <stop offset="50%" stopColor="#f59e0b" />
            <stop offset="100%" stopColor="#b45309" />
          </linearGradient>
        </defs>

        <rect width="640" height="288" fill="#0B1120" />

        {/* Status Pill at Top (Overlap-Free) */}
        <g transform="translate(186, 8)">
          <rect x="0" y="0" width="268" height="22" rx="11" fill="#0f172a" stroke={powered && isIron ? '#34d399' : '#475569'} strokeWidth="1" />
          <text x="134" y="14.5" textAnchor="middle" fill={powered && isIron ? '#6ee7b7' : '#cbd5e1'} fontSize="10.5" fontWeight="700">
            {!powered
              ? 'Switch OFF • Temporary Magnetism = 0'
              : isIron
                ? 'Domains Aligned • Amplified B Field'
                : 'Air Core Only • Weak Solenoid Field'}
          </text>
        </g>

        {/* External Closed Return Field Loops (N -> S outside, dense when Soft Iron ON, 0 when OFF) */}
        {outerLoopCount >= 1 && (
          <>
            <path d="M 488 124 C 576 124, 576 64, 320 64 C 64 64, 64 124, 152 124" fill="none" stroke="#34d399" strokeWidth={isIron ? 2.1 : 1.4} opacity={isIron ? 0.84 : 0.45} />
            <path d="M 488 156 C 576 156, 576 244, 320 244 C 64 244, 64 156, 152 156" fill="none" stroke="#34d399" strokeWidth={isIron ? 2.1 : 1.4} opacity={isIron ? 0.84 : 0.45} />
            <polygon points={rayArrowPoints(340, 64, 298, 64, 0.5, 8.5, 3.8)} fill="#34d399" opacity={isIron ? 0.95 : 0.55} />
            <polygon points={rayArrowPoints(340, 244, 298, 244, 0.5, 8.5, 3.8)} fill="#34d399" opacity={isIron ? 0.95 : 0.55} />
          </>
        )}
        {outerLoopCount >= 2 && (
          <>
            <path d="M 498 116 C 606 116, 606 42, 320 42 C 34 42, 34 116, 142 116" fill="none" stroke="#38bdf8" strokeWidth="1.6" opacity="0.6" strokeDasharray="6 4" />
            <path d="M 498 164 C 606 164, 606 268, 320 268 C 34 268, 34 164, 142 164" fill="none" stroke="#38bdf8" strokeWidth="1.6" opacity="0.6" strokeDasharray="6 4" />
            <polygon points={rayArrowPoints(340, 42, 298, 42, 0.5, 8, 3.5)} fill="#38bdf8" />
          </>
        )}

        {/* Back Helical Coil Arches (Bottom cx, 180 UP behind core to Top cx+spacing, 98) */}
        {Array.from({ length: turns - 1 }, (_, i) => {
          const cx = startX + i * spacing;
          return (
            <path
              key={`eb-${i}`}
              d={`M ${cx} 180 C ${cx + 8} 180, ${cx + 18} 170, ${cx + 16} 139 C ${cx + 14} 108, ${cx + 22} 98, ${cx + spacing} 98`}
              fill="none"
              stroke="#78350f"
              strokeWidth="4.4"
              strokeLinecap="round"
              opacity="0.72"
            />
          );
        })}

        {/* Core Container: Soft Iron Cylinder vs Hollow Air Core */}
        {isIron ? (
          <g>
            <rect x="148" y="108" width="344" height="62" rx="9" fill={`url(#${uid}-em-iron)`} stroke="#94a3b8" strokeWidth="1.5" />
            {/* Magnetic Domains inside Soft Iron: Aligned (→) when ON, Scattered when OFF */}
            {domains.map(([dx, dy, offAng], idx) => (
              <g
                key={idx}
                transform={`translate(${dx} ${dy}) rotate(${powered ? 0 : offAng})`}
                style={{ transition: 'transform 380ms ease' }}
              >
                <line x1="-11" y1="0" x2="11" y2="0" stroke={powered ? '#34d399' : '#94a3b8'} strokeWidth="2.1" strokeLinecap="round" />
                <polygon points="14,0 7,-3.2 7,3.2" fill={powered ? '#34d399' : '#94a3b8'} />
              </g>
            ))}
          </g>
        ) : (
          <g>
            <rect x="148" y="108" width="344" height="62" rx="9" fill="#0f172a" fillOpacity="0.4" stroke="#475569" strokeWidth="1.2" strokeDasharray="5 4" />
            {powered && (
              <>
                <line x1="120" y1="139" x2="520" y2="139" stroke="#38bdf8" strokeWidth="1.8" opacity="0.72" />
                <polygon points={rayArrowPoints(120, 139, 520, 139, 0.92, 8, 3.5)} fill="#38bdf8" />
              </>
            )}
          </g>
        )}

        {/* Internal Strong S -> N Exit Arrows when Soft Iron ON */}
        {powered && isIron && (
          <>
            <line x1="106" y1="139" x2="148" y2="139" stroke="#34d399" strokeWidth="2.4" />
            <polygon points={rayArrowPoints(106, 139, 148, 139, 0.86, 8, 3.5)} fill="#34d399" />
            <line x1="492" y1="139" x2="536" y2="139" stroke="#34d399" strokeWidth="2.4" />
            <polygon points={rayArrowPoints(492, 139, 536, 139, 0.86, 8, 3.5)} fill="#34d399" />
          </>
        )}

        {/* Continuous Front Copper Windings + Explicit ↓ Current Arrows */}
        {Array.from({ length: turns }, (_, i) => {
          const cx = startX + i * spacing;
          return (
            <g key={`ef-${i}`}>
              <path
                d={`M ${cx} 98 C ${cx - 7} 112, ${cx - 7} 166, ${cx} 180`}
                fill="none"
                stroke={`url(#${uid}-em-coil)`}
                strokeWidth="5.2"
                strokeLinecap="round"
              />
              {powered && (
                <polygon points={rayArrowPoints(cx - 4, 128, cx - 4, 150, 0.55, 6.8, 3.1)} fill="#fef08a" />
              )}
            </g>
          );
        })}

        {/* DC Battery + Interactive Open/Closed Switch Circuit */}
        <path d={`M ${startX} 98 L ${startX - 18} 98 L ${startX - 18} 214 L 284 214`} fill="none" stroke="#94a3b8" strokeWidth="2" />
        <path d={`M 358 214 L ${endX} 214 L ${endX} 180`} fill="none" stroke="#94a3b8" strokeWidth="2" />
        {/* Battery */}
        <line x1="292" y1="202" x2="292" y2="226" stroke="#fbbf24" strokeWidth="3.2" />
        <line x1="302" y1="208" x2="302" y2="220" stroke="#94a3b8" strokeWidth="2.2" />
        {/* Switch */}
        <circle cx="324" cy="214" r="2.8" fill="#cbd5e1" />
        <circle cx="352" cy="214" r="2.8" fill="#cbd5e1" />
        <line
          x1="324"
          y1="214"
          x2={powered ? 352 : 346}
          y2={powered ? 214 : 200}
          stroke={powered ? '#34d399' : '#f43f5e'}
          strokeWidth="2.4"
          strokeLinecap="round"
        />

        {/* South & North Pole Badges */}
        <g transform="translate(46, 124)">
          <rect x="0" y="0" width="54" height="28" rx="9" fill="#1e293b" stroke={powered ? '#38bdf8' : '#475569'} strokeWidth="1.3" />
          <text x="27" y="18.5" textAnchor="middle" fill={powered ? '#7dd3fc' : '#64748b'} fontSize="11.5" fontWeight="800">
            {powered ? 'South' : 'Demag'}
          </text>
        </g>
        <g transform="translate(540, 124)">
          <rect x="0" y="0" width="54" height="28" rx="9" fill="#1e293b" stroke={powered ? '#f43f5e' : '#475569'} strokeWidth="1.3" />
          <text x="27" y="18.5" textAnchor="middle" fill={powered ? '#fda4af' : '#64748b'} fontSize="11.5" fontWeight="800">
            {powered ? 'North' : 'Demag'}
          </text>
        </g>
      </svg>

      <CanvasControlBar>
        <div className="inline-flex items-center gap-2">
          <span className="font-semibold text-slate-300">Core Material:</span>
          <div className="inline-flex rounded-full bg-slate-900 border border-slate-700 p-0.5" role="group" aria-label="Solenoid core material">
            <button
              type="button"
              onClick={() => setCoreType('air')}
              aria-pressed={!isIron}
              className={`px-2.5 py-0.5 rounded-full font-semibold transition-colors cursor-pointer ${
                !isIron ? 'bg-sky-400 text-slate-950' : 'text-slate-300 hover:text-white'
              }`}
            >
              Air Core
            </button>
            <button
              type="button"
              onClick={() => setCoreType('iron')}
              aria-pressed={isIron}
              className={`px-2.5 py-0.5 rounded-full font-semibold transition-colors cursor-pointer ${
                isIron ? 'bg-emerald-400 text-slate-950' : 'text-slate-300 hover:text-white'
              }`}
            >
              Soft Iron Core
            </button>
          </div>
        </div>

        <div className="inline-flex items-center gap-2">
          <span className="font-semibold text-slate-300">Power:</span>
          <div className="inline-flex rounded-full bg-slate-900 border border-slate-700 p-0.5" role="group" aria-label="Electromagnet power switch">
            <button
              type="button"
              onClick={() => setPowered(true)}
              aria-pressed={powered}
              className={`px-2.5 py-0.5 rounded-full font-semibold transition-colors cursor-pointer ${
                powered ? 'bg-emerald-400 text-slate-950' : 'text-slate-300 hover:text-white'
              }`}
            >
              ON
            </button>
            <button
              type="button"
              onClick={() => setPowered(false)}
              aria-pressed={!powered}
              className={`px-2.5 py-0.5 rounded-full font-semibold transition-colors cursor-pointer ${
                !powered ? 'bg-rose-400 text-slate-950' : 'text-slate-300 hover:text-white'
              }`}
            >
              OFF
            </button>
          </div>
        </div>
      </CanvasControlBar>
    </div>
  );
};
