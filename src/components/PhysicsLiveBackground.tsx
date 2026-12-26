import React, { useEffect, useRef } from 'react';
import { PhysicsThemeId, usePhysicsTheme } from '../context/PhysicsThemeContext';
import { ObservatoryNightBackdrop } from './ObservatoryNightBackdrop';

/** Deterministic PRNG so starfields & dust layouts stay balanced on every load. */
function mulberry32(seed: number): () => number {
  let a = seed >>> 0;
  return () => {
    a += 0x6d2b79f5;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t ^= t + Math.imul(t ^ (t >>> 7), 61 | t);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

interface BgStar {
  x: number;
  y: number;
  r: number;
  alpha: number;
  twinkleSpeed: number;
  phase: number;
  tint: string;
}

function makeStars(count: number, seed: number, tints: string[]): BgStar[] {
  const rng = mulberry32(seed);
  const out: BgStar[] = [];
  for (let i = 0; i < count; i++) {
    out.push({
      x: rng(),
      y: rng(),
      r: 0.45 + Math.pow(rng(), 2.2) * 1.35,
      alpha: 0.22 + rng() * 0.65,
      twinkleSpeed: 0.5 + rng() * 1.4,
      phase: rng() * Math.PI * 2,
      tint: tints[Math.floor(rng() * tints.length)],
    });
  }
  return out;
}

interface QuantumParticle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  r: number;
  phase: number;
  color: string;
}

function makeQuantumDust(count: number): QuantumParticle[] {
  const rng = mulberry32(88421);
  const colors = ['34,211,238', '45,212,191', '168,85,247', '224,242,254'];
  const out: QuantumParticle[] = [];
  for (let i = 0; i < count; i++) {
    out.push({
      x: rng(),
      y: rng(),
      vx: (rng() - 0.5) * 0.008,
      vy: (rng() - 0.5) * 0.006,
      r: 0.8 + rng() * 1.4,
      phase: rng() * Math.PI * 2,
      color: colors[i % colors.length],
    });
  }
  return out;
}

/** 1. Spacetime Curvature (Einsteinian Gravity Well & Geodesic Lensing) */
function renderSpacetimeCurvature(
  ctx: CanvasRenderingContext2D,
  w: number,
  h: number,
  t: number,
  stars: BgStar[]
) {
  // Deep observatory obsidian sky
  const sky = ctx.createLinearGradient(0, 0, 0, h);
  sky.addColorStop(0, '#03050d');
  sky.addColorStop(0.5, '#040711');
  sky.addColorStop(1, '#070b1a');
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, w, h);

  // Subtle ambient indigo & molten-gold nebular pools
  const wellScreenX = w * 0.52;
  const wellScreenY = h * 0.56;
  const scaleDim = Math.min(w, h);

  const indigoAura = ctx.createRadialGradient(
    w * 0.28,
    h * 0.26,
    0,
    w * 0.28,
    h * 0.26,
    Math.max(w, h) * 0.52
  );
  indigoAura.addColorStop(0, 'rgba(56, 114, 224, 0.12)');
  indigoAura.addColorStop(0.5, 'rgba(30, 58, 138, 0.05)');
  indigoAura.addColorStop(1, 'rgba(4, 7, 17, 0)');
  ctx.fillStyle = indigoAura;
  ctx.fillRect(0, 0, w, h);

  const wellGlow = ctx.createRadialGradient(
    wellScreenX,
    wellScreenY,
    scaleDim * 0.02,
    wellScreenX,
    wellScreenY,
    scaleDim * 0.48
  );
  wellGlow.addColorStop(0, 'rgba(245, 158, 11, 0.16)');
  wellGlow.addColorStop(0.32, 'rgba(56, 189, 248, 0.09)');
  wellGlow.addColorStop(0.7, 'rgba(30, 64, 175, 0.04)');
  wellGlow.addColorStop(1, 'rgba(4, 7, 17, 0)');
  ctx.fillStyle = wellGlow;
  ctx.fillRect(0, 0, w, h);

  // Crisp pinpoint stars
  for (let i = 0; i < stars.length; i++) {
    const s = stars[i];
    const tw = 0.72 + 0.28 * Math.sin(t * s.twinkleSpeed + s.phase);
    const a = s.alpha * tw;
    ctx.fillStyle = `rgba(${s.tint}, ${a.toFixed(3)})`;
    ctx.beginPath();
    ctx.arc(s.x * w, s.y * h, s.r, 0, Math.PI * 2);
    ctx.fill();
  }

  // Curved geodesic starlight rays deflecting past the gravity well
  ctx.save();
  ctx.globalCompositeOperation = 'screen';
  const rayOffsets = [-0.26, -0.18, -0.11, 0.10, 0.17, 0.25];
  rayOffsets.forEach((off, idx) => {
    const isGold = idx === 2 || idx === 3;
    const baseY = wellScreenY + off * h * 0.72;
    const impact = Math.abs(off);
    const bendAmp = (isGold ? 0.115 : 0.075) / (impact + 0.14);
    const sign = off < 0 ? 1 : -1;

    const rayGrad = ctx.createLinearGradient(0, baseY, w, baseY);
    rayGrad.addColorStop(0, 'rgba(0,0,0,0)');
    rayGrad.addColorStop(
      0.5,
      isGold ? 'rgba(251, 191, 36, 0.34)' : 'rgba(125, 211, 252, 0.24)'
    );
    rayGrad.addColorStop(1, 'rgba(0,0,0,0)');

    ctx.strokeStyle = rayGrad;
    ctx.lineWidth = isGold ? 1.05 : 0.8;
    ctx.beginPath();
    const steps = w < 768 ? 36 : 64;
    for (let s = 0; s <= steps; s++) {
      const u = s / steps;
      const x = u * w;
      const dx = (x - wellScreenX) / (w * 0.28);
      const deflect = sign * bendAmp * scaleDim * 0.18 * Math.exp(-dx * dx * 1.15);
      const y = baseY + deflect;
      if (s === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.stroke();

    // Slow-moving photon-pulse highlight along each geodesic
    const pu = ((t * (0.09 + (idx % 3) * 0.025) + idx * 0.19) % 1);
    const px = pu * w;
    const pdx = (px - wellScreenX) / (w * 0.28);
    const py = baseY + sign * bendAmp * scaleDim * 0.18 * Math.exp(-pdx * pdx * 1.15);
    const pFade = Math.sin(pu * Math.PI);
    ctx.fillStyle = isGold
      ? `rgba(254, 243, 199, ${(0.85 * pFade).toFixed(3)})`
      : `rgba(186, 230, 253, ${(0.75 * pFade).toFixed(3)})`;
    ctx.beginPath();
    ctx.arc(px, py, isGold ? 1.8 : 1.4, 0, Math.PI * 2);
    ctx.fill();
  });
  ctx.restore();

  // 3D-Projected Warped Metric Grid: z(r) = -A / sqrt(r^2 + r0^2)
  const isMobile = w < 768;
  const cols = isMobile ? 16 : 26;
  const rows = isMobile ? 14 : 20;
  const gridSpan = 2.6;
  const breathe = 1 + 0.09 * Math.sin(t * 0.55);
  const A = 0.68 * breathe;
  const r0 = 0.34;
  const wellCenterX = 0.08;
  const wellCenterZ = 0.12;
  const camY = 1.65;
  const camDist = 3.2;
  const fov = scaleDim * 1.28;
  const projOriginX = w * 0.52;
  const projOriginY = h * 0.44;

  const project = (gx: number, gz: number) => {
    const dx = gx - wellCenterX;
    const dz = gz - wellCenterZ;
    const r = Math.sqrt(dx * dx + dz * dz);
    const wy = -A / Math.sqrt(r * r + r0 * r0);
    const depth = camDist + gz + 1.15;
    const k = fov / Math.max(0.45, depth);
    return {
      x: projOriginX + gx * k,
      y: projOriginY + (camY - wy) * k * 0.62,
      r,
      depth,
    };
  };

  ctx.save();
  ctx.lineCap = 'round';

  const drawLatticeLine = (isRow: boolean, fixedIdx: number, totalFixed: number, steps: number) => {
    const fixedCoord = ((fixedIdx / totalFixed) - 0.5) * 2 * gridSpan;
    ctx.beginPath();
    let maxRBoost = 0;
    const pts: Array<{ x: number; y: number; r: number }> = [];
    for (let j = 0; j <= steps; j++) {
      const varCoord = ((j / steps) - 0.5) * 2 * gridSpan;
      const p = isRow ? project(varCoord, fixedCoord) : project(fixedCoord, varCoord);
      pts.push(p);
      if (p.r < 0.9) maxRBoost = Math.max(maxRBoost, 1 - p.r / 0.9);
      if (j === 0) ctx.moveTo(p.x, p.y);
      else ctx.lineTo(p.x, p.y);
    }

    const first = pts[0];
    const last = pts[pts.length - 1];
    const g = ctx.createLinearGradient(first.x, first.y, last.x, last.y);
    const edgeFade = Math.sin((fixedIdx / totalFixed) * Math.PI);
    const baseAlpha = (0.11 + maxRBoost * 0.24) * (0.3 + 0.7 * edgeFade);
    const peakCol = maxRBoost > 0.35 ? '251, 191, 36' : '96, 165, 250';

    g.addColorStop(0, 'rgba(0,0,0,0)');
    g.addColorStop(0.22, `rgba(96, 165, 250, ${(baseAlpha * 0.7).toFixed(3)})`);
    g.addColorStop(0.5, `rgba(${peakCol}, ${baseAlpha.toFixed(3)})`);
    g.addColorStop(0.78, `rgba(129, 140, 248, ${(baseAlpha * 0.7).toFixed(3)})`);
    g.addColorStop(1, 'rgba(0,0,0,0)');

    ctx.strokeStyle = g;
    ctx.lineWidth = maxRBoost > 0.45 ? 1.05 : 0.78;
    ctx.stroke();
  };

  for (let i = 1; i < rows; i++) {
    drawLatticeLine(true, i, rows, isMobile ? 28 : 44);
  }
  for (let i = 1; i < cols; i++) {
    drawLatticeLine(false, i, cols, isMobile ? 24 : 38);
  }
  ctx.restore();

  // Photon-Sphere Accretion Caustic with relativistic Doppler brightness asymmetry
  const ringPt = project(wellCenterX, wellCenterZ);
  const rx = scaleDim * (isMobile ? 0.14 : 0.125);
  const ry = rx * 0.34;

  ctx.save();
  ctx.globalCompositeOperation = 'lighter';
  ctx.translate(ringPt.x, ringPt.y - scaleDim * 0.085);
  ctx.rotate(-0.08);

  // Subtle dark event-horizon core mask
  ctx.globalCompositeOperation = 'source-over';
  const holeGrad = ctx.createRadialGradient(0, 0, rx * 0.1, 0, 0, rx * 0.92);
  holeGrad.addColorStop(0, 'rgba(2, 4, 10, 0.88)');
  holeGrad.addColorStop(0.62, 'rgba(2, 4, 10, 0.42)');
  holeGrad.addColorStop(1, 'rgba(2, 4, 10, 0)');
  ctx.fillStyle = holeGrad;
  ctx.beginPath();
  ctx.ellipse(0, 0, rx * 0.92, ry * 1.45, 0, 0, Math.PI * 2);
  ctx.fill();

  // Primary relativistic caustic arcs (brighter left approaching limb)
  ctx.globalCompositeOperation = 'lighter';
  const angleShift = t * 0.25;
  const arcSegs = 48;
  for (let i = 0; i < arcSegs; i++) {
    const a0 = (i / arcSegs) * Math.PI * 2;
    const a1 = ((i + 1) / arcSegs) * Math.PI * 2;
    const doppler = 0.45 + 0.55 * Math.pow(0.5 + 0.5 * Math.cos(a0 - angleShift * 0.35 + 2.4), 1.4);
    ctx.strokeStyle =
      i % 2 === 0
        ? `rgba(251, 191, 36, ${(0.56 * doppler).toFixed(3)})`
        : `rgba(56, 189, 248, ${(0.34 * doppler).toFixed(3)})`;
    ctx.lineWidth = 1.2 + doppler * 1.1;
    ctx.beginPath();
    ctx.ellipse(0, 0, rx, ry, 0, a0, a1);
    ctx.stroke();
  }

  // Secondary tilted Einstein ring halo
  ctx.strokeStyle = 'rgba(253, 224, 71, 0.22)';
  ctx.lineWidth = 0.85;
  ctx.beginPath();
  ctx.ellipse(0, 0, rx * 0.72, rx * 0.72, 0, 0, Math.PI * 2);
  ctx.stroke();

  ctx.restore();
}

/** 2. Quantum Interference (Twin-Source Huygens Ripples & EM Wave Packets) */
function renderQuantumInterference(
  ctx: CanvasRenderingContext2D,
  w: number,
  h: number,
  t: number,
  dust: QuantumParticle[]
) {
  // Deep quantum ultraviolet-navy base
  const bg = ctx.createLinearGradient(0, 0, w, h);
  bg.addColorStop(0, '#040512');
  bg.addColorStop(0.5, '#060616');
  bg.addColorStop(1, '#09061d');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, w, h);

  const isMobile = w < 768;
  const maxDim = Math.max(w, h);
  const s1x = w * 0.37;
  const s1y = h * 0.44;
  const s2x = w * 0.63;
  const s2y = h * 0.50;

  // Ambient cyan & violet energy pools around coherent sources
  const p1 = ctx.createRadialGradient(s1x, s1y, 0, s1x, s1y, maxDim * 0.42);
  p1.addColorStop(0, 'rgba(34, 211, 238, 0.14)');
  p1.addColorStop(0.5, 'rgba(45, 212, 191, 0.05)');
  p1.addColorStop(1, 'rgba(6, 6, 22, 0)');
  ctx.fillStyle = p1;
  ctx.fillRect(0, 0, w, h);

  const p2 = ctx.createRadialGradient(s2x, s2y, 0, s2x, s2y, maxDim * 0.44);
  p2.addColorStop(0, 'rgba(168, 85, 247, 0.15)');
  p2.addColorStop(0.5, 'rgba(129, 140, 248, 0.05)');
  p2.addColorStop(1, 'rgba(6, 6, 22, 0)');
  ctx.fillStyle = p2;
  ctx.fillRect(0, 0, w, h);

  ctx.save();
  ctx.globalCompositeOperation = 'lighter';

  // Dual-source coherent Huygens concentric wavefronts
  const spacing = isMobile ? 48 : 42;
  const maxRadius = Math.hypot(w, h) * 0.72;
  const ringCount = Math.ceil(maxRadius / spacing);
  const phasePx = (t * 20) % spacing;

  for (let i = 0; i < ringCount; i++) {
    const r = i * spacing + phasePx;
    const fade = Math.max(0, 1 - r / maxRadius);
    const alpha = fade * fade * 0.24;
    if (alpha < 0.008) continue;

    ctx.lineWidth = 0.85;
    ctx.strokeStyle = `rgba(34, 211, 238, ${alpha.toFixed(3)})`;
    ctx.beginPath();
    ctx.arc(s1x, s1y, r, 0, Math.PI * 2);
    ctx.stroke();

    ctx.strokeStyle = `rgba(168, 85, 247, ${(alpha * 0.95).toFixed(3)})`;
    ctx.beginPath();
    ctx.arc(s2x, s2y, r, 0, Math.PI * 2);
    ctx.stroke();
  }

  // Constructive interference nodal hyperbola accents
  const midX = (s1x + s2x) / 2;
  const midY = (s1y + s2y) / 2;
  const d = Math.hypot(s2x - s1x, s2y - s1y);
  const axisAngle = Math.atan2(s2y - s1y, s2x - s1x);

  ctx.save();
  ctx.translate(midX, midY);
  ctx.rotate(axisAngle);
  const orders = [-2, -1, 0, 1, 2];
  orders.forEach((m) => {
    const alpha = m === 0 ? 0.16 : 0.095;
    ctx.strokeStyle =
      m === 0
        ? `rgba(45, 212, 191, ${alpha})`
        : `rgba(125, 211, 252, ${alpha})`;
    ctx.lineWidth = m === 0 ? 1.15 : 0.85;
    ctx.beginPath();
    if (m === 0) {
      ctx.moveTo(0, -maxDim * 0.55);
      ctx.lineTo(0, maxDim * 0.55);
    } else {
      const a = Math.abs(m) * (d * 0.14);
      const b = Math.sqrt(Math.max(10, (d * 0.45) ** 2 - a * a));
      const sign = m > 0 ? 1 : -1;
      for (let s = -28; s <= 28; s++) {
        const u = s / 16;
        const hx = sign * a * Math.cosh(u);
        const hy = b * Math.sinh(u);
        if (s === -28) ctx.moveTo(hx, hy);
        else ctx.lineTo(hx, hy);
      }
    }
    ctx.stroke();
  });
  ctx.restore();

  // Subtle glowing source cores
  [
    { x: s1x, y: s1y, col: 'rgba(34, 211, 238, 0.9)' },
    { x: s2x, y: s2y, col: 'rgba(192, 132, 252, 0.9)' },
  ].forEach(({ x, y, col }) => {
    const g = ctx.createRadialGradient(x, y, 0, x, y, 16);
    g.addColorStop(0, col);
    g.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(x, y, 16, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = '#ffffff';
    ctx.beginPath();
    ctx.arc(x, y, 1.8, 0, Math.PI * 2);
    ctx.fill();
  });

  // 3 Floating Gaussian-modulated EM / de Broglie wavepackets
  const packets = [
    {
      yBase: 0.30,
      amp: 0.055,
      k: 0.036,
      omega: 1.5,
      sigma: 0.19,
      drift: 0.035,
      offset: 0.1,
      stroke: 'rgba(45, 212, 191, 0.56)',
      fill: 'rgba(45, 212, 191, 0.09)',
    },
    {
      yBase: 0.62,
      amp: 0.068,
      k: 0.044,
      omega: -1.85,
      sigma: 0.22,
      drift: -0.028,
      offset: 0.65,
      stroke: 'rgba(34, 211, 238, 0.60)',
      fill: 'rgba(34, 211, 238, 0.10)',
    },
    {
      yBase: 0.78,
      amp: 0.048,
      k: 0.030,
      omega: 1.25,
      sigma: 0.24,
      drift: 0.022,
      offset: 0.4,
      stroke: 'rgba(168, 85, 247, 0.52)',
      fill: 'rgba(168, 85, 247, 0.085)',
    },
  ];

  const step = isMobile ? 8 : 5;
  packets.forEach((pk) => {
    const centerU = (((pk.offset + t * pk.drift) % 1.4) + 1.4) % 1.4 - 0.2;
    const x0 = centerU * w;
    const sigPx = pk.sigma * w;
    const baseY = pk.yBase * h;
    const ampPx = pk.amp * Math.min(w, h);

    // Upper envelope glow ribbon
    ctx.beginPath();
    ctx.moveTo(0, baseY);
    for (let x = 0; x <= w; x += step) {
      const dx = (x - x0) / sigPx;
      const env = Math.exp(-dx * dx);
      const y = baseY - ampPx * env * Math.sin(pk.k * x - pk.omega * t);
      ctx.lineTo(x, y);
    }
    ctx.strokeStyle = pk.stroke;
    ctx.lineWidth = 1.35;
    ctx.stroke();

    // Soft translucent ribbon fill to equilibrium axis
    ctx.lineTo(w, baseY);
    ctx.lineTo(0, baseY);
    ctx.closePath();
    ctx.fillStyle = pk.fill;
    ctx.fill();

    // Subtle Gaussian envelope dashed arc
    ctx.strokeStyle = pk.stroke.replace(/0\.\d+\)/, '0.18)');
    ctx.lineWidth = 0.75;
    ctx.beginPath();
    for (let x = 0; x <= w; x += step * 2) {
      const dx = (x - x0) / sigPx;
      const env = Math.exp(-dx * dx);
      const y = baseY - ampPx * env;
      if (x === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.stroke();
  });

  // Quantum probability dust
  for (let i = 0; i < dust.length; i++) {
    const dPt = dust[i];
    const px = ((((dPt.x + t * dPt.vx) % 1) + 1) % 1) * w;
    const py = ((((dPt.y + t * dPt.vy) % 1) + 1) % 1) * h;
    const shimmer = 0.35 + 0.65 * (0.5 + 0.5 * Math.sin(t * 1.9 + dPt.phase));
    ctx.fillStyle = `rgba(${dPt.color}, ${(shimmer * 0.75).toFixed(3)})`;
    ctx.beginPath();
    ctx.arc(px, py, dPt.r, 0, Math.PI * 2);
    ctx.fill();
  }

  ctx.restore();
}

/** 3. Prismatic Daylight (Clean Porcelain Optics & Whisper-Soft Caustics) */
function renderPrismaticDaylight(
  ctx: CanvasRenderingContext2D,
  w: number,
  h: number,
  t: number
) {
  // Crisp porcelain-white base
  ctx.fillStyle = '#f8fafc';
  ctx.fillRect(0, 0, w, h);

  const isMobile = w < 768;
  const maxDim = Math.max(w, h);

  // Corner prismatic refraction glows (0.05–0.09 whisper-soft opacity)
  const addWash = (cx: number, cy: number, r: number, color: string) => {
    const g = ctx.createRadialGradient(cx, cy, 0, cx, cy, r);
    g.addColorStop(0, color);
    g.addColorStop(1, 'rgba(248, 250, 252, 0)');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, w, h);
  };

  addWash(w * (0.14 + 0.04 * Math.sin(t * 0.18)), h * 0.12, maxDim * 0.42, 'rgba(6, 182, 212, 0.08)');
  addWash(w * (0.86 - 0.04 * Math.cos(t * 0.16)), h * 0.16, maxDim * 0.38, 'rgba(99, 102, 241, 0.075)');
  addWash(w * (0.78 + 0.03 * Math.sin(t * 0.14)), h * 0.88, maxDim * 0.40, 'rgba(245, 158, 11, 0.075)');
  addWash(w * 0.18, h * 0.86, maxDim * 0.36, 'rgba(99, 102, 241, 0.05)');

  // Whisper-soft sweeping optical refraction ribbons along corners
  const ribbons = [
    { color: 'rgba(6, 182, 212, 0.085)', baseY: 0.18, amp: 0.045, freq: 1.15, speed: 0.16, phase: 0.4, lw: 36 },
    { color: 'rgba(99, 102, 241, 0.07)', baseY: 0.22, amp: 0.038, freq: 1.35, speed: -0.14, phase: 2.0, lw: 32 },
    { color: 'rgba(245, 158, 11, 0.065)', baseY: 0.84, amp: 0.042, freq: 1.25, speed: 0.12, phase: 3.6, lw: 42 },
  ];

  const step = isMobile ? 20 : 12;
  ribbons.forEach((rb) => {
    ctx.beginPath();
    for (let x = 0; x <= w + step; x += step) {
      const cx = Math.min(x, w);
      const u = cx / w;
      const y =
        h * (rb.baseY + Math.sin(u * Math.PI * 2 * rb.freq + t * rb.speed + rb.phase) * rb.amp);
      if (x === 0) ctx.moveTo(cx, y);
      else ctx.lineTo(cx, y);
    }
    ctx.strokeStyle = rb.color;
    ctx.lineWidth = rb.lw;
    ctx.lineCap = 'round';
    ctx.stroke();
  });

  // Faint radially masked precision optical coordinate crosshairs (opacity 0.04)
  ctx.save();
  ctx.strokeStyle = 'rgba(15, 23, 42, 0.04)';
  ctx.lineWidth = 1;
  const gridSpacing = isMobile ? 84 : 112;
  for (let x = gridSpacing / 2; x < w; x += gridSpacing) {
    for (let y = gridSpacing / 2; y < h; y += gridSpacing) {
      const dx = (x - w / 2) / (w / 2);
      const dy = (y - h / 2) / (h / 2);
      const edgeWeight = Math.min(1, Math.max(0, Math.hypot(dx, dy) - 0.15));
      if (edgeWeight <= 0.1) continue;
      ctx.globalAlpha = edgeWeight;
      ctx.beginPath();
      ctx.moveTo(x - 4, y);
      ctx.lineTo(x + 4, y);
      ctx.moveTo(x, y - 4);
      ctx.lineTo(x, y + 4);
      ctx.stroke();
    }
  }
  ctx.restore();
}

interface PhysicsLiveBackgroundProps {
  /** Automatically softens canvas opacity on /study/ routes for effortless equation reading. */
  isStudyRoute?: boolean;
}

export const PhysicsLiveBackground: React.FC<PhysicsLiveBackgroundProps> = ({
  isStudyRoute = false,
}) => {
  const { theme, isDark, liveBgEnabled } = usePhysicsTheme();
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    // Theme 1 (solar-horizon) renders the original ObservatoryNightBackdrop directly.
    if (theme === 'solar-horizon') return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

    const shouldAnimate = liveBgEnabled && !prefersReduced;
    const stars = makeStars(165, 20261226, ['255,255,255', '186,230,253', '254,243,199', '199,210,254']);
    const dust = makeQuantumDust(28);

    let cssW = 0;
    let cssH = 0;
    let rafId = 0;
    let resizeTimer = 0;
    let isDisposed = false;
    let simTime = 0;
    let lastMs = 0;

    const resize = () => {
      cssW = window.innerWidth;
      cssH = window.innerHeight;
      const dpr = Math.min(window.devicePixelRatio || 1, cssW < 768 ? 1.5 : 2);
      canvas.width = Math.max(1, Math.floor(cssW * dpr));
      canvas.height = Math.max(1, Math.floor(cssH * dpr));
      canvas.style.width = `${cssW}px`;
      canvas.style.height = `${cssH}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const draw = (activeTheme: PhysicsThemeId, t: number) => {
      if (cssW <= 0 || cssH <= 0) return;
      ctx.clearRect(0, 0, cssW, cssH);
      if (activeTheme === 'spacetime-curvature') {
        renderSpacetimeCurvature(ctx, cssW, cssH, t, stars);
      } else if (activeTheme === 'quantum-interference') {
        renderQuantumInterference(ctx, cssW, cssH, t, dust);
      } else if (activeTheme === 'prismatic-daylight') {
        renderPrismaticDaylight(ctx, cssW, cssH, t);
      }
    };

    const stopLoop = () => {
      if (rafId) {
        window.cancelAnimationFrame(rafId);
        rafId = 0;
      }
    };

    const startLoop = () => {
      if (!shouldAnimate || document.hidden || isDisposed || rafId) return;
      lastMs = performance.now();
      const tick = (nowMs: number) => {
        if (isDisposed || document.hidden) {
          rafId = 0;
          return;
        }
        const dt = Math.min(0.05, Math.max(0, (nowMs - lastMs) * 0.001));
        lastMs = nowMs;
        simTime += dt;
        draw(theme, simTime);
        rafId = window.requestAnimationFrame(tick);
      };
      rafId = window.requestAnimationFrame(tick);
    };

    const handleResize = () => {
      window.clearTimeout(resizeTimer);
      resizeTimer = window.setTimeout(() => {
        if (isDisposed) return;
        resize();
        draw(theme, simTime);
      }, 100);
    };

    const handleVisibility = () => {
      if (document.hidden) stopLoop();
      else if (shouldAnimate) startLoop();
    };

    resize();
    // Always paint one crisp UHD static frame immediately (even when live motion is OFF or reduced).
    draw(theme, 0);
    startLoop();

    let ro: ResizeObserver | null = null;
    if (typeof ResizeObserver !== 'undefined' && containerRef.current) {
      ro = new ResizeObserver(handleResize);
      ro.observe(containerRef.current);
    }
    window.addEventListener('resize', handleResize, { passive: true });
    document.addEventListener('visibilitychange', handleVisibility);

    return () => {
      isDisposed = true;
      stopLoop();
      window.clearTimeout(resizeTimer);
      ro?.disconnect();
      window.removeEventListener('resize', handleResize);
      document.removeEventListener('visibilitychange', handleVisibility);
    };
  }, [theme, liveBgEnabled]);

  const effectiveOpacity = isStudyRoute ? (isDark ? 0.38 : 0.28) : 1;

  if (theme === 'solar-horizon') {
    return (
      <div
        aria-hidden="true"
        className="fixed inset-0 -z-10 pointer-events-none overflow-hidden transition-opacity duration-300"
        style={{ opacity: effectiveOpacity }}
      >
        <ObservatoryNightBackdrop isDark animate={liveBgEnabled} />
      </div>
    );
  }

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="fixed inset-0 -z-10 pointer-events-none overflow-hidden transition-opacity duration-300"
      style={{ opacity: effectiveOpacity }}
    >
      <canvas ref={canvasRef} className="block w-full h-full" />
    </div>
  );
};
