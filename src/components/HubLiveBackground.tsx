import React, { useEffect, useRef } from 'react';
import { HubThemeId, usePhysicsTheme } from '../context/PhysicsThemeContext';

/** Deterministic PRNG so starfields, nodes & astrolabe dust stay balanced on every load. */
function mulberry32(seed: number): () => number {
  let a = seed >>> 0;
  return () => {
    a += 0x6d2b79f5;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t ^= t + Math.imul(t ^ (t >>> 7), 61 | t);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

interface HubStar {
  x: number;
  y: number;
  r: number;
  alpha: number;
  twinkleSpeed: number;
  phase: number;
  tint: string;
}

interface NexusNode {
  x: number;
  y: number;
  vx: number;
  vy: number;
  r: number;
  phase: number;
  rgb: string;
  discipline: 0 | 1 | 2 | 3; // 0: cyan, 1: teal, 2: violet, 3: amber
}

interface OrbitalGlint {
  angleStart: number;
  speed: number;
  altFactor: number; // radial offset above horizon arc
  length: number;
  rgb: string;
  phase: number;
}

interface GoldDustMote {
  x: number;
  y: number;
  vx: number;
  vy: number;
  r: number;
  alpha: number;
  phase: number;
}

const DISCIPLINE_RGB: [string, string, string, string] = [
  '34, 211, 238', // Physics — Cyan (#22d3ee)
  '16, 185, 129', // Chemistry — Teal-Emerald (#10b981)
  '167, 139, 250', // Mathematics — Violet (#a78bfa)
  '245, 158, 11', // Economics — Warm Amber-Gold (#f59e0b)
];

function makeStars(count: number, seed: number, tints: string[]): HubStar[] {
  const rng = mulberry32(seed);
  const out: HubStar[] = [];
  for (let i = 0; i < count; i++) {
    out.push({
      x: rng(),
      y: rng(),
      r: 0.4 + Math.pow(rng(), 2.4) * 1.4,
      alpha: 0.18 + rng() * 0.7,
      twinkleSpeed: 0.45 + rng() * 1.35,
      phase: rng() * Math.PI * 2,
      tint: tints[Math.floor(rng() * tints.length)],
    });
  }
  return out;
}

function makeNexusNodes(count: number): NexusNode[] {
  const rng = mulberry32(417291);
  const out: NexusNode[] = [];
  // Keep nodes evenly distributed with gentle quadrant affinity for the 4 disciplines
  for (let i = 0; i < count; i++) {
    const discipline = (i % 4) as 0 | 1 | 2 | 3;
    const baseQ = [
      { cx: 0.24, cy: 0.34 }, // Cyan — upper-left
      { cx: 0.76, cy: 0.34 }, // Teal — upper-right
      { cx: 0.28, cy: 0.70 }, // Violet — lower-left
      { cx: 0.72, cy: 0.70 }, // Amber — lower-right
    ][discipline];

    const spread = 0.34;
    const x = Math.min(0.97, Math.max(0.03, baseQ.cx + (rng() - 0.5) * 2 * spread));
    const y = Math.min(0.96, Math.max(0.04, baseQ.cy + (rng() - 0.5) * 2 * spread));
    const speed = 0.004 + rng() * 0.006;
    const dir = rng() * Math.PI * 2;
    out.push({
      x,
      y,
      vx: Math.cos(dir) * speed,
      vy: Math.sin(dir) * speed * 0.85,
      r: 1.2 + Math.pow(rng(), 1.6) * 2.0,
      phase: rng() * Math.PI * 2,
      rgb: DISCIPLINE_RGB[discipline],
      discipline,
    });
  }
  return out;
}

function makeOrbitalGlints(): OrbitalGlint[] {
  return [
    { angleStart: -0.46, speed: 0.022, altFactor: 0.032, length: 0.06, rgb: '254, 243, 199', phase: 0.2 },
    { angleStart: 0.14, speed: -0.017, altFactor: 0.056, length: 0.05, rgb: '125, 211, 252', phase: 1.9 },
    { angleStart: -0.18, speed: 0.013, altFactor: 0.088, length: 0.042, rgb: '186, 230, 253', phase: 3.4 },
    { angleStart: 0.32, speed: -0.026, altFactor: 0.024, length: 0.048, rgb: '251, 191, 36', phase: 4.8 },
  ];
}

function makeGoldDust(count: number): GoldDustMote[] {
  const rng = mulberry32(990317);
  const out: GoldDustMote[] = [];
  for (let i = 0; i < count; i++) {
    out.push({
      x: rng(),
      y: rng(),
      vx: (rng() - 0.5) * 0.0045,
      vy: -0.0012 - rng() * 0.0032,
      r: 0.55 + Math.pow(rng(), 2.0) * 1.45,
      alpha: 0.18 + rng() * 0.52,
      phase: rng() * Math.PI * 2,
    });
  }
  return out;
}

function wrap01(v: number): number {
  return ((v % 1) + 1) % 1;
}

/** 1. Knowledge Nexus — Four-Discipline Constellation & Harmony Rings (Default UHD Dark) */
function renderKnowledgeNexus(
  ctx: CanvasRenderingContext2D,
  w: number,
  h: number,
  t: number,
  stars: HubStar[],
  nodes: NexusNode[],
) {
  // Deep observatory obsidian backdrop (#050814)
  const bg = ctx.createLinearGradient(0, 0, w * 0.35, h);
  bg.addColorStop(0, '#040712');
  bg.addColorStop(0.52, '#050814');
  bg.addColorStop(1, '#070b1a');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, w, h);

  const isMobile = w < 768;
  const maxDim = Math.max(w, h);

  // Subtle four-quadrant ambient luminescence tucked gently around the outer horizon
  const driftA = Math.sin(t * 0.14) * 0.025;
  const driftB = Math.cos(t * 0.12) * 0.022;

  const paintAura = (cx: number, cy: number, rad: number, rgb: string, a: number) => {
    const g = ctx.createRadialGradient(cx, cy, 0, cx, cy, rad);
    g.addColorStop(0, `rgba(${rgb}, ${a})`);
    g.addColorStop(0.45, `rgba(${rgb}, ${(a * 0.38).toFixed(4)})`);
    g.addColorStop(1, 'rgba(5, 8, 20, 0)');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, w, h);
  };

  paintAura(w * (0.06 + driftA), h * (0.14 + driftB), maxDim * 0.46, DISCIPLINE_RGB[0], 0.13); // Cyan
  paintAura(w * (0.94 - driftB), h * (0.18 + driftA), maxDim * 0.44, DISCIPLINE_RGB[1], 0.115); // Teal-Emerald
  paintAura(w * (0.10 - driftB), h * (0.90 - driftA), maxDim * 0.48, DISCIPLINE_RGB[2], 0.125); // Violet
  paintAura(w * (0.92 + driftA), h * (0.88 - driftB), maxDim * 0.46, DISCIPLINE_RGB[3], 0.105); // Amber-Gold

  // Crisp background star dust for depth
  for (let i = 0; i < stars.length; i++) {
    const s = stars[i];
    const tw = 0.68 + 0.32 * Math.sin(t * s.twinkleSpeed + s.phase);
    ctx.fillStyle = `rgba(${s.tint}, ${(s.alpha * tw * 0.55).toFixed(3)})`;
    ctx.beginPath();
    ctx.arc(s.x * w, s.y * h, s.r, 0, Math.PI * 2);
    ctx.fill();
  }

  // 3 sweeping, ultra-crisp elliptical harmony rings gliding peacefully behind the lower hero
  const cx = w * 0.5;
  const cy = h * (isMobile ? 0.50 : 0.49);
  const baseRx = Math.min(w * (isMobile ? 0.68 : 0.52), 780);
  const rings = [
    { rx: baseRx * 0.72, ry: baseRx * 0.24, tilt: -0.11 + Math.sin(t * 0.08) * 0.012, rgbA: DISCIPLINE_RGB[0], rgbB: DISCIPLINE_RGB[2], alpha: 0.24, speed: 0.11, phase: 0.4 },
    { rx: baseRx * 0.94, ry: baseRx * 0.31, tilt: 0.085 + Math.cos(t * 0.07) * 0.012, rgbA: DISCIPLINE_RGB[1], rgbB: DISCIPLINE_RGB[3], alpha: 0.20, speed: -0.085, phase: 2.3 },
    { rx: baseRx * 1.15, ry: baseRx * 0.38, tilt: -0.035 + Math.sin(t * 0.06) * 0.01, rgbA: DISCIPLINE_RGB[2], rgbB: DISCIPLINE_RGB[0], alpha: 0.16, speed: 0.065, phase: 4.1 },
  ];

  ctx.save();
  ctx.globalCompositeOperation = 'lighter';

  rings.forEach((ring, idx) => {
    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate(ring.tilt);

    const ringGrad = ctx.createLinearGradient(-ring.rx, 0, ring.rx, 0);
    ringGrad.addColorStop(0, `rgba(${ring.rgbA}, 0.04)`);
    ringGrad.addColorStop(0.28, `rgba(${ring.rgbA}, ${ring.alpha.toFixed(3)})`);
    ringGrad.addColorStop(0.5, 'rgba(226, 232, 240, 0.22)');
    ringGrad.addColorStop(0.72, `rgba(${ring.rgbB}, ${ring.alpha.toFixed(3)})`);
    ringGrad.addColorStop(1, `rgba(${ring.rgbB}, 0.04)`);

    ctx.strokeStyle = ringGrad;
    ctx.lineWidth = idx === 0 ? 1.15 : 0.9;
    ctx.beginPath();
    ctx.ellipse(0, 0, ring.rx, ring.ry, 0, 0, Math.PI * 2);
    ctx.stroke();

    // Soft traveling light pulses across all 4 discipline hues
    const pulses = idx === 1 ? [0, Math.PI] : [0, Math.PI];
    pulses.forEach((offset, pIdx) => {
      const ang = t * ring.speed + ring.phase + offset;
      const px = Math.cos(ang) * ring.rx;
      const py = Math.sin(ang) * ring.ry;
      const col = DISCIPLINE_RGB[(idx + pIdx * 2) % 4];

      // Short trailing luminous arc behind the pulse
      const trailDir = ring.speed >= 0 ? -1 : 1;
      const trailLen = 0.26;
      const tx0 = Math.cos(ang + trailDir * trailLen) * ring.rx;
      const ty0 = Math.sin(ang + trailDir * trailLen) * ring.ry;
      const arcGrad = ctx.createLinearGradient(tx0, ty0, px, py);
      arcGrad.addColorStop(0, `rgba(${col}, 0)`);
      arcGrad.addColorStop(1, `rgba(${col}, 0.72)`);

      ctx.strokeStyle = arcGrad;
      ctx.lineWidth = 1.9;
      ctx.beginPath();
      const segs = 14;
      for (let s = 0; s <= segs; s++) {
        const a = ang + trailDir * trailLen * (1 - s / segs);
        const ax = Math.cos(a) * ring.rx;
        const ay = Math.sin(a) * ring.ry;
        if (s === 0) ctx.moveTo(ax, ay);
        else ctx.lineTo(ax, ay);
      }
      ctx.stroke();

      // Soft orb glow without ctx.filter
      const glow = ctx.createRadialGradient(px, py, 0, px, py, 14);
      glow.addColorStop(0, `rgba(${col}, 0.75)`);
      glow.addColorStop(0.4, `rgba(${col}, 0.22)`);
      glow.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = glow;
      ctx.beginPath();
      ctx.arc(px, py, 14, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = 'rgba(255, 255, 255, 0.92)';
      ctx.beginPath();
      ctx.arc(px, py, 1.75, 0, Math.PI * 2);
      ctx.fill();
    });

    ctx.restore();
  });

  // Compute current slow-drifting positions for the multi-subject knowledge nodes
  const activeCount = isMobile ? Math.min(26, nodes.length) : nodes.length;
  const pts: Array<{ x: number; y: number; r: number; rgb: string; pulse: number }> = [];
  for (let i = 0; i < activeCount; i++) {
    const n = nodes[i];
    const x = wrap01(n.x + t * n.vx + Math.sin(t * 0.22 + n.phase) * 0.008) * w;
    const y = wrap01(n.y + t * n.vy + Math.cos(t * 0.19 + n.phase) * 0.008) * h;
    const pulse = 0.62 + 0.38 * Math.sin(t * 1.45 + n.phase);
    pts.push({ x, y, r: n.r, rgb: n.rgb, pulse });
  }

  // Delicate translucent connecting arcs when nearby nodes align (cross-disciplinary links)
  const maxLinkDist = isMobile ? 128 : 175;
  const maxLinkDistSq = maxLinkDist * maxLinkDist;
  ctx.lineWidth = 0.8;

  for (let i = 0; i < pts.length; i++) {
    const a = pts[i];
    for (let j = i + 1; j < pts.length; j++) {
      const b = pts[j];
      const dx = b.x - a.x;
      const dy = b.y - a.y;
      const dSq = dx * dx + dy * dy;
      if (dSq > maxLinkDistSq || dSq < 1) continue;

      const dist = Math.sqrt(dSq);
      const strength = 1 - dist / maxLinkDist;
      const lineAlpha = strength * strength * 0.28;
      if (lineAlpha < 0.012) continue;

      const lg = ctx.createLinearGradient(a.x, a.y, b.x, b.y);
      lg.addColorStop(0, `rgba(${a.rgb}, ${lineAlpha.toFixed(3)})`);
      lg.addColorStop(1, `rgba(${b.rgb}, ${lineAlpha.toFixed(3)})`);
      ctx.strokeStyle = lg;

      // Very gentle arc bend for organic orbital threads
      const mx = (a.x + b.x) * 0.5;
      const my = (a.y + b.y) * 0.5;
      const inv = 1 / dist;
      const bend = ((i + j) % 2 === 0 ? 1 : -1) * Math.min(14, dist * 0.09);
      const cpx = mx - dy * inv * bend;
      const cpy = my + dx * inv * bend;

      ctx.beginPath();
      ctx.moveTo(a.x, a.y);
      ctx.quadraticCurveTo(cpx, cpy, b.x, b.y);
      ctx.stroke();
    }
  }

  // Luminous knowledge nodes with soft outer halos
  for (let i = 0; i < pts.length; i++) {
    const p = pts[i];
    const haloR = p.r * 5.2;
    const g = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, haloR);
    g.addColorStop(0, `rgba(${p.rgb}, ${(0.42 * p.pulse).toFixed(3)})`);
    g.addColorStop(0.45, `rgba(${p.rgb}, ${(0.12 * p.pulse).toFixed(3)})`);
    g.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(p.x, p.y, haloR, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = `rgba(255, 255, 255, ${(0.55 + 0.4 * p.pulse).toFixed(3)})`;
    ctx.beginPath();
    ctx.arc(p.x, p.y, Math.max(1.0, p.r * 0.65), 0, Math.PI * 2);
    ctx.fill();
  }

  ctx.restore();
}

/** 2. Orbital Dawn — Curved Earth-Limb Sunrise & Rayleigh Atmosphere (UHD Dark) */
function renderOrbitalDawn(
  ctx: CanvasRenderingContext2D,
  w: number,
  h: number,
  t: number,
  stars: HubStar[],
  glints: OrbitalGlint[],
) {
  // Deep space upper sky (#040712)
  const sky = ctx.createLinearGradient(0, 0, 0, h);
  sky.addColorStop(0, '#02040b');
  sky.addColorStop(0.45, '#040712');
  sky.addColorStop(0.82, '#061126');
  sky.addColorStop(1, '#03060f');
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, w, h);

  const isMobile = w < 768;
  // Massive planetary sphere positioned below the viewport so its curved limb arcs across the bottom
  const planetR = Math.max(w * (isMobile ? 1.55 : 1.38), h * 2.15);
  const planetCx = w * 0.5;
  const horizonCrestY = h * (isMobile ? 0.77 : 0.74);
  const planetCy = horizonCrestY + planetR;

  // Ambient upper-atmosphere dawn bloom fanning gently behind cards
  const breath = 0.94 + 0.06 * Math.sin(t * 0.35);
  const outerBloom = ctx.createRadialGradient(
    planetCx,
    horizonCrestY,
    planetR * 0.01,
    planetCx,
    horizonCrestY,
    Math.max(w, h) * 0.68,
  );
  outerBloom.addColorStop(0, `rgba(251, 191, 36, ${(0.22 * breath).toFixed(3)})`);
  outerBloom.addColorStop(0.24, `rgba(34, 211, 238, ${(0.16 * breath).toFixed(3)})`);
  outerBloom.addColorStop(0.56, 'rgba(29, 78, 216, 0.09)');
  outerBloom.addColorStop(1, 'rgba(4, 7, 18, 0)');
  ctx.fillStyle = outerBloom;
  ctx.fillRect(0, 0, w, h);

  // Crisp multi-scale twinkling starfield fading gracefully near the bright atmospheric limb
  for (let i = 0; i < stars.length; i++) {
    const s = stars[i];
    const sx = s.x * w;
    const sy = s.y * h;
    const distFromCenter = Math.hypot(sx - planetCx, sy - planetCy);
    const altAboveLimb = distFromCenter - planetR;
    if (altAboveLimb < 14) continue;
    const limbFade = Math.min(1, (altAboveLimb - 14) / (h * 0.24));
    const tw = 0.66 + 0.34 * Math.sin(t * s.twinkleSpeed + s.phase);
    ctx.fillStyle = `rgba(${s.tint}, ${(s.alpha * tw * limbFade).toFixed(3)})`;
    ctx.beginPath();
    ctx.arc(sx, sy, s.r, 0, Math.PI * 2);
    ctx.fill();
  }

  // Visible half-angle of the horizon limb across the viewport width
  const halfSpanAng = Math.min(0.95, Math.asin(Math.min(0.98, (w * 0.62) / planetR)));
  const aStart = -Math.PI * 0.5 - halfSpanAng;
  const aEnd = -Math.PI * 0.5 + halfSpanAng;

  // High-altitude atmospheric Rayleigh scattering bands (layered crisp arcs, zero ctx.filter)
  ctx.save();
  ctx.globalCompositeOperation = 'lighter';

  const rayleighLayers = [
    { off: 46, lw: 72, alpha: 0.075 },
    { off: 24, lw: 38, alpha: 0.14 },
    { off: 11, lw: 20, alpha: 0.28 },
    { off: 3.5, lw: 9, alpha: 0.52 },
    { off: 0, lw: 2.6, alpha: 0.92 },
  ];

  rayleighLayers.forEach((layer, idx) => {
    const r = planetR + layer.off;
    const arcGrad = ctx.createLinearGradient(0, horizonCrestY, w, horizonCrestY);
    const a = layer.alpha * breath;
    const edgeBlue = '29, 78, 216'; // Deep Sapphire-Indigo (#1d4ed8)
    const midCyan = '34, 211, 238'; // Turquoise-Cyan (#22d3ee)
    const coreAmber = idx >= 3 ? '254, 243, 199' : '251, 191, 36'; // Golden-Amber Dawn (#fbbf24)

    arcGrad.addColorStop(0.0, `rgba(${edgeBlue}, 0)`);
    arcGrad.addColorStop(0.14, `rgba(${edgeBlue}, ${(a * 0.72).toFixed(3)})`);
    arcGrad.addColorStop(0.32, `rgba(${midCyan}, ${(a * 0.92).toFixed(3)})`);
    arcGrad.addColorStop(0.50, `rgba(${coreAmber}, ${Math.min(1, a * 1.1).toFixed(3)})`);
    arcGrad.addColorStop(0.68, `rgba(${midCyan}, ${(a * 0.92).toFixed(3)})`);
    arcGrad.addColorStop(0.86, `rgba(${edgeBlue}, ${(a * 0.72).toFixed(3)})`);
    arcGrad.addColorStop(1.0, `rgba(${edgeBlue}, 0)`);

    ctx.strokeStyle = arcGrad;
    ctx.lineWidth = layer.lw;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.arc(planetCx, planetCy, r, aStart, aEnd);
    ctx.stroke();
  });

  // Subtle shimmering sunrise flare pulse drifting gently along the horizon crest
  const flareShift = Math.sin(t * 0.28) * w * 0.045;
  const flareX = planetCx + flareShift;
  const flareY = horizonCrestY + (planetR - Math.sqrt(Math.max(1, planetR * planetR - flareShift * flareShift)));
  const sunFlare = ctx.createRadialGradient(flareX, flareY, 0, flareX, flareY, Math.min(w * 0.36, 420));
  sunFlare.addColorStop(0, 'rgba(255, 251, 235, 0.42)');
  sunFlare.addColorStop(0.16, 'rgba(251, 191, 36, 0.24)');
  sunFlare.addColorStop(0.45, 'rgba(34, 211, 238, 0.08)');
  sunFlare.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = sunFlare;
  ctx.beginPath();
  ctx.arc(flareX, flareY, Math.min(w * 0.36, 420), 0, Math.PI * 2);
  ctx.fill();

  // Slow drifting high-altitude orbital light glints with delicate fading trails
  glints.forEach((gl) => {
    const centerAng = -Math.PI * 0.5 + (((gl.angleStart + t * gl.speed + 0.65) % 1.3) + 1.3) % 1.3 - 0.65;
    const alt = Math.min(w, h) * gl.altFactor + 16;
    const r = planetR + alt;
    const headX = planetCx + Math.cos(centerAng) * r;
    const headY = planetCy + Math.sin(centerAng) * r;
    if (headX < -80 || headX > w + 80 || headY < -40 || headY > h + 40) return;

    const tailDir = gl.speed >= 0 ? -1 : 1;
    const tailAng = centerAng + tailDir * gl.length;
    const tailX = planetCx + Math.cos(tailAng) * r;
    const tailY = planetCy + Math.sin(tailAng) * r;
    const edgeFade = Math.max(0, 1 - Math.abs(centerAng + Math.PI * 0.5) / 0.62);
    const shimmer = 0.55 + 0.45 * Math.sin(t * 2.1 + gl.phase);
    const a = edgeFade * shimmer;
    if (a < 0.04) return;

    const tg = ctx.createLinearGradient(tailX, tailY, headX, headY);
    tg.addColorStop(0, `rgba(${gl.rgb}, 0)`);
    tg.addColorStop(1, `rgba(${gl.rgb}, ${(a * 0.68).toFixed(3)})`);
    ctx.strokeStyle = tg;
    ctx.lineWidth = 1.25;
    ctx.beginPath();
    ctx.arc(planetCx, planetCy, r, Math.min(tailAng, centerAng), Math.max(tailAng, centerAng));
    ctx.stroke();

    const hg = ctx.createRadialGradient(headX, headY, 0, headX, headY, 8);
    hg.addColorStop(0, `rgba(255, 255, 255, ${(a * 0.85).toFixed(3)})`);
    hg.addColorStop(0.45, `rgba(${gl.rgb}, ${(a * 0.35).toFixed(3)})`);
    hg.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = hg;
    ctx.beginPath();
    ctx.arc(headX, headY, 8, 0, Math.PI * 2);
    ctx.fill();
  });

  ctx.restore();

  // Dark spherical planetary body clipped cleanly below the curved limb
  ctx.save();
  ctx.beginPath();
  ctx.arc(planetCx, planetCy, planetR, 0, Math.PI * 2);
  ctx.clip();

  const bodyGrad = ctx.createRadialGradient(
    planetCx,
    horizonCrestY - planetR * 0.02,
    planetR * 0.01,
    planetCx,
    horizonCrestY + planetR * 0.14,
    Math.max(w, h) * 0.72,
  );
  bodyGrad.addColorStop(0, '#07142b');
  bodyGrad.addColorStop(0.28, '#040a18');
  bodyGrad.addColorStop(1, '#02040a');
  ctx.fillStyle = bodyGrad;
  ctx.fillRect(0, horizonCrestY - 2, w, h - horizonCrestY + 12);

  // Ultra-faint spherical latitude arcs curving gently along the planet surface
  const latCount = 4;
  for (let i = 1; i <= latCount; i++) {
    const r = planetR - i * (isMobile ? 28 : 38);
    const latAlpha = 0.075 - i * 0.014;
    if (latAlpha <= 0) continue;
    ctx.strokeStyle = `rgba(125, 211, 252, ${latAlpha.toFixed(3)})`;
    ctx.lineWidth = 0.75;
    ctx.beginPath();
    ctx.arc(planetCx, planetCy + i * 6, r, aStart, aEnd);
    ctx.stroke();
  }

  // Ultra-faint longitude meridian arcs drifting slowly across planetary curvature
  const meridianCount = isMobile ? 7 : 11;
  const lonDrift = (t * 0.016) % 1;
  for (let i = 0; i < meridianCount; i++) {
    const frac = (((i / meridianCount) + lonDrift) % 1) * 2 - 1; // [-1..1]
    const rx = Math.abs(frac) * w * 0.62;
    const edgeFade = Math.cos(frac * Math.PI * 0.5);
    const alpha = 0.02 + edgeFade * 0.055;
    ctx.strokeStyle = `rgba(148, 163, 184, ${alpha.toFixed(3)})`;
    ctx.lineWidth = 0.75;
    ctx.beginPath();
    ctx.ellipse(planetCx, planetCy, Math.max(8, rx), planetR * 0.996, 0, aStart - 0.15, aEnd + 0.15);
    ctx.stroke();
  }

  // Crisp inner limb rim glow fading into the dark planet surface
  const innerRim = ctx.createRadialGradient(
    planetCx,
    planetCy,
    planetR - 22,
    planetCx,
    planetCy,
    planetR,
  );
  innerRim.addColorStop(0, 'rgba(34, 211, 238, 0)');
  innerRim.addColorStop(0.75, 'rgba(56, 189, 248, 0.11)');
  innerRim.addColorStop(1, 'rgba(254, 243, 199, 0.34)');
  ctx.fillStyle = innerRim;
  ctx.beginPath();
  ctx.arc(planetCx, planetCy, planetR, aStart, aEnd);
  ctx.lineTo(planetCx, planetCy);
  ctx.closePath();
  ctx.fill();

  ctx.restore();
}

/** 3. Celestial Astrolabe — Precision Rotating Armillary & Brass Geometry (UHD Dark) */
function renderCelestialAstrolabe(
  ctx: CanvasRenderingContext2D,
  w: number,
  h: number,
  t: number,
  stars: HubStar[],
  dust: GoldDustMote[],
) {
  // Deep royal midnight backdrop (#060918)
  const bg = ctx.createRadialGradient(w * 0.54, h * 0.52, 0, w * 0.5, h * 0.5, Math.max(w, h) * 0.78);
  bg.addColorStop(0, '#0b122b');
  bg.addColorStop(0.5, '#060918');
  bg.addColorStop(1, '#03050f');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, w, h);

  const isMobile = w < 768;
  // Offset slightly lower/right on desktop so frosted cards glide effortlessly above it
  const cx = w * (isMobile ? 0.50 : 0.54);
  const cy = h * (isMobile ? 0.58 : 0.56);
  const baseR = Math.min(w, h) * (isMobile ? 0.48 : 0.47);

  // Subtle brass-gold & sapphire ambient illumination behind the astrolabe
  const halo = ctx.createRadialGradient(cx, cy, baseR * 0.08, cx, cy, baseR * 1.45);
  halo.addColorStop(0, 'rgba(245, 158, 11, 0.11)');
  halo.addColorStop(0.45, 'rgba(148, 163, 184, 0.05)');
  halo.addColorStop(1, 'rgba(6, 9, 24, 0)');
  ctx.fillStyle = halo;
  ctx.fillRect(0, 0, w, h);

  // Quiet sapphire-white starfield
  for (let i = 0; i < stars.length; i++) {
    const s = stars[i];
    const tw = 0.7 + 0.3 * Math.sin(t * s.twinkleSpeed + s.phase);
    ctx.fillStyle = `rgba(${s.tint}, ${(s.alpha * tw * 0.45).toFixed(3)})`;
    ctx.beginPath();
    ctx.arc(s.x * w, s.y * h, s.r, 0, Math.PI * 2);
    ctx.fill();
  }

  ctx.save();
  ctx.translate(cx, cy);

  // Subtle compass crosshairs & cardinal rhumb lines (very low opacity)
  ctx.strokeStyle = 'rgba(148, 163, 184, 0.08)';
  ctx.lineWidth = 0.75;
  for (let k = 0; k < 4; k++) {
    const a = (k * Math.PI) / 4;
    ctx.beginPath();
    ctx.moveTo(Math.cos(a) * -baseR * 1.28, Math.sin(a) * -baseR * 1.28);
    ctx.lineTo(Math.cos(a) * baseR * 1.28, Math.sin(a) * baseR * 1.28);
    ctx.stroke();
  }

  // Ring 1: Outer Graduated Brass Meridian Circle with ultra-fine degree tick marks
  ctx.save();
  ctx.rotate(t * 0.018);
  const rOuter = baseR * 1.0;
  ctx.strokeStyle = 'rgba(245, 158, 11, 0.25)';
  ctx.lineWidth = 1.15;
  ctx.beginPath();
  ctx.arc(0, 0, rOuter, 0, Math.PI * 2);
  ctx.stroke();

  ctx.strokeStyle = 'rgba(245, 158, 11, 0.14)';
  ctx.lineWidth = 0.75;
  ctx.beginPath();
  ctx.arc(0, 0, rOuter * 0.96, 0, Math.PI * 2);
  ctx.stroke();

  // Ultra-fine degree ticks (every 5°; longer every 15° & 30°)
  for (let deg = 0; deg < 360; deg += isMobile ? 6 : 5) {
    const a = (deg * Math.PI) / 180;
    const isMajor = deg % 30 === 0;
    const isMed = !isMajor && deg % 15 === 0;
    const inner = rOuter * (isMajor ? 0.925 : isMed ? 0.942 : 0.955);
    ctx.strokeStyle = isMajor
      ? 'rgba(251, 191, 36, 0.30)'
      : isMed
        ? 'rgba(245, 158, 11, 0.20)'
        : 'rgba(148, 163, 184, 0.14)';
    ctx.lineWidth = isMajor ? 1.1 : 0.65;
    ctx.beginPath();
    ctx.moveTo(Math.cos(a) * inner, Math.sin(a) * inner);
    ctx.lineTo(Math.cos(a) * rOuter, Math.sin(a) * rOuter);
    ctx.stroke();
  }
  ctx.restore();

  // Ring 2: Counter-rotating pale-silver structural ring
  ctx.save();
  ctx.rotate(-t * 0.025);
  const rMid = baseR * 0.78;
  ctx.strokeStyle = 'rgba(148, 163, 184, 0.24)';
  ctx.lineWidth = 1.0;
  ctx.beginPath();
  ctx.arc(0, 0, rMid, 0, Math.PI * 2);
  ctx.stroke();

  ctx.setLineDash([4, 9]);
  ctx.strokeStyle = 'rgba(245, 158, 11, 0.18)';
  ctx.lineWidth = 0.8;
  ctx.beginPath();
  ctx.arc(0, 0, rMid * 0.95, 0, Math.PI * 2);
  ctx.stroke();
  ctx.setLineDash([]);

  // Inscribed scholarly 6-point astrolabe geometry
  ctx.strokeStyle = 'rgba(148, 163, 184, 0.11)';
  ctx.lineWidth = 0.75;
  ctx.beginPath();
  for (let i = 0; i <= 6; i++) {
    const a = (i * Math.PI) / 3;
    const x = Math.cos(a) * rMid;
    const y = Math.sin(a) * rMid;
    if (i === 0) ctx.moveTo(x, y);
    else ctx.lineTo(x, y);
  }
  ctx.stroke();
  ctx.restore();

  // Ring 3: Tilted Brass Ecliptic Armillary Ellipse + Alignment Glints
  const eclipticTilt = -0.34 + Math.sin(t * 0.09) * 0.025;
  const eclRx = baseR * 0.98;
  const eclRy = baseR * 0.36;
  ctx.save();
  ctx.rotate(eclipticTilt);

  ctx.strokeStyle = 'rgba(245, 158, 11, 0.30)';
  ctx.lineWidth = 1.25;
  ctx.beginPath();
  ctx.ellipse(0, 0, eclRx, eclRy, 0, 0, Math.PI * 2);
  ctx.stroke();

  ctx.strokeStyle = 'rgba(251, 191, 36, 0.14)';
  ctx.lineWidth = 0.7;
  ctx.beginPath();
  ctx.ellipse(0, 0, eclRx * 0.94, eclRy * 0.91, 0, 0, Math.PI * 2);
  ctx.stroke();

  // Soft luminous golden alignment glints sliding smoothly along the graduated ecliptic
  ctx.globalCompositeOperation = 'lighter';
  const glintOffsets = [0.4, Math.PI + 0.4];
  glintOffsets.forEach((off, idx) => {
    const ang = t * 0.12 + off;
    const gx = Math.cos(ang) * eclRx;
    const gy = Math.sin(ang) * eclRy;

    // Whisper-fine golden wake arc
    const segs = 14;
    const trail = 0.28;
    const tx0 = Math.cos(ang - trail) * eclRx;
    const ty0 = Math.sin(ang - trail) * eclRy;
    const wakeGrad = ctx.createLinearGradient(tx0, ty0, gx, gy);
    wakeGrad.addColorStop(0, 'rgba(245, 158, 11, 0)');
    wakeGrad.addColorStop(1, idx === 0 ? 'rgba(251, 191, 36, 0.72)' : 'rgba(226, 232, 240, 0.56)');
    ctx.strokeStyle = wakeGrad;
    ctx.lineWidth = 2.0;
    ctx.beginPath();
    for (let s = 0; s <= segs; s++) {
      const a = ang - trail * (1 - s / segs);
      const ax = Math.cos(a) * eclRx;
      const ay = Math.sin(a) * eclRy;
      if (s === 0) ctx.moveTo(ax, ay);
      else ctx.lineTo(ax, ay);
    }
    ctx.stroke();

    const gGlow = ctx.createRadialGradient(gx, gy, 0, gx, gy, 15);
    gGlow.addColorStop(0, 'rgba(254, 243, 199, 0.8)');
    gGlow.addColorStop(0.35, 'rgba(245, 158, 11, 0.28)');
    gGlow.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = gGlow;
    ctx.beginPath();
    ctx.arc(gx, gy, 15, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = '#fffbeb';
    ctx.beginPath();
    ctx.arc(gx, gy, 1.85, 0, Math.PI * 2);
    ctx.fill();
  });
  ctx.restore();

  // Ring 4: Steep Equatorial Meridian Ellipse (pale silver)
  ctx.save();
  ctx.rotate(0.42 + Math.cos(t * 0.07) * 0.02);
  ctx.strokeStyle = 'rgba(148, 163, 184, 0.22)';
  ctx.lineWidth = 1.0;
  ctx.beginPath();
  ctx.ellipse(0, 0, baseR * 0.44, baseR * 0.92, 0, 0, Math.PI * 2);
  ctx.stroke();
  ctx.restore();

  // Ring 5: Inner brass dial & delicate solar core reticle
  ctx.save();
  ctx.rotate(t * 0.032);
  const rInner = baseR * 0.34;
  ctx.strokeStyle = 'rgba(245, 158, 11, 0.22)';
  ctx.lineWidth = 0.9;
  ctx.beginPath();
  ctx.arc(0, 0, rInner, 0, Math.PI * 2);
  ctx.stroke();
  for (let i = 0; i < 12; i++) {
    const a = (i * Math.PI) / 6;
    ctx.beginPath();
    ctx.moveTo(Math.cos(a) * rInner * 0.85, Math.sin(a) * rInner * 0.85);
    ctx.lineTo(Math.cos(a) * rInner, Math.sin(a) * rInner);
    ctx.stroke();
  }
  ctx.restore();

  // Central pivot jewel
  const centerGlow = ctx.createRadialGradient(0, 0, 0, 0, 0, baseR * 0.12);
  centerGlow.addColorStop(0, 'rgba(251, 191, 36, 0.32)');
  centerGlow.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = centerGlow;
  ctx.beginPath();
  ctx.arc(0, 0, baseR * 0.12, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = 'rgba(253, 230, 138, 0.65)';
  ctx.beginPath();
  ctx.arc(0, 0, 2.5, 0, Math.PI * 2);
  ctx.fill();

  ctx.restore();

  // Delicate drifting golden dust motes
  for (let i = 0; i < dust.length; i++) {
    const d = dust[i];
    const px = wrap01(d.x + t * d.vx) * w;
    const py = wrap01(d.y + t * d.vy) * h;
    const tw = 0.55 + 0.45 * Math.sin(t * 1.4 + d.phase);
    ctx.fillStyle = `rgba(251, 191, 36, ${(d.alpha * tw * 0.65).toFixed(3)})`;
    ctx.beginPath();
    ctx.arc(px, py, d.r, 0, Math.PI * 2);
    ctx.fill();
  }
}

/** 4. Gallery Daylight — Museum Studio Alabaster & Four-Discipline Watercolor Washes (Light) */
function renderGalleryDaylight(
  ctx: CanvasRenderingContext2D,
  w: number,
  h: number,
  t: number,
) {
  // Crisp museum alabaster canvas (#fafaf8 / #f8fafc)
  const bg = ctx.createLinearGradient(0, 0, w, h);
  bg.addColorStop(0, '#fafaf8');
  bg.addColorStop(0.55, '#f8fafc');
  bg.addColorStop(1, '#fafaf7');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, w, h);

  const isMobile = w < 768;
  const maxDim = Math.max(w, h);
  const d1 = Math.sin(t * 0.14) * 0.03;
  const d2 = Math.cos(t * 0.12) * 0.025;

  // Four-discipline watercolor washes tucked gently into the four outer corners (0.06–0.10 opacity)
  const paintWash = (cx: number, cy: number, r: number, rgb: string, alpha: number) => {
    const g = ctx.createRadialGradient(cx, cy, 0, cx, cy, r);
    g.addColorStop(0, `rgba(${rgb}, ${alpha})`);
    g.addColorStop(0.5, `rgba(${rgb}, ${(alpha * 0.35).toFixed(4)})`);
    g.addColorStop(1, 'rgba(250, 250, 248, 0)');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, w, h);
  };

  paintWash(w * (0.08 + d1), h * (0.12 + d2), maxDim * 0.44, DISCIPLINE_RGB[0], 0.095); // Cyan
  paintWash(w * (0.92 - d2), h * (0.14 + d1), maxDim * 0.42, DISCIPLINE_RGB[1], 0.082); // Teal-Emerald
  paintWash(w * (0.12 - d2), h * (0.88 - d1), maxDim * 0.44, DISCIPLINE_RGB[2], 0.085); // Violet
  paintWash(w * (0.90 + d1), h * (0.86 - d2), maxDim * 0.42, DISCIPLINE_RGB[3], 0.088); // Amber

  // Ultra-faint architectural compass hairline rings (opacity ~0.04)
  ctx.save();
  const cx = w * 0.5;
  const cy = h * 0.54;
  const rBase = Math.min(w, h) * (isMobile ? 0.42 : 0.46);

  ctx.strokeStyle = 'rgba(15, 23, 42, 0.04)';
  ctx.lineWidth = 1;
  [0.62, 0.92, 1.24].forEach((mult) => {
    ctx.beginPath();
    ctx.arc(cx, cy, rBase * mult, 0, Math.PI * 2);
    ctx.stroke();
  });

  // Subtle slowly rotating architectural protractor ticks along the middle ring
  ctx.save();
  ctx.translate(cx, cy);
  ctx.rotate(t * 0.012);
  const rTick = rBase * 0.92;
  ctx.strokeStyle = 'rgba(15, 23, 42, 0.045)';
  ctx.lineWidth = 0.85;
  for (let deg = 0; deg < 360; deg += 15) {
    const a = (deg * Math.PI) / 180;
    const len = deg % 45 === 0 ? 12 : 6;
    ctx.beginPath();
    ctx.moveTo(Math.cos(a) * (rTick - len), Math.sin(a) * (rTick - len));
    ctx.lineTo(Math.cos(a) * rTick, Math.sin(a) * rTick);
    ctx.stroke();
  }
  ctx.restore();

  // Whisper-faint diagonal gallery rule lines at outer edges
  ctx.strokeStyle = 'rgba(15, 23, 42, 0.03)';
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(cx - rBase * 1.4, cy);
  ctx.lineTo(cx + rBase * 1.4, cy);
  ctx.moveTo(cx, cy - rBase * 1.4);
  ctx.lineTo(cx, cy + rBase * 1.4);
  ctx.stroke();

  ctx.restore();
}

export const HubLiveBackground: React.FC = () => {
  const { hubTheme, hubLiveBg } = usePhysicsTheme();
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

    const shouldAnimate = hubLiveBg && !prefersReduced;

    const stars = makeStars(145, 731904, [
      '255,255,255',
      '224,242,254',
      '254,243,199',
      '221,214,254',
    ]);
    const nexusNodes = makeNexusNodes(48);
    const orbitalGlints = makeOrbitalGlints();
    const goldDust = makeGoldDust(32);

    let cssW = 0;
    let cssH = 0;
    let rafId = 0;
    let resizeTimer = 0;
    let isDisposed = false;
    let simTime = 0;
    let lastMs = 0;

    const resize = () => {
      const rect = containerRef.current?.getBoundingClientRect();
      cssW = Math.max(1, Math.round(rect?.width || window.innerWidth));
      cssH = Math.max(1, Math.round(rect?.height || window.innerHeight));
      const dpr = Math.min(window.devicePixelRatio || 1, cssW < 768 ? 1.5 : 2);
      canvas.width = Math.max(1, Math.floor(cssW * dpr));
      canvas.height = Math.max(1, Math.floor(cssH * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const draw = (activeTheme: HubThemeId, t: number) => {
      if (cssW <= 0 || cssH <= 0) return;
      ctx.clearRect(0, 0, cssW, cssH);
      if (activeTheme === 'knowledge-nexus') {
        renderKnowledgeNexus(ctx, cssW, cssH, t, stars, nexusNodes);
      } else if (activeTheme === 'orbital-dawn') {
        renderOrbitalDawn(ctx, cssW, cssH, t, stars, orbitalGlints);
      } else if (activeTheme === 'celestial-astrolabe') {
        renderCelestialAstrolabe(ctx, cssW, cssH, t, stars, goldDust);
      } else if (activeTheme === 'gallery-daylight') {
        renderGalleryDaylight(ctx, cssW, cssH, t);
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
        draw(hubTheme, simTime);
        rafId = window.requestAnimationFrame(tick);
      };
      rafId = window.requestAnimationFrame(tick);
    };

    const handleResize = () => {
      window.clearTimeout(resizeTimer);
      resizeTimer = window.setTimeout(() => {
        if (isDisposed) return;
        resize();
        draw(hubTheme, simTime);
      }, 40);
    };

    const handleVisibility = () => {
      if (document.hidden) stopLoop();
      else if (shouldAnimate) startLoop();
    };

    resize();
    // Always paint one crisp UHD static frame immediately (even when live motion is OFF or reduced).
    draw(hubTheme, 0);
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
  }, [hubTheme, hubLiveBg]);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="fixed inset-0 -z-10 pointer-events-none overflow-hidden transition-opacity duration-300"
    >
      <canvas ref={canvasRef} className="block w-full h-full" />
    </div>
  );
};
