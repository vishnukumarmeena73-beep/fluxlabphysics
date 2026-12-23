import React, { useEffect, useMemo, useRef, useState } from 'react';

type ThermalTab = 'heating' | 'blackbody';
type SpectrumScale = 'perceptual' | 'linear';

// Exact NCERT / SI thermodynamic constants per kg of pure H2O (−20°C → 130°C)
const C_ICE = 2.1; // kJ kg⁻¹ K⁻¹
const Q_ICE_WARM = C_ICE * 20; // 42.0 kJ/kg
const Q_MELT = 334.0; // L_f = 334 kJ/kg
const C_WATER = 4.186; // kJ kg⁻¹ K⁻¹
const Q_WATER_WARM = C_WATER * 100; // 418.6 kJ/kg
const Q_BOIL = 2260.0; // L_v = 2260 kJ/kg
const C_STEAM = 2.0; // kJ kg⁻¹ K⁻¹
const Q_STEAM_WARM = C_STEAM * 30; // 60.0 kJ/kg
const Q_PER_KG_TOTAL = Q_ICE_WARM + Q_MELT + Q_WATER_WARM + Q_BOIL + Q_STEAM_WARM; // 3114.6 kJ/kg

// Exact phase transition cumulative energy fractions
const F_MELT_START = Q_ICE_WARM / Q_PER_KG_TOTAL;
const F_MELT_END = (Q_ICE_WARM + Q_MELT) / Q_PER_KG_TOTAL;
const F_BOIL_START = (Q_ICE_WARM + Q_MELT + Q_WATER_WARM) / Q_PER_KG_TOTAL;
const F_BOIL_END = (Q_ICE_WARM + Q_MELT + Q_WATER_WARM + Q_BOIL) / Q_PER_KG_TOTAL;

// Radiation constants
const WIEN_B_NM_K = 2.897772e6; // nm·K
const HCB_NM_K = 1.438777e7; // hc / k_B in nm·K
const STEFAN_SIGMA = 5.670374e-8; // W m⁻² K⁻⁴
const T_SUN = 5800; // K

type PhaseKey = 'ice' | 'melting' | 'water' | 'boiling' | 'steam';

interface HeatingState {
  phaseKey: PhaseKey;
  tempC: number;
  phase: 'Solid Ice' | 'Melting (0°C)' | 'Liquid Water' | 'Boiling (100°C)' | 'Superheated Steam';
  isLatent: boolean;
  meltFraction: number; // 0..1
  vaporFraction: number; // 0..1
  accentColor: string;
}

const PHASE_COLORS: Record<PhaseKey, string> = {
  ice: '#7dd3fc',
  melting: '#2dd4bf',
  water: '#38bdf8',
  boiling: '#fb923c',
  steam: '#fb7185',
};

function evalHeatingAtFraction(fracRaw: number): HeatingState {
  const frac = Math.max(0, Math.min(1, fracRaw));
  const qPerKg = frac * Q_PER_KG_TOTAL;

  if (qPerKg <= Q_ICE_WARM) {
    return {
      phaseKey: 'ice',
      tempC: -20 + (qPerKg / Q_ICE_WARM) * 20,
      phase: 'Solid Ice',
      isLatent: false,
      meltFraction: 0,
      vaporFraction: 0,
      accentColor: PHASE_COLORS.ice,
    };
  }
  if (qPerKg <= Q_ICE_WARM + Q_MELT) {
    return {
      phaseKey: 'melting',
      tempC: 0,
      phase: 'Melting (0°C)',
      isLatent: true,
      meltFraction: (qPerKg - Q_ICE_WARM) / Q_MELT,
      vaporFraction: 0,
      accentColor: PHASE_COLORS.melting,
    };
  }
  const qAfterMelt = Q_ICE_WARM + Q_MELT;
  if (qPerKg <= qAfterMelt + Q_WATER_WARM) {
    return {
      phaseKey: 'water',
      tempC: ((qPerKg - qAfterMelt) / Q_WATER_WARM) * 100,
      phase: 'Liquid Water',
      isLatent: false,
      meltFraction: 1,
      vaporFraction: 0,
      accentColor: PHASE_COLORS.water,
    };
  }
  const qAfterWarm = qAfterMelt + Q_WATER_WARM;
  if (qPerKg <= qAfterWarm + Q_BOIL) {
    return {
      phaseKey: 'boiling',
      tempC: 100,
      phase: 'Boiling (100°C)',
      isLatent: true,
      meltFraction: 1,
      vaporFraction: (qPerKg - qAfterWarm) / Q_BOIL,
      accentColor: PHASE_COLORS.boiling,
    };
  }
  const qAfterBoil = qAfterWarm + Q_BOIL;
  return {
    phaseKey: 'steam',
    tempC: Math.min(130, 100 + ((qPerKg - qAfterBoil) / Q_STEAM_WARM) * 30),
    phase: 'Superheated Steam',
    isLatent: false,
    meltFraction: 1,
    vaporFraction: 1,
    accentColor: PHASE_COLORS.steam,
  };
}

function renderRegimePillContent(hs: HeatingState): React.ReactNode {
  switch (hs.phaseKey) {
    case 'ice':
      return (
        <>
          Sensible Heat: Q = m c<sub>ice</sub> ΔT — Ice Warming
        </>
      );
    case 'melting':
      return (
        <>
          Latent Heat: Q = m L<sub>f</sub> — Melting Locked at 0°C
        </>
      );
    case 'water':
      return (
        <>
          Sensible Heat: Q = m c<sub>w</sub> ΔT — Liquid Water Warming
        </>
      );
    case 'boiling':
      return (
        <>
          Latent Heat: Q = m L<sub>v</sub> — Boiling Locked at 100°C
        </>
      );
    case 'steam':
      return (
        <>
          Sensible Heat: Q = m c<sub>steam</sub> ΔT — Steam Warming
        </>
      );
  }
}

/**
 * Tanner Helland Planckian-locus blackbody color approximation (1500 K → 9500 K)
 * tuned for vivid cherry-red at 1500 K, warm tungsten orange at 2800 K,
 * solar yellow-white at 5800 K, and electric blue-white at 9500 K.
 */
function kelvinToBlackbodyRgb(tempK: number): {
  r: number;
  g: number;
  b: number;
  hex: string;
  coreHex: string;
  label: string;
  spectralClass: string;
} {
  const t = Math.max(1500, Math.min(10000, tempK)) / 100;
  let r: number;
  let g: number;
  let b: number;

  if (t <= 66) {
    r = 255;
    g = 99.4708025861 * Math.log(t) - 161.1195681661;
    b = t <= 19 ? 0 : 138.5177312231 * Math.log(t - 10) - 305.0447927307;
  } else {
    r = 329.698727446 * Math.pow(t - 60, -0.1332047592);
    g = 288.1221695283 * Math.pow(t - 60, -0.0755148492);
    b = 255;
  }

  // Deepen cool ember & orange-red tones (1500–3900 K) so they stay rich instead of pale beige
  if (tempK < 2200) {
    const f = Math.max(0, (tempK - 1500) / 700);
    r = Math.round(168 + 87 * f);
    g = Math.round(18 + Math.max(0, g - 18) * (0.22 + 0.48 * f));
    b = Math.round(10 * f);
  } else if (tempK < 3900) {
    const f = Math.max(0, (tempK - 2200) / 1700);
    r = 255;
    g = Math.round(58 + 104 * Math.pow(f, 1.15));
    b = Math.round(8 + 62 * Math.pow(f, 2.0));
  } else {
    r = Math.round(Math.max(0, Math.min(255, r)));
    g = Math.round(Math.max(0, Math.min(255, g)));
    b = Math.round(Math.max(0, Math.min(255, b)));
  }

  // Push high-T blue-white brilliance (Sirius 9500 K)
  if (tempK >= 7000) {
    const bf = Math.min(1, (tempK - 7000) / 2500);
    r = Math.round(r * (1 - 0.18 * bf));
    g = Math.round(g * (1 - 0.05 * bf));
    b = 255;
  }

  const toHex = (n: number) => Math.max(0, Math.min(255, n)).toString(16).padStart(2, '0');
  const hex = `#${toHex(r)}${toHex(g)}${toHex(b)}`;
  const coreHex =
    tempK < 3900
      ? `#${toHex(Math.min(255, r))}${toHex(Math.round(g + (215 - g) * (0.24 + 0.28 * ((tempK - 1500) / 2400))))}${toHex(Math.round(b + (110 - b) * 0.18))}`
      : `#${toHex(Math.round(r + (255 - r) * 0.65))}${toHex(
          Math.round(g + (255 - g) * 0.65),
        )}${toHex(Math.round(b + (255 - b) * 0.65))}`;

  let label = 'Dim Cherry-Red Ember';
  let spectralClass = 'Near-IR Peak';
  if (tempK >= 7500) {
    label = 'Blazing Electric Blue-White';
    spectralClass = 'Class A / B (UV–Blue)';
  } else if (tempK >= 6200) {
    label = 'Brilliant Blue-White Star';
    spectralClass = 'Class F (White–Blue)';
  } else if (tempK >= 5200) {
    label = 'Solar Yellow-White Peak';
    spectralClass = 'Class G (Visible Peak)';
  } else if (tempK >= 4000) {
    label = 'Warm Amber-Gold Radiator';
    spectralClass = 'Class K (Yellow–Orange)';
  } else if (tempK >= 3000) {
    label = 'Orange-Red Giant';
    spectralClass = 'Class M (Orange–IR)';
  } else if (tempK >= 2200) {
    label = 'Warm Tungsten Glow';
    spectralClass = 'Deep Red / Near-IR';
  }

  return { r, g, b, hex, coreHex, label, spectralClass };
}

function planckSpectralRadiance(nm: number, tempK: number): number {
  const x = HCB_NM_K / (nm * tempK);
  if (x > 80) return 0;
  // Return B_lambda proportional to 1 / (lambda^5 * (exp(x) - 1)), scaled so values stay comfortable
  const um = nm / 1000;
  return 1 / (Math.pow(um, 5) * (Math.exp(x) - 1));
}

function formatKelvin(tempC: number): string {
  // +1e-9 prevents IEEE-754 403.14999999999998 rounding down to 403.1 instead of 403.2
  return (tempC + 273.15 + 1e-9).toFixed(1);
}

export interface Class11ThermalSimProps {
  initialTab?: ThermalTab;
  hideHeader?: boolean;
}

export const Class11ThermalSim: React.FC<Class11ThermalSimProps> = ({
  initialTab = 'heating',
  hideHeader = false,
}) => {
  const [activeTab, setActiveTab] = useState<ThermalTab>(initialTab);

  // Tab 1 state: Phase-Change Heating Curve
  const [massKg, setMassKg] = useState<number>(0.5);
  const [powerW, setPowerW] = useState<number>(1200);
  const [heatFrac, setHeatFrac] = useState<number>(0.0);
  const [isHeating, setIsHeating] = useState<boolean>(false);

  // Tab 2 state: Blackbody Radiation
  const [bbTempK, setBbTempK] = useState<number>(5800);
  const [spectrumScale, setSpectrumScale] = useState<SpectrumScale>('perceptual');

  // Animation clock (for live bubbles, ice vibration, steam wisps, burner pulse, photosphere shimmer)
  const [animTime, setAnimTime] = useState<number>(0);

  const prefersReducedMotion = useMemo(
    () =>
      typeof window !== 'undefined' &&
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches,
    [],
  );

  // Deterministic particle seeds
  const bubbleSeeds = useMemo(
    () =>
      Array.from({ length: 22 }, (_, i) => ({
        xSeed: ((i * 37 + 11) % 88 + 6) / 100,
        phase: (i * 0.173) % 1,
        speed: 0.48 + ((i * 19) % 45) / 55,
        r: 2.0 + (i % 4) * 1.15,
      })),
    [],
  );

  const steamSeeds = useMemo(
    () =>
      Array.from({ length: 20 }, (_, i) => ({
        xSeed: ((i * 43 + 7) % 84 + 8) / 100,
        yPhase: (i * 0.219) % 1,
        drift: ((i % 2 === 0 ? 1 : -1) * (4 + (i % 5) * 2.2)),
        speed: 0.34 + ((i * 23) % 40) / 70,
        r: 4.5 + (i % 4) * 2.6,
      })),
    [],
  );

  // Derived Heating Telemetry
  const hState = evalHeatingAtFraction(heatFrac);
  const totalQMaxKJ = massKg * Q_PER_KG_TOTAL;
  const currentQKJ = heatFrac * totalQMaxKJ;
  const elapsedSec = (currentQKJ * 1000) / powerW;
  const tempKelvin = hState.tempC + 273.15;

  // Heating sweep RAF loop
  const heatLoopRef = useRef({ heatFrac, massKg, powerW });
  heatLoopRef.current = { heatFrac, massKg, powerW };

  useEffect(() => {
    if (activeTab !== 'heating' || !isHeating) return;
    if (prefersReducedMotion) {
      setHeatFrac(1);
      setIsHeating(false);
      return;
    }

    let rafId = 0;
    let lastTs = performance.now();
    let localFrac = heatLoopRef.current.heatFrac;

    const step = (now: number) => {
      const dt = Math.min(0.05, Math.max(0.001, (now - lastTs) / 1000));
      lastTs = now;
      const p = heatLoopRef.current;
      const dFrac = (dt * (p.powerW / 1000) * 145) / (p.massKg * Q_PER_KG_TOTAL);
      localFrac = Math.min(1, localFrac + dFrac);
      setHeatFrac(localFrac);
      if (localFrac >= 1) {
        setIsHeating(false);
        return;
      }
      rafId = requestAnimationFrame(step);
    };

    rafId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(rafId);
  }, [activeTab, isHeating, prefersReducedMotion]);

  // Subtle ambient animation clock (keeps boiling bubbles, steam molecules, burner glow, and star corona alive)
  useEffect(() => {
    if (prefersReducedMotion) return;
    const needsAnim =
      activeTab === 'blackbody' ||
      isHeating ||
      hState.phaseKey === 'boiling' ||
      hState.phaseKey === 'steam' ||
      hState.tempC > 65;
    if (!needsAnim) return;

    let rafId = 0;
    let startTs = performance.now();
    let prevDraw = 0;

    const tick = (now: number) => {
      if (now - prevDraw >= 33) {
        prevDraw = now;
        setAnimTime((now - startTs) / 1000);
      }
      rafId = requestAnimationFrame(tick);
    };
    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [activeTab, isHeating, hState.phaseKey, hState.tempC, prefersReducedMotion]);

  // Heating Curve Chart Geometry (viewBox 0 0 560 286)
  const chartGeom = useMemo(() => {
    const gx = 54;
    const gy = 26;
    const gw = 482;
    const gh = 212;
    const fToX = (f: number) => gx + f * gw;
    const tToY = (tc: number) => gy + gh - ((tc + 20) / 150) * gh;

    const nodes = [
      { f: 0, t: -20, phase: 'ice' as PhaseKey },
      { f: F_MELT_START, t: 0, phase: 'ice' as PhaseKey },
      { f: F_MELT_END, t: 0, phase: 'melting' as PhaseKey },
      { f: F_BOIL_START, t: 100, phase: 'water' as PhaseKey },
      { f: F_BOIL_END, t: 100, phase: 'boiling' as PhaseKey },
      { f: 1, t: 130, phase: 'steam' as PhaseKey },
    ];

    const fullPathD = nodes
      .map((n, i) => `${i === 0 ? 'M' : 'L'} ${fToX(n.f).toFixed(1)} ${tToY(n.t).toFixed(1)}`)
      .join(' ');

    return { gx, gy, gw, gh, fToX, tToY, nodes, fullPathD };
  }, []);

  // Active color-coded segments for Heating Curve
  const activeSegments = useMemo(() => {
    const segDefs: Array<{ f0: number; t0: number; f1: number; t1: number; color: string }> = [
      { f0: 0, t0: -20, f1: F_MELT_START, t1: 0, color: PHASE_COLORS.ice },
      { f0: F_MELT_START, t0: 0, f1: F_MELT_END, t1: 0, color: PHASE_COLORS.melting },
      { f0: F_MELT_END, t0: 0, f1: F_BOIL_START, t1: 100, color: PHASE_COLORS.water },
      { f0: F_BOIL_START, t0: 100, f1: F_BOIL_END, t1: 100, color: PHASE_COLORS.boiling },
      { f0: F_BOIL_END, t0: 100, f1: 1, t1: 130, color: PHASE_COLORS.steam },
    ];

    return segDefs
      .filter((s) => heatFrac > s.f0)
      .map((s) => {
        const u = Math.min(1, (heatFrac - s.f0) / Math.max(1e-9, s.f1 - s.f0));
        const fEnd = s.f0 + (s.f1 - s.f0) * u;
        const tEnd = s.t0 + (s.t1 - s.t0) * u;
        return {
          x1: chartGeom.fToX(s.f0),
          y1: chartGeom.tToY(s.t0),
          x2: chartGeom.fToX(fEnd),
          y2: chartGeom.tToY(tEnd),
          color: s.color,
        };
      });
  }, [heatFrac, chartGeom]);

  const activeAreaPath = useMemo(() => {
    if (activeSegments.length === 0) return '';
    const base = chartGeom.gy + chartGeom.gh;
    const pts = [`M ${activeSegments[0].x1.toFixed(1)} ${base.toFixed(1)}`];
    pts.push(`L ${activeSegments[0].x1.toFixed(1)} ${activeSegments[0].y1.toFixed(1)}`);
    for (const seg of activeSegments) {
      pts.push(`L ${seg.x2.toFixed(1)} ${seg.y2.toFixed(1)}`);
    }
    const last = activeSegments[activeSegments.length - 1];
    pts.push(`L ${last.x2.toFixed(1)} ${base.toFixed(1)} Z`);
    return pts.join(' ');
  }, [activeSegments, chartGeom]);

  // Derived Blackbody Telemetry & Spectrum Curves
  const lambdaPeakNm = WIEN_B_NM_K / bbTempK;
  const stefanRatioSun = Math.pow(bbTempK / T_SUN, 4);
  const stefanFluxMWm2 = (STEFAN_SIGMA * Math.pow(bbTempK, 4)) / 1e6;
  const bbAppearance = kelvinToBlackbodyRgb(bbTempK);

  // Normalized visual brightness factor (dim ember at 1500 K → blazing bloom at 9500 K)
  const brightnessNorm = Math.max(0, Math.min(1, Math.pow((bbTempK - 1350) / (9500 - 1350), 0.78)));

  // Linear ceiling switches dynamically so 3500 K and 5800 K stay readable in Linear mode
  const linearCeilingTemp = bbTempK <= 5800 ? 5800 : 9500;
  const linearYBadge = linearCeilingTemp === 5800 ? 'Y-max: Sun 5800 K' : 'Y-max: Sirius 9500 K';

  // Spectrum SVG geometry (viewBox 0 0 560 302)
  const specGeom = useMemo(() => {
    const gx = 54;
    const gy = 30;
    const gw = 482;
    const gh = 222;
    const MIN_NM = 150;
    const MAX_NM = 2150;
    const nmToX = (nm: number) => gx + ((nm - MIN_NM) / (MAX_NM - MIN_NM)) * gw;

    const peakAt = (T: number) => planckSpectralRadiance(WIEN_B_NM_K / T, T);
    const maxPeak9500 = peakAt(9500);
    const maxPeak5800 = peakAt(5800);

    const valToY = (raw: number, mode: SpectrumScale, linCeilTemp: number) => {
      const denom = mode === 'linear' ? (linCeilTemp === 5800 ? maxPeak5800 : maxPeak9500) : maxPeak9500;
      const ratio = Math.max(0, raw / denom);
      // Clean monotonic power scale B^0.32 -> peak height scales strictly as T^1.6 (1800 K ≈ 7%, 5800 K ≈ 45%, 9500 K ≈ 92%)
      const scaled = mode === 'linear' ? ratio : Math.pow(ratio, 0.32);
      return gy + gh - Math.min(1.04, scaled * 0.92) * gh;
    };

    const buildCurve = (T: number, mode: SpectrumScale, linCeilTemp: number) => {
      const samples = 130;
      const pts: string[] = [];
      for (let i = 0; i <= samples; i++) {
        const nm = MIN_NM + ((MAX_NM - MIN_NM) * i) / samples;
        const x = nmToX(nm);
        const y = valToY(planckSpectralRadiance(nm, T), mode, linCeilTemp);
        pts.push(`${i === 0 ? 'M' : 'L'} ${x.toFixed(1)} ${y.toFixed(1)}`);
      }
      return pts.join(' ');
    };

    // Wien locus connecting true peaks across 2000 K → 9500 K
    const buildWienLocus = (mode: SpectrumScale, linCeilTemp: number) => {
      const pts: string[] = [];
      const steps = 40;
      for (let i = 0; i <= steps; i++) {
        const T = 1800 + (7700 * i) / steps;
        const lm = WIEN_B_NM_K / T;
        if (lm < MIN_NM || lm > MAX_NM) continue;
        const y = valToY(planckSpectralRadiance(lm, T), mode, linCeilTemp);
        if (y < gy - 4) continue;
        const x = nmToX(lm);
        pts.push(`${pts.length === 0 ? 'M' : 'L'} ${x.toFixed(1)} ${y.toFixed(1)}`);
      }
      return pts.join(' ');
    };

    return { gx, gy, gw, gh, MIN_NM, MAX_NM, nmToX, valToY, buildCurve, buildWienLocus };
  }, []);

  const liveCurveD = useMemo(
    () => specGeom.buildCurve(bbTempK, spectrumScale, linearCeilingTemp),
    [specGeom, bbTempK, spectrumScale, linearCeilingTemp],
  );
  const liveAreaD = useMemo(() => {
    const baseY = specGeom.gy + specGeom.gh;
    return `${liveCurveD} L ${specGeom.nmToX(specGeom.MAX_NM).toFixed(1)} ${baseY} L ${specGeom.nmToX(
      specGeom.MIN_NM,
    ).toFixed(1)} ${baseY} Z`;
  }, [liveCurveD, specGeom]);

  // Descending right-shoulder anchor wavelengths (clear of VIS left border & Wien locus)
  const refCurves = useMemo(
    () =>
      [
        { T: 3500, labelNm: 1480 },
        { T: 5800, labelNm: 1060 },
        { T: 9500, labelNm: 820 },
      ].map(({ T, labelNm }) => ({
        T,
        color: kelvinToBlackbodyRgb(T).hex,
        d: specGeom.buildCurve(T, spectrumScale, linearCeilingTemp),
        lx: specGeom.nmToX(labelNm),
        ly: specGeom.valToY(planckSpectralRadiance(labelNm, T), spectrumScale, linearCeilingTemp),
      })),
    [specGeom, spectrumScale, linearCeilingTemp],
  );

  const wienLocusD = useMemo(
    () => specGeom.buildWienLocus(spectrumScale, linearCeilingTemp),
    [specGeom, spectrumScale, linearCeilingTemp],
  );

  const livePeakX = Math.max(
    specGeom.gx,
    Math.min(specGeom.gx + specGeom.gw, specGeom.nmToX(lambdaPeakNm)),
  );
  const livePeakY = specGeom.valToY(
    planckSpectralRadiance(lambdaPeakNm, bbTempK),
    spectrumScale,
    linearCeilingTemp,
  );

  // Vessel physical levels (strictly 0 liquid water during ice warming & superheated steam!)
  const vesselX = 68;
  const vesselY = 48;
  const vesselW = 136;
  const vesselH = 188;
  const vesselBottom = vesselY + vesselH;
  const maxWaterH = 114;

  // Water rises 0 → maxWaterH during melting, stays full during water warming, drops cleanly to 0 during boiling!
  const liquidFrac =
    hState.phaseKey === 'ice'
      ? 0
      : hState.phaseKey === 'melting'
        ? hState.meltFraction
        : hState.phaseKey === 'water'
          ? 1
          : hState.phaseKey === 'boiling'
            ? Math.max(0, 1 - hState.vaporFraction)
            : 0;
  const liqH = liquidFrac * maxWaterH;
  const liqTopY = vesselBottom - liqH;

  // Burner glow intensity
  const burnerGlow = isHeating
    ? 0.72 + 0.28 * Math.sin(animTime * 6.5)
    : hState.phaseKey === 'boiling' || hState.phaseKey === 'steam'
      ? 0.56
      : 0.22 + 0.35 * heatFrac;

  // Steam particle speed scales with sqrt(T_K)
  const speedFactor = Math.sqrt(tempKelvin / 373.15);

  return (
    <div className="my-4 rounded-2xl border border-slate-800 bg-[#0b1120] text-slate-100 shadow-2xl overflow-hidden">
      {/* Clean Single-Row Studio Header (collapses to compact 2-tab pill bar when wrapper supplies title) */}
      <div
        className={`px-4 sm:px-6 ${hideHeader ? 'py-2.5' : 'py-3.5'} border-b border-slate-800 bg-slate-950/80 flex flex-col lg:flex-row lg:items-center ${
          hideHeader ? 'lg:justify-end' : 'lg:justify-between'
        } gap-3`}
      >
        {!hideHeader && (
          <div>
            <div className="flex items-center gap-2">
              <span className="h-2.5 w-2.5 shrink-0 rounded-full bg-amber-400 shadow-[0_0_8px_rgba(251,191,36,0.9)]" />
              <h4 className="text-sm sm:text-base font-bold !text-white tracking-tight">
                Phase-Change Heating Curve &amp; Blackbody Radiation Studio
              </h4>
            </div>
            <p className="text-[11px] text-slate-400 mt-0.5">
              Class XI NCERT Ch 10 &middot; Heating Curve (−20°C → 130°C) &amp; Wien–Stefan Blackbody Spectra
            </p>
          </div>
        )}

        {/* Single Clean 2-Tab Pill Toggle */}
        <div className="inline-flex rounded-xl bg-slate-900 p-1 border border-slate-800 text-xs font-semibold shrink-0 self-start lg:self-auto">
          <button
            type="button"
            onClick={() => setActiveTab('heating')}
            className={`px-3 py-1.5 rounded-lg transition-all cursor-pointer ${
              activeTab === 'heating'
                ? 'bg-cyan-500 text-slate-950 font-bold shadow-sm'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            Phase-Change Heating Curve
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('blackbody')}
            className={`px-3 py-1.5 rounded-lg transition-all cursor-pointer ${
              activeTab === 'blackbody'
                ? 'bg-amber-400 text-slate-950 font-bold shadow-sm'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            Blackbody Radiation (Wien &amp; Stefan)
          </button>
        </div>
      </div>

      {/* =====================================================================
          TAB 1: REALISTIC PHASE-CHANGE HEATING CURVE (−20°C → 130°C)
         ===================================================================== */}
      {activeTab === 'heating' && (
        <div className="p-4 sm:p-5 space-y-4">
          {/* Quick Phase Presets */}
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => {
                setIsHeating(false);
                setHeatFrac(0);
              }}
              className="px-2.5 py-1.5 rounded-lg text-xs font-semibold bg-sky-500/15 border border-sky-400/40 text-sky-200 hover:bg-sky-500/25 cursor-pointer"
            >
              Start Ice (−20°C)
            </button>
            <button
              type="button"
              onClick={() => {
                setIsHeating(false);
                setHeatFrac((Q_ICE_WARM + Q_MELT * 0.5) / Q_PER_KG_TOTAL);
              }}
              className="px-2.5 py-1.5 rounded-lg text-xs font-semibold bg-teal-500/15 border border-teal-400/40 text-teal-200 hover:bg-teal-500/25 cursor-pointer"
            >
              Melting Plateau (0°C)
            </button>
            <button
              type="button"
              onClick={() => {
                setIsHeating(false);
                setHeatFrac((Q_ICE_WARM + Q_MELT + Q_WATER_WARM * 0.6) / Q_PER_KG_TOTAL);
              }}
              className="px-2.5 py-1.5 rounded-lg text-xs font-semibold bg-blue-500/15 border border-blue-400/40 text-blue-200 hover:bg-blue-500/25 cursor-pointer"
            >
              Warming Water (60°C)
            </button>
            <button
              type="button"
              onClick={() => {
                setIsHeating(false);
                setHeatFrac((Q_ICE_WARM + Q_MELT + Q_WATER_WARM + Q_BOIL * 0.45) / Q_PER_KG_TOTAL);
              }}
              className="px-2.5 py-1.5 rounded-lg text-xs font-semibold bg-orange-500/15 border border-orange-400/40 text-orange-200 hover:bg-orange-500/25 cursor-pointer"
            >
              Boiling Plateau (100°C)
            </button>
            <button
              type="button"
              onClick={() => {
                setIsHeating(false);
                setHeatFrac(1.0);
              }}
              className="px-2.5 py-1.5 rounded-lg text-xs font-semibold bg-rose-500/15 border border-rose-400/40 text-rose-200 hover:bg-rose-500/25 cursor-pointer"
            >
              Superheated Steam (130°C)
            </button>
          </div>

          {/* Sliders & Action Buttons */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-3 bg-slate-900/75 border border-slate-800 rounded-xl p-3 items-center">
            <div className="lg:col-span-3 space-y-1">
              <div className="flex justify-between text-xs">
                <span className="text-slate-300 font-semibold">Mass m</span>
                <span className="font-mono text-cyan-300 font-bold">{massKg.toFixed(2)} kg</span>
              </div>
              <input
                type="range"
                min={0.1}
                max={1.0}
                step={0.05}
                value={massKg}
                aria-label="Sample mass in kg"
                onChange={(e) => setMassKg(Number(e.target.value))}
                className="w-full accent-cyan-400 cursor-pointer"
              />
            </div>
            <div className="lg:col-span-3 space-y-1">
              <div className="flex justify-between text-xs">
                <span className="text-slate-300 font-semibold">Heater Power P</span>
                <span className="font-mono text-amber-300 font-bold">{powerW} W</span>
              </div>
              <input
                type="range"
                min={500}
                max={2000}
                step={100}
                value={powerW}
                aria-label="Heater power in Watts"
                onChange={(e) => setPowerW(Number(e.target.value))}
                className="w-full accent-amber-400 cursor-pointer"
              />
            </div>
            <div className="lg:col-span-3 space-y-1">
              <div className="flex justify-between text-xs">
                <span className="text-slate-300 font-semibold">Heat Progress Q</span>
                <span className="font-mono text-emerald-300 font-bold">{Math.round(heatFrac * 100)}%</span>
              </div>
              <input
                type="range"
                min={0}
                max={100}
                step={0.25}
                value={heatFrac * 100}
                aria-label="Heat progress percentage"
                onChange={(e) => {
                  setIsHeating(false);
                  setHeatFrac(Number(e.target.value) / 100);
                }}
                className="w-full accent-emerald-400 cursor-pointer"
              />
            </div>
            <div className="lg:col-span-3 flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => {
                  if (heatFrac >= 0.998) setHeatFrac(0);
                  setIsHeating((v) => !v);
                }}
                className="px-3.5 py-1.5 rounded-lg text-xs font-bold bg-cyan-500 text-slate-950 hover:bg-cyan-400 cursor-pointer"
              >
                {isHeating ? 'Pause Heating' : heatFrac >= 0.998 ? 'Replay Heating' : 'Start Heating'}
              </button>
              <button
                type="button"
                onClick={() => {
                  setIsHeating(false);
                  setHeatFrac(0);
                }}
                className="px-2.5 py-1.5 rounded-lg text-xs font-semibold bg-slate-800 border border-slate-700 text-slate-300 hover:text-white cursor-pointer"
              >
                Reset
              </button>
            </div>
          </div>

          {/* Two-Column Interactive Stage: Realistic Vessel + Calibrated Heating Curve */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-3.5">
            {/* LEFT PANEL: BOROSILICATE CALORIMETER VESSEL & GRADUATED THERMOMETER */}
            <div className="lg:col-span-5 rounded-xl border border-slate-800 bg-[#070c18] p-3 flex flex-col">
              <div className="flex items-center justify-between mb-1.5 px-1">
                <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                  Borosilicate Calorimeter
                </span>
                <span
                  className="text-[10px] font-bold font-mono px-2 py-0.5 rounded-full border"
                  style={{
                    color: hState.accentColor,
                    borderColor: `${hState.accentColor}66`,
                    backgroundColor: `${hState.accentColor}18`,
                  }}
                >
                  {hState.phase}
                </span>
              </div>

              <svg
                viewBox="0 0 320 302"
                className="w-full h-auto max-h-[302px] mx-auto block select-none"
                role="img"
                aria-label={`Calorimeter vessel currently showing ${hState.phase} at ${hState.tempC.toFixed(1)} degrees Celsius`}
              >
                <defs>
                  <linearGradient id="t10-glass-shine" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="#e2e8f0" stopOpacity="0.24" />
                    <stop offset="12%" stopColor="#94a3b8" stopOpacity="0.06" />
                    <stop offset="86%" stopColor="#94a3b8" stopOpacity="0.03" />
                    <stop offset="100%" stopColor="#e2e8f0" stopOpacity="0.2" />
                  </linearGradient>
                  <linearGradient id="t10-water-grad" x1="0%" y1="0%" x2="0%" y2="100%">
                    <stop
                      offset="0%"
                      stopColor={hState.tempC >= 80 ? '#38bdf8' : '#22d3ee'}
                      stopOpacity="0.62"
                    />
                    <stop
                      offset="100%"
                      stopColor={hState.tempC >= 80 ? '#0369a1' : '#0c4a6e'}
                      stopOpacity="0.82"
                    />
                  </linearGradient>
                  <linearGradient id="t10-ice-grad" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#f0f9ff" stopOpacity="0.95" />
                    <stop offset="55%" stopColor="#bae6fd" stopOpacity="0.82" />
                    <stop offset="100%" stopColor="#38bdf8" stopOpacity="0.68" />
                  </linearGradient>
                  <radialGradient id="t10-burner-glow" cx="50%" cy="50%" r="50%">
                    <stop offset="0%" stopColor="#fef08a" stopOpacity={burnerGlow} />
                    <stop offset="45%" stopColor="#f97316" stopOpacity={burnerGlow * 0.85} />
                    <stop offset="100%" stopColor="#dc2626" stopOpacity="0" />
                  </radialGradient>
                  <clipPath id="t10-vessel-clip">
                    <rect x={vesselX + 2} y={vesselY + 2} width={vesselW - 4} height={vesselH - 2} rx="4" />
                  </clipPath>
                </defs>

                {/* Radiant Burner Halo beneath vessel */}
                <ellipse
                  cx={vesselX + vesselW / 2}
                  cy={vesselBottom + 24}
                  rx={84}
                  ry={22}
                  fill="url(#t10-burner-glow)"
                />

                {/* Heating shimmer waves above coil during high power / boiling / steam */}
                {(isHeating || hState.tempC >= 80) && (
                  <g stroke="#fb923c" strokeWidth="1.4" fill="none" opacity={burnerGlow * 0.65}>
                    {[0, 1, 2].map((i) => {
                      const wx = vesselX + 34 + i * 34;
                      const shift = Math.sin(animTime * 7 + i * 1.9) * 3;
                      return (
                        <path
                          key={i}
                          d={`M ${wx} ${vesselBottom + 14} Q ${wx + shift} ${vesselBottom + 8} ${wx - shift} ${vesselBottom + 2}`}
                        />
                      );
                    })}
                  </g>
                )}

                {/* Glass vessel subtle tint */}
                <rect
                  x={vesselX}
                  y={vesselY}
                  width={vesselW}
                  height={vesselH}
                  rx="6"
                  fill="url(#t10-glass-shine)"
                />

                {/* Clipped vessel interior */}
                <g clipPath="url(#t10-vessel-clip)">
                  {/* Steam wisps / energetic vapor molecules (appear > 70°C, dense during boiling, ONLY content in superheated steam) */}
                  {(hState.tempC > 70 || hState.phaseKey === 'boiling' || hState.phaseKey === 'steam') && (
                    <g>
                      {steamSeeds.map((s, idx) => {
                        const isSteamOnly = hState.phaseKey === 'steam';
                        const isBoiling = hState.phaseKey === 'boiling';
                        const activeCount = isSteamOnly ? 20 : isBoiling ? 16 : 6;
                        if (idx >= activeCount) return null;

                        const tCycle = (s.yPhase + animTime * s.speed * speedFactor) % 1;
                        const px =
                          vesselX +
                          s.xSeed * vesselW +
                          Math.sin(animTime * (isSteamOnly ? 5.2 : 2.6) + idx) * s.drift;
                        const topY = vesselY + 12;
                        const startY = isSteamOnly ? vesselBottom - 8 : Math.min(vesselBottom - 10, liqTopY - 2);
                        const py = startY - tCycle * Math.max(24, startY - topY);

                        if (isSteamOnly) {
                          // Energetic fast-moving superheated vapour molecules
                          return (
                            <g key={idx}>
                              <circle
                                cx={px}
                                cy={py}
                                r={3.2}
                                fill="#fda4af"
                                opacity={0.35 + 0.45 * (1 - Math.abs(tCycle - 0.5) * 2)}
                              />
                              <circle cx={px} cy={py} r={1.4} fill="#fff1f2" opacity={0.9} />
                            </g>
                          );
                        }
                        return (
                          <circle
                            key={idx}
                            cx={px}
                            cy={py}
                            r={s.r * (0.7 + tCycle * 0.7)}
                            fill="#e0f2fe"
                            opacity={(isBoiling ? 0.24 : 0.13) * (1 - tCycle * 0.85)}
                          />
                        );
                      })}
                    </g>
                  )}

                  {/* Liquid Water Layer with Curved Meniscus */}
                  {liqH > 1.5 && (
                    <g>
                      <path
                        d={`M ${vesselX} ${liqTopY} Q ${vesselX + vesselW * 0.5} ${liqTopY + 5} ${vesselX + vesselW} ${liqTopY} L ${vesselX + vesselW} ${vesselBottom} L ${vesselX} ${vesselBottom} Z`}
                        fill="url(#t10-water-grad)"
                      />
                      {/* Bright curved meniscus rim */}
                      <path
                        d={`M ${vesselX + 2} ${liqTopY} Q ${vesselX + vesselW * 0.5} ${liqTopY + 5.5} ${vesselX + vesselW - 2} ${liqTopY}`}
                        fill="none"
                        stroke="#bae6fd"
                        strokeWidth="1.8"
                        opacity="0.82"
                      />
                      {/* Gentle convection currents while warming liquid (0 < T < 95) */}
                      {hState.phaseKey === 'water' && hState.tempC > 12 && liqH > 40 && (
                        <g stroke="#bae6fd" strokeWidth="1.1" strokeDasharray="4 4" fill="none" opacity="0.35">
                          <path
                            d={`M ${vesselX + 34} ${vesselBottom - 10} C ${vesselX + 18} ${liqTopY + liqH * 0.4}, ${vesselX + 46} ${liqTopY + 18}, ${vesselX + 66} ${liqTopY + 14}`}
                          />
                          <path
                            d={`M ${vesselX + vesselW - 34} ${vesselBottom - 10} C ${vesselX + vesselW - 18} ${liqTopY + liqH * 0.4}, ${vesselX + vesselW - 46} ${liqTopY + 18}, ${vesselX + vesselW - 66} ${liqTopY + 14}`}
                          />
                        </g>
                      )}
                    </g>
                  )}

                  {/* Nucleate Boiling Bubbles rising from heated bottom */}
                  {(hState.phaseKey === 'boiling' || (hState.phaseKey === 'water' && hState.tempC >= 72)) &&
                    liqH > 8 && (
                      <g>
                        {bubbleSeeds.map((b, idx) => {
                          const maxB = hState.phaseKey === 'boiling' ? 20 : 6;
                          if (idx >= maxB) return null;
                          const u = (b.phase + animTime * b.speed * (hState.phaseKey === 'boiling' ? 1.55 : 0.7)) % 1;
                          const bx = vesselX + b.xSeed * vesselW + Math.sin(animTime * 5 + idx) * 2.5;
                          const by = vesselBottom - 4 - u * Math.max(8, liqH - 4);
                          return (
                            <circle
                              key={idx}
                              cx={bx}
                              cy={by}
                              r={b.r * (0.65 + u * 0.55)}
                              fill="rgba(224,242,254,0.22)"
                              stroke="#e0f2fe"
                              strokeWidth="1.15"
                              opacity={0.92 - u * 0.2}
                            />
                          );
                        })}
                      </g>
                    )}

                  {/* Translucent Frosted Ice Blocks (vibrate as T → 0, visibly shrink & float during melting) */}
                  {hState.meltFraction < 0.995 && (
                    <g>
                      {[
                        { ox: -30, rot: -8, base: 34, lift: 0 },
                        { ox: 4, rot: 5, base: 38, lift: 3 },
                        { ox: 34, rot: -5, base: 30, lift: 1 },
                      ].map((cube, idx) => {
                        const scale = Math.max(0.08, 1 - hState.meltFraction * 0.88);
                        const s = cube.base * scale;
                        const vibAmp =
                          hState.phaseKey === 'ice'
                            ? 0.4 + ((hState.tempC + 20) / 20) * 1.4
                            : 0.9;
                        const vib =
                          !prefersReducedMotion && (isHeating || hState.phaseKey === 'melting')
                            ? Math.sin(animTime * 22 + idx * 2.3) * vibAmp
                            : 0;
                        const cx = vesselX + vesselW / 2 + cube.ox + vib;
                        const floatY =
                          hState.phaseKey === 'ice'
                            ? vesselBottom - s / 2 - 4 - cube.lift
                            : liqTopY + s * 0.14 - cube.lift * 0.3;
                        return (
                          <g
                            key={idx}
                            transform={`translate(${cx.toFixed(1)}, ${floatY.toFixed(1)}) rotate(${cube.rot})`}
                          >
                            <rect
                              x={-s / 2}
                              y={-s / 2}
                              width={s}
                              height={s}
                              rx={5 * scale}
                              fill="url(#t10-ice-grad)"
                              stroke="#7dd3fc"
                              strokeWidth="1.4"
                            />
                            {/* Frosted specular highlight line */}
                            <line
                              x1={-s * 0.3}
                              y1={-s * 0.25}
                              x2={s * 0.22}
                              y2={-s * 0.25}
                              stroke="#ffffff"
                              strokeWidth="1.8"
                              strokeLinecap="round"
                              opacity="0.7"
                            />
                          </g>
                        );
                      })}
                    </g>
                  )}

                  {/* Subtle glass left highlight reflection */}
                  <rect x={vesselX + 9} y={vesselY + 12} width="5" height={vesselH - 28} rx="2.5" fill="#ffffff" opacity="0.16" />
                </g>

                {/* Vented Piston / Cap (containment cue for boiling & superheated steam) */}
                <g opacity={hState.phaseKey === 'boiling' || hState.phaseKey === 'steam' ? 0.95 : 0.45}>
                  <rect x={vesselX - 6} y={vesselY - 8} width={vesselW + 12} height="9" rx="3" fill="#334155" stroke="#94a3b8" strokeWidth="1.2" />
                  <rect x={vesselX + vesselW / 2 - 14} y={vesselY - 14} width="28" height="6" rx="2" fill="#475569" stroke="#94a3b8" strokeWidth="1" />
                </g>

                {/* Outer Borosilicate Vessel Rim & Walls */}
                <path
                  d={`M ${vesselX - 4} ${vesselY} L ${vesselX} ${vesselY} L ${vesselX} ${vesselBottom} Q ${vesselX + vesselW / 2} ${vesselBottom + 3} ${vesselX + vesselW} ${vesselBottom} L ${vesselX + vesselW} ${vesselY} L ${vesselX + vesselW + 4} ${vesselY}`}
                  fill="none"
                  stroke="#94a3b8"
                  strokeWidth="2.3"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />

                {/* Volumetric mL gradations on glass wall */}
                {[0.25, 0.5, 0.75].map((f, i) => {
                  const gyTick = vesselBottom - f * maxWaterH;
                  return (
                    <line
                      key={i}
                      x1={vesselX + 4}
                      y1={gyTick}
                      x2={vesselX + (i === 1 ? 15 : 10)}
                      y2={gyTick}
                      stroke="#cbd5e1"
                      strokeWidth="1"
                      opacity="0.4"
                    />
                  );
                })}

                {/* Glowing Induction / Burner Heating Coil */}
                <g>
                  <rect
                    x={vesselX - 8}
                    y={vesselBottom + 15}
                    width={vesselW + 16}
                    height="14"
                    rx="7"
                    fill="#1e293b"
                    stroke="#475569"
                    strokeWidth="1.2"
                  />
                  {[0, 1, 2, 3, 4].map((i) => (
                    <rect
                      key={i}
                      x={vesselX + 6 + i * 26}
                      y={vesselBottom + 18.5}
                      width="18"
                      height="7"
                      rx="3.5"
                      fill="#f97316"
                      opacity={burnerGlow}
                    />
                  ))}
                  <text
                    x={vesselX + vesselW / 2}
                    y={vesselBottom + 44}
                    textAnchor="middle"
                    fontSize="9.5"
                    fontWeight="700"
                    fontFamily="Inter, sans-serif"
                    fill={isHeating ? '#fdba74' : '#94a3b8'}
                  >
                    {isHeating ? `Heating Active (${powerW} W)` : `Burner Ready (${powerW} W)`}
                  </text>
                </g>

                {/* Graduated Mercury/Alcohol Thermometer on Right */}
                {(() => {
                  const thX = 252;
                  const thTop = 50;
                  const thH = 166;
                  const thBottom = thTop + thH;
                  const tFrac = Math.max(0.02, Math.min(1, (hState.tempC + 20) / 150));
                  const fillH = tFrac * (thH - 8);
                  const colColor =
                    hState.tempC >= 100 ? '#ef4444' : hState.tempC > 0 ? '#f97316' : '#38bdf8';

                  return (
                    <g>
                      {/* Readout above thermometer */}
                      <text
                        x={thX}
                        y={28}
                        textAnchor="middle"
                        fontSize="11.5"
                        fontWeight="800"
                        fontFamily="JetBrains Mono, monospace"
                        fill="#f8fafc"
                      >
                        {hState.tempC.toFixed(1)}°C
                      </text>
                      <text
                        x={thX}
                        y={41}
                        textAnchor="middle"
                        fontSize="9"
                        fontWeight="600"
                        fontFamily="JetBrains Mono, monospace"
                        fill="#94a3b8"
                      >
                        {formatKelvin(hState.tempC)} K
                      </text>

                      {/* Glass tube */}
                      <rect
                        x={thX - 6}
                        y={thTop}
                        width="12"
                        height={thH + 6}
                        rx="6"
                        fill="#0f172a"
                        stroke="#64748b"
                        strokeWidth="1.5"
                      />
                      {/* Mercury column */}
                      <rect
                        x={thX - 3.2}
                        y={thBottom - fillH}
                        width="6.4"
                        height={fillH + 8}
                        rx="3.2"
                        fill={colColor}
                      />
                      {/* Thermometer bulb */}
                      <circle cx={thX} cy={thBottom + 10} r="10" fill={colColor} stroke="#94a3b8" strokeWidth="1.3" />
                      <circle cx={thX - 3} cy={thBottom + 7} r="2.6" fill="#ffffff" opacity="0.55" />

                      {/* Crisp Graduated Tick Marks */}
                      {[-20, 0, 50, 100, 130].map((tv) => {
                        const ty = thBottom - ((tv + 20) / 150) * (thH - 8);
                        return (
                          <g key={tv}>
                            <line
                              x1={thX + 7}
                              y1={ty}
                              x2={thX + 14}
                              y2={ty}
                              stroke={tv === 100 ? '#fb7185' : tv === 0 ? '#38bdf8' : '#94a3b8'}
                              strokeWidth="1.3"
                            />
                            <text
                              x={thX + 18}
                              y={ty + 3}
                              fontSize="8.8"
                              fontWeight="700"
                              fontFamily="JetBrains Mono, monospace"
                              fill={tv === 100 ? '#fda4af' : tv === 0 ? '#7dd3fc' : '#94a3b8'}
                            >
                              {tv}°
                            </text>
                          </g>
                        );
                      })}
                    </g>
                  );
                })()}
              </svg>
            </div>

            {/* RIGHT PANEL: CALIBRATED HEATING CURVE (HEADER STRIP SEPARATE FROM SVG → ZERO OVERLAP) */}
            <div className="lg:col-span-7 rounded-xl border border-slate-800 bg-[#070c18] p-3 flex flex-col">
              {/* Dedicated Header Strip Above SVG — NEVER overlaps 130°C dot */}
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 mb-2 px-1">
                <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                  Calibrated Heating Curve (T vs. Heat Q)
                </span>
                <span
                  className="text-[10.5px] font-bold font-mono px-2.5 py-1 rounded-lg border self-start sm:self-auto"
                  style={{
                    color: hState.accentColor,
                    borderColor: `${hState.accentColor}66`,
                    backgroundColor: `${hState.accentColor}16`,
                  }}
                >
                  {renderRegimePillContent(hState)}
                </span>
              </div>

              <svg
                viewBox="0 0 560 286"
                className="w-full h-auto mx-auto block select-none"
                role="img"
                aria-label="5-stage heating curve of water from minus 20 to 130 degrees Celsius with melting and boiling plateaus"
              >
                <defs>
                  <linearGradient id="t10-curve-fill" x1="0%" y1="0%" x2="0%" y2="100%">
                    <stop offset="0%" stopColor={hState.accentColor} stopOpacity="0.28" />
                    <stop offset="100%" stopColor={hState.accentColor} stopOpacity="0.02" />
                  </linearGradient>
                </defs>

                {/* Subtle Horizontal Guide Lines at 0°C and 100°C */}
                {[0, 100].map((refT) => (
                  <line
                    key={refT}
                    x1={chartGeom.gx}
                    y1={chartGeom.tToY(refT)}
                    x2={chartGeom.gx + chartGeom.gw}
                    y2={chartGeom.tToY(refT)}
                    stroke={refT === 100 ? '#fb7185' : '#38bdf8'}
                    strokeOpacity="0.28"
                    strokeDasharray="4 4"
                    strokeWidth="1"
                  />
                ))}

                {/* Axes */}
                <line
                  x1={chartGeom.gx}
                  y1={chartGeom.gy}
                  x2={chartGeom.gx}
                  y2={chartGeom.gy + chartGeom.gh}
                  stroke="#64748b"
                  strokeWidth="1.6"
                />
                <line
                  x1={chartGeom.gx}
                  y1={chartGeom.gy + chartGeom.gh}
                  x2={chartGeom.gx + chartGeom.gw}
                  y2={chartGeom.gy + chartGeom.gh}
                  stroke="#64748b"
                  strokeWidth="1.6"
                />

                {/* Faint 5-Segment Full Theoretical Reference Curve */}
                <path
                  d={chartGeom.fullPathD}
                  fill="none"
                  stroke="#94a3b8"
                  strokeOpacity="0.25"
                  strokeWidth="2.2"
                  strokeDasharray="5 4"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />

                {/* Subtle shaded glow under traced active curve */}
                {activeAreaPath && <path d={activeAreaPath} fill="url(#t10-curve-fill)" />}

                {/* Active Color-Coded Trace by Physical Phase */}
                {activeSegments.map((seg, idx) => (
                  <line
                    key={idx}
                    x1={seg.x1}
                    y1={seg.y1}
                    x2={seg.x2}
                    y2={seg.y2}
                    stroke={seg.color}
                    strokeWidth="3.4"
                    strokeLinecap="round"
                  />
                ))}

                {/* Phase-transition Vertex Dots */}
                {chartGeom.nodes.map((n, i) => {
                  if (i === 0 || i === chartGeom.nodes.length - 1) return null;
                  const reached = heatFrac >= n.f;
                  return (
                    <circle
                      key={i}
                      cx={chartGeom.fToX(n.f)}
                      cy={chartGeom.tToY(n.t)}
                      r={reached ? 3.8 : 2.6}
                      fill={reached ? PHASE_COLORS[n.phase] : '#475569'}
                      opacity={reached ? 1 : 0.45}
                    />
                  );
                })}

                {/* Clean Non-Overlapping Plateau Labels with Proper SVG Subscripts */}
                <text
                  x={(chartGeom.fToX(F_MELT_START) + chartGeom.fToX(F_MELT_END)) / 2 + 12}
                  y={chartGeom.tToY(0) + 18}
                  textAnchor="middle"
                  fontSize="9.5"
                  fontWeight="700"
                  fontFamily="Inter, sans-serif"
                  fill="#2dd4bf"
                >
                  Melting: Q = mL
                  <tspan baselineShift="sub" fontSize="7.5">f</tspan>
                </text>
                <text
                  x={(chartGeom.fToX(F_BOIL_START) + chartGeom.fToX(F_BOIL_END)) / 2}
                  y={chartGeom.tToY(100) - 10}
                  textAnchor="middle"
                  fontSize="10"
                  fontWeight="700"
                  fontFamily="Inter, sans-serif"
                  fill="#fb923c"
                >
                  Boiling: Q = mL
                  <tspan baselineShift="sub" fontSize="8">v</tspan>
                  {' (~6.8× wider than melting)'}
                </text>

                {/* Live Glowing Cursor Dot */}
                <circle
                  cx={chartGeom.fToX(heatFrac)}
                  cy={chartGeom.tToY(hState.tempC)}
                  r="9"
                  fill={hState.accentColor}
                  opacity="0.22"
                />
                <circle
                  cx={chartGeom.fToX(heatFrac)}
                  cy={chartGeom.tToY(hState.tempC)}
                  r="5"
                  fill={hState.accentColor}
                  stroke="#ffffff"
                  strokeWidth="1.6"
                />

                {/* Y-axis ticks & label */}
                {[-20, 0, 50, 100, 130].map((tv) => (
                  <text
                    key={tv}
                    x={chartGeom.gx - 8}
                    y={chartGeom.tToY(tv) + 3.5}
                    textAnchor="end"
                    fontSize="9.5"
                    fontWeight="600"
                    fontFamily="JetBrains Mono, monospace"
                    fill={tv === 100 ? '#fda4af' : tv === 0 ? '#7dd3fc' : '#94a3b8'}
                  >
                    {tv}°
                  </text>
                ))}
                <text
                  x={14}
                  y={chartGeom.gy + chartGeom.gh / 2}
                  textAnchor="middle"
                  fontSize="10"
                  fontWeight="700"
                  fontFamily="Inter, sans-serif"
                  fill="#cbd5e1"
                  transform={`rotate(-90 14 ${chartGeom.gy + chartGeom.gh / 2})`}
                >
                  Temperature T (°C)
                </text>

                {/* X-axis ticks & label */}
                <text x={chartGeom.gx} y={chartGeom.gy + chartGeom.gh + 17} textAnchor="middle" fontSize="9.5" fontFamily="JetBrains Mono, monospace" fill="#94a3b8">
                  0
                </text>
                <text x={chartGeom.fToX(0.5)} y={chartGeom.gy + chartGeom.gh + 17} textAnchor="middle" fontSize="9.5" fontFamily="JetBrains Mono, monospace" fill="#94a3b8">
                  {(totalQMaxKJ * 0.5).toFixed(0)} kJ
                </text>
                <text x={chartGeom.fToX(1)} y={chartGeom.gy + chartGeom.gh + 17} textAnchor="end" fontSize="9.5" fontFamily="JetBrains Mono, monospace" fill="#94a3b8">
                  {totalQMaxKJ.toFixed(0)} kJ
                </text>
                <text
                  x={chartGeom.gx + chartGeom.gw / 2}
                  y={274}
                  textAnchor="middle"
                  fontSize="10.2"
                  fontWeight="700"
                  fontFamily="Inter, sans-serif"
                  fill="#cbd5e1"
                >
                  Total Heat Supplied Q (kJ)
                </text>
              </svg>
            </div>
          </div>

          {/* 5 Telemetry Cards */}
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-2.5">
            <div className="rounded-xl bg-slate-900/90 border border-slate-800 p-3">
              <div className="text-[10px] tracking-wider text-slate-400 font-semibold">
                <span className="uppercase">Temperature</span> T
              </div>
              <div className="mt-1 text-xs sm:text-sm font-bold font-mono text-white">
                {hState.tempC.toFixed(1)}°C ({formatKelvin(hState.tempC)} K)
              </div>
            </div>
            <div className="rounded-xl bg-slate-900/90 border border-slate-800 p-3">
              <div className="text-[10px] tracking-wider text-slate-400 font-semibold">
                <span className="uppercase">Total Heat</span> Q
              </div>
              <div className="mt-1 text-sm sm:text-base font-bold font-mono text-cyan-300">
                {currentQKJ.toFixed(1)} kJ
              </div>
            </div>
            <div className="rounded-xl bg-slate-900/90 border border-slate-800 p-3">
              <div className="text-[10px] tracking-wider text-slate-400 font-semibold">
                <span className="uppercase">Active Phase</span>
              </div>
              <div
                className="mt-1 text-xs sm:text-sm font-bold font-mono"
                style={{ color: hState.accentColor }}
              >
                {hState.phase}
              </div>
            </div>
            <div className="rounded-xl bg-slate-900/90 border border-slate-800 p-3">
              <div className="text-[10px] tracking-wider text-slate-400 font-semibold">
                <span className="uppercase">Elapsed Time</span> t
              </div>
              <div className="mt-1 text-sm sm:text-base font-bold font-mono text-sky-300">
                {elapsedSec.toFixed(0)} s
              </div>
            </div>
            <div className="rounded-xl bg-slate-900/90 border border-slate-800 p-3 col-span-2 sm:col-span-1">
              <div className="text-[10px] tracking-wider text-slate-400 font-semibold">
                <span className="uppercase">Phase Fraction</span>
              </div>
              <div className="mt-1 text-xs sm:text-sm font-bold font-mono text-amber-200">
                {hState.tempC <= 0
                  ? `${Math.round(hState.meltFraction * 100)}% Melted`
                  : hState.tempC < 100
                    ? '100% Liquid'
                    : `${Math.round(hState.vaporFraction * 100)}% Vaporised`}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* =====================================================================
          TAB 2: LIVE BLACKBODY RADIATION (BRIGHTNESS + TALLER PEAK + WIEN SHIFT)
         ===================================================================== */}
      {activeTab === 'blackbody' && (
        <div className="p-4 sm:p-5 space-y-4">
          {/* Compact Balanced Preset Row + Temperature Slider */}
          <div className="flex flex-col gap-3 bg-slate-900/75 border border-slate-800 rounded-xl p-3">
            <div className="flex flex-wrap items-center gap-1.5">
              {[
                { label: 'Dim Ember (1800 K)', val: 1800 },
                { label: 'Tungsten (2800 K)', val: 2800 },
                { label: 'Red Giant (3500 K)', val: 3500 },
                { label: 'The Sun (5800 K)', val: 5800 },
                { label: 'Blue Star Sirius (9500 K)', val: 9500 },
              ].map((preset) => (
                <button
                  key={preset.val}
                  type="button"
                  onClick={() => setBbTempK(preset.val)}
                  className={`px-2.5 py-1.5 rounded-lg text-xs font-semibold border cursor-pointer transition-colors ${
                    bbTempK === preset.val
                      ? 'bg-amber-400/20 border-amber-400 text-amber-200'
                      : 'bg-slate-900 border-slate-700 text-slate-300 hover:text-white'
                  }`}
                >
                  {preset.label}
                </button>
              ))}
            </div>
            <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4 pt-1 border-t border-slate-800/80">
              <div className="flex items-center justify-between sm:justify-start gap-2.5 text-xs shrink-0">
                <span className="text-slate-300 font-semibold">Blackbody Temp T</span>
                <span className="font-mono font-bold" style={{ color: bbAppearance.coreHex }}>
                  {bbTempK} K ({(bbTempK - 273.15).toFixed(0)}°C)
                </span>
              </div>
              <input
                type="range"
                min={1500}
                max={9500}
                step={100}
                value={bbTempK}
                aria-label="Blackbody temperature in Kelvin"
                onChange={(e) => setBbTempK(Number(e.target.value))}
                className="w-full accent-amber-400 cursor-pointer"
              />
            </div>
          </div>

          {/* Live Two-Panel Blackbody Showcase */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-3.5">
            {/* LEFT: LIVE BRIGHTNESS-SCALED BLACKBODY PHOTOSPHERE */}
            <div className="lg:col-span-5 rounded-xl border border-slate-800 bg-[#070c18] p-3 flex flex-col">
              <div className="flex items-center justify-between mb-1 px-1">
                <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                  Live Blackbody Radiator
                </span>
                <span className="text-[10px] font-mono font-bold text-slate-300">
                  Flux ∝ T⁴
                </span>
              </div>

              <svg
                viewBox="0 0 300 286"
                className="w-full h-auto max-h-[286px] mx-auto block select-none"
                role="img"
                aria-label={`Blackbody radiator glowing ${bbAppearance.label} at ${bbTempK} Kelvin`}
              >
                <defs>
                  <radialGradient id="t10-bb-outer-bloom" cx="50%" cy="50%" r="50%">
                    <stop offset="0%" stopColor={bbAppearance.hex} stopOpacity={0.25 + 0.65 * brightnessNorm} />
                    <stop offset="45%" stopColor={bbAppearance.hex} stopOpacity={0.08 + 0.34 * brightnessNorm} />
                    <stop offset="100%" stopColor="#070c18" stopOpacity="0" />
                  </radialGradient>
                  <radialGradient id="t10-bb-inner-corona" cx="50%" cy="50%" r="50%">
                    <stop offset="0%" stopColor={bbAppearance.coreHex} stopOpacity={0.38 + 0.58 * brightnessNorm} />
                    <stop offset="55%" stopColor={bbAppearance.hex} stopOpacity={0.2 + 0.45 * brightnessNorm} />
                    <stop offset="100%" stopColor={bbAppearance.hex} stopOpacity="0" />
                  </radialGradient>
                  <radialGradient id="t10-bb-core" cx="38%" cy="35%" r="68%">
                    <stop offset="0%" stopColor="#ffffff" stopOpacity={0.28 + 0.72 * brightnessNorm} />
                    <stop offset="48%" stopColor={bbAppearance.coreHex} stopOpacity={0.78 + 0.22 * brightnessNorm} />
                    <stop offset="100%" stopColor={bbAppearance.hex} stopOpacity="1" />
                  </radialGradient>
                </defs>

                {/* Deep space backdrop pulse — dramatically wider bloom at high T */}
                <circle
                  cx={150}
                  cy={118}
                  r={58 + 74 * brightnessNorm + (prefersReducedMotion ? 0 : Math.sin(animTime * 2.4) * 3)}
                  fill="url(#t10-bb-outer-bloom)"
                />

                {/* Diffraction sparkle rays at high luminance (T >= 5200 K) */}
                {bbTempK >= 5200 && (
                  <g
                    stroke={bbAppearance.coreHex}
                    strokeWidth={1.2 + brightnessNorm * 1.4}
                    strokeLinecap="round"
                    opacity={Math.min(0.65, ((bbTempK - 5200) / 4300) * 0.6)}
                  >
                    <line x1={150} y1={118 - (64 + 34 * brightnessNorm)} x2={150} y2={118 + (64 + 34 * brightnessNorm)} />
                    <line x1={150 - (64 + 34 * brightnessNorm)} y1={118} x2={150 + (64 + 34 * brightnessNorm)} y2={118} />
                  </g>
                )}

                {/* Mid Corona */}
                <circle
                  cx={150}
                  cy={118}
                  r={46 + 40 * brightnessNorm}
                  fill="url(#t10-bb-inner-corona)"
                />

                {/* Glowing Photosphere Core */}
                <circle
                  cx={150}
                  cy={118}
                  r={40 + 14 * brightnessNorm}
                  fill="url(#t10-bb-core)"
                />

                <text
                  x={150}
                  y={216}
                  textAnchor="middle"
                  fontSize="13"
                  fontWeight="800"
                  fontFamily="JetBrains Mono, monospace"
                  fill="#f8fafc"
                >
                  T = {bbTempK} K
                </text>
                <text
                  x={150}
                  y={233}
                  textAnchor="middle"
                  fontSize="10"
                  fontWeight="700"
                  fontFamily="Inter, sans-serif"
                  fill={bbAppearance.coreHex}
                >
                  {bbAppearance.label}
                </text>
                <text
                  x={150}
                  y={248}
                  textAnchor="middle"
                  fontSize="9"
                  fontWeight="600"
                  fontFamily="JetBrains Mono, monospace"
                  fill="#94a3b8"
                >
                  E / E
                  <tspan baselineShift="sub" fontSize="7">Sun</tspan>
                  {` = ${stefanRatioSun < 0.1 ? stefanRatioSun.toFixed(3) : stefanRatioSun.toFixed(2)}×`}
                </text>
              </svg>

              {/* Sleek Thin Read-Only Brightness Meter (no slider thumb look) */}
              <div className="mt-1 px-2 pt-2 border-t border-slate-800/80">
                <div className="flex items-center justify-between text-[10px] font-semibold mb-1">
                  <span className="text-slate-400">Relative Brightness</span>
                  <span className="font-mono font-bold" style={{ color: bbAppearance.coreHex }}>
                    {stefanRatioSun < 0.1 ? stefanRatioSun.toFixed(3) : stefanRatioSun.toFixed(2)}×
                  </span>
                </div>
                <div className="w-full h-1.5 rounded-full bg-slate-800 overflow-hidden" role="progressbar" aria-valuenow={Math.round(brightnessNorm * 100)} aria-valuemin={0} aria-valuemax={100}>
                  <div
                    className="h-full rounded-full transition-all duration-200"
                    style={{
                      width: `${Math.max(4, Math.round(brightnessNorm * 100))}%`,
                      backgroundColor: bbAppearance.hex,
                    }}
                  />
                </div>
              </div>
            </div>

            {/* RIGHT: LIVE PLANCK SPECTRUM WITH RISING PEAK & LEFTWARD WIEN SHIFT */}
            <div className="lg:col-span-7 rounded-xl border border-slate-800 bg-[#070c18] p-3 flex flex-col">
              <div className="flex flex-wrap items-center justify-between gap-2 mb-1.5 px-1">
                <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                  Planck Spectrum &amp; Wien Peak Shift{' '}
                  <span className="normal-case font-semibold text-slate-200">
                    (λ<sub>m</sub> = b / T)
                  </span>
                </span>
                <div className="flex items-center gap-2">
                  {spectrumScale === 'linear' && (
                    <span className="text-[9.5px] font-mono font-bold px-2 py-0.5 rounded bg-amber-400/15 border border-amber-400/40 text-amber-200">
                      {linearYBadge}
                    </span>
                  )}
                  <div className="inline-flex rounded-lg bg-slate-900 p-0.5 border border-slate-800 text-[10px] font-semibold">
                    <button
                      type="button"
                      onClick={() => setSpectrumScale('perceptual')}
                      className={`px-2 py-0.5 rounded cursor-pointer ${
                        spectrumScale === 'perceptual'
                          ? 'bg-cyan-500 text-slate-950 font-bold'
                          : 'text-slate-400 hover:text-white'
                      }`}
                    >
                      Visual Scale (Power)
                    </button>
                    <button
                      type="button"
                      onClick={() => setSpectrumScale('linear')}
                      className={`px-2 py-0.5 rounded cursor-pointer ${
                        spectrumScale === 'linear'
                          ? 'bg-amber-400 text-slate-950 font-bold'
                          : 'text-slate-400 hover:text-white'
                      }`}
                    >
                      Linear (T⁵ Peak)
                    </button>
                  </div>
                </div>
              </div>

              <svg
                viewBox="0 0 560 302"
                className="w-full h-auto mx-auto block select-none"
                role="img"
                aria-label="Planck blackbody spectral radiance curve showing taller peaks and leftward Wien wavelength shift as temperature increases"
              >
                <defs>
                  <linearGradient id="t10-vis-band" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="#8b5cf6" stopOpacity="0.28" />
                    <stop offset="28%" stopColor="#3b82f6" stopOpacity="0.28" />
                    <stop offset="55%" stopColor="#10b981" stopOpacity="0.28" />
                    <stop offset="78%" stopColor="#eab308" stopOpacity="0.28" />
                    <stop offset="100%" stopColor="#ef4444" stopOpacity="0.28" />
                  </linearGradient>
                  <linearGradient id="t10-live-bb-fill" x1="0%" y1="0%" x2="0%" y2="100%">
                    <stop offset="0%" stopColor={bbAppearance.hex} stopOpacity={0.26 + 0.34 * brightnessNorm} />
                    <stop offset="100%" stopColor={bbAppearance.hex} stopOpacity="0.03" />
                  </linearGradient>
                  <clipPath id="t10-spec-plot-clip">
                    <rect x={specGeom.gx} y={specGeom.gy - 2} width={specGeom.gw} height={specGeom.gh + 4} />
                  </clipPath>
                </defs>

                {/* Visible VIBGYOR vertical band (380–750 nm) */}
                <rect
                  x={specGeom.nmToX(380)}
                  y={specGeom.gy}
                  width={specGeom.nmToX(750) - specGeom.nmToX(380)}
                  height={specGeom.gh}
                  fill="url(#t10-vis-band)"
                />
                <text
                  x={(specGeom.nmToX(380) + specGeom.nmToX(750)) / 2}
                  y={specGeom.gy + 14}
                  textAnchor="middle"
                  fontSize="8.8"
                  fontWeight="800"
                  fontFamily="Inter, sans-serif"
                  fill="#e2e8f0"
                >
                  VIS
                </text>
                <text
                  x={specGeom.nmToX(265)}
                  y={specGeom.gy + 14}
                  textAnchor="middle"
                  fontSize="8.5"
                  fontWeight="700"
                  fontFamily="Inter, sans-serif"
                  fill="#a78bfa"
                >
                  UV
                </text>
                <text
                  x={specGeom.nmToX(1450)}
                  y={specGeom.gy + 14}
                  textAnchor="middle"
                  fontSize="8.5"
                  fontWeight="700"
                  fontFamily="Inter, sans-serif"
                  fill="#fb7185"
                >
                  INFRARED (IR)
                </text>

                {/* Axes */}
                <line
                  x1={specGeom.gx}
                  y1={specGeom.gy}
                  x2={specGeom.gx}
                  y2={specGeom.gy + specGeom.gh}
                  stroke="#64748b"
                  strokeWidth="1.6"
                />
                <line
                  x1={specGeom.gx}
                  y1={specGeom.gy + specGeom.gh}
                  x2={specGeom.gx + specGeom.gw}
                  y2={specGeom.gy + specGeom.gh}
                  stroke="#64748b"
                  strokeWidth="1.6"
                />

                {/* Clipped Plot Area */}
                <g clipPath="url(#t10-spec-plot-clip)">
                  {/* Faint strictly nested reference curves (3500 K, 5800 K, 9500 K) */}
                  {refCurves.map((rc) => (
                    <path
                      key={rc.T}
                      d={rc.d}
                      fill="none"
                      stroke={rc.color}
                      strokeOpacity="0.32"
                      strokeWidth="1.5"
                      strokeDasharray="4 4"
                    />
                  ))}

                  {/* Wien's Displacement Locus */}
                  <path
                    d={wienLocusD}
                    fill="none"
                    stroke="#fde047"
                    strokeOpacity="0.48"
                    strokeWidth="1.3"
                    strokeDasharray="3 3"
                  />

                  {/* Live Glowing Area + Curve */}
                  <path d={liveAreaD} fill="url(#t10-live-bb-fill)" />
                  <path
                    d={liveCurveD}
                    fill="none"
                    stroke={bbAppearance.coreHex}
                    strokeWidth="3.2"
                    strokeLinecap="round"
                  />
                </g>

                {/* Reference Curve Labels anchored cleanly on descending right shoulders */}
                {refCurves.map((rc) => {
                  if (rc.ly < specGeom.gy + 8 || rc.ly > specGeom.gy + specGeom.gh - 8) return null;
                  return (
                    <text
                      key={`lbl-${rc.T}`}
                      x={Math.min(specGeom.gx + specGeom.gw - 36, rc.lx + 4)}
                      y={rc.ly - 5}
                      fontSize="8.4"
                      fontWeight="700"
                      fontFamily="JetBrains Mono, monospace"
                      fill={rc.color}
                      opacity="0.82"
                    >
                      {rc.T} K
                    </text>
                  );
                })}

                {/* Vertical Wien Peak Indicator */}
                <line
                  x1={livePeakX}
                  y1={livePeakY}
                  x2={livePeakX}
                  y2={specGeom.gy + specGeom.gh}
                  stroke="#facc15"
                  strokeWidth="1.5"
                  strokeDasharray="4 3"
                />
                <circle cx={livePeakX} cy={livePeakY} r="9" fill="#facc15" opacity="0.22" />
                <circle cx={livePeakX} cy={livePeakY} r="4.8" fill="#facc15" stroke="#0f172a" strokeWidth="1.4" />

                {/* Clean Collision-Free Peak Readout Pill with True SVG Subscript */}
                {(() => {
                  const pillW = 86;
                  const pillH = 20;
                  const shiftLeft = livePeakX > specGeom.gx + specGeom.gw - 108;
                  const rawPillX = shiftLeft ? livePeakX - pillW - 8 : livePeakX + 8;
                  const pillX = Math.max(specGeom.gx + 4, Math.min(specGeom.gx + specGeom.gw - pillW - 4, rawPillX));
                  const pillY = Math.max(specGeom.gy + 4, Math.min(specGeom.gy + specGeom.gh - pillH - 4, livePeakY - 24));
                  return (
                    <g>
                      <rect
                        x={pillX}
                        y={pillY}
                        width={pillW}
                        height={pillH}
                        rx="4"
                        fill="#0b1120"
                        fillOpacity="0.86"
                        stroke="#facc15"
                        strokeOpacity="0.55"
                        strokeWidth="0.9"
                      />
                      <text
                        x={pillX + pillW / 2}
                        y={pillY + 13.5}
                        textAnchor="middle"
                        fill="#facc15"
                        fontSize="10.5"
                        fontWeight="600"
                        fontFamily="JetBrains Mono, monospace"
                      >
                        λ<tspan baselineShift="sub" fontSize="8">m</tspan> = {lambdaPeakNm.toFixed(0)} nm
                      </text>
                    </g>
                  );
                })()}

                {/* X-axis ticks */}
                {[400, 800, 1200, 1600, 2000].map((nmTick) => (
                  <text
                    key={nmTick}
                    x={specGeom.nmToX(nmTick)}
                    y={specGeom.gy + specGeom.gh + 17}
                    textAnchor="middle"
                    fontSize="9.2"
                    fontFamily="JetBrains Mono, monospace"
                    fill="#94a3b8"
                  >
                    {nmTick}
                  </text>
                ))}
                <text
                  x={specGeom.gx + specGeom.gw / 2}
                  y={289}
                  textAnchor="middle"
                  fontSize="10.2"
                  fontWeight="700"
                  fontFamily="Inter, sans-serif"
                  fill="#cbd5e1"
                >
                  Wavelength λ (nm)
                </text>
                <text
                  x={15}
                  y={specGeom.gy + specGeom.gh / 2}
                  textAnchor="middle"
                  fontSize="10"
                  fontWeight="700"
                  fontFamily="Inter, sans-serif"
                  fill="#cbd5e1"
                  transform={`rotate(-90 15 ${specGeom.gy + specGeom.gh / 2})`}
                >
                  Spectral Intensity E
                  <tspan baselineShift="sub" fontSize="7.5">λ</tspan>
                </text>
              </svg>
            </div>
          </div>

          {/* 5 Telemetry Cards (Proper HTML <sub>, zero raw underscores) */}
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-2.5">
            <div className="rounded-xl bg-slate-900/90 border border-slate-800 p-3">
              <div className="text-[10px] tracking-wider text-slate-400 font-semibold">
                <span className="uppercase">Peak Wavelength</span> λ<sub>m</sub>
              </div>
              <div className="mt-1 text-sm sm:text-base font-bold font-mono text-amber-300">
                {lambdaPeakNm.toFixed(0)} nm
              </div>
            </div>
            <div className="rounded-xl bg-slate-900/90 border border-slate-800 p-3">
              <div className="text-[10px] tracking-wider text-slate-400 font-semibold">
                <span className="uppercase">Stefan</span> (T / T<sub>Sun</sub>)⁴
              </div>
              <div className="mt-1 text-sm sm:text-base font-bold font-mono text-cyan-300">
                {stefanRatioSun < 0.1 ? stefanRatioSun.toFixed(3) : stefanRatioSun.toFixed(2)}× Sun
              </div>
            </div>
            <div className="rounded-xl bg-slate-900/90 border border-slate-800 p-3">
              <div className="text-[10px] tracking-wider text-slate-400 font-semibold">
                <span className="uppercase">Emitted Flux</span> σT⁴
              </div>
              <div className="mt-1 text-sm sm:text-base font-bold font-mono text-emerald-300">
                {stefanFluxMWm2.toFixed(2)} MW m⁻²
              </div>
            </div>
            <div className="rounded-xl bg-slate-900/90 border border-slate-800 p-3">
              <div className="text-[10px] tracking-wider text-slate-400 font-semibold">
                <span className="uppercase">Spectral Band</span>
              </div>
              <div className="mt-1 text-xs sm:text-sm font-bold font-mono text-white">
                {lambdaPeakNm < 380 ? 'Ultraviolet' : lambdaPeakNm <= 750 ? 'Visible' : 'Infrared'}
              </div>
            </div>
            <div className="rounded-xl bg-slate-900/90 border border-slate-800 p-3 col-span-2 sm:col-span-1">
              <div className="text-[10px] tracking-wider text-slate-400 font-semibold">
                <span className="uppercase">Classification</span>
              </div>
              <div className="mt-1 text-xs font-bold font-mono" style={{ color: bbAppearance.coreHex }}>
                {bbAppearance.spectralClass}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
