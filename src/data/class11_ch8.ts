import type { PhysicsEntry, PrebuiltDiagram } from './types';

export const CLASS11_CH8_DRIVE_LINK =
  'https://drive.google.com/drive/folders/1-fluxlab-class11-ch8-mechanical-solids';

export const CLASS11_CH8_DIAGRAMS: Record<string, PrebuiltDiagram> = {
  XI11_CH8_THREE_MODES: {
    caption:
      'Figure 8.1: The three fundamental elastic deformation modes — (a) Longitudinal tensile stretching (ΔL/L), (b) Tangential shearing tilt (θ ≈ Δx/L), and (c) Isotropic hydraulic volume compression (−ΔV/V).',
    svg: `
      <svg viewBox="0 0 680 278" class="w-full h-auto max-w-[680px] mx-auto select-none" role="img" aria-label="Longitudinal tensile stretching, tangential shearing strain, and hydraulic volume compression">
        <defs>
          <marker id="xi11-c8-m-cyan" markerWidth="7" markerHeight="5" refX="6" refY="2.5" orient="auto">
            <polygon points="0,0 7,2.5 0,5" fill="#0284c7" />
          </marker>
          <marker id="xi11-c8-m-rose" markerWidth="7" markerHeight="5" refX="6" refY="2.5" orient="auto">
            <polygon points="0,0 7,2.5 0,5" fill="#e11d48" />
          </marker>
          <marker id="xi11-c8-m-indigo" markerWidth="7" markerHeight="5" refX="6" refY="2.5" orient="auto">
            <polygon points="0,0 7,2.5 0,5" fill="#4f46e5" />
          </marker>
        </defs>

        <rect width="680" height="278" rx="16" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5" />
        <text x="340" y="24" text-anchor="middle" fill="#0f172a" font-size="13.5" font-weight="800" font-family="Plus Jakarta Sans, sans-serif">Three Modes of Stress &amp; Strain in Elastic Matter</text>

        <!-- PANEL 1: Longitudinal Tensile -->
        <rect x="18" y="42" width="204" height="220" rx="12" fill="#ffffff" stroke="#e2e8f0" />
        <rect x="30" y="54" width="180" height="22" rx="7" fill="#ecfeff" stroke="#22d3ee" />
        <text x="120" y="69" text-anchor="middle" fill="#155e75" font-size="10" font-weight="800">1. LONGITUDINAL (TENSILE)</text>

        <!-- Rigid top ceiling -->
        <line x1="70" y1="90" x2="170" y2="90" stroke="#334155" stroke-width="3" />
        <!-- Original cylinder + extended bottom dashed -->
        <rect x="104" y="90" width="32" height="72" fill="#bae6fd" stroke="#0284c7" stroke-width="1.8" />
        <rect x="106" y="162" width="28" height="30" fill="#e0f2fe" stroke="#0284c7" stroke-width="1.4" stroke-dasharray="4 3" />
        <!-- Delta L brace & load F -->
        <line x1="146" y1="162" x2="146" y2="192" stroke="#e11d48" stroke-width="1.6" />
        <text x="154" y="180" fill="#be123c" font-size="10" font-weight="800" font-family="JetBrains Mono, monospace">ΔL</text>
        <text x="92" y="130" text-anchor="end" fill="#475569" font-size="10" font-weight="800">L</text>
        <line x1="120" y1="192" x2="120" y2="226" stroke="#e11d48" stroke-width="2.5" marker-end="url(#xi11-c8-m-rose)" />
        <text x="132" y="220" fill="#be123c" font-size="10.2" font-weight="800">F⊥</text>
        <text x="120" y="250" text-anchor="middle" fill="#0369a1" font-size="9.8" font-weight="800" font-family="JetBrains Mono, monospace">ε = ΔL/L • Mod Y</text>

        <!-- PANEL 2: Tangential Shear -->
        <rect x="238" y="42" width="204" height="220" rx="12" fill="#ffffff" stroke="#e2e8f0" />
        <rect x="250" y="54" width="180" height="22" rx="7" fill="#fff1f2" stroke="#fda4af" />
        <text x="340" y="69" text-anchor="middle" fill="#9f1239" font-size="10" font-weight="800">2. SHEARING (TANGENTIAL)</text>

        <!-- Fixed floor -->
        <line x1="274" y1="202" x2="404" y2="202" stroke="#334155" stroke-width="3" />
        <!-- Original dotted rectangle (292..368, y 124..202) -->
        <rect x="292" y="124" width="76" height="78" fill="none" stroke="#94a3b8" stroke-width="1.4" stroke-dasharray="4 3" />
        <!-- Sheared parallelogram shifted +24 at top -->
        <polygon points="292,202 368,202 392,124 316,124" fill="#ffe4e6" fill-opacity="0.72" stroke="#e11d48" stroke-width="2" />
        <line x1="316" y1="112" x2="386" y2="112" stroke="#e11d48" stroke-width="2.4" marker-end="url(#xi11-c8-m-rose)" />
        <text x="352" y="105" text-anchor="middle" fill="#be123c" font-size="10" font-weight="800">F∥ (Tangential)</text>
        <text x="303" y="117" text-anchor="middle" fill="#0f172a" font-size="9.2" font-weight="800">Δx</text>
        <text x="302" y="178" fill="#be123c" font-size="10" font-weight="800" font-style="italic">θ</text>
        <text x="282" y="166" text-anchor="end" fill="#475569" font-size="10" font-weight="800">L</text>
        <text x="340" y="250" text-anchor="middle" fill="#9f1239" font-size="9.8" font-weight="800" font-family="JetBrains Mono, monospace">θ = Δx/L • Mod G</text>

        <!-- PANEL 3: Hydraulic Volume Compression -->
        <rect x="458" y="42" width="204" height="220" rx="12" fill="#ffffff" stroke="#e2e8f0" />
        <rect x="470" y="54" width="180" height="22" rx="7" fill="#eef2ff" stroke="#818cf8" />
        <text x="560" y="69" text-anchor="middle" fill="#312e81" font-size="10" font-weight="800">3. HYDRAULIC (BULK)</text>

        <!-- Outer original dotted circle + compressed inner sphere -->
        <circle cx="560" cy="154" r="42" fill="#eef2ff" fill-opacity="0.45" stroke="#94a3b8" stroke-width="1.5" stroke-dasharray="4 3" />
        <circle cx="560" cy="154" r="30" fill="#c7d2fe" stroke="#4f46e5" stroke-width="2.2" />
        <!-- 4 inward hydrostatic pressure arrows -->
        <line x1="560" y1="90" x2="560" y2="112" stroke="#4f46e5" stroke-width="2.2" marker-end="url(#xi11-c8-m-indigo)" />
        <line x1="560" y1="218" x2="560" y2="196" stroke="#4f46e5" stroke-width="2.2" marker-end="url(#xi11-c8-m-indigo)" />
        <line x1="496" y1="154" x2="518" y2="154" stroke="#4f46e5" stroke-width="2.2" marker-end="url(#xi11-c8-m-indigo)" />
        <line x1="624" y1="154" x2="602" y2="154" stroke="#4f46e5" stroke-width="2.2" marker-end="url(#xi11-c8-m-indigo)" />
        <text x="560" y="158" text-anchor="middle" fill="#312e81" font-size="10" font-weight="800">V − ΔV</text>
        <text x="506" y="142" fill="#4338ca" font-size="9.5" font-weight="800">p</text>
        <text x="560" y="250" text-anchor="middle" fill="#3730a3" font-size="9.8" font-weight="800" font-family="JetBrains Mono, monospace">ε_V = −ΔV/V • Mod B</text>
      </svg>
    `,
  },

  XI11_CH8_STRESS_STRAIN_CURVE: {
    caption:
      'Figure 8.2: Typical Stress–Strain curve for a ductile metal showing Proportional Limit (A), Yield Point (B, σ_y), Plastic Permanent Set (O′), Ultimate Tensile Strength (D, σ_u), Fracture Point (E), and shaded Elastic Energy Density (½σε).',
    svg: `
      <svg viewBox="0 0 725 296" class="w-full h-auto max-w-[725px] mx-auto select-none" role="img" aria-label="Typical tensile stress versus strain curve for a metal showing proportional limit A, yield point B, permanent set O prime, ultimate tensile strength D, and fracture point E">
        <defs>
          <marker id="xi11-c8-ss-ax" markerWidth="7" markerHeight="5" refX="6" refY="2.5" orient="auto">
            <polygon points="0,0 7,2.5 0,5" fill="#334155" />
          </marker>
        </defs>

        <rect width="725" height="296" rx="16" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5" />
        <text x="362.5" y="25" text-anchor="middle" fill="#0f172a" font-size="13.5" font-weight="800" font-family="Inter, sans-serif">Stress–Strain Curve for a Metal (Elastic Limit, Yield, Permanent Set &amp; Fracture)</text>

        <!-- Axes Origin at O(84, 244) -->
        <line x1="76" y1="244" x2="634" y2="244" stroke="#334155" stroke-width="1.8" marker-end="url(#xi11-c8-ss-ax)" />
        <line x1="84" y1="254" x2="84" y2="44" stroke="#334155" stroke-width="1.8" marker-end="url(#xi11-c8-ss-ax)" />
        <text x="642" y="248" fill="#0f172a" font-size="11" font-weight="700">Strain (ε)</text>
        <text x="84" y="36" text-anchor="middle" fill="#0f172a" font-size="11" font-weight="700">Stress (σ)</text>
        <text x="76" y="258" text-anchor="end" fill="#475569" font-size="10" font-weight="800">O</text>

        <!-- Shaded Elastic Energy Density Triangle under OA: O(84,244) -> A(144,126) -> (144,244) -->
        <polygon points="84,244 144,126 144,244" fill="#cffafe" fill-opacity="0.78" stroke="#06b6d4" stroke-width="1.2" />
        <text x="122" y="220" text-anchor="middle" fill="#155e75" font-size="8.8" font-weight="800">u=½σε</text>

        <!-- Curve Segments:
             O(84,244) -> A(144,126) linear
             A(144,126) -> B(176,104) curve (yield)
             B(176,104) -> C(250,114) plastic yield kink -> D(432,74) peak UTS -> E(538,118) fracture -->
        <line x1="84" y1="244" x2="144" y2="126" stroke="#0891b2" stroke-width="3.2" stroke-linecap="round" />
        <path d="M 144 126 Q 160 110 176 104 C 214 98, 224 118, 256 112 C 320 96, 376 74, 432 74 C 474 74, 514 96, 538 118" fill="none" stroke="#4f46e5" stroke-width="3.2" stroke-linecap="round" />

        <!-- Dashed Unloading line from C(256, 112) parallel to OA (slope dy/dx = -118/60 = -1.967) -> O' at x = 256 - 132/1.967 = 189 -->
        <line x1="256" y1="112" x2="189" y2="244" stroke="#d97706" stroke-width="2" stroke-dasharray="5 4" />
        <circle cx="189" cy="244" r="4" fill="#d97706" />
        <text x="189" y="260" text-anchor="middle" fill="#b45309" font-size="10" font-weight="800" font-family="JetBrains Mono, monospace">O′ (&lt;1% Perm. Set)</text>

        <!-- Yield Strength sigma_y horizontal dashed -->
        <line x1="84" y1="104" x2="176" y2="104" stroke="#94a3b8" stroke-dasharray="3 3" stroke-width="1.2" />
        <text x="76" y="108" text-anchor="end" fill="#0369a1" font-size="10" font-weight="800" font-family="JetBrains Mono, monospace">σ_y</text>

        <!-- UTS sigma_u horizontal dashed -->
        <line x1="84" y1="74" x2="432" y2="74" stroke="#94a3b8" stroke-dasharray="3 3" stroke-width="1.2" />
        <text x="76" y="78" text-anchor="end" fill="#9f1239" font-size="10" font-weight="800" font-family="JetBrains Mono, monospace">σ_u</text>

        <!-- Point Markers A, B, C, D, E -->
        <circle cx="144" cy="126" r="4.5" fill="#0891b2" stroke="#ffffff" stroke-width="1.4" />
        <text x="132" y="122" text-anchor="end" fill="#0e7490" font-size="10" font-weight="800">A</text>

        <circle cx="176" cy="104" r="4.8" fill="#059669" stroke="#ffffff" stroke-width="1.4" />
        <text x="176" y="92" text-anchor="middle" fill="#065f46" font-size="10" font-weight="800">B (Yield)</text>

        <circle cx="256" cy="112" r="4.2" fill="#d97706" stroke="#ffffff" stroke-width="1.3" />
        <text x="256" y="128" text-anchor="middle" fill="#b45309" font-size="10" font-weight="800">C</text>

        <circle cx="432" cy="74" r="5" fill="#e11d48" stroke="#ffffff" stroke-width="1.4" />
        <text x="432" y="61" text-anchor="middle" fill="#9f1239" font-size="10" font-weight="800">D (UTS)</text>

        <circle cx="538" cy="118" r="5" fill="#7c3aed" stroke="#ffffff" stroke-width="1.4" />
        <text x="546" y="114" fill="#5b21b6" font-size="10" font-weight="800">E (Fracture)</text>

        <!-- Plastic Region & Necking Brackets -->
        <rect x="292" y="164" width="292" height="62" rx="8" fill="#ffffff" stroke="#c7d2fe" />
        <text x="438" y="183" text-anchor="middle" fill="#312e81" font-size="10.2" font-weight="800">B → D: Plastic Strain-Hardening   •   D → E: Necking</text>
        <text x="438" y="201" text-anchor="middle" fill="#0369a1" font-size="9.8" font-weight="700">Ductile: D &amp; E wide apart (Copper, Mild Steel)</text>
        <text x="438" y="216" text-anchor="middle" fill="#be123c" font-size="9.8" font-weight="700">Brittle: Snaps near D (Cast Iron, Glass)</text>
      </svg>
    `,
  },

  XI11_CH8_IBEAM_CRANE: {
    caption:
      'Figure 8.3: Elastic structural applications — (a) Centre-loaded beam bending depression δ = Wl³/(4bd³Y) showing why depth d dominates stiffness (1/d³), and (b) Material-saving I-beam cross-section resisting compression on top and tension below.',
    svg: `
      <svg viewBox="0 0 680 270" class="w-full h-auto max-w-[680px] mx-auto select-none" role="img" aria-label="Centre loaded girder bending sag alongside I-shaped beam cross section showing compression top flange and tension bottom flange">
        <defs>
          <marker id="xi11-c8-ib-w" markerWidth="7" markerHeight="5" refX="6" refY="2.5" orient="auto">
            <polygon points="0,0 7,2.5 0,5" fill="#e11d48" />
          </marker>
        </defs>

        <rect width="680" height="270" rx="16" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5" />
        <text x="340" y="24" text-anchor="middle" fill="#0f172a" font-size="13.5" font-weight="800" font-family="Plus Jakarta Sans, sans-serif">Bridge Girder Bending (δ = Wl³ / 4bd³Y) &amp; I-Section Optimization</text>

        <!-- LEFT: Loaded Bending Beam -->
        <rect x="20" y="42" width="356" height="212" rx="12" fill="#ffffff" stroke="#e2e8f0" />
        <rect x="34" y="54" width="224" height="22" rx="7" fill="#ecfeff" stroke="#22d3ee" />
        <text x="146" y="69" text-anchor="middle" fill="#155e75" font-size="10" font-weight="800">GIRDER SAG AT MIDSPAN: δ ∝ 1 / (b d³ Y)</text>

        <!-- Left & right stone supports -->
        <polygon points="62,158 46,192 78,192" fill="#64748b" />
        <polygon points="334,158 318,192 350,192" fill="#64748b" />
        <!-- Undeflected dashed bar -->
        <line x1="62" y1="146" x2="334" y2="146" stroke="#94a3b8" stroke-width="2" stroke-dasharray="4 3" />
        <!-- Curved deflected beam -->
        <path d="M 62 146 Q 198 186 334 146 L 334 158 Q 198 198 62 158 Z" fill="#bae6fd" stroke="#0284c7" stroke-width="2" />
        <!-- Central load W -->
        <line x1="198" y1="100" x2="198" y2="152" stroke="#e11d48" stroke-width="2.8" marker-end="url(#xi11-c8-ib-w)" />
        <text x="208" y="114" fill="#be123c" font-size="11" font-weight="800">Load W</text>
        <text x="198" y="192" text-anchor="middle" fill="#0369a1" font-size="9.8" font-weight="800">Sag δ</text>
        <text x="198" y="236" text-anchor="middle" fill="#312e81" font-size="9.8" font-weight="700" font-family="JetBrains Mono, monospace">Doubling depth d reduces sag 8×!</text>

        <!-- RIGHT: I-Beam Cross-Section -->
        <rect x="392" y="42" width="268" height="212" rx="12" fill="#ffffff" stroke="#e2e8f0" />
        <rect x="406" y="54" width="212" height="22" rx="7" fill="#eef2ff" stroke="#818cf8" />
        <text x="512" y="69" text-anchor="middle" fill="#312e81" font-size="10" font-weight="800">I-SHAPED GIRDER CROSS-SECTION</text>

        <!-- Crisp I-beam polygon -->
        <path d="M 472 94 L 580 94 L 580 112 L 536 112 L 536 178 L 580 178 L 580 196 L 472 196 L 472 178 L 516 178 L 516 112 L 472 112 Z" fill="#e0e7ff" stroke="#4f46e5" stroke-width="2.2" />
        <!-- Depth d & breadth b callouts -->
        <text x="592" y="106" fill="#be123c" font-size="9.2" font-weight="800">Compression</text>
        <text x="592" y="149" fill="#64748b" font-size="9" font-weight="700">Neutral Axis</text>
        <text x="592" y="191" fill="#047857" font-size="9.2" font-weight="800">Tension</text>
        <text x="456" y="149" text-anchor="end" fill="#312e81" font-size="10" font-weight="800">d</text>
        <text x="526" y="216" text-anchor="middle" fill="#3730a3" font-size="9.5" font-weight="700">Broad flanges carry peak stress</text>
        <text x="526" y="232" text-anchor="middle" fill="#475569" font-size="9" font-weight="600">Hollowed web cuts steel weight &amp; buckling</text>
      </svg>
    `,
  },
};

export const CLASS11_CH8_ENTRIES: PhysicsEntry[] = [
  /* ==========================================================================
     1. CHAPTER NOTES — NCERT PART II CH 8 (RATIONALISED 2026–27 SYLLABUS)
     ========================================================================== */
  {
    id: 'xi-8-not-1',
    classLevel: 'XI',
    chapterNum: 8,
    category: 'derivations',
    blockType: 'definition',
    blockLabel: 'DEFINITION & PHYSICAL LAW',
    title: '8.1 Introduction: Elasticity, Plasticity & Interatomic Forces',
    sourceBadge: 'NCERT §8.1',
    pyqTag: 'Rigid vs. Deformable Solids • Spring–Ball Model',
    content: `<div id="intro-elasticity" class="scroll-mt-32 c11-notes-lines">
<p><strong>Rigid Body:</strong> An ideal abstraction whose inter-particle distances remain fixed under any applied force.</p>
<p><strong>Real Solids:</strong> Deform measurably in length, volume, or shape when stretched, compressed, or bent.</p>
<p><strong>Deforming Force:</strong> An external force that alters a solid's size, shape, or both.</p>
<p><strong>Internal Restoring Force:</strong> Interatomic force opposing deformation; in equilibrium, $F_{\\text{restoring}} = F_{\\text{applied}}$.</p>
<p><strong>Elasticity:</strong> Tendency to regain original size and shape once the load is removed (e.g., <em>steel</em>, <em>phosphor bronze</em>, <em>quartz fibre</em>).</p>
<p><strong>Plasticity:</strong> Tendency to retain permanent deformation after unloading (e.g., <em>putty</em>, <em>wet mud</em>, <em>wax</em>).</p>

<h3>Microscopic Origin: The Spring–Ball Model of a Solid</h3>
<p>In NCERT's <strong>spring–ball model</strong>, atoms inside a solid are modelled as spheres connected to nearest neighbours by tiny elastic springs:</p>
<p><strong>Equilibrium ($r = r_0$):</strong> Atoms sit at stable separation $r_0$, where net interatomic force is zero.</p>
<p><strong>Under Tension ($r > r_0$):</strong> Stretching pulls atoms apart, invoking an <strong>attractive restoring force</strong> back toward $r_0$.</p>
<p><strong>Under Compression ($r < r_0$):</strong> Pushing atoms closer invokes a <strong>strong repulsive restoring force</strong> back toward $r_0$.</p>
</div>

<figure class="c11-tikz-card" id="fig-8-1a-spring-ball">
<svg class="c11-tikz-svg" viewBox="0 0 600 222" width="100%" role="img" aria-label="NCERT Fig. 8.1(a): 3D Spring-Ball cubic lattice model of a solid showing atoms at equilibrium spacing r0 connected by elastic springs, alongside comparison panels for r greater than r0 (attraction) and r less than r0 (repulsion)">
<defs>
<marker id="tk-c8-sb-f" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse">
<path d="M 0 1.2 L 9.5 5 L 0 8.8 z" class="tk-force-f"/>
</marker>
<marker id="tk-c8-sb-v" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse">
<path d="M 0 1.2 L 9.5 5 L 0 8.8 z" class="tk-vel-f"/>
</marker>
<radialGradient id="tk-c8-atom-front" cx="35%" cy="32%" r="68%">
<stop offset="0%" stop-color="#93c5fd"/>
<stop offset="55%" stop-color="#2563eb"/>
<stop offset="100%" stop-color="#1e3a8a"/>
</radialGradient>
<radialGradient id="tk-c8-atom-back" cx="35%" cy="32%" r="68%">
<stop offset="0%" stop-color="#cbd5e1"/>
<stop offset="60%" stop-color="#64748b"/>
<stop offset="100%" stop-color="#334155"/>
</radialGradient>
</defs>

<!-- Divider (generous whitespace after spring label) -->
<line x1="308" y1="16" x2="308" y2="206" class="tk-geom-dashed" stroke-width="1"/>

<!-- Left Panel: 3D Cubic Spring-Ball Lattice -->
<text x="150" y="24" text-anchor="middle" font-size="10.5" font-weight="700" class="tk-ink">3D Spring–Ball Lattice (Equilibrium r₀)</text>

<!-- Back face springs (depth offset +48, -32) -->
<polyline points="116,48 124,42 132,54 140,42 148,54 156,42 164,54 172,42 180,54 188,42 196,48" fill="none" class="tk-muted" stroke="currentColor" stroke-width="1.25" opacity="0.7"/>
<polyline points="116,132 124,126 132,138 140,126 148,138 156,126 164,138 172,126 180,138 188,126 196,132" fill="none" class="tk-muted" stroke="currentColor" stroke-width="1.25" opacity="0.7"/>
<polyline points="116,48 110,56 122,64 110,72 122,80 110,88 122,96 110,104 122,112 110,120 116,132" fill="none" class="tk-muted" stroke="currentColor" stroke-width="1.25" opacity="0.7"/>
<polyline points="196,48 190,56 202,64 190,72 202,80 190,88 202,96 190,104 202,112 190,120 196,132" fill="none" class="tk-muted" stroke="currentColor" stroke-width="1.25" opacity="0.7"/>

<!-- Depth connecting springs -->
<line x1="68" y1="80" x2="116" y2="48" class="tk-geom-dashed" stroke-width="1.35"/>
<line x1="148" y1="80" x2="196" y2="48" class="tk-geom-dashed" stroke-width="1.35"/>
<line x1="68" y1="164" x2="116" y2="132" class="tk-geom-dashed" stroke-width="1.35"/>
<line x1="148" y1="164" x2="196" y2="132" class="tk-geom-dashed" stroke-width="1.35"/>

<!-- Front face coiled springs -->
<polyline points="68,80 76,74 84,86 92,74 100,86 108,74 116,86 124,74 132,86 140,74 148,80" fill="none" class="tk-vel" stroke-width="1.6"/>
<polyline points="68,164 76,158 84,170 92,158 100,170 108,158 116,170 124,158 132,170 140,158 148,164" fill="none" class="tk-vel" stroke-width="1.6"/>
<polyline points="68,80 62,88 74,96 62,104 74,112 62,120 74,128 62,136 74,144 62,152 68,164" fill="none" class="tk-vel" stroke-width="1.6"/>
<polyline points="148,80 142,88 154,96 142,104 154,112 142,120 154,128 142,136 154,144 142,152 148,164" fill="none" class="tk-vel" stroke-width="1.6"/>

<!-- Diagonal springs on front face indicating bond rigidity -->
<line x1="78" y1="88" x2="138" y2="156" class="tk-geom-dashed" stroke-width="0.95" opacity="0.5"/>
<line x1="138" y1="88" x2="78" y2="156" class="tk-geom-dashed" stroke-width="0.95" opacity="0.5"/>

<!-- Back 4 atoms -->
<circle cx="116" cy="48" r="9" fill="url(#tk-c8-atom-back)"/>
<circle cx="196" cy="48" r="9" fill="url(#tk-c8-atom-back)"/>
<circle cx="116" cy="132" r="9" fill="url(#tk-c8-atom-back)"/>
<circle cx="196" cy="132" r="9" fill="url(#tk-c8-atom-back)"/>

<!-- Front 4 atoms -->
<circle cx="68" cy="80" r="11" fill="url(#tk-c8-atom-front)"/>
<circle cx="148" cy="80" r="11" fill="url(#tk-c8-atom-front)"/>
<circle cx="68" cy="164" r="11" fill="url(#tk-c8-atom-front)"/>
<circle cx="148" cy="164" r="11" fill="url(#tk-c8-atom-front)"/>

<!-- Equilibrium spacing r0 dimension line -->
<line x1="68" y1="186" x2="148" y2="186" class="tk-vel" stroke-width="1.3" marker-start="url(#tk-c8-sb-v)" marker-end="url(#tk-c8-sb-v)"/>
<text x="108" y="201" text-anchor="middle" font-size="10" font-weight="700" font-style="italic" class="tk-vel-f">r₀ (F<tspan dy="2" font-size="7.2" font-style="normal">net</tspan><tspan dy="-2"> = 0)</tspan></text>
<!-- Clearly separated legend label with open gap from right grey spring (x=202) and divider (x=308) -->
<text x="218" y="96" text-anchor="start" font-size="8.3" font-weight="600" class="tk-muted">Atoms = spheres</text>
<text x="218" y="110" text-anchor="start" font-size="8.3" font-weight="600" class="tk-muted">Interatomic bonds</text>
<text x="218" y="123" text-anchor="start" font-size="8.3" font-weight="600" class="tk-muted">= elastic springs</text>

<!-- Right Panel: Stretching vs Compression -->
<text x="454" y="24" text-anchor="middle" font-size="10.5" font-weight="700" class="tk-ink">Origin of Restoring Force</text>

<!-- Case 1: Stretched (r > r0) -->
<text x="454" y="54" text-anchor="middle" font-size="9.5" font-weight="700" class="tk-vel-f">Stretched: r &gt; r₀ (Attractive restoring force)</text>
<polyline points="380,82 392,76 404,88 416,76 428,88 440,76 452,88 464,76 476,88 488,76 500,88 512,76 524,82" fill="none" class="tk-vel" stroke-width="1.6"/>
<circle cx="374" cy="82" r="10.5" fill="url(#tk-c8-atom-front)"/>
<circle cx="530" cy="82" r="10.5" fill="url(#tk-c8-atom-front)"/>
<!-- Inward attractive arrows -->
<line x1="390" y1="103" x2="420" y2="103" class="tk-force" stroke-width="1.6" marker-end="url(#tk-c8-sb-f)"/>
<line x1="516" y1="103" x2="486" y2="103" class="tk-force" stroke-width="1.6" marker-end="url(#tk-c8-sb-f)"/>
<text x="453" y="106" text-anchor="middle" font-size="8.5" font-weight="700" class="tk-force-f">pulls back</text>

<!-- Case 2: Compressed (r < r0) -->
<text x="454" y="140" text-anchor="middle" font-size="9.5" font-weight="700" class="tk-force-f">Compressed: r &lt; r₀ (Repulsive restoring force)</text>
<polyline points="426,168 430,160 435,176 440,160 445,176 450,160 455,176 460,160 465,176 470,160 475,176 480,168" fill="none" class="tk-force" stroke-width="1.7"/>
<circle cx="420" cy="168" r="10.5" fill="url(#tk-c8-atom-front)"/>
<circle cx="486" cy="168" r="10.5" fill="url(#tk-c8-atom-front)"/>
<!-- Outward repulsive arrows -->
<line x1="408" y1="168" x2="378" y2="168" class="tk-force" stroke-width="1.6" marker-end="url(#tk-c8-sb-f)"/>
<line x1="498" y1="168" x2="528" y2="168" class="tk-force" stroke-width="1.6" marker-end="url(#tk-c8-sb-f)"/>
<text x="453" y="196" text-anchor="middle" font-size="8.5" font-weight="700" class="tk-muted">pushes back to r₀</text>
</svg>
<figcaption><strong>Fig. 8.1(a) (NCERT):</strong> Spring–ball model of a crystalline solid. Atoms sit at equilibrium separation $r_0$ where net force vanishes; pulling them apart ($r > r_0$) invokes attraction, whereas pushing them closer ($r < r_0$) invokes strong repulsion.</figcaption>
</figure>`,
  },

  {
    id: 'xi-8-not-2',
    classLevel: 'XI',
    chapterNum: 8,
    category: 'derivations',
    blockType: 'definition',
    blockLabel: 'DEFINITION & PHYSICAL LAW',
    title: '8.2 Stress and Strain',
    sourceBadge: 'NCERT §8.2',
    pyqTag: 'NCERT Fig. 8.1(b) • Longitudinal, Shearing & Hydraulic Modes',
    content: `<div id="stress-strain" class="scroll-mt-32 c11-notes-lines">
<p><strong>Stress</strong> is the internal restoring force per unit cross-sectional area developed inside a deformed body (in equilibrium, it equals applied force $F$ per unit area $A$):</p>
</div>

<div class="flux-key-eq-wrap select-text">
<div class="flux-key-eq-card">
<div class="flux-key-eq-math">$$\\sigma = \\frac{F}{A}$$</div>
<span class="flux-key-eq-num" aria-label="Equation (8.1)">(8.1)</span>
</div>
<div class="flux-key-eq-meta">SI Unit: N m⁻² or pascal (Pa) &middot; Dimensions: [M L⁻¹ T⁻²]</div>
<div class="flux-where-legend">
<div class="flux-where-title">Where:</div>
<dl class="flux-where-grid">
<div class="flux-where-item"><dt class="flux-where-sym">$\\sigma$</dt><dd class="flux-where-desc">Normal / restoring stress <span class="flux-where-unit">(N m⁻² or Pa)</span></dd></div>
<div class="flux-where-item"><dt class="flux-where-sym">$F$</dt><dd class="flux-where-desc">Internal restoring force equal to applied force <span class="flux-where-unit">(N)</span></dd></div>
<div class="flux-where-item"><dt class="flux-where-sym">$A$</dt><dd class="flux-where-desc">Cross-sectional area of the body <span class="flux-where-unit">(m²)</span></dd></div>
</dl>
</div>
</div>

<div class="c11-law-box">
<div class="c11-callout-kicker">Conceptual Insight &bull; Stress vs. Fluid Pressure</div>
<p>Same SI unit ($\\text{Pa}$) and dimensions ($[M L^{-1} T^{-2}]$) as pressure, yet distinct: <strong>fluid pressure</strong> is isotropic, whereas <strong>stress</strong> is directional (tensor) and depends on plane orientation.</p>
</div>

<div class="c11-notes-lines">
<p><strong>Strain ($\\varepsilon$):</strong> Fractional change in configuration (change in dimension divided by original dimension)—completely <strong>unitless and dimensionless</strong> ($[M^0 L^0 T^0]$).</p>

<h3>8.2.1 Longitudinal Stress &amp; Longitudinal Strain</h3>
<p>Normal forces $F$ acting perpendicular to the ends (area $A$) of a rod of length $L$ produce <strong>tensile stress</strong> ($+\\Delta L$) when stretched or <strong>compressive stress</strong> ($-\\Delta L$) when shortened:</p>
</div>

<div class="flux-key-eq-wrap select-text">
<div class="flux-key-eq-card">
<div class="flux-key-eq-math">$$\\sigma_{\\text{long}} = \\frac{F}{A}, \\qquad \\varepsilon_{\\text{long}} = \\frac{\\Delta L}{L}$$</div>
<span class="flux-key-eq-num" aria-label="Equation (8.2)">(8.2)</span>
</div>
<div class="flux-key-eq-meta">Longitudinal stress: Pa, [M L⁻¹ T⁻²] &middot; Longitudinal strain: dimensionless, [M⁰ L⁰ T⁰]</div>
<div class="flux-where-legend">
<div class="flux-where-title">Where:</div>
<dl class="flux-where-grid">
<div class="flux-where-item"><dt class="flux-where-sym">$\\sigma_{\\text{long}}$</dt><dd class="flux-where-desc">Longitudinal (tensile / compressive) stress <span class="flux-where-unit">(Pa)</span></dd></div>
<div class="flux-where-item"><dt class="flux-where-sym">$\\varepsilon_{\\text{long}}$</dt><dd class="flux-where-desc">Longitudinal strain <span class="flux-where-unit">(dimensionless)</span></dd></div>
<div class="flux-where-item"><dt class="flux-where-sym">$L$</dt><dd class="flux-where-desc">Original length of the rod or wire <span class="flux-where-unit">(m)</span></dd></div>
<div class="flux-where-item"><dt class="flux-where-sym">$\\Delta L$</dt><dd class="flux-where-desc">Change in length ($+\\Delta L$ tension, $-\\Delta L$ compression) <span class="flux-where-unit">(m)</span></dd></div>
</dl>
</div>
</div>

<div class="c11-notes-lines">
<h3>8.2.2 Tangential (Shearing) Stress &amp; Shearing Strain</h3>
<p>Equal and opposite tangential forces $F_{\\parallel}$ on opposite faces (area $A$, separation $L$) shift the top face laterally by $\\Delta x$ at constant volume, tilting vertical edges by small angle $\\theta$ (radians):</p>
</div>

<div class="flux-key-eq-wrap select-text">
<div class="flux-key-eq-card">
<div class="flux-key-eq-math">$$\\sigma_s = \\frac{F_{\\parallel}}{A}, \\qquad \\varepsilon_s = \\frac{\\Delta x}{L} = \\tan\\theta \\approx \\theta \\quad (\\text{for small } \\theta \\text{ in radians})$$</div>
<span class="flux-key-eq-num" aria-label="Equation (8.3)">(8.3)</span>
</div>
<div class="flux-key-eq-meta">Shearing stress: Pa, [M L⁻¹ T⁻²] &middot; Shearing strain: rad (dimensionless), [M⁰ L⁰ T⁰]</div>
<div class="flux-where-legend">
<div class="flux-where-title">Where:</div>
<dl class="flux-where-grid">
<div class="flux-where-item"><dt class="flux-where-sym">$F_{\\parallel}$</dt><dd class="flux-where-desc">Tangential force parallel to the face <span class="flux-where-unit">(N)</span></dd></div>
<div class="flux-where-item"><dt class="flux-where-sym">$\\Delta x$</dt><dd class="flux-where-desc">Lateral displacement of the shifted face <span class="flux-where-unit">(m)</span></dd></div>
<div class="flux-where-item"><dt class="flux-where-sym">$L$</dt><dd class="flux-where-desc">Perpendicular height between opposite faces <span class="flux-where-unit">(m)</span></dd></div>
<div class="flux-where-item"><dt class="flux-where-sym">$\\theta$</dt><dd class="flux-where-desc">Angular shear tilt <span class="flux-where-unit">(rad, dimensionless)</span></dd></div>
</dl>
</div>
</div>

<div class="c11-notes-lines">
<h3>8.2.3 Hydraulic (Volumetric) Stress &amp; Volume Strain</h3>
<p>Uniform inward excess fluid pressure $\\Delta P$ compresses a solid of volume $V$ isotropically to $V - |\\Delta V|$ with <strong>no change in shape</strong>:</p>
</div>

<div class="flux-key-eq-wrap select-text">
<div class="flux-key-eq-card">
<div class="flux-key-eq-math">$$\\sigma_h = \\Delta P, \\qquad \\varepsilon_v = \\frac{\\Delta V}{V}$$</div>
<span class="flux-key-eq-num" aria-label="Equation (8.4)">(8.4)</span>
</div>
<div class="flux-key-eq-meta">Hydraulic stress: Pa, [M L⁻¹ T⁻²] &middot; Volume strain: dimensionless, [M⁰ L⁰ T⁰]</div>
<div class="flux-where-legend">
<div class="flux-where-title">Where:</div>
<dl class="flux-where-grid">
<div class="flux-where-item"><dt class="flux-where-sym">$\\sigma_h$</dt><dd class="flux-where-desc">Hydraulic (volumetric) stress <span class="flux-where-unit">(Pa)</span></dd></div>
<div class="flux-where-item"><dt class="flux-where-sym">$\\Delta P$</dt><dd class="flux-where-desc">Uniform excess hydraulic pressure <span class="flux-where-unit">(Pa)</span></dd></div>
<div class="flux-where-item"><dt class="flux-where-sym">$V$</dt><dd class="flux-where-desc">Original undeformed volume <span class="flux-where-unit">(m³)</span></dd></div>
<div class="flux-where-item"><dt class="flux-where-sym">$\\Delta V$</dt><dd class="flux-where-desc">Change in volume under compression <span class="flux-where-unit">(m³)</span></dd></div>
</dl>
</div>
</div>

<figure class="c11-tikz-card" id="fig-8-1-stress-strain">
<svg class="c11-tikz-svg" viewBox="0 0 560 278" width="100%" role="img" aria-label="NCERT Fig. 8.1(b) three-panel diagram comparing (i) Tensile stretching from L to L + ΔL, (ii) Shearing block tilt with Δx and θ, and (iii) Hydraulic isotropic compression under ΔP from V to V - |ΔV|">
<defs>
<linearGradient id="tk-c8-81-wg" x1="0" y1="0" x2="0" y2="1">
<stop offset="0%" class="tk-wg-top"/>
<stop offset="100%" class="tk-wg-bot"/>
</linearGradient>
<marker id="tk-c8-81-f" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse">
<path d="M 0 1.2 L 9.5 5 L 0 8.8 z" class="tk-force-f"/>
</marker>
<marker id="tk-c8-81-v" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse">
<path d="M 0 1.2 L 9.5 5 L 0 8.8 z" class="tk-vel-f"/>
</marker>
</defs>

<!-- Panel dividers -->
<line x1="186" y1="14" x2="186" y2="264" class="tk-geom-dashed" stroke-width="0.95"/>
<line x1="374" y1="14" x2="374" y2="264" class="tk-geom-dashed" stroke-width="0.95"/>

<!-- (i) Tensile -->
<text x="93" y="24" text-anchor="middle" font-size="10.5" font-weight="700" class="tk-ink">(i) Tensile Mode</text>
<line x1="48" y1="46" x2="138" y2="46" class="tk-geom" stroke-width="1.6"/>
<path d="M 54 46 L 60 39 M 68 46 L 74 39 M 82 46 L 88 39 M 96 46 L 102 39 M 110 46 L 116 39 M 124 46 L 130 39" class="tk-geom" stroke-width="0.95"/>
<rect x="74" y="46" width="38" height="130" class="tk-peach-front" stroke-width="1.25"/>
<rect x="75" y="144" width="36" height="31" class="tk-film-tint"/>
<line x1="48" y1="144" x2="140" y2="144" class="tk-geom-dashed" stroke-width="1.05"/>
<line x1="112" y1="176" x2="140" y2="176" class="tk-geom-dashed" stroke-width="0.95"/>
<ellipse cx="93" cy="108" rx="19" ry="4" class="tk-geom-dashed" stroke-width="0.95"/>
<text x="93" y="101" text-anchor="middle" font-size="9.5" font-weight="700" font-style="italic" class="tk-ink tk-halo">A</text>
<line x1="56" y1="49" x2="56" y2="141" class="tk-vel" stroke-width="1.25" marker-start="url(#tk-c8-81-v)" marker-end="url(#tk-c8-81-v)"/>
<text x="48" y="99" text-anchor="end" font-size="10.5" font-weight="700" font-style="italic" class="tk-vel-f tk-halo">L</text>
<line x1="132" y1="147" x2="132" y2="173" class="tk-vel" stroke-width="1.25" marker-start="url(#tk-c8-81-v)" marker-end="url(#tk-c8-81-v)"/>
<text x="139" y="164" text-anchor="start" font-size="10" font-weight="700" font-style="italic" class="tk-vel-f tk-halo">ΔL</text>
<line x1="93" y1="176" x2="93" y2="216" class="tk-force" stroke-width="1.7" marker-end="url(#tk-c8-81-f)"/>
<text x="103" y="206" text-anchor="start" font-size="11" font-weight="700" font-style="italic" class="tk-force-f tk-halo">F</text>
<text x="93" y="244" text-anchor="middle" font-size="9.5" font-weight="700" font-style="italic" class="tk-vel-f">L → L + ΔL</text>
<text x="93" y="261" text-anchor="middle" font-size="8.6" font-weight="600" class="tk-muted">ε_long = ΔL / L</text>

<!-- (ii) Shearing -->
<text x="280" y="24" text-anchor="middle" font-size="10.5" font-weight="700" class="tk-ink">(ii) Shearing Mode</text>
<line x1="216" y1="186" x2="342" y2="186" class="tk-geom" stroke-width="1.6"/>
<path d="M 224 186 L 217 193 M 238 186 L 231 193 M 252 186 L 245 193 M 266 186 L 259 193 M 280 186 L 273 193 M 294 186 L 287 193 M 308 186 L 301 193 M 322 186 L 315 193 M 336 186 L 329 193" class="tk-geom" stroke-width="0.95"/>
<rect x="234" y="88" width="66" height="98" class="tk-geom-dashed" stroke-width="1.1"/>
<polygon points="234,186 300,186 340,88 274,88" class="tk-peach-mid" stroke-width="1.35"/>
<line x1="274" y1="56" x2="340" y2="56" class="tk-force" stroke-width="1.7" marker-end="url(#tk-c8-81-f)"/>
<text x="307" y="48" text-anchor="middle" font-size="10.5" font-weight="700" font-style="italic" class="tk-force-f tk-halo">F∥</text>
<line x1="234" y1="68" x2="234" y2="85" class="tk-geom-dashed" stroke-width="0.9"/>
<line x1="274" y1="68" x2="274" y2="85" class="tk-geom-dashed" stroke-width="0.9"/>
<line x1="237" y1="73" x2="271" y2="73" class="tk-vel" stroke-width="1.2" marker-start="url(#tk-c8-81-v)" marker-end="url(#tk-c8-81-v)"/>
<text x="254" y="66" text-anchor="middle" font-size="9.5" font-weight="700" font-style="italic" class="tk-vel-f tk-halo">Δx</text>
<line x1="218" y1="91" x2="218" y2="183" class="tk-vel" stroke-width="1.25" marker-start="url(#tk-c8-81-v)" marker-end="url(#tk-c8-81-v)"/>
<text x="211" y="141" text-anchor="end" font-size="10.5" font-weight="700" font-style="italic" class="tk-vel-f tk-halo">L</text>
<path d="M 234 134 A 52 52 0 0 1 253 137" class="tk-geom" stroke-width="1.15"/>
<text x="242" y="149" text-anchor="middle" font-size="9.5" font-weight="700" font-style="italic" class="tk-ink tk-halo">θ</text>
<text x="280" y="244" text-anchor="middle" font-size="9.5" font-weight="700" font-style="italic" class="tk-vel-f">θ ≈ Δx / L</text>
<text x="280" y="261" text-anchor="middle" font-size="8.6" font-weight="600" class="tk-muted">Shape tilt • Volume constant</text>

<!-- (iii) Hydraulic -->
<text x="467" y="24" text-anchor="middle" font-size="10.5" font-weight="700" class="tk-ink">(iii) Hydraulic Mode</text>
<rect x="394" y="42" width="146" height="172" rx="10" fill="url(#tk-c8-81-wg)" stroke="none"/>
<rect x="394" y="42" width="146" height="172" rx="10" class="tk-water-line" stroke-width="1.15"/>
<circle cx="467" cy="128" r="36" class="tk-geom-dashed" stroke-width="1.15"/>
<circle cx="467" cy="128" r="23" class="tk-peach-front" stroke-width="1.35"/>
<text x="467" y="131" text-anchor="middle" font-size="8" font-weight="700" font-style="italic" class="tk-ink tk-halo">V−|ΔV|</text>
<text x="511" y="114" text-anchor="start" font-size="9.2" font-weight="700" font-style="italic" class="tk-muted tk-halo">V</text>
<!-- 8 symmetric radial inward pressure arrows -->
<line x1="523" y1="128" x2="505" y2="128" class="tk-force" stroke-width="1.45" marker-end="url(#tk-c8-81-f)"/>
<line x1="507" y1="168" x2="494" y2="155" class="tk-force" stroke-width="1.45" marker-end="url(#tk-c8-81-f)"/>
<line x1="467" y1="184" x2="467" y2="166" class="tk-force" stroke-width="1.45" marker-end="url(#tk-c8-81-f)"/>
<line x1="427" y1="168" x2="440" y2="155" class="tk-force" stroke-width="1.45" marker-end="url(#tk-c8-81-f)"/>
<line x1="411" y1="128" x2="429" y2="128" class="tk-force" stroke-width="1.45" marker-end="url(#tk-c8-81-f)"/>
<line x1="427" y1="88" x2="440" y2="101" class="tk-force" stroke-width="1.45" marker-end="url(#tk-c8-81-f)"/>
<line x1="467" y1="72" x2="467" y2="90" class="tk-force" stroke-width="1.45" marker-end="url(#tk-c8-81-f)"/>
<line x1="507" y1="88" x2="494" y2="101" class="tk-force" stroke-width="1.45" marker-end="url(#tk-c8-81-f)"/>
<text x="467" y="62" text-anchor="middle" font-size="10" font-weight="700" font-style="italic" class="tk-force-f tk-halo">ΔP</text>
<text x="467" y="244" text-anchor="middle" font-size="9.5" font-weight="700" font-style="italic" class="tk-vel-f">V → V − |ΔV|</text>
<text x="467" y="261" text-anchor="middle" font-size="8.6" font-weight="600" class="tk-muted">ε_v = ΔV / V • Shape constant</text>
</svg>
<figcaption><strong>Fig. 8.1(b) (NCERT):</strong> The three fundamental modes of elastic deformation: <em>(i)</em> Tensile elongation ($L \\to L + \\Delta L$), <em>(ii)</em> Tangential shearing tilt ($\\theta \\approx \\Delta x/L$), and <em>(iii)</em> Isotropic hydraulic compression under uniform excess pressure $\\Delta P$ ($V \\to V - |\\Delta V|$).</figcaption>
</figure>

<div class="overflow-x-auto my-3">
<table class="w-full text-left border-collapse text-xs sm:text-sm rounded-xl overflow-hidden border border-slate-200 dark:border-slate-800">
<thead>
<tr class="bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-100">
<th class="px-3 py-2 font-bold border-b border-slate-200 dark:border-slate-700">Deformation Mode</th>
<th class="px-3 py-2 font-bold border-b border-slate-200 dark:border-slate-700">Direction of $F$</th>
<th class="px-3 py-2 font-bold border-b border-slate-200 dark:border-slate-700">Shape Change?</th>
<th class="px-3 py-2 font-bold border-b border-slate-200 dark:border-slate-700">Volume Change?</th>
<th class="px-3 py-2 font-bold border-b border-slate-200 dark:border-slate-700">Stress &amp; Strain Formula</th>
</tr>
</thead>
<tbody class="divide-y divide-slate-200 dark:divide-slate-800">
<tr>
<td class="px-3 py-2 font-semibold">Longitudinal (Tensile / Compressive)</td>
<td class="px-3 py-2">Perpendicular (normal) to area $A$</td>
<td class="px-3 py-2">No (length changes)</td>
<td class="px-3 py-2">Yes (slight)</td>
<td class="px-3 py-2">$\\sigma_{\\text{long}} = F/A,\\quad \\varepsilon_{\\text{long}} = \\Delta L/L$</td>
</tr>
<tr>
<td class="px-3 py-2 font-semibold">Shearing (Tangential)</td>
<td class="px-3 py-2">Parallel (tangential) to face $A$</td>
<td class="px-3 py-2"><strong>Yes</strong> (angular tilt $\\theta$)</td>
<td class="px-3 py-2"><strong>No</strong></td>
<td class="px-3 py-2">$\\sigma_s = F_{\\parallel}/A,\\quad \\varepsilon_s = \\Delta x/L \\approx \\theta$</td>
</tr>
<tr>
<td class="px-3 py-2 font-semibold">Hydraulic (Volumetric)</td>
<td class="px-3 py-2">Uniformly inward on all surfaces</td>
<td class="px-3 py-2"><strong>No</strong> (isotropic)</td>
<td class="px-3 py-2"><strong>Yes</strong></td>
<td class="px-3 py-2">$\\sigma_h = \\Delta P,\\quad \\varepsilon_v = \\Delta V/V$</td>
</tr>
</tbody>
</table>
</div>`,
  },

  {
    id: 'xi-8-not-4',
    classLevel: 'XI',
    chapterNum: 8,
    category: 'derivations',
    blockType: 'definition',
    blockLabel: 'DEFINITION & PHYSICAL LAW',
    title: "8.3 Hooke's Law",
    sourceBadge: 'NCERT §8.3',
    pyqTag: 'Proportional Limit & Modulus of Elasticity',
    content: `<div id="hookes-law" class="scroll-mt-32 c11-law-box">
<div class="c11-callout-kicker">Hooke's Law (Robert Hooke, 1679)</div>
<p><strong>Statement:</strong> For small deformations within the <strong>proportional limit</strong>, the internal restoring stress is directly proportional to the corresponding strain.</p>
</div>

<div class="flux-key-eq-wrap select-text">
<div class="flux-key-eq-card">
<div class="flux-key-eq-math">$$\\sigma \\propto \\varepsilon \\implies \\sigma = k\\,\\varepsilon \\quad \\text{or} \\quad k = \\frac{\\sigma}{\\varepsilon}$$</div>
<span class="flux-key-eq-num" aria-label="Equation (8.5)">(8.5)</span>
</div>
<div class="flux-key-eq-meta">SI Unit of k: N m⁻² (Pa) &middot; Dimensions: [M L⁻¹ T⁻²]</div>
<div class="flux-where-legend">
<div class="flux-where-title">Where:</div>
<dl class="flux-where-grid">
<div class="flux-where-item"><dt class="flux-where-sym">$\\sigma$</dt><dd class="flux-where-desc">Applied / internal restoring stress <span class="flux-where-unit">(Pa)</span></dd></div>
<div class="flux-where-item"><dt class="flux-where-sym">$\\varepsilon$</dt><dd class="flux-where-desc">Corresponding strain <span class="flux-where-unit">(dimensionless)</span></dd></div>
<div class="flux-where-item"><dt class="flux-where-sym">$k$</dt><dd class="flux-where-desc"><strong>Modulus of elasticity</strong> — intrinsic constant <span class="flux-where-unit">(Pa)</span></dd></div>
</dl>
</div>
</div>

<div class="c11-notes-lines">
<p>The constant of proportionality $k$ depends solely on the <strong>nature of the material</strong> and its <strong>temperature</strong>; it is completely independent of the body's length, radius, or cross-sectional area.</p>
</div>

<div class="c11-law-box">
<div class="c11-callout-kicker">Important NCERT Caveat &bull; Empirical, Not Universal</div>
<p>Hooke's law is an <strong>empirical law</strong>, not a universal law of nature—rubber and biological tissues (<strong>elastomers</strong>) recover reversibly over large strains with no linear region.</p>
</div>

<div class="c11-trap-box">
<div class="c11-callout-kicker">Exam Trap &bull; Axis-Swap Slope</div>
<p>When stress is plotted on the vertical axis and strain on the horizontal axis, $\\text{slope} = k$. If a board question plots strain on the vertical axis and stress on the horizontal axis, then $\\text{slope} = 1/k$.</p>
</div>`,
  },

  {
    id: 'xi-8-not-5',
    classLevel: 'XI',
    chapterNum: 8,
    category: 'derivations',
    blockType: 'concept',
    blockLabel: 'CONCEPT & CURVE ANALYSIS',
    title: '8.4 Stress–Strain Curve',
    sourceBadge: 'NCERT §8.4',
    pyqTag: 'NCERT Figs. 8.2 & 8.3 • Ductile, Brittle & Elastomers',
    content: `<div id="stress-strain-curve" class="scroll-mt-32 c11-notes-lines">
<p>Gradually loading a uniform test wire and plotting tensile stress $\\sigma$ against longitudinal strain $\\varepsilon$ produces the characteristic <strong>stress–strain curve</strong>:</p>
</div>

<figure class="c11-tikz-card" id="fig-8-2-stress-strain-curve">
<svg class="c11-tikz-svg" viewBox="0 0 580 296" width="100%" role="img" aria-label="NCERT Fig. 8.2 stress-strain curve for a ductile metal showing shaded elastic energy triangle under O to A, proportional limit A, yield point B (σ_y), plastic point C unloading parallel to OA to O prime leaving permanent set OO prime less than 1%, ultimate tensile strength D (σ_u), and fracture point E">
<defs>
<marker id="tk-c8-82-v" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse">
<path d="M 0 1.2 L 9.5 5 L 0 8.8 z" class="tk-vel-f"/>
</marker>
</defs>

<!-- Shaded Elastic Energy Density Triangle under O -> A -->
<polygon points="68,224 140,128 140,224" class="tk-film-tint"/>
<!-- Subtle Elastic band A -> B -->
<path d="M 140 128 Q 154 106 170 100 V 224 H 140 Z" class="tk-film-tint" opacity="0.55"/>
<!-- Plastic Region B -> E -->
<path d="M 170 100 C 190 96 202 108 218 104 C 258 90 292 54 330 54 C 364 54 386 76 408 100 V 224 H 170 Z" class="tk-film-stretch"/>

<!-- Axes with generous right padding so 'Strain (ε)' never clips -->
<line x1="60" y1="224" x2="452" y2="224" class="tk-geom" stroke-width="1.5" marker-end="url(#tk-c8-82-v)"/>
<line x1="68" y1="230" x2="68" y2="24" class="tk-geom" stroke-width="1.5" marker-end="url(#tk-c8-82-v)"/>
<text x="462" y="228" text-anchor="start" font-size="10.8" font-weight="700" class="tk-ink">Strain (ε)</text>
<text x="68" y="16" text-anchor="middle" font-size="10.5" font-weight="700" class="tk-ink">Stress (σ)</text>
<text x="58" y="237" text-anchor="end" font-size="10" font-weight="700" class="tk-ink">O</text>

<!-- Stress-strain curve segments -->
<line x1="68" y1="224" x2="140" y2="128" class="tk-vel" stroke-width="2.4"/>
<path d="M 140 128 Q 154 106 170 100 C 190 96 202 108 218 104 C 258 90 292 54 330 54 C 364 54 386 76 408 100" fill="none" class="tk-force" stroke-width="2.4"/>

<!-- Dashed unloading parallel to OA from C(218,104) down to O'(128,224) -->
<line x1="218" y1="104" x2="128" y2="224" class="tk-geom-dashed" stroke-width="1.35"/>

<!-- Horizontal dashed levels sigma_y and sigma_u -->
<line x1="68" y1="100" x2="170" y2="100" class="tk-geom-dashed" stroke-width="1.1"/>
<text x="58" y="103" text-anchor="end" font-size="10.5" font-weight="700" font-style="italic" class="tk-vel-f tk-halo">σ<tspan dy="2.5" font-size="8">y</tspan></text>
<line x1="68" y1="54" x2="330" y2="54" class="tk-geom-dashed" stroke-width="1.1"/>
<text x="58" y="58" text-anchor="end" font-size="10.5" font-weight="700" font-style="italic" class="tk-force-f tk-halo">σ<tspan dy="2.5" font-size="8">u</tspan></text>

<!-- Region labels -->
<text x="116" y="198" text-anchor="middle" font-size="7.6" font-weight="700" class="tk-vel-f tk-halo">Energy</text>
<text x="116" y="209" text-anchor="middle" font-size="7.6" font-weight="700" class="tk-vel-f tk-halo">u = ½σε</text>
<text x="98" y="128" text-anchor="middle" font-size="8" font-weight="600" font-style="italic" class="tk-vel-f tk-halo">Proportional</text>
<text x="98" y="139" text-anchor="middle" font-size="8" font-weight="600" font-style="italic" class="tk-vel-f tk-halo">limit (O–A)</text>
<text x="298" y="210" text-anchor="middle" font-size="9" font-weight="700" class="tk-force-f tk-halo">Plastic Region</text>

<!-- Landmark points A, B, C, O', D, E -->
<circle cx="140" cy="128" r="3.6" class="tk-vel-f"/>
<text x="131" y="122" text-anchor="end" font-size="10" font-weight="700" class="tk-ink tk-halo">A</text>

<circle cx="170" cy="100" r="3.8" class="tk-vel-f"/>
<text x="166" y="86" text-anchor="middle" font-size="9.2" font-weight="700" class="tk-ink tk-halo">B (Yield point)</text>

<circle cx="218" cy="104" r="3.8" class="tk-force-f"/>
<text x="223" y="93" text-anchor="start" font-size="10" font-weight="700" class="tk-force-f tk-halo">C</text>

<circle cx="128" cy="224" r="3.4" class="tk-ink"/>
<text x="128" y="240" text-anchor="middle" font-size="10" font-weight="700" class="tk-ink tk-halo">O′</text>
<line x1="70" y1="251" x2="126" y2="251" class="tk-vel" stroke-width="1.2" marker-start="url(#tk-c8-82-v)" marker-end="url(#tk-c8-82-v)"/>
<text x="112" y="266" text-anchor="middle" font-size="8.4" font-weight="600" class="tk-muted tk-halo">OO′ = Permanent set (&lt; 1%)</text>

<circle cx="330" cy="54" r="4" class="tk-force-f"/>
<text x="330" y="39" text-anchor="middle" font-size="9.5" font-weight="700" class="tk-force-f tk-halo">D (Ultimate strength)</text>

<circle cx="408" cy="100" r="3.8" class="tk-ink"/>
<text x="416" y="103" text-anchor="start" font-size="9.5" font-weight="700" class="tk-ink tk-halo">E (Fracture)</text>
<text x="336" y="282" text-anchor="middle" font-size="8.8" font-weight="600" class="tk-muted">Brittle: D &amp; E close &nbsp;&bull;&nbsp; Ductile: D &amp; E far apart</text>
</svg>
<figcaption><strong>Fig. 8.2 (NCERT):</strong> Typical stress–strain curve for a ductile metal showing proportional limit $A$ (with shaded elastic energy density triangle $u = \\frac{1}{2}\\sigma\\varepsilon$ under $OA$), yield point $B$ ($\\sigma_y$), unloading line $CO'$ leaving permanent set $OO' \\lt 1\\%$, ultimate tensile strength $D$ ($\\sigma_u$), and fracture point $E$.</figcaption>
</figure>

<div class="c11-notes-lines">
<p><strong>$O \\to A$ (Proportional Limit):</strong> Linear; Hooke's law holds strictly with slope $Y$, and unloading retraces $A \\to O$.</p>
<p><strong>$A \\to B$ (Elastic Limit / Yield Point):</strong> Non-linear yet still fully elastic; stress at $B$ is the <strong>yield strength ($\\sigma_y$)</strong>.</p>
<p><strong>$B \\to C$ (Plastic Flow &amp; Permanent Set):</strong> Unloading from $C$ follows $CO' \\parallel OA$, leaving residual strain $OO' < 1\\%$ (<strong>permanent set</strong>).</p>
<p><strong>$D$ (Ultimate Tensile Strength, $\\sigma_u$):</strong> Maximum nominal stress the specimen sustains before localized thinning begins.</p>
<p><strong>$D \\to E$ (Necking &amp; Fracture):</strong> Localized necking drives rapid elongation under falling nominal stress until fracture at $E$.</p>
</div>

<div class="overflow-x-auto my-3">
<table class="w-full text-left border-collapse text-xs sm:text-sm rounded-xl overflow-hidden border border-slate-200 dark:border-slate-800">
<thead>
<tr class="bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-100">
<th class="px-3 py-2 font-bold border-b border-slate-200 dark:border-slate-700">Material Class</th>
<th class="px-3 py-2 font-bold border-b border-slate-200 dark:border-slate-700">Positions of $D$ &amp; $E$</th>
<th class="px-3 py-2 font-bold border-b border-slate-200 dark:border-slate-700">Characteristic Behaviour</th>
<th class="px-3 py-2 font-bold border-b border-slate-200 dark:border-slate-700">NCERT Examples</th>
</tr>
</thead>
<tbody class="divide-y divide-slate-200 dark:divide-slate-800">
<tr>
<td class="px-3 py-2 font-semibold">Ductile</td>
<td class="px-3 py-2">$D$ and $E$ are <strong>far apart</strong></td>
<td class="px-3 py-2">Undergoes large plastic deformation before fracture; easily drawn into wires</td>
<td class="px-3 py-2">Copper, Mild Steel, Gold</td>
</tr>
<tr>
<td class="px-3 py-2 font-semibold">Brittle</td>
<td class="px-3 py-2">$D$ and $E$ are <strong>very close</strong></td>
<td class="px-3 py-2">Fractures abruptly right after reaching ultimate tensile strength $\\sigma_u$</td>
<td class="px-3 py-2">Glass, Cast Iron, Ceramic</td>
</tr>
<tr>
<td class="px-3 py-2 font-semibold">Elastomers</td>
<td class="px-3 py-2"><strong>No plastic region</strong></td>
<td class="px-3 py-2">Large reversible elastic strain (up to $100\\%+$); non-linear J-shaped curve violates Hooke's law</td>
<td class="px-3 py-2">Vulcanised Rubber, <strong>Human Aorta</strong></td>
</tr>
</tbody>
</table>
</div>

<figure class="c11-tikz-card" id="fig-8-3-elastomer-curve">
<svg class="c11-tikz-svg" viewBox="0 0 460 226" width="100%" role="img" aria-label="NCERT Fig. 8.3 stress-strain curve for an elastomer (human aorta) showing characteristic upward-curving J-shaped non-linear elastic curve up to stress 1.0 × 10^6 N m^-2 and strain 1.0">
<defs>
<marker id="tk-c8-83-v" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse">
<path d="M 0 1.2 L 9.5 5 L 0 8.8 z" class="tk-vel-f"/>
</marker>
</defs>

<!-- Axes -->
<line x1="84" y1="186" x2="394" y2="186" class="tk-geom" stroke-width="1.5" marker-end="url(#tk-c8-83-v)"/>
<line x1="90" y1="192" x2="90" y2="26" class="tk-geom" stroke-width="1.5" marker-end="url(#tk-c8-83-v)"/>
<text x="402" y="190" text-anchor="start" font-size="10.5" font-weight="700" class="tk-ink">Strain (ε)</text>
<text x="78" y="32" text-anchor="end" font-size="10" font-weight="700" class="tk-ink">Stress</text>
<text x="78" y="46" text-anchor="end" font-size="8.4" font-weight="600" class="tk-muted">(10<tspan dy="-3" font-size="6.8">6</tspan><tspan dy="3"> N m</tspan><tspan dy="-3" font-size="6.8">−2</tspan><tspan dy="3">)</tspan></text>
<text x="82" y="201" text-anchor="end" font-size="9.5" font-weight="700" class="tk-ink">O</text>

<!-- Subtle grid ticks -->
<line x1="90" y1="68" x2="350" y2="68" class="tk-geom-dashed" stroke-width="0.8" opacity="0.5"/>
<line x1="350" y1="68" x2="350" y2="186" class="tk-geom-dashed" stroke-width="0.8" opacity="0.5"/>

<!-- X-axis ticks: 0.5, 1.0 -->
<line x1="220" y1="182" x2="220" y2="190" class="tk-geom" stroke-width="1.2"/>
<text x="220" y="204" text-anchor="middle" font-size="9.5" font-weight="600" class="tk-ink">0.5</text>
<line x1="350" y1="182" x2="350" y2="190" class="tk-geom" stroke-width="1.2"/>
<text x="350" y="204" text-anchor="middle" font-size="9.5" font-weight="600" class="tk-ink">1.0</text>

<!-- Y-axis ticks: 0.5, 1.0 -->
<line x1="86" y1="127" x2="94" y2="127" class="tk-geom" stroke-width="1.2"/>
<text x="80" y="131" text-anchor="end" font-size="9.5" font-weight="600" class="tk-ink">0.5</text>
<line x1="86" y1="68" x2="94" y2="68" class="tk-geom" stroke-width="1.2"/>
<text x="80" y="72" text-anchor="end" font-size="9.5" font-weight="600" class="tk-ink">1.0</text>

<!-- Characteristic J-shaped upward-curving elastomer curve (0,0) -> (1.0, 1.0e6 Pa) -->
<path d="M 90 186 C 172 184 268 164 350 68" fill="none" class="tk-force" stroke-width="2.5"/>
<circle cx="350" cy="68" r="3.6" class="tk-force-f"/>

<text x="206" y="78" text-anchor="middle" font-size="9.6" font-weight="700" class="tk-force-f">Human Aorta (Elastomer)</text>
<text x="206" y="92" text-anchor="middle" font-size="8.6" font-weight="600" class="tk-muted">J-shaped non-linear elastic curve</text>
<text x="206" y="105" text-anchor="middle" font-size="8.4" font-weight="600" class="tk-muted">(Strain up to 100%, zero plastic region)</text>
</svg>
<figcaption><strong>Fig. 8.3 (NCERT):</strong> Stress–strain curve for the elastic tissue of the <strong>human aorta</strong> (a classic elastomer), exhibiting a characteristic upward-curving J-shape up to stress $1.0 \\times 10^6\\text{ N m}^{-2}$ and strain $1.0$ ($100\\%$), with complete elastic recovery and no well-defined plastic region.</figcaption>
</figure>`,
  },

  {
    id: 'xi-8-not-3',
    classLevel: 'XI',
    chapterNum: 8,
    category: 'derivations',
    blockType: 'definition',
    blockLabel: 'DEFINITION & PHYSICAL LAW',
    title: "8.5.1 Young's Modulus (Y)",
    sourceBadge: 'NCERT §8.5.1',
    pyqTag: 'NCERT Table 8.1 • Steel vs. Rubber • Solids Lab',
    content: `<div id="elastic-moduli" class="scroll-mt-32 c11-notes-lines">
<p>Within the proportional limit, the ratio of stress to its corresponding strain is a material constant called a <strong>modulus of elasticity</strong>. Each modulus depends solely on the nature of the material and its temperature, and is completely independent of the body's length or cross-sectional area.</p>
<p><strong>Young's Modulus ($Y$)</strong> is defined as the ratio of longitudinal (tensile or compressive) stress to longitudinal strain within the proportional limit:</p>
</div>

<div class="flux-key-eq-wrap select-text">
<div class="flux-key-eq-card">
<div class="flux-key-eq-math">$$Y = \\frac{\\sigma}{\\varepsilon} = \\frac{F/A}{\\Delta L/L} = \\frac{FL}{A\\,\\Delta L}$$</div>
<span class="flux-key-eq-num" aria-label="Equation (8.6)">(8.6)</span>
</div>
<div class="flux-key-eq-meta">SI Unit: N m⁻² or pascal (Pa) &middot; Dimensions: [M L⁻¹ T⁻²]</div>
<div class="flux-where-legend">
<div class="flux-where-title">Where:</div>
<dl class="flux-where-grid">
<div class="flux-where-item"><dt class="flux-where-sym">$Y$</dt><dd class="flux-where-desc">Young's modulus (solids only) <span class="flux-where-unit">(N m⁻² or Pa)</span></dd></div>
<div class="flux-where-item"><dt class="flux-where-sym">$F$</dt><dd class="flux-where-desc">Normal deforming / restoring force <span class="flux-where-unit">(N)</span></dd></div>
<div class="flux-where-item"><dt class="flux-where-sym">$L$</dt><dd class="flux-where-desc">Original unstressed length <span class="flux-where-unit">(m)</span></dd></div>
<div class="flux-where-item"><dt class="flux-where-sym">$A$</dt><dd class="flux-where-desc">Uniform cross-sectional area <span class="flux-where-unit">(m²)</span></dd></div>
<div class="flux-where-item"><dt class="flux-where-sym">$\\Delta L$</dt><dd class="flux-where-desc">Change in length <span class="flux-where-unit">(m)</span></dd></div>
</dl>
</div>
</div>

<div class="overflow-x-auto my-3">
<table class="w-full text-left border-collapse text-xs sm:text-sm rounded-xl overflow-hidden border border-slate-200 dark:border-slate-800">
<thead>
<tr class="bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-100">
<th class="px-3 py-2 font-bold border-b border-slate-200 dark:border-slate-700">Solid Material (NCERT Table 8.1)</th>
<th class="px-3 py-2 font-bold border-b border-slate-200 dark:border-slate-700">Young's Modulus $Y$ (Pa)</th>
<th class="px-3 py-2 font-bold border-b border-slate-200 dark:border-slate-700">Relative Stiffness Note</th>
</tr>
</thead>
<tbody class="divide-y divide-slate-200 dark:divide-slate-800">
<tr>
<td class="px-3 py-2 font-semibold">Steel</td>
<td class="px-3 py-2 font-mono">$2.0 \\times 10^{11}$</td>
<td class="px-3 py-2">High stiffness; structural cables &amp; girders</td>
</tr>
<tr>
<td class="px-3 py-2 font-semibold">Copper</td>
<td class="px-3 py-2 font-mono">$1.1 \\times 10^{11}$</td>
<td class="px-3 py-2">Ductile electrical &amp; winding wire</td>
</tr>
<tr>
<td class="px-3 py-2 font-semibold">Aluminium</td>
<td class="px-3 py-2 font-mono">$7.0 \\times 10^{10}$</td>
<td class="px-3 py-2">Lightweight structural &amp; aerospace frames</td>
</tr>
<tr>
<td class="px-3 py-2 font-semibold">Glass</td>
<td class="px-3 py-2 font-mono">$6.5 \\times 10^{10}$</td>
<td class="px-3 py-2">Stiff yet brittle (small plastic zone)</td>
</tr>
<tr>
<td class="px-3 py-2 font-semibold">Bone (tension)</td>
<td class="px-3 py-2 font-mono">$9.4 \\times 10^{9}$</td>
<td class="px-3 py-2">Composite biological solid</td>
</tr>
</tbody>
</table>
</div>

<div class="c11-law-box">
<div class="c11-callout-kicker">CBSE Conceptual Highlight &bull; Why Steel Is More Elastic Than Rubber</div>
<p><strong>Elasticity</strong> measures <em>resistance to deformation and prompt recovery</em>, not stretchiness. For identical $F$, $L$, and $A$, elongation $\\Delta L = FL/(AY)$, so $\\Delta L_{\\text{steel}} \\ll \\Delta L_{\\text{rubber}} \\implies$ <strong>$Y_{\\text{steel}} > Y_{\\text{rubber}}$</strong>.</p>
</div>

<div class="c11-notes-lines">
<h3>Experimental Determination (NCERT Twin-Wire Reference Method)</h3>
<p><strong>Setup:</strong> Two identical long wires hang side by side from a common rigid support—a <strong>reference wire</strong> (constant dead weight + main scale) and an <strong>experimental wire</strong> (slotted load pan + vernier scale).</p>
<p><strong>Why Two Wires?</strong> Any thermal expansion or slight yielding of the support affects both wires equally and cancels out automatically.</p>
<p><strong>Working Formula:</strong></p>
</div>

$$Y = \\frac{MgL}{\\pi r^2 \\Delta L}$$

<div class="flux-where-legend">
<div class="flux-where-title">Where:</div>
<dl class="flux-where-grid">
<div class="flux-where-item"><dt class="flux-where-sym">$M$</dt><dd class="flux-where-desc">Added slotted load mass <span class="flux-where-unit">(kg)</span></dd></div>
<div class="flux-where-item"><dt class="flux-where-sym">$r$</dt><dd class="flux-where-desc">Uniform wire radius <span class="flux-where-unit">(m)</span></dd></div>
<div class="flux-where-item"><dt class="flux-where-sym">$L$</dt><dd class="flux-where-desc">Original wire length <span class="flux-where-unit">(m)</span></dd></div>
<div class="flux-where-item"><dt class="flux-where-sym">$\\Delta L$</dt><dd class="flux-where-desc">Measured vernier extension <span class="flux-where-unit">(m)</span></dd></div>
</dl>
</div>`,
  },

  {
    id: 'xi-8-not-6',
    classLevel: 'XI',
    chapterNum: 8,
    category: 'derivations',
    blockType: 'definition',
    blockLabel: 'DEFINITION & PHYSICAL LAW',
    title: '8.5.2 Shear Modulus (Modulus of Rigidity, G)',
    sourceBadge: 'NCERT §8.5.2',
    pyqTag: 'Tangential Stress • Rigidity • Solids Only',
    content: `<div id="shear-modulus" class="scroll-mt-32 c11-notes-lines">
<p><strong>Shear Modulus ($G$)</strong>—also known as the <strong>modulus of rigidity</strong>—is defined as the ratio of tangential shearing stress to the corresponding shearing strain within the elastic limit. It quantifies a solid's resistance to shape distortion at constant volume.</p>
</div>

<div class="flux-key-eq-wrap select-text">
<div class="flux-key-eq-card">
<div class="flux-key-eq-math">$$G = \\frac{\\sigma_s}{\\varepsilon_s} = \\frac{F_{\\parallel}/A}{\\Delta x/L} = \\frac{F_{\\parallel}}{A\\,\\theta}$$</div>
<span class="flux-key-eq-num" aria-label="Equation (8.7)">(8.7)</span>
</div>
<div class="flux-key-eq-meta">SI Unit: N m⁻² or pascal (Pa) &middot; Dimensions: [M L⁻¹ T⁻²]</div>
<div class="flux-where-legend">
<div class="flux-where-title">Where:</div>
<dl class="flux-where-grid">
<div class="flux-where-item"><dt class="flux-where-sym">$G$</dt><dd class="flux-where-desc">Shear modulus / modulus of rigidity <span class="flux-where-unit">(Pa)</span></dd></div>
<div class="flux-where-item"><dt class="flux-where-sym">$F_{\\parallel}$</dt><dd class="flux-where-desc">Tangential shearing force <span class="flux-where-unit">(N)</span></dd></div>
<div class="flux-where-item"><dt class="flux-where-sym">$A$</dt><dd class="flux-where-desc">Area of face parallel to applied force <span class="flux-where-unit">(m²)</span></dd></div>
<div class="flux-where-item"><dt class="flux-where-sym">$\\Delta x$</dt><dd class="flux-where-desc">Lateral shift of top face relative to fixed base <span class="flux-where-unit">(m)</span></dd></div>
<div class="flux-where-item"><dt class="flux-where-sym">$L$</dt><dd class="flux-where-desc">Perpendicular height between opposite faces <span class="flux-where-unit">(m)</span></dd></div>
<div class="flux-where-item"><dt class="flux-where-sym">$\\theta$</dt><dd class="flux-where-desc">Shear angle, $\\theta \\approx \\Delta x/L$ <span class="flux-where-unit">(rad, dimensionless)</span></dd></div>
</dl>
</div>
</div>

<div class="c11-law-box">
<div class="c11-callout-kicker">Key Physical Insights</div>
<p><strong>Solids Only:</strong> A non-zero shear modulus exists strictly for solids. Ideal static liquids and gases cannot sustain a static tangential shear stress without flowing continuously, so $G = 0$ for fluids at rest.</p>
<p><strong>Comparison with $Y$:</strong> Shearing planes is easier than stretching bonds, so empirically $G \\approx Y/3$ (steel: $G \\approx 8.4 \\times 10^{10}\\text{ Pa}$ vs. $Y \\approx 2.0 \\times 10^{11}\\text{ Pa}$).</p>
</div>`,
  },

  {
    id: 'xi-8-not-7',
    classLevel: 'XI',
    chapterNum: 8,
    category: 'derivations',
    blockType: 'definition',
    blockLabel: 'DEFINITION & PHYSICAL LAW',
    title: '8.5.3 Bulk Modulus (B) & Compressibility (k)',
    sourceBadge: 'NCERT §8.5.3',
    pyqTag: 'Hydraulic Compression • Solids, Liquids & Gases',
    content: `<div id="bulk-modulus" class="scroll-mt-32 c11-notes-lines">
<p><strong>Bulk Modulus ($B$)</strong> is defined as the ratio of uniform hydraulic stress (excess pressure $\\Delta P$) to the resulting fractional volumetric strain within the elastic limit. Unlike $Y$ and $G$, bulk modulus applies to all three states of matter: solids, liquids, and gases.</p>
</div>

<div class="flux-key-eq-wrap select-text">
<div class="flux-key-eq-card">
<div class="flux-key-eq-math">$$B = -\\frac{\\Delta P}{\\Delta V / V} = -\\frac{V\\,\\Delta P}{\\Delta V}$$</div>
<span class="flux-key-eq-num" aria-label="Equation (8.8)">(8.8)</span>
</div>
<div class="flux-key-eq-meta">SI Unit: N m⁻² or pascal (Pa) &middot; Dimensions: [M L⁻¹ T⁻²]</div>
<div class="flux-where-legend">
<div class="flux-where-title">Where:</div>
<dl class="flux-where-grid">
<div class="flux-where-item"><dt class="flux-where-sym">$B$</dt><dd class="flux-where-desc">Bulk modulus <span class="flux-where-unit">(Pa)</span></dd></div>
<div class="flux-where-item"><dt class="flux-where-sym">$\\Delta P$</dt><dd class="flux-where-desc">Increase in uniform hydraulic pressure <span class="flux-where-unit">(Pa)</span></dd></div>
<div class="flux-where-item"><dt class="flux-where-sym">$V$</dt><dd class="flux-where-desc">Original undeformed volume <span class="flux-where-unit">(m³)</span></dd></div>
<div class="flux-where-item"><dt class="flux-where-sym">$\\Delta V$</dt><dd class="flux-where-desc">Resulting change in volume <span class="flux-where-unit">(m³)</span></dd></div>
</dl>
</div>
</div>

<div class="c11-notes-lines">
<p><strong>Physical Meaning of the Negative Sign:</strong> Raising pressure ($\\Delta P > 0$) always reduces volume ($\\Delta V < 0$); the minus sign keeps $B$ <strong>positive</strong> for every stable substance.</p>
<p><strong>Compressibility ($k$):</strong> Reciprocal of bulk modulus—fractional volume decrease per unit pressure increase:</p>
</div>

<div class="flux-key-eq-wrap select-text">
<div class="flux-key-eq-card">
<div class="flux-key-eq-math">$$k = \\frac{1}{B} = -\\frac{1}{\\Delta P}\\left(\\frac{\\Delta V}{V}\\right)$$</div>
<span class="flux-key-eq-num" aria-label="Equation (8.9)">(8.9)</span>
</div>
<div class="flux-key-eq-meta">SI Unit: Pa⁻¹ (or m² N⁻¹) &middot; Dimensions: [M⁻¹ L T²]</div>
<div class="flux-where-legend">
<div class="flux-where-title">Where:</div>
<dl class="flux-where-grid">
<div class="flux-where-item"><dt class="flux-where-sym">$k$</dt><dd class="flux-where-desc">Compressibility (reciprocal of $B$) <span class="flux-where-unit">(Pa⁻¹ or m² N⁻¹)</span></dd></div>
<div class="flux-where-item"><dt class="flux-where-sym">$B$</dt><dd class="flux-where-desc">Bulk modulus <span class="flux-where-unit">(Pa)</span></dd></div>
<div class="flux-where-item"><dt class="flux-where-sym">$\\Delta P$</dt><dd class="flux-where-desc">Uniform excess hydraulic pressure <span class="flux-where-unit">(Pa)</span></dd></div>
<div class="flux-where-item"><dt class="flux-where-sym">$\\Delta V/V$</dt><dd class="flux-where-desc">Fractional volumetric strain <span class="flux-where-unit">(dimensionless)</span></dd></div>
</dl>
</div>
</div>

<div class="c11-law-box">
<div class="c11-callout-kicker">Solids vs. Liquids vs. Gases Ordering</div>
<p><strong>Bulk Modulus:</strong> $B_{\\text{solids}} > B_{\\text{liquids}} \\gg B_{\\text{gases}}$ (tightly bound solids resist compression most).</p>
<p><strong>Compressibility:</strong> $k_{\\text{solids}} < k_{\\text{liquids}} \\ll k_{\\text{gases}}$ (gases are ~$10^6\\times$ more compressible than solids).</p>
</div>`,
  },

  {
    id: 'xi-8-not-8',
    classLevel: 'XI',
    chapterNum: 8,
    category: 'derivations',
    blockType: 'definition',
    blockLabel: 'DEFINITION & PHYSICAL LAW',
    title: "8.5.4 Poisson's Ratio (σ)",
    sourceBadge: 'NCERT §8.5.4',
    pyqTag: 'Lateral vs. Longitudinal Strain • Elastic Constants',
    content: `<div id="poissons-ratio" class="scroll-mt-32 c11-notes-lines">
<p>Stretching a wire of length $L$ and diameter $d$ by $\\Delta L$ causes lateral contraction $\\Delta d < 0$. The ratio of lateral strain ($-\\Delta d/d$) to longitudinal strain ($\\Delta L/L$) defines <strong>Poisson's ratio ($\\sigma$)</strong>:</p>
</div>

<div class="flux-key-eq-wrap select-text">
<div class="flux-key-eq-card">
<div class="flux-key-eq-math">$$\\sigma = \\frac{\\text{Lateral strain}}{\\text{Longitudinal strain}} = -\\frac{\\Delta d / d}{\\Delta L / L}$$</div>
<span class="flux-key-eq-num" aria-label="Equation (8.10)">(8.10)</span>
</div>
<div class="flux-key-eq-meta">Pure Number (Dimensionless) &middot; SI Unit: None &middot; Dimensions: [M⁰ L⁰ T⁰]</div>
<div class="flux-where-legend">
<div class="flux-where-title">Where:</div>
<dl class="flux-where-grid">
<div class="flux-where-item"><dt class="flux-where-sym">$\\sigma$</dt><dd class="flux-where-desc">Poisson's ratio (pure number) <span class="flux-where-unit">(dimensionless)</span></dd></div>
<div class="flux-where-item"><dt class="flux-where-sym">$d, \\Delta d$</dt><dd class="flux-where-desc">Original diameter and lateral contraction <span class="flux-where-unit">(m)</span></dd></div>
<div class="flux-where-item"><dt class="flux-where-sym">$L, \\Delta L$</dt><dd class="flux-where-desc">Original length and longitudinal elongation <span class="flux-where-unit">(m)</span></dd></div>
</dl>
</div>
</div>

<div class="c11-notes-lines">
<p><strong>Theoretical Bounds:</strong> For any isotropic elastic solid, <strong>$-1 < \\sigma \\le 0.5$</strong> (negative sign ensures $\\sigma > 0$ when $\\Delta L > 0$ and $\\Delta d < 0$).</p>
<p><strong>Typical Values:</strong> Engineering metals sit at <strong>$0.28\\text{–}0.30$</strong> (steel), aluminium alloy $\\approx 0.33$, and nearly incompressible rubber approaches $0.50$. For reference: $Y = 2G(1 + \\sigma) = 3B(1 - 2\\sigma)$.</p>
</div>`,
  },

  {
    id: 'xi-8-not-9',
    classLevel: 'XI',
    chapterNum: 8,
    category: 'derivations',
    blockType: 'derivation',
    blockLabel: 'DERIVATION',
    title: '8.5.5 Elastic Potential Energy & Self-Weight Elongation',
    sourceBadge: 'NCERT §8.5.5 · Flowing Derivations',
    pyqTag: 'Strain Energy Density & Self-Weight Elongation',
    content: `<div id="elastic-potential-energy" class="scroll-mt-32"></div>

<section class="flux-flowing-deriv" id="deriv-ch8-elastic-pe">
<div class="flux-flowing-deriv-head">
<span class="flux-flowing-deriv-kicker">Derivation A &bull; Elastic Potential Energy ($U$) &amp; Energy Density ($u$)</span>
</div>
<p>Consider a uniform wire of natural length $L$, area $A$, and Young's modulus $Y$ stretched quasi-statically by a final elongation $\\Delta L$. At any intermediate stretch $x$, Young's modulus relates the internal restoring force $F(x)$ to $x$:</p>

$$\\begin{aligned}
Y &= \\frac{\\text{Tensile stress}}{\\text{Longitudinal strain}} = \\frac{F(x)/A}{x/L} \\\\[6pt]
\\implies F(x) &= \\frac{YA}{L}\\,x
\\end{aligned}$$

<figure class="c11-tikz-card" id="fig-8-3b-work-integral">
<svg class="c11-tikz-svg" viewBox="0 0 490 220" width="100%" role="img" aria-label="Stretched wire of length L with elemental extension dx alongside linear force-extension graph F(x) showing stored elastic potential energy U equal to the shaded triangular area ½FΔL">
<defs>
<marker id="tk-c8-84-f" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse">
<path d="M 0 1.2 L 9.5 5 L 0 8.8 z" class="tk-force-f"/>
</marker>
<marker id="tk-c8-84-v" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse">
<path d="M 0 1.2 L 9.5 5 L 0 8.8 z" class="tk-vel-f"/>
</marker>
</defs>

<line x1="196" y1="12" x2="196" y2="208" class="tk-geom-dashed" stroke-width="0.95"/>
<text x="98" y="22" text-anchor="middle" font-size="10.5" font-weight="700" class="tk-ink">Stretched Wire (L, A, Y)</text>
<line x1="48" y1="38" x2="148" y2="38" class="tk-geom" stroke-width="1.6"/>
<path d="M 54 38 L 59 32 M 66 38 L 71 32 M 78 38 L 83 32 M 90 38 L 95 32 M 102 38 L 107 32 M 114 38 L 119 32 M 126 38 L 131 32 M 138 38 L 143 32" class="tk-geom" stroke-width="0.95"/>
<rect x="85" y="38" width="26" height="98" class="tk-peach-front" stroke-width="1.25"/>
<rect x="87" y="136" width="22" height="44" class="tk-film-tint" stroke-width="1"/>
<rect x="87" y="136" width="22" height="44" class="tk-geom-dashed" stroke-width="1.15"/>
<rect x="87" y="152" width="22" height="9" class="tk-peach-mid" stroke-width="1.1"/>
<line x1="56" y1="41" x2="56" y2="133" class="tk-vel" stroke-width="1.25" marker-start="url(#tk-c8-84-v)" marker-end="url(#tk-c8-84-v)"/>
<text x="49" y="90" text-anchor="end" font-size="10.5" font-weight="700" font-style="italic" class="tk-vel-f tk-halo">L</text>
<line x1="56" y1="139" x2="56" y2="177" class="tk-vel" stroke-width="1.25" marker-start="url(#tk-c8-84-v)" marker-end="url(#tk-c8-84-v)"/>
<text x="49" y="161" text-anchor="end" font-size="10" font-weight="700" font-style="italic" class="tk-vel-f tk-halo">ΔL</text>
<text x="122" y="88" text-anchor="start" font-size="9.5" font-weight="600" class="tk-ink tk-halo">Area A</text>
<line x1="110" y1="156" x2="128" y2="156" class="tk-geom-dashed" stroke-width="0.9"/>
<text x="132" y="160" text-anchor="start" font-size="10" font-weight="700" font-style="italic" class="tk-ink tk-halo">dx</text>
<line x1="98" y1="180" x2="98" y2="212" class="tk-force" stroke-width="1.7" marker-end="url(#tk-c8-84-f)"/>
<text x="108" y="205" text-anchor="start" font-size="10.5" font-weight="700" font-style="italic" class="tk-force-f tk-halo">F</text>

<!-- Right panel: F vs x -->
<text x="342" y="22" text-anchor="middle" font-size="10.5" font-weight="700" class="tk-ink">Force vs. Extension Graph</text>
<polygon points="242,184 426,56 426,184" class="tk-film-tint"/>
<polygon points="344,184 344,113 356,104.7 356,184" class="tk-film-stretch"/>
<polygon points="344,184 344,113 356,104.7 356,184" class="tk-geom-dashed" stroke-width="1"/>
<line x1="236" y1="184" x2="458" y2="184" class="tk-geom" stroke-width="1.45" marker-end="url(#tk-c8-84-v)"/>
<line x1="242" y1="190" x2="242" y2="34" class="tk-geom" stroke-width="1.45" marker-end="url(#tk-c8-84-v)"/>
<line x1="242" y1="56" x2="426" y2="56" class="tk-geom-dashed" stroke-width="1"/>
<line x1="426" y1="56" x2="426" y2="184" class="tk-geom-dashed" stroke-width="1"/>
<line x1="242" y1="184" x2="426" y2="56" class="tk-vel" stroke-width="2.2"/>
<circle cx="426" cy="56" r="3.4" class="tk-vel-f"/>
<text x="464" y="188" text-anchor="start" font-size="10.5" font-weight="700" font-style="italic" class="tk-ink">x</text>
<text x="234" y="197" text-anchor="end" font-size="9.5" font-weight="700" class="tk-ink">O</text>
<text x="234" y="60" text-anchor="end" font-size="10.5" font-weight="700" font-style="italic" class="tk-ink">F</text>
<text x="234" y="42" text-anchor="end" font-size="9.5" font-weight="700" font-style="italic" class="tk-ink">F(x)</text>
<text x="350" y="200" text-anchor="middle" font-size="9.5" font-weight="700" font-style="italic" class="tk-ink">x</text>
<text x="426" y="200" text-anchor="middle" font-size="10" font-weight="700" font-style="italic" class="tk-ink">ΔL</text>
<text x="322" y="88" text-anchor="middle" font-size="9.5" font-weight="700" font-style="italic" class="tk-force-f tk-halo">dW = F(x) dx</text>
<text x="392" y="152" text-anchor="middle" font-size="9.5" font-weight="700" class="tk-vel-f tk-halo">U = Area</text>
<text x="392" y="166" text-anchor="middle" font-size="9.5" font-weight="700" class="tk-vel-f tk-halo">= ½ F ΔL</text>
</svg>
<figcaption><strong>Schematic:</strong> Integrating elemental work $dW = F(x)\\,dx = (YA/L)x\\,dx$ from $x = 0$ to $x = \\Delta L$ equals the shaded right triangle area $U = \\frac{1}{2}F\\,\\Delta L$.</figcaption>
</figure>

<p>The infinitesimal work done in producing an additional small stretch $dx$ is:</p>

$$dW = F(x)\\,dx = \\frac{YA}{L}\\,x\\,dx$$

<p>Integrating from $x = 0$ to the final elongation $x = \\Delta L$ gives the total work stored as elastic potential energy $U$:</p>

$$\\begin{aligned}
U = W &= \\int_0^{\\Delta L} \\frac{YA}{L}\\,x\\,dx \\\\[6pt]
      &= \\frac{YA}{L} \\int_0^{\\Delta L} x\\,dx && \\text{(pull out constant } YA/L\\text{)} \\\\[6pt]
      &= \\frac{YA}{L}\\left[\\frac{x^2}{2}\\right]_0^{\\Delta L} && \\text{(power rule)} \\\\[6pt]
      &= \\frac{YA}{L}\\left(\\frac{(\\Delta L)^2}{2} - 0\\right) && \\text{(substitute limits)} \\\\[6pt]
      &= \\frac{1}{2}\\left(\\frac{YA\\,\\Delta L}{L}\\right)\\Delta L = \\frac{1}{2}\\,F\\,\\Delta L && \\text{(since } F = YA\\,\\Delta L/L\\text{)}
\\end{aligned}$$

<p>Dividing total stored energy $U$ by the wire volume $V = AL$ yields the <strong>elastic energy density ($u$)</strong>:</p>

$$\\begin{aligned}
u = \\frac{U}{AL} &= \\frac{1}{2}\\left(\\frac{F}{A}\\right)\\left(\\frac{\\Delta L}{L}\\right) \\\\[6pt]
                 &= \\frac{1}{2}\\,\\sigma\\,\\varepsilon \\\\[6pt]
                 &= \\frac{1}{2}\\,Y\\varepsilon^2 = \\frac{\\sigma^2}{2Y} && \\text{(using } \\sigma = Y\\varepsilon\\text{)}
\\end{aligned}$$

<div class="flux-key-eq-wrap select-text">
<div class="flux-key-eq-card">
<div class="flux-key-eq-math">$$u = \\frac{U}{AL} = \\frac{1}{2}\\,\\sigma\\,\\varepsilon = \\frac{1}{2}\\,Y\\varepsilon^2 = \\frac{\\sigma^2}{2Y}$$</div>
<span class="flux-key-eq-num" aria-label="Equation (8.11)">(8.11)</span>
</div>
<div class="flux-key-eq-meta">U: J, [M L² T⁻²] &middot; u: J m⁻³, [M L⁻¹ T⁻²]</div>
<div class="flux-where-legend">
<div class="flux-where-title">Where:</div>
<dl class="flux-where-grid">
<div class="flux-where-item"><dt class="flux-where-sym">$U$</dt><dd class="flux-where-desc">Total stored elastic potential energy <span class="flux-where-unit">(J)</span></dd></div>
<div class="flux-where-item"><dt class="flux-where-sym">$u$</dt><dd class="flux-where-desc">Elastic energy density (per unit volume) <span class="flux-where-unit">(J m⁻³)</span></dd></div>
<div class="flux-where-item"><dt class="flux-where-sym">$F$</dt><dd class="flux-where-desc">Final stretching force <span class="flux-where-unit">(N)</span></dd></div>
<div class="flux-where-item"><dt class="flux-where-sym">$\\sigma, \\varepsilon$</dt><dd class="flux-where-desc">Final tensile stress <span class="flux-where-unit">(Pa)</span> &amp; strain <span class="flux-where-unit">(dimensionless)</span></dd></div>
<div class="flux-where-item"><dt class="flux-where-sym">$Y$</dt><dd class="flux-where-desc">Young's modulus <span class="flux-where-unit">(Pa)</span></dd></div>
</dl>
</div>
</div>

<p>Geometrically, within the proportional limit $O \\to A$, the energy density $u$ equals the <strong>area of the shaded triangle under the stress–strain curve</strong> shown in Fig. 8.2.</p>
</section>

<section class="flux-flowing-deriv mt-5" id="deriv-ch8-self-weight">
<div class="flux-flowing-deriv-head">
<span class="flux-flowing-deriv-kicker">Derivation B &bull; Elongation of a Uniform Hanging Rod Under Its Own Weight</span>
</div>
<p>Consider a uniform rod of mass $M$, length $L$, area $A$, and density $\\rho = M/(AL)$ hanging vertically from a rigid ceiling. An infinitesimal slice $dx$ at distance $x$ above the free bottom end supports the weight of the segment below it:</p>

$$\\begin{aligned}
\\lambda &= \\frac{M}{L} && \\text{(mass per unit length)} \\\\[6pt]
m(x) &= \\lambda x = \\frac{M}{L}\\,x && \\text{(mass hanging below } x\\text{)} \\\\[6pt]
F(x) &= m(x)\\,g = \\frac{Mg}{L}\\,x && \\text{(local tensile force)}
\\end{aligned}$$

<p>This tension stretches the slice $dx$ by the infinitesimal elongation:</p>

$$d(\\Delta L) = \\frac{F(x)\\,dx}{AY} = \\frac{Mg}{AYL}\\,x\\,dx$$

<p>Integrating continuously from the free bottom end ($x = 0$) to the rigid support ($x = L$):</p>

$$\\begin{aligned}
\\Delta L &= \\int_0^L \\frac{Mg}{AYL}\\,x\\,dx \\\\[6pt]
         &= \\frac{Mg}{AYL} \\int_0^L x\\,dx && \\text{(pull out constant } Mg/(AYL)\\text{)} \\\\[6pt]
         &= \\frac{Mg}{AYL}\\left[\\frac{x^2}{2}\\right]_0^L && \\text{(power rule)} \\\\[6pt]
         &= \\frac{MgL}{2AY} \\\\[6pt]
         &= \\frac{(\\rho AL)gL}{2AY} = \\frac{\\rho g L^2}{2Y} && \\text{(substitute } M = \\rho AL\\text{)}
\\end{aligned}$$

<div class="flux-key-eq-wrap select-text">
<div class="flux-key-eq-card">
<div class="flux-key-eq-math">$$\\Delta L = \\frac{MgL}{2AY} = \\frac{\\rho g L^2}{2Y}$$</div>
<span class="flux-key-eq-num" aria-label="Equation (8.12)">(8.12)</span>
</div>
<div class="flux-key-eq-meta">SI Unit: m &middot; Dimensions: [L]</div>
<div class="flux-where-legend">
<div class="flux-where-title">Where:</div>
<dl class="flux-where-grid">
<div class="flux-where-item"><dt class="flux-where-sym">$\\Delta L$</dt><dd class="flux-where-desc">Total self-weight elongation <span class="flux-where-unit">(m)</span></dd></div>
<div class="flux-where-item"><dt class="flux-where-sym">$M, \\rho$</dt><dd class="flux-where-desc">Total mass <span class="flux-where-unit">(kg)</span> &amp; density <span class="flux-where-unit">(kg m⁻³)</span></dd></div>
<div class="flux-where-item"><dt class="flux-where-sym">$L, A$</dt><dd class="flux-where-desc">Natural length <span class="flux-where-unit">(m)</span> &amp; cross-sectional area <span class="flux-where-unit">(m²)</span></dd></div>
<div class="flux-where-item"><dt class="flux-where-sym">$g, Y$</dt><dd class="flux-where-desc">Gravitational acceleration <span class="flux-where-unit">(m s⁻²)</span> &amp; Young's modulus <span class="flux-where-unit">(Pa)</span></dd></div>
</dl>
</div>
</div>

<p>Thus, a uniform rod elongates under its own weight by exactly <strong>half</strong> the amount it would stretch if its entire mass $M$ were concentrated as a point load at its bottom end (effectively acting at its centre of mass, $L/2$).</p>
</section>

<div class="c11-trap-box">
<div class="c11-callout-kicker">Exam Trap &bull; Constant Force vs. Constant Stretch</div>
<p>Compare $U = F^2 L/(2YA) = YA(\\Delta L)^2/(2L)$ carefully: under the <strong>same load $F$</strong>, a softer material stores more energy ($U \\propto 1/Y$); under the <strong>same stretch $\\Delta L$</strong>, a stiffer material stores more energy ($U \\propto Y$).</p>
</div>`,
  },

  {
    id: 'xi-8-not-10',
    classLevel: 'XI',
    chapterNum: 8,
    category: 'derivations',
    blockType: 'application',
    blockLabel: 'ENGINEERING APPLICATIONS & INSIGHTS',
    title: '8.6 Applications of Elastic Behaviour of Materials',
    sourceBadge: 'NCERT §8.6',
    pyqTag: 'NCERT Fig. 8.4 • Crane Rope, I-Girders & Mountains',
    content: `<div id="applications-elasticity" class="scroll-mt-32 c11-notes-lines">
<p>Every structural engineering design—from crane cables to highway bridges—relies on keeping internal stresses well below the elastic yield strength $\\sigma_y$ so that members recover completely once loads are removed.</p>

<h3>8.6.1 Metallic Crane Rope Design</h3>
<p>To lift a maximum mass $M$ safely without permanent plastic deformation, the tensile stress $Mg/A$ in the crane cable must remain below the yield strength $\\sigma_y$ of steel:</p>
</div>

<div class="flux-key-eq-wrap select-text">
<div class="flux-key-eq-card">
<div class="flux-key-eq-math">$$\\begin{aligned}
\\sigma = \\frac{Mg}{\\pi r^2} &\\le \\sigma_y \\\\[6pt]
\\implies A &\\ge \\frac{Mg}{\\sigma_y} \\\\[6pt]
\\implies r &\\ge \\sqrt{\\frac{Mg}{\\pi \\sigma_y}}
\\end{aligned}$$</div>
<span class="flux-key-eq-num" aria-label="Equation (8.13)">(8.13)</span>
</div>
<div class="flux-key-eq-meta">Minimum Safe Area &amp; Radius &middot; SI Unit of A: m²</div>
<div class="flux-where-legend">
<div class="flux-where-title">Where:</div>
<dl class="flux-where-grid">
<div class="flux-where-item"><dt class="flux-where-sym">$A, r$</dt><dd class="flux-where-desc">Cross-sectional area <span class="flux-where-unit">(m²)</span> &amp; minimum radius <span class="flux-where-unit">(m)</span></dd></div>
<div class="flux-where-item"><dt class="flux-where-sym">$M, g$</dt><dd class="flux-where-desc">Maximum lifted mass <span class="flux-where-unit">(kg)</span> &amp; gravity <span class="flux-where-unit">(m s⁻²)</span></dd></div>
<div class="flux-where-item"><dt class="flux-where-sym">$\\sigma_y$</dt><dd class="flux-where-desc">Elastic yield strength of cable metal <span class="flux-where-unit">(Pa)</span></dd></div>
</dl>
</div>
</div>

<div class="c11-notes-lines">
<p><strong>Safety Factor (NCERT Benchmark):</strong> Lifting $M = 10^4\\text{ kg}$ with mild steel ($\\sigma_y \\approx 3 \\times 10^8\\text{ Pa}$) gives minimum $r \\approx 1\\text{ cm}$; a safety factor of $10$ raises this to <strong>$r \\approx 3\\text{ cm}$</strong> ($6\\text{ cm}$ diameter).</p>
<p><strong>Why Braided Wires?</strong> A solid $6\\text{ cm}$ steel rod is too rigid to wind over pulleys—braiding thin steel wires keeps the same area while preserving flexibility.</p>

<h3>8.6.2 Bending (Sag) of Bridges &amp; I-Shaped Girders</h3>
<p>A uniform rectangular bar of span length $l$, breadth $b$, depth $d$, and Young's modulus $Y$ supported at both ends and loaded centrally with weight $W$ bends downward at its midpoint by sag $\\delta$:</p>
</div>

<div class="flux-key-eq-wrap select-text">
<div class="flux-key-eq-card">
<div class="flux-key-eq-math">$$\\delta = \\frac{W l^3}{4 b d^3 Y}$$</div>
<span class="flux-key-eq-num" aria-label="Equation (8.14)">(8.14)</span>
</div>
<div class="flux-key-eq-meta">SI Unit: m &middot; Dimensions: [L]</div>
<div class="flux-where-legend">
<div class="flux-where-title">Where:</div>
<dl class="flux-where-grid">
<div class="flux-where-item"><dt class="flux-where-sym">$\\delta$</dt><dd class="flux-where-desc">Midspan downward sag <span class="flux-where-unit">(m)</span></dd></div>
<div class="flux-where-item"><dt class="flux-where-sym">$W$</dt><dd class="flux-where-desc">Central downward load <span class="flux-where-unit">(N)</span></dd></div>
<div class="flux-where-item"><dt class="flux-where-sym">$l, b, d$</dt><dd class="flux-where-desc">Span length, breadth &amp; vertical depth <span class="flux-where-unit">(m)</span></dd></div>
<div class="flux-where-item"><dt class="flux-where-sym">$Y$</dt><dd class="flux-where-desc">Young's modulus of beam material <span class="flux-where-unit">(Pa)</span></dd></div>
</dl>
</div>
</div>

<figure class="c11-tikz-card" id="fig-8-4-beam-ibeam">
<svg class="c11-tikz-svg" viewBox="0 0 530 238" width="100%" role="img" aria-label="NCERT Fig. 8.4 showing (a) simply supported beam of length l sagging by δ under central load W, and (b) I-shaped girder cross-section labelling top flange Compression, middle web Neutral Axis, and bottom flange Tension">
<defs>
<marker id="tk-c8-85-f" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse">
<path d="M 0 1.2 L 9.5 5 L 0 8.8 z" class="tk-force-f"/>
</marker>
<marker id="tk-c8-85-v" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse">
<path d="M 0 1.2 L 9.5 5 L 0 8.8 z" class="tk-vel-f"/>
</marker>
</defs>

<line x1="280" y1="12" x2="280" y2="226" class="tk-geom-dashed" stroke-width="0.95"/>
<text x="142" y="22" text-anchor="middle" font-size="10.5" font-weight="700" class="tk-ink">(a) Bending of Loaded Beam (l, b, d)</text>

<!-- Supports -->
<polygon points="44,124 31,152 57,152" class="tk-piston" stroke-width="1.2"/>
<polygon points="240,124 227,152 253,152" class="tk-piston" stroke-width="1.2"/>
<line x1="24" y1="152" x2="260" y2="152" class="tk-geom" stroke-width="1.35"/>

<!-- Span l brace above -->
<line x1="44" y1="54" x2="44" y2="104" class="tk-geom-dashed" stroke-width="0.9"/>
<line x1="240" y1="54" x2="240" y2="104" class="tk-geom-dashed" stroke-width="0.9"/>
<line x1="47" y1="58" x2="237" y2="58" class="tk-vel" stroke-width="1.25" marker-start="url(#tk-c8-85-v)" marker-end="url(#tk-c8-85-v)"/>
<text x="142" y="49" text-anchor="middle" font-size="10.5" font-weight="700" font-style="italic" class="tk-vel-f tk-halo">l</text>

<!-- Undeflected horizontal dashed line -->
<line x1="44" y1="108" x2="240" y2="108" class="tk-geom-dashed" stroke-width="1.15"/>
<!-- Deflected beam -->
<path d="M 44 108 Q 142 146 240 108 L 240 124 Q 142 162 44 124 Z" class="tk-peach-front" stroke-width="1.35"/>
<!-- Central Load W -->
<line x1="142" y1="74" x2="142" y2="122" class="tk-force" stroke-width="1.8" marker-end="url(#tk-c8-85-f)"/>
<text x="132" y="92" text-anchor="end" font-size="11" font-weight="700" font-style="italic" class="tk-force-f tk-halo">W</text>
<!-- Sag delta -->
<line x1="154" y1="109" x2="154" y2="127" class="tk-vel" stroke-width="1.3" marker-start="url(#tk-c8-85-v)" marker-end="url(#tk-c8-85-v)"/>
<text x="161" y="121" text-anchor="start" font-size="10.5" font-weight="700" font-style="italic" class="tk-vel-f tk-halo">δ</text>

<text x="142" y="182" text-anchor="middle" font-size="9.5" font-weight="700" font-style="italic" class="tk-vel-f">δ = W l<tspan dy="-3" font-size="7.5">3</tspan><tspan dy="3"> / (4 b d</tspan><tspan dy="-3" font-size="7.5">3</tspan><tspan dy="3"> Y)</tspan></text>
<text x="142" y="200" text-anchor="middle" font-size="8.6" font-weight="600" class="tk-muted">2× depth d cuts sag 8× vs. 2× b (only 2×)</text>

<!-- (b) I-Section Girder -->
<text x="404" y="22" text-anchor="middle" font-size="10.5" font-weight="700" class="tk-ink">(b) I-Section Girder</text>
<path d="M 332 56 L 408 56 L 408 72 L 380 72 L 380 152 L 408 152 L 408 168 L 332 168 L 332 152 L 360 152 L 360 72 L 332 72 Z" class="tk-prism-side" stroke-width="1.35"/>
<line x1="322" y1="112" x2="418" y2="112" class="tk-geom-dashed" stroke-width="1"/>
<!-- Dimensions b and d -->
<line x1="332" y1="43" x2="408" y2="43" class="tk-vel" stroke-width="1.2" marker-start="url(#tk-c8-85-v)" marker-end="url(#tk-c8-85-v)"/>
<text x="370" y="37" text-anchor="middle" font-size="9.5" font-weight="700" font-style="italic" class="tk-vel-f tk-halo">b</text>
<line x1="320" y1="59" x2="320" y2="165" class="tk-vel" stroke-width="1.2" marker-start="url(#tk-c8-85-v)" marker-end="url(#tk-c8-85-v)"/>
<text x="313" y="115" text-anchor="end" font-size="9.5" font-weight="700" font-style="italic" class="tk-vel-f tk-halo">d</text>
<!-- Stress region callouts -->
<text x="424" y="67" text-anchor="start" font-size="9" font-weight="700" class="tk-force-f">Compression</text>
<text x="424" y="115" text-anchor="start" font-size="8.8" font-weight="600" class="tk-muted">Neutral Axis</text>
<text x="424" y="163" text-anchor="start" font-size="9" font-weight="700" class="tk-vel-f">Tension</text>
<text x="404" y="200" text-anchor="middle" font-size="8.6" font-weight="600" class="tk-muted">High load capacity &amp; resists buckling</text>
</svg>
<figcaption><strong>Fig. 8.4 (NCERT):</strong> <em>(a)</em> Simply supported beam of span $l$ sagging by $\\delta$ under central load $W$; <em>(b)</em> I-shaped girder concentrating steel in the top compression flange and bottom tension flange around the lightly stressed central neutral axis.</figcaption>
</figure>

<div class="c11-notes-lines">
<p><strong>Depth vs. Breadth ($\\delta \\propto 1/d^3$):</strong> Doubling depth $d$ reduces sag by a factor of <strong>$8$ ($2^3$)</strong>, whereas doubling breadth $b$ only halves it.</p>
<p><strong>Buckling Trade-Off:</strong> Making a rectangular bar too deep and narrow causes sideways <strong>buckling</strong> under heavy load.</p>
<p><strong>Why an I-Shaped Cross-Section?</strong> Bending stress peaks at the top (<strong>compression</strong>) and bottom (<strong>tension</strong>) surfaces and nearly vanishes along the central <strong>neutral axis</strong>—removing lightly stressed core steel and concentrating it in broad flanges maximizes strength, prevents buckling, and cuts weight &amp; cost.</p>

<h3>8.6.3 Maximum Height of a Mountain on Earth</h3>
<p><strong>Base Stress Condition:</strong> A mountain of height $h$ and crustal rock density $\\rho \\approx 3 \\times 10^3\\text{ kg m}^{-3}$ exerts vertical pressure $h\\rho g$ at its base, generating an oblique shearing stress of comparable magnitude.</p>
<p><strong>Stability Limit:</strong> To prevent the base rock from flowing plastically outward, this stress must not exceed the elastic shear limit $\\sigma_{\\text{shear}} \\approx 3 \\times 10^8\\text{ Pa}$.</p>
</div>

<div class="flux-key-eq-wrap select-text">
<div class="flux-key-eq-card">
<div class="flux-key-eq-math">$$\\begin{aligned}
h\\rho g &\\le \\sigma_{\\text{shear}} \\\\[6pt]
\\implies h_{\\max} &= \\frac{\\sigma_{\\text{shear}}}{\\rho g} \\\\[6pt]
h_{\\max} &\\approx \\frac{3 \\times 10^8\\text{ Pa}}{(3 \\times 10^3\\text{ kg m}^{-3})(10\\text{ m s}^{-2})} = 10^4\\text{ m} = 10\\text{ km}
\\end{aligned}$$</div>
<span class="flux-key-eq-num" aria-label="Equation (8.15)">(8.15)</span>
</div>
<div class="flux-key-eq-meta">Upper Bound on Earth &middot; SI Unit: m</div>
<div class="flux-where-legend">
<div class="flux-where-title">Where:</div>
<dl class="flux-where-grid">
<div class="flux-where-item"><dt class="flux-where-sym">$h_{\\max}$</dt><dd class="flux-where-desc">Maximum stable mountain height <span class="flux-where-unit">(m or km)</span></dd></div>
<div class="flux-where-item"><dt class="flux-where-sym">$\\sigma_{\\text{shear}}$</dt><dd class="flux-where-desc">Elastic shear limit of rock <span class="flux-where-unit">(Pa)</span></dd></div>
<div class="flux-where-item"><dt class="flux-where-sym">$\\rho, g$</dt><dd class="flux-where-desc">Rock density <span class="flux-where-unit">(kg m⁻³)</span> &amp; gravity <span class="flux-where-unit">(m s⁻²)</span></dd></div>
</dl>
</div>
</div>

<div class="c11-notes-lines">
<p>This order-of-magnitude limit matches Earth's tallest peak, <strong>Mount Everest ($\\approx 8.85\\text{ km}$)</strong>, remarkably well—any mountain taller than about $10\\text{ km}$ would yield plastically at its base under its own weight.</p>
</div>`,
  },

  {
    id: 'xi-8-not-11',
    classLevel: 'XI',
    chapterNum: 8,
    category: 'derivations',
    blockType: 'symbols',
    blockLabel: 'SYMBOLS & PHYSICAL QUANTITIES',
    title: 'Formula Sheet: Complete Ch 8 Symbols, Formulas & SI Units',
    sourceBadge: 'NCERT §8.1–8.6 · Master Reference',
    pyqTag: 'Final Revision Table & Symbol Glossary',
    content: `<p>Complete quick-revision reference for <strong>Class XI Chapter 8 (Mechanical Properties of Solids)</strong> in exact NCERT sequence (§8.2–§8.6), followed by a 30-second symbol glossary.</p>

<div class="c11-notes-lines">
<h3>1. Master Formula Reference Table</h3>
</div>

<div class="overflow-x-auto my-2">
<table class="w-full text-left border-collapse text-xs sm:text-sm rounded-xl overflow-hidden border border-slate-200 dark:border-slate-800">
<thead>
<tr class="bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-100">
<th class="px-3 py-2 font-bold border-b border-slate-200 dark:border-slate-700">Sec.</th>
<th class="px-3 py-2 font-bold border-b border-slate-200 dark:border-slate-700">Physical Quantity / Law</th>
<th class="px-3 py-2 font-bold border-b border-slate-200 dark:border-slate-700">Equation</th>
<th class="px-3 py-2 font-bold border-b border-slate-200 dark:border-slate-700">SI Unit</th>
<th class="px-3 py-2 font-bold border-b border-slate-200 dark:border-slate-700">Dimensions</th>
</tr>
</thead>
<tbody class="divide-y divide-slate-200 dark:divide-slate-800">
<tr>
<td class="px-3 py-2 font-mono">8.2</td>
<td class="px-3 py-2 font-semibold">Normal Stress</td>
<td class="px-3 py-2">$\\sigma = \\dfrac{F}{A}$</td>
<td class="px-3 py-2">$\\text{N m}^{-2}$ ($\\text{Pa}$)</td>
<td class="px-3 py-2">$[M L^{-1} T^{-2}]$</td>
</tr>
<tr>
<td class="px-3 py-2 font-mono">8.2</td>
<td class="px-3 py-2 font-semibold">Longitudinal / Shear / Volume Strain</td>
<td class="px-3 py-2">$\\dfrac{\\Delta L}{L},\\ \\theta = \\dfrac{\\Delta x}{L},\\ \\dfrac{\\Delta V}{V}$</td>
<td class="px-3 py-2">Unitless</td>
<td class="px-3 py-2">$[M^0 L^0 T^0]$</td>
</tr>
<tr>
<td class="px-3 py-2 font-mono">8.3</td>
<td class="px-3 py-2 font-semibold">Hooke's Law</td>
<td class="px-3 py-2">$\\sigma = k\\,\\varepsilon$</td>
<td class="px-3 py-2">$k:\\ \\text{Pa}$</td>
<td class="px-3 py-2">$[M L^{-1} T^{-2}]$</td>
</tr>
<tr>
<td class="px-3 py-2 font-mono">8.5.1</td>
<td class="px-3 py-2 font-semibold">Young's Modulus ($Y$)</td>
<td class="px-3 py-2">$Y = \\dfrac{FL}{A\\,\\Delta L}$</td>
<td class="px-3 py-2">$\\text{Pa}$</td>
<td class="px-3 py-2">$[M L^{-1} T^{-2}]$</td>
</tr>
<tr>
<td class="px-3 py-2 font-mono">8.5.2</td>
<td class="px-3 py-2 font-semibold">Shear Modulus ($G$)</td>
<td class="px-3 py-2">$G = \\dfrac{F_{\\parallel}}{A\\,\\theta} = \\dfrac{F_{\\parallel}L}{A\\,\\Delta x}$</td>
<td class="px-3 py-2">$\\text{Pa}$</td>
<td class="px-3 py-2">$[M L^{-1} T^{-2}]$</td>
</tr>
<tr>
<td class="px-3 py-2 font-mono">8.5.3</td>
<td class="px-3 py-2 font-semibold">Bulk Modulus ($B$)</td>
<td class="px-3 py-2">$B = -\\dfrac{\\Delta P}{\\Delta V / V}$</td>
<td class="px-3 py-2">$\\text{Pa}$</td>
<td class="px-3 py-2">$[M L^{-1} T^{-2}]$</td>
</tr>
<tr>
<td class="px-3 py-2 font-mono">8.5.3</td>
<td class="px-3 py-2 font-semibold">Compressibility ($k$)</td>
<td class="px-3 py-2">$k = \\dfrac{1}{B} = -\\dfrac{1}{\\Delta P}\\left(\\dfrac{\\Delta V}{V}\\right)$</td>
<td class="px-3 py-2">$\\text{Pa}^{-1}$</td>
<td class="px-3 py-2">$[M^{-1} L T^2]$</td>
</tr>
<tr>
<td class="px-3 py-2 font-mono">8.5.4</td>
<td class="px-3 py-2 font-semibold">Poisson's Ratio ($\\sigma$)</td>
<td class="px-3 py-2">$\\sigma = -\\dfrac{\\Delta d / d}{\\Delta L / L}$</td>
<td class="px-3 py-2">Unitless</td>
<td class="px-3 py-2">$[M^0 L^0 T^0]$</td>
</tr>
<tr>
<td class="px-3 py-2 font-mono">8.5.5</td>
<td class="px-3 py-2 font-semibold">Elastic Potential Energy ($U$)</td>
<td class="px-3 py-2">$U = \\dfrac{1}{2}F\\,\\Delta L = \\dfrac{YA(\\Delta L)^2}{2L}$</td>
<td class="px-3 py-2">$\\text{J}$</td>
<td class="px-3 py-2">$[M L^2 T^{-2}]$</td>
</tr>
<tr>
<td class="px-3 py-2 font-mono">8.5.5</td>
<td class="px-3 py-2 font-semibold">Elastic Energy Density ($u$)</td>
<td class="px-3 py-2">$u = \\dfrac{1}{2}\\sigma\\varepsilon = \\dfrac{1}{2}Y\\varepsilon^2 = \\dfrac{\\sigma^2}{2Y}$</td>
<td class="px-3 py-2">$\\text{J m}^{-3}$</td>
<td class="px-3 py-2">$[M L^{-1} T^{-2}]$</td>
</tr>
<tr>
<td class="px-3 py-2 font-mono">8.5.5</td>
<td class="px-3 py-2 font-semibold">Self-Weight Elongation ($\\Delta L$)</td>
<td class="px-3 py-2">$\\Delta L = \\dfrac{MgL}{2AY} = \\dfrac{\\rho g L^2}{2Y}$</td>
<td class="px-3 py-2">$\\text{m}$</td>
<td class="px-3 py-2">$[L]$</td>
</tr>
<tr>
<td class="px-3 py-2 font-mono">8.6.1</td>
<td class="px-3 py-2 font-semibold">Crane Rope Minimum Area ($A$)</td>
<td class="px-3 py-2">$A = \\pi r^2 \\ge \\dfrac{Mg}{\\sigma_y}$</td>
<td class="px-3 py-2">$\\text{m}^2$</td>
<td class="px-3 py-2">$[L^2]$</td>
</tr>
<tr>
<td class="px-3 py-2 font-mono">8.6.2</td>
<td class="px-3 py-2 font-semibold">Beam Midspan Sag ($\\delta$)</td>
<td class="px-3 py-2">$\\delta = \\dfrac{W l^3}{4 b d^3 Y}$</td>
<td class="px-3 py-2">$\\text{m}$</td>
<td class="px-3 py-2">$[L]$</td>
</tr>
<tr>
<td class="px-3 py-2 font-mono">8.6.3</td>
<td class="px-3 py-2 font-semibold">Max Mountain Height ($h_{\\max}$)</td>
<td class="px-3 py-2">$h_{\\max} \\approx \\dfrac{\\sigma_{\\text{shear}}}{\\rho g} \\approx 10\\text{ km}$</td>
<td class="px-3 py-2">$\\text{m}$</td>
<td class="px-3 py-2">$[L]$</td>
</tr>
</tbody>
</table>
</div>

<div class="c11-notes-lines">
<h3>2. Quick Symbol Glossary</h3>
</div>

<div class="overflow-x-auto my-2">
<table class="w-full text-left border-collapse text-xs sm:text-sm rounded-xl overflow-hidden border border-slate-200 dark:border-slate-800">
<thead>
<tr class="bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-100">
<th class="px-3 py-2 font-bold border-b border-slate-200 dark:border-slate-700">Symbol</th>
<th class="px-3 py-2 font-bold border-b border-slate-200 dark:border-slate-700">Physical Meaning</th>
<th class="px-3 py-2 font-bold border-b border-slate-200 dark:border-slate-700">SI Unit</th>
<th class="px-3 py-2 font-bold border-b border-slate-200 dark:border-slate-700">Symbol</th>
<th class="px-3 py-2 font-bold border-b border-slate-200 dark:border-slate-700">Physical Meaning</th>
<th class="px-3 py-2 font-bold border-b border-slate-200 dark:border-slate-700">SI Unit</th>
</tr>
</thead>
<tbody class="divide-y divide-slate-200 dark:divide-slate-800">
<tr>
<td class="px-3 py-2 font-semibold">$F, F_{\\parallel}$</td>
<td class="px-3 py-2">Normal / tangential force</td>
<td class="px-3 py-2">$\\text{N}$</td>
<td class="px-3 py-2 font-semibold">$A, r, d$</td>
<td class="px-3 py-2">Area, radius, diameter</td>
<td class="px-3 py-2">$\\text{m}^2, \\text{m}$</td>
</tr>
<tr>
<td class="px-3 py-2 font-semibold">$L, \\Delta L$</td>
<td class="px-3 py-2">Original length, elongation</td>
<td class="px-3 py-2">$\\text{m}$</td>
<td class="px-3 py-2 font-semibold">$\\Delta x, \\theta$</td>
<td class="px-3 py-2">Shear shift, shear angle</td>
<td class="px-3 py-2">$\\text{m}, \\text{rad}$</td>
</tr>
<tr>
<td class="px-3 py-2 font-semibold">$V, \\Delta V$</td>
<td class="px-3 py-2">Volume, volume change</td>
<td class="px-3 py-2">$\\text{m}^3$</td>
<td class="px-3 py-2 font-semibold">$\\Delta P$</td>
<td class="px-3 py-2">Excess hydraulic pressure</td>
<td class="px-3 py-2">$\\text{Pa}$</td>
</tr>
<tr>
<td class="px-3 py-2 font-semibold">$\\sigma$</td>
<td class="px-3 py-2">Stress (or Poisson's ratio in §8.5.4)</td>
<td class="px-3 py-2">$\\text{Pa}$ (or unitless)</td>
<td class="px-3 py-2 font-semibold">$\\varepsilon$</td>
<td class="px-3 py-2">Strain (fractional deformation)</td>
<td class="px-3 py-2">Unitless</td>
</tr>
<tr>
<td class="px-3 py-2 font-semibold">$\\sigma_y, \\sigma_u$</td>
<td class="px-3 py-2">Yield strength, ultimate tensile strength</td>
<td class="px-3 py-2">$\\text{Pa}$</td>
<td class="px-3 py-2 font-semibold">$Y, G, B$</td>
<td class="px-3 py-2">Young's, shear &amp; bulk moduli</td>
<td class="px-3 py-2">$\\text{Pa}$</td>
</tr>
<tr>
<td class="px-3 py-2 font-semibold">$k$</td>
<td class="px-3 py-2">Compressibility ($1/B$)</td>
<td class="px-3 py-2">$\\text{Pa}^{-1}$</td>
<td class="px-3 py-2 font-semibold">$U, u$</td>
<td class="px-3 py-2">Elastic energy &amp; energy density</td>
<td class="px-3 py-2">$\\text{J}, \\text{J m}^{-3}$</td>
</tr>
<tr>
<td class="px-3 py-2 font-semibold">$M, \\rho, g$</td>
<td class="px-3 py-2">Mass, density, gravity</td>
<td class="px-3 py-2">$\\text{kg}, \\text{kg m}^{-3}, \\text{m s}^{-2}$</td>
<td class="px-3 py-2 font-semibold">$W, l, b, d, \\delta$</td>
<td class="px-3 py-2">Load, span, breadth, depth, sag</td>
<td class="px-3 py-2">$\\text{N}, \\text{m}$</td>
</tr>
</tbody>
</table>
</div>`,
  },

  /* ==========================================================================
     2. SELECTED NCERT EXAMPLES (5 Official Rationalised Ch 8 Solved Examples)
     ========================================================================== */
  {
    id: 'xi-8-ex-1',
    classLevel: 'XI',
    chapterNum: 8,
    category: 'examples',
    title: "NCERT Example 8.1: Structural Steel Rod — Stress, Elongation & Strain",
    sourceBadge: 'NCERT Example 8.1',
    pyqTag: "Young's Modulus • Tensile Stress",
    content: `<div class="flux-prob-wrap">
<div class="flux-prob-statement">
<p>A structural steel rod has a radius of $r = 10\\text{ mm}$ and a length of $L = 1.0\\text{ m}$. A tensile force of $F = 100\\text{ kN}$ stretches it along its length.</p>
<p>Calculate <strong>(a) tensile stress</strong>, <strong>(b) elongation</strong>, and <strong>(c) percentage strain</strong> on the rod, given $Y_{\\text{steel}} = 2.0 \\times 10^{11}\\text{ Pa}$.</p>
</div>
<details class="flux-sol-drawer">
<summary>NCERT Example 8.1 &bull; Step-by-Step Solution</summary>
<div class="flux-sol-body">
<div class="flux-sol-given">
<div class="flux-sol-kicker">Given (SI Units):</div>
<div class="flux-sol-given-grid">
<div class="flux-sol-given-item">$r = 10\\text{ mm} = 1.0 \\times 10^{-2}\\text{ m}$</div>
<div class="flux-sol-given-item">$L = 1.0\\text{ m}$</div>
<div class="flux-sol-given-item">$F = 100\\text{ kN} = 1.0 \\times 10^{5}\\text{ N}$</div>
<div class="flux-sol-given-item">$Y = 2.0 \\times 10^{11}\\text{ Pa}$</div>
</div>
</div>
<div class="flux-sol-formula">
<div class="flux-sol-kicker">Key Concept / Formula:</div>
<div>$\\sigma = F/A$, &nbsp; $A = \\pi r^2$, &nbsp; $\\Delta L = \\sigma L / Y$, &nbsp; $\\varepsilon = \\Delta L / L$</div>
</div>
<div class="flux-sol-steps">
$$\\begin{aligned}
A &= \\pi r^2 = \\pi(1.0 \\times 10^{-2}\\text{ m})^2 = 3.142 \\times 10^{-4}\\text{ m}^2 \\\\[6pt]
\\sigma &= \\frac{F}{A} = \\frac{1.0 \\times 10^5\\text{ N}}{3.142 \\times 10^{-4}\\text{ m}^2} = 3.183 \\times 10^8\\text{ N m}^{-2} \\\\[6pt]
\\Delta L &= \\frac{\\sigma L}{Y} = \\frac{(3.183 \\times 10^8\\text{ Pa})(1.0\\text{ m})}{2.0 \\times 10^{11}\\text{ Pa}} = 1.59 \\times 10^{-3}\\text{ m} = 1.59\\text{ mm} \\\\[6pt]
\\varepsilon &= \\frac{\\Delta L}{L} = 1.59 \\times 10^{-3} = 0.16\\%
\\end{aligned}$$
</div>
<div class="flux-sol-answer">
<div class="flux-sol-kicker">Final Answer:</div>
<div><strong>(a)</strong> $\\sigma = 3.18 \\times 10^8\\text{ N m}^{-2}$ &nbsp;|&nbsp; <strong>(b)</strong> $\\Delta L = 1.59\\text{ mm}$ &nbsp;|&nbsp; <strong>(c)</strong> $\\varepsilon = 1.59 \\times 10^{-3}\\ (0.16\\%)$</div>
</div>
</div>
</details>
</div>`,
  },
  {
    id: 'xi-8-ex-2',
    classLevel: 'XI',
    chapterNum: 8,
    category: 'examples',
    title: 'NCERT Example 8.2: Copper & Steel Wires Connected End-to-End (Series Load)',
    sourceBadge: 'NCERT Example 8.2',
    pyqTag: 'Series Composite Wire • Applied Load',
    content: `<div class="flux-prob-wrap">
<div class="flux-prob-statement">
<p>A copper wire of length $L_c = 2.2\\text{ m}$ and a steel wire of length $L_s = 1.6\\text{ m}$, both of diameter $d = 3.0\\text{ mm}$, are connected end-to-end in series.</p>
<p>When stretched by a load $W$, the net elongation is $0.70\\text{ mm}$. Find the load $W$ applied ($Y_c = 1.1 \\times 10^{11}\\text{ Pa}$, $Y_s = 2.0 \\times 10^{11}\\text{ Pa}$).</p>
</div>
<details class="flux-sol-drawer">
<summary>NCERT Example 8.2 &bull; Step-by-Step Solution</summary>
<div class="flux-sol-body">
<div class="flux-sol-given">
<div class="flux-sol-kicker">Given (SI Units):</div>
<div class="flux-sol-given-grid">
<div class="flux-sol-given-item">$L_c = 2.2\\text{ m},\\ L_s = 1.6\\text{ m}$</div>
<div class="flux-sol-given-item">$r = d/2 = 1.5 \\times 10^{-3}\\text{ m}$</div>
<div class="flux-sol-given-item">$\\Delta L_c + \\Delta L_s = 0.70\\text{ mm} = 7.0 \\times 10^{-4}\\text{ m}$</div>
<div class="flux-sol-given-item">$Y_c = 1.1 \\times 10^{11}\\text{ Pa},\\ Y_s = 2.0 \\times 10^{11}\\text{ Pa}$</div>
</div>
</div>
<div class="flux-sol-formula">
<div class="flux-sol-kicker">Key Concept / Formula:</div>
<div>In series, both wires share identical tension $W$ and area $A = \\pi r^2$, so $\\Delta L \\propto L/Y$.</div>
</div>
<div class="flux-sol-steps">
$$\\begin{aligned}
A &= \\pi(1.5 \\times 10^{-3}\\text{ m})^2 = 7.069 \\times 10^{-6}\\text{ m}^2 \\\\[6pt]
\\frac{\\Delta L_c}{\\Delta L_s} &= \\frac{L_c / Y_c}{L_s / Y_s} = \\frac{2.2 / (1.1 \\times 10^{11})}{1.6 / (2.0 \\times 10^{11})} = \\frac{2.0}{0.80} = 2.5 \\\\[6pt]
2.5\\,\\Delta L_s + \\Delta L_s &= 0.70\\text{ mm} \\implies \\Delta L_s = 0.20\\text{ mm},\\quad \\Delta L_c = 0.50\\text{ mm} \\\\[6pt]
W &= \\frac{Y_s A\\,\\Delta L_s}{L_s} = \\frac{(2.0 \\times 10^{11})(7.069 \\times 10^{-6})(2.0 \\times 10^{-4})}{1.6} = 176.7\\text{ N}
\\end{aligned}$$
</div>
<div class="flux-sol-answer">
<div class="flux-sol-kicker">Final Answer:</div>
<div><strong>Applied Load:</strong> $W \\approx 1.8 \\times 10^2\\text{ N}\\ (177\\text{ N})$ &nbsp;|&nbsp; $\\Delta L_c = 0.50\\text{ mm},\\ \\Delta L_s = 0.20\\text{ mm}$</div>
</div>
</div>
</details>
</div>`,
  },
  {
    id: 'xi-8-ex-3',
    classLevel: 'XI',
    chapterNum: 8,
    category: 'examples',
    title: 'NCERT Example 8.3: Circus Human Pyramid — Compression of Thighbones',
    sourceBadge: 'NCERT Example 8.3',
    pyqTag: "Compressive Strain • Young's Modulus",
    content: `<div class="flux-prob-wrap">
<div class="flux-prob-statement">
<p>In a human pyramid of total mass $280\\text{ kg}$, the bottom performer has mass $60\\text{ kg}$ and stands symmetrically on both legs.</p>
<p>If each thighbone (femur) has length $L = 0.50\\text{ m}$, effective radius $r = 2.0\\text{ cm}$, and $Y_{\\text{bone}} = 9.4 \\times 10^9\\text{ Pa}$, find the compression in each thighbone ($g = 9.8\\text{ m s}^{-2}$).</p>
</div>
<details class="flux-sol-drawer">
<summary>NCERT Example 8.3 &bull; Step-by-Step Solution</summary>
<div class="flux-sol-body">
<div class="flux-sol-given">
<div class="flux-sol-kicker">Given (SI Units):</div>
<div class="flux-sol-given-grid">
<div class="flux-sol-given-item">Extra load mass: $280 - 60 = 220\\text{ kg}$</div>
<div class="flux-sol-given-item">Mass per femur: $m = 110\\text{ kg}$</div>
<div class="flux-sol-given-item">$L = 0.50\\text{ m},\\ r = 2.0 \\times 10^{-2}\\text{ m}$</div>
<div class="flux-sol-given-item">$Y_{\\text{bone}} = 9.4 \\times 10^9\\text{ Pa},\\ g = 9.8\\text{ m s}^{-2}$</div>
</div>
</div>
<div class="flux-sol-formula">
<div class="flux-sol-kicker">Key Concept / Formula:</div>
<div>Compressive force $F = mg$ per femur; &nbsp; $\\Delta L = FL/(AY)$ with $A = \\pi r^2$.</div>
</div>
<div class="flux-sol-steps">
$$\\begin{aligned}
F &= (110\\text{ kg})(9.8\\text{ m s}^{-2}) = 1078\\text{ N} \\\\[6pt]
A &= \\pi(2.0 \\times 10^{-2}\\text{ m})^2 = 1.257 \\times 10^{-3}\\text{ m}^2 \\\\[6pt]
\\Delta L &= \\frac{FL}{AY_{\\text{bone}}} = \\frac{(1078\\text{ N})(0.50\\text{ m})}{(1.257 \\times 10^{-3}\\text{ m}^2)(9.4 \\times 10^9\\text{ Pa})} \\\\[6pt]
         &= 4.56 \\times 10^{-5}\\text{ m} \\approx 4.55 \\times 10^{-5}\\text{ m}
\\end{aligned}$$
</div>
<div class="flux-sol-answer">
<div class="flux-sol-kicker">Final Answer:</div>
<div><strong>Compression per thighbone:</strong> $\\Delta L = 4.55 \\times 10^{-5}\\text{ m}$ (fractional compression $\\approx 0.009\\%$)</div>
</div>
<div class="flux-sol-insight">
<div class="flux-sol-kicker">Exam Insight:</div>
<div>Subtract the bottom performer's own mass ($60\\text{ kg}$) and divide the remaining $220\\text{ kg}$ equally between the two thighbones!</div>
</div>
</div>
</details>
</div>`,
  },
  {
    id: 'xi-8-ex-4',
    classLevel: 'XI',
    chapterNum: 8,
    category: 'examples',
    title: 'NCERT Example 8.4: Square Lead Slab Under Tangential Shear Force',
    sourceBadge: 'NCERT Example 8.4',
    pyqTag: 'Shear Modulus • Area Trap',
    content: `<div class="flux-prob-wrap">
<div class="flux-prob-statement">
<p>A square lead slab of side $L = 50\\text{ cm}$ and thickness $t = 10\\text{ cm}$ is bolted flat along one narrow edge.</p>
<p>A shearing force $F = 9.0 \\times 10^4\\text{ N}$ is applied parallel to the opposite narrow face. Find the upper edge displacement $\\Delta x$ ($G = 5.6 \\times 10^9\\text{ Pa}$).</p>
</div>
<details class="flux-sol-drawer">
<summary>NCERT Example 8.4 &bull; Step-by-Step Solution</summary>
<div class="flux-sol-body">
<div class="flux-sol-given">
<div class="flux-sol-kicker">Given (SI Units):</div>
<div class="flux-sol-given-grid">
<div class="flux-sol-given-item">Side $L = 0.50\\text{ m}$, thickness $t = 0.10\\text{ m}$</div>
<div class="flux-sol-given-item">Narrow sheared area $A = L t = 0.050\\text{ m}^2$</div>
<div class="flux-sol-given-item">$F = 9.0 \\times 10^4\\text{ N}$</div>
<div class="flux-sol-given-item">$G = 5.6 \\times 10^9\\text{ Pa}$</div>
</div>
</div>
<div class="flux-sol-formula">
<div class="flux-sol-kicker">Key Concept / Formula:</div>
<div>$G = \\sigma_s / (\\Delta x/L) = FL / (A\\,\\Delta x)$</div>
</div>
<div class="flux-sol-steps">
$$\\begin{aligned}
A &= (0.50\\text{ m})(0.10\\text{ m}) = 0.050\\text{ m}^2 \\\\[6pt]
\\sigma_s &= \\frac{F}{A} = \\frac{9.0 \\times 10^4\\text{ N}}{0.050\\text{ m}^2} = 1.80 \\times 10^6\\text{ Pa} \\\\[6pt]
\\Delta x &= \\frac{\\sigma_s L}{G} = \\frac{(1.80 \\times 10^6\\text{ Pa})(0.50\\text{ m})}{5.6 \\times 10^9\\text{ Pa}} = 1.61 \\times 10^{-4}\\text{ m} \\approx 0.16\\text{ mm}
\\end{aligned}$$
</div>
<div class="flux-sol-answer">
<div class="flux-sol-kicker">Final Answer:</div>
<div><strong>Upper edge displacement:</strong> $\\Delta x = 1.6 \\times 10^{-4}\\text{ m} = 0.16\\text{ mm}$</div>
</div>
<div class="flux-sol-insight">
<div class="flux-sol-kicker">Exam Trap:</div>
<div>The sheared area is the <strong>narrow face</strong> ($0.50 \\times 0.10 = 0.050\\text{ m}^2$), NOT the broad square face ($0.50 \\times 0.50\\text{ m}^2$)!</div>
</div>
</div>
</details>
</div>`,
  },
  {
    id: 'xi-8-ex-5',
    classLevel: 'XI',
    chapterNum: 8,
    category: 'examples',
    title: 'NCERT Example 8.5: Indian Ocean Floor — Bulk Compression of Water',
    sourceBadge: 'NCERT Example 8.5',
    pyqTag: 'Bulk Modulus • Hydrostatic Pressure',
    content: `<div class="flux-prob-wrap">
<div class="flux-prob-statement">
<p>The average depth of the Indian Ocean is about $h = 3000\\text{ m}$. Calculate the fractional compression $|\\Delta V/V|$ of water at the ocean bottom.</p>
<p>Given: Bulk modulus of water $B = 2.2 \\times 10^9\\text{ Pa}$, density $\\rho = 1000\\text{ kg m}^{-3}$, and $g = 10\\text{ m s}^{-2}$.</p>
</div>
<details class="flux-sol-drawer">
<summary>NCERT Example 8.5 &bull; Step-by-Step Solution</summary>
<div class="flux-sol-body">
<div class="flux-sol-given">
<div class="flux-sol-kicker">Given (SI Units):</div>
<div class="flux-sol-given-grid">
<div class="flux-sol-given-item">$h = 3000\\text{ m}$</div>
<div class="flux-sol-given-item">$\\rho = 1000\\text{ kg m}^{-3},\\ g = 10\\text{ m s}^{-2}$</div>
<div class="flux-sol-given-item">$B = 2.2 \\times 10^9\\text{ Pa}$</div>
</div>
</div>
<div class="flux-sol-formula">
<div class="flux-sol-kicker">Key Concept / Formula:</div>
<div>Excess hydrostatic pressure $\\Delta P = h\\rho g$; &nbsp; $B = -\\Delta P/(\\Delta V/V)$</div>
</div>
<div class="flux-sol-steps">
$$\\begin{aligned}
\\Delta P &= h\\rho g = (3000)(1000)(10) = 3.0 \\times 10^7\\text{ Pa} \\\\[6pt]
\\left|\\frac{\\Delta V}{V}\\right| &= \\frac{\\Delta P}{B} = \\frac{3.0 \\times 10^7\\text{ Pa}}{2.2 \\times 10^9\\text{ Pa}} = 1.36 \\times 10^{-2} = 1.36\\%
\\end{aligned}$$
</div>
<div class="flux-sol-answer">
<div class="flux-sol-kicker">Final Answer:</div>
<div><strong>Fractional compression:</strong> $|\\Delta V/V| = 1.36 \\times 10^{-2} = 1.36\\%$</div>
</div>
</div>
</details>
</div>`,
  },

  /* ==========================================================================
     3. SELECTED NCERT EXERCISES (7 Highest-Yield Ch 8 Problems)
     ========================================================================== */
  {
    id: 'xi-8-exc-1',
    classLevel: 'XI',
    chapterNum: 8,
    category: 'exercises',
    title: "NCERT Ex. 8.1: Comparing Young's Moduli — Steel vs. Copper",
    sourceBadge: 'NCERT Ex. 8.1',
    pyqTag: "Young's Modulus Ratio",
    content: `<div class="flux-prob-wrap">
<div class="flux-prob-statement">
<p>A steel wire of length $4.7\\text{ m}$ and cross-section $3.0 \\times 10^{-5}\\text{ m}^2$ stretches by the same amount as a copper wire of length $3.5\\text{ m}$ and cross-section $4.0 \\times 10^{-5}\\text{ m}^2$ under a given load.</p>
<p>What is the ratio of the Young's modulus of steel to that of copper ($Y_s/Y_c$)?</p>
</div>
<details class="flux-sol-drawer">
<summary>NCERT Ex. 8.1 &bull; Step-by-Step Solution</summary>
<div class="flux-sol-body">
<div class="flux-sol-given">
<div class="flux-sol-kicker">Given (SI Units):</div>
<div class="flux-sol-given-grid">
<div class="flux-sol-given-item">Steel: $L_s = 4.7\\text{ m},\\ A_s = 3.0 \\times 10^{-5}\\text{ m}^2$</div>
<div class="flux-sol-given-item">Copper: $L_c = 3.5\\text{ m},\\ A_c = 4.0 \\times 10^{-5}\\text{ m}^2$</div>
<div class="flux-sol-given-item">Same load $F$ &amp; same stretch $\\Delta L$</div>
</div>
</div>
<div class="flux-sol-formula">
<div class="flux-sol-kicker">Key Concept / Formula:</div>
<div>$Y = FL/(A\\,\\Delta L) \\implies Y \\propto L/A$ for equal $F$ and $\\Delta L$.</div>
</div>
<div class="flux-sol-steps">
$$\\begin{aligned}
\\frac{Y_s}{Y_c} &= \\frac{F L_s / (A_s \\Delta L)}{F L_c / (A_c \\Delta L)} = \\frac{L_s A_c}{L_c A_s} \\\\[6pt]
                &= \\frac{4.7 \\times (4.0 \\times 10^{-5})}{3.5 \\times (3.0 \\times 10^{-5})} = \\frac{18.8}{10.5} \\approx 1.79
\\end{aligned}$$
</div>
<div class="flux-sol-answer">
<div class="flux-sol-kicker">Final Answer:</div>
<div>$Y_s / Y_c \\approx 1.79$ (ratio $\\mathbf{1.79 : 1}$)</div>
</div>
</div>
</details>
</div>`,
  },
  {
    id: 'xi-8-exc-2',
    classLevel: 'XI',
    chapterNum: 8,
    category: 'exercises',
    title: 'NCERT Ex. 8.3 & 8.4: Stress–Strain Graph Comparison & Helical Coil Stretching',
    sourceBadge: 'NCERT Ex. 8.3 & 8.4',
    pyqTag: 'Graph Reading • True/False Conceptual Classic',
    content: `<div class="flux-prob-wrap">
<div class="flux-prob-statement">
<p>From the two stress–strain curves <strong>A</strong> and <strong>B</strong> plotted to the same scale, compare <strong>(a)</strong> which material has the greater Young's modulus, and <strong>(b)</strong> which is stronger.</p>
<p>Also state <strong>True or False</strong> with brief reasoning: <strong>(i)</strong> The Young's modulus of rubber is greater than that of steel. <strong>(ii)</strong> Stretching of a helical coil is determined by its shear modulus $G$.</p>
<figure class="c11-tikz-card" id="fig-ex-8-3-ab">
<svg class="c11-tikz-svg" viewBox="0 0 460 206" width="100%" role="img" aria-label="Stress-strain comparison of Material A (steeper slope and higher fracture point) versus Material B (gentler slope and lower fracture point)">
<defs>
<marker id="tk-c8-ex3" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse">
<path d="M 0 1.2 L 9.5 5 L 0 8.8 z" class="tk-vel-f"/>
</marker>
</defs>
<line x1="64" y1="170" x2="404" y2="170" class="tk-geom" stroke-width="1.5" marker-end="url(#tk-c8-ex3)"/>
<line x1="70" y1="176" x2="70" y2="20" class="tk-geom" stroke-width="1.5" marker-end="url(#tk-c8-ex3)"/>
<text x="412" y="174" text-anchor="start" font-size="10.2" font-weight="700" class="tk-ink">Strain</text>
<text x="70" y="14" text-anchor="middle" font-size="10.2" font-weight="700" class="tk-ink">Stress</text>
<text x="61" y="182" text-anchor="end" font-size="9.5" font-weight="700" class="tk-ink">O</text>
<!-- Material A: steeper initial slope, higher fracture stress -->
<path d="M 70 170 L 142 54 Q 170 36 218 42" fill="none" class="tk-vel" stroke-width="2.5"/>
<circle cx="218" cy="42" r="3.6" class="tk-vel-f"/>
<text x="228" y="45" text-anchor="start" font-size="10" font-weight="700" class="tk-vel-f">Material A</text>
<!-- Material B: gentler slope, lower fracture stress -->
<path d="M 70 170 L 210 102 Q 260 88 320 98" fill="none" class="tk-force" stroke-width="2.5"/>
<circle cx="320" cy="98" r="3.6" class="tk-force-f"/>
<text x="330" y="102" text-anchor="start" font-size="10" font-weight="700" class="tk-force-f">Material B</text>
<text x="240" y="196" text-anchor="middle" font-size="8.6" font-weight="600" class="tk-muted">Both curves drawn to the exact same stress and strain scales</text>
</svg>
</figure>
</div>
<details class="flux-sol-drawer">
<summary>NCERT Ex. 8.3 &amp; 8.4 &bull; Complete Explanation</summary>
<div class="flux-sol-body">
<div class="flux-sol-formula">
<div class="flux-sol-kicker">Key Concept / Formula:</div>
<div>In a stress–strain plot: <strong>initial slope</strong> $= Y$ and <strong>peak stress</strong> $= \\sigma_u$ (strength).</div>
</div>
<div class="flux-sol-answer">
<div class="flux-sol-kicker">Final Answer:</div>
<div>
<p><strong>(a) Higher $Y$:</strong> <strong>Material A</strong> — its linear slope is noticeably steeper than B's.</p>
<p><strong>(b) Stronger:</strong> <strong>Material A</strong> — it sustains a higher fracture / ultimate stress before snapping.</p>
<p><strong>(i) False:</strong> For equal stress, steel suffers far less strain than rubber, so $Y_{\\text{steel}} > Y_{\\text{rubber}}$.</p>
<p><strong>(ii) True:</strong> Pulling a helical coil twists its wire cross-section (torsion), which is governed by <strong>shear modulus $G$</strong>.</p>
</div>
</div>
</div>
</details>
</div>`,
  },
  {
    id: 'xi-8-exc-3',
    classLevel: 'XI',
    chapterNum: 8,
    category: 'exercises',
    title: 'NCERT Ex. 8.5: Vertical Steel & Brass Composite Wires Carrying 4 kg & 6 kg',
    sourceBadge: 'NCERT Ex. 8.5',
    pyqTag: 'Composite Wires • Cumulative Load Trap',
    content: `<div class="flux-prob-wrap">
<div class="flux-prob-statement">
<p>Two wires of equal diameter $d = 0.25\\text{ cm}$ — steel (length $1.5\\text{ m}$) attached at the top carrying a $4.0\\text{ kg}$ mass at its bottom, and brass (length $1.0\\text{ m}$) hanging below the $4.0\\text{ kg}$ mass carrying a $6.0\\text{ kg}$ mass — hang vertically.</p>
<p>Compute the elongation of each wire ($Y_{\\text{steel}} = 2.0 \\times 10^{11}\\text{ Pa}$, $Y_{\\text{brass}} = 0.91 \\times 10^{11}\\text{ Pa}$, $g = 9.8\\text{ m s}^{-2}$).</p>
</div>
<details class="flux-sol-drawer">
<summary>NCERT Ex. 8.5 &bull; Step-by-Step Solution</summary>
<div class="flux-sol-body">
<div class="flux-sol-given">
<div class="flux-sol-kicker">Given (SI Units):</div>
<div class="flux-sol-given-grid">
<div class="flux-sol-given-item">$d = 2.5 \\times 10^{-3}\\text{ m} \\implies A = \\pi d^2/4 = 4.909 \\times 10^{-6}\\text{ m}^2$</div>
<div class="flux-sol-given-item">Steel load: $4 + 6 = 10\\text{ kg} \\implies F_s = 98\\text{ N}$</div>
<div class="flux-sol-given-item">Brass load: $6\\text{ kg} \\implies F_b = 58.8\\text{ N}$</div>
<div class="flux-sol-given-item">$L_s = 1.5\\text{ m},\\ L_b = 1.0\\text{ m}$</div>
</div>
</div>
<div class="flux-sol-formula">
<div class="flux-sol-kicker">Key Concept / Formula:</div>
<div>$\\Delta L = FL/(AY)$ applied separately using each wire's actual supported tension.</div>
</div>
<div class="flux-sol-steps">
$$\\begin{aligned}
\\Delta L_s &= \\frac{F_s L_s}{A Y_s} = \\frac{(98\\text{ N})(1.5\\text{ m})}{(4.909 \\times 10^{-6}\\text{ m}^2)(2.0 \\times 10^{11}\\text{ Pa})} = 1.50 \\times 10^{-4}\\text{ m} \\\\[6pt]
\\Delta L_b &= \\frac{F_b L_b}{A Y_b} = \\frac{(58.8\\text{ N})(1.0\\text{ m})}{(4.909 \\times 10^{-6}\\text{ m}^2)(0.91 \\times 10^{11}\\text{ Pa})} = 1.32 \\times 10^{-4}\\text{ m}
\\end{aligned}$$
</div>
<div class="flux-sol-answer">
<div class="flux-sol-kicker">Final Answer:</div>
<div><strong>Steel:</strong> $\\Delta L_s = 1.50 \\times 10^{-4}\\text{ m}$ &nbsp;|&nbsp; <strong>Brass:</strong> $\\Delta L_b = 1.32 \\times 10^{-4}\\text{ m}$</div>
</div>
<div class="flux-sol-insight">
<div class="flux-sol-kicker">Exam Trap:</div>
<div>The upper steel wire supports <strong>both</strong> masses ($4 + 6 = 10\\text{ kg}$), while the lower brass wire supports only $6\\text{ kg}$!</div>
</div>
</div>
</details>
</div>`,
  },
  {
    id: 'xi-8-exc-4',
    classLevel: 'XI',
    chapterNum: 8,
    category: 'exercises',
    title: 'NCERT Ex. 8.6: Aluminium Cube Fixed to a Wall — Pure Shear Deflection',
    sourceBadge: 'NCERT Ex. 8.6',
    pyqTag: 'Shear Modulus • Deflection',
    content: `<div class="flux-prob-wrap">
<div class="flux-prob-statement">
<p>The edge of an aluminium cube is $L = 10\\text{ cm}$ long. One vertical face is firmly fixed to a wall, and a mass of $m = 100\\text{ kg}$ is hung from the opposite face.</p>
<p>What is the vertical deflection $\\Delta x$ of this face ($G_{\\text{Al}} = 25\\text{ GPa}$, $g = 9.8\\text{ m s}^{-2}$)?</p>
</div>
<details class="flux-sol-drawer">
<summary>NCERT Ex. 8.6 &bull; Step-by-Step Solution</summary>
<div class="flux-sol-body">
<div class="flux-sol-given">
<div class="flux-sol-kicker">Given (SI Units):</div>
<div class="flux-sol-given-grid">
<div class="flux-sol-given-item">$L = 10\\text{ cm} = 0.10\\text{ m},\\ A = L^2 = 0.010\\text{ m}^2$</div>
<div class="flux-sol-given-item">$F = mg = (100)(9.8) = 980\\text{ N}$</div>
<div class="flux-sol-given-item">$G = 25\\text{ GPa} = 2.5 \\times 10^{10}\\text{ Pa}$</div>
</div>
</div>
<div class="flux-sol-formula">
<div class="flux-sol-kicker">Key Concept / Formula:</div>
<div>$G = FL/(A\\,\\Delta x) \\implies \\Delta x = FL/(AG)$</div>
</div>
<div class="flux-sol-steps">
$$\\begin{aligned}
\\Delta x &= \\frac{FL}{AG} = \\frac{(980\\text{ N})(0.10\\text{ m})}{(0.010\\text{ m}^2)(2.5 \\times 10^{10}\\text{ Pa})} \\\\[6pt]
         &= \\frac{98}{2.5 \\times 10^8} = 3.92 \\times 10^{-7}\\text{ m}
\\end{aligned}$$
</div>
<div class="flux-sol-answer">
<div class="flux-sol-kicker">Final Answer:</div>
<div><strong>Vertical shear deflection:</strong> $\\Delta x = 3.92 \\times 10^{-7}\\text{ m}$</div>
</div>
</div>
</details>
</div>`,
  },
  {
    id: 'xi-8-exc-5',
    classLevel: 'XI',
    chapterNum: 8,
    category: 'exercises',
    title: 'NCERT Ex. 8.10: Rigid 15 kg Bar Supported by Two Copper & One Iron Wire',
    sourceBadge: 'NCERT Ex. 8.10',
    pyqTag: 'Equal Extension • Diameter Ratio',
    content: `<div class="flux-prob-wrap">
<div class="flux-prob-statement">
<p>A rigid bar of mass $15\\text{ kg}$ is supported symmetrically by three wires each $2.0\\text{ m}$ long: the two outer wires are copper and the middle wire is iron.</p>
<p>Determine the ratio of their diameters ($d_{\\text{Cu}}/d_{\\text{Fe}}$) if each wire carries the same tension and stays horizontal ($Y_{\\text{Fe}} = 190\\text{ GPa}$, $Y_{\\text{Cu}} = 110\\text{ GPa}$).</p>
</div>
<details class="flux-sol-drawer">
<summary>NCERT Ex. 8.10 &bull; Step-by-Step Solution</summary>
<div class="flux-sol-body">
<div class="flux-sol-given">
<div class="flux-sol-kicker">Given:</div>
<div class="flux-sol-given-grid">
<div class="flux-sol-given-item">Equal $F$, equal $L = 2.0\\text{ m}$, equal $\\Delta L$</div>
<div class="flux-sol-given-item">$Y_{\\text{Fe}} = 190\\text{ GPa},\\ Y_{\\text{Cu}} = 110\\text{ GPa}$</div>
</div>
</div>
<div class="flux-sol-formula">
<div class="flux-sol-kicker">Key Concept / Formula:</div>
<div>$A = \\pi d^2/4 = FL/(Y\\,\\Delta L) \\implies d \\propto 1/\\sqrt{Y}$</div>
</div>
<div class="flux-sol-steps">
$$\\begin{aligned}
\\frac{d_{\\text{Cu}}^2}{d_{\\text{Fe}}^2} &= \\frac{Y_{\\text{Fe}}}{Y_{\\text{Cu}}} = \\frac{190}{110} = 1.727 \\\\[6pt]
\\frac{d_{\\text{Cu}}}{d_{\\text{Fe}}} &= \\sqrt{\\frac{190}{110}} = \\sqrt{1.727} \\approx 1.31
\\end{aligned}$$
</div>
<div class="flux-sol-answer">
<div class="flux-sol-kicker">Final Answer:</div>
<div><strong>Diameter ratio:</strong> $d_{\\text{Cu}} / d_{\\text{Fe}} \\approx 1.31$</div>
</div>
</div>
</details>
</div>`,
  },
  {
    id: 'xi-8-exc-6',
    classLevel: 'XI',
    chapterNum: 8,
    category: 'exercises',
    title: 'NCERT Ex. 8.11: Steel Wire Whirling a 14.5 kg Mass in a Vertical Circle',
    sourceBadge: 'NCERT Ex. 8.11',
    pyqTag: 'Circular Motion + Elasticity',
    content: `<div class="flux-prob-wrap">
<div class="flux-prob-statement">
<p>A $14.5\\text{ kg}$ mass fastened to the end of a steel wire of unstretched length $L = 1.0\\text{ m}$ is whirled in a vertical circle with angular velocity $f = 2\\text{ rev s}^{-1}$.</p>
<p>If the wire's cross-sectional area is $A = 0.065\\text{ cm}^2$, calculate its elongation at the <strong>lowest point</strong> of the path ($Y = 2.0 \\times 10^{11}\\text{ Pa}$, $g = 9.8\\text{ m s}^{-2}$).</p>
</div>
<details class="flux-sol-drawer">
<summary>NCERT Ex. 8.11 &bull; Step-by-Step Solution</summary>
<div class="flux-sol-body">
<div class="flux-sol-given">
<div class="flux-sol-kicker">Given (SI Units):</div>
<div class="flux-sol-given-grid">
<div class="flux-sol-given-item">$m = 14.5\\text{ kg},\\ L = 1.0\\text{ m}$</div>
<div class="flux-sol-given-item">$\\omega = 2\\pi f = 4\\pi\\text{ rad s}^{-1}$</div>
<div class="flux-sol-given-item">$A = 0.065\\text{ cm}^2 = 6.5 \\times 10^{-6}\\text{ m}^2$</div>
<div class="flux-sol-given-item">$Y = 2.0 \\times 10^{11}\\text{ Pa}$</div>
</div>
</div>
<div class="flux-sol-formula">
<div class="flux-sol-kicker">Key Concept / Formula:</div>
<div>At the lowest point, tension $T = mg + m\\omega^2 L$; &nbsp; $\\Delta L = TL/(AY)$.</div>
</div>
<div class="flux-sol-steps">
$$\\begin{aligned}
T &= mg + m\\omega^2 L \\\\[6pt]
  &= (14.5)(9.8) + (14.5)(16\\pi^2)(1.0) \\\\[6pt]
  &= 142.1 + 2289.7 = 2431.8\\text{ N} \\\\[6pt]
\\Delta L &= \\frac{TL}{AY} = \\frac{(2431.8\\text{ N})(1.0\\text{ m})}{(6.5 \\times 10^{-6}\\text{ m}^2)(2.0 \\times 10^{11}\\text{ Pa})} = 1.87 \\times 10^{-3}\\text{ m} = 1.87\\text{ mm}
\\end{aligned}$$
</div>
<div class="flux-sol-answer">
<div class="flux-sol-kicker">Final Answer:</div>
<div><strong>Elongation at lowest point:</strong> $\\Delta L = 1.87\\text{ mm}$ ($T = 2431.8\\text{ N}$)</div>
</div>
</div>
</details>
</div>`,
  },
  {
    id: 'xi-8-exc-7',
    classLevel: 'XI',
    chapterNum: 8,
    category: 'exercises',
    title: 'NCERT Ex. 8.13: Density of Seawater at 80.0 atm Pressure Depth',
    sourceBadge: 'NCERT Ex. 8.13',
    pyqTag: 'Compressibility • Density Change',
    content: `<div class="flux-prob-wrap">
<div class="flux-prob-statement">
<p>The density of seawater at the surface is $\\rho_0 = 1.03 \\times 10^3\\text{ kg m}^{-3}$. Find its density at a depth where the pressure is $\\Delta P = 80.0\\text{ atm}$.</p>
<p>Given: compressibility of water $k = 45.8 \\times 10^{-11}\\text{ Pa}^{-1}$ ($1\\text{ atm} = 1.013 \\times 10^5\\text{ Pa}$).</p>
</div>
<details class="flux-sol-drawer">
<summary>NCERT Ex. 8.13 &bull; Step-by-Step Solution</summary>
<div class="flux-sol-body">
<div class="flux-sol-given">
<div class="flux-sol-kicker">Given (SI Units):</div>
<div class="flux-sol-given-grid">
<div class="flux-sol-given-item">$\\rho_0 = 1.03 \\times 10^3\\text{ kg m}^{-3}$</div>
<div class="flux-sol-given-item">$\\Delta P = 80.0 \\times 1.013 \\times 10^5 = 8.104 \\times 10^6\\text{ Pa}$</div>
<div class="flux-sol-given-item">$k = 45.8 \\times 10^{-11}\\text{ Pa}^{-1}$</div>
</div>
</div>
<div class="flux-sol-formula">
<div class="flux-sol-kicker">Key Concept / Formula:</div>
<div>$|\\Delta V/V| = k\\,\\Delta P$; &nbsp; $\\rho = \\rho_0 / (1 - |\\Delta V/V|)$ (mass constant)</div>
</div>
<div class="flux-sol-steps">
$$\\begin{aligned}
\\left|\\frac{\\Delta V}{V}\\right| &= k\\,\\Delta P = (45.8 \\times 10^{-11})(8.104 \\times 10^6) = 3.71 \\times 10^{-3} \\\\[6pt]
\\rho &= \\frac{\\rho_0}{1 - |\\Delta V/V|} = \\frac{1.03 \\times 10^3}{1 - 0.00371} \\approx 1.034 \\times 10^3\\text{ kg m}^{-3}
\\end{aligned}$$
</div>
<div class="flux-sol-answer">
<div class="flux-sol-kicker">Final Answer:</div>
<div><strong>Density at 80.0 atm depth:</strong> $\\rho = 1.034 \\times 10^3\\text{ kg m}^{-3}$</div>
</div>
</div>
</details>
</div>`,
  },

  /* ==========================================================================
     4. ★ CBQ (12 Curated Questions: HRW, Serway–Jewett, NEET, JEE Main & CBSE)
     ========================================================================== */
  {
    id: 'xi-8-cbq-1',
    classLevel: 'XI',
    chapterNum: 8,
    category: 'competitive',
    cbqGroup: 'numerical',
    title: 'CBQ 1: Maximum Self-Supporting Length of a Freely Hanging Steel Wire',
    sourceBadge: 'Halliday–Resnick–Walker',
    pyqTag: 'Breaking Under Self-Weight • Thickness Independent',
    content: `<div class="flux-prob-wrap">
<div class="flux-prob-statement">
<p>Find the maximum length $L_{\\max}$ of a uniform steel wire ($\\rho = 7.8 \\times 10^3\\text{ kg m}^{-3}$, ultimate tensile strength $\\sigma_u = 4.0 \\times 10^8\\text{ Pa}$) that can hang vertically without snapping under its own weight ($g = 9.8\\text{ m s}^{-2}$).</p>
</div>
<details class="flux-sol-drawer">
<summary>HRW &bull; Step-by-Step Solution</summary>
<div class="flux-sol-body">
<div class="flux-sol-given">
<div class="flux-sol-kicker">Given (SI Units):</div>
<div class="flux-sol-given-grid">
<div class="flux-sol-given-item">$\\rho = 7.8 \\times 10^3\\text{ kg m}^{-3}$</div>
<div class="flux-sol-given-item">$\\sigma_u = 4.0 \\times 10^8\\text{ Pa},\\ g = 9.8\\text{ m s}^{-2}$</div>
</div>
</div>
<div class="flux-sol-formula">
<div class="flux-sol-kicker">Key Concept / Formula:</div>
<div>Maximum stress occurs at the top support: $\\sigma_{\\max} = Mg/A = (\\rho A L g)/A = \\rho g L \\le \\sigma_u$.</div>
</div>
<div class="flux-sol-steps">
$$\\begin{aligned}
\\rho g L_{\\max} &= \\sigma_u \\\\[6pt]
L_{\\max} &= \\frac{\\sigma_u}{\\rho g} = \\frac{4.0 \\times 10^8\\text{ Pa}}{(7.8 \\times 10^3\\text{ kg m}^{-3})(9.8\\text{ m s}^{-2})} \\\\[6pt]
         &= 5.23 \\times 10^3\\text{ m} = 5.23\\text{ km}
\\end{aligned}$$
</div>
<div class="flux-sol-answer">
<div class="flux-sol-kicker">Final Answer:</div>
<div>$L_{\\max} = 5.23\\text{ km}$</div>
</div>
<div class="flux-sol-insight">
<div class="flux-sol-kicker">Conceptual Takeaway:</div>
<div>The area $A$ cancels out completely—thickening the cable adds weight in the exact same proportion as strength!</div>
</div>
</div>
</details>
</div>`,
  },
  {
    id: 'xi-8-cbq-2',
    classLevel: 'XI',
    chapterNum: 8,
    category: 'competitive',
    cbqGroup: 'numerical',
    title: 'CBQ 2: Punching a Circular Hole Through a Steel Sheet — Shear Trap',
    sourceBadge: 'Halliday–Resnick–Walker',
    pyqTag: 'Shear Strength • Cylindrical Wall Area',
    content: `<div class="flux-prob-wrap">
<div class="flux-prob-statement">
<p>Find the minimum vertical force $F$ required to punch a circular hole of diameter $d = 2.0\\text{ cm}$ through a steel sheet of thickness $t = 5.0\\text{ mm}$ whose ultimate shear strength is $\\sigma_{s,\\max} = 3.5 \\times 10^8\\text{ Pa}$.</p>
</div>
<details class="flux-sol-drawer">
<summary>HRW &bull; Step-by-Step Solution</summary>
<div class="flux-sol-body">
<div class="flux-sol-given">
<div class="flux-sol-kicker">Given (SI Units):</div>
<div class="flux-sol-given-grid">
<div class="flux-sol-given-item">$d = 2.0 \\times 10^{-2}\\text{ m}$</div>
<div class="flux-sol-given-item">$t = 5.0 \\times 10^{-3}\\text{ m}$</div>
<div class="flux-sol-given-item">$\\sigma_{s,\\max} = 3.5 \\times 10^8\\text{ Pa}$</div>
</div>
</div>
<div class="flux-sol-formula">
<div class="flux-sol-kicker">Key Concept / Formula:</div>
<div>Sheared surface is the <strong>cylindrical wall</strong> of the punched slug: $A = \\pi d t$.</div>
</div>
<div class="flux-sol-steps">
$$\\begin{aligned}
A &= \\pi d t = \\pi(2.0 \\times 10^{-2}\\text{ m})(5.0 \\times 10^{-3}\\text{ m}) = 3.142 \\times 10^{-4}\\text{ m}^2 \\\\[6pt]
F &= \\sigma_{s,\\max}\\,A = (3.5 \\times 10^8\\text{ Pa})(3.142 \\times 10^{-4}\\text{ m}^2) = 1.10 \\times 10^5\\text{ N} = 110\\text{ kN}
\\end{aligned}$$
</div>
<div class="flux-sol-answer">
<div class="flux-sol-kicker">Final Answer:</div>
<div><strong>Minimum punching force:</strong> $F = 110\\text{ kN}$</div>
</div>
<div class="flux-sol-insight">
<div class="flux-sol-kicker">Exam Trap:</div>
<div>Never use the flat circular area $\\pi d^2/4$ — the metal shears along the <strong>vertical perimeter wall</strong> $\\pi d t$!</div>
</div>
</div>
</details>
</div>`,
  },
  {
    id: 'xi-8-cbq-3',
    classLevel: 'XI',
    chapterNum: 8,
    category: 'competitive',
    cbqGroup: 'numerical',
    title: 'CBQ 3: Elongation of an Accelerating Elevator Steel Cable',
    sourceBadge: 'Serway & Jewett',
    pyqTag: "Dynamics + Young's Modulus",
    content: `<div class="flux-prob-wrap">
<div class="flux-prob-statement">
<p>A steel cable of radius $r = 1.0\\text{ cm}$ and length $L = 20\\text{ m}$ ($Y = 2.0 \\times 10^{11}\\text{ Pa}$) accelerates a $1200\\text{ kg}$ elevator upward at $a = 2.0\\text{ m s}^{-2}$ ($g = 10\\text{ m s}^{-2}$). Find the elongation $\\Delta L$ of the cable.</p>
</div>
<details class="flux-sol-drawer">
<summary>Serway &amp; Jewett &bull; Step-by-Step Solution</summary>
<div class="flux-sol-body">
<div class="flux-sol-given">
<div class="flux-sol-kicker">Given (SI Units):</div>
<div class="flux-sol-given-grid">
<div class="flux-sol-given-item">$m = 1200\\text{ kg},\\ a = 2.0\\text{ m s}^{-2},\\ g = 10\\text{ m s}^{-2}$</div>
<div class="flux-sol-given-item">$r = 1.0 \\times 10^{-2}\\text{ m} \\implies A = \\pi r^2 = 3.142 \\times 10^{-4}\\text{ m}^2$</div>
<div class="flux-sol-given-item">$L = 20\\text{ m},\\ Y = 2.0 \\times 10^{11}\\text{ Pa}$</div>
</div>
</div>
<div class="flux-sol-formula">
<div class="flux-sol-kicker">Key Concept / Formula:</div>
<div>Upward acceleration raises cable tension: $T = m(g + a)$; &nbsp; $\\Delta L = TL/(AY)$.</div>
</div>
<div class="flux-sol-steps">
$$\\begin{aligned}
T &= m(g + a) = (1200)(10 + 2.0) = 1.44 \\times 10^4\\text{ N} \\\\[6pt]
\\Delta L &= \\frac{TL}{AY} = \\frac{(1.44 \\times 10^4)(20)}{(3.142 \\times 10^{-4})(2.0 \\times 10^{11})} \\\\[6pt]
         &= 4.58 \\times 10^{-3}\\text{ m} = 4.58\\text{ mm}
\\end{aligned}$$
</div>
<div class="flux-sol-answer">
<div class="flux-sol-kicker">Final Answer:</div>
<div><strong>Cable elongation:</strong> $\\Delta L = 4.58\\text{ mm}$ ($T = 1.44 \\times 10^4\\text{ N}$)</div>
</div>
</div>
</details>
</div>`,
  },
  {
    id: 'xi-8-cbq-4',
    classLevel: 'XI',
    chapterNum: 8,
    category: 'competitive',
    cbqGroup: 'numerical',
    title: 'CBQ 4: Volume Decrease of a Solid Brass Sphere in the Deep Sea',
    sourceBadge: 'Serway & Jewett',
    pyqTag: 'Bulk Modulus • Isotropic Compression',
    content: `<div class="flux-prob-wrap">
<div class="flux-prob-statement">
<p>A solid brass sphere of volume $V = 0.50\\text{ m}^3$ ($B = 6.1 \\times 10^{10}\\text{ Pa}$) is lowered into the deep ocean where gauge pressure reaches $\\Delta P = 2.0 \\times 10^7\\text{ Pa}$. Find the magnitude of its volume decrease $|\\Delta V|$.</p>
</div>
<details class="flux-sol-drawer">
<summary>Serway &amp; Jewett &bull; Step-by-Step Solution</summary>
<div class="flux-sol-body">
<div class="flux-sol-given">
<div class="flux-sol-kicker">Given (SI Units):</div>
<div class="flux-sol-given-grid">
<div class="flux-sol-given-item">$V = 0.50\\text{ m}^3$</div>
<div class="flux-sol-given-item">$\\Delta P = 2.0 \\times 10^7\\text{ Pa}$</div>
<div class="flux-sol-given-item">$B = 6.1 \\times 10^{10}\\text{ Pa}$</div>
</div>
</div>
<div class="flux-sol-formula">
<div class="flux-sol-kicker">Key Concept / Formula:</div>
<div>$B = -\\Delta P/(\\Delta V/V) \\implies |\\Delta V| = V\\,\\Delta P / B$</div>
</div>
<div class="flux-sol-steps">
$$\\begin{aligned}
|\\Delta V| &= \\frac{V\\,\\Delta P}{B} = \\frac{(0.50\\text{ m}^3)(2.0 \\times 10^7\\text{ Pa})}{6.1 \\times 10^{10}\\text{ Pa}} \\\\[6pt]
           &= 1.64 \\times 10^{-4}\\text{ m}^3 = 164\\text{ cm}^3
\\end{aligned}$$
</div>
<div class="flux-sol-answer">
<div class="flux-sol-kicker">Final Answer:</div>
<div>$|\\Delta V| = 1.64 \\times 10^{-4}\\text{ m}^3 = 164\\text{ cm}^3$</div>
</div>
</div>
</details>
</div>`,
  },
  {
    id: 'xi-8-cbq-5',
    classLevel: 'XI',
    chapterNum: 8,
    category: 'competitive',
    cbqGroup: 'numerical',
    title: 'CBQ 5: Dimensional Scaling of Wire Elongation (2L, 2r)',
    sourceBadge: 'NEET PYQ',
    pyqTag: 'Scaling • ΔL ∝ L / r²',
    content: `<div class="flux-prob-wrap">
<div class="flux-prob-statement">
<p>A wire of length $L$ and radius $r$ stretches by $l$ under a tensile force $F$. Find the elongation $\\Delta L'$ of another wire of the exact same material with length $2L$ and radius $2r$ under the same force $F$.</p>
</div>
<details class="flux-sol-drawer">
<summary>NEET PYQ &bull; Step-by-Step Solution</summary>
<div class="flux-sol-body">
<div class="flux-sol-formula">
<div class="flux-sol-kicker">Key Concept / Formula:</div>
<div>Since $F$ and $Y$ are identical: $\\Delta L = FL/(\\pi r^2 Y) \\implies \\Delta L \\propto L/r^2$.</div>
</div>
<div class="flux-sol-steps">
$$\\begin{aligned}
\\frac{\\Delta L'}{l} &= \\left(\\frac{L'}{L}\\right)\\left(\\frac{r}{r'}\\right)^2 = \\left(\\frac{2L}{L}\\right)\\left(\\frac{r}{2r}\\right)^2 \\\\[6pt]
                    &= 2 \\times \\frac{1}{4} = \\frac{1}{2} \\implies \\Delta L' = \\frac{l}{2}
\\end{aligned}$$
</div>
<div class="flux-sol-answer">
<div class="flux-sol-kicker">Final Answer:</div>
<div>$\\Delta L' = l/2$</div>
</div>
</div>
</details>
</div>`,
  },
  {
    id: 'xi-8-cbq-6',
    classLevel: 'XI',
    chapterNum: 8,
    category: 'competitive',
    cbqGroup: 'conceptual',
    title: 'CBQ 6: Sudden Loading & 50% Heat Dissipation in a Stretched Wire',
    sourceBadge: 'NEET PYQ',
    pyqTag: 'Work–Energy Theorem • Elastic PE',
    content: `<div class="flux-prob-wrap">
<div class="flux-prob-statement">
<p>A mass $M$ is attached gently or suddenly to a light vertical wire, producing a final static elongation $\\Delta L$. Compare the loss in gravitational potential energy of the mass with the elastic potential energy stored in the wire, and show what happens to the difference.</p>
</div>
<details class="flux-sol-drawer">
<summary>NEET PYQ &bull; Conceptual Proof</summary>
<div class="flux-sol-body">
<div class="flux-sol-formula">
<div class="flux-sol-kicker">Key Concept / Formula:</div>
<div>Loss in gravitational PE $= Mg\\,\\Delta L$; &nbsp; Stored elastic PE $U = \\frac{1}{2}F\\,\\Delta L = \\frac{1}{2}Mg\\,\\Delta L$.</div>
</div>
<div class="flux-sol-steps">
$$\\begin{aligned}
\\Delta U_{\\text{grav}} &= Mg\\,\\Delta L \\\\[6pt]
U_{\\text{elastic}} &= \\frac{1}{2}Mg\\,\\Delta L \\\\[6pt]
E_{\\text{dissipated}} &= Mg\\,\\Delta L - \\frac{1}{2}Mg\\,\\Delta L = \\frac{1}{2}Mg\\,\\Delta L = 50\\%
\\end{aligned}$$
</div>
<div class="flux-sol-answer">
<div class="flux-sol-kicker">Final Answer:</div>
<div>Exactly <strong>50%</strong> of the lost gravitational PE is stored as elastic PE; the remaining <strong>50%</strong> is converted into heat and damped vibrations.</div>
</div>
</div>
</details>
</div>`,
  },
  {
    id: 'xi-8-cbq-7',
    classLevel: 'XI',
    chapterNum: 8,
    category: 'competitive',
    cbqGroup: 'conceptual',
    title: "CBQ 7: Poisson's Ratio & Fractional Volume Expansion of a Stretched Wire",
    sourceBadge: 'NEET PYQ',
    pyqTag: "Poisson's Ratio • Volume Strain",
    content: `<div class="flux-prob-wrap">
<div class="flux-prob-statement">
<p>A metallic wire with Poisson's ratio $\\sigma = 0.30$ is stretched by a longitudinal strain $\\varepsilon = 2.0 \\times 10^{-3}$. Find its <strong>lateral strain</strong> and <strong>fractional volume increase $\\Delta V/V$</strong>, and state why $\\sigma = 0.50$ implies constant volume.</p>
</div>
<details class="flux-sol-drawer">
<summary>NEET PYQ &bull; Step-by-Step Solution</summary>
<div class="flux-sol-body">
<div class="flux-sol-formula">
<div class="flux-sol-kicker">Key Concept / Formula:</div>
<div>Lateral strain $= -\\sigma\\varepsilon$; &nbsp; For $V = \\pi r^2 L$, &nbsp; $\\Delta V/V = \\Delta L/L + 2(\\Delta r/r) = (1 - 2\\sigma)\\varepsilon$.</div>
</div>
<div class="flux-sol-steps">
$$\\begin{aligned}
\\frac{\\Delta r}{r} &= -\\sigma\\varepsilon = -(0.30)(2.0 \\times 10^{-3}) = -6.0 \\times 10^{-4} \\\\[6pt]
\\frac{\\Delta V}{V} &= (1 - 2\\sigma)\\varepsilon = (1 - 0.60)(2.0 \\times 10^{-3}) = +8.0 \\times 10^{-4}
\\end{aligned}$$
</div>
<div class="flux-sol-answer">
<div class="flux-sol-kicker">Final Answer:</div>
<div><strong>Lateral strain:</strong> $-6.0 \\times 10^{-4}$ &nbsp;|&nbsp; <strong>Volume strain:</strong> $+8.0 \\times 10^{-4}$ (at $\\sigma = 0.50$, $1 - 2\\sigma = 0 \\implies \\Delta V = 0$).</div>
</div>
</div>
</details>
</div>`,
  },
  {
    id: 'xi-8-cbq-8',
    classLevel: 'XI',
    chapterNum: 8,
    category: 'competitive',
    cbqGroup: 'conceptual',
    title: "CBQ 8: Equivalent Young's Modulus & Energy Ratio in Series Wires",
    sourceBadge: 'JEE Main',
    pyqTag: 'Series Combination • Energy Ratio',
    content: `<div class="flux-prob-wrap">
<div class="flux-prob-statement">
<p>Two wires of equal length $L$ and equal area $A$, having Young's moduli $Y_1$ and $Y_2$, are joined end-to-end and stretched by a tension $F$. Derive <strong>(a)</strong> the effective Young's modulus $Y_{\\text{eff}}$ of the composite wire, and <strong>(b)</strong> the ratio of stored elastic energies $U_1/U_2$.</p>
</div>
<details class="flux-sol-drawer">
<summary>JEE Main &bull; Step-by-Step Derivation</summary>
<div class="flux-sol-body">
<div class="flux-sol-formula">
<div class="flux-sol-kicker">Key Concept / Formula:</div>
<div>In series, tension $F$ is identical: $\\Delta L_{\\text{total}} = \\Delta L_1 + \\Delta L_2$ with total length $2L$.</div>
</div>
<div class="flux-sol-steps">
$$\\begin{aligned}
\\frac{F(2L)}{A Y_{\\text{eff}}} &= \\frac{FL}{A Y_1} + \\frac{FL}{A Y_2} \\\\[6pt]
\\implies \\frac{2}{Y_{\\text{eff}}} &= \\frac{1}{Y_1} + \\frac{1}{Y_2} = \\frac{Y_1 + Y_2}{Y_1 Y_2} \\implies Y_{\\text{eff}} = \\frac{2 Y_1 Y_2}{Y_1 + Y_2} \\\\[6pt]
\\frac{U_1}{U_2} &= \\frac{F^2 L/(2 A Y_1)}{F^2 L/(2 A Y_2)} = \\frac{Y_2}{Y_1}
\\end{aligned}$$
</div>
<div class="flux-sol-answer">
<div class="flux-sol-kicker">Final Answer:</div>
<div><strong>(a)</strong> $Y_{\\text{eff}} = \\dfrac{2 Y_1 Y_2}{Y_1 + Y_2}$ (harmonic mean) &nbsp;|&nbsp; <strong>(b)</strong> $U_1 / U_2 = Y_2 / Y_1$ (the softer wire stores more energy!).</div>
</div>
</div>
</details>
</div>`,
  },
  {
    id: 'xi-8-cbq-9',
    classLevel: 'XI',
    chapterNum: 8,
    category: 'competitive',
    cbqGroup: 'numerical',
    title: 'CBQ 9: Elongation & Stress Profile of a Heavy Hanging Copper Wire',
    sourceBadge: 'JEE Main',
    pyqTag: 'Self-Weight Elongation • Stress Profile',
    content: `<div class="flux-prob-wrap">
<div class="flux-prob-statement">
<p>A uniform copper wire of length $L = 10\\text{ m}$, density $\\rho = 8.9 \\times 10^3\\text{ kg m}^{-3}$, and $Y = 1.1 \\times 10^{11}\\text{ Pa}$ hangs vertically under its own weight ($g = 10\\text{ m s}^{-2}$). Calculate its elongation $\\Delta L$ and identify where tensile stress is maximum and zero.</p>
</div>
<details class="flux-sol-drawer">
<summary>JEE Main &bull; Step-by-Step Solution</summary>
<div class="flux-sol-body">
<div class="flux-sol-given">
<div class="flux-sol-kicker">Given (SI Units):</div>
<div class="flux-sol-given-grid">
<div class="flux-sol-given-item">$L = 10\\text{ m},\\ g = 10\\text{ m s}^{-2}$</div>
<div class="flux-sol-given-item">$\\rho = 8.9 \\times 10^3\\text{ kg m}^{-3},\\ Y = 1.1 \\times 10^{11}\\text{ Pa}$</div>
</div>
</div>
<div class="flux-sol-formula">
<div class="flux-sol-kicker">Key Concept / Formula:</div>
<div>Self-weight elongation: $\\Delta L = \\rho g L^2 / (2Y)$; &nbsp; Local stress $\\sigma(x) = \\rho g x$ ($x$ from bottom).</div>
</div>
<div class="flux-sol-steps">
$$\\begin{aligned}
\\Delta L &= \\frac{\\rho g L^2}{2Y} = \\frac{(8.9 \\times 10^3)(10)(10)^2}{2(1.1 \\times 10^{11})} \\\\[6pt]
         &= \\frac{8.9 \\times 10^6}{2.2 \\times 10^{11}} = 4.05 \\times 10^{-5}\\text{ m} = 0.0405\\text{ mm}
\\end{aligned}$$
</div>
<div class="flux-sol-answer">
<div class="flux-sol-kicker">Final Answer:</div>
<div>$\\Delta L = 0.0405\\text{ mm}$ &nbsp;|&nbsp; Stress is <strong>maximum at the top support</strong> ($\\rho g L$) and <strong>zero at the free lower end</strong>.</div>
</div>
</div>
</details>
</div>`,
  },
  {
    id: 'xi-8-cbq-10',
    classLevel: 'XI',
    chapterNum: 8,
    category: 'competitive',
    cbqGroup: 'conceptual',
    title: 'CBQ 10: Two-Material Stress–Strain Diagnostic (X vs. Y)',
    sourceBadge: 'CBSE Graph-Based CBQ',
    pyqTag: 'Stress–Strain Graph • Energy Density',
    content: `<div class="flux-prob-wrap">
<div class="flux-prob-statement">
<p>Analyze the stress–strain curves for materials <strong>X</strong> and <strong>Y</strong> drawn to identical scales. Identify: <strong>(i)</strong> higher $Y$, <strong>(ii)</strong> stronger material, <strong>(iii)</strong> more ductile material, and <strong>(iv)</strong> higher elastic energy density at identical elastic stress.</p>
<figure class="c11-tikz-card" id="fig-cbq-10-xy">
<svg class="c11-tikz-svg" viewBox="0 0 480 214" width="100%" role="img" aria-label="Stress-strain diagnostic comparing Material X (steep slope, high ultimate strength, snaps near peak) versus Material Y (gentler slope, wide plastic region before fracture)">
<defs>
<marker id="tk-c8-cbq10" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse">
<path d="M 0 1.2 L 9.5 5 L 0 8.8 z" class="tk-vel-f"/>
</marker>
</defs>
<line x1="64" y1="176" x2="416" y2="176" class="tk-geom" stroke-width="1.5" marker-end="url(#tk-c8-cbq10)"/>
<line x1="70" y1="182" x2="70" y2="20" class="tk-geom" stroke-width="1.5" marker-end="url(#tk-c8-cbq10)"/>
<text x="424" y="180" text-anchor="start" font-size="10.2" font-weight="700" class="tk-ink">Strain (ε)</text>
<text x="70" y="14" text-anchor="middle" font-size="10.2" font-weight="700" class="tk-ink">Stress (σ)</text>
<text x="61" y="189" text-anchor="end" font-size="9.5" font-weight="700" class="tk-ink">O</text>
<!-- Material X: steep, high σ_u, breaks near D -->
<path d="M 70 176 L 122 44 Q 134 32 152 36" fill="none" class="tk-vel" stroke-width="2.5"/>
<circle cx="152" cy="36" r="3.6" class="tk-vel-f"/>
<text x="160" y="39" text-anchor="start" font-size="10" font-weight="700" class="tk-vel-f">X (high σᵤ, brittle)</text>
<!-- Material Y: gentler slope, wide plastic zone -->
<path d="M 70 176 L 176 112 C 218 92 276 80 326 86 C 350 89 366 102 380 116" fill="none" class="tk-force" stroke-width="2.5"/>
<circle cx="380" cy="116" r="3.6" class="tk-force-f"/>
<text x="330" y="74" text-anchor="middle" font-size="10" font-weight="700" class="tk-force-f">Y (wide plastic zone)</text>
<text x="242" y="203" text-anchor="middle" font-size="8.6" font-weight="600" class="tk-muted">Both curves drawn to identical stress and strain axes</text>
</svg>
</figure>
</div>
<details class="flux-sol-drawer">
<summary>CBSE Graph CBQ &bull; Complete Diagnostic</summary>
<div class="flux-sol-body">
<div class="flux-sol-answer">
<div class="flux-sol-kicker">Final Answer:</div>
<div>
<p><strong>(i) Higher $Y$:</strong> <strong>X</strong> (steeper linear slope).</p>
<p><strong>(ii) Stronger:</strong> <strong>X</strong> (higher ultimate tensile stress $\\sigma_u$).</p>
<p><strong>(iii) More ductile:</strong> <strong>Y</strong> (wide plastic deformation region between yield and fracture).</p>
<p><strong>(iv) Higher elastic energy density at equal elastic stress $\\sigma$:</strong> <strong>Y</strong> — since $u = \\sigma^2/(2Y) \\propto 1/Y$, the softer material stores more energy per unit volume.</p>
</div>
</div>
</div>
</details>
</div>`,
  },
  {
    id: 'xi-8-cbq-11',
    classLevel: 'XI',
    chapterNum: 8,
    category: 'competitive',
    cbqGroup: 'ar-case',
    title: 'CBQ 11: Assertion–Reason — Elastic Fatigue in Bridges',
    sourceBadge: 'CBSE Assertion–Reason',
    pyqTag: 'Elastic Fatigue • Board Classic',
    content: `<div class="flux-prob-wrap">
<div class="flux-prob-statement">
<p><strong>Assertion (A):</strong> Bridges are declared unsafe after long use due to elastic fatigue.</p>
<p><strong>Reason (R):</strong> Repeated alternating loading cycles gradually degrade internal restoring forces, causing temporary loss of elastic strength.</p>
<p>Choose the correct option: <strong>(a)</strong> Both A and R true, R explains A; <strong>(b)</strong> Both true, R does not explain A; <strong>(c)</strong> A true, R false; <strong>(d)</strong> A false, R true.</p>
</div>
<details class="flux-sol-drawer">
<summary>CBSE A–R &bull; Explanation &amp; Answer</summary>
<div class="flux-sol-body">
<div class="flux-sol-formula">
<div class="flux-sol-kicker">Key Concept:</div>
<div><strong>Elastic fatigue</strong> is the loss of elastic strength suffered by a material subjected to repeated cyclic stresses—even when each cycle stays below the static yield point.</div>
</div>
<div class="flux-sol-answer">
<div class="flux-sol-kicker">Final Answer:</div>
<div><strong>Option (a):</strong> Both A and R are true, and R is the correct explanation of A.</div>
</div>
</div>
</details>
</div>`,
  },
  {
    id: 'xi-8-cbq-12',
    classLevel: 'XI',
    chapterNum: 8,
    category: 'competitive',
    cbqGroup: 'ar-case',
    title: 'CBQ 12: Case-Study — Bridge I-Girder & Crane Cable Design',
    sourceBadge: 'CBSE Case Study (4 Marks)',
    pyqTag: 'Beam Sag • I-Beam • Crane Safety',
    content: `<div class="flux-prob-wrap">
<div class="flux-prob-statement">
<p>Civil engineers use $\\delta = Wl^3/(4bd^3Y)$ for midspan sag of a loaded rectangular beam and $A = \\pi r^2 \\ge Mg/\\sigma_y$ to size steel crane cables safely.</p>
<p>Answer: <strong>(i)</strong> By what factor does midspan sag decrease if girder depth $d$ is increased by $50\\%$? <strong>(ii)</strong> Why is steel removed near the central neutral axis in an I-beam? <strong>(iii)</strong> If the lifted crane load doubles, by what factor must the minimum cable radius scale?</p>
</div>
<details class="flux-sol-drawer">
<summary>CBSE Case Study &bull; Step-by-Step Solution</summary>
<div class="flux-sol-body">
<div class="flux-sol-steps">
$$\\begin{aligned}
\\text{(i) } \\frac{\\delta}{\\delta'} &= \\left(\\frac{d'}{d}\\right)^3 = (1.5)^3 = 3.375 \\\\[6pt]
\\text{(iii) } r_{\\min} &\\propto \\sqrt{M} \\implies \\frac{r'}{r} = \\sqrt{2} \\approx 1.414
\\end{aligned}$$
</div>
<div class="flux-sol-answer">
<div class="flux-sol-kicker">Final Answer:</div>
<div>
<p><strong>(i)</strong> Sag decreases by a factor of <strong>$3.375$</strong> ($1.5^3$).</p>
<p><strong>(ii)</strong> Bending stress nearly vanishes along the central neutral axis and peaks at the top (compression) and bottom (tension) flanges—removing core steel saves weight &amp; cost while preserving high depth $d$ and buckling resistance.</p>
<p><strong>(iii)</strong> Minimum cable radius scales by <strong>$\\sqrt{2} \\approx 1.414$</strong>.</p>
</div>
</div>
</div>
</details>
</div>`,
  },
];
