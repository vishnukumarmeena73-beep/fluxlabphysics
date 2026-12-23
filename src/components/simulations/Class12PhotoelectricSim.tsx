import React, { useEffect, useMemo, useRef, useState } from 'react';

interface MetalSpec {
  id: 'cesium' | 'sodium' | 'zinc';
  name: string;
  symbol: string;
  phi0: number; // eV
  plateFill: string;
  plateStroke: string;
  note: string;
}

// Planck's constant in eV*s scaled for 10^15 Hz frequency units (h_eV_s * 1e15)
const H_EV_PETA = 4.1356677;
// hc in eV*nm
const HC_EV_NM = 1239.842;

const METALS: Record<MetalSpec['id'], MetalSpec> = {
  cesium: {
    id: 'cesium',
    name: 'Caesium (Cs)',
    symbol: 'Cs',
    phi0: 2.14,
    plateFill: '#fde047',
    plateStroke: '#eab308',
    note: 'Lowest work function alkali metal (sensitive to visible light)',
  },
  sodium: {
    id: 'sodium',
    name: 'Sodium (Na)',
    symbol: 'Na',
    phi0: 2.75,
    plateFill: '#cbd5e1',
    plateStroke: '#94a3b8',
    note: 'Responds to blue / violet & UV light',
  },
  zinc: {
    id: 'zinc',
    name: 'Zinc (Zn)',
    symbol: 'Zn',
    phi0: 4.30,
    plateFill: '#93c5fd',
    plateStroke: '#38bdf8',
    note: 'Classic Hallwachs metal — requires deep UV radiation',
  },
};

function wavelengthFromFreq(freqPetaHz: number): number {
  return 299.792458 / Math.max(0.01, freqPetaHz);
}

/**
 * Convert wavelength (nm) into spectral hex/RGB color + band label
 */
function spectralAppearance(wavelengthNm: number): {
  rgb: string;
  hex: string;
  band: 'UV' | 'Violet' | 'Blue' | 'Cyan' | 'Green' | 'Yellow' | 'Orange' | 'Red' | 'IR';
} {
  if (wavelengthNm < 380) {
    return { rgb: '192, 132, 252', hex: '#c084fc', band: 'UV' };
  }
  if (wavelengthNm > 750) {
    return { rgb: '248, 113, 113', hex: '#f87171', band: 'IR' };
  }
  let r = 0;
  let g = 0;
  let b = 0;
  let band: 'Violet' | 'Blue' | 'Cyan' | 'Green' | 'Yellow' | 'Orange' | 'Red' = 'Green';

  if (wavelengthNm < 440) {
    r = -(wavelengthNm - 440) / (440 - 380);
    g = 0;
    b = 1;
    band = 'Violet';
  } else if (wavelengthNm < 490) {
    r = 0;
    g = (wavelengthNm - 440) / (490 - 440);
    b = 1;
    band = wavelengthNm < 475 ? 'Blue' : 'Cyan';
  } else if (wavelengthNm < 510) {
    r = 0;
    g = 1;
    b = -(wavelengthNm - 510) / (510 - 490);
    band = 'Cyan';
  } else if (wavelengthNm < 580) {
    r = (wavelengthNm - 510) / (580 - 510);
    g = 1;
    b = 0;
    band = wavelengthNm < 560 ? 'Green' : 'Yellow';
  } else if (wavelengthNm < 645) {
    r = 1;
    g = -(wavelengthNm - 645) / (645 - 580);
    b = 0;
    band = wavelengthNm < 610 ? 'Orange' : 'Red';
  } else {
    r = 1;
    g = 0;
    b = 0;
    band = 'Red';
  }

  const R = Math.round(Math.min(255, Math.max(40, r * 245)));
  const G = Math.round(Math.min(255, Math.max(40, g * 245)));
  const B = Math.round(Math.min(255, Math.max(40, b * 245)));
  const hex = `#${R.toString(16).padStart(2, '0')}${G.toString(16).padStart(2, '0')}${B.toString(16).padStart(2, '0')}`;
  return { rgb: `${R}, ${G}, ${B}`, hex, band };
}

/**
 * Computes NCERT photocurrent characteristic I (uA)
 */
function computePhotocurrent(
  hNu: number,
  phi0: number,
  intensityPct: number,
  voltage: number
): { current: number; iSat: number; kMax: number; v0: number; emitting: boolean } {
  const kMax = Math.max(0, hNu - phi0);
  const emitting = hNu - phi0 > 0.005;
  const v0 = emitting ? kMax : 0;
  const iSat = intensityPct * 0.8; // 80 uA at 100% intensity

  if (!emitting || voltage <= -v0) {
    return { current: 0, iSat, kMax, v0, emitting };
  }

  const excessV = voltage + v0;
  // Characteristic voltage scale ensuring realistic shoulder from -V0 through V=0 to saturation near +1.5V
  const scale = 0.55 * v0 + 0.35;
  const current = iSat * (1 - Math.exp(-excessV / scale));
  return { current, iSat, kMax, v0, emitting };
}

interface PhotonParticle {
  t: number; // 0 (entry) -> 1 (strikes emitter)
  speed: number;
  offsetY: number;
  phase: number;
  hitProcessed: boolean;
}

interface ElectronParticle {
  nx: number; // 0 (emitter C) -> 1 (collector A)
  ny: number; // 0.14 -> 0.86 inside chamber
  vx: number; // in normalized units / sec
  vy: number;
  kInit: number; // eV
  returning: boolean;
  alpha: number;
}

export interface Class12PhotoelectricSimProps {
  /** When true (inside the collapsible drawer), hide the duplicate inner studio heading. */
  hideHeader?: boolean;
}

export const Class12PhotoelectricSim: React.FC<Class12PhotoelectricSimProps> = ({
  hideHeader = false,
}) => {
  const [metalId, setMetalId] = useState<MetalSpec['id']>('cesium');
  const [freqPeta, setFreqPeta] = useState<number>(1.0); // 0.30 to 1.50 (x10^15 Hz)
  const [intensity, setIntensity] = useState<number>(70); // 10 to 100%
  const [voltage, setVoltage] = useState<number>(1.5); // -4.5 to +4.5 V
  const [isPlaying, setIsPlaying] = useState<boolean>(true);
  const [reducedMotion, setReducedMotion] = useState<boolean>(false);

  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);

  const particlesRef = useRef<{
    photons: PhotonParticle[];
    electrons: ElectronParticle[];
    spawnAccum: number;
    time: number;
  }>({
    photons: [
      { t: 0.15, speed: 0.72, offsetY: -18, phase: 0.2, hitProcessed: false },
      { t: 0.45, speed: 0.72, offsetY: 6, phase: 1.6, hitProcessed: false },
      { t: 0.76, speed: 0.72, offsetY: 22, phase: 3.1, hitProcessed: false },
    ],
    electrons: [],
    spawnAccum: 0,
    time: 0,
  });

  const metal = METALS[metalId];

  const telemetry = useMemo(() => {
    const hNu = H_EV_PETA * freqPeta;
    const nu0 = metal.phi0 / H_EV_PETA;
    const wavelengthNm = wavelengthFromFreq(freqPeta);
    const lambda0Nm = HC_EV_NM / metal.phi0;
    const spectrum = spectralAppearance(wavelengthNm);
    const { current, iSat, kMax, v0, emitting } = computePhotocurrent(
      hNu,
      metal.phi0,
      intensity,
      voltage
    );
    return {
      hNu,
      nu0,
      wavelengthNm,
      lambda0Nm,
      spectrum,
      current,
      iSat,
      kMax,
      v0,
      emitting,
    };
  }, [freqPeta, intensity, metal.phi0, voltage]);

  const physicsRef = useRef({
    metal,
    freqPeta,
    intensity,
    voltage,
    isPlaying,
    reducedMotion,
    telemetry,
  });

  physicsRef.current = {
    metal,
    freqPeta,
    intensity,
    voltage,
    isPlaying,
    reducedMotion,
    telemetry,
  };

  useEffect(() => {
    const mq = window.matchMedia?.('(prefers-reduced-motion: reduce)');
    if (!mq) return;
    const update = () => setReducedMotion(mq.matches);
    update();
    mq.addEventListener?.('change', update);
    return () => mq.removeEventListener?.('change', update);
  }, []);

  // Quick interactive action helpers
  const jumpToStoppingPotential = () => {
    if (!telemetry.emitting) {
      // Auto-bump frequency above threshold so the student immediately sees stopping potential in action
      const aboveThresholdFreq = Number(Math.min(1.45, Math.max(0.85, telemetry.nu0 + 0.36)).toFixed(2));
      const nextHNu = H_EV_PETA * aboveThresholdFreq;
      const nextV0 = Number(Math.min(4.5, Math.max(0.2, nextHNu - metal.phi0)).toFixed(2));
      setFreqPeta(aboveThresholdFreq);
      setVoltage(-nextV0);
    } else {
      setVoltage(-Number(Math.min(4.5, telemetry.v0).toFixed(2)));
    }
  };

  const setBelowThreshold = () => {
    const subFreq = Number(Math.max(0.32, Math.min(telemetry.nu0 * 0.76, telemetry.nu0 - 0.14)).toFixed(2));
    setFreqPeta(subFreq);
    setIntensity(100); // Crank intensity to 100% to emphasize intensity cannot override threshold!
    particlesRef.current.electrons = [];
  };

  const handleReset = () => {
    setMetalId('cesium');
    setFreqPeta(1.0);
    setIntensity(70);
    setVoltage(1.5);
    setIsPlaying(true);
  };

  // Seed representative particles when paused / reduced motion so tube is never blank
  useEffect(() => {
    if (!isPlaying || reducedMotion) {
      const p = particlesRef.current;
      if (p.photons.length < 3) {
        p.photons = [
          { t: 0.22, speed: 0.72, offsetY: -16, phase: 0.3, hitProcessed: false },
          { t: 0.56, speed: 0.72, offsetY: 8, phase: 1.9, hitProcessed: false },
          { t: 0.84, speed: 0.72, offsetY: 20, phase: 3.4, hitProcessed: false },
        ];
      }
      if (telemetry.emitting && p.electrons.length === 0) {
        p.electrons = [
          {
            nx: 0.25,
            ny: 0.36,
            vx: 0.55,
            vy: -0.04,
            kInit: telemetry.kMax * 0.85,
            returning: false,
            alpha: 1,
          },
          {
            nx: 0.58,
            ny: 0.52,
            vx: voltage < -telemetry.v0 * 0.8 ? -0.18 : 0.62,
            vy: 0.03,
            kInit: telemetry.kMax,
            returning: voltage <= -telemetry.v0,
            alpha: 1,
          },
        ];
      }
    }
  }, [isPlaying, reducedMotion, telemetry.emitting, telemetry.kMax, telemetry.v0, voltage]);

  // Canvas animation & high-DPI drawing loop
  useEffect(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;

    let rafId = 0;
    let lastTs = performance.now();

    const syncSize = () => {
      const rect = container.getBoundingClientRect();
      const cssW = Math.max(300, Math.floor(rect.width));
      const isCompact = cssW < 540;
      const cssH = isCompact ? 620 : 500;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);

      if (canvas.width !== Math.floor(cssW * dpr) || canvas.height !== Math.floor(cssH * dpr)) {
        canvas.width = Math.floor(cssW * dpr);
        canvas.height = Math.floor(cssH * dpr);
        canvas.style.width = `${cssW}px`;
        canvas.style.height = `${cssH}px`;
      }
    };

    const ro = new ResizeObserver(syncSize);
    ro.observe(container);
    syncSize();

    const stepAndDraw = (now: number) => {
      const dt = Math.min(0.05, Math.max(0.001, (now - lastTs) / 1000));
      lastTs = now;

      const ctx = canvas.getContext('2d');
      if (!ctx) {
        rafId = requestAnimationFrame(stepAndDraw);
        return;
      }

      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = canvas.width / dpr;
      const h = canvas.height / dpr;
      const isCompact = w < 540;

      const {
        metal: curMetal,
        intensity: curIntensity,
        voltage: curVoltage,
        freqPeta: curFreq,
        isPlaying: playing,
        reducedMotion: rMotion,
        telemetry: curTel,
      } = physicsRef.current;

      const state = particlesRef.current;
      const animate = playing && !rMotion;

      // Normalized kinematic velocity scale: gap transit ~ 1.2s at 1 eV
      const SPEED_SCALE = 0.65;

      if (animate) {
        state.time += dt;

        // Photon emission proportional to intensity
        const spawnRate = 1.4 + (curIntensity / 100) * 6.5; // photons/sec
        state.spawnAccum += spawnRate * dt;
        while (state.spawnAccum >= 1) {
          state.spawnAccum -= 1;
          if (state.photons.length < 22) {
            state.photons.push({
              t: 0,
              speed: 0.72 + Math.random() * 0.15,
              offsetY: (Math.random() - 0.5) * 46,
              phase: Math.random() * Math.PI * 2,
              hitProcessed: false,
            });
          }
        }

        // Update photons & eject electrons on hitting Emitter C
        const nextPhotons: PhotonParticle[] = [];
        for (const ph of state.photons) {
          ph.t += ph.speed * dt;
          if (ph.t >= 1 && !ph.hitProcessed) {
            ph.hitProcessed = true;
            if (curTel.emitting && state.electrons.length < 36) {
              // Sample K_i across [0.2*Kmax, Kmax] including fastest Kmax electrons
              const roll = Math.random();
              const kFrac = roll < 0.35 ? 0.96 + roll * 0.1 : 0.25 + roll * 0.72;
              const kInit = Math.max(0.05, curTel.kMax * Math.min(1, kFrac));
              const vx0 = SPEED_SCALE * Math.sqrt(kInit);
              state.electrons.push({
                nx: 0.015,
                ny: 0.5 + (ph.offsetY / 110) * 0.55,
                vx: vx0,
                vy: (Math.random() - 0.5) * 0.16,
                kInit,
                returning: false,
                alpha: 1,
              });
            }
          }
          if (ph.t < 1.04) {
            nextPhotons.push(ph);
          }
        }
        state.photons = nextPhotons;

        // Update photoelectrons using exact energy-consistent uniform acceleration: a = 0.5 * s^2 * V
        const ax = 0.5 * SPEED_SCALE * SPEED_SCALE * curVoltage;
        const nextElectrons: ElectronParticle[] = [];
        for (const el of state.electrons) {
          const prevVx = el.vx;
          el.vx += ax * dt;
          el.nx += el.vx * dt;
          el.ny += el.vy * dt;
          if (prevVx > 0 && el.vx <= 0) {
            el.returning = true;
          }
          if (el.ny < 0.16) {
            el.ny = 0.16;
            el.vy = Math.abs(el.vy) * 0.5;
          } else if (el.ny > 0.84) {
            el.ny = 0.84;
            el.vy = -Math.abs(el.vy) * 0.5;
          }

          if (el.nx >= 0.985) {
            // Reached Collector Anode A!
            continue;
          }
          if (el.nx <= 0.01 && el.vx < 0) {
            // Returned to Cathode C
            continue;
          }
          nextElectrons.push(el);
        }
        state.electrons = nextElectrons;
      }

      // === RENDER ===
      ctx.save();
      ctx.scale(dpr, dpr);

      // Background
      ctx.fillStyle = '#0b1120';
      ctx.fillRect(0, 0, w, h);

      // Layout geometry
      const pad = 14;
      const tubeH = isCompact ? 210 : 215;
      const tubeRect = { x: pad, y: pad, w: w - pad * 2, h: tubeH };

      const graphTop = tubeRect.y + tubeRect.h + 14;
      const graphAvailH = h - graphTop - pad;

      const leftGraphRect = isCompact
        ? { x: pad, y: graphTop, w: w - pad * 2, h: Math.floor((graphAvailH - 12) / 2) }
        : { x: pad, y: graphTop, w: Math.floor((w - pad * 2 - 14) / 2), h: graphAvailH };

      const rightGraphRect = isCompact
        ? {
            x: pad,
            y: graphTop + leftGraphRect.h + 12,
            w: w - pad * 2,
            h: graphAvailH - leftGraphRect.h - 12,
          }
        : {
            x: pad + leftGraphRect.w + 14,
            y: graphTop,
            w: w - pad * 2 - leftGraphRect.w - 14,
            h: graphAvailH,
          };

      // --- TOP PANEL: QUARTZ PHOTO-TUBE ---
      ctx.fillStyle = '#0f172a';
      ctx.strokeStyle = '#1e293b';
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.roundRect(tubeRect.x, tubeRect.y, tubeRect.w, tubeRect.h, 12);
      ctx.fill();
      ctx.stroke();

      // Tube header label
      ctx.fillStyle = '#94a3b8';
      ctx.font = '600 10.5px "Inter", system-ui, sans-serif';
      ctx.textAlign = 'left';
      ctx.fillText(
        isCompact ? 'QUARTZ PHOTO-TUBE' : 'EVACUATED QUARTZ PHOTO-TUBE CHAMBER',
        tubeRect.x + 12,
        tubeRect.y + 18
      );

      // Tube inner glass bulb bounds
      const chamber = {
        x: tubeRect.x + (isCompact ? 26 : 56),
        y: tubeRect.y + 34,
        w: tubeRect.w - (isCompact ? 52 : 112),
        h: 122,
      };

      const cathodeX = chamber.x + 28;
      const anodeX = chamber.x + chamber.w - 28;
      const plateTop = chamber.y + 16;
      const plateBot = chamber.y + chamber.h - 16;
      const plateMidY = (plateTop + plateBot) / 2;

      // Quartz bulb outline
      const bulbGrad = ctx.createLinearGradient(chamber.x, chamber.y, chamber.x, chamber.y + chamber.h);
      bulbGrad.addColorStop(0, 'rgba(30, 41, 59, 0.72)');
      bulbGrad.addColorStop(0.5, 'rgba(15, 23, 42, 0.92)');
      bulbGrad.addColorStop(1, 'rgba(30, 41, 59, 0.78)');
      ctx.fillStyle = bulbGrad;
      ctx.strokeStyle = 'rgba(148, 163, 184, 0.35)';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.roundRect(chamber.x, chamber.y, chamber.w, chamber.h, chamber.h / 2);
      ctx.fill();
      ctx.stroke();

      // Quartz side window bump on upper center-right pointing toward cathode
      const winX = cathodeX + (anodeX - cathodeX) * 0.44;
      const winY = chamber.y;
      ctx.strokeStyle = `rgba(${curTel.spectrum.rgb}, 0.7)`;
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.moveTo(winX - 24, winY);
      ctx.lineTo(winX + 24, winY);
      ctx.stroke();

      // Light cone halo into chamber
      const beamAlpha = 0.08 + (curIntensity / 100) * 0.18;
      const coneGrad = ctx.createLinearGradient(winX, winY - 26, cathodeX + 2, plateMidY);
      coneGrad.addColorStop(0, `rgba(${curTel.spectrum.rgb}, ${beamAlpha * 1.4})`);
      coneGrad.addColorStop(1, `rgba(${curTel.spectrum.rgb}, ${beamAlpha * 0.25})`);
      ctx.fillStyle = coneGrad;
      ctx.beginPath();
      ctx.moveTo(winX - 20, winY - 22);
      ctx.lineTo(winX + 20, winY - 22);
      ctx.lineTo(cathodeX + 4, plateBot - 6);
      ctx.lineTo(cathodeX + 4, plateTop + 6);
      ctx.closePath();
      ctx.fill();

      // Electric field / force-on-e⁻ direction hint inside tube
      if (Math.abs(curVoltage) > 0.05) {
        const dir = curVoltage > 0 ? 1 : -1;
        const fieldColor = curVoltage > 0 ? 'rgba(52, 211, 153, 0.34)' : 'rgba(245, 158, 11, 0.36)';
        ctx.strokeStyle = fieldColor;
        ctx.fillStyle = fieldColor;
        ctx.lineWidth = 1.4;
        const midX1 = cathodeX + (anodeX - cathodeX) * 0.36;
        const midX2 = cathodeX + (anodeX - cathodeX) * 0.64;
        for (const fy of [plateMidY - 24, plateMidY + 24]) {
          ctx.beginPath();
          ctx.moveTo(midX1, fy);
          ctx.lineTo(midX2, fy);
          ctx.stroke();
          const tipX = dir > 0 ? midX2 : midX1;
          ctx.beginPath();
          ctx.moveTo(tipX, fy);
          ctx.lineTo(tipX - dir * 6, fy - 3);
          ctx.lineTo(tipX - dir * 6, fy + 3);
          ctx.closePath();
          ctx.fill();
        }
        ctx.fillStyle = curVoltage > 0 ? 'rgba(52, 211, 153, 0.80)' : 'rgba(251, 191, 36, 0.85)';
        ctx.font = '600 9.5px "Inter", system-ui, sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText(
          curVoltage > 0
            ? 'Accelerating (V > 0) · Force on e⁻ →'
            : 'Retarding (V < 0) · Force on e⁻ ←',
          (cathodeX + anodeX) / 2,
          chamber.y + chamber.h - 10
        );
      } else {
        ctx.fillStyle = 'rgba(148, 163, 184, 0.78)';
        ctx.font = '600 9.5px "Inter", system-ui, sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText(
          'Zero Bias (V = 0 V) · Free Drift →',
          (cathodeX + anodeX) / 2,
          chamber.y + chamber.h - 10
        );
      }

      // Draw Cathode C (Emitter — curved concave dish)
      ctx.fillStyle = curMetal.plateFill;
      ctx.strokeStyle = curMetal.plateStroke;
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(cathodeX - 6, plateTop);
      ctx.lineTo(cathodeX + 4, plateTop);
      ctx.quadraticCurveTo(cathodeX - 2, plateMidY, cathodeX + 4, plateBot);
      ctx.lineTo(cathodeX - 6, plateBot);
      ctx.quadraticCurveTo(cathodeX - 11, plateMidY, cathodeX - 6, plateTop);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      // Draw Anode A (Collector plate)
      ctx.fillStyle = curVoltage >= 0 ? '#38bdf8' : '#f59e0b';
      ctx.strokeStyle = curVoltage >= 0 ? '#7dd3fc' : '#fbbf24';
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.roundRect(anodeX - 3, plateTop + 6, 7, plateBot - plateTop - 12, 3);
      ctx.fill();
      ctx.stroke();

      // Cathode & Anode labels
      ctx.fillStyle = '#e2e8f0';
      ctx.font = '700 10.5px "Inter", system-ui, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText(`C (${curMetal.symbol})`, cathodeX - 2, plateTop - 6);
      ctx.fillText('A', anodeX + 1, plateTop - 6);

      // Draw external circuit leads at bottom of tube
      const wireY = chamber.y + chamber.h + 26;
      ctx.strokeStyle = '#475569';
      ctx.lineWidth = 1.8;
      ctx.beginPath();
      ctx.moveTo(cathodeX - 2, plateBot);
      ctx.lineTo(cathodeX - 2, wireY);
      ctx.lineTo(anodeX + 1, wireY);
      ctx.lineTo(anodeX + 1, plateBot - 6);
      ctx.stroke();

      // Live Ammeter badge & Polarity source badge on wire
      const ammeterX = cathodeX + (anodeX - cathodeX) * 0.3;
      const batteryX = cathodeX + (anodeX - cathodeX) * 0.7;

      // Microammeter circle
      ctx.fillStyle = '#0f172a';
      ctx.strokeStyle = curTel.current > 0.1 ? '#34d399' : '#64748b';
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.arc(ammeterX, wireY, 13, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = curTel.current > 0.1 ? '#34d399' : '#94a3b8';
      ctx.font = '700 9.5px "Inter", system-ui, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('μA', ammeterX, wireY + 3.2);

      // Voltage source pill
      ctx.fillStyle = '#0f172a';
      ctx.strokeStyle = curVoltage < 0 ? '#f59e0b' : '#38bdf8';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.roundRect(batteryX - 34, wireY - 12, 68, 24, 6);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = curVoltage < 0 ? '#fbbf24' : '#7dd3fc';
      ctx.font = '700 10.5px "JetBrains Mono", monospace';
      ctx.fillText(`${curVoltage >= 0 ? '+' : ''}${curVoltage.toFixed(2)} V`, batteryX, wireY + 3.5);

      // Draw Photon wave packets
      const startPhotonX = winX + 8;
      const startPhotonY = winY - 18;
      for (const ph of state.photons) {
        const px = startPhotonX + (cathodeX + 2 - startPhotonX) * ph.t;
        const py = startPhotonY + (plateMidY + ph.offsetY - startPhotonY) * ph.t;
        const angle = Math.atan2(plateMidY + ph.offsetY - startPhotonY, cathodeX + 2 - startPhotonX);

        ctx.save();
        ctx.translate(px, py);
        ctx.rotate(angle);
        ctx.strokeStyle = curTel.spectrum.hex;
        ctx.lineWidth = 1.8;
        ctx.beginPath();
        for (let s = -16; s <= 0; s += 1.5) {
          const wy = Math.sin(s * 0.75 + ph.phase) * 3.2;
          if (s === -16) ctx.moveTo(s, wy);
          else ctx.lineTo(s, wy);
        }
        ctx.stroke();

        // Glowing photon core
        ctx.fillStyle = '#ffffff';
        ctx.shadowColor = curTel.spectrum.hex;
        ctx.shadowBlur = 7;
        ctx.beginPath();
        ctx.arc(0, 0, 2.3, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }

      // Photon beam badge top-right inside tube card
      const badgeText = isCompact
        ? `${curTel.spectrum.band} · ${Math.round(curTel.wavelengthNm)}nm · ${curTel.hNu.toFixed(2)}eV`
        : `${curTel.spectrum.band} · λ=${Math.round(curTel.wavelengthNm)}nm · hν=${curTel.hNu.toFixed(2)}eV`;
      const badgeW = isCompact ? 142 : 170;
      ctx.fillStyle = 'rgba(15, 23, 42, 0.88)';
      ctx.strokeStyle = `rgba(${curTel.spectrum.rgb}, 0.55)`;
      ctx.lineWidth = 1.1;
      ctx.beginPath();
      ctx.roundRect(tubeRect.x + tubeRect.w - badgeW - 10, tubeRect.y + 8, badgeW, 20, 6);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = curTel.spectrum.hex;
      ctx.font = '700 9.5px "Inter", system-ui, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText(badgeText, tubeRect.x + tubeRect.w - badgeW / 2 - 10, tubeRect.y + 21);

      // Draw Photoelectrons
      const spanX = anodeX - cathodeX - 6;
      const spanY = chamber.h - 24;
      for (const el of state.electrons) {
        const ex = cathodeX + 3 + el.nx * spanX;
        const ey = chamber.y + 12 + el.ny * spanY;
        const isReversing = el.returning || el.vx < 0;

        ctx.save();
        ctx.fillStyle = isReversing ? '#fbbf24' : '#22d3ee';
        ctx.shadowColor = isReversing ? '#f59e0b' : '#22d3ee';
        ctx.shadowBlur = 9;
        ctx.beginPath();
        ctx.arc(ex, ey, 3.6, 0, Math.PI * 2);
        ctx.fill();

        ctx.shadowBlur = 0;
        ctx.fillStyle = '#082f49';
        ctx.font = '700 8px "Inter", system-ui, sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('−', ex, ey + 2.6);
        ctx.restore();
      }

      // Status pill overlay (NO EMISSION vs STOPPING POTENTIAL vs ACTIVE CURRENT)
      if (!curTel.emitting) {
        ctx.fillStyle = 'rgba(120, 53, 15, 0.88)';
        ctx.strokeStyle = '#f59e0b';
        ctx.lineWidth = 1.3;
        const pillW = Math.min(tubeRect.w - 28, 336);
        const pillX = (tubeRect.x + tubeRect.w / 2) - pillW / 2;
        ctx.beginPath();
        ctx.roundRect(pillX, chamber.y + chamber.h / 2 - 15, pillW, 30, 8);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = '#fef3c7';
        ctx.font = '700 10.5px "Inter", system-ui, sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText(
          'NO EMISSION (ν < ν₀) — INTENSITY CANNOT OVERRIDE THRESHOLD',
          tubeRect.x + tubeRect.w / 2,
          chamber.y + chamber.h / 2 + 4
        );
      } else if (curVoltage <= -curTel.v0 + 0.005) {
        ctx.fillStyle = 'rgba(127, 29, 29, 0.82)';
        ctx.strokeStyle = '#f87171';
        ctx.lineWidth = 1.2;
        const pillW = Math.min(tubeRect.w - 28, 290);
        const pillX = (tubeRect.x + tubeRect.w / 2) - pillW / 2;
        ctx.beginPath();
        ctx.roundRect(pillX, chamber.y + 10, pillW, 24, 6);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = '#fecaca';
        ctx.font = '700 10px "Inter", system-ui, sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText(
          `CUT-OFF: V ≤ −V₀ (−${curTel.v0.toFixed(2)} V) → Photocurrent I = 0 μA`,
          tubeRect.x + tubeRect.w / 2,
          chamber.y + 25.5
        );
      }

      // --- BOTTOM LEFT GRAPH: K_max vs Frequency (nu) ---
      drawKMaxVsFreqGraph(ctx, leftGraphRect, curMetal, curFreq, curTel.kMax, curTel.nu0);

      // --- BOTTOM RIGHT GRAPH: Photocurrent I vs Collector Voltage V ---
      drawIVGraph(ctx, rightGraphRect, curMetal, curTel.hNu, curIntensity, curVoltage, curTel);

      ctx.restore();
      rafId = requestAnimationFrame(stepAndDraw);
    };

    rafId = requestAnimationFrame(stepAndDraw);
    return () => {
      cancelAnimationFrame(rafId);
      ro.disconnect();
    };
  }, []);

  return (
    <div className="rounded-2xl bg-[#0b1120] border border-slate-800/90 text-slate-100 shadow-2xl overflow-hidden">
      {/* Header Bar */}
      <div className="px-4 sm:px-5 py-3 border-b border-slate-800/90 bg-slate-950/60 flex flex-wrap items-center justify-between gap-3">
        <div>
          {!hideHeader && (
            <div className="flex items-center gap-2 mb-0.5">
              <span className="inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider bg-amber-500/15 text-amber-300 border border-amber-500/30">
                Class XII · Dual Nature
              </span>
              <h3 className="text-sm sm:text-base font-bold !text-white">
                Photoelectric Effect &amp; Stopping Potential Studio
              </h3>
            </div>
          )}
          <p className="text-xs text-slate-400">
            Verify <span className="font-mono text-amber-300">K<sub>max</sub> = hν − φ<sub>0</sub></span>, threshold frequency{' '}
            <span className="font-mono text-cyan-300">ν<sub>0</sub></span>, and intensity-invariant{' '}
            <span className="font-mono text-rose-300">−V<sub>0</sub></span> live.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setIsPlaying((v) => !v)}
            className="px-2.5 py-1.5 rounded-lg text-xs font-semibold bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 transition-colors cursor-pointer"
          >
            {isPlaying ? '⏸ Pause' : '▶ Play'}
          </button>
          <button
            type="button"
            onClick={jumpToStoppingPotential}
            className="px-2.5 py-1.5 rounded-lg text-xs font-semibold bg-rose-500/15 hover:bg-rose-500/25 text-rose-200 border border-rose-500/40 transition-colors cursor-pointer"
          >
            Jump to Stopping Potential (−V<sub>0</sub>)
          </button>
          <button
            type="button"
            onClick={setBelowThreshold}
            className="px-2.5 py-1.5 rounded-lg text-xs font-semibold bg-amber-500/15 hover:bg-amber-500/25 text-amber-200 border border-amber-500/40 transition-colors cursor-pointer"
          >
            Below Threshold (ν &lt; ν<sub>0</sub>)
          </button>
          <button
            type="button"
            onClick={handleReset}
            className="px-2.5 py-1.5 rounded-lg text-xs font-semibold bg-slate-800 hover:bg-slate-700 text-slate-300 border border-slate-700 transition-colors cursor-pointer"
          >
            Reset
          </button>
        </div>
      </div>

      {/* Main Canvas Stage */}
      <div ref={containerRef} className="w-full relative bg-[#0b1120]">
        <canvas ref={canvasRef} className="block w-full" aria-label="Interactive Photoelectric Effect simulation canvas" />
      </div>

      {/* Controls & Cathode Selector */}
      <div className="p-4 sm:p-5 border-t border-slate-800/90 bg-slate-950/50 space-y-4">
        {/* Cathode Metal Presets */}
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400 mr-1">
            Cathode Metal:
          </span>
          {(Object.values(METALS) as MetalSpec[]).map((m) => {
            const active = m.id === metalId;
            return (
              <button
                key={m.id}
                type="button"
                onClick={() => setMetalId(m.id)}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold border transition-all cursor-pointer ${
                  active
                    ? 'bg-cyan-500/20 border-cyan-400 text-cyan-200 shadow-sm'
                    : 'bg-slate-900 border-slate-800 text-slate-400 hover:text-slate-200 hover:border-slate-700'
                }`}
              >
                {m.name} · φ₀ = {m.phi0.toFixed(2)} eV
              </button>
            );
          })}
          <span className="text-[11px] text-slate-500 ml-auto hidden sm:inline">
            Threshold ν₀ = {telemetry.nu0.toFixed(2)} × 10¹⁵ Hz (λ₀ = {Math.round(telemetry.lambda0Nm)} nm)
          </span>
        </div>

        {/* Sliders */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {/* Light Frequency */}
          <div className="p-3 rounded-xl bg-slate-900/70 border border-slate-800">
            <div className="flex items-center justify-between gap-2 text-xs mb-1.5">
              <label htmlFor="pe-freq" className="font-semibold text-slate-300 truncate">
                Light Frequency (ν)
              </label>
              <span
                className="font-mono font-bold whitespace-nowrap shrink-0"
                style={{ color: telemetry.spectrum.hex }}
              >
                {freqPeta.toFixed(2)} × 10¹⁵ Hz
              </span>
            </div>
            <input
              id="pe-freq"
              type="range"
              min={0.30}
              max={1.50}
              step={0.01}
              value={freqPeta}
              onChange={(e) => setFreqPeta(parseFloat(e.target.value))}
              className="w-full accent-violet-400 cursor-pointer"
            />
            <div className="flex justify-between text-[10px] text-slate-500 mt-1">
              <span>0.30 (IR)</span>
              <span>hν = {telemetry.hNu.toFixed(2)} eV</span>
              <span>1.50 (Deep UV)</span>
            </div>
          </div>

          {/* Light Intensity */}
          <div className="p-3 rounded-xl bg-slate-900/70 border border-slate-800">
            <div className="flex items-center justify-between text-xs mb-1.5">
              <label htmlFor="pe-intensity" className="font-semibold text-slate-300">
                Light Intensity (Photons/s)
              </label>
              <span className="font-mono font-bold text-amber-300">{intensity}%</span>
            </div>
            <input
              id="pe-intensity"
              type="range"
              min={10}
              max={100}
              step={5}
              value={intensity}
              onChange={(e) => setIntensity(parseInt(e.target.value, 10))}
              className="w-full accent-amber-400 cursor-pointer"
            />
            <div className="flex justify-between text-[10px] text-slate-500 mt-1">
              <span>10% (Dim)</span>
              <span>V<sub>0</sub> invariant!</span>
              <span>100% (Bright)</span>
            </div>
          </div>

          {/* Collector Voltage */}
          <div className="p-3 rounded-xl bg-slate-900/70 border border-slate-800">
            <div className="flex items-center justify-between text-xs mb-1.5">
              <label htmlFor="pe-voltage" className="font-semibold text-slate-300">
                Collector Voltage (V)
              </label>
              <span
                className={`font-mono font-bold ${
                  voltage < 0 ? 'text-rose-300' : 'text-emerald-300'
                }`}
              >
                {voltage >= 0 ? '+' : ''}
                {voltage.toFixed(2)} V
              </span>
            </div>
            <input
              id="pe-voltage"
              type="range"
              min={-4.5}
              max={4.5}
              step={0.05}
              value={voltage}
              onChange={(e) => setVoltage(parseFloat(e.target.value))}
              className="w-full accent-cyan-400 cursor-pointer"
            />
            <div className="flex justify-between text-[10px] text-slate-500 mt-1">
              <span>−4.5 V (Retard)</span>
              <span>0 V</span>
              <span>+4.5 V (Accel)</span>
            </div>
          </div>
        </div>

        {/* Live 5-Card Telemetry Strip */}
        <div className="grid grid-cols-2 sm:grid-cols-5 gap-2.5">
          <div className="p-2.5 rounded-xl bg-slate-900/90 border border-slate-800">
            <div className="text-[10px] font-semibold uppercase tracking-wider text-slate-400">
              Photon Energy (<span className="normal-case">hν</span>)
            </div>
            <div className="text-sm font-mono font-bold mt-0.5" style={{ color: telemetry.spectrum.hex }}>
              {telemetry.hNu.toFixed(2)} eV
            </div>
            <div className="text-[10px] text-slate-500">λ = {Math.round(telemetry.wavelengthNm)} nm</div>
          </div>

          <div className="p-2.5 rounded-xl bg-slate-900/90 border border-slate-800">
            <div className="text-[10px] font-semibold uppercase tracking-wider text-slate-400">
              Work Function (<span className="normal-case">φ<sub>0</sub></span>)
            </div>
            <div className="text-sm font-mono font-bold text-slate-100 mt-0.5">
              {metal.phi0.toFixed(2)} eV
            </div>
            <div className="text-[10px] text-slate-500">ν<sub>0</sub> = {telemetry.nu0.toFixed(2)}×10¹⁵ Hz</div>
          </div>

          <div className="p-2.5 rounded-xl bg-slate-900/90 border border-slate-800">
            <div className="text-[10px] font-semibold uppercase tracking-wider text-slate-400">
              Max KE (<span className="normal-case">K<sub>max</sub></span>)
            </div>
            <div
              className={`text-sm font-mono font-bold mt-0.5 ${
                telemetry.emitting ? 'text-cyan-300' : 'text-amber-300'
              }`}
            >
              {telemetry.kMax.toFixed(2)} eV
            </div>
            <div className="text-[10px] text-slate-500">
              {telemetry.emitting ? <>hν − φ<sub>0</sub> &gt; 0</> : 'Threshold not met'}
            </div>
          </div>

          <div className="p-2.5 rounded-xl bg-slate-900/90 border border-slate-800">
            <div className="text-[10px] font-semibold uppercase tracking-wider text-slate-400">
              Stopping Pot. (<span className="normal-case">V<sub>0</sub></span>)
            </div>
            <div className="text-sm font-mono font-bold text-rose-300 mt-0.5">
              {telemetry.v0.toFixed(2)} V
            </div>
            <div className="text-[10px] text-slate-500">Cut-off = −{telemetry.v0.toFixed(2)} V</div>
          </div>

          <div className="p-2.5 rounded-xl bg-slate-900/90 border border-slate-800 col-span-2 sm:col-span-1">
            <div className="text-[10px] font-semibold uppercase tracking-wider text-slate-400">
              Photocurrent (<span className="normal-case">I</span>)
            </div>
            <div
              className={`text-sm font-mono font-bold mt-0.5 ${
                telemetry.current > 0.05 ? 'text-emerald-300' : 'text-slate-400'
              }`}
            >
              {telemetry.current.toFixed(1)} μA
            </div>
            <div className="text-[10px] text-slate-500">I<sub>sat</sub> = {telemetry.iSat.toFixed(1)} μA</div>
          </div>
        </div>
      </div>
    </div>
  );
};

/** Draws a sequence of text & subscript segments horizontally left-to-right. */
function drawRichRun(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  segments: Array<{ text: string; sub?: boolean }>,
  baseFont: string,
  subFont: string,
  subDrop = 2.5
): number {
  let cursor = x;
  ctx.textAlign = 'left';
  for (const seg of segments) {
    ctx.font = seg.sub ? subFont : baseFont;
    ctx.fillText(seg.text, cursor, seg.sub ? y + subDrop : y);
    cursor += ctx.measureText(seg.text).width;
  }
  return cursor;
}

/** Measures total width of a drawRichRun segment list. */
function measureRichRun(
  ctx: CanvasRenderingContext2D,
  segments: Array<{ text: string; sub?: boolean }>,
  baseFont: string,
  subFont: string
): number {
  let total = 0;
  for (const seg of segments) {
    ctx.font = seg.sub ? subFont : baseFont;
    total += ctx.measureText(seg.text).width;
  }
  return total;
}

/**
 * Helper: Draws Graph 1 — Kₘₐₓ (eV) vs Frequency ν (×10¹⁵ Hz)
 */
function drawKMaxVsFreqGraph(
  ctx: CanvasRenderingContext2D,
  rect: { x: number; y: number; w: number; h: number },
  metal: MetalSpec,
  freqPeta: number,
  kMax: number,
  nu0: number
) {
  ctx.save();
  ctx.fillStyle = '#0f172a';
  ctx.strokeStyle = '#1e293b';
  ctx.lineWidth = 1.2;
  ctx.beginPath();
  ctx.roundRect(rect.x, rect.y, rect.w, rect.h, 12);
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = '#e2e8f0';
  drawRichRun(
    ctx,
    rect.x + 12,
    rect.y + 18,
    [
      { text: 'K' },
      { text: 'max', sub: true },
      { text: ' vs. Frequency ν (Slope = h)' },
    ],
    '700 10.5px "Inter", system-ui, sans-serif',
    '700 7.6px "Inter", system-ui, sans-serif',
    2.4
  );

  const ml = 48;
  const mr = 22;
  const mt = 28;
  const mb = 32;
  const gx = rect.x + ml;
  const gy = rect.y + mt;
  const gw = Math.max(80, rect.w - ml - mr);
  const gh = Math.max(60, rect.h - mt - mb);

  const xMin = 0;
  const xMax = 1.6;
  const yMin = -4.6;
  const yMax = 4.5;

  const toPxX = (nu: number) => gx + ((nu - xMin) / (xMax - xMin)) * gw;
  const toPxY = (k: number) => gy + gh - ((k - yMin) / (yMax - yMin)) * gh;

  const zeroY = toPxY(0);

  // Subtle horizontal grid
  ctx.strokeStyle = 'rgba(148, 163, 184, 0.12)';
  ctx.lineWidth = 1;
  for (const val of [-4, -2, 2, 4]) {
    const py = toPxY(val);
    ctx.beginPath();
    ctx.moveTo(gx, py);
    ctx.lineTo(gx + gw, py);
    ctx.stroke();
  }

  // Zero axis (K_max = 0) & Y-axis (nu = 0)
  ctx.strokeStyle = 'rgba(148, 163, 184, 0.45)';
  ctx.lineWidth = 1.2;
  ctx.beginPath();
  ctx.moveTo(gx, zeroY);
  ctx.lineTo(gx + gw, zeroY);
  ctx.moveTo(gx, gy);
  ctx.lineTo(gx, gy + gh);
  ctx.stroke();

  // Rotated Y-axis label: Kₘₐₓ (eV)
  ctx.save();
  ctx.translate(rect.x + 13, gy + gh / 2);
  ctx.rotate(-Math.PI / 2);
  ctx.fillStyle = '#94a3b8';
  const yLabelSegs = [{ text: 'K' }, { text: 'max', sub: true }, { text: ' (eV)' }];
  const yLabelW = measureRichRun(
    ctx,
    yLabelSegs,
    '600 9.5px "Inter", system-ui, sans-serif',
    '600 7px "Inter", system-ui, sans-serif'
  );
  drawRichRun(
    ctx,
    -yLabelW / 2,
    3,
    yLabelSegs,
    '600 9.5px "Inter", system-ui, sans-serif',
    '600 7px "Inter", system-ui, sans-serif',
    2
  );
  ctx.restore();

  // Y-axis tick labels
  ctx.fillStyle = '#64748b';
  ctx.font = '600 9px "JetBrains Mono", monospace';
  ctx.textAlign = 'right';
  for (const val of [-4, -2, 0, 2, 4]) {
    ctx.fillText(`${val}`, gx - 5, toPxY(val) + 3);
  }

  // X-axis tick labels cleanly above centered axis title
  ctx.textAlign = 'center';
  for (const nu of [0.5, 1.0, 1.5]) {
    const px = toPxX(nu);
    ctx.fillText(`${nu.toFixed(1)}`, px, gy + gh + 11);
  }
  ctx.fillStyle = '#94a3b8';
  ctx.font = '600 9.5px "Inter", system-ui, sans-serif';
  ctx.fillText('Frequency ν (×10¹⁵ Hz)', gx + gw / 2, rect.y + rect.h - 5);

  // Reference lines for all other metals showing identical universal slope h + small tip labels (Cs, Na, Zn)
  for (const m of Object.values(METALS)) {
    if (m.id === metal.id) continue;
    const mNu0 = m.phi0 / H_EV_PETA;
    const endK = Math.min(yMax, H_EV_PETA * xMax - m.phi0);
    const clipEndNu = (endK + m.phi0) / H_EV_PETA;
    const tipX = toPxX(clipEndNu);
    const tipY = toPxY(endK);
    ctx.strokeStyle = 'rgba(148, 163, 184, 0.25)';
    ctx.lineWidth = 1.25;
    ctx.beginPath();
    ctx.moveTo(toPxX(mNu0), zeroY);
    ctx.lineTo(tipX, tipY);
    ctx.stroke();

    ctx.fillStyle = 'rgba(148, 163, 184, 0.72)';
    ctx.font = '700 8.5px "Inter", system-ui, sans-serif';
    ctx.textAlign = 'left';
    const labelY = m.id === 'zinc' ? tipY + 2 : tipY + 8;
    const labelX = Math.min(rect.x + rect.w - 18, tipX + (m.id === 'zinc' ? 4 : -2));
    ctx.fillText(m.symbol, labelX, Math.max(gy + 8, labelY));
  }

  // Selected metal: dashed intercept down to (0, -phi0)
  ctx.save();
  ctx.setLineDash([4, 4]);
  ctx.strokeStyle = 'rgba(245, 158, 11, 0.55)';
  ctx.lineWidth = 1.4;
  ctx.beginPath();
  ctx.moveTo(toPxX(0), toPxY(-metal.phi0));
  ctx.lineTo(toPxX(nu0), zeroY);
  ctx.stroke();
  ctx.restore();

  // −φ₀ = −2.14 eV label on y-axis (with true subscript)
  ctx.fillStyle = '#fbbf24';
  drawRichRun(
    ctx,
    gx + 5,
    toPxY(-metal.phi0) + 10,
    [
      { text: '−φ' },
      { text: '0', sub: true },
      { text: ` = −${metal.phi0.toFixed(2)} eV` },
    ],
    '600 8.6px "Inter", system-ui, sans-serif',
    '600 6.5px "Inter", system-ui, sans-serif',
    2
  );

  // Selected metal: solid active slope K_max = h*nu - phi0 above nu0
  const topNu = Math.min(xMax, (yMax + metal.phi0) / H_EV_PETA);
  const topK = H_EV_PETA * topNu - metal.phi0;
  const activeTipX = toPxX(topNu);
  const activeTipY = toPxY(topK);
  ctx.strokeStyle = '#22d3ee';
  ctx.lineWidth = 2.4;
  ctx.beginPath();
  ctx.moveTo(toPxX(nu0), zeroY);
  ctx.lineTo(activeTipX, activeTipY);
  ctx.stroke();

  // Highlighted active metal tip tag
  ctx.fillStyle = '#22d3ee';
  ctx.font = '800 9px "Inter", system-ui, sans-serif';
  ctx.textAlign = 'left';
  ctx.fillText(
    metal.symbol,
    Math.min(rect.x + rect.w - 18, activeTipX + (metal.id === 'zinc' ? 4 : -2)),
    Math.max(gy + 8, metal.id === 'zinc' ? activeTipY + 2 : activeTipY + 8)
  );

  // Threshold marker nu0 on horizontal axis
  const nu0X = toPxX(nu0);
  ctx.fillStyle = '#f43f5e';
  ctx.beginPath();
  ctx.arc(nu0X, zeroY, 3.5, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#fda4af';
  drawRichRun(
    ctx,
    nu0X - 5,
    zeroY + 12,
    [{ text: 'ν' }, { text: '0', sub: true }],
    '700 9px "Inter", system-ui, sans-serif',
    '700 6.6px "Inter", system-ui, sans-serif',
    2
  );

  // Live operating dot
  const curX = toPxX(freqPeta);
  const curY = toPxY(Math.min(yMax, kMax));
  ctx.save();
  ctx.setLineDash([3, 3]);
  ctx.strokeStyle = 'rgba(34, 211, 238, 0.4)';
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(curX, zeroY);
  ctx.lineTo(curX, curY);
  ctx.stroke();
  ctx.restore();

  ctx.fillStyle = kMax > 0 ? '#22d3ee' : '#f59e0b';
  ctx.strokeStyle = '#0b1120';
  ctx.lineWidth = 1.8;
  ctx.beginPath();
  ctx.arc(curX, curY, 5, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  ctx.restore();
}

/**
 * Helper: Draws Graph 2 — Photocurrent I (μA) vs Collector Voltage V (V)
 */
function drawIVGraph(
  ctx: CanvasRenderingContext2D,
  rect: { x: number; y: number; w: number; h: number },
  metal: MetalSpec,
  hNu: number,
  intensityPct: number,
  voltage: number,
  tel: { current: number; iSat: number; kMax: number; v0: number; emitting: boolean }
) {
  ctx.save();
  ctx.fillStyle = '#0f172a';
  ctx.strokeStyle = '#1e293b';
  ctx.lineWidth = 1.2;
  ctx.beginPath();
  ctx.roundRect(rect.x, rect.y, rect.w, rect.h, 12);
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = '#e2e8f0';
  ctx.font = '700 10.5px "Inter", system-ui, sans-serif';
  ctx.textAlign = 'left';
  ctx.fillText('Photocurrent I vs. Collector Voltage V', rect.x + 12, rect.y + 18);

  const ml = 48;
  const mr = 16;
  const mt = 28;
  const mb = 32;
  const gx = rect.x + ml;
  const gy = rect.y + mt;
  const gw = Math.max(80, rect.w - ml - mr);
  const gh = Math.max(60, rect.h - mt - mb);

  const vMin = -4.5;
  const vMax = 4.5;
  const iMax = 88; // uA

  const toPxX = (v: number) => gx + ((v - vMin) / (vMax - vMin)) * gw;
  const toPxY = (curr: number) => gy + gh - (curr / iMax) * gh;

  const vZeroX = toPxX(0);
  const iZeroY = toPxY(0);

  // Stopping zone shading (-4.5 to -V0)
  if (tel.emitting && tel.v0 > 0) {
    const cutX = toPxX(Math.max(vMin, -tel.v0));
    if (cutX > gx) {
      ctx.fillStyle = 'rgba(244, 63, 94, 0.08)';
      ctx.fillRect(gx, gy, cutX - gx, gh);
    }
  }

  // Grid lines
  ctx.strokeStyle = 'rgba(148, 163, 184, 0.12)';
  ctx.lineWidth = 1;
  for (const c of [20, 40, 60, 80]) {
    const py = toPxY(c);
    ctx.beginPath();
    ctx.moveTo(gx, py);
    ctx.lineTo(gx + gw, py);
    ctx.stroke();
  }

  // Axes
  ctx.strokeStyle = 'rgba(148, 163, 184, 0.45)';
  ctx.lineWidth = 1.2;
  ctx.beginPath();
  ctx.moveTo(gx, iZeroY);
  ctx.lineTo(gx + gw, iZeroY);
  ctx.moveTo(vZeroX, gy);
  ctx.lineTo(vZeroX, gy + gh);
  ctx.stroke();

  // Rotated Y-axis label: Photocurrent I (μA)
  ctx.save();
  ctx.translate(rect.x + 13, gy + gh / 2);
  ctx.rotate(-Math.PI / 2);
  ctx.fillStyle = '#94a3b8';
  ctx.font = '600 9.5px "Inter", system-ui, sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('Photocurrent I (μA)', 0, 3);
  ctx.restore();

  // Axis labels
  ctx.fillStyle = '#64748b';
  ctx.font = '600 9px "JetBrains Mono", monospace';
  ctx.textAlign = 'right';
  for (const c of [0, 40, 80]) {
    ctx.fillText(`${c}`, gx - 5, toPxY(c) + 3);
  }
  ctx.textAlign = 'center';
  for (const v of [-4, -2, 0, 2, 4]) {
    ctx.fillText(`${v}`, toPxX(v), gy + gh + 11);
  }
  ctx.fillStyle = '#94a3b8';
  ctx.font = '600 9.5px "Inter", system-ui, sans-serif';
  ctx.fillText('Collector Voltage V (Volt)', gx + gw / 2, rect.y + rect.h - 5);

  if (tel.emitting) {
    // Reference intensity ghost curve demonstrating invariant -V0!
    const refIntensity = intensityPct > 55 ? Math.max(15, intensityPct * 0.5) : 95;
    const refISat = refIntensity * 0.8;
    ctx.strokeStyle = 'rgba(148, 163, 184, 0.30)';
    ctx.lineWidth = 1.25;
    ctx.beginPath();
    const steps = 60;
    for (let i = 0; i <= steps; i++) {
      const vv = vMin + ((vMax - vMin) * i) / steps;
      const pt = computePhotocurrent(hNu, metal.phi0, refIntensity, vv);
      const px = toPxX(vv);
      const py = toPxY(pt.current);
      if (i === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    }
    ctx.stroke();

    // Subtle reference intensity tag at right end of ghost curve (never collides with I_sat label!)
    ctx.fillStyle = 'rgba(148, 163, 184, 0.78)';
    ctx.font = '600 8px "Inter", system-ui, sans-serif';
    ctx.textAlign = 'right';
    const refLabelY =
      refIntensity < intensityPct
        ? Math.min(iZeroY - 5, toPxY(refISat) + 11)
        : Math.max(gy + 10, toPxY(refISat) - 4);
    ctx.fillText(`Ref ${Math.round(refIntensity)}% I`, gx + gw - 6, refLabelY);

    // Saturation plateau line
    ctx.save();
    ctx.setLineDash([4, 4]);
    ctx.strokeStyle = 'rgba(52, 211, 153, 0.38)';
    ctx.lineWidth = 1.1;
    ctx.beginPath();
    ctx.moveTo(vZeroX, toPxY(tel.iSat));
    ctx.lineTo(gx + gw, toPxY(tel.iSat));
    ctx.stroke();
    ctx.restore();

    // Proper subscripted I_sat = 56 μA cleanly just above dashed saturation line
    const iSatSegs = [
      { text: 'I' },
      { text: 'sat', sub: true },
      { text: ` = ${tel.iSat.toFixed(0)} μA` },
    ];
    const iSatW = measureRichRun(
      ctx,
      iSatSegs,
      '600 8.7px "Inter", system-ui, sans-serif',
      '600 6.5px "Inter", system-ui, sans-serif'
    );
    ctx.fillStyle = '#6ee7b7';
    drawRichRun(
      ctx,
      gx + gw - iSatW - 6,
      Math.max(gy + 10, toPxY(tel.iSat) - 5),
      iSatSegs,
      '600 8.7px "Inter", system-ui, sans-serif',
      '600 6.5px "Inter", system-ui, sans-serif',
      2
    );

    // Active I-V Curve
    ctx.strokeStyle = '#34d399';
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    for (let i = 0; i <= steps; i++) {
      const vv = vMin + ((vMax - vMin) * i) / steps;
      const pt = computePhotocurrent(hNu, metal.phi0, intensityPct, vv);
      const px = toPxX(vv);
      const py = toPxY(pt.current);
      if (i === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    }
    ctx.stroke();

    // -V₀ cut-off dot on axis with pill cleanly offset below-left (zero collision with dot or curve!)
    const cutV = Math.max(vMin, -tel.v0);
    const cutPx = toPxX(cutV);
    ctx.fillStyle = '#f43f5e';
    ctx.beginPath();
    ctx.arc(cutPx, iZeroY, 3.8, 0, Math.PI * 2);
    ctx.fill();

    const v0Segs = [{ text: '−V' }, { text: '0', sub: true }];
    const v0W = measureRichRun(
      ctx,
      v0Segs,
      '700 8.8px "Inter", system-ui, sans-serif',
      '700 6.6px "Inter", system-ui, sans-serif'
    );
    const pillPadX = 4;
    const pillW = v0W + pillPadX * 2;
    const pillH = 14;
    const pillX = Math.max(gx + 2, Math.min(gx + gw - pillW - 2, cutPx - pillW - 4));
    const pillY = Math.min(iZeroY - pillH - 6, gy + gh - pillH - 6);
    ctx.fillStyle = 'rgba(11, 17, 32, 0.86)';
    ctx.strokeStyle = 'rgba(244, 63, 94, 0.45)';
    ctx.lineWidth = 0.9;
    ctx.beginPath();
    ctx.roundRect(pillX, pillY, pillW, pillH, 4);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#fda4af';
    drawRichRun(
      ctx,
      pillX + pillPadX,
      pillY + 10,
      v0Segs,
      '700 8.8px "Inter", system-ui, sans-serif',
      '700 6.6px "Inter", system-ui, sans-serif',
      2
    );
  } else {
    // Flat zero line when below threshold
    ctx.strokeStyle = '#f59e0b';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(gx, iZeroY);
    ctx.lineTo(gx + gw, iZeroY);
    ctx.stroke();
  }

  // Live operating dot
  const dotX = toPxX(voltage);
  const dotY = toPxY(tel.current);
  ctx.fillStyle = tel.current > 0.05 ? '#34d399' : '#f43f5e';
  ctx.strokeStyle = '#0b1120';
  ctx.lineWidth = 1.8;
  ctx.beginPath();
  ctx.arc(dotX, dotY, 5, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  ctx.restore();
}

export default Class12PhotoelectricSim;
