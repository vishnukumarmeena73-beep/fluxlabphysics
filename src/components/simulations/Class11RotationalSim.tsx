import React, { useEffect, useMemo, useRef, useState } from 'react';

type MainTab = 'equilibrium' | 'momentum';
type MomentumSubMode = 'conservation' | 'race';
type BodyId = 'ring' | 'hollowSphere' | 'disc' | 'solidSphere';

interface BodySpec {
  id: BodyId;
  name: string;
  shortName: string;
  factor: number; // k where I = k * M * R^2
  formulaLabel: string;
  color: string;
}

const NCERT_BODIES: Record<BodyId, BodySpec> = {
  ring: {
    id: 'ring',
    name: 'Thin Ring',
    shortName: 'Ring (MR²)',
    factor: 1.0,
    formulaLabel: 'I = MR²',
    color: '#22d3ee',
  },
  hollowSphere: {
    id: 'hollowSphere',
    name: 'Hollow Sphere',
    shortName: 'Hollow Sphere (⅔MR²)',
    factor: 2 / 3,
    formulaLabel: 'I = ⅔MR²',
    color: '#a78bfa',
  },
  disc: {
    id: 'disc',
    name: 'Solid Disc',
    shortName: 'Solid Disc (½MR²)',
    factor: 0.5,
    formulaLabel: 'I = ½MR²',
    color: '#38bdf8',
  },
  solidSphere: {
    id: 'solidSphere',
    name: 'Solid Sphere',
    shortName: 'Solid Sphere (⅖MR²)',
    factor: 0.4,
    formulaLabel: 'I = ⅖MR²',
    color: '#34d399',
  },
};

const G_ACCEL = 10.0; // m/s^2 for transparent NCERT-style torque & force mental checks
const F_ARM_X = 3.5; // m (right-side attachment point of angled pull F)
const MAX_TILT_RAD = (22 * Math.PI) / 180;

// Turntable Conservation constants
const TURNTABLE_I0 = 2.0; // kg*m^2
const SLIDER_MASS = 1.5; // kg each (two symmetric masses)
const CONSERVED_L = 16.0; // kg*m^2/s

// Rim Race constants
const RACE_MASS = 4.0; // kg
const RACE_RADIUS = 0.5; // m

function drawArrow(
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

export const Class11RotationalSim: React.FC = () => {
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia?.('(prefers-reduced-motion: reduce)');
    if (!mq) return;
    const sync = () => setPrefersReducedMotion(mq.matches);
    sync();
    mq.addEventListener?.('change', sync);
    return () => mq.removeEventListener?.('change', sync);
  }, []);

  const [activeTab, setActiveTab] = useState<MainTab>('equilibrium');

  // ===========================================================================
  // TAB 1 STATE: TORQUE, LEVER EQUILIBRIUM & CENTRE OF MASS
  // ===========================================================================
  const [m1, setM1] = useState<number>(4.0);
  const [x1, setX1] = useState<number>(-3.0);
  const [m2, setM2] = useState<number>(6.0);
  const [x2, setX2] = useState<number>(2.0);
  const [forceF, setForceF] = useState<number>(0);
  const [forceTheta, setForceTheta] = useState<number>(90);

  const eqCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const eqWrapRef = useRef<HTMLDivElement | null>(null);
  const eqPhysRef = useRef({ tiltRad: 0, omega: 0 });

  const eqTelemetry = useMemo(() => {
    const tauCCW = m1 * G_ACCEL * Math.abs(x1);
    const sinTheta = Math.sin((forceTheta * Math.PI) / 180);
    const rPerp = F_ARM_X * Math.abs(sinTheta);
    const tauF = forceF * rPerp;
    const tauCW = m2 * G_ACCEL * x2 + tauF;
    const netTorque = tauCCW - tauCW; // +CCW, -CW
    const totalMass = m1 + m2;
    const xCom = (m1 * x1 + m2 * x2) / totalMass;
    // Upward normal reaction at fulcrum balancing vertical downward weight + downward F component
    const normalForce = totalMass * G_ACCEL + forceF * Math.abs(sinTheta);
    const isBalanced = Math.abs(netTorque) < 0.35;
    return {
      tauCCW,
      tauCW,
      tauF,
      rPerp,
      netTorque,
      xCom,
      normalForce,
      isBalanced,
    };
  }, [m1, x1, m2, x2, forceF, forceTheta]);

  const eqLatestRef = useRef({
    m1,
    x1,
    m2,
    x2,
    forceF,
    forceTheta,
    eqTelemetry,
    prefersReducedMotion,
  });
  eqLatestRef.current = {
    m1,
    x1,
    m2,
    x2,
    forceF,
    forceTheta,
    eqTelemetry,
    prefersReducedMotion,
  };

  const applyEqPreset = (preset: 'balanced' | 'unbalanced' | 'angled' | 'asymmetric') => {
    eqPhysRef.current = { tiltRad: 0, omega: 0 };
    if (preset === 'balanced') {
      setM1(4.0);
      setX1(-3.0);
      setM2(6.0);
      setX2(2.0);
      setForceF(0);
      setForceTheta(90);
    } else if (preset === 'unbalanced') {
      setM1(3.0);
      setX1(-3.0);
      setM2(8.0);
      setX2(2.5);
      setForceF(0);
      setForceTheta(90);
    } else if (preset === 'angled') {
      setM1(4.0);
      setX1(-3.0);
      setM2(4.0);
      setX2(3.0);
      setForceF(40);
      setForceTheta(45);
    } else {
      setM1(2.0);
      setX1(-1.5);
      setM2(9.0);
      setX2(3.2);
      setForceF(0);
      setForceTheta(90);
    }
  };

  const autoBalanceBeam = () => {
    const sinT = Math.abs(Math.sin((forceTheta * Math.PI) / 180));
    const targetCW = m2 * G_ACCEL * x2 + forceF * F_ARM_X * sinT;
    // Try balancing via x1 within [-4.0, -0.5]
    const idealAbsX1 = targetCW / (m1 * G_ACCEL);
    if (idealAbsX1 >= 0.5 && idealAbsX1 <= 4.0) {
      setX1(-Number(idealAbsX1.toFixed(2)));
    } else {
      // Set x1 = -3.5 and solve exact m1 (or zero F if torque exceeds max counterweight capacity)
      const neededM1 = targetCW / (G_ACCEL * 3.5);
      if (neededM1 <= 10.0 && neededM1 >= 1.0) {
        setX1(-3.5);
        setM1(Number(neededM1.toFixed(2)));
      } else {
        setForceF(0);
        const exactAbsX1 = Math.min(4.0, Math.max(0.5, (m2 * x2) / m1));
        setX1(-Number(exactAbsX1.toFixed(2)));
        setM2(Number(((m1 * exactAbsX1) / x2).toFixed(2)));
      }
    }
    eqPhysRef.current = { tiltRad: 0, omega: 0 };
  };

  useEffect(() => {
    if (activeTab !== 'equilibrium') return;
    const canvas = eqCanvasRef.current;
    const wrap = eqWrapRef.current;
    if (!canvas || !wrap) return;

    let rafId = 0;
    let lastTs = performance.now();

    const drawEq = () => {
      const rect = wrap.getBoundingClientRect();
      const cssW = Math.max(300, Math.floor(rect.width));
      const isCompact = cssW < 520;
      const cssH = isCompact ? 310 : 340;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);

      if (canvas.width !== Math.floor(cssW * dpr) || canvas.height !== Math.floor(cssH * dpr)) {
        canvas.width = Math.floor(cssW * dpr);
        canvas.height = Math.floor(cssH * dpr);
        canvas.style.height = `${cssH}px`;
      }

      const ctx = canvas.getContext('2d');
      if (!ctx) return;

      const {
        m1: cM1,
        x1: cX1,
        m2: cM2,
        x2: cX2,
        forceF: cF,
        forceTheta: cTheta,
        eqTelemetry: tel,
      } = eqLatestRef.current;

      const phys = eqPhysRef.current;
      const tilt = phys.tiltRad;

      ctx.save();
      ctx.scale(dpr, dpr);
      ctx.fillStyle = '#070c18';
      ctx.fillRect(0, 0, cssW, cssH);

      // Subtle grid
      ctx.strokeStyle = 'rgba(30, 41, 59, 0.45)';
      ctx.lineWidth = 1;
      for (let gx = 0; gx < cssW; gx += 28) {
        ctx.beginPath();
        ctx.moveTo(gx, 0);
        ctx.lineTo(gx, cssH);
        ctx.stroke();
      }
      for (let gy = 0; gy < cssH; gy += 28) {
        ctx.beginPath();
        ctx.moveTo(0, gy);
        ctx.lineTo(cssW, gy);
        ctx.stroke();
      }

      const pivX = cssW / 2;
      const pivY = cssH * 0.56;
      const halfSpanPx = Math.min(cssW * 0.42, 290); // corresponds to 4.2 m
      const pxPerM = halfSpanPx / 4.2;

      // Ground line & mechanical safety stoppers
      const groundY = pivY + 94;
      ctx.strokeStyle = '#334155';
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.moveTo(20, groundY);
      ctx.lineTo(cssW - 20, groundY);
      ctx.stroke();

      // Mechanical stopper pegs at +/- 4.0m
      const stopLeftX = pivX - 3.9 * pxPerM;
      const stopRightX = pivX + 3.9 * pxPerM;
      for (const sx of [stopLeftX, stopRightX]) {
        ctx.fillStyle = '#1e293b';
        ctx.strokeStyle = '#475569';
        ctx.lineWidth = 1.2;
        ctx.fillRect(sx - 6, groundY - 22, 12, 22);
        ctx.strokeRect(sx - 6, groundY - 22, 12, 22);
      }

      // Fulcrum Triangle at Pivot O
      ctx.fillStyle = '#334155';
      ctx.strokeStyle = '#64748b';
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.moveTo(pivX, pivY + 4);
      ctx.lineTo(pivX - 20, groundY);
      ctx.lineTo(pivX + 20, groundY);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      // Upward Normal Force Arrow N from pivot
      const nLen = Math.min(54, Math.max(24, (tel.normalForce / 220) * 48));
      drawArrow(ctx, pivX, pivY - 8, pivX, pivY - 8 - nLen, '#34d399', 2.4);
      ctx.fillStyle = '#6ee7b7';
      ctx.font = '700 10px "JetBrains Mono", monospace';
      ctx.textAlign = 'center';
      ctx.fillText(`N = ${tel.normalForce.toFixed(0)} N`, pivX, pivY - 14 - nLen);

      // Transform beam local coordinates around pivot O (Note canvas y is down, CCW tilt is negative angle in canvas!)
      const canvasRot = -tilt;
      const toWorld = (xm: number, ymOffset = 0) => {
        const lx = xm * pxPerM;
        const ly = ymOffset;
        return {
          x: pivX + lx * Math.cos(canvasRot) - ly * Math.sin(canvasRot),
          y: pivY + lx * Math.sin(canvasRot) + ly * Math.cos(canvasRot),
        };
      };

      // Draw Beam Bar (-4.2m to +4.2m)
      ctx.save();
      ctx.translate(pivX, pivY);
      ctx.rotate(canvasRot);

      const barW = 8.4 * pxPerM;
      ctx.fillStyle = '#1e293b';
      ctx.strokeStyle = tel.isBalanced ? '#10b981' : '#64748b';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.roundRect(-barW / 2, -6, barW, 12, 5);
      ctx.fill();
      ctx.stroke();

      // Ruler tick marks every 1 m (-4 .. +4)
      ctx.fillStyle = '#94a3b8';
      ctx.font = '600 8.5px "JetBrains Mono", monospace';
      ctx.textAlign = 'center';
      for (let m = -4; m <= 4; m++) {
        const tx = m * pxPerM;
        ctx.strokeStyle = m === 0 ? '#22d3ee' : '#475569';
        ctx.lineWidth = 1.2;
        ctx.beginPath();
        ctx.moveTo(tx, -6);
        ctx.lineTo(tx, 6);
        ctx.stroke();
        if (m !== 0 && (!isCompact || Math.abs(m) % 2 === 0)) {
          ctx.fillText(`${m > 0 ? '+' : ''}${m}`, tx, 18);
        }
      }

      // Mass Blocks m1 (cyan) & m2 (rose/amber) resting cleanly on beam top (-6)
      const drawBlock = (xm: number, mass: number, fill: string, stroke: string, label: string) => {
        const bx = xm * pxPerM;
        const size = 18 + Math.sqrt(mass) * 6.5;
        ctx.fillStyle = fill;
        ctx.strokeStyle = stroke;
        ctx.lineWidth = 1.8;
        ctx.beginPath();
        ctx.roundRect(bx - size / 2, -6 - size, size, size, 5);
        ctx.fill();
        ctx.stroke();

        ctx.fillStyle = '#082f49';
        ctx.font = '800 9.5px "JetBrains Mono", monospace';
        ctx.textAlign = 'center';
        ctx.fillText(`${mass.toFixed(1)}`, bx, -6 - size / 2 + 3.5);
        ctx.fillStyle = '#e2e8f0';
        ctx.font = '700 9.5px Inter, system-ui, sans-serif';
        ctx.fillText(label, bx, -12 - size);
      };

      drawBlock(cX1, cM1, '#22d3ee', '#a5f3fc', `m₁ (${cX1.toFixed(1)}m)`);
      drawBlock(cX2, cM2, '#fbbf24', '#fef08a', `m₂ (+${cX2.toFixed(1)}m)`);

      // Center of Mass Diamond Marker X_cm along beam
      const comPx = tel.xCom * pxPerM;
      ctx.fillStyle = '#10b981';
      ctx.strokeStyle = '#ffffff';
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.moveTo(comPx, -10);
      ctx.lineTo(comPx + 6, 0);
      ctx.lineTo(comPx, 10);
      ctx.lineTo(comPx - 6, 0);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = '#6ee7b7';
      ctx.font = '800 9.5px "JetBrains Mono", monospace';
      ctx.fillText(`COM: ${tel.xCom >= 0 ? '+' : ''}${tel.xCom.toFixed(2)}m`, comPx, 31);

      ctx.restore();

      // World-space vertical gravity weight arrows m1*g and m2*g
      const p1 = toWorld(cX1, 6);
      const w1Len = Math.min(58, Math.max(18, (cM1 / 10) * 54));
      drawArrow(ctx, p1.x, p1.y, p1.x, p1.y + w1Len, '#22d3ee', 2.1);
      ctx.fillStyle = '#67e8f9';
      ctx.font = '700 9.5px "JetBrains Mono", monospace';
      ctx.textAlign = 'center';
      ctx.fillText(`${(cM1 * G_ACCEL).toFixed(0)} N`, p1.x, p1.y + w1Len + 11);

      const p2 = toWorld(cX2, 6);
      const w2Len = Math.min(58, Math.max(18, (cM2 / 10) * 54));
      drawArrow(ctx, p2.x, p2.y, p2.x, p2.y + w2Len, '#fbbf24', 2.1);
      ctx.fillStyle = '#fde047';
      ctx.fillText(`${(cM2 * G_ACCEL).toFixed(0)} N`, p2.x, p2.y + w2Len + 11);

      // Angled External Force F at r = +3.5m AND perpendicular lever arm r_perp = r sin(theta)
      if (cF > 0) {
        const pF = toWorld(F_ARM_X, 0);
        // Angle theta measured from inward left along beam toward downward pull:
        // Wait: at beam angle 0, force angle theta in [0..180] from beam (-left axis vs +right axis)
        // Direction of F pulling downward at angle theta relative to rotated beam x-axis:
        const dirAngle = canvasRot + (cTheta * Math.PI) / 180;
        const ux = Math.cos(dirAngle);
        const uy = Math.sin(dirAngle);
        const fLen = 30 + (cF / 80) * 44;

        // Extended dashed line of action backward & forward
        ctx.save();
        ctx.setLineDash([4, 4]);
        ctx.strokeStyle = 'rgba(251, 113, 133, 0.45)';
        ctx.lineWidth = 1.4;
        ctx.beginPath();
        ctx.moveTo(pF.x - ux * 240, pF.y - uy * 240);
        ctx.lineTo(pF.x + ux * 110, pF.y + uy * 110);
        ctx.stroke();
        ctx.restore();

        // Force arrow F
        drawArrow(ctx, pF.x, pF.y, pF.x + ux * fLen, pF.y + uy * fLen, '#fb7185', 2.6);
        ctx.fillStyle = '#fda4af';
        ctx.font = '800 10px "JetBrains Mono", monospace';
        ctx.textAlign = 'left';
        ctx.fillText(`F=${cF}N (${cTheta}°)`, pF.x + ux * (fLen + 6) - 18, pF.y + uy * (fLen + 12));

        // Perpendicular drop from Pivot O (pivX, pivY) onto line of action!
        const dxO = pivX - pF.x;
        const dyO = pivY - pF.y;
        const tProj = dxO * ux + dyO * uy;
        const footX = pF.x + tProj * ux;
        const footY = pF.y + tProj * uy;

        if (Math.hypot(footX - pivX, footY - pivY) > 4) {
          ctx.save();
          ctx.setLineDash([3, 3]);
          ctx.strokeStyle = '#34d399';
          ctx.lineWidth = 2;
          ctx.beginPath();
          ctx.moveTo(pivX, pivY);
          ctx.lineTo(footX, footY);
          ctx.stroke();
          ctx.restore();

          ctx.fillStyle = '#34d399';
          ctx.beginPath();
          ctx.arc(footX, footY, 3.5, 0, Math.PI * 2);
          ctx.fill();
          ctx.font = '700 9.5px "JetBrains Mono", monospace';
          ctx.textAlign = 'center';
          ctx.fillText(
            `r⊥ = r sinθ = ${tel.rPerp.toFixed(2)} m`,
            (pivX + footX) / 2,
            (pivY + footY) / 2 + 13,
          );
        }
      }

      // Status Pill top center
      ctx.fillStyle = tel.isBalanced ? 'rgba(6, 78, 59, 0.85)' : 'rgba(120, 53, 15, 0.85)';
      ctx.strokeStyle = tel.isBalanced ? '#34d399' : '#f59e0b';
      ctx.lineWidth = 1.2;
      const statusText = tel.isBalanced
        ? 'COMPLETE EQUILIBRIUM (ΣF = 0, Στ = 0) ✓'
        : `NET TORQUE: ${tel.netTorque > 0 ? `+${tel.netTorque.toFixed(1)} (CCW Tilt)` : `${tel.netTorque.toFixed(1)} (CW Tilt)`} N·m`;
      const pillW = Math.min(cssW - 24, 300);
      ctx.beginPath();
      ctx.roundRect(pivX - pillW / 2, 10, pillW, 24, 999);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = tel.isBalanced ? '#a7f3d0' : '#fde68a';
      ctx.font = '700 10px Inter, system-ui, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText(statusText, pivX, 25.5);

      ctx.restore();
    };

    const tick = (now: number) => {
      const dt = Math.min(0.04, Math.max(0.001, (now - lastTs) / 1000));
      lastTs = now;

      const { m1: cM1, x1: cX1, m2: cM2, x2: cX2, eqTelemetry: tel, prefersReducedMotion: rm } = eqLatestRef.current;
      const phys = eqPhysRef.current;

      if (tel.isBalanced) {
        if (rm) {
          phys.tiltRad = 0;
          phys.omega = 0;
        } else {
          phys.omega += (-8.5 * phys.tiltRad - 5.2 * phys.omega) * dt;
          phys.tiltRad += phys.omega * dt;
          if (Math.abs(phys.tiltRad) < 0.002 && Math.abs(phys.omega) < 0.01) {
            phys.tiltRad = 0;
            phys.omega = 0;
          }
        }
      } else if (rm) {
        phys.tiltRad = tel.netTorque > 0 ? MAX_TILT_RAD * 0.65 : -MAX_TILT_RAD * 0.65;
        phys.omega = 0;
      } else {
        const beamI = 25 + cM1 * cX1 * cX1 + cM2 * cX2 * cX2;
        const alpha = (tel.netTorque / beamI) * 0.55;
        phys.omega = (phys.omega + alpha * dt) * Math.exp(-1.6 * dt);
        phys.tiltRad += phys.omega * dt;
        if (phys.tiltRad > MAX_TILT_RAD) {
          phys.tiltRad = MAX_TILT_RAD;
          phys.omega = 0;
        } else if (phys.tiltRad < -MAX_TILT_RAD) {
          phys.tiltRad = -MAX_TILT_RAD;
          phys.omega = 0;
        }
      }

      drawEq();
      rafId = requestAnimationFrame(tick);
    };

    const ro = new ResizeObserver(drawEq);
    ro.observe(wrap);
    drawEq();
    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      ro.disconnect();
    };
  }, [activeTab]);

  // ===========================================================================
  // TAB 2 STATE: ANGULAR MOMENTUM CONSERVATION & FIXED-AXIS RIM RACE
  // ===========================================================================
  const [subMode, setSubMode] = useState<MomentumSubMode>('conservation');
  const [armRadius, setArmRadius] = useState<number>(1.0); // 0.25 .. 1.50 m
  const [consPlaying, setConsPlaying] = useState<boolean>(true);

  const [leftBody, setLeftBody] = useState<BodyId>('ring');
  const [rightBody, setRightBody] = useState<BodyId>('solidSphere');
  const [rimForce, setRimForce] = useState<number>(16); // N
  const [raceRunning, setRaceRunning] = useState<boolean>(true);
  const [raceReadout, setRaceReadout] = useState({ wL: 0, wR: 0, revL: 0, revR: 0 });

  const momCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const momWrapRef = useRef<HTMLDivElement | null>(null);
  const consAngleRef = useRef<number>(0);
  const racePhysRef = useRef({ thetaL: 0, omegaL: 0, thetaR: 0, omegaR: 0, uiAccum: 0 });

  const consTelemetry = useMemo(() => {
    const iTotal = TURNTABLE_I0 + 2 * SLIDER_MASS * armRadius * armRadius;
    const omega = CONSERVED_L / iTotal;
    const rpm = (omega * 60) / (2 * Math.PI);
    const kRot = (CONSERVED_L * CONSERVED_L) / (2 * iTotal);
    return { iTotal, omega, rpm, lConst: CONSERVED_L, kRot };
  }, [armRadius]);

  const momLatestRef = useRef({
    subMode,
    armRadius,
    consPlaying,
    consTelemetry,
    leftBody,
    rightBody,
    rimForce,
    raceRunning,
    prefersReducedMotion,
  });
  momLatestRef.current = {
    subMode,
    armRadius,
    consPlaying,
    consTelemetry,
    leftBody,
    rightBody,
    rimForce,
    raceRunning,
    prefersReducedMotion,
  };

  const resetRace = () => {
    racePhysRef.current = { thetaL: 0, omegaL: 0, thetaR: 0, omegaR: 0, uiAccum: 0 };
    setRaceReadout({ wL: 0, wR: 0, revL: 0, revR: 0 });
  };

  useEffect(() => {
    if (activeTab !== 'momentum') return;
    const canvas = momCanvasRef.current;
    const wrap = momWrapRef.current;
    if (!canvas || !wrap) return;

    let rafId = 0;
    let lastTs = performance.now();

    const drawMom = () => {
      const rect = wrap.getBoundingClientRect();
      const cssW = Math.max(290, Math.floor(rect.width));
      const cssH = cssW < 500 ? 300 : 330;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);

      if (canvas.width !== Math.floor(cssW * dpr) || canvas.height !== Math.floor(cssH * dpr)) {
        canvas.width = Math.floor(cssW * dpr);
        canvas.height = Math.floor(cssH * dpr);
        canvas.style.height = `${cssH}px`;
      }

      const ctx = canvas.getContext('2d');
      if (!ctx) return;

      const cur = momLatestRef.current;
      ctx.save();
      ctx.scale(dpr, dpr);
      ctx.fillStyle = '#070c18';
      ctx.fillRect(0, 0, cssW, cssH);

      // Subtle dot pattern
      ctx.fillStyle = 'rgba(51, 65, 85, 0.5)';
      for (let x = 14; x < cssW; x += 22) {
        for (let y = 14; y < cssH; y += 22) {
          ctx.fillRect(x, y, 1.4, 1.4);
        }
      }

      if (cur.subMode === 'conservation') {
        const cx = cssW / 2;
        const cy = cssH / 2 + 6;
        const maxR = Math.min(cssW, cssH) * 0.39;
        const angle = consAngleRef.current;

        // Outer turntable disc
        const discGrad = ctx.createRadialGradient(cx, cy, maxR * 0.1, cx, cy, maxR);
        discGrad.addColorStop(0, 'rgba(30, 41, 59, 0.95)');
        discGrad.addColorStop(1, 'rgba(15, 23, 42, 0.92)');
        ctx.fillStyle = discGrad;
        ctx.strokeStyle = '#334155';
        ctx.lineWidth = 2.2;
        ctx.beginPath();
        ctx.arc(cx, cy, maxR, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();

        // Concentric reference circles (r = 0.5m, 1.0m, 1.5m)
        for (const frac of [0.33, 0.67, 1.0]) {
          ctx.strokeStyle = 'rgba(148, 163, 184, 0.15)';
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.arc(cx, cy, maxR * frac * 0.9, 0, Math.PI * 2);
          ctx.stroke();
        }

        // Cross rail bar rotating with turntable
        ctx.save();
        ctx.translate(cx, cy);
        ctx.rotate(-angle); // CCW visual rotation

        // Cross spokes
        ctx.strokeStyle = 'rgba(71, 85, 105, 0.6)';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(0, -maxR);
        ctx.lineTo(0, maxR);
        ctx.stroke();

        // Main sliding track bar
        ctx.fillStyle = '#334155';
        ctx.strokeStyle = '#64748b';
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.roundRect(-maxR * 0.96, -5, maxR * 1.92, 10, 4);
        ctx.fill();
        ctx.stroke();

        // Sliding radial masses at +/- rPx
        const rPx = (cur.armRadius / 1.55) * (maxR * 0.88);
        for (const side of [-1, 1]) {
          const mx = side * rPx;
          // Velocity tangent vector (perpendicular to radial arm in CCW direction)
          const vLen = Math.min(46, Math.max(12, cur.consTelemetry.omega * cur.armRadius * 7.5));
          drawArrow(ctx, mx, 0, mx, -side * vLen, '#38bdf8', 2.2);

          // Mass puck
          ctx.fillStyle = '#22d3ee';
          ctx.strokeStyle = '#ecfeff';
          ctx.lineWidth = 2;
          ctx.shadowColor = '#22d3ee';
          ctx.shadowBlur = 10;
          ctx.beginPath();
          ctx.arc(mx, 0, 10.5, 0, Math.PI * 2);
          ctx.fill();
          ctx.stroke();
          ctx.shadowBlur = 0;

          ctx.fillStyle = '#082f49';
          ctx.font = '800 8.5px "JetBrains Mono", monospace';
          ctx.textAlign = 'center';
          ctx.fillText('m', mx, 3);
        }

        ctx.restore();

        // Center Axial Omega Vector dot (Out of page = CCW)
        ctx.fillStyle = '#0f172a';
        ctx.strokeStyle = '#34d399';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.arc(cx, cy, 12, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = '#34d399';
        ctx.beginPath();
        ctx.arc(cx, cy, 3.8, 0, Math.PI * 2);
        ctx.fill();

        // Top Header Pill
        ctx.fillStyle = 'rgba(6, 78, 59, 0.82)';
        ctx.strokeStyle = '#10b981';
        ctx.lineWidth = 1.2;
        const pW = Math.min(cssW - 24, 305);
        ctx.beginPath();
        ctx.roundRect(cx - pW / 2, 10, pW, 22, 999);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = '#a7f3d0';
        ctx.font = '700 10px Inter, system-ui, sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText(
          `τ_ext = 0 ⇒ L = ${CONSERVED_L.toFixed(1)} kg·m²/s LOCKED  •  r = ${cur.armRadius.toFixed(2)} m`,
          cx,
          24.5,
        );

        // Live Omega readout footer
        ctx.fillStyle = '#cbd5e1';
        ctx.font = '600 10px "JetBrains Mono", monospace';
        ctx.fillText(
          `ω = ${cur.consTelemetry.omega.toFixed(2)} rad/s (${cur.consTelemetry.rpm.toFixed(0)} rpm)  |  K_rot = ${cur.consTelemetry.kRot.toFixed(1)} J`,
          cx,
          cssH - 10,
        );
      } else {
        // SUB-MODE B: FIXED-AXIS RIM TORQUE RACE (Left vs Right NCERT Bodies)
        const specL = NCERT_BODIES[cur.leftBody];
        const specR = NCERT_BODIES[cur.rightBody];
        const rp = racePhysRef.current;

        const rPix = Math.min(cssW * 0.165, cssH * 0.27, 74);
        const cy = cssH * 0.48;
        const leftCx = cssW * 0.26;
        const rightCx = cssW * 0.74;

        const drawRotor = (cx: number, spec: BodySpec, theta: number, omega: number) => {
          const iVal = spec.factor * RACE_MASS * RACE_RADIUS * RACE_RADIUS;
          const kVal = Math.sqrt(spec.factor) * RACE_RADIUS;
          const alpha = (cur.rimForce * RACE_RADIUS) / iVal;

          // Card panel
          const cardW = Math.min(cssW * 0.44, 240);
          ctx.fillStyle = 'rgba(15, 23, 42, 0.75)';
          ctx.strokeStyle = '#1e293b';
          ctx.lineWidth = 1.2;
          ctx.beginPath();
          ctx.roundRect(cx - cardW / 2, 12, cardW, cssH - 24, 12);
          ctx.fill();
          ctx.stroke();

          ctx.fillStyle = spec.color;
          const isNarrow = cssW < 480;
          ctx.font = `800 ${isNarrow ? 9.5 : 11}px Inter, system-ui, sans-serif`;
          ctx.textAlign = 'center';
          ctx.fillText(isNarrow ? spec.shortName : `${spec.name} (${spec.formulaLabel})`, cx, 31);

          // Rotor visual by geometry
          ctx.save();
          ctx.translate(cx, cy);
          ctx.rotate(-theta);

          if (spec.id === 'ring') {
            ctx.strokeStyle = spec.color;
            ctx.lineWidth = 10;
            ctx.beginPath();
            ctx.arc(0, 0, rPix - 5, 0, Math.PI * 2);
            ctx.stroke();
            // Spokes for visible rotation tracking
            ctx.strokeStyle = 'rgba(148, 163, 184, 0.4)';
            ctx.lineWidth = 1.6;
            for (let k = 0; k < 4; k++) {
              const a = (k * Math.PI) / 2;
              ctx.beginPath();
              ctx.moveTo(0, 0);
              ctx.lineTo((rPix - 8) * Math.cos(a), (rPix - 8) * Math.sin(a));
              ctx.stroke();
            }
          } else if (spec.id === 'disc') {
            ctx.fillStyle = 'rgba(56, 189, 248, 0.22)';
            ctx.strokeStyle = spec.color;
            ctx.lineWidth = 3;
            ctx.beginPath();
            ctx.arc(0, 0, rPix, 0, Math.PI * 2);
            ctx.fill();
            ctx.stroke();
            ctx.strokeStyle = '#bae6fd';
            ctx.lineWidth = 2;
            ctx.beginPath();
            ctx.moveTo(-rPix + 4, 0);
            ctx.lineTo(rPix - 4, 0);
            ctx.moveTo(0, -rPix + 4);
            ctx.lineTo(0, rPix - 4);
            ctx.stroke();
          } else {
            // Hollow Sphere or Solid Sphere with shaded 3D highlight & rotating meridian marker
            const sphGrad = ctx.createRadialGradient(-rPix * 0.3, -rPix * 0.3, rPix * 0.1, 0, 0, rPix);
            if (spec.id === 'hollowSphere') {
              sphGrad.addColorStop(0, 'rgba(167, 139, 250, 0.28)');
              sphGrad.addColorStop(1, 'rgba(91, 33, 182, 0.45)');
              ctx.lineWidth = 5;
            } else {
              sphGrad.addColorStop(0, 'rgba(52, 211, 153, 0.55)');
              sphGrad.addColorStop(1, 'rgba(6, 78, 59, 0.85)');
              ctx.lineWidth = 2.6;
            }
            ctx.fillStyle = sphGrad;
            ctx.strokeStyle = spec.color;
            ctx.beginPath();
            ctx.arc(0, 0, rPix, 0, Math.PI * 2);
            ctx.fill();
            ctx.stroke();

            // Rotating radial stripe to show angular spin clearly
            ctx.strokeStyle = '#ffffff';
            ctx.lineWidth = 2.4;
            ctx.beginPath();
            ctx.moveTo(0, 0);
            ctx.lineTo(rPix - 4, 0);
            ctx.stroke();
          }

          ctx.restore();

          // Dashed Amber Radius of Gyration Circle K = sqrt(I/M)
          const kPx = Math.sqrt(spec.factor) * rPix;
          ctx.save();
          ctx.setLineDash([4, 3]);
          ctx.strokeStyle = '#fbbf24';
          ctx.lineWidth = 1.6;
          ctx.beginPath();
          ctx.arc(cx, cy, kPx, 0, Math.PI * 2);
          ctx.stroke();
          ctx.restore();

          // Central Axle pin
          ctx.fillStyle = '#0f172a';
          ctx.strokeStyle = '#e2e8f0';
          ctx.lineWidth = 1.6;
          ctx.beginPath();
          ctx.arc(cx, cy, 4.5, 0, Math.PI * 2);
          ctx.fill();
          ctx.stroke();

          // Tangential Rim Cord & Pulling Force Arrow at top rim (cx, cy - rPix)
          const pullLen = 18 + (cur.rimForce / 30) * 26;
          drawArrow(ctx, cx, cy - rPix, cx - pullLen, cy - rPix, '#fb7185', 2.2);
          ctx.fillStyle = '#fda4af';
          ctx.font = '700 8.5px "JetBrains Mono", monospace';
          ctx.textAlign = 'center';
          ctx.fillText(`F=${cur.rimForce}N`, cx - pullLen / 2, cy - rPix - 6);

          // Live Metrics under each rotor
          const rev = theta / (2 * Math.PI);
          ctx.fillStyle = '#e2e8f0';
          ctx.font = `700 ${isNarrow ? 8 : 9.5}px "JetBrains Mono", monospace`;
          ctx.fillText(
            isNarrow
              ? `I=${iVal.toFixed(2)} • K=${kVal.toFixed(2)}m`
              : `I = ${iVal.toFixed(2)} kg·m²  •  K = ${kVal.toFixed(2)} m`,
            cx,
            cy + rPix + 20,
          );
          ctx.fillStyle = spec.color;
          ctx.fillText(
            isNarrow
              ? `α=${alpha.toFixed(1)} | ω=${omega.toFixed(1)}`
              : `α = ${alpha.toFixed(1)} rad/s²  |  ω = ${omega.toFixed(1)} rad/s`,
            cx,
            cy + rPix + 35,
          );
          ctx.fillStyle = '#94a3b8';
          ctx.fillText(
            isNarrow
              ? `${rev.toFixed(1)} rev • ${(cur.rimForce * RACE_RADIUS * omega).toFixed(0)}W`
              : `Turns: ${rev.toFixed(1)} rev  •  P = ${(cur.rimForce * RACE_RADIUS * omega).toFixed(0)} W`,
            cx,
            cy + rPix + 50,
          );
        };

        drawRotor(leftCx, specL, rp.thetaL, rp.omegaL);
        drawRotor(rightCx, specR, rp.thetaR, rp.omegaR);

        // Radius of Gyration legend pill bottom center
        ctx.fillStyle = '#fbbf24';
        ctx.font = '700 9px "JetBrains Mono", monospace';
        ctx.textAlign = 'center';
        ctx.fillText('Dashed Amber Ring = Radius of Gyration K = √(I/M)', cssW / 2, cssH - 15);
      }

      ctx.restore();
    };

    const tick = (now: number) => {
      const dt = Math.min(0.05, Math.max(0.001, (now - lastTs) / 1000));
      lastTs = now;
      const cur = momLatestRef.current;

      if (cur.subMode === 'conservation') {
        if (cur.consPlaying && !cur.prefersReducedMotion) {
          consAngleRef.current = (consAngleRef.current + cur.consTelemetry.omega * dt) % (Math.PI * 200);
        }
      } else if (cur.raceRunning && !cur.prefersReducedMotion) {
        const rp = racePhysRef.current;
        const specL = NCERT_BODIES[cur.leftBody];
        const specR = NCERT_BODIES[cur.rightBody];
        const tau = cur.rimForce * RACE_RADIUS;
        const alphaL = tau / (specL.factor * RACE_MASS * RACE_RADIUS * RACE_RADIUS);
        const alphaR = tau / (specR.factor * RACE_MASS * RACE_RADIUS * RACE_RADIUS);

        // Cap visual omega neatly at 22 rad/s so spokes remain clearly readable
        rp.omegaL = Math.min(22, rp.omegaL + alphaL * dt * 0.45);
        rp.omegaR = Math.min(22, rp.omegaR + alphaR * dt * 0.45);
        rp.thetaL += rp.omegaL * dt;
        rp.thetaR += rp.omegaR * dt;

        rp.uiAccum += dt;
        if (rp.uiAccum > 0.1) {
          rp.uiAccum = 0;
          setRaceReadout({
            wL: rp.omegaL,
            wR: rp.omegaR,
            revL: rp.thetaL / (2 * Math.PI),
            revR: rp.thetaR / (2 * Math.PI),
          });
        }
      }

      drawMom();
      rafId = requestAnimationFrame(tick);
    };

    const ro = new ResizeObserver(drawMom);
    ro.observe(wrap);
    drawMom();
    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      ro.disconnect();
    };
  }, [activeTab, subMode]);

  // Helper bar fractions for Conservation Lab
  const iMaxRef = TURNTABLE_I0 + 2 * SLIDER_MASS * 1.5 * 1.5; // 8.75
  const wMaxRef = CONSERVED_L / (TURNTABLE_I0 + 2 * SLIDER_MASS * 0.25 * 0.25); // 7.31
  const kMaxRef = (CONSERVED_L * CONSERVED_L) / (2 * (TURNTABLE_I0 + 2 * SLIDER_MASS * 0.25 * 0.25)); // ~58.5

  return (
    <div className="my-4 rounded-2xl border border-slate-800 bg-[#0b1120] text-slate-100 shadow-2xl overflow-hidden">
      {/* Studio Top Bar */}
      <div className="px-4 sm:px-6 py-3.5 border-b border-slate-800 bg-slate-950/75 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-3">
        <div>
          <div className="flex items-center gap-2">
            <span className="h-2.5 w-2.5 shrink-0 rounded-full bg-cyan-400 shadow-[0_0_8px_rgba(34,211,238,0.9)]" />
            <h4 className="text-sm sm:text-base font-bold !text-white tracking-tight">
              Torque, Moment of Inertia &amp; Angular Momentum Studio
            </h4>
          </div>
          <p className="text-[11px] text-slate-400 mt-0.5">
            Class XI NCERT Ch 6 • Principle of Moments, COM Crosshair, L = Iω Spin-Up &amp; τ = Iα Rim Race
          </p>
        </div>

        {/* 2-Tab Switcher */}
        <div className="inline-flex rounded-xl bg-slate-900 p-1 border border-slate-800 text-xs font-semibold shrink-0">
          <button
            type="button"
            onClick={() => setActiveTab('equilibrium')}
            className={`px-3 py-1.5 rounded-lg transition-all cursor-pointer ${
              activeTab === 'equilibrium'
                ? 'bg-cyan-500 text-slate-950 font-bold shadow-sm'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            Torque &amp; Equilibrium
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('momentum')}
            className={`px-3 py-1.5 rounded-lg transition-all cursor-pointer ${
              activeTab === 'momentum'
                ? 'bg-emerald-400 text-slate-950 font-bold shadow-sm'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            L = Iω &amp; Spin-Up Lab
          </button>
        </div>
      </div>

      {/* =====================================================================
          TAB 1: TORQUE, LEVER EQUILIBRIUM & CENTRE OF MASS
         ===================================================================== */}
      {activeTab === 'equilibrium' && (
        <div className="p-4 sm:p-5 space-y-4">
          {/* Presets + Action Row */}
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => applyEqPreset('balanced')}
                className="px-2.5 py-1.5 rounded-lg text-xs font-semibold bg-emerald-500/15 border border-emerald-500/40 text-emerald-300 hover:bg-emerald-500/25 transition-colors cursor-pointer"
              >
                Balanced Moments
              </button>
              <button
                type="button"
                onClick={() => applyEqPreset('unbalanced')}
                className="px-2.5 py-1.5 rounded-lg text-xs font-semibold bg-amber-500/15 border border-amber-500/40 text-amber-300 hover:bg-amber-500/25 transition-colors cursor-pointer"
              >
                Unbalanced Tilt
              </button>
              <button
                type="button"
                onClick={() => applyEqPreset('angled')}
                className="px-2.5 py-1.5 rounded-lg text-xs font-semibold bg-rose-500/15 border border-rose-500/40 text-rose-300 hover:bg-rose-500/25 transition-colors cursor-pointer"
              >
                Angled Force (r sin θ)
              </button>
              <button
                type="button"
                onClick={() => applyEqPreset('asymmetric')}
                className="px-2.5 py-1.5 rounded-lg text-xs font-semibold bg-indigo-500/15 border border-indigo-500/40 text-indigo-300 hover:bg-indigo-500/25 transition-colors cursor-pointer"
              >
                Asymmetric COM Shift
              </button>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={autoBalanceBeam}
                className="px-3 py-1.5 rounded-lg text-xs font-bold bg-cyan-500 hover:bg-cyan-400 text-slate-950 transition-colors cursor-pointer"
              >
                Auto-Balance Beam
              </button>
              <button
                type="button"
                onClick={() => applyEqPreset('balanced')}
                className="px-2.5 py-1.5 rounded-lg text-xs font-semibold border border-slate-700 bg-slate-900 hover:bg-slate-800 text-slate-300 transition-colors cursor-pointer"
              >
                Reset
              </button>
            </div>
          </div>

          {/* Canvas */}
          <div ref={eqWrapRef} className="w-full rounded-xl overflow-hidden border border-slate-800 bg-[#070c18]">
            <canvas ref={eqCanvasRef} className="block w-full" aria-label="Interactive beam torque, equilibrium and center of mass simulation" />
          </div>

          {/* Sliders */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 bg-slate-900/75 border border-slate-800 rounded-xl p-3.5">
            <div>
              <div className="flex justify-between text-xs mb-1">
                <span className="text-slate-300 font-medium">Left Mass (m₁)</span>
                <span className="font-mono font-bold text-cyan-300">{m1.toFixed(1)} kg</span>
              </div>
              <input
                type="range"
                aria-label="Left Mass m1"
                min={1}
                max={10}
                step={0.5}
                value={m1}
                onChange={(e) => setM1(Number(e.target.value))}
                className="w-full accent-cyan-400 cursor-pointer"
              />
            </div>

            <div>
              <div className="flex justify-between text-xs mb-1">
                <span className="text-slate-300 font-medium">Left Arm (x₁)</span>
                <span className="font-mono font-bold text-cyan-300">{x1.toFixed(2)} m</span>
              </div>
              <input
                type="range"
                aria-label="Left Arm Position x1"
                min={-4.0}
                max={-0.5}
                step={0.1}
                value={x1}
                onChange={(e) => setX1(Number(e.target.value))}
                className="w-full accent-cyan-400 cursor-pointer"
              />
            </div>

            <div>
              <div className="flex justify-between text-xs mb-1">
                <span className="text-slate-300 font-medium">Right Mass (m₂)</span>
                <span className="font-mono font-bold text-amber-300">{m2.toFixed(1)} kg</span>
              </div>
              <input
                type="range"
                aria-label="Right Mass m2"
                min={1}
                max={10}
                step={0.5}
                value={m2}
                onChange={(e) => setM2(Number(e.target.value))}
                className="w-full accent-amber-400 cursor-pointer"
              />
            </div>

            <div>
              <div className="flex justify-between text-xs mb-1">
                <span className="text-slate-300 font-medium">Right Arm (x₂)</span>
                <span className="font-mono font-bold text-amber-300">+{x2.toFixed(2)} m</span>
              </div>
              <input
                type="range"
                aria-label="Right Arm Position x2"
                min={0.5}
                max={4.0}
                step={0.1}
                value={x2}
                onChange={(e) => setX2(Number(e.target.value))}
                className="w-full accent-amber-400 cursor-pointer"
              />
            </div>

            <div>
              <div className="flex justify-between text-xs mb-1">
                <span className="text-slate-300 font-medium">External Pull (F @ +3.5m)</span>
                <span className="font-mono font-bold text-rose-300">{forceF} N</span>
              </div>
              <input
                type="range"
                aria-label="Applied Pulling Force F"
                min={0}
                max={80}
                step={5}
                value={forceF}
                onChange={(e) => setForceF(Number(e.target.value))}
                className="w-full accent-rose-400 cursor-pointer"
              />
            </div>

            <div>
              <div className="flex justify-between text-xs mb-1">
                <span className="text-slate-300 font-medium">Force Angle (θ)</span>
                <span className="font-mono font-bold text-emerald-300">{forceTheta}° (r⊥ = {eqTelemetry.rPerp.toFixed(2)}m)</span>
              </div>
              <input
                type="range"
                aria-label="Force Angle theta"
                min={0}
                max={180}
                step={5}
                value={forceTheta}
                onChange={(e) => setForceTheta(Number(e.target.value))}
                className="w-full accent-emerald-400 cursor-pointer"
              />
            </div>
          </div>

          {/* Live 5-Card Telemetry Strip */}
          <div className="grid grid-cols-2 sm:grid-cols-5 gap-2.5 text-xs">
            <div className="rounded-xl bg-slate-900/90 border border-slate-800 p-2.5">
              <div className="text-[10px] uppercase tracking-wider text-slate-400">CCW Torque (τ_CCW)</div>
              <div className="text-sm font-mono font-bold text-cyan-300 mt-0.5">
                +{eqTelemetry.tauCCW.toFixed(1)} N·m
              </div>
              <div className="text-[10px] text-slate-500">m₁g·|x₁| (g = 10)</div>
            </div>

            <div className="rounded-xl bg-slate-900/90 border border-slate-800 p-2.5">
              <div className="text-[10px] uppercase tracking-wider text-slate-400">CW Torque (τ_CW)</div>
              <div className="text-sm font-mono font-bold text-amber-300 mt-0.5">
                −{eqTelemetry.tauCW.toFixed(1)} N·m
              </div>
              <div className="text-[10px] text-slate-500">m₂g·x₂ + F·r⊥</div>
            </div>

            <div className="rounded-xl bg-slate-900/90 border border-slate-800 p-2.5">
              <div className="text-[10px] uppercase tracking-wider text-slate-400">Net Torque (Στ)</div>
              <div
                className={`text-sm font-mono font-bold mt-0.5 ${
                  eqTelemetry.isBalanced ? 'text-emerald-300' : 'text-rose-300'
                }`}
              >
                {eqTelemetry.netTorque >= 0 ? '+' : ''}
                {eqTelemetry.netTorque.toFixed(1)} N·m
              </div>
              <div className="text-[10px] text-slate-500">
                {eqTelemetry.isBalanced ? 'Στ = 0 Balanced' : eqTelemetry.netTorque > 0 ? 'Turns CCW' : 'Turns CW'}
              </div>
            </div>

            <div className="rounded-xl bg-slate-900/90 border border-slate-800 p-2.5">
              <div className="text-[10px] uppercase tracking-wider text-slate-400">Pivot Normal N</div>
              <div className="text-sm font-mono font-bold text-emerald-300 mt-0.5">
                {eqTelemetry.normalForce.toFixed(1)} N
              </div>
              <div className="text-[10px] text-slate-500">ΣF_y = 0 Upward</div>
            </div>

            <div className="rounded-xl bg-slate-900/90 border border-slate-800 p-2.5 col-span-2 sm:col-span-1">
              <div className="text-[10px] uppercase tracking-wider text-slate-400">System COM (X_cm)</div>
              <div className="text-sm font-mono font-bold text-white mt-0.5">
                {eqTelemetry.xCom >= 0 ? '+' : ''}
                {eqTelemetry.xCom.toFixed(2)} m
              </div>
              <div className="text-[10px] text-slate-500">
                {Math.abs(eqTelemetry.xCom) < 0.05 ? 'At Pivot O' : eqTelemetry.xCom < 0 ? 'Left of Pivot' : 'Right of Pivot'}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* =====================================================================
          TAB 2: ANGULAR MOMENTUM CONSERVATION (L = Iw) & FIXED-AXIS SPIN-UP RACE
         ===================================================================== */}
      {activeTab === 'momentum' && (
        <div className="p-4 sm:p-5 space-y-4">
          {/* Sub-Mode Toggle Bar */}
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="inline-flex rounded-xl bg-slate-900 p-1 border border-slate-800 text-xs font-semibold">
              <button
                type="button"
                onClick={() => setSubMode('conservation')}
                className={`px-3 py-1.5 rounded-lg transition-all cursor-pointer ${
                  subMode === 'conservation'
                    ? 'bg-emerald-500 text-slate-950 font-bold'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                A: Conservation Lab (L = Iω)
              </button>
              <button
                type="button"
                onClick={() => setSubMode('race')}
                className={`px-3 py-1.5 rounded-lg transition-all cursor-pointer ${
                  subMode === 'race'
                    ? 'bg-cyan-500 text-slate-950 font-bold'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                B: Fixed-Axis Rim Torque Race (τ = Iα)
              </button>
            </div>

            {subMode === 'conservation' ? (
              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => setArmRadius(0.3)}
                  className="px-2.5 py-1.5 rounded-lg text-xs font-semibold bg-cyan-500/15 border border-cyan-500/40 text-cyan-300 hover:bg-cyan-500/25 transition-colors cursor-pointer"
                >
                  Pull Arms In (r = 0.30 m)
                </button>
                <button
                  type="button"
                  onClick={() => setArmRadius(1.4)}
                  className="px-2.5 py-1.5 rounded-lg text-xs font-semibold bg-indigo-500/15 border border-indigo-500/40 text-indigo-300 hover:bg-indigo-500/25 transition-colors cursor-pointer"
                >
                  Extend Arms Out (r = 1.40 m)
                </button>
                <button
                  type="button"
                  onClick={() => setConsPlaying((p) => !p)}
                  className="px-2.5 py-1.5 rounded-lg text-xs font-semibold bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 cursor-pointer"
                >
                  {consPlaying ? 'Pause' : 'Play'}
                </button>
              </div>
            ) : (
              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => setRaceRunning((p) => !p)}
                  className="px-3 py-1.5 rounded-lg text-xs font-bold bg-cyan-500 hover:bg-cyan-400 text-slate-950 transition-colors cursor-pointer"
                >
                  {raceRunning ? 'Pause Torque' : 'Apply Rim Torque'}
                </button>
                <button
                  type="button"
                  onClick={resetRace}
                  className="px-2.5 py-1.5 rounded-lg text-xs font-semibold bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 cursor-pointer"
                >
                  Reset Race
                </button>
              </div>
            )}
          </div>

          {subMode === 'conservation' ? (
            <>
              {/* Canvas + Synchronized Live Bar Meters */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-stretch">
                <div
                  ref={momWrapRef}
                  className="lg:col-span-7 rounded-xl overflow-hidden border border-slate-800 bg-[#070c18]"
                >
                  <canvas ref={momCanvasRef} className="block w-full" aria-label="Rotating turntable conservation of angular momentum simulation" />
                </div>

                <div className="lg:col-span-5 rounded-xl border border-slate-800 bg-slate-900/75 p-4 flex flex-col justify-between gap-3">
                  <div className="space-y-3">
                    <div className="text-xs font-bold uppercase tracking-wider text-slate-300">
                      Live Conservation Meters (τ_ext = 0)
                    </div>

                    {/* I bar */}
                    <div>
                      <div className="flex justify-between text-xs mb-1">
                        <span className="text-slate-300 font-medium">Moment of Inertia (I = I₀ + 2mr²)</span>
                        <span className="font-mono font-bold text-indigo-300">
                          {consTelemetry.iTotal.toFixed(2)} kg·m²
                        </span>
                      </div>
                      <div className="h-2.5 rounded-full bg-slate-800 overflow-hidden">
                        <div
                          className="h-full rounded-full bg-indigo-400 transition-all duration-150"
                          style={{ width: `${Math.min(100, (consTelemetry.iTotal / iMaxRef) * 100)}%` }}
                        />
                      </div>
                    </div>

                    {/* omega bar */}
                    <div>
                      <div className="flex justify-between text-xs mb-1">
                        <span className="text-slate-300 font-medium">Angular Speed (ω = L / I)</span>
                        <span className="font-mono font-bold text-cyan-300">
                          {consTelemetry.omega.toFixed(2)} rad/s ({consTelemetry.rpm.toFixed(0)} rpm)
                        </span>
                      </div>
                      <div className="h-2.5 rounded-full bg-slate-800 overflow-hidden">
                        <div
                          className="h-full rounded-full bg-cyan-400 transition-all duration-150"
                          style={{ width: `${Math.min(100, (consTelemetry.omega / wMaxRef) * 100)}%` }}
                        />
                      </div>
                    </div>

                    {/* L LOCKED bar */}
                    <div>
                      <div className="flex justify-between text-xs mb-1">
                        <span className="text-slate-300 font-medium">Angular Momentum (L = Iω)</span>
                        <span className="font-mono font-bold text-emerald-300">
                          {consTelemetry.lConst.toFixed(2)} kg·m²/s (LOCKED ✓)
                        </span>
                      </div>
                      <div className="h-2.5 rounded-full bg-slate-800 overflow-hidden">
                        <div className="h-full rounded-full bg-emerald-400 w-[72%]" />
                      </div>
                    </div>

                    {/* K_rot bar */}
                    <div>
                      <div className="flex justify-between text-xs mb-1">
                        <span className="text-slate-300 font-medium">Rotational KE (K_rot = L² / 2I)</span>
                        <span className="font-mono font-bold text-amber-300">
                          {consTelemetry.kRot.toFixed(1)} J
                        </span>
                      </div>
                      <div className="h-2.5 rounded-full bg-slate-800 overflow-hidden">
                        <div
                          className="h-full rounded-full bg-amber-400 transition-all duration-150"
                          style={{ width: `${Math.min(100, (consTelemetry.kRot / kMaxRef) * 100)}%` }}
                        />
                      </div>
                    </div>
                  </div>

                  {/* Physics Explanation Note */}
                  <div className="rounded-lg bg-amber-500/10 border border-amber-500/30 p-2.5 text-[11px] text-amber-200 leading-relaxed">
                    <strong>Note:</strong> Pulling masses inward reduces <em>I</em> and surges ω upward at constant <em>L</em>.{' '}
                    <strong>Extra KE = positive internal work pulling masses inward!</strong>
                  </div>
                </div>
              </div>

              {/* Radial Distance Slider */}
              <div className="rounded-xl bg-slate-900/75 border border-slate-800 p-3.5">
                <div className="flex justify-between text-xs mb-1.5">
                  <span className="text-slate-200 font-semibold">
                    Live Slider Mass Radial Position (r)
                  </span>
                  <span className="font-mono font-bold text-emerald-300">
                    r = {armRadius.toFixed(2)} m
                  </span>
                </div>
                <input
                  type="range"
                  aria-label="Slider Mass Radial Distance r"
                  min={0.25}
                  max={1.5}
                  step={0.05}
                  value={armRadius}
                  onChange={(e) => setArmRadius(Number(e.target.value))}
                  className="w-full accent-emerald-400 cursor-pointer"
                />
                <div className="flex justify-between text-[10px] text-slate-500 mt-1">
                  <span>0.25 m (Tucked Tight — Rapid Spin!)</span>
                  <span>1.50 m (Extended Out — Slow Spin)</span>
                </div>
              </div>
            </>
          ) : (
            <>
              {/* Rim Torque Race Canvas */}
              <div ref={momWrapRef} className="w-full rounded-xl overflow-hidden border border-slate-800 bg-[#070c18]">
                <canvas ref={momCanvasRef} className="block w-full" aria-label="Side by side fixed-axis rim torque race comparing NCERT rigid bodies" />
              </div>

              {/* Selectors + Rim Force Slider */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 bg-slate-900/75 border border-slate-800 rounded-xl p-3.5 text-xs">
                <div>
                  <label htmlFor="rot-left-body" className="block text-slate-300 font-semibold mb-1.5">
                    Left Rotor Body (M = 4 kg, R = 0.5 m)
                  </label>
                  <select
                    id="rot-left-body"
                    value={leftBody}
                    onChange={(e) => {
                      setLeftBody(e.target.value as BodyId);
                      resetRace();
                    }}
                    className="w-full rounded-lg bg-slate-950 border border-slate-700 px-2.5 py-2 text-slate-100 font-semibold cursor-pointer"
                  >
                    {(Object.values(NCERT_BODIES) as BodySpec[]).map((b) => (
                      <option key={b.id} value={b.id}>
                        {b.shortName}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label htmlFor="rot-right-body" className="block text-slate-300 font-semibold mb-1.5">
                    Right Rotor Body (M = 4 kg, R = 0.5 m)
                  </label>
                  <select
                    id="rot-right-body"
                    value={rightBody}
                    onChange={(e) => {
                      setRightBody(e.target.value as BodyId);
                      resetRace();
                    }}
                    className="w-full rounded-lg bg-slate-950 border border-slate-700 px-2.5 py-2 text-slate-100 font-semibold cursor-pointer"
                  >
                    {(Object.values(NCERT_BODIES) as BodySpec[]).map((b) => (
                      <option key={b.id} value={b.id}>
                        {b.shortName}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <div className="flex justify-between mb-1.5">
                    <span className="text-slate-300 font-semibold">Tangential Rim Force (F)</span>
                    <span className="font-mono font-bold text-rose-300">
                      {rimForce} N (τ = {(rimForce * RACE_RADIUS).toFixed(1)} N·m)
                    </span>
                  </div>
                  <input
                    type="range"
                    aria-label="Tangential Rim Force F"
                    min={5}
                    max={30}
                    step={1}
                    value={rimForce}
                    onChange={(e) => setRimForce(Number(e.target.value))}
                    className="w-full accent-rose-400 cursor-pointer"
                  />
                  <div className="text-[10px] text-slate-500 mt-1">
                    ω_L: {raceReadout.wL.toFixed(1)} ({raceReadout.revL.toFixed(1)} rev) | ω_R: {raceReadout.wR.toFixed(1)} ({raceReadout.revR.toFixed(1)} rev)
                  </div>
                </div>
              </div>
            </>
          )}
        </div>
      )}
    </div>
  );
};

export default Class11RotationalSim;
