import React from 'react';

/* All SVGs use viewBox="0 0 280 120" with luminous cyan/amber/emerald/white strokes
   and sit cleanly centered with safe margins for top-left/bottom-left/bottom-right pills. */

/** XII Ch 01: Electric Dipole + symmetric curved field lines + dashed Gaussian enclosure */
export const XiiCh01DipoleGaussSvg: React.FC = () => (
  <svg viewBox="0 0 280 120" className="w-full h-full" aria-hidden="true">
    <ellipse cx="110" cy="58" rx="30" ry="26" fill="none" stroke="#c4b5fd" strokeWidth="1.2" strokeDasharray="4 3" opacity="0.72" />
    <g fill="none" stroke="#67e8f9" strokeWidth="1.35" opacity="0.85">
      <path d="M 110 58 C 110 26, 170 26, 170 58" />
      <path d="M 110 58 C 92 14, 188 14, 170 58" />
      <path d="M 110 58 C 110 90, 170 90, 170 58" />
      <path d="M 110 58 C 92 102, 188 102, 170 58" />
      <line x1="118" y1="58" x2="162" y2="58" />
    </g>
    <polygon points="143,34 137,31.5 137,36.5" fill="#e0f2fe" />
    <polygon points="143,58 137,55.5 137,60.5" fill="#e0f2fe" />
    <polygon points="143,82 137,79.5 137,84.5" fill="#e0f2fe" />
    <circle cx="110" cy="58" r="9.5" fill="#f43f5e" stroke="#fecdd3" strokeWidth="1.3" />
    <text x="110" y="61" textAnchor="middle" fill="#fff" fontSize="8.5" fontWeight="800">+q</text>
    <circle cx="170" cy="58" r="9.5" fill="#22d3ee" stroke="#cffafe" strokeWidth="1.3" />
    <text x="170" y="61" textAnchor="middle" fill="#0f172a" fontSize="8.5" fontWeight="800">−q</text>
  </svg>
);

/** XII Ch 02: Parallel-plate capacitor with uniform E arrows & vertical dashed equipotentials */
export const XiiCh02CapacitorSvg: React.FC = () => (
  <svg viewBox="0 0 280 120" className="w-full h-full" aria-hidden="true">
    <line x1="48" y1="56" x2="94" y2="56" stroke="#cbd5e1" strokeWidth="2" />
    <line x1="186" y1="56" x2="232" y2="56" stroke="#cbd5e1" strokeWidth="2" />
    <rect x="94" y="22" width="7" height="68" rx="2" fill="#f43f5e" fillOpacity="0.88" stroke="#fecdd3" strokeWidth="1" />
    <rect x="179" y="22" width="7" height="68" rx="2" fill="#38bdf8" fillOpacity="0.88" stroke="#bae6fd" strokeWidth="1" />
    {/* Charges on plates */}
    {[32, 48, 64, 80].map((y) => (
      <g key={y}>
        <text x="85" y={y + 3} textAnchor="end" fill="#fda4af" fontSize="9" fontWeight="800">+</text>
        <text x="195" y={y + 3} textAnchor="start" fill="#7dd3fc" fontSize="10" fontWeight="800">−</text>
      </g>
    ))}
    {/* Vertical dashed equipotential lines */}
    {[121, 140, 159].map((x) => (
      <line key={x} x1={x} y1="24" x2={x} y2="88" stroke="#fde047" strokeWidth="1" strokeDasharray="3 3" opacity="0.65" />
    ))}
    {/* Uniform horizontal E field arrows */}
    {[34, 56, 78].map((y) => (
      <g key={`e-${y}`}>
        <line x1="106" y1={y} x2="171" y2={y} stroke="#67e8f9" strokeWidth="1.6" />
        <polygon points={`175,${y} 168,${y - 3} 168,${y + 3}`} fill="#67e8f9" />
      </g>
    ))}
    <text x="140" y="18" textAnchor="middle" fill="#a5f3fc" fontSize="8.5" fontWeight="800">E uniform</text>
  </svg>
);

/** XII Ch 03: Diamond Wheatstone Bridge with R₁..R₄, center galvanometer G & battery */
export const XiiCh03WheatstoneSvg: React.FC = () => (
  <svg viewBox="0 0 280 120" className="w-full h-full" aria-hidden="true">
    {/* Outer diamond bridge */}
    <polyline points="68,54 140,20 212,54 140,88 68,54" fill="none" stroke="#e2e8f0" strokeWidth="1.7" strokeLinejoin="round" />
    {/* Bottom battery return loop */}
    <polyline points="68,54 68,98 128,98" fill="none" stroke="#94a3b8" strokeWidth="1.4" />
    <polyline points="212,54 212,98 152,98" fill="none" stroke="#94a3b8" strokeWidth="1.4" />
    <line x1="133" y1="90" x2="133" y2="106" stroke="#fde047" strokeWidth="2.2" />
    <line x1="143" y1="93" x2="143" y2="103" stroke="#fde047" strokeWidth="1.6" />
    {/* Vertical center galvanometer branch */}
    <line x1="140" y1="20" x2="140" y2="88" stroke="#67e8f9" strokeWidth="1.5" />
    <circle cx="140" cy="54" r="11" fill="#0f172a" stroke="#38bdf8" strokeWidth="1.8" />
    <text x="140" y="57.5" textAnchor="middle" fill="#7dd3fc" fontSize="10" fontWeight="800">G</text>
    {/* Resistor nodes */}
    {[
      { x: 104, y: 37, lbl: 'R₁', dx: -10, dy: -8 },
      { x: 176, y: 37, lbl: 'R₂', dx: 10, dy: -8 },
      { x: 104, y: 71, lbl: 'R₃', dx: -12, dy: 12 },
      { x: 176, y: 71, lbl: 'R₄', dx: 12, dy: 12 },
    ].map((r) => (
      <g key={r.lbl}>
        <circle cx={r.x} cy={r.y} r="3.4" fill="#fbbf24" />
        <text x={r.x + r.dx} y={r.y + r.dy} textAnchor="middle" fill="#fef08a" fontSize="8.5" fontWeight="800">
          {r.lbl}
        </text>
      </g>
    ))}
    {[
      [68, 54],
      [212, 54],
      [140, 20],
      [140, 88],
    ].map(([x, y]) => (
      <circle key={`${x}-${y}`} cx={x} cy={y} r="2.8" fill="#ffffff" />
    ))}
  </svg>
);

/** XII Ch 04: Uniform × B-field with charged particle curving in circle, tangent v & radial F */
export const XiiCh04CyclotronSvg: React.FC = () => (
  <svg viewBox="0 0 280 120" className="w-full h-full" aria-hidden="true">
    {/* Uniform × magnetic field grid */}
    {[62, 101, 140, 179, 218].map((x) =>
      [26, 56, 86].map((y) => (
        <text key={`${x}-${y}`} x={x} y={y} textAnchor="middle" fill="#94a3b8" fontSize="11" opacity="0.45">
          ×
        </text>
      )),
    )}
    {/* Circular path */}
    <circle cx="140" cy="56" r="30" fill="none" stroke="#38bdf8" strokeWidth="1.9" strokeDasharray="5 3" />
    {/* Particle on top of circle */}
    <circle cx="140" cy="26" r="5" fill="#fde047" stroke="#ffffff" strokeWidth="1.3" />
    <text x="129" y="23" textAnchor="end" fill="#fef08a" fontSize="8.5" fontWeight="800">+q</text>
    {/* Tangent v vector (right) */}
    <line x1="145" y1="26" x2="177" y2="26" stroke="#34d399" strokeWidth="2.1" />
    <polygon points="182,26 175,22.5 175,29.5" fill="#34d399" />
    <text x="186" y="29" fill="#6ee7b7" fontSize="9.5" fontWeight="800">v</text>
    {/* Radial centripetal magnetic force F (down) */}
    <line x1="140" y1="31" x2="140" y2="55" stroke="#fb7185" strokeWidth="2.1" />
    <polygon points="140,60 136.5,53 143.5,53" fill="#fb7185" />
    <text x="148" y="49" fill="#fda4af" fontSize="9.5" fontWeight="800">F</text>
    <circle cx="140" cy="56" r="2.2" fill="#e2e8f0" />
  </svg>
);

/** XII Ch 05: Bar magnet N/S with symmetric closed magnetic field loops */
export const XiiCh05BarMagnetSvg: React.FC = () => (
  <svg viewBox="0 0 280 120" className="w-full h-full" aria-hidden="true">
    <g fill="none" stroke="#67e8f9" strokeWidth="1.35" opacity="0.82">
      <path d="M 108 50 C 108 18, 172 18, 172 50" />
      <path d="M 108 50 C 78 6, 202 6, 172 50" />
      <path d="M 108 66 C 108 98, 172 98, 172 66" />
      <path d="M 108 66 C 78 110, 202 110, 172 66" />
      <path d="M 102 58 L 62 58" />
      <path d="M 178 58 L 218 58" />
    </g>
    {/* Field arrows from N -> S outside */}
    <polygon points="144,26 138,23.5 138,28.5" fill="#e0f2fe" />
    <polygon points="144,90 138,87.5 138,92.5" fill="#e0f2fe" />
    <polygon points="78,58 84,55.5 84,60.5" fill="#e0f2fe" />
    <polygon points="200,58 194,55.5 194,60.5" fill="#e0f2fe" />
    {/* Bar magnet */}
    <rect x="102" y="48" width="38" height="20" rx="2" fill="#e11d48" stroke="#fecdd3" strokeWidth="1" />
    <rect x="140" y="48" width="38" height="20" rx="2" fill="#2563eb" stroke="#bfdbfe" strokeWidth="1" />
    <text x="121" y="61.5" textAnchor="middle" fill="#fff" fontSize="10" fontWeight="800">N</text>
    <text x="159" y="61.5" textAnchor="middle" fill="#fff" fontSize="10" fontWeight="800">S</text>
  </svg>
);

/** XII Ch 06: Bar magnet moving into helical copper solenoid coil + induced current glow */
export const XiiCh06InductionSvg: React.FC = () => (
  <svg viewBox="0 0 280 120" className="w-full h-full" aria-hidden="true">
    {/* Back half coils */}
    {[138, 154, 170, 186, 202].map((x) => (
      <path key={`b-${x}`} d={`M ${x} 32 C ${x + 10} 38, ${x + 10} 74, ${x} 80`} fill="none" stroke="#b45309" strokeWidth="2.4" opacity="0.58" />
    ))}
    {/* Magnet */}
    <rect x="52" y="46" width="30" height="20" rx="2" fill="#2563eb" />
    <rect x="82" y="46" width="30" height="20" rx="2" fill="#e11d48" />
    <text x="67" y="59.5" textAnchor="middle" fill="#fff" fontSize="9.5" fontWeight="800">S</text>
    <text x="97" y="59.5" textAnchor="middle" fill="#fff" fontSize="9.5" fontWeight="800">N</text>
    {/* Motion arrow */}
    <line x1="88" y1="36" x2="122" y2="36" stroke="#fde047" strokeWidth="2" />
    <polygon points="127,36 120,32.5 120,39.5" fill="#fde047" />
    <text x="106" y="31" textAnchor="middle" fill="#fef08a" fontSize="8" fontWeight="700">v →</text>
    {/* Front copper coils */}
    {[138, 154, 170, 186, 202].map((x) => (
      <path key={`f-${x}`} d={`M ${x} 32 C ${x - 9} 38, ${x - 9} 74, ${x} 80`} fill="none" stroke="#fbbf24" strokeWidth="2.8" />
    ))}
    {/* Induced current glow loop */}
    <path d="M 138 80 L 138 92 L 202 92 L 202 80" fill="none" stroke="#38bdf8" strokeWidth="1.6" />
    <circle cx="170" cy="92" r="3" fill="#67e8f9" />
    <text x="180" y="95" fill="#a5f3fc" fontSize="8" fontWeight="800">I</text>
  </svg>
);

/** XII Ch 07: RLC Phasor Diagram + phase-shifted AC sine wave */
export const XiiCh07AcPhasorSvg: React.FC = () => (
  <svg viewBox="0 0 280 120" className="w-full h-full" aria-hidden="true">
    {/* Left: Phasor diagram */}
    <g transform="translate(22 0)">
      <line x1="40" y1="60" x2="108" y2="60" stroke="#e2e8f0" strokeWidth="1.6" />
      <polygon points="112,60 105,57 105,63" fill="#e2e8f0" />
      <text x="110" y="72" textAnchor="end" fill="#e2e8f0" fontSize="8" fontWeight="700">V<tspan dy="2" fontSize="6">R</tspan></text>
      {/* V_L up */}
      <line x1="40" y1="60" x2="40" y2="20" stroke="#67e8f9" strokeWidth="1.9" />
      <polygon points="40,16 37,22 43,22" fill="#67e8f9" />
      <text x="33" y="24" textAnchor="end" fill="#67e8f9" fontSize="8" fontWeight="700">V<tspan dy="2" fontSize="6">L</tspan></text>
      {/* V_C down */}
      <line x1="40" y1="60" x2="40" y2="88" stroke="#fb923c" strokeWidth="1.7" />
      <polygon points="40,92 37,86 43,86" fill="#fb923c" />
      <text x="33" y="88" textAnchor="end" fill="#fdba74" fontSize="8" fontWeight="700">V<tspan dy="2" fontSize="6">C</tspan></text>
      {/* Resultant V at phase angle φ */}
      <line x1="40" y1="60" x2="96" y2="30" stroke="#fde047" strokeWidth="2.2" />
      <polygon points="100,28 92.5,28.5 95.5,33.5" fill="#fde047" />
      <text x="88" y="27" fill="#fef08a" fontSize="8.5" fontWeight="800">V</text>
      <path d="M 60 60 A 20 20 0 0 0 57.5 50.5" fill="none" stroke="#fde047" strokeWidth="1.1" />
      <text x="64" y="55" fill="#fde047" fontSize="8" fontWeight="700">φ</text>
    </g>
    {/* Right: Phase-shifted AC waveforms */}
    <g>
      <line x1="158" y1="58" x2="246" y2="58" stroke="#64748b" strokeWidth="1" />
      <path d="M 158 58 Q 178 24 202 58 T 246 58" fill="none" stroke="#fde047" strokeWidth="2" />
      <path d="M 158 44 Q 170 28 190 58 T 234 58 T 246 46" fill="none" stroke="#38bdf8" strokeWidth="1.7" strokeDasharray="4 2.5" />
    </g>
  </svg>
);

/** XII Ch 08: 3D-projected orthogonal transverse E (amber vertical) & B (cyan horizontal) wave */
export const XiiCh08EmWaveSvg: React.FC = () => {
  const ePts: string[] = [];
  const bPts: string[] = [];
  const x0 = 46;
  const len = 186;
  const yMid = 60;
  const steps = 64;
  for (let i = 0; i <= steps; i++) {
    const t = i / steps;
    const x = x0 + t * len;
    const s = Math.sin(t * 2 * Math.PI * 1.5);
    ePts.push(`${i === 0 ? 'M' : 'L'} ${x.toFixed(1)} ${(yMid - s * 30).toFixed(1)}`);
    bPts.push(`${i === 0 ? 'M' : 'L'} ${(x + s * 10).toFixed(1)} ${(yMid + s * 16).toFixed(1)}`);
  }
  return (
    <svg viewBox="0 0 280 120" className="w-full h-full" aria-hidden="true">
      <line x1="42" y1="60" x2="242" y2="60" stroke="#e2e8f0" strokeWidth="1.2" opacity="0.65" />
      <polygon points="246,60 239,57 239,63" fill="#e2e8f0" />
      {/* Sparse vertical E arrows */}
      {[0.08, 0.16, 0.25, 0.42, 0.5, 0.58, 0.75, 0.84, 0.92].map((t) => {
        const x = x0 + t * len;
        const s = Math.sin(t * 2 * Math.PI * 1.5);
        return <line key={`ev-${t}`} x1={x} y1={yMid} x2={x} y2={yMid - s * 30} stroke="#fbbf24" strokeWidth="1.1" opacity="0.65" />;
      })}
      {/* Sparse horizontal perspective B arrows */}
      {[0.08, 0.16, 0.25, 0.42, 0.5, 0.58, 0.75, 0.84, 0.92].map((t) => {
        const x = x0 + t * len;
        const s = Math.sin(t * 2 * Math.PI * 1.5);
        return <line key={`bh-${t}`} x1={x} y1={yMid} x2={x + s * 10} y2={yMid + s * 16} stroke="#38bdf8" strokeWidth="1.1" opacity="0.65" />;
      })}
      <path d={bPts.join(' ')} fill="none" stroke="#22d3ee" strokeWidth="2.1" strokeLinejoin="round" />
      <path d={ePts.join(' ')} fill="none" stroke="#fde047" strokeWidth="2.2" strokeLinejoin="round" />
      <text x="58" y="25" fill="#fde047" fontSize="9.5" fontWeight="800">E</text>
      <text x="114" y="88" fill="#67e8f9" fontSize="9.5" fontWeight="800">B</text>
      <text x="242" y="52" textAnchor="end" fill="#e2e8f0" fontSize="8" fontWeight="700">c →</text>
    </svg>
  );
};

/** XII Ch 09: Exact biconvex thin lens ray diagram (2F, F, O, F', 2F') forming real inverted image */
export const XiiCh09RayOpticsSvg: React.FC = () => {
  const f = 38;
  const O = 148;
  const axisY = 58;
  const objX = O - 2.5 * f; // 53
  const imgX = O + 1 / (1 / f + 1 / (objX - O)); // 211.3
  const objH = 26;
  const imgH = objH * ((imgX - O) / (objX - O)); // -17.3
  return (
    <svg viewBox="0 0 280 120" className="w-full h-full" aria-hidden="true">
      <line x1="28" y1={axisY} x2="252" y2={axisY} stroke="#cbd5e1" strokeWidth="1" strokeDasharray="4 3" opacity="0.6" />
      {[
        { x: O - 2 * f, lbl: '2F' },
        { x: O - f, lbl: 'F' },
        { x: O, lbl: 'O' },
        { x: O + f, lbl: "F'" },
        { x: O + 2 * f, lbl: "2F'" },
      ].map((pt) => (
        <g key={pt.lbl}>
          <circle cx={pt.x} cy={axisY} r="2" fill="#e2e8f0" />
          <text x={pt.x} y={axisY + 11} textAnchor="middle" fill="#cbd5e1" fontSize="7" fontWeight="700" opacity="0.8">
            {pt.lbl}
          </text>
        </g>
      ))}
      <path d={`M ${O} 18 Q ${O + 12} ${axisY} ${O} 98 Q ${O - 12} ${axisY} ${O} 18 Z`} fill="#38bdf8" fillOpacity="0.22" stroke="#a5f3fc" strokeWidth="1.7" />
      <line x1={objX} y1={axisY} x2={objX} y2={axisY - objH} stroke="#fde047" strokeWidth="2.2" />
      <polygon points={`${objX},${axisY - objH - 4} ${objX - 3.5},${axisY - objH + 2} ${objX + 3.5},${axisY - objH + 2}`} fill="#fde047" />
      <polyline points={`${objX},${axisY - objH} ${O},${axisY - objH} ${imgX.toFixed(1)},${(axisY - imgH).toFixed(1)}`} fill="none" stroke="#38bdf8" strokeWidth="1.6" />
      <line x1={objX} y1={axisY - objH} x2={imgX} y2={axisY - imgH} stroke="#5eead4" strokeWidth="1.6" />
      <line x1={imgX} y1={axisY} x2={imgX} y2={axisY - imgH} stroke="#fb923c" strokeWidth="2.2" />
      <polygon points={`${imgX.toFixed(1)},${(axisY - imgH + 4).toFixed(1)} ${(imgX - 3.2).toFixed(1)},${(axisY - imgH - 2).toFixed(1)} ${(imgX + 3.2).toFixed(1)},${(axisY - imgH - 2).toFixed(1)}`} fill="#fb923c" />
    </svg>
  );
};

/** XII Ch 10: Young's Double-Slit overlapping wavefront arcs + interference fringes on right screen */
export const XiiCh10YdseSvg: React.FC = () => (
  <svg viewBox="0 0 280 120" className="w-full h-full" aria-hidden="true">
    <defs>
      <clipPath id="xii-ch10-clip">
        <rect x="74" y="16" width="128" height="84" />
      </clipPath>
    </defs>
    {[42, 54, 66].map((x) => (
      <line key={x} x1={x} y1="24" x2={x} y2="92" stroke="#5eead4" strokeWidth="1.2" opacity="0.45" />
    ))}
    <g clipPath="url(#xii-ch10-clip)" fill="none">
      {[20, 40, 60, 80, 100, 120].map((r, i) => (
        <g key={r} opacity={0.72 - i * 0.08}>
          <circle cx="74" cy="44" r={r} stroke="#38bdf8" strokeWidth="1.2" />
          <circle cx="74" cy="72" r={r} stroke="#5eead4" strokeWidth="1.2" />
        </g>
      ))}
    </g>
    {/* Slit barrier */}
    <rect x="70" y="16" width="5" height="23" rx="1" fill="#64748b" />
    <rect x="70" y="49" width="5" height="18" rx="1" fill="#64748b" />
    <rect x="70" y="77" width="5" height="23" rx="1" fill="#64748b" />
    <text x="64" y="46" textAnchor="end" fill="#bae6fd" fontSize="7.5" fontWeight="700">S₁</text>
    <text x="64" y="75" textAnchor="end" fill="#bae6fd" fontSize="7.5" fontWeight="700">S₂</text>
    {/* Screen + interference intensity envelope */}
    <rect x="202" y="16" width="8" height="84" rx="2" fill="#0f172a" stroke="#475569" strokeWidth="1" />
    {[24, 41, 58, 75, 92].map((fy) => (
      <rect key={fy} x="203" y={fy - 4.5} width="6" height="9" rx="1" fill="#5eead4" opacity={fy === 58 ? 0.95 : 0.72} />
    ))}
    <path d="M 213 18 Q 238 25 213 33 Q 241 41 213 49 Q 245 58 213 67 Q 241 75 213 83 Q 238 91 213 98" fill="none" stroke="#fde047" strokeWidth="1.6" />
  </svg>
);

/** XII Ch 11: Photoelectric V₀ vs ν parallel lines for two metals M₁, M₂ */
export const XiiCh11PhotoelectricSvg: React.FC = () => (
  <svg viewBox="0 0 280 120" className="w-full h-full" aria-hidden="true">
    <line x1="74" y1="84" x2="226" y2="84" stroke="#cbd5e1" strokeWidth="1.4" />
    <line x1="74" y1="84" x2="74" y2="18" stroke="#cbd5e1" strokeWidth="1.4" />
    <text x="68" y="25" textAnchor="end" fill="#e2e8f0" fontSize="8.5" fontWeight="700">V₀</text>
    <text x="226" y="96" textAnchor="end" fill="#e2e8f0" fontSize="8.5" fontWeight="700">ν →</text>
    {/* Two parallel straight lines (same slope h/e) */}
    <line x1="108" y1="84" x2="176" y2="20" stroke="#38bdf8" strokeWidth="2.3" strokeLinecap="round" />
    <line x1="146" y1="84" x2="214" y2="20" stroke="#fbbf24" strokeWidth="2.3" strokeLinecap="round" />
    <circle cx="108" cy="84" r="3" fill="#38bdf8" />
    <circle cx="146" cy="84" r="3" fill="#fbbf24" />
    <text x="108" y="96" textAnchor="middle" fill="#7dd3fc" fontSize="7.5" fontWeight="700">ν₀₁</text>
    <text x="146" y="96" textAnchor="middle" fill="#fde047" fontSize="7.5" fontWeight="700">ν₀₂</text>
    <text x="164" y="24" textAnchor="end" fill="#7dd3fc" fontSize="8" fontWeight="800">M₁</text>
    <text x="218" y="25" textAnchor="start" fill="#fde047" fontSize="8" fontWeight="800">M₂</text>
  </svg>
);

/** XII Ch 12: Concentric Bohr orbits n=1,2,3 + Balmer jump 3 -> 2 emitting photon hν */
export const XiiCh12BohrAtomSvg: React.FC = () => (
  <svg viewBox="0 0 280 120" className="w-full h-full" aria-hidden="true">
    <circle cx="132" cy="58" r="16" fill="none" stroke="#a5b4fc" strokeWidth="1.2" opacity="0.65" />
    <circle cx="132" cy="58" r="29" fill="none" stroke="#67e8f9" strokeWidth="1.4" opacity="0.78" />
    <circle cx="132" cy="58" r="42" fill="none" stroke="#c084fc" strokeWidth="1.3" opacity="0.72" />
    {/* Nucleus */}
    <circle cx="132" cy="58" r="5.5" fill="#f43f5e" stroke="#fecdd3" strokeWidth="1" />
    {/* Electron jumping n=3 -> n=2 */}
    <circle cx="161.7" cy="28.3" r="3.4" fill="#fde047" stroke="#fff" strokeWidth="0.9" />
    <line x1="159" y1="31" x2="152" y2="38" stroke="#fde047" strokeWidth="1.5" strokeDasharray="2 2" />
    <circle cx="152.5" cy="37.5" r="2.6" fill="#22d3ee" />
    {/* Emitted wavy photon hν */}
    <path d="M 164 42 q 4 -5 8 0 t 8 0 t 8 0 t 8 0" fill="none" stroke="#fde047" strokeWidth="1.6" strokeLinecap="round" />
    <polygon points="200,42 195,39 195,45" fill="#fde047" />
    <text x="196" y="34" fill="#fef08a" fontSize="8.5" fontWeight="800">hν</text>
    <text x="90" y="61" textAnchor="end" fill="#c4b5fd" fontSize="7" fontWeight="700">n=3</text>
    <text x="112" y="88" textAnchor="middle" fill="#7dd3fc" fontSize="7" fontWeight="700">n=2</text>
  </svg>
);

/** XII Ch 13: Binding Energy per Nucleon (BE/A vs A) curve peaking at ⁵⁶Fe -> ²³⁸U */
export const XiiCh13BindingEnergySvg: React.FC = () => (
  <svg viewBox="0 0 280 120" className="w-full h-full" aria-hidden="true">
    <line x1="56" y1="88" x2="236" y2="88" stroke="#cbd5e1" strokeWidth="1.3" />
    <line x1="56" y1="88" x2="56" y2="18" stroke="#cbd5e1" strokeWidth="1.3" />
    <text x="50" y="24" textAnchor="end" fill="#e2e8f0" fontSize="7.5" fontWeight="700">BE/A</text>
    <text x="236" y="99" textAnchor="end" fill="#e2e8f0" fontSize="7.5" fontWeight="700">Mass A →</text>
    {/* Curve rising steeply to ⁵⁶Fe peak (108, 25) then gently sloping down to ²³⁸U (226, 38) */}
    <path d="M 62 78 C 72 52, 84 26, 108 25 C 142 24, 186 30, 226 39" fill="none" stroke="#c084fc" strokeWidth="2.4" strokeLinecap="round" />
    {/* ⁵⁶Fe peak */}
    <line x1="108" y1="25" x2="108" y2="88" stroke="#fde047" strokeWidth="1" strokeDasharray="3 3" opacity="0.55" />
    <circle cx="108" cy="25" r="3.6" fill="#fde047" stroke="#ffffff" strokeWidth="1.1" />
    <text x="108" y="18" textAnchor="middle" fill="#fef08a" fontSize="8" fontWeight="800">⁵⁶Fe</text>
    {/* ²³⁸U marker */}
    <circle cx="226" cy="39" r="3" fill="#38bdf8" stroke="#fff" strokeWidth="1" />
    <text x="224" y="52" textAnchor="middle" fill="#7dd3fc" fontSize="8" fontWeight="800">²³⁸U</text>
    <text x="166" y="42" textAnchor="middle" fill="#d8b4fe" fontSize="7" fontWeight="700">~8.75 MeV</text>
  </svg>
);

/** XII Ch 14: p–n junction diode + signature forward-knee / reverse-breakdown I–V curve */
export const XiiCh14DiodeSvg: React.FC = () => (
  <svg viewBox="0 0 280 120" className="w-full h-full" aria-hidden="true">
    {/* Left: p | depletion | n schematic */}
    <g transform="translate(34 38)">
      <line x1="0" y1="18" x2="16" y2="18" stroke="#cbd5e1" strokeWidth="1.6" />
      <rect x="16" y="2" width="32" height="32" rx="2" fill="#f43f5e" fillOpacity="0.45" stroke="#fda4af" strokeWidth="1.2" />
      <rect x="48" y="2" width="14" height="32" fill="#0f172a" stroke="#fde047" strokeWidth="1" strokeDasharray="2 2" />
      <rect x="62" y="2" width="32" height="32" rx="2" fill="#0ea5e9" fillOpacity="0.45" stroke="#7dd3fc" strokeWidth="1.2" />
      <line x1="94" y1="18" x2="110" y2="18" stroke="#cbd5e1" strokeWidth="1.6" />
      <text x="32" y="21.5" textAnchor="middle" fill="#fff" fontSize="10" fontWeight="800">p</text>
      <text x="78" y="21.5" textAnchor="middle" fill="#fff" fontSize="10" fontWeight="800">n</text>
      <text x="55" y="46" textAnchor="middle" fill="#fde047" fontSize="6.5" fontWeight="700">depletion</text>
    </g>
    {/* Right: I-V characteristic curve */}
    <g transform="translate(158 18)">
      <line x1="4" y1="44" x2="90" y2="44" stroke="#94a3b8" strokeWidth="1.1" />
      <line x1="44" y1="4" x2="44" y2="76" stroke="#94a3b8" strokeWidth="1.1" />
      {/* Reverse breakdown + tiny leak + forward exponential knee */}
      <path d="M 10 72 L 13 47 L 44 44 L 62 43 C 70 42, 74 36, 78 10" fill="none" stroke="#34d399" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" />
      <text x="84" y="14" fill="#6ee7b7" fontSize="7" fontWeight="800">I</text>
      <text x="88" y="54" textAnchor="end" fill="#cbd5e1" fontSize="7" fontWeight="700">V</text>
      <text x="64" y="54" fill="#fde047" fontSize="6.5" fontWeight="700">Vₖ</text>
    </g>
  </svg>
);
