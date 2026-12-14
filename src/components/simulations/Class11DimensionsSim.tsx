import React, { useMemo, useState } from 'react';

interface TargetQuantityDef {
  id: string;
  label: string;
  formulaExpr: string;
  siUnit: string;
  target: [number, number, number]; // [M, L, T]
  hint: string;
}

const TARGET_QUANTITIES: TargetQuantityDef[] = [
  {
    id: 'force',
    label: 'Force (F = ma)',
    formulaExpr: 'F = mass × (displacement / time²)',
    siUnit: 'N (kg·m·s⁻²)',
    target: [1, 1, -2],
    hint: 'Mass¹ × Length¹ × Time⁻²',
  },
  {
    id: 'energy',
    label: 'Work / Energy (W = F·s)',
    formulaExpr: 'W = Force × displacement',
    siUnit: 'J (kg·m²·s⁻²)',
    target: [1, 2, -2],
    hint: 'Multiply [F] by another [L]',
  },
  {
    id: 'pressure',
    label: 'Pressure / Stress (P = F/A)',
    formulaExpr: 'P = Force / Area',
    siUnit: 'Pa (kg·m⁻¹·s⁻²)',
    target: [1, -1, -2],
    hint: 'Divide [F] by [L²] -> L¹⁻² = L⁻¹',
  },
  {
    id: 'gravity',
    label: 'Gravitational Constant (G)',
    formulaExpr: 'G = F·r² / (m₁·m₂)',
    siUnit: 'N·m²·kg⁻² (m³·kg⁻¹·s⁻²)',
    target: [-1, 3, -2],
    hint: '[M¹L¹T⁻²][L²] / [M²] = [M⁻¹L³T⁻²]',
  },
  {
    id: 'planck',
    label: 'Planck Constant (h = E/ν)',
    formulaExpr: 'h = Energy / Frequency',
    siUnit: 'J·s (kg·m²·s⁻¹)',
    target: [1, 2, -1],
    hint: '[M¹L²T⁻²] / [T⁻¹] = [M¹L²T⁻¹]',
  },
];

interface HomogeneityEqDef {
  id: string;
  title: string;
  equationDisplay: string;
  isValid: boolean;
  summary: string;
  terms: Array<{
    expr: string;
    dim: string;
    matches: boolean;
    note: string;
  }>;
}

const HOMOGENEITY_EQUATIONS: HomogeneityEqDef[] = [
  {
    id: 'kinematics_s',
    title: 's = u t + ½ a t²',
    equationDisplay: 's = u·t + ½·a·t²',
    isValid: true,
    summary: 'Every term reduces cleanly to [M⁰ L¹ T⁰] -> Dimensionally Consistent.',
    terms: [
      { expr: 'LHS: s', dim: '[M⁰ L¹ T⁰]', matches: true, note: 'Displacement length' },
      { expr: 'Term 1: u·t', dim: '[L¹ T⁻¹]·[T¹] = [M⁰ L¹ T⁰]', matches: true, note: 'Matches LHS' },
      { expr: 'Term 2: ½·a·t²', dim: '1·[L¹ T⁻²]·[T²] = [M⁰ L¹ T⁰]', matches: true, note: 'Constant ½ dimensionless' },
    ],
  },
  {
    id: 'trap_vel',
    title: 'v = u + a t² (Trap!)',
    equationDisplay: 'v = u + a·t²',
    isValid: false,
    summary: 'DIMENSION MISMATCH: a·t² evaluates to Length [L¹], not Velocity [L¹ T⁻¹]!',
    terms: [
      { expr: 'LHS: v', dim: '[M⁰ L¹ T⁻¹]', matches: true, note: 'Velocity' },
      { expr: 'Term 1: u', dim: '[M⁰ L¹ T⁻¹]', matches: true, note: 'Initial velocity matches' },
      { expr: 'Term 2: a·t²', dim: '[L¹ T⁻²]·[T²] = [M⁰ L¹ T⁰]', matches: false, note: 'Missing T⁻¹!' },
    ],
  },
  {
    id: 'pendulum',
    title: 'T = 2π √(l / g)',
    equationDisplay: 'T = 2π √(l / g)',
    isValid: true,
    summary: 'Ratio l/g gives [T²]; square root yields [M⁰ L⁰ T¹] matching Time Period.',
    terms: [
      { expr: 'LHS: T', dim: '[M⁰ L⁰ T¹]', matches: true, note: 'Time period' },
      { expr: 'Factor: 2π', dim: '[M⁰ L⁰ T⁰]', matches: true, note: 'Pure number' },
      { expr: 'RHS: √(l/g)', dim: '([L¹]/[L¹ T⁻²])^½ = [M⁰ L⁰ T¹]', matches: true, note: 'Exact match!' },
    ],
  },
  {
    id: 'bernoulli',
    title: 'P + ½ρv² + ρgh',
    equationDisplay: 'P_total = P + ½·ρ·v² + ρ·g·h',
    isValid: true,
    summary: 'Bernoulli terms all represent Energy per unit volume = Pressure [M¹ L⁻¹ T⁻²].',
    terms: [
      { expr: 'Term 1: P', dim: '[M¹ L⁻¹ T⁻²]', matches: true, note: 'Static pressure' },
      { expr: 'Term 2: ½·ρ·v²', dim: '[M L⁻³]·[L² T⁻²] = [M¹ L⁻¹ T⁻²]', matches: true, note: 'Dynamic pressure' },
      { expr: 'Term 3: ρ·g·h', dim: '[M L⁻³]·[L T⁻²]·[L] = [M¹ L⁻¹ T⁻²]', matches: true, note: 'Hydrostatic pressure' },
    ],
  },
  {
    id: 'trap_sine',
    title: 'y = A sin(v·t) (Trap!)',
    equationDisplay: 'y = A · sin(v·t)',
    isValid: false,
    summary: 'TRANSCENDENTAL TRAP: Argument (v·t) inside sin(...) has dimension [L¹], not [M⁰ L⁰ T⁰]!',
    terms: [
      { expr: 'LHS: y', dim: '[M⁰ L¹ T⁰]', matches: true, note: 'Displacement' },
      { expr: 'Amplitude: A', dim: '[M⁰ L¹ T⁰]', matches: true, note: 'Amplitude matches y' },
      { expr: 'Arg: sin(v·t)', dim: '[L¹ T⁻¹]·[T¹] = [L¹] ≠ [M⁰ L⁰ T⁰]', matches: false, note: 'Must use ω·t or 2πt/T' },
    ],
  },
];

type DigitKind =
  | 'nonzero'
  | 'captive'
  | 'leading'
  | 'trailing-sig'
  | 'trailing-ambig'
  | 'punctuation'
  | 'exponent';

interface AnalyzedChar {
  ch: string;
  kind: DigitKind;
  counts: boolean;
  reason: string;
}

function analyzeSignificantFigures(rawInput: string): {
  valid: boolean;
  cleaned: string;
  count: number;
  decimalPlaces: number;
  chars: AnalyzedChar[];
  rulesApplied: string[];
  scientificForm: string;
} {
  const trimmed = rawInput.trim().replace(/\s+/g, '');
  const sciMatch = trimmed.match(/^([+-]?(?:\d+\.?\d*|\.\d+))(?:[eE]([+-]?\d+))?$/);
  if (!sciMatch) {
    return {
      valid: false,
      cleaned: trimmed,
      count: 0,
      decimalPlaces: 0,
      chars: [],
      rulesApplied: ['Enter a valid number (e.g., 0.004050, 23080, 4.700e2).'],
      scientificForm: '—',
    };
  }

  const coeff = sciMatch[1];
  const expPart = sciMatch[2] ? `e${sciMatch[2]}` : '';
  const hasDecimal = coeff.includes('.');
  const decimalPlaces = hasDecimal ? (coeff.split('.')[1]?.length ?? 0) : 0;

  let firstNonZeroIdx = -1;
  let lastNonZeroIdx = -1;
  for (let i = 0; i < coeff.length; i++) {
    const c = coeff[i];
    if (c >= '1' && c <= '9') {
      if (firstNonZeroIdx === -1) firstNonZeroIdx = i;
      lastNonZeroIdx = i;
    }
  }

  const chars: AnalyzedChar[] = [];
  let sigCount = 0;
  let hasLeadingZero = false;
  let hasCaptiveZero = false;
  let hasTrailingSigZero = false;
  let hasTrailingAmbigZero = false;

  for (let i = 0; i < coeff.length; i++) {
    const ch = coeff[i];
    if (ch === '.' || ch === '+' || ch === '-') {
      chars.push({
        ch,
        kind: 'punctuation',
        counts: false,
        reason: ch === '.' ? 'Decimal point (enables trailing zero significance)' : 'Sign symbol',
      });
      continue;
    }
    if (firstNonZeroIdx === -1) {
      // All zeros like 0.00
      chars.push({
        ch,
        kind: 'leading',
        counts: false,
        reason: 'Placeholder zero (no non-zero digits present)',
      });
      hasLeadingZero = true;
      continue;
    }
    if (ch >= '1' && ch <= '9') {
      sigCount++;
      chars.push({
        ch,
        kind: 'nonzero',
        counts: true,
        reason: 'Non-zero digit -> Always significant',
      });
    } else if (ch === '0') {
      if (i < firstNonZeroIdx) {
        hasLeadingZero = true;
        chars.push({
          ch,
          kind: 'leading',
          counts: false,
          reason: 'Leading zero left of first non-zero digit -> Never significant',
        });
      } else if (i < lastNonZeroIdx) {
        sigCount++;
        hasCaptiveZero = true;
        chars.push({
          ch,
          kind: 'captive',
          counts: true,
          reason: 'Captive zero trapped between non-zero digits -> Significant',
        });
      } else if (hasDecimal) {
        sigCount++;
        hasTrailingSigZero = true;
        chars.push({
          ch,
          kind: 'trailing-sig',
          counts: true,
          reason: 'Trailing zero AFTER decimal point -> Significant (shows precision)',
        });
      } else {
        hasTrailingAmbigZero = true;
        chars.push({
          ch,
          kind: 'trailing-ambig',
          counts: false,
          reason: 'Trailing zero in integer without decimal -> Not significant',
        });
      }
    }
  }

  for (const ch of expPart) {
    chars.push({
      ch,
      kind: 'exponent',
      counts: false,
      reason: 'Power-of-10 scaling -> Does not change SF count',
    });
  }

  const rulesApplied: string[] = [];
  if (firstNonZeroIdx !== -1) rulesApplied.push('Non-zero digits always count.');
  if (hasLeadingZero) rulesApplied.push('Leading zeros (left of 1st non-zero digit) are excluded.');
  if (hasCaptiveZero) rulesApplied.push('Captive zeros between non-zero digits are counted.');
  if (hasTrailingSigZero) rulesApplied.push('Trailing zeros after a decimal point are counted.');
  if (hasTrailingAmbigZero) {
    rulesApplied.push('Trailing zeros without a decimal point are excluded (use a×10ᵇ if measured).');
  }
  if (expPart) rulesApplied.push('Exponent 10ⁿ multiplies magnitude without altering SF count.');

  const numVal = Number(trimmed);
  let scientificForm = '—';
  if (Number.isFinite(numVal) && numVal !== 0 && sigCount > 0) {
    const exp10 = Math.floor(Math.log10(Math.abs(numVal)));
    const normalized = numVal / Math.pow(10, exp10);
    scientificForm = `${normalized.toFixed(Math.max(0, sigCount - 1))} × 10^${exp10}`;
  } else if (numVal === 0) {
    scientificForm = '0';
  }

  return {
    valid: true,
    cleaned: trimmed,
    count: sigCount,
    decimalPlaces,
    chars,
    rulesApplied,
    scientificForm,
  };
}

function roundToSignificantFigures(val: number, sf: number): string {
  if (!Number.isFinite(val)) return 'Undefined';
  if (val === 0) return '0';
  const clampedSf = Math.max(1, Math.min(10, sf));
  return Number(val.toPrecision(clampedSf)).toString();
}

function buildExpStr(sym: string, p: number): string {
  const supMap: Record<string, string> = {
    '-': '⁻',
    '0': '⁰',
    '1': '¹',
    '2': '²',
    '3': '³',
    '4': '⁴',
    '5': '⁵',
  };
  const txt = String(p)
    .split('')
    .map((c) => supMap[c] || c)
    .join('');
  return `${sym}${txt}`;
}

export const Class11DimensionsSim: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'dimensions' | 'sigfigs'>('dimensions');

  // Tab 1: Dimensions State
  const [selectedTargetId, setSelectedTargetId] = useState<string>('force');
  const [expM, setExpM] = useState<number>(1);
  const [expL, setExpL] = useState<number>(1);
  const [expT, setExpT] = useState<number>(-2);
  const [selectedEqId, setSelectedEqId] = useState<string>('kinematics_s');

  // Tab 2: Sig Figs State
  const [sfInput, setSfInput] = useState<string>('0.004050');
  const [arithOp, setArithOp] = useState<'add' | 'sub' | 'mul' | 'div'>('add');
  const [arithA, setArithA] = useState<string>('436.32');
  const [arithB, setArithB] = useState<string>('227.2');

  const activeTarget = useMemo(
    () => TARGET_QUANTITIES.find((t) => t.id === selectedTargetId) || TARGET_QUANTITIES[0],
    [selectedTargetId],
  );

  const activeEq = useMemo(
    () => HOMOGENEITY_EQUATIONS.find((e) => e.id === selectedEqId) || HOMOGENEITY_EQUATIONS[0],
    [selectedEqId],
  );

  const isExactTargetMatch =
    expM === activeTarget.target[0] &&
    expL === activeTarget.target[1] &&
    expT === activeTarget.target[2];

  const builtDimensionString = `[${buildExpStr('M', expM)} ${buildExpStr('L', expL)} ${buildExpStr('T', expT)}]`;
  const targetDimensionString = `[${buildExpStr('M', activeTarget.target[0])} ${buildExpStr('L', activeTarget.target[1])} ${buildExpStr('T', activeTarget.target[2])}]`;

  const builtSiUnit = useMemo(() => {
    const parts: string[] = [];
    if (expM !== 0) parts.push(buildExpStr('kg', expM));
    if (expL !== 0) parts.push(buildExpStr('m', expL));
    if (expT !== 0) parts.push(buildExpStr('s', expT));
    return parts.length ? parts.join('·') : 'dimensionless';
  }, [expM, expL, expT]);

  const sfAnalysis = useMemo(() => analyzeSignificantFigures(sfInput), [sfInput]);

  const arithResult = useMemo(() => {
    const infoA = analyzeSignificantFigures(arithA);
    const infoB = analyzeSignificantFigures(arithB);
    const numA = Number(arithA);
    const numB = Number(arithB);

    if (!infoA.valid || !infoB.valid || !Number.isFinite(numA) || !Number.isFinite(numB)) {
      return { valid: false, raw: 'Invalid numbers', rounded: '—', rule: 'Enter valid inputs' };
    }

    if (arithOp === 'add' || arithOp === 'sub') {
      const rawVal = arithOp === 'add' ? numA + numB : numA - numB;
      const minDp = Math.min(infoA.decimalPlaces, infoB.decimalPlaces);
      return {
        valid: true,
        raw: Number(rawVal.toFixed(6)).toString(),
        rounded: rawVal.toFixed(minDp),
        rule: `Fewest decimal places = ${minDp} (${arithA} has ${infoA.decimalPlaces} dp, ${arithB} has ${infoB.decimalPlaces} dp)`,
      };
    }

    if (arithOp === 'div' && numB === 0) {
      return { valid: false, raw: 'Division by 0', rounded: '—', rule: 'Denominator cannot be zero' };
    }
    const rawVal = arithOp === 'mul' ? numA * numB : numA / numB;
    const minSf = Math.max(1, Math.min(infoA.count || 1, infoB.count || 1));
    return {
      valid: true,
      raw: Number(rawVal.toPrecision(7)).toString(),
      rounded: roundToSignificantFigures(rawVal, minSf),
      rule: `Least significant figures = ${minSf} (${arithA} has ${infoA.count} SF, ${arithB} has ${infoB.count} SF)`,
    };
  }, [arithA, arithB, arithOp]);

  const handleSelectTarget = (target: TargetQuantityDef) => {
    setSelectedTargetId(target.id);
    // Deliberately nudge one exponent off on switch so learners adjust or snap cleanly
    setExpM(target.target[0]);
    setExpL(target.target[1] === 0 ? 1 : target.target[1]);
    setExpT(target.target[2] === -2 ? -1 : -2);
  };

  const handleSelectPresetArith = (
    op: 'add' | 'sub' | 'mul' | 'div',
    a: string,
    b: string,
  ) => {
    setArithOp(op);
    setArithA(a);
    setArithB(b);
  };

  return (
    <div
      className="rounded-2xl border overflow-hidden shadow-lg"
      style={{ backgroundColor: '#0b1120', borderColor: '#1e293b', color: '#e2e8f0' }}
    >
      {/* Top Studio Header & Tab Switcher */}
      <div
        className="px-4 py-3 border-b flex flex-wrap items-center justify-between gap-3"
        style={{ backgroundColor: '#0f172a', borderColor: '#1e293b' }}
      >
        <div className="flex items-center gap-2.5">
          <span
            className="w-2.5 h-2.5 rounded-full animate-pulse"
            style={{ backgroundColor: '#22d3ee' }}
          />
          <span
            className="text-xs sm:text-sm font-bold tracking-tight"
            style={{ color: '#f8fafc' }}
          >
            Dimensional Analysis &amp; Significant Figures Studio
          </span>
        </div>

        <div
          className="inline-flex rounded-xl p-1 border"
          style={{ backgroundColor: '#020617', borderColor: '#1e293b' }}
        >
          <button
            type="button"
            onClick={() => setActiveTab('dimensions')}
            className="px-3 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer"
            style={{
              backgroundColor: activeTab === 'dimensions' ? '#4f46e5' : 'transparent',
              color: activeTab === 'dimensions' ? '#ffffff' : '#94a3b8',
            }}
          >
            1. Dimensional Builder &amp; Homogeneity
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('sigfigs')}
            className="px-3 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer"
            style={{
              backgroundColor: activeTab === 'sigfigs' ? '#0891b2' : 'transparent',
              color: activeTab === 'sigfigs' ? '#ffffff' : '#94a3b8',
            }}
          >
            2. Significant Figures &amp; Rounding
          </button>
        </div>
      </div>

      {/* TAB 1: DIMENSIONAL FORMULA BUILDER & HOMOGENEITY LAB */}
      {activeTab === 'dimensions' && (
        <div className="p-4 sm:p-5 space-y-5">
          {/* Target Law Selector */}
          <div className="space-y-2">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span
                className="text-[11px] font-bold uppercase tracking-wider"
                style={{ color: '#38bdf8' }}
              >
                Target Quantity Challenge
              </span>
              <button
                type="button"
                onClick={() => {
                  setExpM(activeTarget.target[0]);
                  setExpL(activeTarget.target[1]);
                  setExpT(activeTarget.target[2]);
                }}
                className="text-[11px] font-semibold px-2.5 py-1 rounded-md border cursor-pointer transition-colors"
                style={{
                  backgroundColor: '#1e293b',
                  borderColor: '#334155',
                  color: '#a5b4fc',
                }}
              >
                Auto-Snap Solution
              </button>
            </div>
            <div className="flex flex-wrap gap-1.5">
              {TARGET_QUANTITIES.map((q) => {
                const active = q.id === activeTarget.id;
                return (
                  <button
                    key={q.id}
                    type="button"
                    onClick={() => handleSelectTarget(q)}
                    className="px-2.5 py-1.5 rounded-lg text-xs font-semibold border transition-all cursor-pointer"
                    style={{
                      backgroundColor: active ? 'rgba(99,102,241,0.22)' : '#0f172a',
                      borderColor: active ? '#818cf8' : '#1e293b',
                      color: active ? '#e0e7ff' : '#94a3b8',
                    }}
                  >
                    {q.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Interactive Sliders + Live Visual SVG Alignment Meter */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-stretch">
            {/* Exponent Controls */}
            <div
              className="lg:col-span-6 rounded-xl border p-4 space-y-3.5 flex flex-col justify-between"
              style={{ backgroundColor: '#0f172a', borderColor: '#1e293b' }}
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-1">
                  <span className="text-xs font-bold" style={{ color: '#f8fafc' }}>
                    {activeTarget.formulaExpr}
                  </span>
                  <span
                    className="text-[11px] font-mono px-2 py-0.5 rounded-full font-bold"
                    style={{
                      backgroundColor: isExactTargetMatch
                        ? 'rgba(16,185,129,0.18)'
                        : 'rgba(245,158,11,0.18)',
                      color: isExactTargetMatch ? '#34d399' : '#fbbf24',
                      border: `1px solid ${isExactTargetMatch ? '#10b981' : '#f59e0b'}`,
                    }}
                  >
                    {isExactTargetMatch ? 'TARGET MATCHED!' : 'ADJUST EXPONENTS'}
                  </span>
                </div>
                <p className="text-[11px]" style={{ color: '#94a3b8', margin: 0 }}>
                  Hint: {activeTarget.hint}
                </p>
              </div>

              {/* Slider Rows */}
              {[
                {
                  sym: 'M',
                  label: 'Mass Exponent (a)',
                  val: expM,
                  targetVal: activeTarget.target[0],
                  setVal: setExpM,
                  color: '#818cf8',
                },
                {
                  sym: 'L',
                  label: 'Length Exponent (b)',
                  val: expL,
                  targetVal: activeTarget.target[1],
                  setVal: setExpL,
                  color: '#22d3ee',
                },
                {
                  sym: 'T',
                  label: 'Time Exponent (c)',
                  val: expT,
                  targetVal: activeTarget.target[2],
                  setVal: setExpT,
                  color: '#f472b6',
                },
              ].map((ctrl) => {
                const matched = ctrl.val === ctrl.targetVal;
                return (
                  <div key={ctrl.sym} className="space-y-1">
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-semibold" style={{ color: '#cbd5e1' }}>
                        {ctrl.label}
                      </span>
                      <div className="flex items-center gap-2 font-mono">
                        <span
                          className="font-bold"
                          style={{ color: matched ? '#34d399' : ctrl.color }}
                        >
                          {ctrl.sym} = {ctrl.val > 0 ? `+${ctrl.val}` : ctrl.val}
                        </span>
                        <span className="text-[10px]" style={{ color: '#64748b' }}>
                          (target: {ctrl.targetVal > 0 ? `+${ctrl.targetVal}` : ctrl.targetVal})
                        </span>
                      </div>
                    </div>
                    <input
                      type="range"
                      min={-3}
                      max={3}
                      step={1}
                      value={ctrl.val}
                      aria-label={ctrl.label}
                      onChange={(e) => ctrl.setVal(Number(e.target.value))}
                      className="w-full accent-cyan-400 cursor-pointer"
                    />
                  </div>
                );
              })}
            </div>

            {/* Live SVG Exponent Meter & Readout */}
            <div
              className="lg:col-span-6 rounded-xl border p-4 flex flex-col justify-between gap-3"
              style={{ backgroundColor: '#020617', borderColor: '#1e293b' }}
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <div className="text-[10px] uppercase tracking-wider font-bold" style={{ color: '#94a3b8' }}>
                    Your Built Formula
                  </div>
                  <div
                    className="text-lg sm:text-xl font-mono font-bold mt-0.5"
                    style={{ color: isExactTargetMatch ? '#34d399' : '#38bdf8' }}
                  >
                    {builtDimensionString}
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-[10px] uppercase tracking-wider font-bold" style={{ color: '#94a3b8' }}>
                    Derived SI Expression
                  </div>
                  <div className="text-xs sm:text-sm font-mono font-semibold mt-1" style={{ color: '#e2e8f0' }}>
                    {builtSiUnit}
                  </div>
                </div>
              </div>

              {/* SVG Exponent Alignment Chart */}
              <svg
                viewBox="0 0 360 138"
                className="w-full h-auto"
                role="img"
                aria-label="Mass Length Time Dimensional Exponent Alignment Chart"
              >
                <rect x="0" y="0" width="360" height="138" rx="10" fill="#0f172a" stroke="#1e293b" />
                {/* Zero Axis Line */}
                <line x1="180" y1="16" x2="180" y2="112" stroke="#475569" strokeWidth="1.5" strokeDasharray="3 3" />
                <text x="180" y="128" textAnchor="middle" fill="#64748b" fontSize="9.5" fontFamily="JetBrains Mono, monospace">
                  0
                </text>
                {[-3, -2, -1, 1, 2, 3].map((tick) => {
                  const tx = 180 + tick * 42;
                  return (
                    <g key={tick}>
                      <line x1={tx} y1="18" x2={tx} y2="110" stroke="#1e293b" strokeWidth="1" />
                      <text
                        x={tx}
                        y="128"
                        textAnchor="middle"
                        fill="#64748b"
                        fontSize="9"
                        fontFamily="JetBrains Mono, monospace"
                      >
                        {tick > 0 ? `+${tick}` : tick}
                      </text>
                    </g>
                  );
                })}

                {[
                  { sym: 'M', y: 30, built: expM, tgt: activeTarget.target[0], fill: '#818cf8' },
                  { sym: 'L', y: 60, built: expL, tgt: activeTarget.target[1], fill: '#22d3ee' },
                  { sym: 'T', y: 90, built: expT, tgt: activeTarget.target[2], fill: '#f472b6' },
                ].map((row) => {
                  const x1 = row.built >= 0 ? 180 : 180 + row.built * 42;
                  const w = Math.max(4, Math.abs(row.built) * 42);
                  const tgtX = 180 + row.tgt * 42;
                  const isRowMatch = row.built === row.tgt;
                  return (
                    <g key={row.sym}>
                      <text
                        x="18"
                        y={row.y + 11}
                        fill="#e2e8f0"
                        fontSize="11.5"
                        fontWeight="700"
                        fontFamily="JetBrains Mono, monospace"
                      >
                        [{row.sym}]
                      </text>
                      {/* Target ghost marker */}
                      <circle
                        cx={tgtX}
                        cy={row.y + 7}
                        r="6"
                        fill="none"
                        stroke={isRowMatch ? '#34d399' : '#fbbf24'}
                        strokeWidth="1.8"
                        strokeDasharray={isRowMatch ? undefined : '2 2'}
                      />
                      {/* Active bar */}
                      <rect
                        x={row.built === 0 ? 178 : x1}
                        y={row.y}
                        width={w}
                        height="14"
                        rx="4"
                        fill={isRowMatch ? '#10b981' : row.fill}
                        fillOpacity="0.88"
                      />
                    </g>
                  );
                })}
              </svg>

              <div
                className="flex flex-wrap items-center justify-between gap-2 text-[11px] pt-1 border-t"
                style={{ borderColor: '#1e293b', color: '#94a3b8' }}
              >
                <span>Target: <span className="font-mono font-bold" style={{ color: '#e2e8f0' }}>{targetDimensionString}</span></span>
                <span>SI Unit: <span className="font-mono font-semibold" style={{ color: '#a5b4fc' }}>{activeTarget.siUnit}</span></span>
              </div>
            </div>
          </div>

          {/* Lower Stage: Principle of Homogeneity Audit */}
          <div
            className="rounded-xl border p-4 space-y-3"
            style={{ backgroundColor: '#0f172a', borderColor: '#1e293b' }}
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span
                className="text-[11px] font-bold uppercase tracking-wider"
                style={{ color: '#a5b4fc' }}
              >
                Principle of Homogeneity Equation Audit
              </span>
              <span
                className="text-[11px] font-bold px-2.5 py-0.5 rounded-full"
                style={{
                  backgroundColor: activeEq.isValid
                    ? 'rgba(16,185,129,0.16)'
                    : 'rgba(244,63,94,0.18)',
                  color: activeEq.isValid ? '#34d399' : '#fb7185',
                  border: `1px solid ${activeEq.isValid ? '#10b981' : '#f43f5e'}`,
                }}
              >
                {activeEq.isValid ? 'DIMENSIONALLY CONSISTENT' : 'HOMOGENEITY VIOLATED'}
              </span>
            </div>

            <div className="flex flex-wrap gap-1.5">
              {HOMOGENEITY_EQUATIONS.map((eq) => {
                const active = eq.id === activeEq.id;
                return (
                  <button
                    key={eq.id}
                    type="button"
                    onClick={() => setSelectedEqId(eq.id)}
                    className="px-2.5 py-1 rounded-lg text-xs font-mono font-semibold border cursor-pointer transition-all"
                    style={{
                      backgroundColor: active ? '#1e293b' : '#020617',
                      borderColor: active ? (eq.isValid ? '#34d399' : '#fb7185') : '#1e293b',
                      color: active ? '#f8fafc' : '#94a3b8',
                    }}
                  >
                    {eq.title}
                  </button>
                );
              })}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-2.5">
              {activeEq.terms.map((t) => (
                <div
                  key={t.expr}
                  className="rounded-lg border p-2.5"
                  style={{
                    backgroundColor: '#020617',
                    borderColor: t.matches ? 'rgba(16,185,129,0.4)' : 'rgba(244,63,94,0.55)',
                  }}
                >
                  <div className="flex items-center justify-between gap-1 text-xs font-mono font-bold">
                    <span style={{ color: '#e2e8f0' }}>{t.expr}</span>
                    <span style={{ color: t.matches ? '#34d399' : '#fb7185' }}>
                      {t.matches ? 'PASS' : 'FAIL'}
                    </span>
                  </div>
                  <div className="text-[11px] font-mono mt-1" style={{ color: '#38bdf8' }}>
                    {t.dim}
                  </div>
                  <div className="text-[11px] mt-0.5" style={{ color: '#94a3b8' }}>
                    {t.note}
                  </div>
                </div>
              ))}
            </div>

            <div
              className="rounded-lg px-3 py-2 text-xs font-medium border"
              style={{
                backgroundColor: activeEq.isValid
                  ? 'rgba(16,185,129,0.08)'
                  : 'rgba(244,63,94,0.1)',
                borderColor: activeEq.isValid
                  ? 'rgba(16,185,129,0.35)'
                  : 'rgba(244,63,94,0.4)',
                color: activeEq.isValid ? '#a7f3d0' : '#fecdd3',
              }}
            >
              {activeEq.summary}
            </div>
          </div>
        </div>
      )}

      {/* TAB 2: SIGNIFICANT FIGURES & ROUNDING ANALYZER */}
      {activeTab === 'sigfigs' && (
        <div className="p-4 sm:p-5 space-y-5">
          {/* Interactive Number Inspector */}
          <div
            className="rounded-xl border p-4 space-y-4"
            style={{ backgroundColor: '#0f172a', borderColor: '#1e293b' }}
          >
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <span
                  className="text-[11px] font-bold uppercase tracking-wider"
                  style={{ color: '#22d3ee' }}
                >
                  Digit-by-Digit Significance Classifier
                </span>
                <div className="text-xs mt-0.5" style={{ color: '#94a3b8' }}>
                  Click a preset or type any decimal / scientific notation value (e.g., 4.700e2)
                </div>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {['0.004050', '4.700e2', '23080', '1.0050', '0.2370'].map((preset) => (
                  <button
                    key={preset}
                    type="button"
                    onClick={() => setSfInput(preset)}
                    className="px-2.5 py-1 rounded-lg text-xs font-mono font-semibold border cursor-pointer"
                    style={{
                      backgroundColor: sfInput === preset ? 'rgba(34,211,238,0.2)' : '#020617',
                      borderColor: sfInput === preset ? '#22d3ee' : '#1e293b',
                      color: sfInput === preset ? '#cffafe' : '#94a3b8',
                    }}
                  >
                    {preset}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-12 gap-3 items-center">
              <div className="sm:col-span-5">
                <input
                  type="text"
                  value={sfInput}
                  aria-label="Significant figures input"
                  onChange={(e) => setSfInput(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl font-mono text-base font-bold border focus:outline-none"
                  style={{
                    backgroundColor: '#020617',
                    borderColor: '#334155',
                    color: '#f8fafc',
                  }}
                />
              </div>
              <div className="sm:col-span-7 grid grid-cols-3 gap-2">
                <div
                  className="rounded-xl p-2.5 border text-center"
                  style={{ backgroundColor: '#020617', borderColor: '#1e293b' }}
                >
                  <div className="text-[10px] uppercase tracking-wider" style={{ color: '#94a3b8' }}>
                    Total Sig Figs
                  </div>
                  <div className="text-lg font-mono font-bold" style={{ color: '#34d399' }}>
                    {sfAnalysis.valid ? sfAnalysis.count : '—'}
                  </div>
                </div>
                <div
                  className="rounded-xl p-2.5 border text-center"
                  style={{ backgroundColor: '#020617', borderColor: '#1e293b' }}
                >
                  <div className="text-[10px] uppercase tracking-wider" style={{ color: '#94a3b8' }}>
                    Decimal Places
                  </div>
                  <div className="text-lg font-mono font-bold" style={{ color: '#38bdf8' }}>
                    {sfAnalysis.valid ? sfAnalysis.decimalPlaces : '—'}
                  </div>
                </div>
                <div
                  className="rounded-xl p-2.5 border text-center"
                  style={{ backgroundColor: '#020617', borderColor: '#1e293b' }}
                >
                  <div className="text-[10px] uppercase tracking-wider" style={{ color: '#94a3b8' }}>
                    Sci. Notation
                  </div>
                  <div className="text-xs sm:text-sm font-mono font-bold mt-1" style={{ color: '#c4b5fd' }}>
                    {sfAnalysis.scientificForm}
                  </div>
                </div>
              </div>
            </div>

            {/* Color-coded digit tiles */}
            {sfAnalysis.valid && (
              <div className="space-y-3">
                <div className="flex flex-wrap gap-2 items-center">
                  {sfAnalysis.chars.map((item, idx) => {
                    const palette: Record<DigitKind, { bg: string; border: string; text: string }> = {
                      nonzero: { bg: 'rgba(16,185,129,0.2)', border: '#10b981', text: '#6ee7b7' },
                      captive: { bg: 'rgba(6,182,212,0.2)', border: '#06b6d4', text: '#67e8f9' },
                      'trailing-sig': { bg: 'rgba(99,102,241,0.24)', border: '#818cf8', text: '#c7d2fe' },
                      leading: { bg: '#1e293b', border: '#475569', text: '#94a3b8' },
                      'trailing-ambig': { bg: 'rgba(245,158,11,0.16)', border: '#f59e0b', text: '#fcd34d' },
                      punctuation: { bg: '#020617', border: '#334155', text: '#cbd5e1' },
                      exponent: { bg: 'rgba(168,85,247,0.18)', border: '#a855f7', text: '#d8b4fe' },
                    };
                    const p = palette[item.kind];
                    return (
                      <div
                        key={`${idx}-${item.ch}`}
                        title={item.reason}
                        className="flex flex-col items-center gap-1"
                      >
                        <span
                          className="w-9 h-10 rounded-lg border flex items-center justify-center font-mono text-base font-bold"
                          style={{
                            backgroundColor: p.bg,
                            borderColor: p.border,
                            color: p.text,
                          }}
                        >
                          {item.ch}
                        </span>
                        <span
                          className="text-[9px] font-mono uppercase font-bold"
                          style={{ color: item.counts ? '#34d399' : '#64748b' }}
                        >
                          {item.counts ? 'SF ✓' : item.kind === 'exponent' ? '10ⁿ' : 'skip'}
                        </span>
                      </div>
                    );
                  })}
                </div>

                {/* Rule Legend & Active Rules */}
                <div className="flex flex-wrap gap-3 text-[11px]" style={{ color: '#cbd5e1' }}>
                  <span><span style={{ color: '#34d399' }}>■</span> Non-zero (SF)</span>
                  <span><span style={{ color: '#22d3ee' }}>■</span> Captive 0 (SF)</span>
                  <span><span style={{ color: '#818cf8' }}>■</span> Trailing 0 w/ decimal (SF)</span>
                  <span><span style={{ color: '#94a3b8' }}>■</span> Leading 0 (Not SF)</span>
                  <span><span style={{ color: '#fbbf24' }}>■</span> Trailing 0 w/o decimal (Not SF)</span>
                </div>

                <ul className="space-y-1 text-xs" style={{ color: '#cbd5e1', margin: 0, paddingLeft: '1.1rem' }}>
                  {sfAnalysis.rulesApplied.map((rule) => (
                    <li key={rule}>{rule}</li>
                  ))}
                </ul>
              </div>
            )}
          </div>

          {/* Arithmetic Precision Rule Comparator */}
          <div
            className="rounded-xl border p-4 space-y-3"
            style={{ backgroundColor: '#0f172a', borderColor: '#1e293b' }}
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span
                className="text-[11px] font-bold uppercase tracking-wider"
                style={{ color: '#a5b4fc' }}
              >
                Arithmetic Precision Rule Comparator
              </span>
              <div className="flex flex-wrap gap-1.5">
                <button
                  type="button"
                  onClick={() => handleSelectPresetArith('add', '436.32', '227.2')}
                  className="px-2 py-1 rounded-md text-[11px] font-mono border cursor-pointer"
                  style={{ backgroundColor: '#020617', borderColor: '#334155', color: '#94a3b8' }}
                >
                  436.32 + 227.2
                </button>
                <button
                  type="button"
                  onClick={() => handleSelectPresetArith('sub', '9.99', '0.0099')}
                  className="px-2 py-1 rounded-md text-[11px] font-mono border cursor-pointer"
                  style={{ backgroundColor: '#020617', borderColor: '#334155', color: '#94a3b8' }}
                >
                  9.99 - 0.0099
                </button>
                <button
                  type="button"
                  onClick={() => handleSelectPresetArith('div', '5.74', '1.2')}
                  className="px-2 py-1 rounded-md text-[11px] font-mono border cursor-pointer"
                  style={{ backgroundColor: '#020617', borderColor: '#334155', color: '#94a3b8' }}
                >
                  5.74 / 1.2
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-12 gap-2.5 items-center">
              <input
                type="text"
                value={arithA}
                aria-label="First arithmetic operand"
                onChange={(e) => setArithA(e.target.value)}
                className="sm:col-span-4 px-3 py-2 rounded-lg font-mono text-sm font-bold border"
                style={{ backgroundColor: '#020617', borderColor: '#334155', color: '#f8fafc' }}
              />
              <select
                value={arithOp}
                aria-label="Arithmetic operation"
                onChange={(e) => setArithOp(e.target.value as 'add' | 'sub' | 'mul' | 'div')}
                className="sm:col-span-3 px-2.5 py-2 rounded-lg font-mono text-xs font-bold border cursor-pointer"
                style={{ backgroundColor: '#020617', borderColor: '#334155', color: '#38bdf8' }}
              >
                <option value="add">+ (Add)</option>
                <option value="sub">− (Subtract)</option>
                <option value="mul">× (Multiply)</option>
                <option value="div">÷ (Divide)</option>
              </select>
              <input
                type="text"
                value={arithB}
                aria-label="Second arithmetic operand"
                onChange={(e) => setArithB(e.target.value)}
                className="sm:col-span-5 px-3 py-2 rounded-lg font-mono text-sm font-bold border"
                style={{ backgroundColor: '#020617', borderColor: '#334155', color: '#f8fafc' }}
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              <div
                className="rounded-lg border p-3"
                style={{ backgroundColor: '#020617', borderColor: '#1e293b' }}
              >
                <div className="text-[10px] uppercase tracking-wider" style={{ color: '#94a3b8' }}>
                  Unrounded Raw Calculator Output
                </div>
                <div className="text-base font-mono font-semibold mt-0.5" style={{ color: '#cbd5e1' }}>
                  {arithResult.raw}
                </div>
              </div>
              <div
                className="rounded-lg border p-3"
                style={{
                  backgroundColor: 'rgba(16,185,129,0.08)',
                  borderColor: 'rgba(16,185,129,0.4)',
                }}
              >
                <div className="text-[10px] uppercase tracking-wider" style={{ color: '#34d399' }}>
                  Final NCERT Rounded Result
                </div>
                <div className="text-base font-mono font-bold mt-0.5" style={{ color: '#6ee7b7' }}>
                  {arithResult.rounded}
                </div>
              </div>
            </div>
            <div className="text-xs" style={{ color: '#94a3b8' }}>
              Rule Applied: <span style={{ color: '#e2e8f0' }}>{arithResult.rule}</span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Class11DimensionsSim;
