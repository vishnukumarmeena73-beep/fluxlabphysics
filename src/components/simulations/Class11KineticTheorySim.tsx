import React, { useEffect, useMemo, useRef, useState } from 'react';

type SimTab = 'chamber' | 'mfp_dof';
type GasSpecies = 'He' | 'N2' | 'Ar' | 'mix';
type Tab2SubMode = 'mfp' | 'dof';
type DofPresetKey = 'mono' | 'dia_rigid' | 'dia_hot' | 'poly' | 'solid';

const R_GAS = 8.314; // J / (mol K)
const K_B = 1.380649e-23; // J / K
const EV_TO_J = 1.602176634e-19;

const GAS_META: Record<
  Exclude<GasSpecies, 'mix'>,
  { name: string; molarMassKg: number; uMass: number; color: string }
> = {
  He: { name: 'Helium (4 u)', molarMassKg: 0.004, uMass: 4, color: '#22d3ee' },
  N2: { name: 'Nitrogen (28 u)', molarMassKg: 0.028, uMass: 28, color: '#38bdf8' },
  Ar: { name: 'Argon (40 u)', molarMassKg: 0.04, uMass: 40, color: '#f59e0b' },
};

interface DofModelSpec {
  label: string;
  shortTag: string;
  example: string;
  trans: number;
  rot: number;
  vib: number; // active quadratic terms (2 per vib mode; 6 for 3D solid)
  isSolid?: boolean;
}

const DOF_MODELS: Record<DofPresetKey, DofModelSpec> = {
  mono: {
    label: 'Monoatomic (He, f = 3)',
    shortTag: 'MONOATOMIC POINT ATOM',
    example: 'He, Ne, Ar',
    trans: 3,
    rot: 0,
    vib: 0,
  },
  dia_rigid: {
    label: 'Rigid Diatomic (N₂/O₂, f = 5)',
    shortTag: 'RIGID DIATOMIC DUMBBELL',
    example: 'N₂, O₂, H₂ (Room T)',
    trans: 3,
    rot: 2,
    vib: 0,
  },
  dia_hot: {
    label: 'Hot Vibrating Diatomic (f = 7)',
    shortTag: 'NON-RIGID VIBRATING DIATOMIC',
    example: 'O₂, N₂, CO (High T)',
    trans: 3,
    rot: 2,
    vib: 2,
  },
  poly: {
    label: 'Non-Linear Polyatomic (H₂O, f = 6)',
    shortTag: 'BENT NON-LINEAR POLYATOMIC',
    example: 'H₂O, CH₄, NH₃',
    trans: 3,
    rot: 3,
    vib: 0,
  },
  solid: {
    label: 'Crystalline Solid (Dulong–Petit, f = 6)',
    shortTag: '3D LATTICE OSCILLATOR',
    example: 'Cu, Al, Fe Crystal Lattice',
    trans: 0,
    rot: 0,
    vib: 6,
    isSolid: true,
  },
};

function computeSpeeds(molarMassKg: number, tK: number) {
  const base = Math.sqrt((R_GAS * tK) / molarMassKg);
  return {
    vMp: Math.SQRT2 * base,
    vAvg: Math.sqrt(8 / Math.PI) * base,
    vRms: Math.sqrt(3) * base,
  };
}

// Maxwell-Boltzmann speed density normalized cleanly on unit interval shape
function maxwellPdf(v: number, molarMassKg: number, tK: number): number {
  const a = molarMassKg / (2 * R_GAS * tK);
  return 4 * Math.PI * Math.pow(a / Math.PI, 1.5) * v * v * Math.exp(-a * v * v);
}

// Inverse quantile-like generator via 3 Gaussian components for physical speed distribution
function sampleMaxwellSpeed(molarMassKg: number, tK: number): number {
  const sigma = Math.sqrt((R_GAS * tK) / molarMassKg);
  const randn = () => {
    const u1 = Math.max(1e-7, Math.random());
    const u2 = Math.random();
    return Math.sqrt(-2 * Math.log(u1)) * Math.cos(2 * Math.PI * u2);
  };
  const vx = randn() * sigma;
  const vy = randn() * sigma;
  const vz = randn() * sigma;
  return Math.sqrt(vx * vx + vy * vy + vz * vz);
}

interface GasParticle {
  xNorm: number; // 0..1 within current chamber width
  yNorm: number; // 0..1 within chamber height
  ux: number; // unit direction x
  uy: number; // unit direction y
  speedPhys: number; // m/s
  species: 'He' | 'N2' | 'Ar';
}

interface WallFlash {
  wall: 'left' | 'right' | 'top' | 'bottom';
  posNorm: number; // along wall
  alpha: number;
  color: string;
}

interface MfpParticle {
  x: number; // 0..1
  y: number; // 0..1
  z: number; // 0..1 within thin virtual slab for 3D cross-section pi d^2
  vx: number;
  vy: number;
  vz: number;
}

interface ShockRing {
  x: number;
  y: number;
  age: number; // 0..1
}

function speedToColor(speedPhys: number): string {
  if (speedPhys < 380) return '#38bdf8';
  if (speedPhys < 680) return '#22d3ee';
  if (speedPhys < 1100) return '#fbbf24';
  return '#fb7185';
}

export const Class11KineticTheorySim: React.FC = () => {
  const prefersReduced =
    typeof window !== 'undefined' &&
    window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

  const [activeTab, setActiveTab] = useState<SimTab>('chamber');

  // === TAB 1 STATE ===
  const [gasSpecies, setGasSpecies] = useState<GasSpecies>('N2');
  const [tempK, setTempK] = useState<number>(300);
  const [volPct, setVolPct] = useState<number>(85);
  const [particleCount, setParticleCount] = useState<number>(50);
  const [t1Playing, setT1Playing] = useState<boolean>(!prefersReduced);
  const [wallImpactRate, setWallImpactRate] = useState<number>(128);

  const t1WrapRef = useRef<HTMLDivElement | null>(null);
  const t1CanvasRef = useRef<HTMLCanvasElement | null>(null);
  const particlesRef = useRef<GasParticle[]>([]);
  const flashesRef = useRef<WallFlash[]>([]);
  const prevStateRef = useRef<{ gas: GasSpecies; temp: number; count: number }>({
    gas: 'N2',
    temp: 300,
    count: 50,
  });
  const impactTimesRef = useRef<number[]>([]);

  // === TAB 2 STATE ===
  const [t2Sub, setT2Sub] = useState<Tab2SubMode>('mfp');
  const [densityE25, setDensityE25] = useState<number>(2.5); // x 10^25 m^-3
  const [diameterA, setDiameterA] = useState<number>(3.0); // Angstroms
  const [mfpTempK, setMfpTempK] = useState<number>(300);
  const [mfpPlaying, setMfpPlaying] = useState<boolean>(!prefersReduced);
  const [mfpMetrics, setMfpMetrics] = useState<{
    measuredNm: number;
    collisions: number;
  }>({ measuredNm: 99.6, collisions: 0 });

  const [dofKey, setDofKey] = useState<DofPresetKey>('dia_rigid');
  const dofPhaseRef = useRef<number>(0);

  const t2WrapRef = useRef<HTMLDivElement | null>(null);
  const t2CanvasRef = useRef<HTMLCanvasElement | null>(null);
  const mfpStateRef = useRef<{
    hero: MfpParticle;
    others: MfpParticle[];
    trail: Array<{ x: number; y: number }>;
    rings: ShockRing[];
    lastColX: number;
    lastColY: number;
    segLengthsPx: number[];
    colCount: number;
    cooldown: number;
  }>({
    hero: { x: 0.5, y: 0.5, z: 0.5, vx: 0.42, vy: 0.31, vz: 0.19 },
    others: [],
    trail: [{ x: 0.5, y: 0.5 }],
    rings: [],
    lastColX: 0.5,
    lastColY: 0.5,
    segLengthsPx: [],
    colCount: 0,
    cooldown: 0,
  });

  // Ensure Tab 1 particles initialize / adapt cleanly on gas/temp/count change
  const rebuildOrScaleParticles = (nextGas: GasSpecies, nextT: number, nextCount: number) => {
    const prev = prevStateRef.current;
    const oldList = particlesRef.current;

    if (oldList.length === 0 || prev.gas !== nextGas || oldList.length !== nextCount) {
      const nextList: GasParticle[] = [];
      for (let i = 0; i < nextCount; i++) {
        const sp: 'He' | 'N2' | 'Ar' =
          nextGas === 'mix' ? (i % 2 === 0 ? 'He' : 'Ar') : nextGas;
        const ang = Math.random() * Math.PI * 2;
        nextList.push({
          xNorm: 0.06 + Math.random() * 0.88,
          yNorm: 0.06 + Math.random() * 0.88,
          ux: Math.cos(ang),
          uy: Math.sin(ang),
          speedPhys: sampleMaxwellSpeed(GAS_META[sp].molarMassKg, nextT),
          species: sp,
        });
      }
      particlesRef.current = nextList;
    } else if (prev.temp !== nextT) {
      const ratio = Math.sqrt(nextT / Math.max(1, prev.temp));
      for (const p of oldList) {
        p.speedPhys *= ratio;
      }
    }

    prevStateRef.current = { gas: nextGas, temp: nextT, count: nextCount };
  };

  useEffect(() => {
    rebuildOrScaleParticles(gasSpecies, tempK, particleCount);
  }, [gasSpecies, tempK, particleCount]);

  // Preset helper for Tab 1
  const applyPreset = (
    gas: GasSpecies,
    t: number,
    vPct: number,
    cnt: number,
  ) => {
    setGasSpecies(gas);
    setTempK(t);
    setVolPct(vPct);
    setParticleCount(cnt);
    setT1Playing(!prefersReduced);
  };

  // Telemetry computations for Tab 1
  const tab1Telemetry = useMemo(() => {
    const avgKeMeV = (1.5 * K_B * tempK * 1000) / EV_TO_J;
    // Reference 101.3 kPa at 300 K, 100% V, N=50 -> P scales strictly with (N/50)*(T/300)*(100/V)
    const pressureKPa = 101.325 * (particleCount / 50) * (tempK / 300) * (100 / volPct);
    const he = computeSpeeds(GAS_META.He.molarMassKg, tempK);
    const n2 = computeSpeeds(GAS_META.N2.molarMassKg, tempK);
    const ar = computeSpeeds(GAS_META.Ar.molarMassKg, tempK);
    const active = gasSpecies === 'He' ? he : gasSpecies === 'Ar' ? ar : n2;
    return { avgKeMeV, pressureKPa, he, n2, ar, active };
  }, [gasSpecies, tempK, volPct, particleCount]);

  // Physics + Render Loop for Tab 1
  useEffect(() => {
    if (activeTab !== 'chamber') return;
    const wrap = t1WrapRef.current;
    const canvas = t1CanvasRef.current;
    if (!wrap || !canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let rafId = 0;
    let lastTs = performance.now();
    let uiTimer = 0;

    const drawFrame = (dtSec: number, advance: boolean) => {
      const w = wrap.clientWidth || 720;
      const isNarrow = w < 640;
      const h = isNarrow ? 560 : 390;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);

      if (canvas.width !== Math.round(w * dpr) || canvas.height !== Math.round(h * dpr)) {
        canvas.width = Math.round(w * dpr);
        canvas.height = Math.round(h * dpr);
        canvas.style.width = `${w}px`;
        canvas.style.height = `${h}px`;
      }

      const leftBox = isNarrow
        ? { x: 14, y: 12, w: w - 28, h: 254 }
        : { x: 16, y: 16, w: Math.round(w * 0.48), h: h - 32 };
      const rightBox = isNarrow
        ? { x: 14, y: 278, w: w - 28, h: 268 }
        : { x: leftBox.x + leftBox.w + 16, y: 16, w: w - (leftBox.x + leftBox.w + 32), h: h - 32 };

      const chPad = 14;
      const maxChamberW = leftBox.w - chPad * 2 - 22;
      const chamberX = leftBox.x + chPad;
      const chamberY = leftBox.y + 34;
      const chamberH = leftBox.h - 52;
      const chamberW = maxChamberW * (volPct / 100);

      // Step particle positions when playing
      const particles = particlesRef.current;
      const flashes = flashesRef.current;
      const nowMs = performance.now();

      if (advance && particles.length > 0) {
        // Map physical speed (~500 m/s -> ~0.55 chamber widths/sec) for calm crisp motion
        const pxScale = 0.00088;
        for (const p of particles) {
          const stepNormX = (p.ux * p.speedPhys * pxScale * dtSec * 100) / volPct;
          const stepNormY = p.uy * p.speedPhys * pxScale * dtSec;
          p.xNorm += stepNormX;
          p.yNorm += stepNormY;

          const col =
            gasSpecies === 'mix'
              ? p.species === 'He'
                ? '#22d3ee'
                : '#f59e0b'
              : speedToColor(p.speedPhys);

          if (p.xNorm <= 0.025) {
            p.xNorm = 0.025;
            p.ux = Math.abs(p.ux);
            flashes.push({ wall: 'left', posNorm: p.yNorm, alpha: 0.9, color: col });
            impactTimesRef.current.push(nowMs);
          } else if (p.xNorm >= 0.975) {
            p.xNorm = 0.975;
            p.ux = -Math.abs(p.ux);
            flashes.push({ wall: 'right', posNorm: p.yNorm, alpha: 0.9, color: col });
            impactTimesRef.current.push(nowMs);
          }

          if (p.yNorm <= 0.03) {
            p.yNorm = 0.03;
            p.uy = Math.abs(p.uy);
            flashes.push({ wall: 'top', posNorm: p.xNorm, alpha: 0.75, color: col });
            impactTimesRef.current.push(nowMs);
          } else if (p.yNorm >= 0.97) {
            p.yNorm = 0.97;
            p.uy = -Math.abs(p.uy);
            flashes.push({ wall: 'bottom', posNorm: p.xNorm, alpha: 0.75, color: col });
            impactTimesRef.current.push(nowMs);
          }
        }

        // Elastic pairwise collisions (keep visual trajectories authentic & random!)
        for (let i = 0; i < particles.length; i++) {
          const a = particles[i];
          const ax = a.xNorm * chamberW;
          const ay = a.yNorm * chamberH;
          const ra = a.species === 'He' ? 3.5 : a.species === 'Ar' ? 6.0 : 4.5;
          for (let j = i + 1; j < particles.length; j++) {
            const b = particles[j];
            const bx = b.xNorm * chamberW;
            const by = b.yNorm * chamberH;
            const rb = b.species === 'He' ? 3.5 : b.species === 'Ar' ? 6.0 : 4.5;
            const minD = ra + rb;
            const dx = bx - ax;
            const dy = by - ay;
            const d2 = dx * dx + dy * dy;
            if (d2 > 0.001 && d2 < minD * minD) {
              const dist = Math.sqrt(d2);
              const nx = dx / dist;
              const ny = dy / dist;
              const vax = a.ux * a.speedPhys;
              const vay = a.uy * a.speedPhys;
              const vbx = b.ux * b.speedPhys;
              const vby = b.uy * b.speedPhys;
              const relVn = (vax - vbx) * nx + (vay - vby) * ny;
              if (relVn > 0) {
                const ma = GAS_META[a.species].uMass;
                const mb = GAS_META[b.species].uMass;
                const jImp = (2 * relVn) / (ma + mb);
                const nvax = vax - jImp * mb * nx;
                const nvay = vay - jImp * mb * ny;
                const nvbx = vbx + jImp * ma * nx;
                const nvby = vby + jImp * ma * ny;
                const sa = Math.hypot(nvax, nvay) || 1;
                const sb = Math.hypot(nvbx, nvby) || 1;
                // Soft blend to prevent extreme speed outliers in 2D collisions
                a.ux = nvax / sa;
                a.uy = nvay / sa;
                a.speedPhys = 0.75 * a.speedPhys + 0.25 * sa;
                b.ux = nvbx / sb;
                b.uy = nvby / sb;
                b.speedPhys = 0.75 * b.speedPhys + 0.25 * sb;
              }
              const overlap = (minD - dist) * 0.52;
              a.xNorm = Math.max(0.03, Math.min(0.97, a.xNorm - (nx * overlap) / chamberW));
              a.yNorm = Math.max(0.03, Math.min(0.97, a.yNorm - (ny * overlap) / chamberH));
              b.xNorm = Math.max(0.03, Math.min(0.97, b.xNorm + (nx * overlap) / chamberW));
              b.yNorm = Math.max(0.03, Math.min(0.97, b.yNorm + (ny * overlap) / chamberH));
            }
          }
        }

        // Decay flashes
        for (let k = flashes.length - 1; k >= 0; k--) {
          flashes[k].alpha -= dtSec * 3.2;
          if (flashes[k].alpha <= 0) flashes.splice(k, 1);
        }

        // Prune wall impacts older than 1.0s
        while (impactTimesRef.current.length > 0 && nowMs - impactTimesRef.current[0] > 1000) {
          impactTimesRef.current.shift();
        }
        uiTimer += dtSec;
        if (uiTimer > 0.25) {
          uiTimer = 0;
          setWallImpactRate(impactTimesRef.current.length);
        }
      }

      // === DRAW CANVAS ===
      ctx.save();
      ctx.scale(dpr, dpr);
      ctx.clearRect(0, 0, w, h);

      // Left Panel Card: Gas Chamber
      ctx.fillStyle = '#0f172a';
      ctx.strokeStyle = '#1e293b';
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.roundRect(leftBox.x, leftBox.y, leftBox.w, leftBox.h, 12);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = '#94a3b8';
      ctx.font = '700 10px "Plus Jakarta Sans", sans-serif';
      ctx.textAlign = 'left';
      ctx.fillText(
        gasSpecies === 'mix'
          ? leftBox.w < 340
            ? '2D MIX: CYAN He (4u) • AMBER Ar (40u)'
            : '2D MIXTURE CHAMBER (CYAN: He 4 u  •  AMBER: Ar 40 u)'
          : `2D ELASTIC GAS CHAMBER (${GAS_META[gasSpecies].name.toUpperCase()})`,
        leftBox.x + 14,
        leftBox.y + 20,
      );

      // Outer full track outline (shows unused piston displacement region)
      ctx.strokeStyle = '#1e293b';
      ctx.lineWidth = 1.5;
      ctx.strokeRect(chamberX, chamberY, maxChamberW, chamberH);

      // Active compressed chamber background glow
      ctx.fillStyle = '#090e1a';
      ctx.fillRect(chamberX, chamberY, chamberW, chamberH);

      // Chamber walls
      ctx.strokeStyle = '#475569';
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.moveTo(chamberX + chamberW, chamberY);
      ctx.lineTo(chamberX, chamberY);
      ctx.lineTo(chamberX, chamberY + chamberH);
      ctx.lineTo(chamberX + chamberW, chamberY + chamberH);
      ctx.stroke();

      // Wall collision flashes
      for (const f of flashes) {
        ctx.save();
        ctx.globalAlpha = Math.max(0, Math.min(1, f.alpha));
        ctx.strokeStyle = f.color;
        ctx.lineWidth = 4;
        ctx.lineCap = 'round';
        ctx.beginPath();
        if (f.wall === 'left' || f.wall === 'right') {
          const wx = f.wall === 'left' ? chamberX : chamberX + chamberW;
          const wy = chamberY + f.posNorm * chamberH;
          ctx.moveTo(wx, Math.max(chamberY + 4, wy - 9));
          ctx.lineTo(wx, Math.min(chamberY + chamberH - 4, wy + 9));
        } else {
          const wy = f.wall === 'top' ? chamberY : chamberY + chamberH;
          const wx = chamberX + f.posNorm * chamberW;
          ctx.moveTo(Math.max(chamberX + 4, wx - 9), wy);
          ctx.lineTo(Math.min(chamberX + chamberW - 4, wx + 9), wy);
        }
        ctx.stroke();
        ctx.restore();
      }

      // Movable Right Piston + Handle Rod
      const pistonX = chamberX + chamberW;
      ctx.fillStyle = '#64748b';
      ctx.fillRect(pistonX, chamberY - 2, 9, chamberH + 4);
      ctx.fillStyle = '#94a3b8';
      ctx.fillRect(pistonX + 9, chamberY + chamberH * 0.5 - 6, leftBox.x + leftBox.w - 10 - (pistonX + 9), 12);

      // Particles inside chamber
      for (const p of particles) {
        const px = chamberX + p.xNorm * chamberW;
        const py = chamberY + p.yNorm * chamberH;
        const rad =
          gasSpecies === 'mix'
            ? p.species === 'He'
              ? 3.5
              : 6.2
            : 4.5;
        const col =
          gasSpecies === 'mix'
            ? p.species === 'He'
              ? '#22d3ee'
              : '#f59e0b'
            : speedToColor(p.speedPhys);

        ctx.fillStyle = col;
        ctx.beginPath();
        ctx.arc(px, py, rad, 0, Math.PI * 2);
        ctx.fill();

        if (gasSpecies === 'mix') {
          ctx.strokeStyle = 'rgba(255,255,255,0.45)';
          ctx.lineWidth = 0.8;
          ctx.stroke();
        }
      }

      // Volume tag beneath piston
      ctx.fillStyle = '#38bdf8';
      ctx.font = '700 10px "JetBrains Mono", monospace';
      ctx.textAlign = 'center';
      ctx.fillText(`V = ${volPct}%   •   T = ${tempK} K`, chamberX + chamberW * 0.5, chamberY + chamberH + 13);

      // === RIGHT PANEL: LIVE SPEED DISTRIBUTION CURVE & HISTOGRAM ===
      ctx.fillStyle = '#0f172a';
      ctx.strokeStyle = '#1e293b';
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.roundRect(rightBox.x, rightBox.y, rightBox.w, rightBox.h, 12);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = '#94a3b8';
      ctx.font = '700 10px "Plus Jakarta Sans", sans-serif';
      ctx.textAlign = 'left';
      ctx.fillText(
        gasSpecies === 'mix'
          ? 'SPEED DISTRIBUTION: LIGHT He vs. HEAVY Ar'
          : 'MAXWELL SPEED DISTRIBUTION & HISTOGRAM',
        rightBox.x + 14,
        rightBox.y + 20,
      );

      const gx0 = rightBox.x + 36;
      const gy0 = rightBox.y + 38;
      const gw = rightBox.w - 50;
      const gh = rightBox.h - 76;
      const vMax = gasSpecies === 'He' || gasSpecies === 'mix' ? 3000 : 1600;

      // Grid & Axes
      ctx.strokeStyle = '#1e293b';
      ctx.lineWidth = 1;
      for (let gi = 1; gi <= 3; gi++) {
        const yLine = gy0 + gh * (gi / 4);
        ctx.beginPath();
        ctx.moveTo(gx0, yLine);
        ctx.lineTo(gx0 + gw, yLine);
        ctx.stroke();
      }
      ctx.strokeStyle = '#475569';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(gx0, gy0);
      ctx.lineTo(gx0, gy0 + gh);
      ctx.lineTo(gx0 + gw, gy0 + gh);
      ctx.stroke();

      // X-axis speed ticks
      ctx.fillStyle = '#94a3b8';
      ctx.font = '600 9px "JetBrains Mono", monospace';
      ctx.textAlign = 'center';
      const ticks = 4;
      for (let ti = 0; ti <= ticks; ti++) {
        const vv = Math.round((vMax * ti) / ticks);
        const tx = gx0 + (gw * ti) / ticks;
        ctx.fillText(`${vv}`, tx, gy0 + gh + 14);
      }
      ctx.fillText('Molecular Speed v (m/s)', gx0 + gw * 0.5, gy0 + gh + 29);

      if (gasSpecies === 'mix') {
        // Plot both He (cyan) & Ar (amber) curves cleanly normalized against peak of Ar
        const sHe = computeSpeeds(GAS_META.He.molarMassKg, tempK);
        const sAr = computeSpeeds(GAS_META.Ar.molarMassKg, tempK);
        const maxPdfAr = maxwellPdf(sAr.vMp, GAS_META.Ar.molarMassKg, tempK);

        const drawCurve = (mMass: number, strokeCol: string, fillCol: string) => {
          ctx.beginPath();
          const steps = 90;
          for (let si = 0; si <= steps; si++) {
            const v = (vMax * si) / steps;
            const yVal = Math.min(1.02, maxwellPdf(v, mMass, tempK) / maxPdfAr);
            const px = gx0 + (gw * si) / steps;
            const py = gy0 + gh - yVal * gh * 0.88;
            if (si === 0) ctx.moveTo(px, gy0 + gh);
            ctx.lineTo(px, py);
          }
          ctx.strokeStyle = strokeCol;
          ctx.lineWidth = 2.4;
          ctx.stroke();
          ctx.lineTo(gx0 + gw, gy0 + gh);
          ctx.closePath();
          ctx.fillStyle = fillCol;
          ctx.fill();
        };

        drawCurve(GAS_META.Ar.molarMassKg, '#f59e0b', 'rgba(245,158,11,0.18)');
        drawCurve(GAS_META.He.molarMassKg, '#22d3ee', 'rgba(34,211,238,0.15)');

        // Vertical v_rms markers for Ar and He
        const drawRmsLine = (vr: number, col: string, lbl: string, yOff: number) => {
          const xPos = gx0 + Math.min(1, vr / vMax) * gw;
          ctx.strokeStyle = col;
          ctx.setLineDash([4, 3]);
          ctx.beginPath();
          ctx.moveTo(xPos, gy0 + 10);
          ctx.lineTo(xPos, gy0 + gh);
          ctx.stroke();
          ctx.setLineDash([]);
          ctx.fillStyle = col;
          ctx.font = '800 9px "JetBrains Mono", monospace';
          ctx.textAlign = xPos > gx0 + gw - 70 ? 'right' : 'left';
          ctx.fillText(lbl, xPos + (xPos > gx0 + gw - 70 ? -4 : 4), gy0 + yOff);
        };
        drawRmsLine(sAr.vRms, '#fbbf24', `Ar v_rms=${Math.round(sAr.vRms)}`, 20);
        drawRmsLine(sHe.vRms, '#22d3ee', `He v_rms=${Math.round(sHe.vRms)}`, 36);
      } else {
        // Single species: live binned histogram + smooth Maxwell curve + v_mp, v_avg, v_rms markers
        const spMeta = GAS_META[gasSpecies];
        const sp = computeSpeeds(spMeta.molarMassKg, tempK);
        const maxPdf = maxwellPdf(sp.vMp, spMeta.molarMassKg, tempK);

        // Live Histogram
        const binCount = 14;
        const binWidthV = vMax / binCount;
        const bins = new Array<number>(binCount).fill(0);
        for (const p of particles) {
          const idx = Math.min(binCount - 1, Math.max(0, Math.floor(p.speedPhys / binWidthV)));
          bins[idx]++;
        }
        const totalP = Math.max(1, particles.length);
        for (let bi = 0; bi < binCount; bi++) {
          const empiricalPdf = bins[bi] / (totalP * binWidthV);
          const normH = Math.min(1.0, empiricalPdf / (maxPdf * 1.05));
          const bx = gx0 + (bi / binCount) * gw + 1.5;
          const bw = gw / binCount - 3;
          const bh = normH * gh * 0.86;
          ctx.fillStyle = 'rgba(56,189,248,0.22)';
          ctx.fillRect(bx, gy0 + gh - bh, bw, bh);
        }

        // Smooth Theoretical Envelope
        ctx.beginPath();
        const steps = 90;
        for (let si = 0; si <= steps; si++) {
          const v = (vMax * si) / steps;
          const normY = maxwellPdf(v, spMeta.molarMassKg, tempK) / (maxPdf * 1.05);
          const px = gx0 + (gw * si) / steps;
          const py = gy0 + gh - normY * gh * 0.86;
          if (si === 0) ctx.moveTo(px, py);
          else ctx.lineTo(px, py);
        }
        ctx.strokeStyle = '#38bdf8';
        ctx.lineWidth = 2.6;
        ctx.stroke();

        // Three vertical dashed speed markers (staggered label heights -> 0 overlap!)
        const markers = [
          { v: sp.vMp, col: '#38bdf8', lbl: `v_mp ${Math.round(sp.vMp)}`, yTop: gy0 + 18 },
          { v: sp.vAvg, col: '#34d399', lbl: `v_avg ${Math.round(sp.vAvg)}`, yTop: gy0 + 34 },
          { v: sp.vRms, col: '#fbbf24', lbl: `v_rms ${Math.round(sp.vRms)}`, yTop: gy0 + 50 },
        ];
        for (const m of markers) {
          const mx = gx0 + Math.min(1, m.v / vMax) * gw;
          ctx.strokeStyle = m.col;
          ctx.lineWidth = 1.4;
          ctx.setLineDash([4, 3]);
          ctx.beginPath();
          ctx.moveTo(mx, m.yTop + 4);
          ctx.lineTo(mx, gy0 + gh);
          ctx.stroke();
          ctx.setLineDash([]);
          ctx.fillStyle = m.col;
          ctx.font = '800 9px "JetBrains Mono", monospace';
          ctx.textAlign = mx > gx0 + gw - 74 ? 'right' : 'left';
          ctx.fillText(m.lbl, mx + (mx > gx0 + gw - 74 ? -3 : 3), m.yTop);
        }
      }

      ctx.restore();
    };

    const ro = new ResizeObserver(() => drawFrame(0, false));
    ro.observe(wrap);

    if (!t1Playing) {
      drawFrame(0, false);
      return () => ro.disconnect();
    }

    const tick = (ts: number) => {
      const dt = Math.min(0.038, Math.max(0.004, (ts - lastTs) / 1000));
      lastTs = ts;
      drawFrame(dt, true);
      rafId = requestAnimationFrame(tick);
    };
    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      ro.disconnect();
    };
  }, [activeTab, gasSpecies, tempK, volPct, particleCount, t1Playing]);

  // === TAB 2A: INITIALIZE MEAN FREE PATH PARTICLES ===
  const resetMfpParticles = (densVal: number, diamVal: number) => {
    const othersCount = Math.round(densVal * 15); // 15..75 particles
    const others: MfpParticle[] = [];
    for (let i = 0; i < othersCount; i++) {
      const theta = Math.random() * Math.PI * 2;
      const phi = (Math.random() - 0.5) * 1.1;
      const sp = 0.28 + Math.random() * 0.25;
      others.push({
        x: 0.08 + Math.random() * 0.84,
        y: 0.08 + Math.random() * 0.84,
        z: Math.random(),
        vx: sp * Math.cos(theta) * Math.cos(phi),
        vy: sp * Math.sin(theta) * Math.cos(phi),
        vz: sp * Math.sin(phi),
      });
    }
    const theoryNm =
      (1 / (Math.SQRT2 * densVal * 1e25 * Math.PI * Math.pow(diamVal * 1e-10, 2))) * 1e9;
    mfpStateRef.current = {
      hero: { x: 0.5, y: 0.5, z: 0.5, vx: 0.42, vy: 0.29, vz: 0.12 },
      others,
      trail: [{ x: 0.5, y: 0.5 }],
      rings: [],
      lastColX: 0.5,
      lastColY: 0.5,
      segLengthsPx: [],
      colCount: 0,
      cooldown: 0,
    };
    setMfpMetrics({ measuredNm: theoryNm, collisions: 0 });
  };

  useEffect(() => {
    resetMfpParticles(densityE25, diameterA);
  }, [densityE25, diameterA]);

  // Tab 2 Theoretical Values
  const mfpTheory = useMemo(() => {
    const nSI = densityE25 * 1e25;
    const dSI = diameterA * 1e-10;
    const ellSI = 1 / (Math.SQRT2 * nSI * Math.PI * dSI * dSI);
    const ellNm = ellSI * 1e9;
    const vAvg = computeSpeeds(0.028, mfpTempK).vAvg;
    const freqGHz = vAvg / ellSI / 1e9;
    return { ellNm, vAvg, freqGHz };
  }, [densityE25, diameterA, mfpTempK]);

  const dofSpec = DOF_MODELS[dofKey];
  const dofTotalF = dofSpec.trans + dofSpec.rot + dofSpec.vib;
  const dofGamma = dofSpec.isSolid ? null : 1 + 2 / dofTotalF;

  // Physics + Render Loop for Tab 2 (MFP Tracer & Degrees of Freedom)
  useEffect(() => {
    if (activeTab !== 'mfp_dof') return;
    const wrap = t2WrapRef.current;
    const canvas = t2CanvasRef.current;
    if (!wrap || !canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let rafId = 0;
    let lastTs = performance.now();
    let syncUiAccum = 0;

    const drawTab2 = (dtSec: number, advance: boolean) => {
      const w = wrap.clientWidth || 720;
      const isNarrow = w < 640;
      const h = isNarrow ? 550 : 380;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);

      if (canvas.width !== Math.round(w * dpr) || canvas.height !== Math.round(h * dpr)) {
        canvas.width = Math.round(w * dpr);
        canvas.height = Math.round(h * dpr);
        canvas.style.width = `${w}px`;
        canvas.style.height = `${h}px`;
      }

      const leftBox = isNarrow
        ? { x: 14, y: 12, w: w - 28, h: 252 }
        : { x: 16, y: 16, w: Math.round(w * 0.49), h: h - 32 };
      const rightBox = isNarrow
        ? { x: 14, y: 276, w: w - 28, h: 260 }
        : { x: leftBox.x + leftBox.w + 16, y: 16, w: w - (leftBox.x + leftBox.w + 32), h: h - 32 };

      ctx.save();
      ctx.scale(dpr, dpr);
      ctx.clearRect(0, 0, w, h);

      if (t2Sub === 'mfp') {
        const st = mfpStateRef.current;
        const speedMult = Math.sqrt(mfpTempK / 300);
        // Physical calibration: hero & target 3D sphere radius in normalized box units
        const rNorm3D = 0.036 * (diameterA / 3.0);
        const rDrawPx = 3.2 + (diameterA - 1.5) * 1.45;

        if (advance && mfpPlaying) {
          const boxSteps = 2;
          const subDt = (dtSec * speedMult) / boxSteps;
          for (let bs = 0; bs < boxSteps; bs++) {
            st.cooldown = Math.max(0, st.cooldown - subDt);
            const hP = st.hero;
            hP.x += hP.vx * subDt;
            hP.y += hP.vy * subDt;
            hP.z += hP.vz * subDt;

            if (hP.x < 0.03) {
              hP.x = 0.03;
              hP.vx = Math.abs(hP.vx);
              st.trail.push({ x: hP.x, y: hP.y });
            } else if (hP.x > 0.97) {
              hP.x = 0.97;
              hP.vx = -Math.abs(hP.vx);
              st.trail.push({ x: hP.x, y: hP.y });
            }
            if (hP.y < 0.04) {
              hP.y = 0.04;
              hP.vy = Math.abs(hP.vy);
              st.trail.push({ x: hP.x, y: hP.y });
            } else if (hP.y > 0.96) {
              hP.y = 0.96;
              hP.vy = -Math.abs(hP.vy);
              st.trail.push({ x: hP.x, y: hP.y });
            }
            if (hP.z < 0) hP.z += 1;
            if (hP.z > 1) hP.z -= 1;

            for (const o of st.others) {
              o.x += o.vx * subDt;
              o.y += o.vy * subDt;
              o.z += o.vz * subDt;
              if (o.x < 0.03) {
                o.x = 0.03;
                o.vx = Math.abs(o.vx);
              } else if (o.x > 0.97) {
                o.x = 0.97;
                o.vx = -Math.abs(o.vx);
              }
              if (o.y < 0.04) {
                o.y = 0.04;
                o.vy = Math.abs(o.vy);
              } else if (o.y > 0.96) {
                o.y = 0.96;
                o.vy = -Math.abs(o.vy);
              }
              if (o.z < 0) o.z += 1;
              if (o.z > 1) o.z -= 1;

              // Quasi-3D overlap check (gives genuine pi * d^2 cross-section!)
              if (st.cooldown <= 0) {
                const dx = hP.x - o.x;
                const dy = hP.y - o.y;
                let dz = Math.abs(hP.z - o.z);
                if (dz > 0.5) dz = 1 - dz;
                const thr = rNorm3D * 2.0;
                if (dx * dx + dy * dy + dz * dz * 0.25 < thr * thr) {
                  // Elastic scatter angle change on Hero!
                  const segNorm = Math.hypot(hP.x - st.lastColX, hP.y - st.lastColY);
                  st.segLengthsPx.push(segNorm);
                  if (st.segLengthsPx.length > 40) st.segLengthsPx.shift();
                  st.lastColX = hP.x;
                  st.lastColY = hP.y;
                  st.colCount += 1;
                  st.cooldown = 0.045;
                  st.trail.push({ x: hP.x, y: hP.y });
                  if (st.trail.length > 34) st.trail.shift();
                  st.rings.push({ x: hP.x, y: hP.y, age: 0 });

                  const newAng = Math.random() * Math.PI * 2;
                  const spd = Math.hypot(hP.vx, hP.vy) || 0.48;
                  hP.vx = Math.cos(newAng) * spd;
                  hP.vy = Math.sin(newAng) * spd;
                  o.vx = -Math.cos(newAng) * 0.35;
                  o.vy = -Math.sin(newAng) * 0.35;
                }
              }
            }
          }

          for (let ri = st.rings.length - 1; ri >= 0; ri--) {
            st.rings[ri].age += dtSec * 2.1;
            if (st.rings[ri].age >= 1) st.rings.splice(ri, 1);
          }

          syncUiAccum += dtSec;
          if (syncUiAccum > 0.2) {
            syncUiAccum = 0;
            const meanSeg =
              st.segLengthsPx.length >= 2
                ? st.segLengthsPx.reduce((a, b) => a + b, 0) / st.segLengthsPx.length
                : 0.45;
            const rawEmpiricalNm = meanSeg * 220;
            setMfpMetrics({
              measuredNm: st.segLengthsPx.length >= 3 ? rawEmpiricalNm : mfpTheory.ellNm,
              collisions: st.colCount,
            });
          }
        }

        // Draw Left MFP Box
        ctx.fillStyle = '#0f172a';
        ctx.strokeStyle = '#1e293b';
        ctx.lineWidth = 1.2;
        ctx.beginPath();
        ctx.roundRect(leftBox.x, leftBox.y, leftBox.w, leftBox.h, 12);
        ctx.fill();
        ctx.stroke();

        ctx.fillStyle = '#94a3b8';
        ctx.font = '700 10px "Plus Jakarta Sans", sans-serif';
        ctx.textAlign = 'left';
        ctx.fillText('LIVE HERO MOLECULE ZIG-ZAG MEAN FREE PATH', leftBox.x + 14, leftBox.y + 20);

        const bx = leftBox.x + 14;
        const by = leftBox.y + 32;
        const bw = leftBox.w - 28;
        const bh = leftBox.h - 46;

        ctx.fillStyle = '#070b14';
        ctx.strokeStyle = '#334155';
        ctx.fillRect(bx, by, bw, bh);
        ctx.strokeRect(bx, by, bw, bh);

        // Background target molecules
        for (const o of st.others) {
          ctx.fillStyle = 'rgba(148,163,184,0.45)';
          ctx.beginPath();
          ctx.arc(bx + o.x * bw, by + o.y * bh, rDrawPx, 0, Math.PI * 2);
          ctx.fill();
        }

        // Zig-zag Neon Cyan Trail
        if (st.trail.length > 0) {
          ctx.beginPath();
          st.trail.forEach((pt, idx) => {
            const tx = bx + pt.x * bw;
            const ty = by + pt.y * bh;
            if (idx === 0) ctx.moveTo(tx, ty);
            else ctx.lineTo(tx, ty);
          });
          ctx.lineTo(bx + st.hero.x * bw, by + st.hero.y * bh);
          ctx.strokeStyle = 'rgba(34,211,238,0.85)';
          ctx.lineWidth = 2.1;
          ctx.stroke();
        }

        // Collision shock-rings
        for (const rg of st.rings) {
          ctx.save();
          ctx.globalAlpha = Math.max(0, 1 - rg.age);
          ctx.strokeStyle = '#fbbf24';
          ctx.lineWidth = 2;
          ctx.beginPath();
          ctx.arc(bx + rg.x * bw, by + rg.y * bh, rDrawPx + rg.age * 16, 0, Math.PI * 2);
          ctx.stroke();
          ctx.restore();
        }

        // Hero molecule
        const hx = bx + st.hero.x * bw;
        const hy = by + st.hero.y * bh;
        ctx.fillStyle = '#22d3ee';
        ctx.beginPath();
        ctx.arc(hx, hy, rDrawPx + 1.5, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#ffffff';
        ctx.lineWidth = 1.6;
        ctx.stroke();

        // Draw Right Box: Collision Cylinder Scaling & Live Audit
        ctx.fillStyle = '#0f172a';
        ctx.strokeStyle = '#1e293b';
        ctx.beginPath();
        ctx.roundRect(rightBox.x, rightBox.y, rightBox.w, rightBox.h, 12);
        ctx.fill();
        ctx.stroke();

        ctx.fillStyle = '#94a3b8';
        ctx.font = '700 10px "Plus Jakarta Sans", sans-serif';
        ctx.textAlign = 'left';
        ctx.fillText('COLLISION CYLINDER CROSS-SECTION (πd²) & SCALING', rightBox.x + 14, rightBox.y + 20);

        // Swept Cylinder Visual
        const cx0 = rightBox.x + 28;
        const cy0 = rightBox.y + 78;
        const cylW = rightBox.w - 64;
        const cylH = Math.min(72, 24 + (diameterA - 1.5) * 9.5);
        ctx.fillStyle = 'rgba(245,158,11,0.12)';
        ctx.strokeStyle = '#f59e0b';
        ctx.lineWidth = 1.5;
        ctx.fillRect(cx0, cy0 - cylH * 0.5, cylW, cylH);
        ctx.strokeRect(cx0, cy0 - cylH * 0.5, cylW, cylH);

        ctx.fillStyle = '#22d3ee';
        ctx.beginPath();
        ctx.arc(cx0 + 18, cy0, Math.min(20, cylH * 0.38), 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#fde68a';
        ctx.font = '700 10px "JetBrains Mono", monospace';
        ctx.textAlign = 'center';
        ctx.fillText(`Swept Cylinder Area = πd²  (d = ${diameterA.toFixed(1)} Å)`, rightBox.x + rightBox.w * 0.5, cy0 + cylH * 0.5 + 18);

        // Scaling proof bar card
        const cardY = rightBox.y + 150;
        ctx.fillStyle = 'rgba(30,41,59,0.75)';
        ctx.strokeStyle = '#334155';
        ctx.beginPath();
        ctx.roundRect(rightBox.x + 14, cardY, rightBox.w - 28, rightBox.h - 164, 10);
        ctx.fill();
        ctx.stroke();

        ctx.fillStyle = '#e2e8f0';
        ctx.font = '700 10.5px "JetBrains Mono", monospace';
        ctx.textAlign = 'left';
        ctx.fillText(`Theoretical ℓ = ${mfpTheory.ellNm.toFixed(1)} nm`, rightBox.x + 24, cardY + 24);
        ctx.fillStyle = '#38bdf8';
        ctx.fillText(`Freq ν = v̄ / ℓ = ${mfpTheory.freqGHz.toFixed(2)} GHz`, rightBox.x + 24, cardY + 44);
        ctx.fillStyle = '#6ee7b7';
        ctx.font = '700 9.5px "Plus Jakarta Sans", sans-serif';
        if (rightBox.w < 340) {
          ctx.fillText('Doubling d slashes ℓ to ¼!', rightBox.x + 24, cardY + 64);
          ctx.fillText('Raising T boosts ν while ℓ stays fixed.', rightBox.x + 24, cardY + 78);
        } else {
          ctx.fillText('Tip: Doubling d slashes ℓ to ¼! Raising T boosts ν while ℓ stays fixed.', rightBox.x + 24, cardY + 68);
        }
      } else {
        // === SUB-MODE B: DEGREES OF FREEDOM & EQUIPARTITION VISUALIZER ===
        if (advance) dofPhaseRef.current += dtSec * 3.1;
        const ph = dofPhaseRef.current;

        // Left: Animated Molecular Model
        ctx.fillStyle = '#0f172a';
        ctx.strokeStyle = '#1e293b';
        ctx.beginPath();
        ctx.roundRect(leftBox.x, leftBox.y, leftBox.w, leftBox.h, 12);
        ctx.fill();
        ctx.stroke();

        ctx.fillStyle = '#94a3b8';
        ctx.font = '700 10px "Plus Jakarta Sans", sans-serif';
        ctx.textAlign = 'left';
        ctx.fillText(dofSpec.shortTag, leftBox.x + 14, leftBox.y + 20);

        const mx = leftBox.x + leftBox.w * 0.5 + (dofSpec.isSolid ? 0 : Math.sin(ph * 0.9) * 26);
        const my = leftBox.y + leftBox.h * 0.5 + (dofSpec.isSolid ? 0 : Math.cos(ph * 1.15) * 18);

        if (dofKey === 'mono') {
          ctx.fillStyle = '#22d3ee';
          ctx.beginPath();
          ctx.arc(mx, my, 22, 0, Math.PI * 2);
          ctx.fill();
          ctx.strokeStyle = '#e0f2fe';
          ctx.lineWidth = 2;
          ctx.stroke();
          ctx.fillStyle = '#082f49';
          ctx.font = '800 12px "Plus Jakarta Sans", sans-serif';
          ctx.textAlign = 'center';
          ctx.fillText('He', mx, my + 4);
        } else if (dofKey === 'dia_rigid' || dofKey === 'dia_hot') {
          const rot = ph * 1.25;
          const vibStretch = dofKey === 'dia_hot' ? Math.sin(ph * 5.2) * 11 : 0;
          const bondHalf = 36 + vibStretch;
          const x1 = mx - Math.cos(rot) * bondHalf;
          const y1 = my - Math.sin(rot) * bondHalf;
          const x2 = mx + Math.cos(rot) * bondHalf;
          const y2 = my + Math.sin(rot) * bondHalf;

          // Spring / Bond
          ctx.strokeStyle = dofKey === 'dia_hot' ? '#f59e0b' : '#94a3b8';
          ctx.lineWidth = dofKey === 'dia_hot' ? 4 : 5;
          ctx.beginPath();
          ctx.moveTo(x1, y1);
          ctx.lineTo(x2, y2);
          ctx.stroke();

          for (const [ax, ay] of [
            [x1, y1],
            [x2, y2],
          ]) {
            ctx.fillStyle = dofKey === 'dia_hot' ? '#fb7185' : '#38bdf8';
            ctx.beginPath();
            ctx.arc(ax, ay, 15, 0, Math.PI * 2);
            ctx.fill();
            ctx.strokeStyle = '#ffffff';
            ctx.lineWidth = 1.6;
            ctx.stroke();
          }
        } else if (dofKey === 'poly') {
          // Bent H2O molecule rotating in 3 axes
          const rot = ph * 1.2;
          const oxyX = mx;
          const oxyY = my - 4;
          const h1x = oxyX + Math.cos(rot - 0.91) * 44;
          const h1y = oxyY + Math.sin(rot - 0.91) * 32;
          const h2x = oxyX + Math.cos(rot + 0.91) * 44;
          const h2y = oxyY + Math.sin(rot + 0.91) * 32;

          ctx.strokeStyle = '#94a3b8';
          ctx.lineWidth = 4;
          ctx.beginPath();
          ctx.moveTo(oxyX, oxyY);
          ctx.lineTo(h1x, h1y);
          ctx.moveTo(oxyX, oxyY);
          ctx.lineTo(h2x, h2y);
          ctx.stroke();

          ctx.fillStyle = '#f43f5e';
          ctx.beginPath();
          ctx.arc(oxyX, oxyY, 17, 0, Math.PI * 2);
          ctx.fill();
          for (const [hx, hy] of [
            [h1x, h1y],
            [h2x, h2y],
          ]) {
            ctx.fillStyle = '#e2e8f0';
            ctx.beginPath();
            ctx.arc(hx, hy, 10, 0, Math.PI * 2);
            ctx.fill();
          }
        } else {
          // Crystalline Solid: 3D Lattice Anchor Springs + Vibrating Atom
          const ox = Math.sin(ph * 4.5) * 16;
          const oy = Math.cos(ph * 3.8) * 14;
          const anchors = [
            [mx - 74, my],
            [mx + 74, my],
            [mx, my - 68],
            [mx, my + 68],
          ];
          ctx.strokeStyle = '#fbbf24';
          ctx.lineWidth = 2.2;
          for (const [ax, ay] of anchors) {
            ctx.beginPath();
            ctx.moveTo(ax, ay);
            ctx.lineTo(mx + ox, my + oy);
            ctx.stroke();
            ctx.fillStyle = '#475569';
            ctx.beginPath();
            ctx.arc(ax, ay, 7, 0, Math.PI * 2);
            ctx.fill();
          }
          ctx.fillStyle = '#34d399';
          ctx.beginPath();
          ctx.arc(mx + ox, my + oy, 18, 0, Math.PI * 2);
          ctx.fill();
          ctx.strokeStyle = '#ffffff';
          ctx.lineWidth = 2;
          ctx.stroke();
        }

        ctx.fillStyle = '#cbd5e1';
        ctx.font = '700 10px "JetBrains Mono", monospace';
        ctx.textAlign = 'center';
        ctx.fillText(
          `Examples: ${dofSpec.example}   •   Total f = ${dofTotalF}`,
          leftBox.x + leftBox.w * 0.5,
          leftBox.y + leftBox.h - 14,
        );

        // Right Panel: Equipartition Bars (½ k_B T per quadratic DOF)
        ctx.fillStyle = '#0f172a';
        ctx.strokeStyle = '#1e293b';
        ctx.beginPath();
        ctx.roundRect(rightBox.x, rightBox.y, rightBox.w, rightBox.h, 12);
        ctx.fill();
        ctx.stroke();

        ctx.fillStyle = '#94a3b8';
        ctx.font = '700 10px "Plus Jakarta Sans", sans-serif';
        ctx.textAlign = 'left';
        ctx.fillText(
          rightBox.w < 340
            ? 'EQUIPARTITION (½ k_B T PER MODE)'
            : 'EQUIPARTITION MODE CHART (½ k_B T PER ACTIVE MODE)',
          rightBox.x + 14,
          rightBox.y + 20,
        );

        const bars: Array<{ lbl: string; active: boolean; col: string }> = dofSpec.isSolid
          ? [
              { lbl: 'Kx', active: true, col: '#34d399' },
              { lbl: 'Ky', active: true, col: '#34d399' },
              { lbl: 'Kz', active: true, col: '#34d399' },
              { lbl: 'Px', active: true, col: '#f59e0b' },
              { lbl: 'Py', active: true, col: '#f59e0b' },
              { lbl: 'Pz', active: true, col: '#f59e0b' },
            ]
          : [
              { lbl: 'Tx', active: dofSpec.trans >= 1, col: '#22d3ee' },
              { lbl: 'Ty', active: dofSpec.trans >= 2, col: '#22d3ee' },
              { lbl: 'Tz', active: dofSpec.trans >= 3, col: '#22d3ee' },
              { lbl: 'R1', active: dofSpec.rot >= 1, col: '#34d399' },
              { lbl: 'R2', active: dofSpec.rot >= 2, col: '#34d399' },
              { lbl: 'R3', active: dofSpec.rot >= 3, col: '#34d399' },
              { lbl: 'Vk', active: dofSpec.vib >= 1, col: '#f59e0b' },
              { lbl: 'Vp', active: dofSpec.vib >= 2, col: '#fb7185' },
            ];

        const bx0 = rightBox.x + 18;
        const bw = rightBox.w - 36;
        const baseBarY = rightBox.y + 150;
        const barH = 90;
        const colW = bw / bars.length;

        bars.forEach((b, idx) => {
          const x = bx0 + idx * colW + 4;
          const wBar = colW - 8;
          if (b.active) {
            ctx.fillStyle = b.col;
            ctx.beginPath();
            ctx.roundRect(x, baseBarY - barH, wBar, barH, [4, 4, 0, 0]);
            ctx.fill();
            ctx.fillStyle = '#0f172a';
            ctx.font = '800 8px "JetBrains Mono", monospace';
            ctx.textAlign = 'center';
            ctx.fillText('½kT', x + wBar * 0.5, baseBarY - barH * 0.5);
          } else {
            ctx.strokeStyle = '#334155';
            ctx.setLineDash([3, 3]);
            ctx.strokeRect(x, baseBarY - barH, wBar, barH);
            ctx.setLineDash([]);
          }
          ctx.fillStyle = b.active ? '#e2e8f0' : '#475569';
          ctx.font = '700 9px "JetBrains Mono", monospace';
          ctx.textAlign = 'center';
          ctx.fillText(b.lbl, x + wBar * 0.5, baseBarY + 14);
        });

        // Summary box
        const sumY = rightBox.y + 178;
        ctx.fillStyle = 'rgba(16,185,129,0.12)';
        ctx.strokeStyle = '#34d399';
        ctx.beginPath();
        ctx.roundRect(rightBox.x + 14, sumY, rightBox.w - 28, rightBox.h - 190, 8);
        ctx.fill();
        ctx.stroke();

        ctx.fillStyle = '#6ee7b7';
        ctx.font = rightBox.w < 340 ? '800 9.5px "JetBrains Mono", monospace' : '800 10.5px "JetBrains Mono", monospace';
        ctx.textAlign = 'center';
        const line1 = dofSpec.isSolid
          ? `U = 3RT  •  C = 3R = 24.94 J/mol·K`
          : `C_v=${(dofTotalF / 2).toFixed(1)}R  •  C_p=${(dofTotalF / 2 + 1).toFixed(1)}R  •  γ=${dofGamma?.toFixed(2)}`;
        ctx.fillText(line1, rightBox.x + rightBox.w * 0.5, sumY + 26);
      }

      ctx.restore();
    };

    const ro = new ResizeObserver(() => drawTab2(0, false));
    ro.observe(wrap);

    const shouldLoop = (t2Sub === 'mfp' && mfpPlaying) || (t2Sub === 'dof' && !prefersReduced);
    if (!shouldLoop) {
      drawTab2(0, false);
      return () => ro.disconnect();
    }

    const tick = (ts: number) => {
      const dt = Math.min(0.036, Math.max(0.004, (ts - lastTs) / 1000));
      lastTs = ts;
      drawTab2(dt, true);
      rafId = requestAnimationFrame(tick);
    };
    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      ro.disconnect();
    };
  }, [activeTab, t2Sub, densityE25, diameterA, mfpTempK, mfpPlaying, mfpTheory, dofKey, dofSpec, dofTotalF, dofGamma, prefersReduced]);

  return (
    <div className="my-4 rounded-2xl border border-slate-800 bg-[#0b1120] text-slate-100 shadow-2xl overflow-hidden">
      {/* Studio Top Bar */}
      <div className="px-4 sm:px-6 py-3.5 border-b border-slate-800 bg-slate-950/75 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-3">
        <div>
          <div className="flex items-center gap-2">
            <span className="h-2.5 w-2.5 shrink-0 rounded-full bg-cyan-400 shadow-[0_0_8px_rgba(34,211,238,0.9)]" />
            <h4 className="text-sm sm:text-base font-bold !text-white tracking-tight">
              2D Kinetic Gas Chamber, Speed Distribution &amp; Mean Free Path Studio
            </h4>
          </div>
          <p className="text-[11px] text-slate-400 mt-0.5">
            Class XI NCERT Ch 12 • P–V–T Ideal Gas Impacts, Speed Distribution (v_mp &lt; v_avg &lt; v_rms), Mean Free Path &amp; Equipartition
          </p>
        </div>

        <div className="inline-flex rounded-xl bg-slate-900 p-1 border border-slate-800 text-xs font-semibold shrink-0">
          <button
            type="button"
            onClick={() => setActiveTab('chamber')}
            className={`px-3 py-1.5 rounded-lg transition-all cursor-pointer ${
              activeTab === 'chamber'
                ? 'bg-cyan-500 text-slate-950 font-bold shadow-sm'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            2D Gas Chamber &amp; Speeds
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('mfp_dof')}
            className={`px-3 py-1.5 rounded-lg transition-all cursor-pointer ${
              activeTab === 'mfp_dof'
                ? 'bg-emerald-400 text-slate-950 font-bold shadow-sm'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            Mean Free Path &amp; DOF (f)
          </button>
        </div>
      </div>

      {/* =====================================================================
          TAB 1: 2D IDEAL GAS CHAMBER & SPEED DISTRIBUTION
         ===================================================================== */}
      {activeTab === 'chamber' && (
        <div className="p-4 sm:p-5 space-y-4">
          {/* 4 Instant Presets */}
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => applyPreset('N2', 300, 85, 50)}
              className="px-2.5 py-1.5 rounded-lg text-xs font-semibold border bg-slate-900 border-slate-700 text-slate-200 hover:border-cyan-400 cursor-pointer"
            >
              Room Temp Nitrogen (300 K)
            </button>
            <button
              type="button"
              onClick={() => applyPreset('N2', 120, 85, 50)}
              className="px-2.5 py-1.5 rounded-lg text-xs font-semibold border bg-slate-900 border-slate-700 text-sky-300 hover:border-sky-400 cursor-pointer"
            >
              Cryogenic Slowdown (120 K)
            </button>
            <button
              type="button"
              onClick={() => applyPreset('N2', 800, 60, 55)}
              className="px-2.5 py-1.5 rounded-lg text-xs font-semibold border bg-slate-900 border-slate-700 text-rose-300 hover:border-rose-400 cursor-pointer"
            >
              High-Temp Compression (800 K, 60% V)
            </button>
            <button
              type="button"
              onClick={() => applyPreset('mix', 350, 85, 60)}
              className={`px-2.5 py-1.5 rounded-lg text-xs font-semibold border cursor-pointer ${
                gasSpecies === 'mix'
                  ? 'bg-amber-500/20 border-amber-400 text-amber-200'
                  : 'bg-slate-900 border-slate-700 text-amber-300 hover:border-amber-400'
              }`}
            >
              Light He + Heavy Ar Mixture (Same T!)
            </button>
          </div>

          {/* Gas Selector & Sliders */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-3 bg-slate-900/75 border border-slate-800 rounded-xl p-3 items-center">
            <div className="lg:col-span-4 flex flex-wrap gap-1.5">
              {(
                [
                  { k: 'He', lbl: 'Helium 4 u' },
                  { k: 'N2', lbl: 'Nitrogen 28 u' },
                  { k: 'Ar', lbl: 'Argon 40 u' },
                  { k: 'mix', lbl: 'He + Ar Mix' },
                ] as const
              ).map((g) => (
                <button
                  key={g.k}
                  type="button"
                  onClick={() => setGasSpecies(g.k)}
                  className={`px-2 py-1 rounded text-[11px] font-semibold border cursor-pointer ${
                    gasSpecies === g.k
                      ? 'bg-cyan-500/20 border-cyan-400 text-cyan-200'
                      : 'bg-slate-950 border-slate-800 text-slate-400 hover:text-white'
                  }`}
                >
                  {g.lbl}
                </button>
              ))}
            </div>

            <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div>
                <div className="flex justify-between text-[11px] font-mono mb-1">
                  <span className="text-slate-300">Temp T</span>
                  <span className="text-rose-300 font-bold">{tempK} K</span>
                </div>
                <input
                  type="range"
                  min={100}
                  max={1000}
                  step={10}
                  value={tempK}
                  onChange={(e) => setTempK(Number(e.target.value))}
                  aria-label="Gas Temperature T in Kelvin"
                  className="w-full accent-cyan-400 cursor-pointer"
                />
              </div>

              <div>
                <div className="flex justify-between text-[11px] font-mono mb-1">
                  <span className="text-slate-300">Piston V</span>
                  <span className="text-cyan-300 font-bold">{volPct}%</span>
                </div>
                <input
                  type="range"
                  min={50}
                  max={100}
                  step={1}
                  value={volPct}
                  onChange={(e) => setVolPct(Number(e.target.value))}
                  aria-label="Movable Piston Volume percentage"
                  className="w-full accent-cyan-400 cursor-pointer"
                />
              </div>

              <div>
                <div className="flex justify-between text-[11px] font-mono mb-1">
                  <span className="text-slate-300">Molecules N</span>
                  <span className="text-emerald-300 font-bold">{particleCount}</span>
                </div>
                <input
                  type="range"
                  min={20}
                  max={90}
                  step={2}
                  value={particleCount}
                  onChange={(e) => setParticleCount(Number(e.target.value))}
                  aria-label="Simulated Molecule Count N"
                  className="w-full accent-emerald-400 cursor-pointer"
                />
              </div>
            </div>

            <div className="lg:col-span-2 flex gap-2 justify-end">
              <button
                type="button"
                onClick={() => setT1Playing((p) => !p)}
                className="px-3 py-1.5 rounded-lg bg-cyan-500 text-slate-950 font-bold text-xs hover:bg-cyan-400 cursor-pointer"
              >
                {t1Playing ? 'Pause' : 'Play'}
              </button>
              <button
                type="button"
                onClick={() => applyPreset('N2', 300, 85, 50)}
                className="px-2.5 py-1.5 rounded-lg bg-slate-800 text-slate-200 font-semibold text-xs hover:bg-slate-700 cursor-pointer"
              >
                Reset
              </button>
            </div>
          </div>

          {/* Canvas Container */}
          <div ref={t1WrapRef} className="w-full min-w-0 rounded-xl overflow-hidden bg-slate-950 border border-slate-800">
            <canvas ref={t1CanvasRef} className="block w-full" />
          </div>

          {/* Live Telemetry Strip */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
            <div className="rounded-xl bg-slate-900/90 border border-slate-800 px-3 py-2.5">
              <div className="text-[10px] uppercase tracking-wider text-slate-400 font-semibold">Pressure P</div>
              <div className="text-sm sm:text-base font-bold font-mono text-cyan-300 mt-0.5">
                {tab1Telemetry.pressureKPa.toFixed(1)} kPa
              </div>
            </div>
            <div className="rounded-xl bg-slate-900/90 border border-slate-800 px-3 py-2.5">
              <div className="text-[10px] uppercase tracking-wider text-slate-400 font-semibold">v_rms Speed</div>
              <div className="text-xs sm:text-sm font-bold font-mono text-amber-300 mt-0.5">
                {gasSpecies === 'mix'
                  ? `He ${Math.round(tab1Telemetry.he.vRms)} | Ar ${Math.round(tab1Telemetry.ar.vRms)} m/s`
                  : `${Math.round(tab1Telemetry.active.vRms)} m/s`}
              </div>
            </div>
            <div className="rounded-xl bg-slate-900/90 border border-slate-800 px-3 py-2.5">
              <div className="text-[10px] uppercase tracking-wider text-slate-400 font-semibold">Avg KE (3/2 k_B T)</div>
              <div className="text-sm sm:text-base font-bold font-mono text-emerald-300 mt-0.5">
                {tab1Telemetry.avgKeMeV.toFixed(1)} meV
              </div>
            </div>
            <div className="rounded-xl bg-slate-900/90 border border-slate-800 px-3 py-2.5">
              <div className="text-[10px] uppercase tracking-wider text-slate-400 font-semibold">Wall Impacts / s</div>
              <div className="text-sm sm:text-base font-bold font-mono text-rose-300 mt-0.5">
                {wallImpactRate} hits/s
              </div>
            </div>
          </div>

          {gasSpecies === 'mix' && (
            <div className="rounded-xl bg-emerald-500/15 border border-emerald-400/50 px-4 py-2 text-xs font-mono font-bold text-emerald-300 text-center">
              SAME T ⇒ SAME AVG KE ({tab1Telemetry.avgKeMeV.toFixed(1)} meV), v_rms(He)/v_rms(Ar) = 3.16 ✓
            </div>
          )}
        </div>
      )}

      {/* =====================================================================
          TAB 2: MEAN FREE PATH TRACER & DEGREES OF FREEDOM EXPLORER
         ===================================================================== */}
      {activeTab === 'mfp_dof' && (
        <div className="p-4 sm:p-5 space-y-4">
          {/* Sub-Mode Toggle */}
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="inline-flex rounded-xl bg-slate-900 p-1 border border-slate-800 text-xs font-semibold">
              <button
                type="button"
                onClick={() => setT2Sub('mfp')}
                className={`px-3 py-1.5 rounded-lg transition-all cursor-pointer ${
                  t2Sub === 'mfp'
                    ? 'bg-cyan-500 text-slate-950 font-bold'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                Live Mean Free Path Tracer (ℓ)
              </button>
              <button
                type="button"
                onClick={() => setT2Sub('dof')}
                className={`px-3 py-1.5 rounded-lg transition-all cursor-pointer ${
                  t2Sub === 'dof'
                    ? 'bg-emerald-400 text-slate-950 font-bold'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                Degrees of Freedom &amp; Equipartition (f)
              </button>
            </div>

            {t2Sub === 'mfp' && (
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => setMfpPlaying((p) => !p)}
                  className="px-3 py-1.5 rounded-lg bg-cyan-500 text-slate-950 font-bold text-xs hover:bg-cyan-400 cursor-pointer"
                >
                  {mfpPlaying ? 'Pause' : 'Play'}
                </button>
                <button
                  type="button"
                  onClick={() => resetMfpParticles(densityE25, diameterA)}
                  className="px-2.5 py-1.5 rounded-lg bg-slate-800 text-slate-200 font-semibold text-xs hover:bg-slate-700 cursor-pointer"
                >
                  Reset Trail
                </button>
              </div>
            )}
          </div>

          {t2Sub === 'mfp' ? (
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 bg-slate-900/75 border border-slate-800 rounded-xl p-3">
              <div>
                <div className="flex justify-between text-[11px] font-mono mb-1">
                  <span className="text-slate-300">Density n (×10²⁵ m⁻³)</span>
                  <span className="text-cyan-300 font-bold">{densityE25.toFixed(1)}</span>
                </div>
                <input
                  type="range"
                  min={1.0}
                  max={5.0}
                  step={0.2}
                  value={densityE25}
                  onChange={(e) => setDensityE25(Number(e.target.value))}
                  aria-label="Number density n in 10^25 m^-3"
                  className="w-full accent-cyan-400 cursor-pointer"
                />
              </div>

              <div>
                <div className="flex justify-between text-[11px] font-mono mb-1">
                  <span className="text-slate-300">Molecule Diameter d</span>
                  <span className="text-amber-300 font-bold">{diameterA.toFixed(1)} Å</span>
                </div>
                <input
                  type="range"
                  min={1.5}
                  max={6.0}
                  step={0.5}
                  value={diameterA}
                  onChange={(e) => setDiameterA(Number(e.target.value))}
                  aria-label="Molecular diameter d in Angstroms"
                  className="w-full accent-amber-400 cursor-pointer"
                />
              </div>

              <div>
                <div className="flex justify-between text-[11px] font-mono mb-1">
                  <span className="text-slate-300">Temperature T</span>
                  <span className="text-rose-300 font-bold">{mfpTempK} K</span>
                </div>
                <input
                  type="range"
                  min={150}
                  max={900}
                  step={25}
                  value={mfpTempK}
                  onChange={(e) => setMfpTempK(Number(e.target.value))}
                  aria-label="Temperature T in Kelvin"
                  className="w-full accent-rose-400 cursor-pointer"
                />
              </div>
            </div>
          ) : (
            <div className="flex flex-wrap gap-2">
              {(Object.keys(DOF_MODELS) as DofPresetKey[]).map((dk) => (
                <button
                  key={dk}
                  type="button"
                  onClick={() => setDofKey(dk)}
                  className={`px-2.5 py-1.5 rounded-lg text-xs font-semibold border cursor-pointer ${
                    dofKey === dk
                      ? 'bg-emerald-500/20 border-emerald-400 text-emerald-200'
                      : 'bg-slate-900 border-slate-700 text-slate-300 hover:text-white'
                  }`}
                >
                  {DOF_MODELS[dk].label}
                </button>
              ))}
            </div>
          )}

          {/* Canvas Container */}
          <div ref={t2WrapRef} className="w-full min-w-0 rounded-xl overflow-hidden bg-slate-950 border border-slate-800">
            <canvas ref={t2CanvasRef} className="block w-full" />
          </div>

          {/* Bottom Metrics Cards */}
          {t2Sub === 'mfp' ? (
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
              <div className="rounded-xl bg-slate-900/90 border border-slate-800 px-3 py-2.5">
                <div className="text-[10px] uppercase tracking-wider text-slate-400 font-semibold">Theoretical ℓ</div>
                <div className="text-sm sm:text-base font-bold font-mono text-cyan-300 mt-0.5">
                  {mfpTheory.ellNm.toFixed(1)} nm
                </div>
              </div>
              <div className="rounded-xl bg-slate-900/90 border border-slate-800 px-3 py-2.5">
                <div className="text-[10px] uppercase tracking-wider text-slate-400 font-semibold">Live Measured Avg ℓ</div>
                <div className="text-sm sm:text-base font-bold font-mono text-emerald-300 mt-0.5">
                  {mfpMetrics.measuredNm.toFixed(1)} nm
                </div>
              </div>
              <div className="rounded-xl bg-slate-900/90 border border-slate-800 px-3 py-2.5">
                <div className="text-[10px] uppercase tracking-wider text-slate-400 font-semibold">Hero Collisions</div>
                <div className="text-sm sm:text-base font-bold font-mono text-amber-300 mt-0.5">
                  {mfpMetrics.collisions}
                </div>
              </div>
              <div className="rounded-xl bg-slate-900/90 border border-slate-800 px-3 py-2.5">
                <div className="text-[10px] uppercase tracking-wider text-slate-400 font-semibold">Collision Freq ν</div>
                <div className="text-sm sm:text-base font-bold font-mono text-rose-300 mt-0.5">
                  {mfpTheory.freqGHz.toFixed(2)} GHz
                </div>
              </div>
            </div>
          ) : (
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
              <div className="rounded-xl bg-slate-900/90 border border-slate-800 px-3 py-2.5">
                <div className="text-[10px] uppercase tracking-wider text-slate-400 font-semibold">Active DOF (f)</div>
                <div className="text-sm sm:text-base font-bold font-mono text-emerald-300 mt-0.5">
                  f = {dofTotalF}
                </div>
              </div>
              <div className="rounded-xl bg-slate-900/90 border border-slate-800 px-3 py-2.5">
                <div className="text-[10px] uppercase tracking-wider text-slate-400 font-semibold">Molar C_v</div>
                <div className="text-sm sm:text-base font-bold font-mono text-cyan-300 mt-0.5">
                  {(dofTotalF / 2).toFixed(1)} R ({((dofTotalF / 2) * R_GAS).toFixed(1)} J/mol·K)
                </div>
              </div>
              <div className="rounded-xl bg-slate-900/90 border border-slate-800 px-3 py-2.5">
                <div className="text-[10px] uppercase tracking-wider text-slate-400 font-semibold">Molar C_p</div>
                <div className="text-sm sm:text-base font-bold font-mono text-amber-300 mt-0.5">
                  {dofSpec.isSolid
                    ? '≈ C_v = 3R'
                    : `${(dofTotalF / 2 + 1).toFixed(1)} R (${((dofTotalF / 2 + 1) * R_GAS).toFixed(1)})`}
                </div>
              </div>
              <div className="rounded-xl bg-slate-900/90 border border-slate-800 px-3 py-2.5">
                <div className="text-[10px] uppercase tracking-wider text-slate-400 font-semibold">Adiabatic Ratio γ</div>
                <div className="text-sm sm:text-base font-bold font-mono text-rose-300 mt-0.5">
                  {dofGamma ? `${dofGamma.toFixed(2)} (1 + 2/${dofTotalF})` : 'N/A (Crystal Solid)'}
                </div>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
