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
    title: '8.1 Introduction (Elasticity & Plasticity)',
    sourceBadge: 'NCERT §8.1',
    pyqTag: 'Deforming Force • Restoring Force • Elasticity vs. Plasticity',
    content: `<div class="c11-notes-lines">
<p><strong>Deforming Force:</strong> An external force that changes the size, shape, or both of a real solid body.</p>
<p><strong>Restoring Force:</strong> Internal interatomic force developed inside a deformed body opposing deformation and tending to restore its original configuration ($F_{\\text{restoring}} = F_{\\text{applied}}$ in static equilibrium).</p>
<p><strong>Elastic Body &amp; Elasticity:</strong> A body that regains its original size and shape completely once the deforming force is removed (e.g., steel, quartz).</p>
<p><strong>Plastic Body &amp; Plasticity:</strong> A body that shows no tendency to recover and retains permanent deformation after the deforming force is removed (e.g., putty, wet clay).</p>
</div>`,
  },

  {
    id: 'xi-8-not-2',
    classLevel: 'XI',
    chapterNum: 8,
    category: 'derivations',
    blockType: 'table',
    blockLabel: 'COMPARISON & DATA TABLE',
    title: '8.2 Stress and Strain',
    sourceBadge: 'NCERT §8.2',
    pyqTag: 'NCERT Fig. 8.1 • Tensile, Shear & Hydraulic Modes',
    content: `<div id="stress-strain" class="scroll-mt-32 c11-notes-lines">
<p><strong>Stress ($\\sigma$):</strong> Internal restoring force per unit cross-sectional area of a deformed solid:</p>
</div>

<div class="flux-final-eq-box">
<div class="flux-final-eq-math">$$\\sigma = \\frac{F}{A}$$</div>
</div>

<div class="flux-where-legend">
<div class="flux-where-title">Where:</div>
<dl class="flux-where-grid">
<div class="flux-where-item"><dt class="flux-where-sym">$\\sigma$</dt><dd class="flux-where-desc">Stress <span class="flux-where-unit">(N m⁻² or Pa, $[ML^{-1}T^{-2}]$)</span></dd></div>
<div class="flux-where-item"><dt class="flux-where-sym">$F$</dt><dd class="flux-where-desc">Internal restoring force <span class="flux-where-unit">(N)</span></dd></div>
<div class="flux-where-item"><dt class="flux-where-sym">$A$</dt><dd class="flux-where-desc">Cross-sectional area <span class="flux-where-unit">(m²)</span></dd></div>
<div class="flux-where-item"><dt class="flux-where-sym">$\\varepsilon$</dt><dd class="flux-where-desc">Strain — fractional change in dimension <span class="flux-where-unit">(dimensionless)</span></dd></div>
</dl>
</div>

<figure class="c11-tikz-card" id="fig-8-1-stress-strain">
<svg class="c11-tikz-svg" viewBox="0 0 540 282" width="100%" role="img" aria-label="NCERT four-panel diagram comparing (a) tensile stretching (F, A, ΔL/L), (b) compressive shortening, (c) tangential shear tilt (F, L, Δx, θ), and (d) hydraulic volumetric compression (p, V, V-ΔV, ΔV/V)">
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

<line x1="135" y1="12" x2="135" y2="270" class="tk-geom-dashed" stroke-width="0.95"/>
<line x1="270" y1="12" x2="270" y2="270" class="tk-geom-dashed" stroke-width="0.95"/>
<line x1="405" y1="12" x2="405" y2="270" class="tk-geom-dashed" stroke-width="0.95"/>

<!-- (a) Tensile: uniform rod width from support to L + ΔL -->
<text x="68" y="22" text-anchor="middle" font-size="10.5" font-weight="700" class="tk-ink">(a) Tensile</text>
<line x1="34" y1="44" x2="102" y2="44" class="tk-geom" stroke-width="1.6"/>
<path d="M 40 44 L 45 38 M 52 44 L 57 38 M 64 44 L 69 38 M 76 44 L 81 38 M 88 44 L 93 38" class="tk-geom" stroke-width="0.95"/>
<rect x="52" y="44" width="32" height="136" class="tk-peach-front" stroke-width="1.25"/>
<rect x="53" y="150" width="30" height="29" class="tk-film-tint"/>
<line x1="32" y1="150" x2="106" y2="150" class="tk-geom-dashed" stroke-width="1.05"/>
<line x1="84" y1="180" x2="106" y2="180" class="tk-geom-dashed" stroke-width="0.95"/>
<ellipse cx="68" cy="112" rx="16" ry="3.8" class="tk-geom-dashed" stroke-width="0.95"/>
<text x="68" y="106" text-anchor="middle" font-size="9.5" font-weight="700" font-style="italic" class="tk-ink tk-halo">A</text>
<line x1="36" y1="46" x2="36" y2="148" class="tk-vel" stroke-width="1.25" marker-start="url(#tk-c8-81-v)" marker-end="url(#tk-c8-81-v)"/>
<text x="29" y="100" text-anchor="end" font-size="10.5" font-weight="700" font-style="italic" class="tk-vel-f tk-halo">L</text>
<line x1="100" y1="153" x2="100" y2="177" class="tk-vel" stroke-width="1.25" marker-start="url(#tk-c8-81-v)" marker-end="url(#tk-c8-81-v)"/>
<text x="106" y="169" text-anchor="start" font-size="10" font-weight="700" font-style="italic" class="tk-vel-f tk-halo">ΔL</text>
<line x1="68" y1="180" x2="68" y2="220" class="tk-force" stroke-width="1.7" marker-end="url(#tk-c8-81-f)"/>
<text x="77" y="210" text-anchor="start" font-size="11" font-weight="700" font-style="italic" class="tk-force-f tk-halo">F</text>
<text x="68" y="248" text-anchor="middle" font-size="9.5" font-weight="700" font-style="italic" class="tk-vel-f">ε = ΔL / L</text>
<text x="68" y="264" text-anchor="middle" font-size="8.5" font-weight="600" class="tk-muted">Elongation</text>

<!-- (b) Compressive: unsigned strain formula -->
<text x="202" y="22" text-anchor="middle" font-size="10.5" font-weight="700" class="tk-ink">(b) Compressive</text>
<rect x="184" y="64" width="36" height="32" class="tk-geom-dashed" stroke-width="1.15"/>
<rect x="182" y="96" width="40" height="94" class="tk-peach-front" stroke-width="1.25"/>
<line x1="166" y1="190" x2="238" y2="190" class="tk-geom" stroke-width="1.6"/>
<path d="M 172 190 L 166 197 M 184 190 L 178 197 M 196 190 L 190 197 M 208 190 L 202 197 M 220 190 L 214 197 M 232 190 L 226 197" class="tk-geom" stroke-width="0.95"/>
<ellipse cx="202" cy="144" rx="20" ry="4" class="tk-geom-dashed" stroke-width="0.95"/>
<text x="202" y="138" text-anchor="middle" font-size="9.5" font-weight="700" font-style="italic" class="tk-ink tk-halo">A</text>
<line x1="202" y1="36" x2="202" y2="91" class="tk-force" stroke-width="1.7" marker-end="url(#tk-c8-81-f)"/>
<text x="211" y="54" text-anchor="start" font-size="11" font-weight="700" font-style="italic" class="tk-force-f tk-halo">F</text>
<line x1="164" y1="67" x2="164" y2="187" class="tk-vel" stroke-width="1.25" marker-start="url(#tk-c8-81-v)" marker-end="url(#tk-c8-81-v)"/>
<text x="157" y="132" text-anchor="end" font-size="10.5" font-weight="700" font-style="italic" class="tk-vel-f tk-halo">L</text>
<line x1="224" y1="64" x2="244" y2="64" class="tk-geom-dashed" stroke-width="0.9"/>
<line x1="224" y1="96" x2="244" y2="96" class="tk-geom-dashed" stroke-width="0.9"/>
<line x1="238" y1="67" x2="238" y2="93" class="tk-vel" stroke-width="1.25" marker-start="url(#tk-c8-81-v)" marker-end="url(#tk-c8-81-v)"/>
<text x="244" y="84" text-anchor="start" font-size="10" font-weight="700" font-style="italic" class="tk-vel-f tk-halo">ΔL</text>
<text x="202" y="248" text-anchor="middle" font-size="9.5" font-weight="700" font-style="italic" class="tk-vel-f">ε = ΔL / L</text>
<text x="202" y="264" text-anchor="middle" font-size="8.5" font-weight="600" class="tk-muted">Compression</text>

<!-- (c) Shearing: unobstructed θ beside/inside angle arc -->
<text x="338" y="22" text-anchor="middle" font-size="10.5" font-weight="700" class="tk-ink">(c) Shearing</text>
<line x1="292" y1="190" x2="388" y2="190" class="tk-geom" stroke-width="1.6"/>
<path d="M 298 190 L 292 197 M 310 190 L 304 197 M 322 190 L 316 197 M 334 190 L 328 197 M 346 190 L 340 197 M 358 190 L 352 197 M 370 190 L 364 197 M 382 190 L 376 197" class="tk-geom" stroke-width="0.95"/>
<rect x="304" y="96" width="52" height="94" class="tk-geom-dashed" stroke-width="1.1"/>
<polygon points="304,190 356,190 392,96 340,96" class="tk-peach-mid" stroke-width="1.3"/>
<line x1="340" y1="62" x2="392" y2="62" class="tk-force" stroke-width="1.7" marker-end="url(#tk-c8-81-f)"/>
<text x="366" y="53" text-anchor="middle" font-size="10.5" font-weight="700" font-style="italic" class="tk-force-f tk-halo">F</text>
<line x1="304" y1="74" x2="304" y2="92" class="tk-geom-dashed" stroke-width="0.9"/>
<line x1="340" y1="74" x2="340" y2="92" class="tk-geom-dashed" stroke-width="0.9"/>
<line x1="307" y1="79" x2="337" y2="79" class="tk-vel" stroke-width="1.2" marker-start="url(#tk-c8-81-v)" marker-end="url(#tk-c8-81-v)"/>
<text x="322" y="72" text-anchor="middle" font-size="9.5" font-weight="700" font-style="italic" class="tk-vel-f tk-halo">Δx</text>
<line x1="292" y1="99" x2="292" y2="187" class="tk-vel" stroke-width="1.25" marker-start="url(#tk-c8-81-v)" marker-end="url(#tk-c8-81-v)"/>
<text x="286" y="146" text-anchor="end" font-size="10.5" font-weight="700" font-style="italic" class="tk-vel-f tk-halo">L</text>
<path d="M 304 142 A 48 48 0 0 1 321 145" class="tk-geom" stroke-width="1.15"/>
<text x="311" y="155" text-anchor="middle" font-size="9.5" font-weight="700" font-style="italic" class="tk-ink tk-halo">θ</text>
<text x="338" y="248" text-anchor="middle" font-size="9.5" font-weight="700" font-style="italic" class="tk-vel-f">θ ≈ Δx / L</text>
<text x="338" y="264" text-anchor="middle" font-size="8.5" font-weight="600" class="tk-muted">Shape tilt only</text>

<!-- (d) Hydraulic: 8 symmetric radial inward pressure arrows every 45° + V vs V-ΔV -->
<text x="472" y="22" text-anchor="middle" font-size="10.5" font-weight="700" class="tk-ink">(d) Hydraulic</text>
<rect x="413" y="42" width="118" height="172" rx="10" fill="url(#tk-c8-81-wg)" stroke="none"/>
<rect x="413" y="42" width="118" height="172" rx="10" class="tk-water-line" stroke-width="1.15"/>
<circle cx="472" cy="128" r="32" class="tk-geom-dashed" stroke-width="1.15"/>
<circle cx="472" cy="128" r="20" class="tk-peach-front" stroke-width="1.3"/>
<text x="472" y="131" text-anchor="middle" font-size="8.2" font-weight="700" font-style="italic" class="tk-ink tk-halo">V−ΔV</text>
<text x="510" y="114" text-anchor="start" font-size="9.2" font-weight="700" font-style="italic" class="tk-muted tk-halo">V</text>
<line x1="524" y1="128" x2="506" y2="128" class="tk-force" stroke-width="1.45" marker-end="url(#tk-c8-81-f)"/>
<line x1="509" y1="165" x2="496" y2="152" class="tk-force" stroke-width="1.45" marker-end="url(#tk-c8-81-f)"/>
<line x1="472" y1="180" x2="472" y2="162" class="tk-force" stroke-width="1.45" marker-end="url(#tk-c8-81-f)"/>
<line x1="435" y1="165" x2="448" y2="152" class="tk-force" stroke-width="1.45" marker-end="url(#tk-c8-81-f)"/>
<line x1="420" y1="128" x2="438" y2="128" class="tk-force" stroke-width="1.45" marker-end="url(#tk-c8-81-f)"/>
<line x1="435" y1="91" x2="448" y2="104" class="tk-force" stroke-width="1.45" marker-end="url(#tk-c8-81-f)"/>
<line x1="472" y1="76" x2="472" y2="94" class="tk-force" stroke-width="1.45" marker-end="url(#tk-c8-81-f)"/>
<line x1="509" y1="91" x2="496" y2="104" class="tk-force" stroke-width="1.45" marker-end="url(#tk-c8-81-f)"/>
<text x="472" y="66" text-anchor="middle" font-size="10.5" font-weight="700" font-style="italic" class="tk-force-f tk-halo">p</text>
<text x="472" y="248" text-anchor="middle" font-size="9.5" font-weight="700" font-style="italic" class="tk-vel-f">ε<tspan dy="2.5" font-size="7.5">V</tspan><tspan dy="-2.5"> = ΔV / V</tspan></text>
<text x="472" y="264" text-anchor="middle" font-size="8.5" font-weight="600" class="tk-muted">Isotropic pressure p</text>
</svg>
<figcaption><strong>Fig. 8.1 (NCERT):</strong> Deformation modes — <em>(a)</em> Tensile elongation, <em>(b)</em> Axial compression, <em>(c)</em> Tangential shearing strain $\\theta \\approx \\Delta x/L$, and <em>(d)</em> Isotropic hydraulic compression under pressure $p$.</figcaption>
</figure>

<div class="overflow-x-auto my-3">
<table class="w-full text-left border-collapse text-xs sm:text-sm rounded-xl overflow-hidden border border-slate-200 dark:border-slate-800">
<thead>
<tr class="bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-100">
<th class="px-3 py-2 font-bold border-b border-slate-200 dark:border-slate-700">Type</th>
<th class="px-3 py-2 font-bold border-b border-slate-200 dark:border-slate-700">Stress Formula</th>
<th class="px-3 py-2 font-bold border-b border-slate-200 dark:border-slate-700">Strain Formula</th>
<th class="px-3 py-2 font-bold border-b border-slate-200 dark:border-slate-700">Geometric Effect</th>
</tr>
</thead>
<tbody class="divide-y divide-slate-200 dark:divide-slate-800">
<tr>
<td class="px-3 py-2 font-semibold">Longitudinal (Tensile / Compressive)</td>
<td class="px-3 py-2">$\\sigma = \\dfrac{F}{A}$ (normal)</td>
<td class="px-3 py-2">$\\varepsilon = \\dfrac{\\Delta L}{L}$</td>
<td class="px-3 py-2">Change in length (stretch or shortening)</td>
</tr>
<tr>
<td class="px-3 py-2 font-semibold">Shearing (Tangential)</td>
<td class="px-3 py-2">$\\sigma_s = \\dfrac{F}{A}$ (tangential)</td>
<td class="px-3 py-2">$\\tan\\theta \\approx \\theta = \\dfrac{\\Delta x}{L}$</td>
<td class="px-3 py-2">Change in shape (angular tilt, volume constant)</td>
</tr>
<tr>
<td class="px-3 py-2 font-semibold">Hydraulic (Volumetric)</td>
<td class="px-3 py-2">$\\sigma_v = p = \\dfrac{F}{A}$ (isotropic)</td>
<td class="px-3 py-2">$\\varepsilon_V = \\dfrac{\\Delta V}{V}$</td>
<td class="px-3 py-2">Change in volume (shape unchanged)</td>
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
<div class="c11-callout-kicker">NCERT Empirical Law Statement</div>
<p><strong>Hooke's Law:</strong> Within the <strong>proportional limit</strong> (for small deformations), stress is directly proportional to strain.</p>
</div>

<div class="flux-final-eq-box">
<div class="flux-final-eq-math">$$\\text{Stress} \\propto \\text{Strain} \\implies \\frac{\\text{Stress}}{\\text{Strain}} = k$$</div>
</div>

<div class="flux-where-legend">
<div class="flux-where-title">Where:</div>
<dl class="flux-where-grid">
<div class="flux-where-item"><dt class="flux-where-sym">$k$</dt><dd class="flux-where-desc">Modulus of elasticity <span class="flux-where-unit">(N m⁻² or Pa, $[ML^{-1}T^{-2}]$)</span></dd></div>
<div class="flux-where-item"><dt class="flux-where-sym">$\\sigma$</dt><dd class="flux-where-desc">Applied / restoring stress <span class="flux-where-unit">(Pa)</span></dd></div>
<div class="flux-where-item"><dt class="flux-where-sym">$\\varepsilon$</dt><dd class="flux-where-desc">Corresponding strain <span class="flux-where-unit">(dimensionless)</span></dd></div>
<div class="flux-where-item"><dt class="flux-where-sym">Scope</dt><dd class="flux-where-desc">Empirical law; elastomers violate linearity</dd></div>
</dl>
</div>

<div class="c11-trap-box">
<div class="c11-callout-kicker">Exam Trap &bull; Axis-Swap Slope</div>
<p>When stress is on the vertical axis and strain is on the horizontal axis, $\\text{slope} = k$. If a board question plots strain on the vertical axis and stress on the horizontal axis, $\\text{slope} = 1/k$.</p>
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
    pyqTag: 'NCERT Figs. 8.2 & 8.3 • Ductile vs. Brittle vs. Elastomers',
    content: `<div id="stress-strain-curve" class="scroll-mt-32"></div>

<figure class="c11-tikz-card" id="fig-8-2-stress-strain-curve">
<svg class="c11-tikz-svg" viewBox="0 0 545 286" width="100%" role="img" aria-label="NCERT Fig. 8.2 stress-strain curve for a metal showing proportional limit A, yield point B (σ_y), plastic point C unloading parallel to OA to O prime with permanent set OO prime < 1%, ultimate tensile strength D (σ_u), fracture E, and shaded elastic vs plastic regions">
<defs>
<marker id="tk-c8-82-v" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse">
<path d="M 0 1.2 L 9.5 5 L 0 8.8 z" class="tk-vel-f"/>
</marker>
</defs>

<!-- Shaded Elastic (O -> B) and Plastic (B -> E) regions -->
<path d="M 66 220 L 136 126 Q 150 104 166 98 V 220 Z" class="tk-film-tint"/>
<path d="M 166 98 C 186 94 198 106 214 102 C 254 88 286 52 324 52 C 358 52 380 74 402 98 V 220 H 166 Z" class="tk-film-stretch"/>

<!-- Axes -->
<line x1="60" y1="220" x2="444" y2="220" class="tk-geom" stroke-width="1.5" marker-end="url(#tk-c8-82-v)"/>
<line x1="66" y1="226" x2="66" y2="24" class="tk-geom" stroke-width="1.5" marker-end="url(#tk-c8-82-v)"/>
<text x="452" y="224" text-anchor="start" font-size="10.5" font-weight="700" class="tk-ink">Strain (ε)</text>
<text x="66" y="16" text-anchor="middle" font-size="10.5" font-weight="700" class="tk-ink">Stress</text>
<text x="58" y="233" text-anchor="end" font-size="10" font-weight="700" class="tk-ink">O</text>

<!-- Stress-strain curve segments -->
<line x1="66" y1="220" x2="136" y2="126" class="tk-vel" stroke-width="2.3"/>
<path d="M 136 126 Q 150 104 166 98 C 186 94 198 106 214 102 C 254 88 286 52 324 52 C 358 52 380 74 402 98" fill="none" class="tk-force" stroke-width="2.3"/>

<!-- Dashed unloading parallel to OA from C(214,102) down to O'(126,220) -->
<line x1="214" y1="102" x2="126" y2="220" class="tk-geom-dashed" stroke-width="1.35"/>

<!-- Horizontal dashed levels sigma_y and sigma_u -->
<line x1="66" y1="98" x2="166" y2="98" class="tk-geom-dashed" stroke-width="1.1"/>
<text x="58" y="101" text-anchor="end" font-size="10.5" font-weight="700" font-style="italic" class="tk-vel-f tk-halo">σ<tspan dy="2.5" font-size="8">y</tspan></text>
<line x1="66" y1="52" x2="324" y2="52" class="tk-geom-dashed" stroke-width="1.1"/>
<text x="58" y="56" text-anchor="end" font-size="10.5" font-weight="700" font-style="italic" class="tk-force-f tk-halo">σ<tspan dy="2.5" font-size="8">u</tspan></text>

<!-- Region labels inside shaded area & clear of O-A line -->
<text x="98" y="207" text-anchor="middle" font-size="8.8" font-weight="700" class="tk-vel-f tk-halo">Elastic</text>
<text x="96" y="124" text-anchor="middle" font-size="8" font-weight="600" font-style="italic" class="tk-vel-f tk-halo">Proportional</text>
<text x="96" y="135" text-anchor="middle" font-size="8" font-weight="600" font-style="italic" class="tk-vel-f tk-halo">limit (O–A)</text>
<text x="292" y="207" text-anchor="middle" font-size="9" font-weight="700" class="tk-force-f tk-halo">Plastic Region</text>

<!-- Landmark points A, B, C (on curve), O' (on axis), D, E -->
<circle cx="136" cy="126" r="3.6" class="tk-vel-f"/>
<text x="128" y="121" text-anchor="end" font-size="10" font-weight="700" class="tk-ink tk-halo">A</text>

<circle cx="166" cy="98" r="3.8" class="tk-vel-f"/>
<text x="162" y="84" text-anchor="middle" font-size="9.2" font-weight="700" class="tk-ink tk-halo">B (Yield point)</text>

<circle cx="214" cy="102" r="3.8" class="tk-force-f"/>
<text x="218" y="92" text-anchor="start" font-size="10" font-weight="700" class="tk-force-f tk-halo">C</text>

<circle cx="126" cy="220" r="3.4" class="tk-ink"/>
<text x="126" y="236" text-anchor="middle" font-size="10" font-weight="700" class="tk-ink tk-halo">O′</text>
<line x1="68" y1="246" x2="124" y2="246" class="tk-vel" stroke-width="1.2" marker-start="url(#tk-c8-82-v)" marker-end="url(#tk-c8-82-v)"/>
<text x="108" y="261" text-anchor="middle" font-size="8.4" font-weight="600" class="tk-muted tk-halo">OO′ = Permanent set (&lt; 1%)</text>

<circle cx="324" cy="52" r="4" class="tk-force-f"/>
<text x="324" y="38" text-anchor="middle" font-size="9.5" font-weight="700" class="tk-force-f tk-halo">D (Ultimate strength)</text>

<circle cx="402" cy="98" r="3.8" class="tk-ink"/>
<text x="410" y="101" text-anchor="start" font-size="9.5" font-weight="700" class="tk-ink tk-halo">E (Fracture)</text>
<text x="328" y="274" text-anchor="middle" font-size="8.8" font-weight="600" class="tk-muted">Brittle: D &amp; E close  •  Ductile: D &amp; E wide apart</text>
</svg>
<figcaption><strong>Fig. 8.2 (NCERT):</strong> Typical stress–strain curve for a metal showing proportional limit $A$, elastic/yield point $B$ ($\\sigma_y$), plastic point $C$ unloading parallel to $OA$ to $O'$ (permanent set $OO' \\lt 1\\%$), ultimate tensile strength $D$ ($\\sigma_u$), and fracture point $E$.</figcaption>
</figure>

<div class="c11-decl-block">
<div class="c11-decl-row"><span class="c11-decl-label">$O \\to A$ (Linear Region):</span><span class="c11-decl-math">Hooke's law holds strictly; curve returns linearly to $O$ on unloading ($A$ = proportional limit).</span></div>
<div class="c11-decl-row"><span class="c11-decl-label">$A \\to B$ (Non-linear Elastic):</span><span class="c11-decl-math">Stress is not proportional to strain, yet body still returns completely to $O$ on unloading ($B$ = yield point, yield strength $\\sigma_y$).</span></div>
<div class="c11-decl-row"><span class="c11-decl-label">$C \\to O'$ (Plastic Permanent Set):</span><span class="c11-decl-math">Beyond $B$, unloading from point $C$ along dashed line $CO'$ parallel to $OA$ leaves permanent set $OO'$ ($\\lt 1\\%$ strain).</span></div>
<div class="c11-decl-row"><span class="c11-decl-label">$D$ (Ultimate Tensile Strength):</span><span class="c11-decl-math">Peak tensile stress $\\sigma_u$ sustained before localized necking begins.</span></div>
<div class="c11-decl-row"><span class="c11-decl-label">$E$ (Fracture Point):</span><span class="c11-decl-math">Beyond $D$, stress falls even as strain increases until the specimen fractures at $E$.</span></div>
</div>

<div class="overflow-x-auto my-3">
<table class="w-full text-left border-collapse text-xs sm:text-sm rounded-xl overflow-hidden border border-slate-200 dark:border-slate-800">
<thead>
<tr class="bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-100">
<th class="px-3 py-2 font-bold border-b border-slate-200 dark:border-slate-700">Material Class</th>
<th class="px-3 py-2 font-bold border-b border-slate-200 dark:border-slate-700">Positions of $D$ &amp; $E$</th>
<th class="px-3 py-2 font-bold border-b border-slate-200 dark:border-slate-700">Curve Behaviour</th>
<th class="px-3 py-2 font-bold border-b border-slate-200 dark:border-slate-700">Examples</th>
</tr>
</thead>
<tbody class="divide-y divide-slate-200 dark:divide-slate-800">
<tr>
<td class="px-3 py-2 font-semibold">Ductile</td>
<td class="px-3 py-2">$D$ and $E$ are <strong>far apart</strong></td>
<td class="px-3 py-2">Large plastic deformation before fracture; drawn into wires</td>
<td class="px-3 py-2">Copper, Mild Steel, Aluminium</td>
</tr>
<tr>
<td class="px-3 py-2 font-semibold">Brittle</td>
<td class="px-3 py-2">$D$ and $E$ are <strong>close together</strong></td>
<td class="px-3 py-2">Breaks abruptly just past ultimate strength</td>
<td class="px-3 py-2">Glass, Cast Iron, Chalk</td>
</tr>
<tr>
<td class="px-3 py-2 font-semibold">Elastomers</td>
<td class="px-3 py-2"><strong>No plastic region</strong></td>
<td class="px-3 py-2">Large reversible elastic strain; non-linear curve (violates Hooke's law)</td>
<td class="px-3 py-2">Rubber, Human Aorta</td>
</tr>
</tbody>
</table>
</div>

<figure class="c11-tikz-card" id="fig-8-3-elastomer-curve">
<svg class="c11-tikz-svg" viewBox="0 0 420 220" width="100%" role="img" aria-label="NCERT stress-strain curve for an elastomer (aorta tissue or vulcanised rubber) rising non-linearly over large elastic strain up to 1.0 with zero plastic zone">
<defs>
<marker id="tk-c8-83-v" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse">
<path d="M 0 1.2 L 9.5 5 L 0 8.8 z" class="tk-vel-f"/>
</marker>
</defs>

<line x1="68" y1="184" x2="378" y2="184" class="tk-geom" stroke-width="1.5" marker-end="url(#tk-c8-83-v)"/>
<line x1="74" y1="190" x2="74" y2="24" class="tk-geom" stroke-width="1.5" marker-end="url(#tk-c8-83-v)"/>
<text x="384" y="188" text-anchor="start" font-size="10.5" font-weight="700" class="tk-ink">Strain</text>
<text x="64" y="32" text-anchor="end" font-size="10" font-weight="700" class="tk-ink">Stress</text>
<text x="64" y="45" text-anchor="end" font-size="8.5" font-weight="600" class="tk-muted">(10<tspan dy="-3" font-size="7">6</tspan><tspan dy="3"> Pa)</tspan></text>
<text x="68" y="198" text-anchor="end" font-size="9.5" font-weight="700" class="tk-ink">O</text>

<line x1="204" y1="180" x2="204" y2="188" class="tk-geom" stroke-width="1.2"/>
<text x="204" y="201" text-anchor="middle" font-size="9.5" font-weight="600" class="tk-ink">0.5</text>
<line x1="334" y1="180" x2="334" y2="188" class="tk-geom" stroke-width="1.2"/>
<text x="334" y="201" text-anchor="middle" font-size="9.5" font-weight="600" class="tk-ink">1.0</text>
<text x="66" y="72" text-anchor="end" font-size="9" font-weight="600" class="tk-ink">1.5</text>
<text x="66" y="110" text-anchor="end" font-size="9" font-weight="600" class="tk-ink">1.0</text>
<text x="66" y="148" text-anchor="end" font-size="9" font-weight="600" class="tk-ink">0.5</text>

<path d="M 74 184 C 154 181 248 158 334 46" fill="none" class="tk-force" stroke-width="2.4"/>
<text x="176" y="70" text-anchor="middle" font-size="9.5" font-weight="700" class="tk-force-f">Non-linear elastic recovery</text>
<text x="176" y="84" text-anchor="middle" font-size="8.8" font-weight="600" class="tk-muted">(No well-defined plastic region)</text>
</svg>
<figcaption><strong>Fig. 8.3 (NCERT):</strong> Elastomer (aorta / vulcanised rubber) stress–strain curve showing large reversible strain up to $100\\%$ without linear Hookean behaviour or plastic yield.</figcaption>
</figure>`,
  },

  {
    id: 'xi-8-not-3',
    classLevel: 'XI',
    chapterNum: 8,
    category: 'derivations',
    blockType: 'table',
    blockLabel: 'COMPARISON & DATA TABLE',
    title: '8.5 Elastic Moduli',
    sourceBadge: 'NCERT §8.5.1–8.5.4',
    pyqTag: 'Y, G, B, k & σ • Steel vs. Rubber • Solids Lab',
    content: `<div id="elastic-moduli" class="scroll-mt-32 c11-notes-lines">
<p><strong>Moduli of Elasticity:</strong> Within the elastic limit, the ratio of stress to corresponding strain characterizes material stiffness (SI unit: $\\text{N m}^{-2}$ or $\\text{Pa}$; Dimensions: $[M L^{-1} T^{-2}]$).</p>
</div>

<div class="overflow-x-auto my-2">
<table class="w-full text-left border-collapse text-xs sm:text-sm rounded-xl overflow-hidden border border-slate-200 dark:border-slate-800">
<thead>
<tr class="bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-100">
<th class="px-3 py-2 font-bold border-b border-slate-200 dark:border-slate-700">Modulus / Ratio</th>
<th class="px-3 py-2 font-bold border-b border-slate-200 dark:border-slate-700">Formula</th>
<th class="px-3 py-2 font-bold border-b border-slate-200 dark:border-slate-700">SI Unit</th>
<th class="px-3 py-2 font-bold border-b border-slate-200 dark:border-slate-700">States &amp; NCERT Benchmark</th>
</tr>
</thead>
<tbody class="divide-y divide-slate-200 dark:divide-slate-800">
<tr>
<td class="px-3 py-2 font-semibold">Young's Modulus ($Y$)</td>
<td class="px-3 py-2">$Y = \\dfrac{FL}{A\\,\\Delta L}$</td>
<td class="px-3 py-2">$\\text{N m}^{-2}$ ($\\text{Pa}$)</td>
<td class="px-3 py-2"><strong>Solids only</strong> ($Y_{\\text{steel}} \\approx 2.0 \\times 10^{11}\\text{ Pa}$)</td>
</tr>
<tr>
<td class="px-3 py-2 font-semibold">Shear Modulus ($G$)</td>
<td class="px-3 py-2">$G = \\dfrac{F}{A\\,\\theta} = \\dfrac{FL}{A\\,\\Delta x}$</td>
<td class="px-3 py-2">$\\text{N m}^{-2}$ ($\\text{Pa}$)</td>
<td class="px-3 py-2"><strong>Solids only</strong> ($G \\approx Y/3$ for metals)</td>
</tr>
<tr>
<td class="px-3 py-2 font-semibold">Bulk Modulus ($B$)</td>
<td class="px-3 py-2">$B = -\\dfrac{\\Delta P}{\\Delta V / V}$</td>
<td class="px-3 py-2">$\\text{N m}^{-2}$ ($\\text{Pa}$)</td>
<td class="px-3 py-2"><strong>Solids, liquids &amp; gases</strong> ($B_s \\gt B_l \\gg B_g$)</td>
</tr>
<tr>
<td class="px-3 py-2 font-semibold">Compressibility ($k$)</td>
<td class="px-3 py-2">$k = \\dfrac{1}{B} = -\\dfrac{\\Delta V / V}{\\Delta P}$</td>
<td class="px-3 py-2">$\\text{Pa}^{-1}$</td>
<td class="px-3 py-2">Reciprocal of bulk modulus</td>
</tr>
<tr>
<td class="px-3 py-2 font-semibold">Poisson's Ratio ($\\sigma$)</td>
<td class="px-3 py-2">$\\sigma = -\\dfrac{\\Delta d / d}{\\Delta L / L}$</td>
<td class="px-3 py-2">Dimensionless</td>
<td class="px-3 py-2">Steel $\\approx 0.28\\text{–}0.30$</td>
</tr>
</tbody>
</table>
</div>

<div class="c11-notes-lines">
<h3>8.5.1 Young's Modulus ($Y$)</h3>
<p>Ratio of longitudinal (tensile or compressive) stress to longitudinal strain: $Y = \\dfrac{FL}{A\\,\\Delta L}$. Typical NCERT values: steel $2.0 \\times 10^{11}\\text{ Pa}$, copper $1.1 \\times 10^{11}\\text{ Pa}$, aluminium $7.0 \\times 10^{10}\\text{ Pa}$.</p>
</div>

<div class="c11-law-box">
<div class="c11-callout-kicker">CBSE Conceptual Classic &bull; Why Steel Is More Elastic Than Rubber</div>
<p>Elasticity measures <strong>resistance to deformation</strong> and prompt recovery, not stretchiness. For identical load $F$, length $L$, and area $A$, $\\Delta L = \\dfrac{FL}{AY} \\implies \\Delta L_{\\text{steel}} \\ll \\Delta L_{\\text{rubber}}$, so <strong>$Y_{\\text{steel}} \\gt Y_{\\text{rubber}}$</strong>.</p>
</div>

<div class="c11-notes-lines">
<h3>8.5.2 Shear Modulus ($G$)</h3>
<p>Ratio of tangential shearing stress ($F/A$) to shearing strain ($\\theta \\approx \\Delta x / L$): $G = \\dfrac{F}{A\\theta}$. Non-zero for <strong>solids only</strong> ($G = 0$ for ideal static fluids). Empirically, $G \\approx Y/3$ for most metals.</p>

<h3>8.5.3 Bulk Modulus ($B$) &amp; Compressibility ($k$)</h3>
<p>Ratio of excess hydraulic pressure $\\Delta P$ to volumetric strain $\\Delta V / V$: $B = -\\dfrac{\\Delta P}{\\Delta V / V}$, and compressibility $k = \\dfrac{1}{B}$. The minus sign ensures $B \\gt 0$ because increasing pressure ($\\Delta P \\gt 0$) reduces volume ($\\Delta V \\lt 0$).</p>

<h3>8.5.4 Poisson's Ratio ($\\sigma$)</h3>
<p>Ratio of lateral strain to longitudinal strain: $\\sigma = -\\dfrac{\\Delta d / d}{\\Delta L / L}$ (dimensionless; minus sign accounts for lateral contraction when length increases). For most metals, $0.2 \\lt \\sigma \\lt 0.4$ (theoretical range $-1 \\lt \\sigma \\le 0.5$).</p>
</div>

<div class="c11-trap-box">
<div class="c11-callout-kicker">Exam Trap &bull; Intrinsic Constant</div>
<p>$Y$, $G$, $B$, and $\\sigma$ are intrinsic material constants: halving a wire's length or doubling its radius changes elongation $\\Delta L$, <strong>never</strong> Young's modulus $Y$.</p>
</div>`,
  },

  {
    id: 'xi-8-not-9',
    classLevel: 'XI',
    chapterNum: 8,
    category: 'derivations',
    blockType: 'derivation',
    blockLabel: 'DERIVATION',
    title: '8.5.5 Elastic Potential Energy',
    sourceBadge: 'NCERT §8.5.5 · Flowing Derivation',
    pyqTag: 'Strain Energy Density & Self-Weight Elongation',
    content: `<div id="elastic-potential-energy" class="scroll-mt-32"></div>

<section class="flux-flowing-deriv" id="deriv-ch8-elastic-pe">
<div class="flux-flowing-deriv-head">
<span class="flux-flowing-deriv-kicker">Derivation &bull; Elastic Potential Energy &amp; Energy Density</span>
</div>
<p>Consider a uniform wire of natural length $L$, cross-sectional area $A$, and Young's modulus $Y$ stretched slowly within the proportional limit to a final extension $l$. At an intermediate elongation $x$, the restoring force opposing the stretch obeys Hooke's law:</p>

$$F = \\frac{YA}{L}\\,x$$

<figure class="c11-tikz-card" id="fig-8-4-elastic-pe">
<svg class="c11-tikz-svg" viewBox="0 0 480 220" width="100%" role="img" aria-label="Stretched wire of length L with extension dl alongside linear force-extension F(l) triangle showing stored elastic potential energy U = Area = ½FΔL">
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
<text x="132" y="160" text-anchor="start" font-size="10" font-weight="700" font-style="italic" class="tk-ink tk-halo">dl</text>
<line x1="98" y1="180" x2="98" y2="212" class="tk-force" stroke-width="1.7" marker-end="url(#tk-c8-84-f)"/>
<text x="108" y="205" text-anchor="start" font-size="10.5" font-weight="700" font-style="italic" class="tk-force-f tk-halo">F</text>

<!-- Right panel: F vs l -->
<text x="338" y="22" text-anchor="middle" font-size="10.5" font-weight="700" class="tk-ink">Force vs. Extension Graph</text>
<polygon points="242,184 426,56 426,184" class="tk-film-tint"/>
<polygon points="344,184 344,113 356,104.7 356,184" class="tk-film-stretch"/>
<polygon points="344,184 344,113 356,104.7 356,184" class="tk-geom-dashed" stroke-width="1"/>
<line x1="236" y1="184" x2="454" y2="184" class="tk-geom" stroke-width="1.45" marker-end="url(#tk-c8-84-v)"/>
<line x1="242" y1="190" x2="242" y2="34" class="tk-geom" stroke-width="1.45" marker-end="url(#tk-c8-84-v)"/>
<line x1="242" y1="56" x2="426" y2="56" class="tk-geom-dashed" stroke-width="1"/>
<line x1="426" y1="56" x2="426" y2="184" class="tk-geom-dashed" stroke-width="1"/>
<line x1="242" y1="184" x2="426" y2="56" class="tk-vel" stroke-width="2.2"/>
<circle cx="426" cy="56" r="3.4" class="tk-vel-f"/>
<text x="458" y="188" text-anchor="start" font-size="10.5" font-weight="700" font-style="italic" class="tk-ink">l</text>
<text x="234" y="197" text-anchor="end" font-size="9.5" font-weight="700" class="tk-ink">O</text>
<text x="234" y="60" text-anchor="end" font-size="10.5" font-weight="700" font-style="italic" class="tk-ink">F</text>
<text x="234" y="42" text-anchor="end" font-size="9.5" font-weight="700" font-style="italic" class="tk-ink">F(l)</text>
<text x="350" y="200" text-anchor="middle" font-size="9.5" font-weight="700" font-style="italic" class="tk-ink">l</text>
<text x="426" y="200" text-anchor="middle" font-size="10" font-weight="700" font-style="italic" class="tk-ink">ΔL</text>
<text x="322" y="88" text-anchor="middle" font-size="9.5" font-weight="700" font-style="italic" class="tk-force-f tk-halo">dW = F(l) dl</text>
<text x="392" y="152" text-anchor="middle" font-size="9.5" font-weight="700" class="tk-vel-f tk-halo">U = Area</text>
<text x="392" y="166" text-anchor="middle" font-size="9.5" font-weight="700" class="tk-vel-f tk-halo">= ½ F ΔL</text>
</svg>
<figcaption><strong>Fig. 8.4:</strong> Integrating elemental work $dW = F(l)\\,dl = (YA/L)l\\,dl$ from $0$ to $\\Delta L$ gives the triangular area $U = \\frac{1}{2}F\\,\\Delta L$.</figcaption>
</figure>

<p>The infinitesimal work done by the external agent in producing an additional small extension $dx$ is $dW = F\\,dx = \\dfrac{YA}{L}\\,x\\,dx$. Integrating smoothly from $x = 0$ to the final elongation $x = l$, we obtain the total work stored as elastic potential energy $U$:</p>

$$W = \\int_0^{l} \\frac{YA}{L}\\,x\\,dx = \\frac{YA}{L}\\left[\\frac{x^2}{2}\\right]_0^l = \\frac{1}{2}\\frac{YA}{L}\\,l^2 = \\frac{1}{2}Fl$$

<p>Dividing this stored energy by the volume of the wire ($V = AL$) yields the elastic potential energy per unit volume, or energy density $u$:</p>

<div class="flux-final-eq-box">
<div class="flux-final-eq-math">$$u = \\frac{U}{AL} = \\frac{1}{2}\\left(\\frac{F}{A}\\right)\\left(\\frac{l}{L}\\right) = \\frac{1}{2}\\sigma\\varepsilon = \\frac{1}{2}Y\\varepsilon^2 = \\frac{\\sigma^2}{2Y}$$</div>
</div>

<div class="flux-where-legend">
<div class="flux-where-title">Where:</div>
<dl class="flux-where-grid">
<div class="flux-where-item"><dt class="flux-where-sym">$U$</dt><dd class="flux-where-desc">Total stored elastic potential energy <span class="flux-where-unit">(J)</span></dd></div>
<div class="flux-where-item"><dt class="flux-where-sym">$u$</dt><dd class="flux-where-desc">Elastic energy density <span class="flux-where-unit">(J m⁻³)</span></dd></div>
<div class="flux-where-item"><dt class="flux-where-sym">$Y$</dt><dd class="flux-where-desc">Young's modulus <span class="flux-where-unit">(N m⁻² or Pa)</span></dd></div>
<div class="flux-where-item"><dt class="flux-where-sym">$\\sigma$</dt><dd class="flux-where-desc">Tensile stress $F/A$ <span class="flux-where-unit">(N m⁻² or Pa)</span></dd></div>
<div class="flux-where-item"><dt class="flux-where-sym">$\\varepsilon$</dt><dd class="flux-where-desc">Longitudinal strain $l/L$ <span class="flux-where-unit">(dimensionless)</span></dd></div>
<div class="flux-where-item"><dt class="flux-where-sym">$l, L$</dt><dd class="flux-where-desc">Extension and natural length <span class="flux-where-unit">(m)</span></dd></div>
</dl>
</div>

<p>Geometrically, within the proportional limit $O \\to A$, the energy density $u$ equals the area of the triangle under the stress–strain curve ($\\frac{1}{2}\\sigma\\varepsilon$).</p>
</section>

<section class="flux-flowing-deriv mt-5" id="deriv-ch8-self-weight">
<div class="flux-flowing-deriv-head">
<span class="flux-flowing-deriv-kicker">Derivation &bull; Elongation of a Uniform Wire Under Its Own Weight</span>
</div>
<p>Consider a uniform vertical wire of mass $M$, length $L$, cross-sectional area $A$, density $\\rho = M/(AL)$, and Young's modulus $Y$ hanging freely from a rigid ceiling. An infinitesimal slice of thickness $dx$ located at distance $x$ above the free bottom end supports the weight of the segment hanging below it:</p>

$$F(x) = \\frac{Mg}{L}\\,x$$

<p>This tension stretches the slice $dx$ by $d(\\Delta L) = \\dfrac{F(x)\\,dx}{AY} = \\dfrac{Mg}{AYL}\\,x\\,dx$. Integrating all slice extensions from the free lower end ($x = 0$) to the rigid support ($x = L$), we obtain the total self-weight elongation:</p>

<div class="flux-final-eq-box">
<div class="flux-final-eq-math">$$\\Delta L = \\int_0^L \\frac{Mg}{AYL}\\,x\\,dx = \\frac{Mg}{AYL}\\left[\\frac{x^2}{2}\\right]_0^L = \\frac{MgL}{2AY} = \\frac{\\rho g L^2}{2Y}$$</div>
</div>

<div class="flux-where-legend">
<div class="flux-where-title">Where:</div>
<dl class="flux-where-grid">
<div class="flux-where-item"><dt class="flux-where-sym">$\\Delta L$</dt><dd class="flux-where-desc">Total self-weight elongation <span class="flux-where-unit">(m)</span></dd></div>
<div class="flux-where-item"><dt class="flux-where-sym">$M, \\rho$</dt><dd class="flux-where-desc">Total mass <span class="flux-where-unit">(kg)</span> &amp; density <span class="flux-where-unit">(kg m⁻³)</span></dd></div>
<div class="flux-where-item"><dt class="flux-where-sym">$L, A$</dt><dd class="flux-where-desc">Length <span class="flux-where-unit">(m)</span> &amp; cross-sectional area <span class="flux-where-unit">(m²)</span></dd></div>
<div class="flux-where-item"><dt class="flux-where-sym">$g, Y$</dt><dd class="flux-where-desc">Gravity <span class="flux-where-unit">(m s⁻²)</span> &amp; Young's modulus <span class="flux-where-unit">(Pa)</span></dd></div>
</dl>
</div>

<p>Thus a hanging rod elongates under its own weight by exactly half the amount produced if its entire mass $M$ were concentrated as a point load at the free end.</p>
</section>

<div class="c11-trap-box">
<div class="c11-callout-kicker">Exam Trap &bull; Constant Force vs. Constant Stretch</div>
<p>Compare $U = \\dfrac{F^2 L}{2YA} = \\dfrac{YA(\\Delta L)^2}{2L}$ carefully: under the <strong>same load $F$</strong>, softer material stores more energy ($U \\propto 1/Y$); under the <strong>same stretch $\\Delta L$</strong>, stiffer material stores more energy ($U \\propto Y$).</p>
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
    pyqTag: 'NCERT Fig. 8.5 • Crane Rope, I-Girders, Pillars & Mountains',
    content: `<div id="applications-elasticity" class="scroll-mt-32 c11-notes-lines">
<p><strong>1. Metallic Crane Rope Design:</strong> To lift mass $M$ safely without permanent deformation, tensile stress $Mg / A$ must stay below the elastic yield strength $\\sigma_y$:</p>
</div>

$$\\boxed{A \\ge \\frac{Mg}{\\sigma_y}}$$

<div class="c11-notes-lines">
<p><strong>Safety Factor &amp; Braided Strands:</strong> Engineers apply a generous <em>factor of safety</em> (~10) to avoid dynamic shock failure, and braid many thin steel wires together instead of a single thick solid rod so the rope retains high strength <strong>and flexibility</strong> around pulleys.</p>
<p><strong>2. Bending (Sag) of a Beam:</strong> A rectangular bar of length $l$, breadth $b$, depth $d$, and Young's modulus $Y$ loaded centrally with weight $W$ bends downward by sag $\\delta$:</p>
</div>

$$\\boxed{\\delta = \\frac{W l^3}{4 b d^3 Y}}$$

<figure class="c11-tikz-card" id="fig-8-5-beam-ibeam">
<svg class="c11-tikz-svg" viewBox="0 0 500 236" width="100%" role="img" aria-label="NCERT Fig. 8.5 showing (a) sag δ of a centrally loaded beam of span l, depth d, breadth b, and (b) I-shaped girder cross-section with top compression flange, neutral axis, and bottom tension flange">
<defs>
<marker id="tk-c8-85-f" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse">
<path d="M 0 1.2 L 9.5 5 L 0 8.8 z" class="tk-force-f"/>
</marker>
<marker id="tk-c8-85-v" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse">
<path d="M 0 1.2 L 9.5 5 L 0 8.8 z" class="tk-vel-f"/>
</marker>
</defs>

<line x1="278" y1="12" x2="278" y2="224" class="tk-geom-dashed" stroke-width="0.95"/>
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
<text x="390" y="22" text-anchor="middle" font-size="10.5" font-weight="700" class="tk-ink">(b) I-Section Girder</text>
<path d="M 326 56 L 402 56 L 402 72 L 374 72 L 374 152 L 402 152 L 402 168 L 326 168 L 326 152 L 354 152 L 354 72 L 326 72 Z" class="tk-prism-side" stroke-width="1.35"/>
<line x1="316" y1="112" x2="412" y2="112" class="tk-geom-dashed" stroke-width="1"/>
<!-- Dimensions b and d -->
<line x1="326" y1="43" x2="402" y2="43" class="tk-vel" stroke-width="1.2" marker-start="url(#tk-c8-85-v)" marker-end="url(#tk-c8-85-v)"/>
<text x="364" y="37" text-anchor="middle" font-size="9.5" font-weight="700" font-style="italic" class="tk-vel-f tk-halo">b</text>
<line x1="314" y1="59" x2="314" y2="165" class="tk-vel" stroke-width="1.2" marker-start="url(#tk-c8-85-v)" marker-end="url(#tk-c8-85-v)"/>
<text x="307" y="115" text-anchor="end" font-size="9.5" font-weight="700" font-style="italic" class="tk-vel-f tk-halo">d</text>
<!-- Stress region callouts -->
<text x="416" y="67" text-anchor="start" font-size="9" font-weight="700" class="tk-force-f">Compression</text>
<text x="416" y="115" text-anchor="start" font-size="8.8" font-weight="600" class="tk-muted">Neutral Axis</text>
<text x="416" y="163" text-anchor="start" font-size="9" font-weight="700" class="tk-vel-f">Tension</text>
<text x="390" y="200" text-anchor="middle" font-size="8.6" font-weight="600" class="tk-muted">High load capacity &amp; resists buckling</text>
</svg>
<figcaption><strong>Fig. 8.5 (NCERT):</strong> <em>(a)</em> Central beam sag $\\delta \\propto 1/(bd^3Y)$; <em>(b)</em> I-section concentrates steel in compressed top and stretched bottom flanges while saving material near the neutral axis.</figcaption>
</figure>

<div class="c11-decl-block">
<div class="c11-decl-row"><span class="c11-decl-label">Why depth $d$ dominates stiffness:</span><span class="c11-decl-math">Because $\\delta \\propto 1/(b\\,d^3)$, doubling depth $d$ reduces sag by <strong>$8\\times$ ($2^3$)</strong> whereas doubling breadth $b$ only cuts sag by <strong>$2\\times$</strong>.</span></div>
<div class="c11-decl-row"><span class="c11-decl-label">Why I-section girders are used:</span><span class="c11-decl-math">Stress peaks at the top (compression) and bottom (tension) flanges and nearly vanishes at the central neutral axis; removing lightly stressed core material keeps high depth $d$, lowers dead weight, and prevents sideways <strong>buckling</strong>.</span></div>
<div class="c11-decl-row"><span class="c11-decl-label">Pillars &amp; Distributed Ends:</span><span class="c11-decl-math">Flared ends spread compressive load; hollow cylindrical pillars outperform solid pillars of equal mass against bending.</span></div>
</div>

<div class="c11-notes-lines">
<p><strong>3. Maximum Height of a Mountain on Earth ($h$):</strong> Base rock experiences downward stress $h\\rho g$ balanced against elastic shear limit $\\sigma_{\\text{shear}}$ ($\\approx 3 \\times 10^8\\text{ N m}^{-2}$ for rock of $\\rho \\approx 3 \\times 10^3\\text{ kg m}^{-3}$):</p>
</div>

$$h\\rho g \\approx \\sigma_{\\text{shear}} \\implies \\boxed{h \\approx \\frac{\\sigma_{\\text{shear}}}{\\rho g} \\approx \\frac{3 \\times 10^8}{(3 \\times 10^3)(10)} = 10^4\\text{ m} = 10\\text{ km}}$$

<div class="c11-notes-lines">
<p><em>(Consistent with Mount Everest at $\\approx 8.85\\text{ km}$ — taller peaks would flow plastically outward under their own base shear stress.)</em></p>
</div>`,
  },

  {
    id: 'xi-8-not-11',
    classLevel: 'XI',
    chapterNum: 8,
    category: 'derivations',
    blockType: 'symbols',
    blockLabel: 'SYMBOLS & PHYSICAL QUANTITIES',
    title: 'Formula Sheet: Complete Ch 8 Formulas, SI Units & Dimensions',
    sourceBadge: 'NCERT §8.1–8.6 · Complete Summary',
    pyqTag: 'High-Yield Formula & Dimensional Reference',
    content: `<p>Quick revision sheet covering every rationalised formula, SI unit, and dimensional formula across <strong>Sections 8.1–8.6</strong>:</p>

<div class="overflow-x-auto my-2">
<table class="w-full text-left border-collapse text-xs sm:text-sm rounded-xl overflow-hidden border border-slate-200 dark:border-slate-800">
<thead>
<tr class="bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-100">
<th class="px-3 py-2 font-bold border-b border-slate-200 dark:border-slate-700">Physical Concept</th>
<th class="px-3 py-2 font-bold border-b border-slate-200 dark:border-slate-700">Key Formula</th>
<th class="px-3 py-2 font-bold border-b border-slate-200 dark:border-slate-700">SI Unit</th>
<th class="px-3 py-2 font-bold border-b border-slate-200 dark:border-slate-700">Dimensions</th>
</tr>
</thead>
<tbody class="divide-y divide-slate-200 dark:divide-slate-800">
<tr>
<td class="px-3 py-2 font-semibold">Tensile / Compressive Stress</td>
<td class="px-3 py-2">$\\sigma = \\dfrac{F}{A}$</td>
<td class="px-3 py-2">$\\text{N m}^{-2}$ or $\\text{Pa}$</td>
<td class="px-3 py-2">$[ML^{-1}T^{-2}]$</td>
</tr>
<tr>
<td class="px-3 py-2 font-semibold">Longitudinal / Shear / Volume Strain</td>
<td class="px-3 py-2">$\\dfrac{\\Delta L}{L}, \\quad \\theta = \\dfrac{\\Delta x}{L}, \\quad \\dfrac{\\Delta V}{V}$</td>
<td class="px-3 py-2">Unitless</td>
<td class="px-3 py-2">$[M^0L^0T^0]$</td>
</tr>
<tr>
<td class="px-3 py-2 font-semibold">Young's Modulus ($Y$)</td>
<td class="px-3 py-2">$Y = \\dfrac{FL}{A\\,\\Delta L}$</td>
<td class="px-3 py-2">$\\text{N m}^{-2}$ ($\\text{Pa}$)</td>
<td class="px-3 py-2">$[ML^{-1}T^{-2}]$</td>
</tr>
<tr>
<td class="px-3 py-2 font-semibold">Shear Modulus ($G$)</td>
<td class="px-3 py-2">$G = \\dfrac{F}{A\\,\\theta} = \\dfrac{FL}{A\\,\\Delta x}$</td>
<td class="px-3 py-2">$\\text{N m}^{-2}$ ($\\text{Pa}$)</td>
<td class="px-3 py-2">$[ML^{-1}T^{-2}]$</td>
</tr>
<tr>
<td class="px-3 py-2 font-semibold">Bulk Modulus ($B$) &amp; Compressibility</td>
<td class="px-3 py-2">$B = -\\dfrac{p}{\\Delta V / V}, \\quad k = \\dfrac{1}{B}$</td>
<td class="px-3 py-2">$B:\\ \\text{Pa}, \\quad k:\\ \\text{Pa}^{-1}$</td>
<td class="px-3 py-2">$k:\\ [M^{-1}LT^{2}]$</td>
</tr>
<tr>
<td class="px-3 py-2 font-semibold">Poisson's Ratio ($\\sigma$)</td>
<td class="px-3 py-2">$\\sigma = \\dfrac{\\Delta d / d}{\\Delta L / L}$</td>
<td class="px-3 py-2">Unitless</td>
<td class="px-3 py-2">$[M^0L^0T^0]$</td>
</tr>
<tr>
<td class="px-3 py-2 font-semibold">Elastic Potential Energy ($U$)</td>
<td class="px-3 py-2">$U = \\dfrac{1}{2}F\\,\\Delta L = \\dfrac{YA(\\Delta L)^2}{2L}$</td>
<td class="px-3 py-2">$\\text{J}$</td>
<td class="px-3 py-2">$[ML^2T^{-2}]$</td>
</tr>
<tr>
<td class="px-3 py-2 font-semibold">Elastic Energy Density ($u$)</td>
<td class="px-3 py-2">$u = \\dfrac{1}{2}\\sigma\\varepsilon = \\dfrac{1}{2}Y\\varepsilon^2 = \\dfrac{\\sigma^2}{2Y}$</td>
<td class="px-3 py-2">$\\text{J m}^{-3}$</td>
<td class="px-3 py-2">$[ML^{-1}T^{-2}]$</td>
</tr>
<tr>
<td class="px-3 py-2 font-semibold">Beam Midspan Sag ($\\delta$)</td>
<td class="px-3 py-2">$\\delta = \\dfrac{W l^3}{4 b d^3 Y}$</td>
<td class="px-3 py-2">$\\text{m}$</td>
<td class="px-3 py-2">$[L]$</td>
</tr>
<tr>
<td class="px-3 py-2 font-semibold">Max Mountain Height</td>
<td class="px-3 py-2">$h \\approx \\dfrac{\\sigma_{\\text{shear}}}{\\rho g} \\approx 10\\text{ km}$</td>
<td class="px-3 py-2">$\\text{m}$</td>
<td class="px-3 py-2">$[L]$</td>
</tr>
</tbody>
</table>
</div>`,
  },

  /* ==========================================================================
     2. WORKED NCERT EXAMPLES & EXERCISES (6 Rationalised Numerical Problems)
     ========================================================================== */
  {
    id: 'xi-8-ex-1',
    classLevel: 'XI',
    chapterNum: 8,
    category: 'examples',
    title: "NCERT Example 8.1: Structural Steel Rod Under Tension — Stress, Elongation & Strain",
    sourceBadge: 'NCERT Example 8.1',
    pyqTag: "NCERT Solved Example • Young's Modulus Calculation",
    content: `
[STATEMENT]
A structural steel rod has a radius of **$r = 10\\text{ mm}$** and a length of **$L = 1.0\\text{ m}$**. A tensile force of **$F = 100\\text{ kN}$** stretches it along its length. Calculate **(a) tensile stress**, **(b) elongation**, and **(c) percentage strain** on the rod (given $Y_{\\text{steel}} = 2.0 \\times 10^{11}\\text{ N m}^{-2}$).
[\/STATEMENT]

[DERIVATION]
1. **Cross-sectional area ($A = \\pi r^2$, with $r = 10\\text{ mm} = 1.0 \\times 10^{-2}\\text{ m}$):**
   $$A = \\pi (1.0 \\times 10^{-2})^2 = 3.1416 \\times 10^{-4}\\text{ m}^2$$

2. **Tensile Stress ($\\sigma = F / A$):**
   $$\\sigma = \\frac{100 \\times 10^3}{3.1416 \\times 10^{-4}} = \\mathbf{3.18 \\times 10^8\\text{ N m}^{-2} \\; (\\text{Pa})}$$

3. **Elongation ($\\Delta L = \\dfrac{\\sigma\\,L}{Y}$):**
   $$\\Delta L = \\frac{(3.183 \\times 10^8)(1.0)}{2.0 \\times 10^{11}} = 1.59 \\times 10^{-3}\\text{ m} = \\mathbf{1.59\\text{ mm}}$$

4. **Percentage Strain:**
   $$\\text{Strain} = \\frac{\\Delta L}{L} \\times 100\\% = \\frac{1.59 \\times 10^{-3}}{1.0} \\times 100\\% = \\mathbf{0.16\\%}$$
[\/DERIVATION]

[RESULT]
* **Stress:** $\\mathbf{3.18 \\times 10^8\\text{ Pa}}$ | **Elongation:** $\\mathbf{1.59\\text{ mm}}$ | **Strain:** $\\mathbf{0.16\\%}$
[\/RESULT]
    `,
  },
  {
    id: 'xi-8-ex-2',
    classLevel: 'XI',
    chapterNum: 8,
    category: 'examples',
    title: 'NCERT Example 8.2: Composite Copper & Steel Wire Joined in Series — Applied Load',
    sourceBadge: 'NCERT Example 8.2',
    pyqTag: 'NCERT Solved Example • Composite Series Wire',
    content: `
[STATEMENT]
A copper wire of length **$L_c = 2.2\\text{ m}$** and a steel wire of length **$L_s = 1.6\\text{ m}$**, both of identical diameter **$3.0\\text{ mm}$**, are connected end-to-end (in series). When stretched by a load, the **net total elongation** is **$0.70\\text{ mm}$**. Obtain the **load ($F$) applied** ($Y_{\\text{Cu}} = 1.1 \\times 10^{11}\\text{ Pa}, \\; Y_{\\text{steel}} = 2.0 \\times 10^{11}\\text{ Pa}$).
[\/STATEMENT]

[DERIVATION]
1. **Equal Tension & Area ($F$ and $A$ identical in series):**
   Notice radius $r = 1.5\\text{ mm} = 1.5 \\times 10^{-3}\\text{ m}$, so $A = \\pi (1.5\\times 10^{-3})^2 = 7.069 \\times 10^{-6}\\text{ m}^2$. Since $\\Delta L = \\frac{F L}{A Y}$:
   $$\\frac{\\Delta L_c}{\\Delta L_s} = \\frac{L_c / Y_c}{L_s / Y_s} = \\frac{2.2 / (1.1 \\times 10^{11})}{1.6 / (2.0 \\times 10^{11})} = \\frac{2.0}{0.80} = 2.5$$

2. **Split Total Elongation ($\\Delta L_c + \\Delta L_s = 0.70\\text{ mm}$):**
   $$2.5\\,\\Delta L_s + \\Delta L_s = 0.70\\text{ mm} \\implies 3.5\\,\\Delta L_s = 0.70 \\implies \\Delta L_s = \\mathbf{0.20\\text{ mm}} = 2.0 \\times 10^{-4}\\text{ m}$$
   (and copper stretches $\\Delta L_c = 0.50\\text{ mm}$).

3. **Compute Tensile Load $F$ using Steel Segment:**
   $$F = \\frac{Y_{\\text{steel}}\\,A\\,\\Delta L_s}{L_s} = \\frac{(2.0 \\times 10^{11})(7.069 \\times 10^{-6})(2.0 \\times 10^{-4})}{1.6} = 176.7\\text{ N} \\approx \\mathbf{1.8 \\times 10^2\\text{ N}}$$
[\/DERIVATION]

[RESULT]
$$\\mathbf{F \\approx 1.8 \\times 10^2\\text{ N}} \\qquad (\\Delta L_{\\text{steel}} = 0.20\\text{ mm}, \\; \\Delta L_{\\text{Cu}} = 0.50\\text{ mm})$$
[\/RESULT]
    `,
  },
  {
    id: 'xi-8-ex-3',
    classLevel: 'XI',
    chapterNum: 8,
    category: 'examples',
    title: 'NCERT Example 8.4: Shearing Displacement of a Square Lead Slab Fixed at Opposite Edge',
    sourceBadge: 'NCERT Example 8.4',
    pyqTag: 'NCERT Solved Example • Shear Modulus',
    content: `
[STATEMENT]
A square lead slab of side **$L = 50\\text{ cm}$** and thickness **$t = 10\\text{ cm}$** is subjected to a shearing force of magnitude **$F = 9.0 \\times 10^4\\text{ N}$** applied parallel to its narrow vertical face while the opposite vertical face is bolted down flat. How much will the **upper edge be displaced ($\\Delta x$)**? (Shear modulus of lead $G = 5.6 \\times 10^9\\text{ N m}^{-2}$.)
[\/STATEMENT]

[DERIVATION]
1. **Identify the Sheared Area $A$ and Orthogonal Thickness $L$:**
   Force acts along the narrow rectangular face ($50\\text{ cm} \\times 10\\text{ cm}$):
   $$A = 0.50\\text{ m} \\times 0.10\\text{ m} = \\mathbf{0.050\\text{ m}^2}$$
   Distance perpendicular to the sheared face (between bolted face and moving face) is $L = 0.50\\text{ m}$.

2. **Compute Shearing Stress ($\\sigma_s = F / A$):**
   $$\\sigma_s = \\frac{9.0 \\times 10^4}{0.050} = \\mathbf{1.80 \\times 10^6\\text{ Pa}}$$

3. **Find Lateral Shear Displacement ($G = \\dfrac{\\sigma_s}{\\Delta x / L}$):**
   $$\\Delta x = \\frac{\\sigma_s\\,L}{G} = \\frac{(1.80 \\times 10^6)(0.50)}{5.6 \\times 10^9} = 1.607 \\times 10^{-4}\\text{ m} \\approx \\mathbf{0.16\\text{ mm}}$$
[\/DERIVATION]

[RESULT]
$$\\mathbf{\\Delta x \\approx 0.16\\text{ mm}}$$
[\/RESULT]
    `,
  },
  {
    id: 'xi-8-ex-4',
    classLevel: 'XI',
    chapterNum: 8,
    category: 'examples',
    title: 'NCERT Example 8.5: Fractional Volume Compression of Water in the Deep Indian Ocean',
    sourceBadge: 'NCERT Example 8.5',
    pyqTag: 'NCERT Solved Example • Bulk Modulus Compression',
    content: `
[STATEMENT]
The average depth of the Indian Ocean is about **$h = 3000\\text{ m}$**. Calculate the **fractional compression ($|\\Delta V / V|$)** of water at the bottom of the ocean, given the Bulk Modulus of water **$B = 2.2 \\times 10^9\\text{ N m}^{-2}$** ($\\rho_{\\text{water}} = 1000\\text{ kg m}^{-3}, \\; g = 10\\text{ m s}^{-2}$).
[\/STATEMENT]

[DERIVATION]
1. **Hydrostatic Hydraulic Pressure at $3000\\text{ m}$ Depth:**
   $$p = h\\,\\rho\\,g = 3000 \\times 1000 \\times 10 = \\mathbf{3.0 \\times 10^7\\text{ Pa}}$$

2. **Compute Volumetric Strain / Fractional Compression ($B = \\dfrac{p}{|\\Delta V / V|}$):**
   $$\\left|\\frac{\\Delta V}{V}\\right| = \\frac{p}{B} = \\frac{3.0 \\times 10^7}{2.2 \\times 10^9} = 0.01364 \\approx \\mathbf{1.36\\%}$$
[\/DERIVATION]

[RESULT]
$$\\mathbf{\\left|\\frac{\\Delta V}{V}\\right| = 1.36 \\times 10^{-2} = 1.36\\%}$$
[\/RESULT]
    `,
  },
  {
    id: 'xi-8-exc-1',
    classLevel: 'XI',
    chapterNum: 8,
    category: 'exercises',
    title: 'NCERT Exercise: Minimum Safe Diameter of a Steel Crane Cable Lifting 10 Tonnes',
    sourceBadge: 'NCERT Example 8.6 / Exercise',
    pyqTag: 'NCERT Exercise • Yield Limit Crane Design',
    content: `
[STATEMENT]
Compute the **minimum required diameter ($d_{\\min}$)** of a solid cylindrical steel crane cable intended to support a heavy load of **$M = 10^4\\text{ kg}$** ($10\\text{ metric tonnes}$), assuming the elastic yield strength of steel is **$\\sigma_y = 3.0 \\times 10^8\\text{ N m}^{-2}$** (take $g = 9.8\\text{ m s}^{-2}$). Why do crane cables actually use much thicker braided wire?
[\/STATEMENT]

[DERIVATION]
1. **Compute Tension Load on Cable:**
   $$F = M\\,g = 10^4 \\times 9.8 = \\mathbf{9.8 \\times 10^4\\text{ N}}$$

2. **Ensure Working Stress Stays Below Yield Stress ($F / A \\le \\sigma_y$):**
   $$A_{\\min} = \\pi r_{\\min}^2 = \\frac{F}{\\sigma_y} = \\frac{9.8 \\times 10^4}{3.0 \\times 10^8} = \\mathbf{3.267 \\times 10^{-4}\\text{ m}^2}$$

3. **Solve for Radius and Diameter:**
   $$r_{\\min} = \\sqrt{\\frac{3.267 \\times 10^{-4}}{\\pi}} = \\sqrt{1.040 \\times 10^{-4}} \\approx 1.020 \\times 10^{-2}\\text{ m} = 1.02\\text{ cm}$$
   $$d_{\\min} = 2\\,r_{\\min} \\approx \\mathbf{2.04\\text{ cm}}$$
   *(In real safety-critical crane design, engineers apply a **safety factor of ~10**, picking diameter $\\sim 6\\text{ cm}$ made of braided thin wires so it bends smoothly around pulleys without kinking!)*
[\/DERIVATION]

[RESULT]
$$\\mathbf{d_{\\min} \\approx 2.04\\text{ cm}} \\qquad (\\text{Braided with } \\sim 10\\times \\text{ safety factor in real cranes})$$
[\/RESULT]
    `,
  },
  {
    id: 'xi-8-exc-2',
    classLevel: 'XI',
    chapterNum: 8,
    category: 'exercises',
    title: 'NCERT Exercise: Elongation, Elastic Potential Energy & Energy Density in Loaded Steel Wire',
    sourceBadge: 'NCERT Exercise • Elastic Energy',
    pyqTag: 'NCERT Exercise • Stretched Wire Energy',
    content: `
[STATEMENT]
A steel wire of length **$L = 4.0\\text{ m}$** and uniform cross-sectional area **$A = 2.0\\text{ mm}^2$** supports a hanging mass of **$m = 20\\text{ kg}$** ($Y_{\\text{steel}} = 2.0 \\times 10^{11}\\text{ Pa}, \\; g = 10\\text{ m s}^{-2}$). Calculate:
1. **Elongation ($\\Delta L$)** produced in the wire.
2. **Elastic Potential Energy ($U$)** stored inside the wire.
3. **Elastic Energy Density ($u$)** per unit volume.
[\/STATEMENT]

[DERIVATION]
1. **Convert units to SI ($A = 2.0\\text{ mm}^2 = 2.0 \\times 10^{-6}\\text{ m}^2$, $F = mg = 200\\text{ N}$):**
   $$\\Delta L = \\frac{F\\,L}{A\\,Y} = \\frac{200 \\times 4.0}{(2.0 \\times 10^{-6})(2.0 \\times 10^{11})} = \\frac{800}{4.0 \\times 10^5} = 2.0 \\times 10^{-3}\\text{ m} = \\mathbf{2.0\\text{ mm}}$$

2. **Stored Elastic Potential Energy ($U = \\frac{1}{2} F\\,\\Delta L$):**
   $$U = \\frac{1}{2} \\times 200 \\times (2.0 \\times 10^{-3}) = \\mathbf{0.20\\text{ J}}$$

3. **Elastic Energy Density ($u = U / V$, where $V = A L = 8.0 \\times 10^{-6}\\text{ m}^3$):**
   $$u = \\frac{0.20}{8.0 \\times 10^{-6}} = \\mathbf{2.5 \\times 10^4\\text{ J m}^{-3}}$$
[\/DERIVATION]

[RESULT]
* **Elongation:** $\\mathbf{2.0\\text{ mm}}$ | **Elastic Energy:** $\\mathbf{0.20\\text{ J}}$ | **Energy Density:** $\\mathbf{2.5 \\times 10^4\\text{ J m}^{-3}}$
[\/RESULT]
    `,
  },

  /* ==========================================================================
     3. COMPETENCY-BASED QUESTIONS (CBQ & JEE/NEET Foundation — 10 Cards)
     ========================================================================== */
  {
    id: 'xi-8-cbq-1',
    classLevel: 'XI',
    chapterNum: 8,
    category: 'competitive',
    title: 'CBQ 1 (Assertion–Reason): Steel vs. Rubber Elasticity & Hollow Shaft Strength',
    sourceBadge: 'CBSE Assertion–Reason (Rationalised)',
    pyqTag: 'CBQ • Elasticity Definitions & Structural Shafts',
    content: `
For **Parts A and B**, select the correct choice:
**(a)** Both A and R true, R explains A; **(b)** Both true, R does NOT explain A; **(c)** A true, R false; **(d)** A false, R true.

* **Part A:**
  * **Assertion (A):** Steel is significantly more elastic than vulcanised rubber.
  * **Reason (R):** For the same tensile stress, strain developed in steel is far smaller than strain developed in rubber, giving steel a vastly larger Young's modulus ($Y = \\sigma / \\varepsilon$).

* **Part B:**
  * **Assertion (A):** A hollow cylindrical shaft resists twisting torque better than a solid shaft of the same material, length, and equal mass.
  * **Reason (R):** Placing material farther from the central axis maximizes outer shear resistance for the same cross-sectional area ($\\tau_{\\text{max}}$ per unit mass is higher).

<details class="mt-3 p-3 rounded-xl bg-slate-100 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 cursor-pointer">
  <summary class="font-bold text-indigo-700 dark:text-cyan-400">Show Step-by-Step Solution & Answer</summary>
  <div class="mt-2 space-y-2 text-sm">
    <ul>
      <li><strong>Part A — Option (a):</strong> Higher Young's modulus equals greater elasticity ($Y_{\\text{steel}} \\gg Y_{\\text{rubber}}$).</li>
      <li><strong>Part B — Option (a):</strong> Outer radius is larger in a hollow pipe of equal mass, giving superior torsional rigidity and bending resistance!</li>
    </ul>
  </div>
</details>
    `,
  },
  {
    id: 'xi-8-cbq-2',
    classLevel: 'XI',
    chapterNum: 8,
    category: 'competitive',
    title: 'CBQ 2 (Case-Study): Choosing Engineering Materials from Stress–Strain Graphs A & B',
    sourceBadge: 'CBSE Case-Study (4 Marks)',
    pyqTag: 'CBQ • Reading UTS, Yield & Slope from Curves',
    content: `
An engineer inspects tensile test curves for **Material A** and **Material B**:
* **Material A:** Linear slope up to $\\sigma_y = 280\\text{ MPa}$ at $\\varepsilon = 0.0014$, peak UTS at $420\\text{ MPa}$, followed by a wide plastic stretch snapping at $\\varepsilon = 0.28$.
* **Material B:** Steep linear slope up to $\\sigma_y = 360\\text{ MPa}$ at $\\varepsilon = 0.0012$, snapping immediately at $\\varepsilon = 0.0015$ right after yield!

Answer:
1. Compute the **Young's Modulus ($Y$)** of both **A** and **B** in $\\text{GPa}$.
2. Classify each material as **Ductile** or **Brittle**.
3. Which material should be selected for heavy **suspension bridge cables** exposed to dynamic shock? Why?

<details class="mt-3 p-3 rounded-xl bg-slate-100 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 cursor-pointer">
  <summary class="font-bold text-indigo-700 dark:text-cyan-400">Show Step-by-Step Solution & Answer</summary>
  <div class="mt-2 space-y-2 text-sm">
    <ol>
      <li><strong>Young's Modulus ($Y = \\sigma / \\varepsilon$):</strong>
        <br/>• $Y_A = \\dfrac{280\\times 10^6}{0.0014} = 2.0 \\times 10^{11}\\text{ Pa} = \\mathbf{200\\text{ GPa}}$
        <br/>• $Y_B = \\dfrac{360\\times 10^6}{0.0012} = 3.0 \\times 10^{11}\\text{ Pa} = \\mathbf{300\\text{ GPa}}$
      </li>
      <li><strong>Classification:</strong> **Material A is Ductile** (wide plastic zone $0.0014 \\to 0.28$); **Material B is Brittle** (fractures immediately at $\\varepsilon = 0.0015$).</li>
      <li><strong>Cable Selection:</strong> **Material A** — although $B$ is stiffer, a brittle material gives zero visual necking warning and shatters catastrophically under sudden gust overloads, whereas ductile A absorbs impact energy plastically!</li>
    </ol>
  </div>
</details>
    `,
  },
  {
    id: 'xi-8-cbq-3',
    classLevel: 'XI',
    chapterNum: 8,
    category: 'competitive',
    title: 'CBQ 3 (Graph Trap): Strain (y-axis) vs. Stress (x-axis) Slope Inversion!',
    sourceBadge: 'CBSE / JEE Graph Slope Trap',
    pyqTag: 'CBQ • Axis-Swap Hooke Slope Trap',
    content: `
Two metallic wires $P$ and $Q$ of equal dimensions yield straight-line plots with **Strain ($\\varepsilon$) plotted on the VERTICAL y-axis** and **Stress ($\\sigma$) on the HORIZONTAL x-axis**, inclined at angles **$\\theta_P = 30^\\circ$** and **$\\theta_Q = 60^\\circ$** to the Stress axis! Find the exact ratio **$Y_P : Y_Q$**.

<details class="mt-3 p-3 rounded-xl bg-slate-100 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 cursor-pointer">
  <summary class="font-bold text-indigo-700 dark:text-cyan-400">Show Step-by-Step Solution & Answer</summary>
  <div class="mt-2 space-y-2 text-sm">
    <p><strong>Trap Alert!</strong> Usually Stress is on $y$ and Strain is on $x$ ($Y = \\text{slope}$). Here axes are swapped, so slope $= \\dfrac{\\varepsilon}{\\sigma} = \\dfrac{1}{Y}$!</p>
    $$Y = \\frac{1}{\\text{slope}} = \\cot\\theta \\implies \\frac{Y_P}{Y_Q} = \\frac{\\cot 30^\\circ}{\\cot 60^\\circ} = \\frac{\\sqrt{3}}{1/\\sqrt{3}} = \\mathbf{3 : 1}$$
    <p>Wire $P$ (flatter line against Stress axis) is **$3\\times$ stiffer** than Wire $Q$!</p>
  </div>
</details>
    `,
  },
  {
    id: 'xi-8-cbq-4',
    classLevel: 'XI',
    chapterNum: 8,
    category: 'competitive',
    title: 'CBQ 4 (Graph Numerical): Reading Elastic Energy Density from Linear σ–ε Triangle',
    sourceBadge: 'NEET / CBSE Graph Numerical',
    pyqTag: 'CBQ • Stress–Strain Shaded Area Energy Density',
    content: `
A wire exhibits a straight-line stress–strain plot passing through $(0, 0)$ up to proportional limit $A$ at **$\\sigma = 1.6 \\times 10^8\\text{ Pa}$** and **$\\varepsilon = 8.0 \\times 10^{-4}$**. Calculate **(1) Young's Modulus $Y$** and **(2) Elastic Potential Energy ($U$)** stored if wire volume is $5.0 \\times 10^{-6}\\text{ m}^3$.

<details class="mt-3 p-3 rounded-xl bg-slate-100 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 cursor-pointer">
  <summary class="font-bold text-indigo-700 dark:text-cyan-400">Show Step-by-Step Solution & Answer</summary>
  <div class="mt-2 space-y-2 text-sm">
    <ol>
      <li><strong>Young's Modulus:</strong> $Y = \\dfrac{\\sigma}{\\varepsilon} = \\dfrac{1.6 \\times 10^8}{8.0 \\times 10^{-4}} = \\mathbf{2.0 \\times 10^{11}\\text{ Pa}}$.</li>
      <li><strong>Energy Density &amp; Total Energy:</strong>
        $$u = \\frac{1}{2}\\sigma\\varepsilon = \\frac{1}{2}(1.6 \\times 10^8)(8.0 \\times 10^{-4}) = \\mathbf{6.4 \\times 10^4\\text{ J m}^{-3}}$$
        $$U = u \\times V = (6.4 \\times 10^4)(5.0 \\times 10^{-6}) = \\mathbf{0.32\\text{ J}}$$
      </li>
    </ol>
  </div>
</details>
    `,
  },
  {
    id: 'xi-8-cbq-5',
    classLevel: 'XI',
    chapterNum: 8,
    category: 'competitive',
    title: 'CBQ 5: Elongation of a Heavy Uniform Rope Hanging Under Its Own Weight',
    sourceBadge: 'JEE / NEET Integral Classic',
    pyqTag: 'CBQ • Self-Weight Elongation ρgL² / 2Y',
    content: `
A uniform heavy metal wire of natural length **$L$**, cross-sectional area **$A$**, mass density **$\\rho$**, and Young's modulus **$Y$** hangs vertically from a rigid ceiling under **its own weight alone**. Derive the total downward elongation **$\\Delta L$** of the wire.

<details class="mt-3 p-3 rounded-xl bg-slate-100 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 cursor-pointer">
  <summary class="font-bold text-indigo-700 dark:text-cyan-400">Show Step-by-Step Solution & Answer</summary>
  <div class="mt-2 space-y-2 text-sm">
    <p>Consider a thin strip $dx$ at distance $x$ above the free bottom end. Weight hanging below $x$ is $F(x) = \\rho A g x$, producing micro-extension $d(\\Delta L) = \\dfrac{F(x)\\,dx}{AY} = \\dfrac{\\rho g x\\,dx}{Y}$:</p>
    $$\\Delta L = \\int_0^L \\frac{\\rho g}{Y}x\\,dx = \\mathbf{\\frac{\\rho g L^2}{2Y}} = \\frac{M g L}{2 A Y}$$
    <p>*(Shortcut intuition: Total weight $Mg$ acts at midpoint $L/2$, stretching effectively only half the length!)*</p>
  </div>
</details>
    `,
  },
  {
    id: 'xi-8-cbq-6',
    classLevel: 'XI',
    chapterNum: 8,
    category: 'competitive',
    title: 'CBQ 6: Scaling Wire Radius (r → 2r) and Length (L → L/2) — Elongation vs. Stress',
    sourceBadge: 'NEET Dimensional Scaling',
    pyqTag: 'CBQ • ΔL ∝ L / r² Scaling',
    content: `
A steel wire of length $L$ and radius $r$ stretches by **$\\Delta L = 4.0\\text{ mm}$** under load $F$. If another steel wire of the exact same material has **double the radius ($2r$)** and **half the length ($L/2$)** supporting the exact same load $F$, determine its new elongation **$\\Delta L'$** and compare the two wires' **tensile breaking stresses**.

<details class="mt-3 p-3 rounded-xl bg-slate-100 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 cursor-pointer">
  <summary class="font-bold text-indigo-700 dark:text-cyan-400">Show Step-by-Step Solution & Answer</summary>
  <div class="mt-2 space-y-2 text-sm">
    <ol>
      <li><strong>Elongation Scaling ($\\Delta L = \\dfrac{F L}{\\pi r^2 Y} \\propto \\dfrac{L}{r^2}$):</strong>
        $$\\frac{\\Delta L'}{\\Delta L} = \\left(\\frac{L/2}{L}\\right)\\left(\\frac{r}{2r}\\right)^2 = \\frac{1}{2} \\times \\frac{1}{4} = \\frac{1}{8} \\implies \\Delta L' = \\frac{4.0}{8} = \\mathbf{0.50\\text{ mm}}$$
      </li>
      <li><strong>Breaking Stress Comparison:</strong> Breaking stress $\\sigma_u$ depends purely on material (both are steel!), so their breaking stresses stay **identical ($1 : 1$)** — though the thicker wire withstands $4\\times$ larger breaking *force*!</li>
    </ol>
  </div>
</details>
    `,
  },
  {
    id: 'xi-8-cbq-7',
    classLevel: 'XI',
    chapterNum: 8,
    category: 'competitive',
    title: 'CBQ 7: Cutting vs. Doubling Diameter — Breaking Force vs. Breaking Stress Trap',
    sourceBadge: 'CBSE / JEE Conceptual Trap',
    pyqTag: 'CBQ • Breaking Force vs Breaking Stress',
    content: `
A steel cable can support a maximum safe load of **$800\\text{ N}$** without snapping:
1. If the cable is cut neatly in **half** ($L \\to L/2$, same diameter), what maximum load can either half support now?
2. Instead, if the cable is replaced with steel wire of **double the diameter** ($d \\to 2d$), what new maximum safe load can it carry?

<details class="mt-3 p-3 rounded-xl bg-slate-100 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 cursor-pointer">
  <summary class="font-bold text-indigo-700 dark:text-cyan-400">Show Step-by-Step Solution & Answer</summary>
  <div class="mt-2 space-y-2 text-sm">
    <ol>
      <li><strong>Cut in Half ($L \\to L/2$, $A$ unchanged):</strong> Maximum breaking force $F_{\\max} = \\sigma_u \\cdot A$ is completely **independent of wire length $L$**! Each half still holds exact **$800\\text{ N}$** (many students wrongly say $1600\\text{ N}$ or $400\\text{ N}$!).</li>
      <li><strong>Double Diameter ($d \\to 2d \\implies A' = 4A$):</strong> $F_{\\max}' = \\sigma_u (4A) = 4 \\times 800 = \\mathbf{3200\\text{ N}}$.</li>
    </ol>
  </div>
</details>
    `,
  },
  {
    id: 'xi-8-cbq-8',
    classLevel: 'XI',
    chapterNum: 8,
    category: 'competitive',
    title: 'CBQ 8: Elastic Energy Ratios — Same Applied Load vs. Same Elongation',
    sourceBadge: 'JEE / NEET Two-Regime Ratio',
    pyqTag: 'CBQ • Elastic Energy Conditioning',
    content: `
Two identical-dimension wires **A ($Y_A = 2.0\\times 10^{11}\\text{ Pa}$)** and **B ($Y_B = 1.0\\times 10^{11}\\text{ Pa}$)** are tested separately:
1. When pulled by the **exact same force $F$**, find the ratio of stored elastic energies **$U_A : U_B$**.
2. Conversely, when stretched to the **exact same extension $\\Delta L$**, find the new ratio **$U_A' : U_B'$**.

<details class="mt-3 p-3 rounded-xl bg-slate-100 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 cursor-pointer">
  <summary class="font-bold text-indigo-700 dark:text-cyan-400">Show Step-by-Step Solution & Answer</summary>
  <div class="mt-2 space-y-2 text-sm">
    <ol>
      <li><strong>Same Load $F$:</strong> Use $U = \\dfrac{F^2 L}{2 Y A} \\propto \\dfrac{1}{Y}$:
        $$\\frac{U_A}{U_B} = \\frac{Y_B}{Y_A} = \\mathbf{1 : 2} \\; (\\text{Softer wire B stretches } 2\\times \\text{ further and stores } 2\\times \\text{ energy!})$$
      </li>
      <li><strong>Same Elongation $\\Delta L$:</strong> Use $U = \\dfrac{Y A (\\Delta L)^2}{2 L} \\propto Y$:
        $$\\frac{U_A'}{U_B'} = \\frac{Y_A}{Y_B} = \\mathbf{2 : 1} \\; (\\text{Stiffer wire A demands } 2\\times \\text{ force!})$$
      </li>
    </ol>
  </div>
</details>
    `,
  },
  {
    id: 'xi-8-cbq-9',
    classLevel: 'XI',
    chapterNum: 8,
    category: 'competitive',
    title: 'CBQ 9: Fractional Density Increase Under High Hydrostatic Pressure (Δρ / ρ = p / B)',
    sourceBadge: 'NEET / JEE Bulk Modulus Density',
    pyqTag: 'CBQ • Bulk Density Change',
    content: `
Water has surface density **$\\rho_0 = 1000\\text{ kg m}^{-3}$** and Bulk Modulus **$B = 2.0 \\times 10^9\\text{ Pa}$**. Find the percentage **increase in water density ($\\frac{\\Delta \\rho}{\\rho_0}$)** at an oceanic trench where hydrostatic pressure reaches **$p = 1.0 \\times 10^8\\text{ Pa}$** ($\\sim 1000\\text{ atm}$).

<details class="mt-3 p-3 rounded-xl bg-slate-100 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 cursor-pointer">
  <summary class="font-bold text-indigo-700 dark:text-cyan-400">Show Step-by-Step Solution & Answer</summary>
  <div class="mt-2 space-y-2 text-sm">
    <p>Since mass $m = \\rho V = \\text{constant}$, taking differentials yields $\\dfrac{\\Delta \\rho}{\\rho} = -\\dfrac{\\Delta V}{V} = +\\dfrac{p}{B}$:</p>
    $$\\%\\,\\frac{\\Delta\\rho}{\\rho_0} = \\frac{1.0 \\times 10^8}{2.0 \\times 10^9} \\times 100\\% = \\mathbf{5.0\\%}$$
    <p>Water density increases from $1000\\text{ kg m}^{-3}$ to **$1050\\text{ kg m}^{-3}$** at that extreme depth.</p>
  </div>
</details>
    `,
  },
  {
    id: 'xi-8-cbq-10',
    classLevel: 'XI',
    chapterNum: 8,
    category: 'competitive',
    title: 'CBQ 10: Thermal Stress in a Rigidly Clamped Brass Rod Heated by 50°C',
    sourceBadge: 'JEE / CBSE Integrated Thermo–Solids',
    pyqTag: 'CBQ • Clamped Thermal Stress',
    content: `
A brass rod of length **$2.0\\text{ m}$** and cross-section **$1.0\\text{ cm}^2$** is clamped tightly between two rigid steel pillars at **$20^\\circ\\text{C}$** and then heated uniformly to **$70^\\circ\\text{C}$**. Given $Y_{\\text{brass}} = 1.0 \\times 10^{11}\\text{ Pa}$ and linear thermal coefficient $\\alpha = 2.0 \\times 10^{-5}\\text{ K}^{-1}$, find **(1) Thermal Stress** and **(2) Compressive Force on each pillar**.

<details class="mt-3 p-3 rounded-xl bg-slate-100 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 cursor-pointer">
  <summary class="font-bold text-indigo-700 dark:text-cyan-400">Show Step-by-Step Solution & Answer</summary>
  <div class="mt-2 space-y-2 text-sm">
    <ol>
      <li><strong>Thermal Stress ($\\sigma_{\\text{th}} = Y\\alpha\\Delta T$, with $\\Delta T = 70 - 20 = 50\\text{ K}$):</strong>
        $$\\sigma_{\\text{th}} = (1.0 \\times 10^{11})(2.0 \\times 10^{-5})(50) = \\mathbf{1.0 \\times 10^8\\text{ Pa}}$$
      </li>
      <li><strong>Thrust Force on Each Pillar ($A = 1.0\\text{ cm}^2 = 10^{-4}\\text{ m}^2$):</strong>
        $$F = \\sigma_{\\text{th}}\\,A = (1.0 \\times 10^8)(10^{-4}) = \\mathbf{10{,}000\\text{ N} \\; (10\\text{ kN})}$$
      </li>
    </ol>
  </div>
</details>
    `,
  },
];
