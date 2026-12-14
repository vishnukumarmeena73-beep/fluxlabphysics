import React, { useEffect, useMemo, useRef, useState } from 'react';

type GravTab = 'orbits' | 'profile';

// Physical Earth constants for crisp educational readouts
const G0_SURF = 9.8; // m/s^2
const R_EARTH_KM = 6400; // km
const V_CIRC_KM_S = 7.92; // km/s (near-surface circular speed sqrt(gR))
const E_SURFACE_MAG = (G0_SURF * R_EARTH_KM * 1000) / 1e6; // ~62.72 MJ/kg (= GM/R_E)

const ORBIT_R0 = 1.24; // Launch point distance in Earth radii (keeps sub-orbital fall & perihelion clear outside Earth disc)
const MAX_VIEW_R = 6.2; // Escape reset threshold in Earth radii

function drawVecArrow(
  ctx: CanvasRenderingContext2D,
  x1: number,
  y1: number,
  x2: number,
  y2: number,
  color: string,
  lineWidth = 2.2,
) {
  const dx = x2 - x1;
  const dy = y2 - y1;
  const len = Math.hypot(dx, dy);
  if (len < 3) return;
  const angle = Math.atan2(dy, dx);
  const head = Math.min(9, Math.max(5, len * 0.25));

  ctx.save();
  ctx.strokeStyle = color;
  ctx.fillStyle = color;
  ctx.lineWidth = lineWidth;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(x1, y1);
  ctx.lineTo(x2, y2);
  ctx.stroke();

  ctx.beginPath();
  ctx.moveTo(x2, y2);
  ctx.lineTo(x2 - head * Math.cos(angle - Math.PI / 6), y2 - head * Math.sin(angle - Math.PI / 6));
  ctx.lineTo(x2 - head * Math.cos(angle + Math.PI / 6), y2 - head * Math.sin(angle + Math.PI / 6));
  ctx.closePath();
  ctx.fill();
  ctx.restore();
}

interface OrbitParams {
  p: number; // semi-latus rectum in Earth radii
  e: number; // eccentricity (can exceed 1 for hyperbola)
  isSuborbital: boolean;
  rMin: number;
  rMax: number;
  regimeLabel: string;
  regimeTone: 'rose' | 'cyan' | 'emerald' | 'amber' | 'violet';
  specificH: number; // dimensionless sqrt(p)
}

function computeConicFromRatio(vRatio: number): OrbitParams {
  const sq = vRatio * vRatio;
  // Since initial launch at r = r0 is purely tangential (perpendicular to radius vector):
  // Semilatus rectum p = h^2 / mu = (r0 * v)^2 / mu = r0 * vRatio^2
  // Radial equation r(theta) = p / (1 + e_signed * cos(theta)), where at theta = 0: r(0) = r0 => e_signed = vRatio^2 - 1
  const eSigned = sq - 1;
  const p = ORBIT_R0 * sq;
  const e = Math.abs(eSigned);

  if (Math.abs(sq - 2) < 0.015) {
    return {
      p,
      e: 1.0,
      isSuborbital: false,
      rMin: ORBIT_R0,
      rMax: Infinity,
      regimeLabel: 'PARABOLIC ESCAPE (E = 0)',
      regimeTone: 'amber',
      specificH: Math.sqrt(p),
    };
  }
  if (sq > 2) {
    return {
      p,
      e,
      isSuborbital: false,
      rMin: ORBIT_R0,
      rMax: Infinity,
      regimeLabel: 'HYPERBOLIC ESCAPE (E > 0)',
      regimeTone: 'violet',
      specificH: Math.sqrt(p),
    };
  }
  if (Math.abs(eSigned) < 0.02) {
    return {
      p: ORBIT_R0,
      e: 0,
      isSuborbital: false,
      rMin: ORBIT_R0,
      rMax: ORBIT_R0,
      regimeLabel: 'BOUND CIRCULAR (e = 0)',
      regimeTone: 'cyan',
      specificH: Math.sqrt(ORBIT_R0),
    };
  }
  if (eSigned < 0) {
    // Apogee at theta=0 (rMax = r0), Perigee at theta=PI (rMin = p / (1 + e))
    const rMin = p / (1 + e);
    return {
      p,
      e,
      isSuborbital: rMin < 1.0,
      rMin,
      rMax: ORBIT_R0,
      regimeLabel: rMin < 1.0 ? 'SUB-ORBITAL IMPACT (r_min < R_E)' : 'BOUND ELLIPTICAL',
      regimeTone: rMin < 1.0 ? 'rose' : 'emerald',
      specificH: Math.sqrt(p),
    };
  }
  // eSigned > 0 and < 1: Perigee at theta=0 (rMin = r0), Apogee at theta=PI (rMax = p / (1 - e))
  const rMax = p / (1 - e);
  return {
    p,
    e,
    isSuborbital: false,
    rMin: ORBIT_R0,
    rMax,
    regimeLabel: 'BOUND ELLIPTICAL (KEPLER)',
    regimeTone: 'emerald',
    specificH: Math.sqrt(p),
  };
}

export const Class11GravitationSim: React.FC = () => {
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia?.('(prefers-reduced-motion: reduce)');
    if (!mq) return;
    const sync = () => setPrefersReducedMotion(mq.matches);
    sync();
    mq.addEventListener?.('change', sync);
    return () => mq.removeEventListener?.('change', sync);
  }, []);

  const [activeTab, setActiveTab] = useState<GravTab>('orbits');

  // ===========================================================================
  // TAB 1 STATE: KEPLER ORBITS & ESCAPE SPEED
  // ===========================================================================
  const [vRatio, setVRatio] = useState<number>(1.22); // Default dramatic Kepler ellipse
  const [simSpeed, setSimSpeed] = useState<0.5 | 1 | 2>(1);
  const [showSectors, setShowSectors] = useState<boolean>(true);
  const [showVectors, setShowVectors] = useState<boolean>(true);
  const [orbitPlaying, setOrbitPlaying] = useState<boolean>(true);

  const orbitCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const orbitWrapRef = useRef<HTMLDivElement | null>(null);

  const orbitParams = useMemo(() => computeConicFromRatio(vRatio), [vRatio]);
  const eSignedLaunch = vRatio * vRatio - 1;

  // Dynamic orbit state: polar angle theta around focus & recorded trail + equal-time wedges
  const orbitDynRef = useRef({
    theta: 0.45,
    simTime: 0,
    impacted: false,
    trail: [] as Array<{ x: number; y: number }>,
    uiAccum: 0,
  });

  // Live telemetry driven by current radial position r(theta)
  const [liveOrbitState, setLiveOrbitState] = useState(() => {
    const initSpeed = 1.22 * V_CIRC_KM_S;
    const uVal = -E_SURFACE_MAG;
    const kVal = 0.5 * E_SURFACE_MAG * (1.22 * 1.22);
    return {
      rNorm: ORBIT_R0,
      speedKmS: initSpeed,
      kMJ: kVal,
      uMJ: uVal,
      eMJ: kVal + uVal,
      impacted: false,
    };
  });

  const resetOrbitMotion = (nextRatio = vRatio) => {
    orbitDynRef.current = {
      theta: 0.0,
      simTime: 0,
      impacted: false,
      trail: [],
      uiAccum: 0,
    };
    const kVal = 0.5 * E_SURFACE_MAG * (nextRatio * nextRatio);
    const uVal = -E_SURFACE_MAG;
    setLiveOrbitState({
      rNorm: ORBIT_R0,
      speedKmS: nextRatio * V_CIRC_KM_S,
      kMJ: kVal,
      uMJ: uVal,
      eMJ: kVal + uVal,
      impacted: false,
    });
  };

  const applyOrbitPreset = (preset: 'suborbital' | 'circular' | 'elliptical' | 'parabola' | 'hyperbola') => {
    let nextRatio = 1.0;
    if (preset === 'suborbital') nextRatio = 0.8;
    else if (preset === 'circular') nextRatio = 1.0;
    else if (preset === 'elliptical') {
      nextRatio = 1.22;
      setShowSectors(true);
    } else if (preset === 'parabola') nextRatio = Number(Math.SQRT2.toFixed(3));
    else nextRatio = 1.55;

    setVRatio(nextRatio);
    setOrbitPlaying(true);
    resetOrbitMotion(nextRatio);
  };

  const orbitLatestRef = useRef({
    vRatio,
    eSignedLaunch,
    orbitParams,
    simSpeed,
    showSectors,
    showVectors,
    orbitPlaying,
    prefersReducedMotion,
  });
  orbitLatestRef.current = {
    vRatio,
    eSignedLaunch,
    orbitParams,
    simSpeed,
    showSectors,
    showVectors,
    orbitPlaying,
    prefersReducedMotion,
  };

  // Helper returning exact conic radius r(theta) for current launch vRatio
  const conicR = (theta: number, params: OrbitParams, signedE: number): number => {
    const denom = 1 + signedE * Math.cos(theta);
    if (denom <= 0.02) return 99;
    return params.p / denom;
  };

  useEffect(() => {
    if (activeTab !== 'orbits') return;
    const canvas = orbitCanvasRef.current;
    const wrap = orbitWrapRef.current;
    if (!canvas || !wrap) return;

    let rafId = 0;
    let lastTs = performance.now();

    const drawOrbits = () => {
      const rect = wrap.getBoundingClientRect();
      const cssW = Math.max(290, Math.floor(rect.width));
      const cssH = cssW < 500 ? 310 : 350;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);

      if (canvas.width !== Math.floor(cssW * dpr) || canvas.height !== Math.floor(cssH * dpr)) {
        canvas.width = Math.floor(cssW * dpr);
        canvas.height = Math.floor(cssH * dpr);
        canvas.style.height = `${cssH}px`;
      }

      const ctx = canvas.getContext('2d');
      if (!ctx) return;

      const cur = orbitLatestRef.current;
      const dyn = orbitDynRef.current;
      const params = cur.orbitParams;

      ctx.save();
      ctx.scale(dpr, dpr);
      ctx.fillStyle = '#070c18';
      ctx.fillRect(0, 0, cssW, cssH);

      // Subtle starfield / space grid
      ctx.fillStyle = 'rgba(148, 163, 184, 0.25)';
      for (let i = 0; i < 42; i++) {
        const sx = ((i * 97 + 29) % cssW);
        const sy = ((i * 53 + 17) % cssH);
        ctx.fillRect(sx, sy, (i % 3 === 0 ? 1.8 : 1.1), (i % 3 === 0 ? 1.8 : 1.1));
      }

      // Focus (Earth Center) shifted slightly right/up when elliptical right-facing apoapsis stretches LEFT!
      // At theta = 0 (RIGHT side of Earth = (+r0, 0)), perihelion is RIGHT and aphelion (theta = PI) is LEFT!
      // So place Earth Focus at ~ 64% across width for elliptical/circular, or centered slightly left?
      // Wait: for Parabola/Hyperbola (e >= 1), theta -> +-acos(-1/e) goes LEFT/TOP-LEFT/BOTTOM-LEFT!
      // Placing Earth Focus at 62% width puts both elliptical aphelion AND escape asymptotes right into wide left space!
      const isClosedCentered = Math.abs(cur.eSignedLaunch) < 0.05;
      const focusX = isClosedCentered ? cssW * 0.5 : cssW * 0.64;
      const focusY = cssH * 0.52;

      const maxSpanR = params.e < 0.98 && !params.isSuborbital ? Math.max(2.6, params.rMax + 0.5) : 4.2;
      const pxPerR = Math.min((cssW * 0.54) / maxSpanR, (cssH * 0.44) / Math.min(2.6, maxSpanR));

      const toPx = (r: number, th: number) => ({
        x: focusX + r * pxPerR * Math.cos(th),
        y: focusY - r * pxPerR * Math.sin(th), // CCW orbit upward at theta=0
      });

      // 1. Kepler's 2nd Law Equal-Area Shaded Wedges (for non-circular closed ellipses!)
      if (cur.showSectors && !params.isSuborbital && params.e > 0.06 && params.e < 0.98) {
        const stepAng = 0.025;
        // Wedge A (Perihelion around theta = 0): integrates |r^2 dtheta| = const area TargetA = 0.72
        const targetArea = 0.68 * ORBIT_R0 * ORBIT_R0;
        const drawWedge = (
          startTheta: number,
          fillCol: string,
          strokeCol: string,
          label: string,
          labelOffsetDir: number,
          isOutsideRight: boolean,
        ) => {
          let areaAcc = 0;
          let th = startTheta;
          const pts: Array<{ x: number; y: number }> = [];
          while (areaAcc < targetArea && pts.length < 180) {
            const r1 = conicR(th, params, cur.eSignedLaunch);
            pts.push(toPx(r1, th));
            areaAcc += 0.5 * r1 * r1 * stepAng;
            th += stepAng;
          }
          if (pts.length > 2) {
            ctx.fillStyle = fillCol;
            ctx.strokeStyle = strokeCol;
            ctx.lineWidth = 1.3;
            ctx.beginPath();
            ctx.moveTo(focusX, focusY);
            for (const p of pts) ctx.lineTo(p.x, p.y);
            ctx.closePath();
            ctx.fill();
            ctx.stroke();

            const midPt = pts[Math.floor(pts.length / 2)];
            ctx.fillStyle = strokeCol;
            ctx.font = '800 9.5px "JetBrains Mono", monospace';
            if (isOutsideRight) {
              ctx.textAlign = 'left';
              ctx.fillText(label, midPt.x + 12, midPt.y - 26);
            } else {
              ctx.textAlign = 'center';
              ctx.fillText(
                label,
                focusX + (midPt.x - focusX) * labelOffsetDir,
                focusY + (midPt.y - focusY) * labelOffsetDir,
              );
            }
          }
        };

        drawWedge(-0.42, 'rgba(245, 158, 11, 0.22)', '#fbbf24', 'Area A₁ (Δt)', 1.25, true);
        drawWedge(Math.PI - 0.14, 'rgba(34, 211, 238, 0.20)', '#22d3ee', 'Area A₂ (Same Δt)', 0.65, false);
      }

      // 2. Full Conic Path Preview Curve
      ctx.save();
      ctx.setLineDash([5, 4]);
      ctx.strokeStyle =
        params.regimeTone === 'amber'
          ? 'rgba(251, 191, 36, 0.65)'
          : params.regimeTone === 'violet'
          ? 'rgba(167, 139, 250, 0.65)'
          : params.regimeTone === 'rose'
          ? 'rgba(251, 113, 133, 0.55)'
          : 'rgba(56, 189, 248, 0.5)';
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      let started = false;
      const thStart = params.e >= 0.99 ? -(Math.PI - 0.25) : 0;
      const thEnd = params.e >= 0.99 ? Math.PI - 0.25 : Math.PI * 2;
      for (let th = thStart; th <= thEnd; th += 0.03) {
        const r = conicR(th, params, cur.eSignedLaunch);
        if (r > 7.5 || r < 0.1) {
          started = false;
          continue;
        }
        const pt = toPx(r, th);
        if (!started) {
          ctx.moveTo(pt.x, pt.y);
          started = true;
        } else {
          ctx.lineTo(pt.x, pt.y);
        }
      }
      ctx.stroke();
      ctx.restore();

      // 3. Motion Glow Trail
      if (dyn.trail.length > 1) {
        ctx.strokeStyle = '#67e8f9';
        ctx.lineWidth = 2;
        ctx.beginPath();
        dyn.trail.forEach((pt, idx) => {
          if (idx === 0) ctx.moveTo(pt.x, pt.y);
          else ctx.lineTo(pt.x, pt.y);
        });
        ctx.stroke();
      }

      // 4. Central Earth Sphere at Focus (radius = 1.0 * pxPerR)
      const rEarthPx = Math.max(16, pxPerR * 1.0);
      const earthGrad = ctx.createRadialGradient(
        focusX - rEarthPx * 0.3,
        focusY - rEarthPx * 0.3,
        rEarthPx * 0.15,
        focusX,
        focusY,
        rEarthPx,
      );
      earthGrad.addColorStop(0, '#60a5fa');
      earthGrad.addColorStop(0.55, '#0284c7');
      earthGrad.addColorStop(1, '#1e3a8a');

      ctx.save();
      ctx.shadowColor = '#38bdf8';
      ctx.shadowBlur = 16;
      ctx.fillStyle = earthGrad;
      ctx.strokeStyle = '#93c5fd';
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.arc(focusX, focusY, rEarthPx, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.restore();

      ctx.fillStyle = '#e0f2fe';
      ctx.font = '700 9px Inter, system-ui, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('Earth', focusX, focusY + 3);

      // 5. Satellite Position & Live Force / Velocity Vectors
      const satR = conicR(dyn.theta, params, cur.eSignedLaunch);
      const satPx = toPx(satR, dyn.theta);

      if (cur.showVectors && satR < 8) {
        // Radial inward gravity F_g ~ 1 / r^2
        const fLen = Math.min(46, Math.max(12, 34 / (satR * satR)));
        const rxUnit = (focusX - satPx.x) / Math.max(1, Math.hypot(focusX - satPx.x, focusY - satPx.y));
        const ryUnit = (focusY - satPx.y) / Math.max(1, Math.hypot(focusX - satPx.x, focusY - satPx.y));
        drawVecArrow(ctx, satPx.x, satPx.y, satPx.x + rxUnit * fLen, satPx.y + ryUnit * fLen, '#fb7185', 2.2);

        // Exact tangent velocity direction d/dtheta(r cos th, -r sin th):
        // dr/dth = r^2 * eSigned * sin(th) / p
        const drDth = (satR * satR * cur.eSignedLaunch * Math.sin(dyn.theta)) / params.p;
        const vxWorld = drDth * Math.cos(dyn.theta) - satR * Math.sin(dyn.theta);
        const vyWorld = -(drDth * Math.sin(dyn.theta) + satR * Math.cos(dyn.theta));
        const vNorm = Math.hypot(vxWorld, vyWorld) || 1;
        const speedMag = Math.sqrt(Math.max(0.05, 2 / satR + (cur.vRatio * cur.vRatio - 2) / ORBIT_R0));
        const vLen = Math.min(54, Math.max(18, speedMag * 28));
        drawVecArrow(
          ctx,
          satPx.x,
          satPx.y,
          satPx.x + (vxWorld / vNorm) * vLen,
          satPx.y + (vyWorld / vNorm) * vLen,
          '#22d3ee',
          2.4,
        );
      }

      // Satellite Body
      ctx.fillStyle = dyn.impacted ? '#fb7185' : '#ffffff';
      ctx.strokeStyle = dyn.impacted ? '#9f1239' : '#22d3ee';
      ctx.lineWidth = 2;
      ctx.shadowColor = dyn.impacted ? '#fb7185' : '#22d3ee';
      ctx.shadowBlur = 10;
      ctx.beginPath();
      ctx.arc(satPx.x, satPx.y, 5.2, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.shadowBlur = 0;

      // Top Regime Pill
      ctx.fillStyle = 'rgba(15, 23, 42, 0.88)';
      ctx.strokeStyle =
        params.regimeTone === 'amber'
          ? '#fbbf24'
          : params.regimeTone === 'violet'
          ? '#a78bfa'
          : params.regimeTone === 'rose'
          ? '#fb7185'
          : '#34d399';
      ctx.lineWidth = 1.2;
      const pillW = Math.min(cssW - 24, 290);
      ctx.beginPath();
      ctx.roundRect(cssW / 2 - pillW / 2, 10, pillW, 22, 999);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#f8fafc';
      ctx.font = '800 10px Inter, system-ui, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText(
        dyn.impacted ? 'SUB-ORBITAL IMPACT ON SURFACE!' : `${params.regimeLabel}  •  e = ${params.e.toFixed(2)}`,
        cssW / 2,
        24.5,
      );

      // Legend bottom left
      ctx.textAlign = 'left';
      ctx.font = '700 9px "JetBrains Mono", monospace';
      ctx.fillStyle = '#22d3ee';
      ctx.fillText('→ v (Tangential)', 14, cssH - 10);
      ctx.fillStyle = '#fb7185';
      ctx.fillText('→ F_g (Central)', 122, cssH - 10);

      ctx.restore();
    };

    const tick = (now: number) => {
      const dt = Math.min(0.04, Math.max(0.001, (now - lastTs) / 1000));
      lastTs = now;

      const cur = orbitLatestRef.current;
      const dyn = orbitDynRef.current;
      const params = cur.orbitParams;

      if (cur.orbitPlaying && !cur.prefersReducedMotion && !dyn.impacted) {
        // Exact Kepler 2nd Law integrator: dtheta/dt = h / r^2 using 4 substeps
        const steps = 4;
        const subDt = (dt * cur.simSpeed * 1.15) / steps;
        const rect = wrap.getBoundingClientRect();
        const cssW = Math.max(290, Math.floor(rect.width));
        const cssH = cssW < 500 ? 310 : 350;
        const isClosedCentered = Math.abs(cur.eSignedLaunch) < 0.05;
        const focusX = isClosedCentered ? cssW * 0.5 : cssW * 0.64;
        const focusY = cssH * 0.52;
        const maxSpanR = params.e < 0.98 && !params.isSuborbital ? Math.max(2.6, params.rMax + 0.5) : 4.2;
        const pxPerR = Math.min((cssW * 0.54) / maxSpanR, (cssH * 0.44) / Math.min(2.6, maxSpanR));

        for (let s = 0; s < steps; s++) {
          const rCur = conicR(dyn.theta, params, cur.eSignedLaunch);
          if (params.isSuborbital && rCur <= 1.0) {
            dyn.impacted = true;
            break;
          }
          if (rCur > MAX_VIEW_R || dyn.theta > Math.PI * 1.92 && params.e >= 0.99) {
            // Relaunch escape parabola/hyperbola cleanly from launch pad so motion stays continuous
            dyn.theta = 0;
            dyn.trail = [];
            break;
          }
          const dTheta = (params.specificH / Math.max(0.25, rCur * rCur)) * subDt;
          dyn.theta += dTheta;
        }

        const rAfter = conicR(dyn.theta, params, cur.eSignedLaunch);
        if (rAfter < MAX_VIEW_R) {
          dyn.trail.push({
            x: focusX + rAfter * pxPerR * Math.cos(dyn.theta),
            y: focusY - rAfter * pxPerR * Math.sin(dyn.theta),
          });
          if (dyn.trail.length > 85) dyn.trail.shift();
        }

        dyn.uiAccum += dt;
        if (dyn.uiAccum >= 0.08 || dyn.impacted) {
          dyn.uiAccum = 0;
          const speedRelV0 = Math.sqrt(
            Math.max(0.01, (2 * ORBIT_R0) / rAfter + (cur.vRatio * cur.vRatio - 2)),
          );
          const uMJ = -E_SURFACE_MAG * (ORBIT_R0 / rAfter);
          const kMJ = 0.5 * E_SURFACE_MAG * speedRelV0 * speedRelV0;
          setLiveOrbitState({
            rNorm: rAfter,
            speedKmS: speedRelV0 * V_CIRC_KM_S,
            kMJ,
            uMJ,
            eMJ: kMJ + uMJ,
            impacted: dyn.impacted,
          });
        }
      }

      drawOrbits();
      rafId = requestAnimationFrame(tick);
    };

    const ro = new ResizeObserver(drawOrbits);
    ro.observe(wrap);
    drawOrbits();
    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      ro.disconnect();
    };
  }, [activeTab]);

  // ===========================================================================
  // TAB 2 STATE: EARTH GRAVITY PROFILE g(r) — DEPTH vs. ALTITUDE EXPLORER
  // ===========================================================================
  const [rRatio, setRRatio] = useState<number>(1.0); // 0.00 to 3.50 R_E
  const [probeMass, setProbeMass] = useState<number>(50); // 10 to 100 kg
  const [showBinomial, setShowBinomial] = useState<boolean>(true);

  const profCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const profWrapRef = useRef<HTMLDivElement | null>(null);

  const profTelemetry = useMemo(() => {
    const exactG = rRatio <= 1.0 ? G0_SURF * rRatio : G0_SURF / (rRatio * rRatio);
    const weightN = probeMass * exactG;
    // Continuous potential: inside (-GM/2R)*(3 - (r/R)^2), outside -GM/r
    const potMJ =
      rRatio <= 1.0
        ? -0.5 * E_SURFACE_MAG * (3 - rRatio * rRatio)
        : -E_SURFACE_MAG / rRatio;

    let locationStr = 'Earth Surface (r = R_E)';
    let binomialNote = 'Surface Peak g₀';
    if (rRatio < 0.01) {
      locationStr = 'Earth Core (r = 0 km)';
      binomialNote = 'Center Null (g = 0)';
    } else if (rRatio < 0.995) {
      const depthKm = Math.round((1 - rRatio) * R_EARTH_KM);
      locationStr = `Depth d = ${depthKm} km`;
      binomialNote = 'Linear Shell Regime';
    } else if (rRatio > 1.005) {
      const altKm = Math.round((rRatio - 1) * R_EARTH_KM);
      const hRatio = rRatio - 1;
      const gApprox = G0_SURF * (1 - 2 * hRatio);
      locationStr = `Altitude h = ${altKm} km`;
      if (gApprox <= 0) {
        binomialNote = `Invalid! Approx = ${gApprox.toFixed(1)} m/s²`;
      } else {
        const errPct = ((exactG - gApprox) / exactG) * 100;
        binomialNote = `Error: ${errPct.toFixed(1)}% under-est`;
      }
    }

    return { exactG, weightN, potMJ, locationStr, binomialNote };
  }, [rRatio, probeMass]);

  const profLatestRef = useRef({ rRatio, probeMass, showBinomial, profTelemetry });
  profLatestRef.current = { rRatio, probeMass, showBinomial, profTelemetry };

  useEffect(() => {
    if (activeTab !== 'profile') return;
    const canvas = profCanvasRef.current;
    const wrap = profWrapRef.current;
    if (!canvas || !wrap) return;

    const drawProfile = () => {
      const rect = wrap.getBoundingClientRect();
      const cssW = Math.max(300, Math.floor(rect.width));
      const isCompact = cssW < 580;
      const cssH = isCompact ? 500 : 320;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);

      if (canvas.width !== Math.floor(cssW * dpr) || canvas.height !== Math.floor(cssH * dpr)) {
        canvas.width = Math.floor(cssW * dpr);
        canvas.height = Math.floor(cssH * dpr);
        canvas.style.height = `${cssH}px`;
      }

      const ctx = canvas.getContext('2d');
      if (!ctx) return;

      const cur = profLatestRef.current;
      ctx.save();
      ctx.scale(dpr, dpr);
      ctx.fillStyle = '#070c18';
      ctx.fillRect(0, 0, cssW, cssH);

      const earthRect = isCompact
        ? { x: 10, y: 10, w: cssW - 20, h: 230 }
        : { x: 12, y: 12, w: Math.floor((cssW - 36) * 0.44), h: cssH - 24 };

      const graphRect = isCompact
        ? { x: 10, y: 252, w: cssW - 20, h: 236 }
        : {
            x: earthRect.x + earthRect.w + 14,
            y: 12,
            w: cssW - 38 - earthRect.w,
            h: cssH - 24,
          };

      // === LEFT PANEL: EARTH CROSS-SECTION & RADIAL SHAFT / SPACE AXIS ===
      ctx.fillStyle = '#0b1222';
      ctx.strokeStyle = '#1e293b';
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.roundRect(earthRect.x, earthRect.y, earthRect.w, earthRect.h, 12);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = '#94a3b8';
      ctx.font = '700 10px Inter, system-ui, sans-serif';
      ctx.textAlign = 'left';
      ctx.fillText('EARTH INTERIOR → SPACE PROBE', earthRect.x + 12, earthRect.y + 18);

      // Center of Earth placed slightly bottom-left so probe moves cleanly upward/right along horizontal or vertical axis:
      // Let probe move along HORIZONTAL axis from Core (center) right across crust (r=R) into space (3.5R)!
      const cx = earthRect.x + earthRect.w * 0.28;
      const cy = earthRect.y + earthRect.h * 0.55;
      const pxPerR = Math.min((earthRect.w * 0.65) / 3.55, (earthRect.h * 0.78) / 2.2);

      // Outer space circles (2R, 3R)
      for (const mult of [2, 3]) {
        ctx.strokeStyle = 'rgba(148, 163, 184, 0.14)';
        ctx.setLineDash([4, 4]);
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.arc(cx, cy, pxPerR * mult, -0.7, 0.7);
        ctx.stroke();
      }
      ctx.setLineDash([]);

      // Earth layers (Crust -> Mantle -> Core)
      const mantleGrad = ctx.createRadialGradient(cx, cy, pxPerR * 0.25, cx, cy, pxPerR);
      mantleGrad.addColorStop(0, '#f59e0b');
      mantleGrad.addColorStop(0.32, '#b45309');
      mantleGrad.addColorStop(0.55, '#7c2d12');
      mantleGrad.addColorStop(0.95, '#0369a1');
      mantleGrad.addColorStop(1, '#38bdf8');
      ctx.fillStyle = mantleGrad;
      ctx.beginPath();
      ctx.arc(cx, cy, pxPerR, 0, Math.PI * 2);
      ctx.fill();

      // Core highlight
      ctx.fillStyle = '#fde047';
      ctx.beginPath();
      ctx.arc(cx, cy, pxPerR * 0.2, 0, Math.PI * 2);
      ctx.fill();

      // Radial shaft + space track line horizontally rightward from cx -> cx + 3.5 * pxPerR
      ctx.strokeStyle = 'rgba(226, 232, 240, 0.32)';
      ctx.lineWidth = 6;
      ctx.beginPath();
      ctx.moveTo(cx, cy);
      ctx.lineTo(cx + pxPerR * 1.0, cy);
      ctx.stroke();

      ctx.strokeStyle = 'rgba(56, 189, 248, 0.3)';
      ctx.setLineDash([3, 3]);
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.moveTo(cx + pxPerR, cy);
      ctx.lineTo(cx + pxPerR * 3.5, cy);
      ctx.stroke();
      ctx.setLineDash([]);

      // R_E, 2R_E labels
      ctx.fillStyle = '#7dd3fc';
      ctx.font = '700 8.5px "JetBrains Mono", monospace';
      ctx.textAlign = 'center';
      ctx.fillText('Core', cx, cy + pxPerR + 14);
      ctx.fillText('R_E', cx + pxPerR, cy + 16);
      ctx.fillText('2R', cx + pxPerR * 2, cy + 16);
      ctx.fillText('3R', cx + pxPerR * 3, cy + 16);

      // Probe bead & dynamic inward gravity vector g(r)
      const probeX = cx + cur.rRatio * pxPerR;
      const gVecLen = (cur.profTelemetry.exactG / G0_SURF) * 44;
      if (gVecLen > 3) {
        drawVecArrow(ctx, probeX, cy, probeX - gVecLen, cy, '#fb7185', 2.6);
        ctx.fillStyle = '#fda4af';
        ctx.font = '800 9.5px "JetBrains Mono", monospace';
        ctx.textAlign = 'center';
        ctx.fillText(`g = ${cur.profTelemetry.exactG.toFixed(2)}`, probeX - gVecLen / 2, cy - 12);
      }

      ctx.fillStyle = '#22d3ee';
      ctx.strokeStyle = '#ffffff';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(probeX, cy, 6.2, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      // === RIGHT PANEL: LIVE g(r) vs r GRAPH ===
      ctx.fillStyle = '#0b1222';
      ctx.strokeStyle = '#1e293b';
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.roundRect(graphRect.x, graphRect.y, graphRect.w, graphRect.h, 12);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = '#e2e8f0';
      ctx.font = '700 10.5px Inter, system-ui, sans-serif';
      ctx.textAlign = 'left';
      ctx.fillText('Gravitational Acceleration g(r) vs Distance r / R_E', graphRect.x + 12, graphRect.y + 18);

      const ml = 38;
      const mr = 16;
      const mt = 32;
      const mb = 30;
      const gx = graphRect.x + ml;
      const gy = graphRect.y + mt;
      const gw = Math.max(80, graphRect.w - ml - mr);
      const gh = Math.max(70, graphRect.h - mt - mb);

      const rMaxPlot = 3.5;
      const gMinPlot = -2.2;
      const gMaxPlot = 10.8;
      const rToPx = (rv: number) => gx + (rv / rMaxPlot) * gw;
      const gToPy = (gv: number) => gy + gh - ((gv - gMinPlot) / (gMaxPlot - gMinPlot)) * gh;

      const zeroY = gToPy(0);
      // Grid lines
      ctx.strokeStyle = 'rgba(148, 163, 184, 0.12)';
      ctx.lineWidth = 1;
      for (const gv of [2.45, 4.9, 9.8]) {
        const py = gToPy(gv);
        ctx.beginPath();
        ctx.moveTo(gx, py);
        ctx.lineTo(gx + gw, py);
        ctx.stroke();
      }

      // Axes
      ctx.strokeStyle = 'rgba(148, 163, 184, 0.48)';
      ctx.lineWidth = 1.3;
      ctx.beginPath();
      ctx.moveTo(gx, zeroY);
      ctx.lineTo(gx + gw, zeroY);
      ctx.moveTo(gx, gy);
      ctx.lineTo(gx, gy + gh);
      ctx.stroke();

      // Surface drop guide r = 1.0 R
      ctx.save();
      ctx.setLineDash([4, 3]);
      ctx.strokeStyle = 'rgba(56, 189, 248, 0.4)';
      ctx.beginPath();
      ctx.moveTo(rToPx(1), gToPy(9.8));
      ctx.lineTo(rToPx(1), zeroY);
      ctx.stroke();
      ctx.restore();

      // Exact piecewise g(r) curve: linear 0->1, inverse-square 1->3.5
      ctx.strokeStyle = '#38bdf8';
      ctx.lineWidth = 2.6;
      ctx.beginPath();
      ctx.moveTo(rToPx(0), zeroY);
      ctx.lineTo(rToPx(1), gToPy(G0_SURF));
      ctx.stroke();

      ctx.strokeStyle = '#818cf8';
      ctx.lineWidth = 2.6;
      ctx.beginPath();
      for (let i = 0; i <= 70; i++) {
        const rv = 1 + (2.5 * i) / 70;
        const gv = G0_SURF / (rv * rv);
        const px = rToPx(rv);
        const py = gToPy(gv);
        if (i === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.stroke();

      // Binomial Approximation Tangent: g_approx = 9.8*(1 - 2*(r - 1)) down to -2.2
      if (cur.showBinomial) {
        const rEndApprox = Math.min(2.0, 1 + (1 - gMinPlot / G0_SURF) / 2);
        const gEndApprox = G0_SURF * (1 - 2 * (rEndApprox - 1));
        ctx.save();
        ctx.setLineDash([5, 4]);
        ctx.strokeStyle = '#fbbf24';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(rToPx(1), gToPy(G0_SURF));
        ctx.lineTo(rToPx(rEndApprox), gToPy(gEndApprox));
        ctx.stroke();
        ctx.restore();

        ctx.fillStyle = '#fde047';
        ctx.font = '700 8.5px Inter, system-ui, sans-serif';
        ctx.textAlign = 'left';
        ctx.fillText('Binomial Tangent', rToPx(1.36), gToPy(2.4));
      }

      // Live tracking dot on exact curve
      const curPx = rToPx(cur.rRatio);
      const curPy = gToPy(cur.profTelemetry.exactG);
      ctx.fillStyle = '#22d3ee';
      ctx.strokeStyle = '#ffffff';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(curPx, curPy, 5.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      // Ticks & centered axis label
      ctx.fillStyle = '#64748b';
      ctx.font = '600 8.8px "JetBrains Mono", monospace';
      ctx.textAlign = 'right';
      for (const gv of [0, 4.9, 9.8]) {
        ctx.fillText(`${gv}`, gx - 5, gToPy(gv) + 3);
      }
      ctx.textAlign = 'center';
      for (const rv of [0, 1, 2, 3]) {
        ctx.fillText(rv === 0 ? '0' : `${rv}R`, rToPx(rv), gy + gh + 10);
      }
      ctx.fillStyle = '#94a3b8';
      ctx.font = '600 9.5px Inter, system-ui, sans-serif';
      ctx.fillText('Radial Distance from Earth Centre (r / R_E)', gx + gw / 2, graphRect.y + graphRect.h - 4);

      ctx.restore();
    };

    const ro = new ResizeObserver(drawProfile);
    ro.observe(wrap);
    drawProfile();
    return () => ro.disconnect();
  }, [activeTab, rRatio, probeMass, showBinomial, profTelemetry]);

  // Normalized Energy bar bounds around [-78 .. +78 MJ/kg]
  const barScale = (mj: number) => Math.min(100, Math.max(0, (Math.abs(mj) / 78) * 100));

  return (
    <div className="my-4 rounded-2xl border border-slate-800 bg-[#0b1120] text-slate-100 shadow-2xl overflow-hidden">
      {/* Studio Top Bar */}
      <div className="px-4 sm:px-6 py-3.5 border-b border-slate-800 bg-slate-950/75 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-3">
        <div>
          <div className="flex items-center gap-2">
            <span className="h-2.5 w-2.5 shrink-0 rounded-full bg-cyan-400 shadow-[0_0_8px_rgba(34,211,238,0.9)]" />
            <h4 className="text-sm sm:text-base font-bold !text-white tracking-tight">
              Kepler Orbits, Escape Speed &amp; Earth Gravity Profile Studio
            </h4>
          </div>
          <p className="text-[11px] text-slate-400 mt-0.5">
            Class XI NCERT Ch 7 • Equal-Area Kepler Sectors, v_e = √2 v₀ Escape Threshold &amp; Exact g(r) Interior/Exterior
          </p>
        </div>

        {/* 2-Tab Switcher */}
        <div className="inline-flex rounded-xl bg-slate-900 p-1 border border-slate-800 text-xs font-semibold shrink-0">
          <button
            type="button"
            onClick={() => setActiveTab('orbits')}
            className={`px-3 py-1.5 rounded-lg transition-all cursor-pointer ${
              activeTab === 'orbits'
                ? 'bg-cyan-500 text-slate-950 font-bold shadow-sm'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            Kepler Orbits &amp; Escape Speed
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('profile')}
            className={`px-3 py-1.5 rounded-lg transition-all cursor-pointer ${
              activeTab === 'profile'
                ? 'bg-indigo-400 text-slate-950 font-bold shadow-sm'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            Earth Gravity Profile g(r)
          </button>
        </div>
      </div>

      {/* =====================================================================
          TAB 1: KEPLER ORBITS, EQUAL-AREA SECTORS & ESCAPE SPEED
         ===================================================================== */}
      {activeTab === 'orbits' && (
        <div className="p-4 sm:p-5 space-y-4">
          {/* 5 Launch Presets */}
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => applyOrbitPreset('suborbital')}
              className="px-2.5 py-1.5 rounded-lg text-xs font-semibold bg-rose-500/15 border border-rose-500/40 text-rose-300 hover:bg-rose-500/25 cursor-pointer"
            >
              Sub-Orbital Fall (0.80 v₀)
            </button>
            <button
              type="button"
              onClick={() => applyOrbitPreset('circular')}
              className="px-2.5 py-1.5 rounded-lg text-xs font-semibold bg-cyan-500/15 border border-cyan-500/40 text-cyan-300 hover:bg-cyan-500/25 cursor-pointer"
            >
              Circular Orbit (v₀ = 7.92 km/s)
            </button>
            <button
              type="button"
              onClick={() => applyOrbitPreset('elliptical')}
              className="px-2.5 py-1.5 rounded-lg text-xs font-semibold bg-emerald-500/15 border border-emerald-500/40 text-emerald-300 hover:bg-emerald-500/25 cursor-pointer"
            >
              Kepler Ellipse (1.22 v₀)
            </button>
            <button
              type="button"
              onClick={() => applyOrbitPreset('parabola')}
              className="px-2.5 py-1.5 rounded-lg text-xs font-semibold bg-amber-500/15 border border-amber-500/40 text-amber-300 hover:bg-amber-500/25 cursor-pointer"
            >
              Exact Escape (√2 v₀ = 11.2 km/s)
            </button>
            <button
              type="button"
              onClick={() => applyOrbitPreset('hyperbola')}
              className="px-2.5 py-1.5 rounded-lg text-xs font-semibold bg-violet-500/15 border border-violet-500/40 text-violet-300 hover:bg-violet-500/25 cursor-pointer"
            >
              Hyperbolic Escape (1.55 v₀)
            </button>
          </div>

          {/* Orbit Canvas + Synchronized Energy Bars */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-stretch">
            <div
              ref={orbitWrapRef}
              className="lg:col-span-8 rounded-xl overflow-hidden border border-slate-800 bg-[#070c18]"
            >
              <canvas ref={orbitCanvasRef} className="block w-full" aria-label="Kepler orbital trajectories and escape speed simulation" />
            </div>

            <div className="lg:col-span-4 rounded-xl border border-slate-800 bg-slate-900/75 p-4 flex flex-col justify-between gap-3">
              <div className="space-y-3">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-bold uppercase tracking-wider text-slate-300">
                    Specific Energy Balance
                  </span>
                  <span className="font-mono text-[10px] text-slate-400">MJ / kg</span>
                </div>

                {/* Kinetic Energy (+K) */}
                <div>
                  <div className="flex justify-between text-xs mb-1">
                    <span className="text-slate-300 font-medium">Kinetic Energy (+K)</span>
                    <span className="font-mono font-bold text-cyan-300">
                      +{liveOrbitState.kMJ.toFixed(1)}
                    </span>
                  </div>
                  <div className="h-2.5 rounded-full bg-slate-800 overflow-hidden">
                    <div
                      className="h-full rounded-full bg-cyan-400 transition-all duration-100"
                      style={{ width: `${barScale(liveOrbitState.kMJ)}%` }}
                    />
                  </div>
                </div>

                {/* Gravitational Potential Energy (-U) */}
                <div>
                  <div className="flex justify-between text-xs mb-1">
                    <span className="text-slate-300 font-medium">Potential Energy (U &lt; 0)</span>
                    <span className="font-mono font-bold text-rose-300">
                      {liveOrbitState.uMJ.toFixed(1)}
                    </span>
                  </div>
                  <div className="h-2.5 rounded-full bg-slate-800 overflow-hidden">
                    <div
                      className="h-full rounded-full bg-rose-400 transition-all duration-100"
                      style={{ width: `${barScale(liveOrbitState.uMJ)}%` }}
                    />
                  </div>
                </div>

                {/* Total Mechanical Energy E = K + U */}
                <div>
                  <div className="flex justify-between text-xs mb-1">
                    <span className="text-slate-300 font-medium">Total Energy (E = K + U)</span>
                    <span
                      className={`font-mono font-bold ${
                        Math.abs(liveOrbitState.eMJ) < 0.8
                          ? 'text-amber-300'
                          : liveOrbitState.eMJ < 0
                          ? 'text-emerald-300'
                          : 'text-violet-300'
                      }`}
                    >
                      {liveOrbitState.eMJ > 0.2 ? '+' : ''}
                      {Math.abs(liveOrbitState.eMJ) < 0.5 ? '0.0' : liveOrbitState.eMJ.toFixed(1)}
                    </span>
                  </div>
                  <div className="h-2.5 rounded-full bg-slate-800 overflow-hidden">
                    <div
                      className={`h-full rounded-full transition-all duration-100 ${
                        Math.abs(liveOrbitState.eMJ) < 0.8
                          ? 'bg-amber-400'
                          : liveOrbitState.eMJ < 0
                          ? 'bg-emerald-400'
                          : 'bg-violet-400'
                      }`}
                      style={{ width: `${Math.max(4, barScale(liveOrbitState.eMJ))}%` }}
                    />
                  </div>
                </div>
              </div>

              {/* Live Satellite Speed & Radius Card */}
              <div className="rounded-lg bg-slate-950/80 border border-slate-800 p-3 space-y-1 text-xs">
                <div className="flex justify-between">
                  <span className="text-slate-400">Live Speed (v):</span>
                  <span className="font-mono font-bold text-cyan-300">{liveOrbitState.speedKmS.toFixed(2)} km/s</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400">Radial Distance:</span>
                  <span className="font-mono font-bold text-white">{liveOrbitState.rNorm.toFixed(2)} R_E</span>
                </div>
                <div className="text-[10.5px] text-slate-400 pt-1 border-t border-slate-800">
                  {orbitParams.e < 0.99
                    ? 'Bound Orbit (E < 0): E stays locked constant while K & U trade cleanly!'
                    : 'Escape Criterion Met (E ≥ 0): Satellite breaks free to infinity!'}
                </div>
              </div>
            </div>
          </div>

          {/* Controls Strip */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-3 items-center bg-slate-900/75 border border-slate-800 rounded-xl p-3.5 text-xs">
            <div className="lg:col-span-5">
              <div className="flex justify-between mb-1">
                <span className="text-slate-200 font-semibold">Launch Speed Ratio (v / v₀)</span>
                <span className="font-mono font-bold text-cyan-300">
                  {vRatio.toFixed(2)} v₀ ({(vRatio * V_CIRC_KM_S).toFixed(2)} km/s)
                </span>
              </div>
              <input
                type="range"
                aria-label="Launch Speed Ratio v over v0"
                min={0.6}
                max={1.6}
                step={0.01}
                value={vRatio}
                onChange={(e) => {
                  const next = Number(e.target.value);
                  setVRatio(next);
                  resetOrbitMotion(next);
                }}
                className="w-full accent-cyan-400 cursor-pointer"
              />
            </div>

            <div className="lg:col-span-7 flex flex-wrap items-center gap-2 justify-between">
              <div className="inline-flex rounded-lg bg-slate-950 p-0.5 border border-slate-800">
                {([0.5, 1, 2] as const).map((sp) => (
                  <button
                    key={sp}
                    type="button"
                    onClick={() => setSimSpeed(sp)}
                    className={`px-2 py-1 rounded-md font-mono text-[11px] font-bold cursor-pointer ${
                      simSpeed === sp ? 'bg-cyan-500 text-slate-950' : 'text-slate-400 hover:text-white'
                    }`}
                  >
                    {sp}×
                  </button>
                ))}
              </div>

              <button
                type="button"
                onClick={() => setShowSectors((s) => !s)}
                className={`px-2.5 py-1.5 rounded-lg font-semibold border cursor-pointer ${
                  showSectors
                    ? 'bg-amber-500/15 border-amber-400/50 text-amber-300'
                    : 'bg-slate-950 border-slate-700 text-slate-400'
                }`}
              >
                {showSectors ? '✓ Equal-Area Kepler Sectors (Δt)' : 'Equal-Area Sectors'}
              </button>

              <button
                type="button"
                onClick={() => setShowVectors((v) => !v)}
                className={`px-2.5 py-1.5 rounded-lg font-semibold border cursor-pointer ${
                  showVectors
                    ? 'bg-cyan-500/15 border-cyan-400/50 text-cyan-300'
                    : 'bg-slate-950 border-slate-700 text-slate-400'
                }`}
              >
                {showVectors ? '✓ Vectors' : 'Vectors'}
              </button>

              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => setOrbitPlaying((p) => !p)}
                  className="px-2.5 py-1.5 rounded-lg font-bold bg-slate-800 hover:bg-slate-700 text-white border border-slate-700 cursor-pointer"
                >
                  {orbitPlaying ? 'Pause' : 'Play'}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setOrbitPlaying(true);
                    resetOrbitMotion(vRatio);
                  }}
                  className="px-2.5 py-1.5 rounded-lg font-bold bg-cyan-500 hover:bg-cyan-400 text-slate-950 cursor-pointer"
                >
                  Launch / Reset
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* =====================================================================
          TAB 2: EARTH GRAVITY PROFILE g(r) — DEPTH vs. ALTITUDE EXPLORER
         ===================================================================== */}
      {activeTab === 'profile' && (
        <div className="p-4 sm:p-5 space-y-4">
          {/* Quick Location Presets & Binomial Toggle */}
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => setRRatio(0.0)}
                className="px-2.5 py-1.5 rounded-lg text-xs font-semibold bg-amber-500/15 border border-amber-500/40 text-amber-300 hover:bg-amber-500/25 cursor-pointer"
              >
                Earth&apos;s Core (r = 0)
              </button>
              <button
                type="button"
                onClick={() => setRRatio(0.5)}
                className="px-2.5 py-1.5 rounded-lg text-xs font-semibold bg-sky-500/15 border border-sky-500/40 text-sky-300 hover:bg-sky-500/25 cursor-pointer"
              >
                Half Depth (d = R/2)
              </button>
              <button
                type="button"
                onClick={() => setRRatio(1.0)}
                className="px-2.5 py-1.5 rounded-lg text-xs font-semibold bg-cyan-500/15 border border-cyan-500/40 text-cyan-300 hover:bg-cyan-500/25 cursor-pointer"
              >
                Surface Peak (r = R)
              </button>
              <button
                type="button"
                onClick={() => setRRatio(2.0)}
                className="px-2.5 py-1.5 rounded-lg text-xs font-semibold bg-indigo-500/15 border border-indigo-500/40 text-indigo-300 hover:bg-indigo-500/25 cursor-pointer"
              >
                Altitude (h = R)
              </button>
              <button
                type="button"
                onClick={() => {
                  setRRatio(1.5);
                  setShowBinomial(true);
                }}
                className="px-2.5 py-1.5 rounded-lg text-xs font-semibold bg-rose-500/15 border border-rose-500/40 text-rose-300 hover:bg-rose-500/25 cursor-pointer"
              >
                Binomial Trap (h = 0.5R)
              </button>
            </div>

            <button
              type="button"
              onClick={() => setShowBinomial((b) => !b)}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold border cursor-pointer ${
                showBinomial
                  ? 'bg-amber-500/15 border-amber-400/50 text-amber-300'
                  : 'bg-slate-900 border-slate-700 text-slate-400'
              }`}
            >
              {showBinomial ? '✓ Overlay Binomial Approx g(1 − 2h/R)' : 'Overlay Binomial Approx'}
            </button>
          </div>

          {/* Dual Canvas: Earth Interior + Live g(r) Curve */}
          <div ref={profWrapRef} className="w-full rounded-xl overflow-hidden border border-slate-800 bg-[#070c18]">
            <canvas ref={profCanvasRef} className="block w-full" aria-label="Earth gravity depth and altitude profile simulation" />
          </div>

          {/* Sliders */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 bg-slate-900/75 border border-slate-800 rounded-xl p-3.5 text-xs">
            <div>
              <div className="flex flex-wrap items-center justify-between gap-x-2 gap-y-0.5 mb-1.5">
                <span className="text-slate-200 font-semibold">Radial Probe Position (r / R_E)</span>
                <span className="font-mono font-bold text-cyan-300 whitespace-nowrap">
                  {rRatio.toFixed(2)} R_E ({profTelemetry.locationStr})
                </span>
              </div>
              <input
                type="range"
                aria-label="Radial Probe Position r over R_E"
                min={0}
                max={3.5}
                step={0.05}
                value={rRatio}
                onChange={(e) => setRRatio(Number(e.target.value))}
                className="w-full accent-cyan-400 cursor-pointer"
              />
            </div>

            <div>
              <div className="flex justify-between mb-1">
                <span className="text-slate-200 font-semibold">Probe Test Mass (m)</span>
                <span className="font-mono font-bold text-indigo-300">{probeMass} kg</span>
              </div>
              <input
                type="range"
                aria-label="Test Mass m"
                min={10}
                max={100}
                step={5}
                value={probeMass}
                onChange={(e) => setProbeMass(Number(e.target.value))}
                className="w-full accent-indigo-400 cursor-pointer"
              />
            </div>
          </div>

          {/* Live 5-Card Telemetry Strip */}
          <div className="grid grid-cols-2 sm:grid-cols-5 gap-2.5 text-xs">
            <div className="rounded-xl bg-slate-900/90 border border-slate-800 p-2.5">
              <div className="text-[10px] uppercase tracking-wider text-slate-400">Location</div>
              <div className="text-xs sm:text-sm font-mono font-bold text-white mt-0.5">
                {profTelemetry.locationStr}
              </div>
              <div className="text-[10px] text-slate-500">r = {Math.round(rRatio * R_EARTH_KM)} km</div>
            </div>

            <div className="rounded-xl bg-slate-900/90 border border-slate-800 p-2.5">
              <div className="text-[10px] uppercase tracking-wider text-slate-400">Exact Gravity g(r)</div>
              <div className="text-sm font-mono font-bold text-cyan-300 mt-0.5">
                {profTelemetry.exactG.toFixed(2)} m/s²
              </div>
              <div className="text-[10px] text-slate-500">Surface g₀ = 9.80 m/s²</div>
            </div>

            <div className="rounded-xl bg-slate-900/90 border border-slate-800 p-2.5">
              <div className="text-[10px] uppercase tracking-wider text-slate-400">Weight (W = mg)</div>
              <div className="text-sm font-mono font-bold text-emerald-300 mt-0.5">
                {profTelemetry.weightN.toFixed(1)} N
              </div>
              <div className="text-[10px] text-slate-500">Mass m = {probeMass} kg</div>
            </div>

            <div className="rounded-xl bg-slate-900/90 border border-slate-800 p-2.5">
              <div className="text-[10px] uppercase tracking-wider text-slate-400">Potential V(r)</div>
              <div className="text-sm font-mono font-bold text-indigo-300 mt-0.5">
                {profTelemetry.potMJ.toFixed(1)} MJ/kg
              </div>
              <div className="text-[10px] text-slate-500">Scalar field U / m</div>
            </div>

            <div className="rounded-xl bg-slate-900/90 border border-slate-800 p-2.5 col-span-2 sm:col-span-1">
              <div className="text-[10px] uppercase tracking-wider text-slate-400">Approximation Check</div>
              <div className="text-xs font-mono font-bold text-amber-300 mt-0.5">
                {profTelemetry.binomialNote}
              </div>
              <div className="text-[10px] text-slate-500">g(1 − 2h/R) valid h ≪ R</div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Class11GravitationSim;
