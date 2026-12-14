import React, { useEffect, useRef } from 'react';

export interface DipoleHeroCanvasProps {
  theme: 'light' | 'dark';
  polarityFlipped: boolean;
  onTogglePolarity: () => void;
}

interface Vec2 {
  x: number;
  y: number;
}

interface StreamParticle {
  curveIdx: number;
  t: number;
  speed: number;
  size: number;
  isPolar?: boolean;
  polarRole?: 'north-out' | 'south-in';
}

const SHELL_HEIGHTS = [36, 66, 102, 144, 190, 240] as const;
const SHELL_SPREADS = [0.65, 1.05, 1.5, 2.0, 2.55, 3.15] as const;
const CLOSED_SEGMENTS = 48;
const POLAR_SEGMENTS = 24;

function lerp(a: number, b: number, t: number): number {
  return a + (b - a) * t;
}

function sampleFluxColor(u: number): [number, number, number] {
  const clamped = Math.max(0, Math.min(1, u));
  if (clamped < 0.5) {
    const k = clamped * 2;
    // #f43f5e (244, 63, 94) -> #38bdf8 (56, 189, 248)
    return [
      Math.round(lerp(244, 56, k)),
      Math.round(lerp(63, 189, k)),
      Math.round(lerp(94, 248, k)),
    ];
  }
  const k = (clamped - 0.5) * 2;
  // #38bdf8 (56, 189, 248) -> #6366f1 (99, 102, 241)
  return [
    Math.round(lerp(56, 99, k)),
    Math.round(lerp(189, 102, k)),
    Math.round(lerp(248, 241, k)),
  ];
}

/**
 * Interactive HTML5 Canvas for the Observatory Hero displaying 6 symmetric pairs
 * (12 full smooth arches: 6 above + 6 below) plus 3 open polar field rays per pole,
 * smooth Gaussian cursor deflection, luminous flowing flux orbs with trailing tails,
 * click-to-flip polarity, and a metallic glassmorphic N <-> S dipole bar magnet.
 */
export const DipoleHeroCanvas: React.FC<DipoleHeroCanvasProps> = ({
  theme,
  polarityFlipped,
  onTogglePolarity,
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const stateRef = useRef({
    theme,
    polarityFlipped,
    prevFlipped: polarityFlipped,
    targetMouse: { x: 0, y: 0, active: false },
    smoothMouse: { x: 0, y: 0, active: 0 },
  });

  stateRef.current.theme = theme;
  stateRef.current.polarityFlipped = polarityFlipped;

  useEffect(() => {
    const container = containerRef.current;
    const canvas = canvasRef.current;
    if (!container || !canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const motionQuery =
      typeof window !== 'undefined' && typeof window.matchMedia === 'function'
        ? window.matchMedia('(prefers-reduced-motion: reduce)')
        : null;
    let prefersReduced = Boolean(motionQuery?.matches);
    const onMotionChange = (e: MediaQueryListEvent) => {
      prefersReduced = e.matches;
    };
    motionQuery?.addEventListener?.('change', onMotionChange);

    let width = Math.max(320, container.clientWidth);
    let height = Math.max(240, container.clientHeight);
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    const syncSize = () => {
      if (!container || !canvas) return;
      width = Math.max(320, container.clientWidth);
      height = Math.max(240, container.clientHeight);
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
    };
    syncSize();

    const ro = new ResizeObserver(() => {
      syncSize();
    });
    ro.observe(container);

    // 12 closed dipole loops (6 upper + 6 lower) + 6 open polar rays (3 at N + 3 at S)
    const particles: StreamParticle[] = [];
    for (let shell = 0; shell < SHELL_HEIGHTS.length; shell++) {
      const perLoop = shell < 2 ? 2 : 3;
      for (const dirOffset of [0, 1]) {
        const curveIdx = shell * 2 + dirOffset;
        for (let k = 0; k < perLoop; k++) {
          particles.push({
            curveIdx,
            t: (k / perLoop + ((shell * 0.17 + dirOffset * 0.09) % 1)) % 1,
            speed: 0.16 - shell * 0.014 + (k % 2) * 0.018,
            size: 2.1 + (shell >= 3 ? 0.35 : 0),
          });
        }
      }
    }
    // 6 open polar rays appended at indices 12..17
    for (let pIdx = 0; pIdx < 6; pIdx++) {
      particles.push({
        curveIdx: 12 + pIdx,
        t: (pIdx * 0.27) % 1,
        speed: 0.19,
        size: 1.9,
        isPolar: true,
        polarRole: pIdx < 3 ? 'north-out' : 'south-in',
      });
    }

    const applyCursorDeflection = (
      px: number,
      py: number,
      pinWeight: number,
      mouse: { x: number; y: number; active: number }
    ): Vec2 => {
      if (mouse.active <= 0.01 || pinWeight <= 0.001) {
        return { x: px, y: py };
      }
      const mdx = px - mouse.x;
      const mdy = py - mouse.y;
      const distSq = mdx * mdx + mdy * mdy;
      if (distSq >= 170 * 170) {
        return { x: px, y: py };
      }
      const dist = Math.sqrt(distSq) || 1;
      const boundaryTaper = 1 - Math.pow(dist / 170, 4);
      const strength = 36 * mouse.active * pinWeight * boundaryTaper;
      const push = strength * Math.exp(-distSq / (2 * 85 * 85));
      return {
        x: px + (mdx / dist) * push,
        y: py + (mdy / dist) * push,
      };
    };

    const sampleClosedCubicLoop = (
      nPos: Vec2,
      sPos: Vec2,
      cx: number,
      cy: number,
      d: number,
      hShell: number,
      sFactor: number,
      dir: -1 | 1,
      mouse: { x: number; y: number; active: number }
    ): Vec2[] => {
      const signX = nPos.x < sPos.x ? 1 : -1;
      const c1x = cx - signX * sFactor * d;
      const c1y = cy + dir * hShell;
      const c2x = cx + signX * sFactor * d;
      const c2y = cy + dir * hShell;

      const pts: Vec2[] = [];
      for (let i = 0; i <= CLOSED_SEGMENTS; i++) {
        const u = i / CLOSED_SEGMENTS;
        const omt = 1 - u;
        const bx =
          omt * omt * omt * nPos.x +
          3 * omt * omt * u * c1x +
          3 * omt * u * u * c2x +
          u * u * u * sPos.x;
        const by =
          omt * omt * omt * nPos.y +
          3 * omt * omt * u * c1y +
          3 * omt * u * u * c2y +
          u * u * u * sPos.y;

        const pinWeight = Math.sin(u * Math.PI);
        pts.push(applyCursorDeflection(bx, by, pinWeight, mouse));
      }
      return pts;
    };

    const samplePolarRay = (
      pole: Vec2,
      outDirX: -1 | 1,
      flareDirY: -1 | 0 | 1,
      inwardToPole: boolean,
      d: number,
      maxExtent: number,
      mouse: { x: number; y: number; active: number }
    ): Vec2[] => {
      const startX = pole.x + outDirX * 14;
      const startY = pole.y + flareDirY * 4;
      const endX = pole.x + outDirX * maxExtent;
      const endY = pole.y + flareDirY * Math.min(d * 0.92, 92);

      const ctrl1X = startX + outDirX * (maxExtent * 0.36);
      const ctrl1Y = startY + flareDirY * Math.min(d * 0.24, 24);
      const ctrl2X = startX + outDirX * (maxExtent * 0.72);
      const ctrl2Y = endY;

      const pts: Vec2[] = [];
      for (let i = 0; i <= POLAR_SEGMENTS; i++) {
        const rawU = i / POLAR_SEGMENTS;
        const u = inwardToPole ? 1 - rawU : rawU;
        const omt = 1 - u;
        const bx =
          omt * omt * omt * startX +
          3 * omt * omt * u * ctrl1X +
          3 * omt * u * u * ctrl2X +
          u * u * u * endX;
        const by =
          omt * omt * omt * startY +
          3 * omt * omt * u * ctrl1Y +
          3 * omt * u * u * ctrl2Y +
          u * u * u * endY;

        // Taper to 0 right at the pole root while letting far tip bow naturally
        const pinWeight = Math.min(1, u * 3);
        pts.push(applyCursorDeflection(bx, by, pinWeight, mouse));
      }
      return pts;
    };

    const samplePolyline = (pts: Vec2[], t: number): Vec2 | null => {
      if (pts.length < 2) return pts[0] || null;
      const clamped = Math.max(0, Math.min(0.9999, t));
      const fIdx = clamped * (pts.length - 1);
      const idx = Math.floor(fIdx);
      const frac = fIdx - idx;
      const p0 = pts[idx];
      const p1 = pts[idx + 1] || p0;
      return {
        x: p0.x + (p1.x - p0.x) * frac,
        y: p0.y + (p1.y - p0.y) * frac,
      };
    };

    let rafId = 0;
    let lastTime = performance.now();

    const renderFrame = (now: number) => {
      const dt = Math.min(0.05, Math.max(0.001, (now - lastTime) / 1000));
      lastTime = now;

      const s = stateRef.current;

      // Keep moving particles in place cleanly while reversing N -> S direction on toggle
      if (s.prevFlipped !== s.polarityFlipped) {
        for (const p of particles) {
          if (!p.isPolar) {
            p.t = 1 - p.t;
          }
        }
        s.prevFlipped = s.polarityFlipped;
      }

      const tMouse = s.targetMouse;
      if (tMouse.active) {
        s.smoothMouse.x += (tMouse.x - s.smoothMouse.x) * Math.min(1, dt * 10);
        s.smoothMouse.y += (tMouse.y - s.smoothMouse.y) * Math.min(1, dt * 10);
        s.smoothMouse.active += (1 - s.smoothMouse.active) * Math.min(1, dt * 7);
      } else {
        s.smoothMouse.active += (0 - s.smoothMouse.active) * Math.min(1, dt * 4);
      }

      ctx.save();
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, width, height);

      const isMobile = width < 768;
      const cx = isMobile ? width * 0.5 : width * 0.72;
      const cy = isMobile ? height * 0.76 : height * 0.5;
      const d = Math.max(44, Math.min(width * 0.12, 105));

      const leftPole = { x: cx - d, y: cy };
      const rightPole = { x: cx + d, y: cy };
      const nPos = s.polarityFlipped ? rightPole : leftPole;
      const sPos = s.polarityFlipped ? leftPole : rightPole;

      // Subtle atmospheric aura behind dipole
      const auraGrad = ctx.createRadialGradient(cx, cy, 8, cx, cy, Math.max(d * 3.8, 280));
      auraGrad.addColorStop(0, 'rgba(56, 189, 248, 0.16)');
      auraGrad.addColorStop(0.5, 'rgba(99, 102, 241, 0.08)');
      auraGrad.addColorStop(1, 'rgba(7, 11, 25, 0)');
      ctx.fillStyle = auraGrad;
      ctx.fillRect(0, 0, width, height);

      // Gentle cursor aura
      if (s.smoothMouse.active > 0.03) {
        const ptrGrad = ctx.createRadialGradient(
          s.smoothMouse.x,
          s.smoothMouse.y,
          2,
          s.smoothMouse.x,
          s.smoothMouse.y,
          140
        );
        ptrGrad.addColorStop(
          0,
          `rgba(56, 189, 248, ${(0.16 * s.smoothMouse.active).toFixed(3)})`
        );
        ptrGrad.addColorStop(1, 'rgba(7, 11, 25, 0)');
        ctx.fillStyle = ptrGrad;
        ctx.fillRect(0, 0, width, height);
      }

      // 1. Sample All 12 Closed Symmetric Loops (6 Upper + 6 Lower)
      const curves: Vec2[][] = [];
      const curveAlphas: number[] = [];
      for (let shell = 0; shell < SHELL_HEIGHTS.length; shell++) {
        const hShell = SHELL_HEIGHTS[shell];
        const sFactor = SHELL_SPREADS[shell];
        const alpha = 0.55 - (shell / (SHELL_HEIGHTS.length - 1)) * 0.27; // 0.55 -> 0.28

        for (const dir of [-1, 1] as const) {
          curves.push(
            sampleClosedCubicLoop(nPos, sPos, cx, cy, d, hShell, sFactor, dir, s.smoothMouse)
          );
          curveAlphas.push(alpha);
        }
      }

      // 2. Sample 6 Symmetrical Open Polar Field Rays (3 at N outward, 3 at S inward)
      const nOutDir: -1 | 1 = nPos.x < sPos.x ? -1 : 1;
      const sOutDir: -1 | 1 = nPos.x < sPos.x ? 1 : -1;
      const raySpan = Math.max(width * 0.28, 170);

      for (const flareY of [-1, 0, 1] as const) {
        curves.push(samplePolarRay(nPos, nOutDir, flareY, false, d, raySpan, s.smoothMouse));
        curveAlphas.push(0.36);
      }
      for (const flareY of [-1, 0, 1] as const) {
        curves.push(samplePolarRay(sPos, sOutDir, flareY, true, d, raySpan, s.smoothMouse));
        curveAlphas.push(0.36);
      }

      // 3. Render Gradient Streamlines + Mid-Arch Chevrons
      for (let ci = 0; ci < curves.length; ci++) {
        const pts = curves[ci];
        if (pts.length < 2) continue;

        const isPolar = ci >= 12;
        const alpha = curveAlphas[ci];

        ctx.save();
        ctx.beginPath();
        ctx.moveTo(pts[0].x, pts[0].y);
        for (let i = 1; i < pts.length; i++) {
          ctx.lineTo(pts[i].x, pts[i].y);
        }

        if (!isPolar) {
          const lineGrad = ctx.createLinearGradient(nPos.x, cy, sPos.x, cy);
          lineGrad.addColorStop(0, `rgba(244, 63, 94, ${alpha.toFixed(2)})`);
          lineGrad.addColorStop(0.5, `rgba(56, 189, 248, ${alpha.toFixed(2)})`);
          lineGrad.addColorStop(1, `rgba(99, 102, 241, ${alpha.toFixed(2)})`);
          ctx.strokeStyle = lineGrad;
          ctx.lineWidth = 1.25;
        } else {
          const isNorthOut = ci < 15;
          const p0 = pts[0];
          const pEnd = pts[pts.length - 1];
          const polarGrad = ctx.createLinearGradient(p0.x, p0.y, pEnd.x, pEnd.y);
          if (isNorthOut) {
            polarGrad.addColorStop(0, 'rgba(244, 63, 94, 0.48)');
            polarGrad.addColorStop(0.55, 'rgba(56, 189, 248, 0.28)');
            polarGrad.addColorStop(1, 'rgba(56, 189, 248, 0)');
          } else {
            polarGrad.addColorStop(0, 'rgba(56, 189, 248, 0)');
            polarGrad.addColorStop(0.45, 'rgba(56, 189, 248, 0.28)');
            polarGrad.addColorStop(1, 'rgba(99, 102, 241, 0.48)');
          }
          ctx.strokeStyle = polarGrad;
          ctx.lineWidth = 1.15;
        }
        ctx.stroke();

        // Crisp subtle direction chevron on closed loops (always N -> S)
        if (!isPolar) {
          const midIdx = Math.floor(pts.length * 0.5);
          const pA = pts[midIdx - 1];
          const pB = pts[midIdx + 1];
          if (pA && pB) {
            const ang = Math.atan2(pB.y - pA.y, pB.x - pA.x);
            ctx.translate(pts[midIdx].x, pts[midIdx].y);
            ctx.rotate(ang);
            ctx.beginPath();
            ctx.moveTo(4.2, 0);
            ctx.lineTo(-2.8, -2.5);
            ctx.lineTo(-2.8, 2.5);
            ctx.closePath();
            ctx.fillStyle = `rgba(56, 189, 248, ${(Math.min(0.75, alpha + 0.16)).toFixed(2)})`;
            ctx.fill();
          }
        }
        ctx.restore();
      }

      // 4. Advance & Draw Luminous Flux Orbs With Trailing Tails (N -> S)
      for (const p of particles) {
        if (!prefersReduced) {
          p.t = (p.t + p.speed * dt) % 1;
        }
        const pts = curves[p.curveIdx];
        if (!pts || pts.length < 3) continue;

        const pos = samplePolyline(pts, p.t);
        if (!pos) continue;

        const edgeFade = Math.sin(p.t * Math.PI);
        const baseAlpha = Math.max(0.18, edgeFade) * 0.94;
        const colorProgress = p.isPolar
          ? p.polarRole === 'north-out'
            ? p.t * 0.5
            : 0.5 + p.t * 0.5
          : p.t;
        const [r, g, b] = sampleFluxColor(colorProgress);

        // Trailing comet tail sampled strictly along the curve arch behind p.t
        const tailSteps = 6;
        const tailSpan = p.isPolar ? 0.08 : 0.058;
        let prevPt = pos;
        for (let step = 1; step <= tailSteps; step++) {
          const tailT = p.t - (step / tailSteps) * tailSpan;
          if (tailT <= 0.005) break;
          const tailPt = samplePolyline(pts, tailT);
          if (!tailPt) break;
          const tailFade = (1 - step / (tailSteps + 1)) * 0.55 * baseAlpha;
          ctx.beginPath();
          ctx.moveTo(prevPt.x, prevPt.y);
          ctx.lineTo(tailPt.x, tailPt.y);
          ctx.strokeStyle = `rgba(${r}, ${g}, ${b}, ${tailFade.toFixed(3)})`;
          ctx.lineWidth = Math.max(0.6, p.size * (1.25 - (step / tailSteps) * 0.85));
          ctx.lineCap = 'round';
          ctx.stroke();
          prevPt = tailPt;
        }

        // Soft glowing outer halo
        ctx.beginPath();
        ctx.arc(pos.x, pos.y, p.size * 2.8, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${r}, ${g}, ${b}, ${(baseAlpha * 0.24).toFixed(3)})`;
        ctx.fill();

        // Crisp luminous particle core
        ctx.beginPath();
        ctx.arc(pos.x, pos.y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${r}, ${g}, ${b}, ${baseAlpha.toFixed(3)})`;
        ctx.fill();

        // Specular white inner pinpoint
        ctx.beginPath();
        ctx.arc(pos.x, pos.y, Math.max(0.8, p.size * 0.42), 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255, 255, 255, ${(baseAlpha * 0.85).toFixed(3)})`;
        ctx.fill();
      }

      // 5. Sleek Metallic Glassmorphic Bar Magnet & Glowing N / S Poles
      const barH = 28;
      const xMin = Math.min(nPos.x, sPos.x);
      const barW = Math.abs(sPos.x - nPos.x);

      ctx.save();
      // Subtle dipole magnetic axis reference
      ctx.beginPath();
      ctx.setLineDash([4, 5]);
      ctx.moveTo(cx - d - 44, cy);
      ctx.lineTo(cx + d + 44, cy);
      ctx.strokeStyle = 'rgba(148, 163, 184, 0.2)';
      ctx.lineWidth = 1;
      ctx.stroke();
      ctx.setLineDash([]);

      // Glassmorphic capsule spine
      ctx.beginPath();
      ctx.roundRect(xMin, cy - barH / 2, barW, barH, 14);
      const barGrad = ctx.createLinearGradient(nPos.x, cy, sPos.x, cy);
      barGrad.addColorStop(0, 'rgba(225, 29, 72, 0.42)');
      barGrad.addColorStop(0.42, 'rgba(15, 23, 42, 0.88)');
      barGrad.addColorStop(0.58, 'rgba(15, 23, 42, 0.88)');
      barGrad.addColorStop(1, 'rgba(2, 132, 199, 0.42)');
      ctx.fillStyle = barGrad;
      ctx.fill();
      ctx.lineWidth = 1.25;
      ctx.strokeStyle = 'rgba(148, 163, 184, 0.36)';
      ctx.stroke();

      // Top glass specular rim highlight
      ctx.beginPath();
      ctx.moveTo(xMin + 14, cy - barH / 2 + 1.5);
      ctx.lineTo(xMin + barW - 14, cy - barH / 2 + 1.5);
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.22)';
      ctx.lineWidth = 1;
      ctx.stroke();

      // Subtle neutral center divider seam
      ctx.beginPath();
      ctx.moveTo(cx, cy - barH / 2 + 4);
      ctx.lineTo(cx, cy + barH / 2 - 4);
      ctx.strokeStyle = 'rgba(148, 163, 184, 0.25)';
      ctx.lineWidth = 1;
      ctx.stroke();
      ctx.restore();

      const drawPole = (px: number, py: number, label: 'N' | 'S') => {
        const isNorth = label === 'N';
        const haloGrad = ctx.createRadialGradient(px, py, 4, px, py, 40);
        if (isNorth) {
          haloGrad.addColorStop(0, 'rgba(244, 63, 94, 0.55)');
          haloGrad.addColorStop(0.55, 'rgba(244, 63, 94, 0.16)');
        } else {
          haloGrad.addColorStop(0, 'rgba(56, 189, 248, 0.55)');
          haloGrad.addColorStop(0.55, 'rgba(99, 102, 241, 0.18)');
        }
        haloGrad.addColorStop(1, 'rgba(7, 11, 25, 0)');
        ctx.fillStyle = haloGrad;
        ctx.beginPath();
        ctx.arc(px, py, 40, 0, Math.PI * 2);
        ctx.fill();

        const capGrad = ctx.createRadialGradient(px - 4, py - 4, 2, px, py, 16);
        if (isNorth) {
          capGrad.addColorStop(0, '#fb7185');
          capGrad.addColorStop(1, '#be123c');
        } else {
          capGrad.addColorStop(0, '#38bdf8');
          capGrad.addColorStop(1, '#2563eb');
        }
        ctx.beginPath();
        ctx.arc(px, py, 16, 0, Math.PI * 2);
        ctx.fillStyle = capGrad;
        ctx.fill();
        ctx.lineWidth = 1.75;
        ctx.strokeStyle = 'rgba(255, 255, 255, 0.72)';
        ctx.stroke();

        ctx.fillStyle = '#ffffff';
        ctx.font = "800 13px 'Plus Jakarta Sans', system-ui, sans-serif";
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(label, px, py + 0.5);
      };

      drawPole(nPos.x, nPos.y, 'N');
      drawPole(sPos.x, sPos.y, 'S');

      ctx.restore();

      rafId = requestAnimationFrame(renderFrame);
    };

    rafId = requestAnimationFrame(renderFrame);

    return () => {
      cancelAnimationFrame(rafId);
      ro.disconnect();
      motionQuery?.removeEventListener?.('change', onMotionChange);
    };
  }, []);

  const handlePointerMove = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    stateRef.current.targetMouse = {
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
      active: true,
    };
  };

  const handlePointerLeave = () => {
    stateRef.current.targetMouse.active = false;
  };

  return (
    <div ref={containerRef} className="absolute inset-0 z-[1] w-full h-full overflow-hidden">
      <canvas
        ref={canvasRef}
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
        onClick={onTogglePolarity}
        aria-label="Interactive magnetic dipole field canvas — click to flip polarity"
        className="block w-full h-full cursor-pointer"
      />
    </div>
  );
};

export default DipoleHeroCanvas;
