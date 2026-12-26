import React, { useEffect, useRef } from 'react';

interface Star {
  x: number; // normalized [0..1]
  y: number; // normalized [0..1]
  layer: 0 | 1 | 2; // 0 = far, 1 = mid, 2 = near
  radius: number;
  baseAlpha: number;
  twinkleAmp: number;
  speed: number;
  phase: number;
  driftX: number;
  driftY: number;
  color: string;
  sparkle: boolean;
}

interface Meteor {
  startX: number;
  startY: number;
  angleRad: number;
  length: number;
  speed: number; // px/sec
  age: number;
  duration: number;
}

const STAR_COLORS = [
  '255,255,255',
  '226,238,255',
  '191,219,254',
  '186,230,253',
  '254,243,199',
  '253,230,138',
];

const NEBULA_PAD = 18; // Extra overscan so ±10px mouse parallax never shows an edge seam.

/** Deterministic PRNG so the Milky Way starfield looks balanced every load. */
function mulberry32(seed: number): () => number {
  let a = seed >>> 0;
  return () => {
    a += 0x6d2b79f5;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t ^= t + Math.imul(t ^ (t >>> 7), 61 | t);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** Box-Muller helper for organic Gaussian clustering along the diagonal Milky Way. */
function randNormal(rng: () => number): number {
  const u1 = Math.max(1e-6, rng());
  const u2 = rng();
  return Math.sqrt(-2 * Math.log(u1)) * Math.cos(2 * Math.PI * u2);
}

function generateStars(count: number): Star[] {
  const rng = mulberry32(20261226);
  const stars: Star[] = [];

  for (let i = 0; i < count; i++) {
    const inBand = i < Math.round(count * 0.62);
    let x: number;
    let y: number;

    if (inBand) {
      // Diagonal axis from upper-left (0.02, 0.04) -> lower-center (0.62, 0.88)
      const t = rng();
      const perp = randNormal(rng) * (0.075 + 0.048 * Math.sin(t * Math.PI));
      const baseX = 0.02 + t * 0.62;
      const baseY = 0.04 + t * 0.82;
      x = (((baseX + perp * 0.8) % 1) + 1) % 1;
      y = (((baseY - perp * 0.6) % 1) + 1) % 1;
    } else {
      x = rng();
      y = rng();
    }

    const depthRoll = rng();
    const layer: 0 | 1 | 2 = depthRoll > 0.83 ? 2 : depthRoll > 0.45 ? 1 : 0;

    let radius: number;
    let baseAlpha: number;
    let driftX: number;
    let driftY: number;

    if (layer === 0) {
      // Far background stars & cosmic dust
      radius = 0.34 + rng() * 0.34;
      baseAlpha = inBand ? 0.16 + rng() * 0.28 : 0.1 + rng() * 0.22;
      driftX = 0.001 + rng() * 0.0009;
      driftY = 0.00025 + rng() * 0.00025;
    } else if (layer === 1) {
      // Mid-depth field stars
      radius = 0.68 + rng() * 0.52;
      baseAlpha = inBand ? 0.36 + rng() * 0.42 : 0.26 + rng() * 0.36;
      driftX = 0.0024 + rng() * 0.0016;
      driftY = 0.00055 + rng() * 0.00045;
    } else {
      // Near bright pinpoint stars
      radius = 1.25 + rng() * 1.15;
      baseAlpha = 0.72 + rng() * 0.28;
      driftX = 0.0048 + rng() * 0.003;
      driftY = 0.0011 + rng() * 0.0008;
    }

    const color =
      rng() > 0.76
        ? STAR_COLORS[4 + Math.floor(rng() * 2)]
        : STAR_COLORS[Math.floor(rng() * 4)];

    stars.push({
      x,
      y,
      layer,
      radius,
      baseAlpha,
      twinkleAmp: layer === 2 ? 0.16 + rng() * 0.26 : layer === 1 ? 0.12 + rng() * 0.22 : 0.06 + rng() * 0.14,
      speed: 0.6 + rng() * 1.5,
      phase: rng() * Math.PI * 2,
      driftX,
      driftY,
      color,
      sparkle: false,
    });
  }

  // Flag exactly the ~12 brightest near-layer stars for crisp 4-point cross-glints.
  const brightest = stars
    .filter((s) => s.layer === 2)
    .sort((a, b) => b.radius * b.baseAlpha - a.radius * a.baseAlpha)
    .slice(0, 12);
  for (const b of brightest) {
    b.sparkle = true;
  }

  return stars;
}

/** Paints the static deep-space vertical gradient and richer diagonal Milky Way nebula. */
function paintSkyAndNebula(ctx: CanvasRenderingContext2D, w: number, h: number): void {
  const sky = ctx.createLinearGradient(0, 0, 0, h);
  sky.addColorStop(0, '#02040d');
  sky.addColorStop(0.55, '#04091b');
  sky.addColorStop(1, '#060d24');
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, w, h);

  const diag = Math.max(w, h);

  const addCloud = (
    cx: number,
    cy: number,
    rx: number,
    ry: number,
    rotDeg: number,
    colorStops: Array<[number, string]>,
  ) => {
    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate((rotDeg * Math.PI) / 180);
    ctx.scale(1, ry / Math.max(1, rx));
    const grad = ctx.createRadialGradient(0, 0, 0, 0, 0, rx);
    for (const [stop, col] of colorStops) {
      grad.addColorStop(stop, col);
    }
    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.arc(0, 0, rx, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  };

  // Rich outer icy-cyan starlight corridor (upper-left -> lower-center)
  addCloud(w * 0.28, h * 0.36, diag * 0.47, diag * 0.175, 42, [
    [0, 'rgba(78, 168, 222, 0.28)'],
    [0.45, 'rgba(56, 114, 188, 0.17)'],
    [1, 'rgba(6, 13, 36, 0)'],
  ]);

  // Deep crimson/magenta cosmic dust core
  addCloud(w * 0.22, h * 0.28, diag * 0.33, diag * 0.125, 40, [
    [0, 'rgba(225, 58, 92, 0.33)'],
    [0.48, 'rgba(155, 38, 92, 0.16)'],
    [1, 'rgba(6, 13, 36, 0)'],
  ]);

  // Secondary magenta-violet dust plume flowing lower-center
  addCloud(w * 0.45, h * 0.56, diag * 0.31, diag * 0.135, 46, [
    [0, 'rgba(222, 60, 96, 0.27)'],
    [0.5, 'rgba(116, 62, 168, 0.14)'],
    [1, 'rgba(6, 13, 36, 0)'],
  ]);

  // Warm rose highlight knot near upper-left spine
  addCloud(w * 0.16, h * 0.21, diag * 0.22, diag * 0.088, 38, [
    [0, 'rgba(255, 96, 130, 0.22)'],
    [0.55, 'rgba(217, 59, 88, 0.10)'],
    [1, 'rgba(6, 13, 36, 0)'],
  ]);

  // Mid-band rose filament for organic depth
  addCloud(w * 0.33, h * 0.43, diag * 0.19, diag * 0.072, 44, [
    [0, 'rgba(255, 96, 128, 0.18)'],
    [0.6, 'rgba(190, 48, 86, 0.07)'],
    [1, 'rgba(6, 13, 36, 0)'],
  ]);

  // Icy cyan starlight pool near mid-right flank
  addCloud(w * 0.57, h * 0.40, diag * 0.28, diag * 0.12, 35, [
    [0, 'rgba(78, 178, 232, 0.21)'],
    [0.55, 'rgba(30, 64, 140, 0.10)'],
    [1, 'rgba(6, 13, 36, 0)'],
  ]);
}

function createMeteor(w: number, h: number): Meteor {
  const angleDeg = 25 + Math.random() * 15; // 25°–40° downward-right diagonal
  const angleRad = (angleDeg * Math.PI) / 180;
  const duration = 0.8 + Math.random() * 0.4; // 0.8–1.2s
  const travelDist = Math.min(w, h) * (0.42 + Math.random() * 0.22);
  return {
    startX: w * (0.06 + Math.random() * 0.66),
    startY: h * (0.04 + Math.random() * 0.32),
    angleRad,
    length: 110 + Math.random() * 90,
    speed: travelDist / duration,
    age: 0,
    duration,
  };
}

export interface ObservatoryNightBackdropProps {
  /** Only renders in Observatory Dark mode to keep Gallery Light 100% crisp. */
  isDark: boolean;
  /** When false, renders a single frozen cosmic frame with zero animation loop. */
  animate?: boolean;
}

export const ObservatoryNightBackdrop: React.FC<ObservatoryNightBackdropProps> = ({
  isDark,
  animate = true,
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const foregroundRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!isDark) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReduced =
      !animate ||
      (typeof window !== 'undefined' &&
        window.matchMedia?.('(prefers-reduced-motion: reduce)').matches);
    const hasFinePointer =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(pointer: fine)').matches;
    const enableParallax = !prefersReduced && hasFinePointer;

    const stars = generateStars(420);
    const nebulaCache = document.createElement('canvas');
    const nebulaCtx = nebulaCache.getContext('2d');

    let cssW = 0;
    let cssH = 0;
    let dpr = 1;
    let rafId = 0;
    let lastResizeTimer = 0;
    let lastFrameMs = 0;
    let simTimeSec = 0;
    let isDisposed = false;

    // Smooth lerped pointer parallax target [-1..1]
    let targetPx = 0;
    let targetPy = 0;
    let currentPx = 0;
    let currentPy = 0;

    // Shooting star state (first meteor spawns quickly at ~1.8s so motion is immediately noticeable)
    let meteor: Meteor | null = null;
    let nextMeteorCooldown = 1.8;

    const resize = () => {
      if (!canvas) return;
      cssW = window.innerWidth;
      cssH = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);

      canvas.width = Math.max(1, Math.floor(cssW * dpr));
      canvas.height = Math.max(1, Math.floor(cssH * dpr));
      canvas.style.width = `${cssW}px`;
      canvas.style.height = `${cssH}px`;

      const cacheW = cssW + NEBULA_PAD * 2;
      const cacheH = cssH + NEBULA_PAD * 2;
      nebulaCache.width = Math.max(1, Math.floor(cacheW * dpr));
      nebulaCache.height = Math.max(1, Math.floor(cacheH * dpr));
      if (nebulaCtx) {
        nebulaCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
        paintSkyAndNebula(nebulaCtx, cacheW, cacheH);
      }
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const drawFrame = (timeSec: number) => {
      // Layer parallax shifts (sky ±10px, foreground moon+observatory ±3px)
      const nebShiftX = enableParallax ? currentPx * -6 : 0;
      const nebShiftY = enableParallax ? currentPy * -6 : 0;

      if (nebulaCache.width > 0) {
        ctx.drawImage(
          nebulaCache,
          -NEBULA_PAD + nebShiftX,
          -NEBULA_PAD + nebShiftY,
          cssW + NEBULA_PAD * 2,
          cssH + NEBULA_PAD * 2,
        );
      } else {
        paintSkyAndNebula(ctx, cssW, cssH);
      }

      if (foregroundRef.current) {
        if (enableParallax) {
          const fgX = currentPx * 3;
          const fgY = currentPy * 2.2;
          foregroundRef.current.style.transform = `translate3d(${fgX.toFixed(2)}px, ${fgY.toFixed(2)}px, 0)`;
        } else {
          foregroundRef.current.style.transform = 'translate3d(0px, 0px, 0)';
        }
      }

      const driftT = prefersReduced ? 0 : timeSec;

      for (let i = 0; i < stars.length; i++) {
        const s = stars[i];
        const depthFactor = s.layer === 0 ? 0.35 : s.layer === 1 ? 0.68 : 1.0;
        const pOffX = enableParallax ? currentPx * -10 * depthFactor : 0;
        const pOffY = enableParallax ? currentPy * -10 * depthFactor : 0;

        const nx = (((s.x + driftT * s.driftX) % 1) + 1) % 1;
        const ny = (((s.y + driftT * s.driftY) % 1) + 1) % 1;
        const sx = nx * cssW + pOffX;
        const sy = ny * cssH + pOffY;

        const wave = prefersReduced ? 0 : Math.sin(timeSec * s.speed + s.phase);
        const alpha = Math.max(0.08, Math.min(1, s.baseAlpha + wave * s.twinkleAmp));

        ctx.fillStyle = `rgba(${s.color},${alpha.toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(sx, sy, s.radius, 0, Math.PI * 2);
        ctx.fill();

        if (s.sparkle && alpha > 0.45) {
          const glintPulse = prefersReduced ? 1 : 0.78 + 0.3 * Math.sin(timeSec * (s.speed * 1.15) + s.phase);
          const spikeLen = s.radius * 4.1 * glintPulse;
          ctx.strokeStyle = `rgba(${s.color},${(alpha * 0.56).toFixed(3)})`;
          ctx.lineWidth = 0.85;
          ctx.beginPath();
          ctx.moveTo(sx - spikeLen, sy);
          ctx.lineTo(sx + spikeLen, sy);
          ctx.moveTo(sx, sy - spikeLen);
          ctx.lineTo(sx, sy + spikeLen);
          ctx.stroke();

          // Soft pinpoint bloom around brightest stars
          ctx.fillStyle = `rgba(${s.color},${(alpha * 0.16).toFixed(3)})`;
          ctx.beginPath();
          ctx.arc(sx, sy, s.radius * 2.5, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      // Active shooting star (meteor)
      if (!prefersReduced && meteor) {
        const progress = meteor.age / meteor.duration;
        // Fade smoothly in over first 15%, out over final 45%
        const fade =
          progress < 0.15
            ? progress / 0.15
            : progress > 0.55
              ? Math.max(0, (1 - progress) / 0.45)
              : 1;

        const cosA = Math.cos(meteor.angleRad);
        const sinA = Math.sin(meteor.angleRad);
        const headX = meteor.startX + cosA * meteor.speed * meteor.age;
        const headY = meteor.startY + sinA * meteor.speed * meteor.age;
        const tailX = headX - cosA * meteor.length;
        const tailY = headY - sinA * meteor.length;

        const grad = ctx.createLinearGradient(headX, headY, tailX, tailY);
        grad.addColorStop(0, `rgba(240, 252, 255, ${(0.95 * fade).toFixed(3)})`);
        grad.addColorStop(0.28, `rgba(125, 224, 255, ${(0.58 * fade).toFixed(3)})`);
        grad.addColorStop(1, 'rgba(125, 224, 255, 0)');

        ctx.save();
        ctx.strokeStyle = grad;
        ctx.lineWidth = 2;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(headX, headY);
        ctx.lineTo(tailX, tailY);
        ctx.stroke();

        // Bright white-cyan meteor head
        ctx.fillStyle = `rgba(255, 255, 255, ${(0.95 * fade).toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(headX, headY, 1.9, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }
    };

    const startLoop = () => {
      if (prefersReduced || document.hidden || isDisposed || rafId) return;
      lastFrameMs = performance.now();
      const tick = (nowMs: number) => {
        if (isDisposed || document.hidden) {
          rafId = 0;
          return;
        }
        const dt = Math.min(0.05, Math.max(0, (nowMs - lastFrameMs) * 0.001));
        lastFrameMs = nowMs;
        simTimeSec += dt;

        if (enableParallax) {
          currentPx += (targetPx - currentPx) * Math.min(1, dt * 4.5);
          currentPy += (targetPy - currentPy) * Math.min(1, dt * 4.5);
        }

        // Update shooting star lifecycle
        if (meteor) {
          meteor.age += dt;
          if (meteor.age >= meteor.duration) {
            meteor = null;
            nextMeteorCooldown = 3 + Math.random() * 3; // 3–6 seconds
          }
        } else {
          nextMeteorCooldown -= dt;
          if (nextMeteorCooldown <= 0 && cssW > 0 && cssH > 0) {
            meteor = createMeteor(cssW, cssH);
          }
        }

        drawFrame(simTimeSec);
        rafId = window.requestAnimationFrame(tick);
      };
      rafId = window.requestAnimationFrame(tick);
    };

    const stopLoop = () => {
      if (rafId) {
        window.cancelAnimationFrame(rafId);
        rafId = 0;
      }
    };

    const handlePointerMove = (ev: PointerEvent) => {
      if (!enableParallax || cssW === 0 || cssH === 0) return;
      targetPx = (ev.clientX / cssW - 0.5) * 2;
      targetPy = (ev.clientY / cssH - 0.5) * 2;
    };

    const handlePointerLeave = () => {
      targetPx = 0;
      targetPy = 0;
    };

    const handleResize = () => {
      window.clearTimeout(lastResizeTimer);
      lastResizeTimer = window.setTimeout(() => {
        if (isDisposed) return;
        resize();
        if (prefersReduced || document.hidden) {
          drawFrame(simTimeSec);
        }
      }, 120);
    };

    const handleVisibility = () => {
      if (document.hidden) {
        stopLoop();
      } else if (!prefersReduced) {
        startLoop();
      }
    };

    resize();
    drawFrame(0);
    startLoop();

    window.addEventListener('resize', handleResize, { passive: true });
    document.addEventListener('visibilitychange', handleVisibility);
    if (enableParallax) {
      window.addEventListener('pointermove', handlePointerMove, { passive: true });
      document.addEventListener('pointerleave', handlePointerLeave);
    }

    return () => {
      isDisposed = true;
      stopLoop();
      window.clearTimeout(lastResizeTimer);
      window.removeEventListener('resize', handleResize);
      document.removeEventListener('visibilitychange', handleVisibility);
      if (enableParallax) {
        window.removeEventListener('pointermove', handlePointerMove);
        document.removeEventListener('pointerleave', handlePointerLeave);
      }
    };
  }, [isDark, animate]);

  if (!isDark) return null;

  return (
    <div
      aria-hidden="true"
      className={`fixed inset-0 pointer-events-none select-none overflow-hidden z-0 bg-[#02040d]${animate ? '' : ' obs-paused'}`}
    >
      {/* Scoped keyframes so all animations stay self-contained inside ObservatoryNightBackdrop */}
      <style>{`
        @keyframes obsHaloBreathe {
          0%, 100% {
            transform: scale(1);
            opacity: 0.88;
          }
          50% {
            transform: scale(1.07);
            opacity: 1;
          }
        }
        @keyframes obsRadioPulse {
          0% {
            transform: translateY(-16px) scale(0.45);
            opacity: 0;
          }
          14% {
            opacity: 0.34;
          }
          72% {
            opacity: 0.08;
          }
          100% {
            transform: translateY(-48px) scale(2.6);
            opacity: 0;
          }
        }
        @keyframes obsLaserShimmer {
          0%, 100% {
            opacity: 0.78;
          }
          50% {
            opacity: 1;
          }
        }
        .obs-halo-breathe {
          animation: obsHaloBreathe 8s ease-in-out infinite;
          transform-origin: center;
        }
        .obs-radio-pulse {
          animation: obsRadioPulse 5s ease-out infinite;
          transform-box: fill-box;
          transform-origin: center bottom;
        }
        .obs-laser-shimmer {
          animation: obsLaserShimmer 6s ease-in-out infinite;
        }
        .obs-paused .obs-halo-breathe,
        .obs-paused .obs-radio-pulse,
        .obs-paused .obs-laser-shimmer,
        .obs-paused .obs-beacon-pulse {
          animation: none !important;
        }
        .obs-paused .obs-radio-pulse {
          opacity: 0;
        }
        @media (prefers-reduced-motion: reduce) {
          .obs-halo-breathe,
          .obs-radio-pulse,
          .obs-laser-shimmer {
            animation: none;
          }
          .obs-radio-pulse {
            opacity: 0;
          }
        }
      `}</style>

      {/* Layer 1: Deep Night Sky, Richer Milky Way, 3-Layer Drifting Starfield & Shooting Stars */}
      <canvas ref={canvasRef} className="absolute inset-0 block w-full h-full" />

      {/* Parallax Foreground Wrapper (Moon + Observatory Silhouette shift subtly ±3px on desktop) */}
      <div
        ref={foregroundRef}
        className="absolute inset-0 will-change-transform"
      >
        {/* Layer 2: Glowing Harvest / Blood-Orange Full Moon anchored lower along bottom-center */}
        <div className="absolute left-1/2 -translate-x-1/2 bottom-[-102px] sm:bottom-[-122px] lg:bottom-[-146px] w-[260px] h-[260px] sm:w-[340px] sm:h-[340px] lg:w-[410px] lg:h-[410px] flex items-center justify-center">
          {/* Slow 8s breathing atmospheric outer corona */}
          <div
            className="absolute inset-[-48%] rounded-full obs-halo-breathe"
            style={{
              background:
                'radial-gradient(circle, rgba(255,120,36,0.36) 0%, rgba(232,77,18,0.19) 38%, rgba(184,41,8,0.08) 62%, rgba(6,13,36,0) 78%)',
            }}
          />
          {/* Luminous lunar disc with rich organic maria & crater surface texture */}
          <div
            className="relative w-full h-full rounded-full overflow-hidden"
            style={{
              background:
                'radial-gradient(circle at 46% 36%, #ffb35c 0%, #ff8c24 28%, #e84d12 64%, #b82908 100%)',
              boxShadow:
                '0 0 60px 14px rgba(255,112,32,0.38), 0 0 130px 42px rgba(214,62,16,0.24)',
            }}
          >
            {/* Organic dark-orange lunar maria & subtle crater basins */}
            <svg
              viewBox="0 0 400 400"
              className="absolute inset-0 w-full h-full"
              focusable="false"
              aria-hidden="true"
            >
              <defs>
                <filter id="lunar-maria-soft" x="-15%" y="-15%" width="130%" height="130%">
                  <feGaussianBlur stdDeviation="5.5" />
                </filter>
                <filter id="lunar-micro-grain" x="0%" y="0%" width="100%" height="100%">
                  <feTurbulence type="fractalNoise" baseFrequency="0.045" numOctaves="4" seed="17" result="noise" />
                  <feColorMatrix
                    type="matrix"
                    values="0 0 0 0 0.48  0 0 0 0 0.11  0 0 0 0 0.02  0 0 0 0.24 0"
                    in="noise"
                  />
                </filter>
                <clipPath id="lunar-disc-clip">
                  <circle cx="200" cy="200" r="200" />
                </clipPath>
              </defs>
              <g clipPath="url(#lunar-disc-clip)">
                <g filter="url(#lunar-maria-soft)" fill="#7d1f05">
                  <path d="M 96 112 C 128 84, 174 92, 186 126 C 194 148, 172 178, 144 182 C 110 186, 78 148, 96 112 Z" opacity="0.34" />
                  <path d="M 206 94 C 234 86, 266 106, 262 134 C 258 156, 224 164, 204 146 C 190 132, 186 104, 206 94 Z" opacity="0.30" />
                  <path d="M 244 152 C 278 142, 314 162, 310 198 C 306 226, 270 236, 246 218 C 228 202, 220 162, 244 152 Z" opacity="0.32" />
                  <path d="M 62 178 C 86 164, 122 186, 118 220 C 114 252, 82 268, 56 248 C 38 232, 42 192, 62 178 Z" opacity="0.28" />
                  <path d="M 148 198 C 174 186, 212 204, 208 232 C 204 256, 168 264, 146 246 C 132 232, 132 208, 148 198 Z" opacity="0.26" />
                  <path d="M 284 114 C 302 108, 326 124, 320 144 C 314 160, 290 160, 280 144 C 272 132, 274 118, 284 114 Z" opacity="0.25" />
                  <path d="M 118 258 C 142 246, 178 262, 172 288 C 166 306, 132 310, 114 292 C 104 282, 106 266, 118 258 Z" opacity="0.24" />
                  <path d="M 222 248 C 244 238, 276 254, 272 278 C 266 298, 232 304, 218 286 C 208 274, 208 256, 222 248 Z" opacity="0.26" />
                </g>
                <rect x="0" y="0" width="400" height="400" filter="url(#lunar-micro-grain)" />
                <g>
                  <circle cx="152" cy="140" r="15" fill="#6b1a04" opacity="0.20" />
                  <circle cx="154" cy="138" r="14" fill="none" stroke="#ffd28a" strokeWidth="1.2" opacity="0.16" />
                  <circle cx="242" cy="186" r="19" fill="#6b1a04" opacity="0.18" />
                  <circle cx="244" cy="184" r="18" fill="none" stroke="#ffd28a" strokeWidth="1.1" opacity="0.14" />
                  <circle cx="112" cy="212" r="11" fill="#6b1a04" opacity="0.22" />
                  <circle cx="290" cy="156" r="9" fill="#6b1a04" opacity="0.18" />
                  <circle cx="192" cy="222" r="7.5" fill="#6b1a04" opacity="0.18" />
                  <circle cx="204" cy="76" r="10" fill="#7c2006" opacity="0.16" />
                  <circle cx="176" cy="116" r="6" fill="#6b1a04" opacity="0.20" />
                  <circle cx="272" cy="232" r="12" fill="#6b1a04" opacity="0.19" />
                </g>
              </g>
            </svg>
            {/* Gentle lower shadow rim */}
            <div
              className="absolute inset-0"
              style={{
                background:
                  'radial-gradient(circle at 50% 100%, rgba(3,4,8,0.48) 0%, transparent 48%)',
              }}
            />
          </div>
        </div>

        {/* Layer 3: Crisp Pure-Black Physics Observatory Dome, Laser Guide Beam & Radio Pulse */}
        <svg
          viewBox="0 0 1440 280"
          preserveAspectRatio="xMidYMax slice"
          className="absolute bottom-[-24px] inset-x-0 w-full h-[180px] sm:h-[220px] lg:h-[260px] block overflow-visible"
          focusable="false"
        >
          <defs>
            <linearGradient id="obs-ao-laser-grad" x1="0%" y1="100%" x2="0%" y2="0%">
              <stop offset="0%" stopColor="rgba(120, 210, 255, 0.16)" />
              <stop offset="35%" stopColor="rgba(120, 210, 255, 0.08)" />
              <stop offset="100%" stopColor="rgba(120, 210, 255, 0)" />
            </linearGradient>
          </defs>

          {/* Distant gentle dark ridge behind main hilltop for depth */}
          <path
            d="M 0 280 L 0 236 Q 220 202, 460 222 Q 720 198, 980 220 Q 1240 200, 1440 232 L 1440 280 Z"
            fill="#060914"
            opacity="0.72"
          />

          {/* Primary Observatory Hilltop Ridge in pure silhouette black */}
          <path
            d="M 0 280 L 0 248 Q 190 228, 390 236 Q 560 218, 720 208 Q 890 216, 1080 238 Q 1280 230, 1440 246 L 1440 280 Z"
            fill="#030408"
          />

          {/* Companion Observatory Wing & Mini-Dome (left of main dome) */}
          <g fill="#030408">
            <rect x="614" y="196" width="66" height="32" rx="2" />
            <path d="M 622 196 A 20 20 0 0 1 662 196 Z" />
            <rect x="639" y="172" width="4" height="7" />
          </g>

          {/* Main Classical Hemispherical Observatory Dome centered over the orange moon */}
          <g fill="#030408">
            <rect x="676" y="176" width="88" height="44" rx="2" />
            <rect x="672" y="173" width="96" height="5" rx="1.5" />
            <path d="M 676 174 A 44 44 0 0 1 764 174 Z" />

            {/* Angled telescope tube + mathematically aligned adaptive-optics laser guide beam */}
            <g transform="translate(718, 152) rotate(-52)">
              {/* Ultra-subtle adaptive-optics cyan guide beam exiting straight from aperture */}
              <polygon
                points="-2.5,-56 2.5,-56 9,-290 -9,-290"
                fill="url(#obs-ao-laser-grad)"
                className="obs-laser-shimmer"
              />
              <rect x="-5" y="-54" width="11" height="56" rx="2" fill="#030408" />
              <rect x="-6.5" y="-56" width="14" height="4" rx="1" fill="#030408" />
            </g>

            {/* Open shutter hood detail */}
            <path d="M 702 134 Q 718 122, 730 132 L 726 142 L 702 142 Z" />
          </g>

          {/* Subtle pulsing status beacon at dome apex */}
          <circle cx="720" cy="127" r="2.6" fill="#ff5a26" className="obs-beacon-pulse" />
          <circle cx="720" cy="127" r="6" fill="#ff5a26" opacity="0.24" className="obs-beacon-pulse" />

          {/* Companion Parabolic Radio-Telescope Dish (right ridge) + expanding radio-pulse arc */}
          <g fill="#030408">
            <rect x="816" y="204" width="16" height="24" rx="2" />
            <polygon points="810,228 838,228 834,208 814,208" />
            <rect x="821" y="191" width="6" height="16" />
            <g transform="translate(824, 189) rotate(-32)">
              {/* Expanding faint radio-pulse arc every ~5s */}
              <path
                d="M -14 -4 Q 0 -18, 14 -4"
                fill="none"
                stroke="#7dd3fc"
                strokeWidth="1.5"
                strokeLinecap="round"
                className="obs-radio-pulse"
              />
              <path d="M -22 -2 Q 0 16, 22 -2 Q 0 5, -22 -2 Z" />
              <line x1="0" y1="3" x2="0" y2="-16" stroke="#030408" strokeWidth="1.6" />
              <line x1="-14" y1="-1" x2="0" y2="-15" stroke="#030408" strokeWidth="0.9" />
              <line x1="14" y1="-1" x2="0" y2="-15" stroke="#030408" strokeWidth="0.9" />
              <circle cx="0" cy="-16" r="2.1" />
            </g>
          </g>
        </svg>
      </div>

      {/* Subtle bottom vignette scrim so lower links stay readable over the moon */}
      <div
        className="absolute inset-x-0 bottom-0 h-44"
        style={{
          background:
            'linear-gradient(to top, rgba(2,4,13,0.62) 0%, rgba(2,4,13,0.22) 55%, rgba(2,4,13,0) 100%)',
        }}
      />
    </div>
  );
};
