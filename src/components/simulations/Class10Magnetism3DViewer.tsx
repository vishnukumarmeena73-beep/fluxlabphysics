import React, { useState, useEffect, useRef } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';

export type MagnetismTab = 'solenoid' | 'conductor' | 'loop';

interface Class10Magnetism3DViewerProps {
  defaultTab?: MagnetismTab;
  title?: string;
  subtitle?: string;
  defaultOpen?: boolean;
}

function createPoleTexture(label: 'N' | 'S'): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 128;
  canvas.height = 128;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    const isNorth = label === 'N';
    ctx.clearRect(0, 0, 128, 128);

    // Outer glow
    const grad = ctx.createRadialGradient(64, 64, 24, 64, 64, 60);
    grad.addColorStop(0, isNorth ? 'rgba(244, 63, 94, 0.95)' : 'rgba(14, 165, 233, 0.95)');
    grad.addColorStop(0.75, isNorth ? 'rgba(225, 29, 72, 0.85)' : 'rgba(2, 132, 199, 0.85)');
    grad.addColorStop(1, 'rgba(0, 0, 0, 0)');
    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.arc(64, 64, 60, 0, Math.PI * 2);
    ctx.fill();

    // Inner circle
    ctx.fillStyle = isNorth ? '#e11d48' : '#0284c7';
    ctx.strokeStyle = '#ffffff';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.arc(64, 64, 40, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    // Label
    ctx.fillStyle = '#ffffff';
    ctx.font = 'bold 48px system-ui, -apple-system, sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(label, 64, 67);
  }
  const texture = new THREE.CanvasTexture(canvas);
  texture.needsUpdate = true;
  return texture;
}

function addArrowCone(
  group: THREE.Group,
  position: THREE.Vector3,
  direction: THREE.Vector3,
  color: number,
  radius = 0.065,
  height = 0.2
) {
  const dir = direction.clone().normalize();
  if (dir.lengthSq() < 0.0001) return;
  const geom = new THREE.ConeGeometry(radius, height, 12);
  const mat = new THREE.MeshStandardMaterial({
    color,
    emissive: color,
    emissiveIntensity: 0.35,
    roughness: 0.3,
    metalness: 0.2,
  });
  const cone = new THREE.Mesh(geom, mat);
  cone.position.copy(position);
  cone.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir);
  group.add(cone);
}

function disposeObjectGroup(group: THREE.Group) {
  while (group.children.length > 0) {
    const child = group.children[0];
    group.remove(child);
    if (child instanceof THREE.Mesh || child instanceof THREE.Line) {
      child.geometry.dispose();
      if (Array.isArray(child.material)) {
        child.material.forEach((m) => m.dispose());
      } else {
        child.material.dispose();
      }
    } else if (child instanceof THREE.Sprite) {
      // Keep shared N/S textures alive until full unmount; only dispose material
      child.material.dispose();
    } else if (child instanceof THREE.Group) {
      disposeObjectGroup(child);
    }
  }
}

export const Class10Magnetism3DViewer: React.FC<Class10Magnetism3DViewerProps> = ({
  defaultTab = 'solenoid',
  title = '3D Magnetic Field Studio',
  subtitle = 'Interactive 360° Three.js Models + Live B–I Graph',
  defaultOpen = false,
}) => {
  const [isOpen, setIsOpen] = useState(defaultOpen);
  const [activeTab, setActiveTab] = useState<MagnetismTab>(defaultTab);
  const [current, setCurrent] = useState<number>(6.0);
  const [polarity, setPolarity] = useState<1 | -1>(1);
  const [solenoidTurns, setSolenoidTurns] = useState<number>(10);
  const [coreType, setCoreType] = useState<'air' | 'iron'>('air');
  const [compassDist, setCompassDist] = useState<number>(2.5);
  const [loopTurns, setLoopTurns] = useState<number>(5);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);

  const mountRef = useRef<HTMLDivElement | null>(null);
  const dynamicGroupRef = useRef<THREE.Group | null>(null);
  const cameraRef = useRef<THREE.PerspectiveCamera | null>(null);
  const controlsRef = useRef<OrbitControls | null>(null);
  const texturesRef = useRef<{ N: THREE.CanvasTexture; S: THREE.CanvasTexture } | null>(null);
  const sweepDirRef = useRef<number>(1);

  // Safe Auto-Sweep interval
  useEffect(() => {
    if (!isOpen || !isPlaying) return;
    const timer = window.setInterval(() => {
      setCurrent((prev) => {
        let next = prev + sweepDirRef.current * 0.25;
        if (next >= 10) {
          next = 10;
          sweepDirRef.current = -1;
        } else if (next <= 0.5) {
          next = 0.5;
          sweepDirRef.current = 1;
        }
        return Number(next.toFixed(2));
      });
    }, 60);
    return () => window.clearInterval(timer);
  }, [isOpen, isPlaying]);

  // Stop sweep if collapsed
  useEffect(() => {
    if (!isOpen) setIsPlaying(false);
  }, [isOpen]);

  const stopSweep = () => {
    if (isPlaying) setIsPlaying(false);
  };

  const resetCameraForTab = (tab: MagnetismTab) => {
    const cam = cameraRef.current;
    const ctrl = controlsRef.current;
    if (!cam || !ctrl) return;
    if (tab === 'solenoid') {
      cam.position.set(0.4, 3.3, 6.4);
    } else if (tab === 'conductor') {
      cam.position.set(4.5, 4.2, 4.8);
    } else {
      cam.position.set(4.6, 2.8, 5.2);
    }
    ctrl.target.set(0, 0, 0);
    ctrl.update();
  };

  // Initialize Three.js renderer ONCE when drawer opens
  useEffect(() => {
    if (!isOpen || !mountRef.current) return;
    const container = mountRef.current;
    container.innerHTML = '';

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x0b1120);

    const initW = container.clientWidth || 640;
    const initH = container.clientHeight || 380;

    const camera = new THREE.PerspectiveCamera(42, initW / initH, 0.1, 100);
    camera.position.set(0.4, 3.3, 6.4);
    cameraRef.current = camera;

    const renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(initW, initH);
    container.appendChild(renderer.domElement);

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.dampingFactor = 0.08;
    controls.minDistance = 3.0;
    controls.maxDistance = 14.0;
    controlsRef.current = controls;

    // Rich Studio Lighting
    const ambient = new THREE.AmbientLight(0xffffff, 0.75);
    scene.add(ambient);

    const keyLight = new THREE.DirectionalLight(0xffffff, 1.45);
    keyLight.position.set(6, 10, 8);
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0x38bdf8, 0.8);
    rimLight.position.set(-7, -4, -6);
    scene.add(rimLight);

    const warmLight = new THREE.PointLight(0xf59e0b, 0.9, 18);
    warmLight.position.set(0, 3, 4);
    scene.add(warmLight);

    // Subtle spatial floor grid
    const grid = new THREE.GridHelper(10, 20, 0x1e293b, 0x131d33);
    grid.position.y = -2.65;
    scene.add(grid);

    const dynamicGroup = new THREE.Group();
    scene.add(dynamicGroup);
    dynamicGroupRef.current = dynamicGroup;

    texturesRef.current = {
      N: createPoleTexture('N'),
      S: createPoleTexture('S'),
    };

    resetCameraForTab(activeTab);

    let rafId = 0;
    const animate = () => {
      rafId = window.requestAnimationFrame(animate);
      controls.update();
      renderer.render(scene, camera);
    };
    animate();

    const resizeObserver = new ResizeObserver((entries) => {
      for (const entry of entries) {
        const w = Math.floor(entry.contentRect.width);
        const h = Math.floor(entry.contentRect.height);
        if (w > 10 && h > 10) {
          camera.aspect = w / h;
          camera.updateProjectionMatrix();
          renderer.setSize(w, h);
        }
      }
    });
    resizeObserver.observe(container);

    return () => {
      window.cancelAnimationFrame(rafId);
      resizeObserver.disconnect();
      disposeObjectGroup(dynamicGroup);
      if (texturesRef.current) {
        texturesRef.current.N.dispose();
        texturesRef.current.S.dispose();
        texturesRef.current = null;
      }
      controls.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
      dynamicGroupRef.current = null;
      cameraRef.current = null;
      controlsRef.current = null;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isOpen]);

  // Adjust camera gently when switching tabs
  useEffect(() => {
    if (isOpen) {
      resetCameraForTab(activeTab);
    }
  }, [activeTab, isOpen]);

  // Rebuild ONLY the 3D scene contents when sliders/controls change (keeps camera smooth)
  useEffect(() => {
    if (!isOpen || !dynamicGroupRef.current || !texturesRef.current) return;
    const group = dynamicGroupRef.current;
    const textures = texturesRef.current;
    disposeObjectGroup(group);

    const copperMat = new THREE.MeshStandardMaterial({
      color: 0xd97706,
      emissive: current > 0 ? 0x92400e : 0x000000,
      emissiveIntensity: current > 0 ? 0.15 + (current / 10) * 0.25 : 0,
      metalness: 0.8,
      roughness: 0.25,
    });

    const addPoleSprite = (label: 'N' | 'S', pos: THREE.Vector3) => {
      const mat = new THREE.SpriteMaterial({
        map: label === 'N' ? textures.N : textures.S,
        transparent: true,
        depthTest: false,
      });
      const sprite = new THREE.Sprite(mat);
      sprite.position.copy(pos);
      sprite.scale.set(0.72, 0.72, 1);
      group.add(sprite);
    };

    // =========================================================================
    // TAB 1: 3D SOLENOID & ELECTROMAGNET
    // =========================================================================
    if (activeTab === 'solenoid') {
      const L = 4.2;
      const R = 0.85;
      const helixPts: THREE.Vector3[] = [];
      const totalSteps = solenoidTurns * 26;
      for (let i = 0; i <= totalSteps; i++) {
        const t = i / totalSteps;
        const angle = t * solenoidTurns * Math.PI * 2;
        helixPts.push(new THREE.Vector3(-L / 2 + t * L, R * Math.cos(angle), R * Math.sin(angle)));
      }
      const helixCurve = new THREE.CatmullRomCurve3(helixPts);
      const helixGeom = new THREE.TubeGeometry(helixCurve, Math.min(480, totalSteps), 0.055, 10, false);
      group.add(new THREE.Mesh(helixGeom, copperMat));

      // Lead wires to bottom terminals
      const leadLeft = new THREE.CatmullRomCurve3([
        new THREE.Vector3(-L / 2, R, 0),
        new THREE.Vector3(-L / 2 - 0.35, R * 0.4, 0),
        new THREE.Vector3(-L / 2 - 0.35, -1.65, 0),
      ]);
      const leadRight = new THREE.CatmullRomCurve3([
        new THREE.Vector3(L / 2, R, 0),
        new THREE.Vector3(L / 2 + 0.35, R * 0.4, 0),
        new THREE.Vector3(L / 2 + 0.35, -1.65, 0),
      ]);
      group.add(new THREE.Mesh(new THREE.TubeGeometry(leadLeft, 18, 0.04, 8, false), copperMat));
      group.add(new THREE.Mesh(new THREE.TubeGeometry(leadRight, 18, 0.04, 8, false), copperMat));

      // Current direction arrows on turns
      if (current > 0) {
        for (let k = 0; k < 4; k++) {
          const t = 0.15 + k * 0.23;
          const pt = helixCurve.getPoint(t);
          const tan = helixCurve.getTangent(t).multiplyScalar(polarity);
          addArrowCone(group, pt, tan, 0xf59e0b, 0.075, 0.22);
        }
      }

      // Soft Iron Core
      if (coreType === 'iron') {
        const coreGeom = new THREE.CylinderGeometry(0.52, 0.52, L + 0.45, 28);
        const coreMat = new THREE.MeshStandardMaterial({
          color: 0x64748b,
          metalness: 0.85,
          roughness: 0.28,
          transparent: true,
          opacity: 0.72,
        });
        const coreMesh = new THREE.Mesh(coreGeom, coreMat);
        coreMesh.rotation.z = Math.PI / 2;
        group.add(coreMesh);
      }

      // Magnetic field lines (interior uniform parallel + outer symmetric loops)
      if (current > 0) {
        const coreBoost = coreType === 'iron' ? 2.5 : 1.0;
        const bNorm = Math.min(1, (current * solenoidTurns * coreBoost) / 180);
        const fieldMat = new THREE.MeshStandardMaterial({
          color: 0x22d3ee,
          emissive: 0x06b6d4,
          emissiveIntensity: 0.35 + bNorm * 0.4,
          roughness: 0.3,
        });

        // Uniform parallel interior lines (count scales from 3 to 9)
        const interiorOffsets: Array<[number, number]> = [[0, 0]];
        const innerCount = bNorm < 0.25 ? 2 : bNorm < 0.6 ? 4 : 6;
        for (let i = 0; i < innerCount; i++) {
          const a = (i / innerCount) * Math.PI * 2;
          const rad = innerCount <= 4 ? 0.3 : 0.36;
          interiorOffsets.push([Math.cos(a) * rad, Math.sin(a) * rad]);
        }
        if (bNorm > 0.75) {
          interiorOffsets.push([0, 0.58], [0, -0.58]);
        }

        interiorOffsets.forEach(([oy, oz]) => {
          const lineCurve = new THREE.LineCurve3(
            new THREE.Vector3(-L / 2 - 0.65, oy, oz),
            new THREE.Vector3(L / 2 + 0.65, oy, oz)
          );
          group.add(new THREE.Mesh(new THREE.TubeGeometry(lineCurve, 12, 0.017, 6, false), fieldMat));
          addArrowCone(group, new THREE.Vector3(-0.7, oy, oz), new THREE.Vector3(polarity, 0, 0), 0x22d3ee, 0.052, 0.16);
          addArrowCone(group, new THREE.Vector3(0.7, oy, oz), new THREE.Vector3(polarity, 0, 0), 0x22d3ee, 0.052, 0.16);
        });

        // Outer closed return loops arching from N to S
        const planeCount = bNorm < 0.35 ? 4 : bNorm < 0.7 ? 6 : 8;
        const layers = bNorm > 0.55 ? [1.75, 2.45] : [1.9];
        for (let p = 0; p < planeCount; p++) {
          const phi = (p / planeCount) * Math.PI * 2;
          const cy = Math.cos(phi);
          const cz = Math.sin(phi);
          layers.forEach((rOut, layerIdx) => {
            const rIn = 0.24 + layerIdx * 0.22;
            const ext = L / 2 + 0.55 + layerIdx * 0.45;
            const loopPts = [
              new THREE.Vector3(-L / 2, rIn * cy, rIn * cz),
              new THREE.Vector3(L / 2, rIn * cy, rIn * cz),
              new THREE.Vector3(ext, (rIn + rOut) * 0.38 * cy, (rIn + rOut) * 0.38 * cz),
              new THREE.Vector3(L / 2 + 0.2, rOut * 0.85 * cy, rOut * 0.85 * cz),
              new THREE.Vector3(0, rOut * cy, rOut * cz),
              new THREE.Vector3(-L / 2 - 0.2, rOut * 0.85 * cy, rOut * 0.85 * cz),
              new THREE.Vector3(-ext, (rIn + rOut) * 0.38 * cy, (rIn + rOut) * 0.38 * cz),
            ];
            const loopCurve = new THREE.CatmullRomCurve3(loopPts, true);
            const outerMat = new THREE.MeshStandardMaterial({
              color: 0x38bdf8,
              emissive: 0x0284c7,
              emissiveIntensity: 0.25,
              transparent: true,
              opacity: layerIdx === 0 ? 0.78 : 0.48,
            });
            group.add(new THREE.Mesh(new THREE.TubeGeometry(loopCurve, 64, 0.015, 6, true), outerMat));
            addArrowCone(
              group,
              new THREE.Vector3(0, rOut * cy, rOut * cz),
              new THREE.Vector3(-polarity, 0, 0),
              0x38bdf8,
              0.055,
              0.17
            );
          });
        }

        // Right-Hand Rule: +t helix flow => interior B along +X => Right is N, Left is S
        addPoleSprite('N', new THREE.Vector3(polarity * (L / 2 + 0.85), 0.85, 0));
        addPoleSprite('S', new THREE.Vector3(-polarity * (L / 2 + 0.85), 0.85, 0));
      }
    }

    // =========================================================================
    // TAB 2: 3D STRAIGHT CONDUCTOR & PROBE COMPASS
    // =========================================================================
    else if (activeTab === 'conductor') {
      // Vertical straight copper wire along Y-axis
      const wireGeom = new THREE.CylinderGeometry(0.085, 0.085, 5.2, 20);
      group.add(new THREE.Mesh(wireGeom, copperMat));

      // Translucent horizontal cardboard observation plane at y = 0
      const planeGeom = new THREE.BoxGeometry(5.0, 0.05, 5.0);
      const planeMat = new THREE.MeshStandardMaterial({
        color: 0x1e293b,
        transparent: true,
        opacity: 0.55,
        roughness: 0.6,
        metalness: 0.1,
      });
      const plane = new THREE.Mesh(planeGeom, planeMat);
      plane.position.y = -0.04;
      group.add(plane);

      // Current arrows along vertical conductor
      if (current > 0) {
        [-1.7, 1.45, 2.2].forEach((yPos) => {
          addArrowCone(group, new THREE.Vector3(0, yPos, 0), new THREE.Vector3(0, polarity, 0), 0xf59e0b, 0.12, 0.3);
        });
      }

      // Concentric circular magnetic field rings obeying Right-Hand Thumb Rule
      // Thumb +Y => at (+r, 0, 0), B points along -Z (Anti-Clockwise viewed from above)
      if (current > 0) {
        const ringCount = Math.max(2, Math.min(7, Math.round(1.5 + current * 0.55)));
        for (let i = 0; i < ringCount; i++) {
          const frac = ringCount === 1 ? 0.5 : i / (ringCount - 1);
          // Non-uniform spacing: tighter near wire (B ∝ 1/r)
          const r = 0.45 + 1.85 * Math.pow(frac, 1.35);

          const drawRingAtY = (yLevel: number, opacity: number, withArrows: boolean) => {
            const pts: THREE.Vector3[] = [];
            const segs = 64;
            for (let s = 0; s <= segs; s++) {
              const th = (s / segs) * Math.PI * 2;
              pts.push(new THREE.Vector3(r * Math.cos(th), yLevel, -r * Math.sin(th)));
            }
            const ringCurve = new THREE.CatmullRomCurve3(pts, true);
            const ringMat = new THREE.MeshStandardMaterial({
              color: 0x22d3ee,
              emissive: 0x06b6d4,
              emissiveIntensity: 0.35 * opacity,
              transparent: true,
              opacity,
            });
            group.add(new THREE.Mesh(new THREE.TubeGeometry(ringCurve, 64, withArrows ? 0.022 : 0.014, 6, true), ringMat));

            if (withArrows) {
              [0, Math.PI / 2, Math.PI, (3 * Math.PI) / 2].forEach((th) => {
                const pos = new THREE.Vector3(r * Math.cos(th), yLevel, -r * Math.sin(th));
                const dir = new THREE.Vector3(-Math.sin(th) * polarity, 0, -Math.cos(th) * polarity);
                addArrowCone(group, pos, dir, 0x22d3ee, 0.06, 0.18);
              });
            }
          };

          drawRingAtY(0.03, 0.95 - frac * 0.25, true);
          if (i % 2 === 0) {
            drawRingAtY(1.25, 0.28, false);
            drawRingAtY(-1.25, 0.28, false);
          }
        }
      }

      // 3D Probe Compass along +X radial axis
      const rMapped = 0.52 + ((compassDist - 1) / 4) * 1.68;
      // Radial distance line
      const radialCurve = new THREE.LineCurve3(new THREE.Vector3(0, 0.04, 0), new THREE.Vector3(rMapped, 0.04, 0));
      group.add(
        new THREE.Mesh(
          new THREE.TubeGeometry(radialCurve, 4, 0.015, 6, false),
          new THREE.MeshBasicMaterial({ color: 0x94a3b8 })
        )
      );

      const compassGroup = new THREE.Group();
      compassGroup.position.set(rMapped, 0.14, 0);

      // Compass housing
      const dial = new THREE.Mesh(
        new THREE.CylinderGeometry(0.34, 0.36, 0.1, 28),
        new THREE.MeshStandardMaterial({ color: 0x0f172a, metalness: 0.6, roughness: 0.3 })
      );
      compassGroup.add(dial);

      const rim = new THREE.Mesh(
        new THREE.TorusGeometry(0.35, 0.028, 10, 32),
        new THREE.MeshStandardMaterial({ color: 0x94a3b8, metalness: 0.85, roughness: 0.2 })
      );
      rim.rotation.x = Math.PI / 2;
      rim.position.y = 0.05;
      compassGroup.add(rim);

      // Needle tangent direction at (+r, 0, 0): (0, 0, -polarity)
      const needleDir = current > 0 ? new THREE.Vector3(0, 0, -polarity) : new THREE.Vector3(1, 0, 0);
      addArrowCone(compassGroup, needleDir.clone().multiplyScalar(0.14).add(new THREE.Vector3(0, 0.09, 0)), needleDir, 0xf43f5e, 0.065, 0.26);
      addArrowCone(
        compassGroup,
        needleDir.clone().multiplyScalar(-0.14).add(new THREE.Vector3(0, 0.09, 0)),
        needleDir.clone().negate(),
        0xe2e8f0,
        0.065,
        0.26
      );

      group.add(compassGroup);
    }

    // =========================================================================
    // TAB 3: 3D CIRCULAR CURRENT-CARRYING COIL (EXACT CIRCULAR FIELD RINGS)
    // =========================================================================
    else if (activeTab === 'loop') {
      const R = 2.0;

      // Stack tightly bundled copper rings in the YZ-plane according to loopTurns
      const bundleWidth = Math.min(0.36, (loopTurns - 1) * 0.042);
      for (let t = 0; t < loopTurns; t++) {
        const xOff = loopTurns === 1 ? 0 : -bundleWidth / 2 + (t / (loopTurns - 1)) * bundleWidth;
        const torus = new THREE.Mesh(new THREE.TorusGeometry(R, 0.052, 14, 72), copperMat);
        torus.rotation.y = Math.PI / 2; // Align ring into YZ plane
        torus.position.x = xOff;
        group.add(torus);
      }

      // Bottom vertical feed leads
      const lead1 = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.04, 0.75, 10), copperMat);
      lead1.position.set(-0.08, -R - 0.35, 0);
      const lead2 = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.04, 0.75, 10), copperMat);
      lead2.position.set(0.08, -R - 0.35, 0);
      group.add(lead1, lead2);

      // Current arrowheads along the circular copper coil
      // Param: P(phi) = (0, R cos phi, R sin phi); +t moves Top(+Y) -> Left(+Z) -> Anti-Clockwise from +X
      if (current > 0) {
        [0, Math.PI / 2, Math.PI, (3 * Math.PI) / 2].forEach((phi) => {
          const pos = new THREE.Vector3(0, R * Math.cos(phi), R * Math.sin(phi));
          const tan = new THREE.Vector3(0, -Math.sin(phi) * polarity, Math.cos(phi) * polarity);
          addArrowCone(group, pos, tan, 0xf59e0b, 0.095, 0.26);
        });
      }

      // STRICTLY CIRCULAR CONCENTRIC MAGNETIC FIELD RINGS WRAPPING AROUND THE COIL
      if (current > 0) {
        const bNorm = Math.min(1, (current * loopTurns) / 80);
        const ringLevels = bNorm < 0.3 ? 1 : bNorm < 0.65 ? 2 : 3;

        // Radii `a` and slight inward shifts `s` keeping every single ring 100% circular
        const levelSpecs = [
          { a: 0.34, s: 0.0, opacity: 0.95, tubeR: 0.02 },
          { a: 0.62, s: 0.14, opacity: 0.78, tubeR: 0.017 },
          { a: 0.94, s: 0.34, opacity: 0.58, tubeR: 0.015 },
        ];

        const numSlices = 8; // 8 evenly spaced cross-sections around the loop
        const ex = new THREE.Vector3(1, 0, 0);

        for (let k = 0; k < numSlices; k++) {
          const phi = (k / numSlices) * Math.PI * 2;
          const er = new THREE.Vector3(0, Math.cos(phi), Math.sin(phi));
          const wirePos = er.clone().multiplyScalar(R);

          for (let lv = 0; lv < ringLevels; lv++) {
            const { a, s, opacity, tubeR } = levelSpecs[lv];
            const center = wirePos.clone().addScaledVector(er, -s);

            const circlePts: THREE.Vector3[] = [];
            const segs = 48;
            for (let j = 0; j < segs; j++) {
              const theta = (j / segs) * Math.PI * 2;
              const pt = center
                .clone()
                .addScaledVector(er, a * Math.cos(theta))
                .addScaledVector(ex, a * Math.sin(theta));
              circlePts.push(pt);
            }

            const circleCurve = new THREE.CatmullRomCurve3(circlePts, true);
            const ringMat = new THREE.MeshStandardMaterial({
              color: 0x22d3ee,
              emissive: 0x06b6d4,
              emissiveIntensity: 0.35,
              transparent: true,
              opacity,
            });
            group.add(new THREE.Mesh(new THREE.TubeGeometry(circleCurve, 48, tubeR, 6, true), ringMat));

            // Crisp 3D arrowheads inside the coil (theta = PI -> along +polarity * X)
            // and outside the coil (theta = 0 -> along -polarity * X)
            const insidePt = center.clone().addScaledVector(er, -a);
            const outsidePt = center.clone().addScaledVector(er, a);
            addArrowCone(group, insidePt, ex.clone().multiplyScalar(polarity), 0x22d3ee, 0.048, 0.15);
            if (lv === ringLevels - 1 || k % 2 === 0) {
              addArrowCone(group, outsidePt, ex.clone().multiplyScalar(-polarity), 0x38bdf8, 0.046, 0.14);
            }
          }
        }

        // Straight central axial magnetic field line passing cleanly through (0, 0, 0)
        const axisCurve = new THREE.LineCurve3(new THREE.Vector3(-2.7, 0, 0), new THREE.Vector3(2.7, 0, 0));
        const axisMat = new THREE.MeshStandardMaterial({
          color: 0x67e8f9,
          emissive: 0x06b6d4,
          emissiveIntensity: 0.55,
        });
        group.add(new THREE.Mesh(new THREE.TubeGeometry(axisCurve, 12, 0.024, 8, false), axisMat));
        [-1.4, 0, 1.4].forEach((xPos) => {
          addArrowCone(group, new THREE.Vector3(xPos, 0, 0), new THREE.Vector3(polarity, 0, 0), 0x67e8f9, 0.072, 0.22);
        });

        // Clock-Face Rule floating pole badges (+X front = N when polarity=+1)
        addPoleSprite('N', new THREE.Vector3(polarity * 2.6, 0.65, 0));
        addPoleSprite('S', new THREE.Vector3(-polarity * 2.6, 0.65, 0));
      }
    }
  }, [isOpen, activeTab, current, polarity, solenoidTurns, coreType, compassDist, loopTurns]);

  // Synchronized B vs. I Graph Calculations
  const computeGraphData = () => {
    const maxI = 10;
    let slope = 1;
    let baseSlope = 1;
    let maxB = 100;
    let unit = 'rel';
    let baselineLabel = 'Baseline';

    if (activeTab === 'solenoid') {
      const kCore = coreType === 'iron' ? 2.5 : 1.0;
      slope = (solenoidTurns * kCore) / 4; // max ~10 -> B_max = 100
      baseSlope = 8 / 4; // Air, N=8
      maxB = 100;
      unit = 'mT (rel)';
      baselineLabel = 'Air, N=8';
    } else if (activeTab === 'conductor') {
      slope = 20 / compassDist; // exact mu0*I/(2pi*r) in uT with r in cm
      baseSlope = 20 / 2.5;
      maxB = 200;
      unit = 'μT';
      baselineLabel = 'r = 2.5 cm';
    } else {
      slope = loopTurns * 1.2; // max 12 -> B_max = 120
      baseSlope = 4 * 1.2; // N=4
      maxB = 120;
      unit = 'μT (rel)';
      baselineLabel = 'N = 4';
    }

    const activeB = polarity * slope * current;
    return { maxI, slope, baseSlope, maxB, activeB, unit, baselineLabel };
  };

  const g = computeGraphData();
  const gx = (valI: number) => 44 + (valI / g.maxI) * 196;
  const gy = (valB: number) => 95 - Math.max(-1, Math.min(1, valB / g.maxB)) * 75;

  const densityLabel =
    current === 0
      ? 'Zero Field'
      : Math.abs(g.activeB) / g.maxB < 0.3
      ? 'Weak / Sparse'
      : Math.abs(g.activeB) / g.maxB < 0.65
      ? 'Moderate'
      : 'Strong & Dense';

  return (
    <div className="my-5 rounded-xl border border-cyan-500/30 bg-[#0b1120] shadow-lg overflow-hidden">
      {/* Collapsible Header Bar */}
      <button
        type="button"
        onClick={() => setIsOpen((v) => !v)}
        className="w-full flex items-center justify-between px-4 py-3.5 text-left bg-gradient-to-r from-slate-900 via-[#0f172a] to-cyan-950/40 hover:from-slate-800/90 transition-colors"
      >
        <div className="flex items-center gap-3">
          <span className="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-cyan-500/15 border border-cyan-400/30 text-cyan-300 text-sm font-bold">
            3D
          </span>
          <div>
            <div className="text-sm font-semibold text-slate-100">{title}</div>
            <div className="text-xs text-slate-400">{subtitle}</div>
          </div>
        </div>
        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-cyan-500/15 text-cyan-300 border border-cyan-400/30">
          {isOpen ? 'Close 3D Lab ▴' : 'Open 3D Lab ▾'}
        </span>
      </button>

      {isOpen && (
        <div className="p-4 space-y-4 border-t border-slate-800">
          {/* Top 3-Tab Switcher & Global Actions */}
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex flex-wrap gap-1.5">
              {(
                [
                  { id: 'solenoid', label: '1. 3D Solenoid' },
                  { id: 'conductor', label: '2. Straight Wire' },
                  { id: 'loop', label: '3. Circular Coil' },
                ] as const
              ).map((t) => (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => {
                    stopSweep();
                    setActiveTab(t.id);
                  }}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                    activeTab === t.id
                      ? 'bg-cyan-500 text-slate-950 shadow-sm shadow-cyan-500/30'
                      : 'bg-slate-800/80 text-slate-300 hover:bg-slate-700'
                  }`}
                >
                  {t.label}
                </button>
              ))}
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setIsPlaying((p) => !p)}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold border transition-all ${
                  isPlaying
                    ? 'bg-amber-500/20 text-amber-300 border-amber-400/40'
                    : 'bg-emerald-500/15 text-emerald-300 border-emerald-400/30 hover:bg-emerald-500/25'
                }`}
              >
                {isPlaying ? '⏸ Pause Sweep' : '▶ Auto-Sweep I'}
              </button>
              <button
                type="button"
                onClick={() => {
                  stopSweep();
                  setPolarity((p) => (p === 1 ? -1 : 1));
                }}
                className="px-3 py-1.5 rounded-lg text-xs font-semibold bg-rose-500/15 text-rose-300 border border-rose-400/30 hover:bg-rose-500/25"
              >
                ⇄ Flip Current
              </button>
              <button
                type="button"
                onClick={() => resetCameraForTab(activeTab)}
                className="px-2.5 py-1.5 rounded-lg text-xs font-medium bg-slate-800 text-slate-300 border border-slate-700 hover:bg-slate-700"
              >
                Reset View
              </button>
            </div>
          </div>

          {/* Main Responsive Split: 3D Viewport + Synchronized B-I Graph */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
            {/* 3D Canvas Container */}
            <div className="lg:col-span-8 relative rounded-xl border border-slate-800 bg-[#0b1120] overflow-hidden">
              <div ref={mountRef} className="w-full h-[340px] sm:h-[380px] cursor-grab active:cursor-grabbing" />
              <div className="pointer-events-none absolute top-2.5 left-3 flex flex-wrap gap-1.5">
                <span className="px-2 py-0.5 rounded bg-slate-900/80 border border-slate-700 text-[11px] text-slate-300">
                  Drag to Rotate 360° • Scroll to Zoom
                </span>
                <span className="px-2 py-0.5 rounded bg-cyan-950/80 border border-cyan-500/30 text-[11px] text-cyan-300 font-medium">
                  {activeTab === 'solenoid'
                    ? polarity === 1
                      ? 'Right End: N • Left End: S'
                      : 'Left End: N • Right End: S'
                    : activeTab === 'conductor'
                    ? polarity === 1
                      ? 'Current Up (↑) → Anti-Clockwise B'
                      : 'Current Down (↓) → Clockwise B'
                    : polarity === 1
                    ? 'Front Face: N (Anti-Clockwise I)'
                    : 'Front Face: S (Clockwise I)'}
                </span>
              </div>
            </div>

            {/* Right Panel: Live B vs. I Graph + Sliders */}
            <div className="lg:col-span-4 flex flex-col justify-between gap-3 rounded-xl border border-slate-800 bg-slate-900/70 p-3.5">
              {/* Synchronized B vs. I SVG Plot */}
              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <span className="text-xs font-semibold text-slate-200">Live Signed Graph: B vs. I</span>
                  <span className="text-[11px] font-medium text-cyan-300">{densityLabel}</span>
                </div>
                <svg viewBox="0 0 260 190" className="w-full h-auto rounded-lg bg-[#0b1120] border border-slate-800">
                  {/* Horizontal zero axis */}
                  <line x1="44" y1="95" x2="246" y2="95" stroke="#475569" strokeWidth="1.2" />
                  {/* Vertical B axis */}
                  <line x1="44" y1="14" x2="44" y2="176" stroke="#475569" strokeWidth="1.2" />

                  {/* Labels */}
                  <text x="12" y="24" fill="#38bdf8" fontSize="10" fontWeight="600">+B</text>
                  <text x="12" y="172" fill="#f43f5e" fontSize="10" fontWeight="600">−B</text>
                  <text x="230" y="89" fill="#94a3b8" fontSize="10">I (A)</text>
                  <text x="142" y="108" fill="#64748b" fontSize="9">5A</text>
                  <text x="232" y="108" fill="#64748b" fontSize="9">10A</text>

                  {/* Dashed baseline curve */}
                  <line
                    x1={gx(0)}
                    y1={gy(0)}
                    x2={gx(10)}
                    y2={gy(polarity * g.baseSlope * 10)}
                    stroke="#64748b"
                    strokeWidth="1.2"
                    strokeDasharray="4 4"
                  />
                  <text x="52" y="174" fill="#64748b" fontSize="9">
                    Dashed: {g.baselineLabel}
                  </text>

                  {/* Active B vs I Line */}
                  <line
                    x1={gx(0)}
                    y1={gy(0)}
                    x2={gx(10)}
                    y2={gy(polarity * g.slope * 10)}
                    stroke={polarity === 1 ? '#22d3ee' : '#fb7185'}
                    strokeWidth="2.4"
                  />

                  {/* Drop lines & live dot */}
                  <line
                    x1={gx(current)}
                    y1={95}
                    x2={gx(current)}
                    y2={gy(g.activeB)}
                    stroke="#94a3b8"
                    strokeWidth="1"
                    strokeDasharray="3 3"
                  />
                  <line
                    x1={44}
                    y1={gy(g.activeB)}
                    x2={gx(current)}
                    y2={gy(g.activeB)}
                    stroke="#94a3b8"
                    strokeWidth="1"
                    strokeDasharray="3 3"
                  />
                  <circle
                    cx={gx(current)}
                    cy={gy(g.activeB)}
                    r="5"
                    fill="#f59e0b"
                    stroke="#ffffff"
                    strokeWidth="1.5"
                  />
                </svg>
              </div>

              {/* Controls */}
              <div className="space-y-3">
                {/* Current Slider (All Tabs) */}
                <div>
                  <div className="flex justify-between text-xs mb-1">
                    <span className="text-slate-400 font-medium">Current (I)</span>
                    <span className="text-amber-300 font-semibold">{current.toFixed(1)} A</span>
                  </div>
                  <input
                    type="range"
                    min={0}
                    max={10}
                    step={0.5}
                    value={current}
                    onChange={(e) => {
                      stopSweep();
                      setCurrent(parseFloat(e.target.value));
                    }}
                    className="w-full accent-amber-400 cursor-pointer"
                  />
                </div>

                {/* Tab-Specific Sliders */}
                {activeTab === 'solenoid' && (
                  <>
                    <div>
                      <div className="flex justify-between text-xs mb-1">
                        <span className="text-slate-400 font-medium">Solenoid Turns (N)</span>
                        <span className="text-cyan-300 font-semibold">{solenoidTurns} turns</span>
                      </div>
                      <input
                        type="range"
                        min={4}
                        max={16}
                        step={1}
                        value={solenoidTurns}
                        onChange={(e) => {
                          stopSweep();
                          setSolenoidTurns(parseInt(e.target.value, 10));
                        }}
                        className="w-full accent-cyan-400 cursor-pointer"
                      />
                    </div>
                    <div className="grid grid-cols-2 gap-2">
                      <button
                        type="button"
                        onClick={() => {
                          stopSweep();
                          setCoreType('air');
                        }}
                        className={`py-1.5 rounded-lg text-xs font-semibold border ${
                          coreType === 'air'
                            ? 'bg-cyan-500/20 text-cyan-200 border-cyan-400/50'
                            : 'bg-slate-800 text-slate-400 border-slate-700'
                        }`}
                      >
                        Air Core (1×)
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          stopSweep();
                          setCoreType('iron');
                        }}
                        className={`py-1.5 rounded-lg text-xs font-semibold border ${
                          coreType === 'iron'
                            ? 'bg-cyan-500/20 text-cyan-200 border-cyan-400/50'
                            : 'bg-slate-800 text-slate-400 border-slate-700'
                        }`}
                      >
                        Soft Iron (2.5×)
                      </button>
                    </div>
                  </>
                )}

                {activeTab === 'conductor' && (
                  <div>
                    <div className="flex justify-between text-xs mb-1">
                      <span className="text-slate-400 font-medium">Compass Distance (r)</span>
                      <span className="text-cyan-300 font-semibold">{compassDist.toFixed(1)} cm</span>
                    </div>
                    <input
                      type="range"
                      min={1}
                      max={5}
                      step={0.5}
                      value={compassDist}
                      onChange={(e) => {
                        stopSweep();
                        setCompassDist(parseFloat(e.target.value));
                      }}
                      className="w-full accent-cyan-400 cursor-pointer"
                    />
                  </div>
                )}

                {activeTab === 'loop' && (
                  <div>
                    <div className="flex justify-between text-xs mb-1">
                      <span className="text-slate-400 font-medium">Coil Turns (N)</span>
                      <span className="text-cyan-300 font-semibold">{loopTurns} turns</span>
                    </div>
                    <input
                      type="range"
                      min={1}
                      max={10}
                      step={1}
                      value={loopTurns}
                      onChange={(e) => {
                        stopSweep();
                        setLoopTurns(parseInt(e.target.value, 10));
                      }}
                      className="w-full accent-cyan-400 cursor-pointer"
                    />
                  </div>
                )}

                {/* Readout Strip */}
                <div className="grid grid-cols-2 gap-2 pt-2 border-t border-slate-800 text-xs">
                  <div className="rounded-lg bg-slate-950/70 px-2.5 py-2 border border-slate-800">
                    <div className="text-slate-400 text-[10px]">Magnetic Field B</div>
                    <div className="font-bold text-slate-100">
                      {g.activeB >= 0 ? '+' : ''}
                      {g.activeB.toFixed(1)} {g.unit}
                    </div>
                  </div>
                  <div className="rounded-lg bg-slate-950/70 px-2.5 py-2 border border-slate-800">
                    <div className="text-slate-400 text-[10px]">Scaling Law</div>
                    <div className="font-bold text-cyan-300">
                      {activeTab === 'solenoid'
                        ? 'B ∝ μ · N · I'
                        : activeTab === 'conductor'
                        ? 'B ∝ I / r'
                        : 'B ∝ N · I / R'}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
export const Interactive3DLabDrawer: React.FC<{
  title?: string;
  subtitle?: string;
  children?: React.ReactNode;
  [key: string]: unknown;
}> = ({ title, subtitle, children }) => (
  <>
    {React.Children.map(children, (child) =>
      React.isValidElement(child)
        ? React.cloneElement(
            child as React.ReactElement<Class10Magnetism3DViewerProps>,
            {
              ...(title ? { title } : {}),
              ...(subtitle ? { subtitle } : {}),
            }
          )
        : child
    )}
  </>
);
export default Class10Magnetism3DViewer;