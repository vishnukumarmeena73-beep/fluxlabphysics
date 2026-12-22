import React from 'react';

/* Class X (4) & Class IX (4) Unique Core-Concept Physics Diagrams (viewBox="0 0 280 120") */

/** X Ch 01: Concave mirror converging parallel incident rays through principal focus F */
export const XCh01ConcaveMirrorSvg: React.FC = () => (
  <svg viewBox="0 0 280 120" className="w-full h-full" aria-hidden="true">
    <line x1="42" y1="58" x2="226" y2="58" stroke="#cbd5e1" strokeWidth="1.1" strokeDasharray="4 3" opacity="0.6" />
    {/* Concave mirror arc */}
    <path d="M 198 18 Q 220 58 198 98" fill="none" stroke="#bae6fd" strokeWidth="3.2" strokeLinecap="round" />
    {/* Hatching on back of mirror */}
    {[24, 38, 52, 66, 80, 92].map((y) => (
      <line key={y} x1="210" y1={y} x2="216" y2={y - 4} stroke="#94a3b8" strokeWidth="1" opacity="0.7" />
    ))}
    {/* Parallel rays -> converging through F (148, 58) */}
    <polyline points="48,30 203,30 148,58 106,79" fill="none" stroke="#fde047" strokeWidth="1.9" />
    <polyline points="48,86 203,86 148,58 106,37" fill="none" stroke="#38bdf8" strokeWidth="1.9" />
    <polygon points="124,30 118,27 118,33" fill="#fde047" />
    <polygon points="124,86 118,83 118,89" fill="#38bdf8" />
    <circle cx="148" cy="58" r="3.6" fill="#fef08a" />
    <text x="148" y="72" textAnchor="middle" fill="#fef08a" fontSize="8.5" fontWeight="800">F</text>
  </svg>
);

/** X Ch 02: Glass prism splitting white light into clean 6-ray rainbow fan (R -> V) */
export const XCh02PrismDispersionSvg: React.FC = () => (
  <svg viewBox="0 0 280 120" className="w-full h-full" aria-hidden="true">
    <polygon points="134,18 90,94 178,94" fill="#bae6fd" fillOpacity="0.16" stroke="#bae6fd" strokeWidth="1.8" strokeLinejoin="round" />
    <line x1="46" y1="68" x2="112" y2="57" stroke="#ffffff" strokeWidth="2.6" strokeLinecap="round" />
    {[
      { y1: 58, y2: 46, c: '#ef4444' },
      { y1: 60, y2: 53, c: '#f97316' },
      { y1: 62, y2: 60, c: '#eab308' },
      { y1: 64, y2: 67, c: '#22c55e' },
      { y1: 66, y2: 74, c: '#3b82f6' },
      { y1: 68, y2: 81, c: '#a855f7' },
    ].map((ray) => (
      <g key={ray.c}>
        <line x1="112" y1="57" x2="158" y2={ray.y1} stroke={ray.c} strokeWidth="1.4" />
        <line x1="158" y1={ray.y1} x2="226" y2={ray.y2} stroke={ray.c} strokeWidth="1.9" strokeLinecap="round" />
      </g>
    ))}
    <text x="234" y="48" fill="#fca5a5" fontSize="8" fontWeight="800">R</text>
    <text x="234" y="84" fill="#d8b4fe" fontSize="8" fontWeight="800">V</text>
  </svg>
);

/** X Ch 03: Closed DC circuit (battery, resistor, A, V) + linear Ohm's Law V–I mini-plot */
export const XCh03ElectricitySvg: React.FC = () => (
  <svg viewBox="0 0 280 120" className="w-full h-full" aria-hidden="true">
    {/* Closed DC circuit on left */}
    <g transform="translate(36 22)">
      <rect x="6" y="10" width="112" height="58" rx="4" fill="none" stroke="#e2e8f0" strokeWidth="1.5" />
      {/* Battery */}
      <rect x="48" y="64" width="24" height="8" fill="#1e1b4b" />
      <line x1="56" y1="60" x2="56" y2="76" stroke="#fde047" strokeWidth="2.2" />
      <line x1="64" y1="63" x2="64" y2="73" stroke="#fde047" strokeWidth="1.6" />
      {/* Resistor zigzag */}
      <polyline points="32,10 38,4 44,16 50,4 56,16 62,4 68,10" fill="none" stroke="#38bdf8" strokeWidth="1.8" />
      {/* Ammeter A */}
      <circle cx="96" cy="10" r="8.5" fill="#0f172a" stroke="#34d399" strokeWidth="1.4" />
      <text x="96" y="13" textAnchor="middle" fill="#6ee7b7" fontSize="8" fontWeight="800">A</text>
      {/* Voltmeter V in parallel */}
      <polyline points="30,10 30,30 70,30 70,10" fill="none" stroke="#c4b5fd" strokeWidth="1.2" />
      <circle cx="50" cy="30" r="8" fill="#0f172a" stroke="#c4b5fd" strokeWidth="1.3" />
      <text x="50" y="33" textAnchor="middle" fill="#e9d5ff" fontSize="7.5" fontWeight="800">V</text>
    </g>
    {/* Mini linear V–I Ohm's law graph on right */}
    <g transform="translate(174 26)">
      <line x1="6" y1="62" x2="68" y2="62" stroke="#cbd5e1" strokeWidth="1.2" />
      <line x1="6" y1="62" x2="6" y2="8" stroke="#cbd5e1" strokeWidth="1.2" />
      <line x1="6" y1="62" x2="62" y2="14" stroke="#38bdf8" strokeWidth="2.2" strokeLinecap="round" />
      <text x="0" y="14" textAnchor="end" fill="#e2e8f0" fontSize="7.5" fontWeight="700">V</text>
      <text x="66" y="72" textAnchor="end" fill="#e2e8f0" fontSize="7.5" fontWeight="700">I</text>
    </g>
  </svg>
);

/** X Ch 04: Current-carrying solenoid with uniform interior B lines & exterior return loops */
export const XCh04SolenoidSvg: React.FC = () => (
  <svg viewBox="0 0 280 120" className="w-full h-full" aria-hidden="true">
    {/* Return field loops */}
    <path d="M 192 48 C 228 48, 224 14, 140 14 C 56 14, 52 48, 88 48" fill="none" stroke="#38bdf8" strokeWidth="1.3" opacity="0.72" />
    <path d="M 192 68 C 228 68, 224 102, 140 102 C 56 102, 52 68, 88 68" fill="none" stroke="#38bdf8" strokeWidth="1.3" opacity="0.72" />
    {/* Uniform interior B lines */}
    <line x1="80" y1="52" x2="200" y2="52" stroke="#67e8f9" strokeWidth="1.4" />
    <line x1="80" y1="58" x2="200" y2="58" stroke="#a5f3fc" strokeWidth="1.5" />
    <line x1="80" y1="64" x2="200" y2="64" stroke="#67e8f9" strokeWidth="1.4" />
    <polygon points="144,58 138,55.5 138,60.5" fill="#e0f2fe" />
    {/* Copper solenoid windings */}
    {[96, 114, 132, 150, 168, 186].map((x) => (
      <path key={x} d={`M ${x} 40 C ${x - 7} 48, ${x - 7} 68, ${x} 76`} fill="none" stroke="#fbbf24" strokeWidth="2.4" />
    ))}
    <text x="140" y="10" textAnchor="middle" fill="#bae6fd" fontSize="7" fontWeight="700">B uniform inside</text>
  </svg>
);

/** IX Ch 01: Paired s–t (curved accelerated) and v–t (linear slope) mini-graphs */
export const IxCh01MotionGraphsSvg: React.FC = () => (
  <svg viewBox="0 0 280 120" className="w-full h-full" aria-hidden="true">
    {/* s–t curved accelerated */}
    <g transform="translate(52 20)">
      <line x1="6" y1="68" x2="78" y2="68" stroke="#cbd5e1" strokeWidth="1.3" />
      <line x1="6" y1="68" x2="6" y2="10" stroke="#cbd5e1" strokeWidth="1.3" />
      <path d="M 6 68 Q 48 64 72 14" fill="none" stroke="#38bdf8" strokeWidth="2.3" strokeLinecap="round" />
      <text x="3" y="15" textAnchor="end" fill="#e2e8f0" fontSize="7.5" fontWeight="700">s</text>
      <text x="42" y="80" textAnchor="middle" fill="#7dd3fc" fontSize="7.5" fontWeight="700">s–t (a &gt; 0)</text>
    </g>
    {/* v–t linear slope */}
    <g transform="translate(152 20)">
      <line x1="6" y1="68" x2="78" y2="68" stroke="#cbd5e1" strokeWidth="1.3" />
      <line x1="6" y1="68" x2="6" y2="10" stroke="#cbd5e1" strokeWidth="1.3" />
      <line x1="6" y1="54" x2="72" y2="16" stroke="#fde047" strokeWidth="2.3" strokeLinecap="round" />
      <text x="3" y="15" textAnchor="end" fill="#e2e8f0" fontSize="7.5" fontWeight="700">v</text>
      <text x="42" y="80" textAnchor="middle" fill="#fef08a" fontSize="7.5" fontWeight="700">v–t (slope = a)</text>
    </g>
  </svg>
);

/** IX Ch 02: Two colliding spheres with equal & opposite action–reaction arrows (F₁₂ = −F₂₁) */
export const IxCh02CollisionSvg: React.FC = () => (
  <svg viewBox="0 0 280 120" className="w-full h-full" aria-hidden="true">
    <line x1="48" y1="74" x2="232" y2="74" stroke="#64748b" strokeWidth="1.2" strokeDasharray="3 3" />
    <circle cx="122" cy="56" r="18" fill="#38bdf8" fillOpacity="0.45" stroke="#bae6fd" strokeWidth="1.7" />
    <circle cx="158" cy="56" r="18" fill="#fb923c" fillOpacity="0.45" stroke="#fed7aa" strokeWidth="1.7" />
    <text x="122" y="59" textAnchor="middle" fill="#fff" fontSize="9" fontWeight="800">m₁</text>
    <text x="158" y="59" textAnchor="middle" fill="#fff" fontSize="9" fontWeight="800">m₂</text>
    {/* Equal and opposite action-reaction vectors */}
    <line x1="104" y1="56" x2="66" y2="56" stroke="#fde047" strokeWidth="2.2" />
    <polygon points="61,56 68,52.5 68,59.5" fill="#fde047" />
    <text x="84" y="47" textAnchor="middle" fill="#fef08a" fontSize="8" fontWeight="800">F₁₂</text>
    <line x1="176" y1="56" x2="214" y2="56" stroke="#34d399" strokeWidth="2.2" />
    <polygon points="219,56 212,52.5 212,59.5" fill="#34d399" />
    <text x="196" y="47" textAnchor="middle" fill="#6ee7b7" fontSize="8" fontWeight="800">−F₂₁</text>
  </svg>
);

/** IX Ch 03: Swinging simple pendulum arc highlighting max PE at ends & max KE at bottom */
export const IxCh03PendulumSvg: React.FC = () => (
  <svg viewBox="0 0 280 120" className="w-full h-full" aria-hidden="true">
    <line x1="94" y1="16" x2="186" y2="16" stroke="#cbd5e1" strokeWidth="2.2" />
    <path d="M 88 64 A 72 72 0 0 0 192 64" fill="none" stroke="#94a3b8" strokeWidth="1.2" strokeDasharray="3 3" />
    {/* Extreme left & right positions (max PE) */}
    <line x1="140" y1="16" x2="94" y2="62" stroke="#94a3b8" strokeWidth="1.1" opacity="0.65" />
    <line x1="140" y1="16" x2="186" y2="62" stroke="#94a3b8" strokeWidth="1.1" opacity="0.65" />
    <circle cx="94" cy="62" r="7" fill="#fb923c" fillOpacity="0.45" stroke="#fdba74" strokeWidth="1.3" />
    <circle cx="186" cy="62" r="7" fill="#fb923c" fillOpacity="0.45" stroke="#fdba74" strokeWidth="1.3" />
    {/* Bottom mean position (max KE) */}
    <line x1="140" y1="16" x2="140" y2="82" stroke="#e2e8f0" strokeWidth="1.6" />
    <circle cx="140" cy="82" r="8.5" fill="#22d3ee" stroke="#cffafe" strokeWidth="1.3" />
    <text x="72" y="65" textAnchor="end" fill="#fdba74" fontSize="7.5" fontWeight="800">PEₘₐₓ</text>
    <text x="208" y="65" fill="#fdba74" fontSize="7.5" fontWeight="800">PEₘₐₓ</text>
    <text x="140" y="100" textAnchor="middle" fill="#67e8f9" fontSize="7.5" fontWeight="800">KEₘₐₓ</text>
  </svg>
);

/** IX Ch 04: Sound compression/rarefaction vertical bars synced with pressure sine wave */
export const IxCh04SoundWaveSvg: React.FC = () => {
  const bars: number[] = [];
  for (let x = 52; x <= 228; x += 6) {
    bars.push(x);
  }
  const wavePts: string[] = [];
  for (let i = 0; i <= 60; i++) {
    const t = i / 60;
    const x = 52 + t * 176;
    const p = Math.cos(t * 2 * Math.PI * 2);
    wavePts.push(`${i === 0 ? 'M' : 'L'} ${x.toFixed(1)} ${(76 - p * 16).toFixed(1)}`);
  }
  return (
    <svg viewBox="0 0 280 120" className="w-full h-full" aria-hidden="true">
      {/* Compression/rarefaction longitudinal density bars */}
      {bars.map((x) => {
        const t = (x - 52) / 176;
        const density = 0.5 + 0.5 * Math.cos(t * 2 * Math.PI * 2);
        return (
          <line
            key={x}
            x1={x}
            y1="22"
            x2={x}
            y2="48"
            stroke="#5eead4"
            strokeWidth={0.8 + density * 2.2}
            opacity={0.22 + density * 0.72}
          />
        );
      })}
      {/* Synced pressure sine wave */}
      <line x1="48" y1="76" x2="232" y2="76" stroke="#64748b" strokeWidth="1" strokeDasharray="3 3" />
      <path d={wavePts.join(' ')} fill="none" stroke="#fde047" strokeWidth="2.1" strokeLinecap="round" />
      <text x="54" y="18" fill="#a7f3d0" fontSize="7.2" fontWeight="800">C</text>
      <text x="96" y="18" textAnchor="middle" fill="#94a3b8" fontSize="7.2" fontWeight="700">R</text>
      <text x="140" y="18" textAnchor="middle" fill="#a7f3d0" fontSize="7.2" fontWeight="800">C</text>
    </svg>
  );
};
