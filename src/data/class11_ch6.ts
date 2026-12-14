import type { PhysicsEntry, PrebuiltDiagram } from './types';

export const CLASS11_CH6_DRIVE_LINK =
  'https://drive.google.com/drive/folders/1-fluxlab-class11-ch6-rotational-motion';

export const CLASS11_CH6_DIAGRAMS: Record<string, PrebuiltDiagram> = {
  XI11_CH6_COM_SHELL_PARABOLA: {
    caption:
      'Figure 6.1: Motion of Centre of Mass of an exploding projectile shell — internal explosion impulses cancel in pairs by Newton’s Third Law, so the COM continues smoothly along the exact unbroken parabola under external gravity Mg alone.',
    svg: `
      <svg viewBox="0 0 680 280" class="w-full h-auto max-w-[680px] mx-auto select-none" role="img" aria-label="Projectile shell exploding mid-air with fragments separating while the centre of mass follows the original undisturbed parabolic path">
        <defs>
          <marker id="xi11-c6-com-ax" markerWidth="7" markerHeight="5" refX="6" refY="2.5" orient="auto">
            <polygon points="0,0 7,2.5 0,5" fill="#334155" />
          </marker>
          <marker id="xi11-c6-com-frag" markerWidth="7" markerHeight="5" refX="6" refY="2.5" orient="auto">
            <polygon points="0,0 7,2.5 0,5" fill="#0891b2" />
          </marker>
          <marker id="xi11-c6-com-frag2" markerWidth="7" markerHeight="5" refX="6" refY="2.5" orient="auto">
            <polygon points="0,0 7,2.5 0,5" fill="#4f46e5" />
          </marker>
        </defs>

        <rect width="680" height="280" rx="16" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5" />
        <text x="340" y="25" text-anchor="middle" fill="#0f172a" font-size="13.5" font-weight="800" font-family="Plus Jakarta Sans, sans-serif">Motion of Centre of Mass: Internal Explosion Cannot Alter COM Trajectory</text>

        <!-- Ground & Vertical Axes -->
        <line x1="60" y1="232" x2="634" y2="232" stroke="#334155" stroke-width="1.8" marker-end="url(#xi11-c6-com-ax)" />
        <line x1="80" y1="238" x2="80" y2="48" stroke="#334155" stroke-width="1.6" marker-end="url(#xi11-c6-com-ax)" />
        <text x="642" y="236" fill="#0f172a" font-size="11" font-weight="700" font-style="italic">x</text>
        <text x="80" y="40" text-anchor="middle" fill="#0f172a" font-size="11" font-weight="700" font-style="italic">y</text>

        <!-- Undisturbed COM Parabola from (80, 232) apex (310, 74) land (540, 232) -->
        <path d="M 80 232 Q 310 -84 540 232" fill="none" stroke="#059669" stroke-width="2.6" stroke-dasharray="7 5" />

        <!-- Explosion Burst at (264, 96) before/near apex -->
        <circle cx="264" cy="96" r="22" fill="#f59e0b" fill-opacity="0.24" stroke="#d97706" stroke-width="1.5" stroke-dasharray="3 3" />
        <polygon points="264,80 269,91 281,91 271,98 275,110 264,102 253,110 257,98 247,91 259,91" fill="#f59e0b" stroke="#b45309" stroke-width="1.1" />
        <rect x="166" y="42" width="196" height="24" rx="7" fill="#fffbeb" stroke="#f59e0b" />
        <text x="264" y="58" text-anchor="middle" fill="#92400e" font-size="10.2" font-weight="800">Internal Explosion (ΣF_int = 0)</text>

        <!-- Upper Fragment (Steeper/Shorter drop) -> (424, 232) -->
        <path d="M 264 96 Q 344 10 424 232" fill="none" stroke="#4f46e5" stroke-width="2.1" marker-end="url(#xi11-c6-com-frag2)" />
        <circle cx="344" cy="54" r="5" fill="#4f46e5" />
        <text x="356" y="54" fill="#3730a3" font-size="10" font-weight="800">Fragment m₁</text>

        <!-- Lower Fragment (Further landing) -> (614, 232) -->
        <path d="M 264 96 Q 439 60 614 232" fill="none" stroke="#0891b2" stroke-width="2.1" marker-end="url(#xi11-c6-com-frag)" />
        <circle cx="445" cy="112" r="5" fill="#0891b2" />
        <text x="458" y="109" fill="#0e7490" font-size="10" font-weight="800">Fragment m₂</text>

        <!-- Instantaneous COM along dotted parabola at x = 395 -->
        <circle cx="395" cy="96" r="6.5" fill="#10b981" stroke="#064e3b" stroke-width="1.8" />
        <line x1="344" y1="54" x2="445" y2="112" stroke="#94a3b8" stroke-width="1.3" stroke-dasharray="3 3" />
        <rect x="334" y="142" width="166" height="36" rx="8" fill="#ecfdf5" stroke="#10b981" />
        <text x="417" y="157" text-anchor="middle" fill="#065f46" font-size="10" font-weight="800">Undisturbed COM Path</text>
        <text x="417" y="170" text-anchor="middle" fill="#047857" font-size="9.5" font-weight="700" font-family="JetBrains Mono, monospace">M·A_cm = F_ext = M·g</text>

        <!-- Range Marker at COM landing -->
        <circle cx="540" cy="232" r="5" fill="#059669" />
        <text x="540" y="250" text-anchor="middle" fill="#065f46" font-size="10.2" font-weight="800" font-family="JetBrains Mono, monospace">X_cm = R (Original Range)</text>
        <text x="80" y="250" text-anchor="middle" fill="#475569" font-size="10" font-weight="700">Launch O</text>
      </svg>
    `,
  },

  XI11_CH6_CROSS_PRODUCT_AXIS: {
    caption:
      'Figure 6.2: Vector (Cross) Product orientation via Right-Hand Screw/Curl Rule showing A × B perpendicular to the A–B plane, alongside rigid-body fixed-axis rotation giving v = ω × r.',
    svg: `
      <svg viewBox="0 0 680 290" class="w-full h-auto max-w-[680px] mx-auto select-none" role="img" aria-label="Right-hand curl rule for cross product A cross B on left and rotating disc with axial angular velocity omega and tangential linear velocity v on right">
        <defs>
          <marker id="xi11-c6-xp-a" markerWidth="7" markerHeight="5" refX="6" refY="2.5" orient="auto">
            <polygon points="0,0 7,2.5 0,5" fill="#0284c7" />
          </marker>
          <marker id="xi11-c6-xp-b" markerWidth="7" markerHeight="5" refX="6" refY="2.5" orient="auto">
            <polygon points="0,0 7,2.5 0,5" fill="#059669" />
          </marker>
          <marker id="xi11-c6-xp-c" markerWidth="7" markerHeight="5" refX="6" refY="2.5" orient="auto">
            <polygon points="0,0 7,2.5 0,5" fill="#7c3aed" />
          </marker>
          <marker id="xi11-c6-xp-v" markerWidth="7" markerHeight="5" refX="6" refY="2.5" orient="auto">
            <polygon points="0,0 7,2.5 0,5" fill="#e11d48" />
          </marker>
        </defs>

        <rect width="680" height="290" rx="16" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5" />
        <text x="340" y="25" text-anchor="middle" fill="#0f172a" font-size="13.5" font-weight="800" font-family="Plus Jakarta Sans, sans-serif">Vector (Cross) Product &amp; Fixed-Axis Rotational Vector Relation (v = ω × r)</text>

        <!-- LEFT CARD: Cross Product A x B -->
        <rect x="20" y="42" width="310" height="230" rx="12" fill="#ffffff" stroke="#e2e8f0" />
        <rect x="34" y="54" width="224" height="22" rx="7" fill="#f5f3ff" stroke="#a78bfa" />
        <text x="146" y="69" text-anchor="middle" fill="#5b21b6" font-size="10.2" font-weight="800">RIGHT-HAND CURL: C = A × B = −(B × A)</text>

        <!-- Parallelogram plane spanned by A & B at Origin (116, 198) -->
        <polygon points="116,198 228,198 278,150 166,150" fill="#eef2ff" fill-opacity="0.7" stroke="#c7d2fe" stroke-width="1.2" />
        <!-- Vector A along plane -->
        <line x1="116" y1="198" x2="228" y2="198" stroke="#0284c7" stroke-width="2.8" marker-end="url(#xi11-c6-xp-a)" />
        <text x="172" y="216" text-anchor="middle" fill="#0369a1" font-size="11.5" font-weight="800">A</text>
        <!-- Vector B angled back -->
        <line x1="116" y1="198" x2="166" y2="150" stroke="#059669" stroke-width="2.8" marker-end="url(#xi11-c6-xp-b)" />
        <text x="128" y="168" text-anchor="end" fill="#047857" font-size="11.5" font-weight="800">B</text>
        <!-- Angle theta arc -->
        <path d="M 148 198 A 32 32 0 0 0 139 175" fill="none" stroke="#475569" stroke-width="1.5" />
        <text x="155" y="189" fill="#334155" font-size="10.5" font-weight="700" font-style="italic">θ</text>
        <!-- Area caption inside parallelogram -->
        <text x="206" y="177" text-anchor="middle" fill="#4f46e5" font-size="9.5" font-weight="700">Area = |A × B|</text>

        <!-- Orthogonal Resultant C = A x B upward -->
        <line x1="116" y1="198" x2="116" y2="92" stroke="#7c3aed" stroke-width="3" marker-end="url(#xi11-c6-xp-c)" />
        <text x="126" y="102" fill="#5b21b6" font-size="11.2" font-weight="800" font-family="JetBrains Mono, monospace">n̂ (A × B)</text>
        <!-- Right-angle box -->
        <polyline points="116,184 130,184 130,198" fill="none" stroke="#7c3aed" stroke-width="1.2" />

        <!-- Downward arrow -B x A -->
        <line x1="116" y1="198" x2="116" y2="248" stroke="#94a3b8" stroke-width="1.8" stroke-dasharray="4 3" />
        <polygon points="112,244 116,253 120,244" fill="#94a3b8" />
        <text x="124" y="248" fill="#64748b" font-size="9.8" font-weight="700" font-family="JetBrains Mono, monospace">B × A = −(A × B)</text>

        <!-- RIGHT CARD: Rotating Rigid Disc v = omega x r -->
        <rect x="348" y="42" width="312" height="230" rx="12" fill="#ffffff" stroke="#e2e8f0" />
        <rect x="364" y="54" width="232" height="22" rx="7" fill="#ecfeff" stroke="#22d3ee" />
        <text x="480" y="69" text-anchor="middle" fill="#155e75" font-size="10.2" font-weight="800">AXIAL VECTOR ω &amp; TANGENTIAL v = ω × r</text>

        <!-- Axis of Rotation Z -->
        <line x1="504" y1="252" x2="504" y2="86" stroke="#334155" stroke-width="1.8" stroke-dasharray="5 3" />
        <!-- Rotating tilted elliptical disc -->
        <ellipse cx="504" cy="182" rx="112" ry="44" fill="#ecfeff" fill-opacity="0.7" stroke="#0891b2" stroke-width="2.2" />
        <circle cx="504" cy="182" r="4.5" fill="#0f172a" />
        <text x="494" y="196" text-anchor="end" fill="#0f172a" font-size="10.5" font-weight="800">O</text>

        <!-- Angular velocity vector omega pointing UP along Z axis -->
        <line x1="504" y1="182" x2="504" y2="100" stroke="#7c3aed" stroke-width="3" marker-end="url(#xi11-c6-xp-c)" />
        <text x="514" y="108" fill="#5b21b6" font-size="11.5" font-weight="800">ω (Axial)</text>
        <!-- CCW Sense Curl near top of axis -->
        <path d="M 482 126 C 476 135, 532 135, 526 126" fill="none" stroke="#7c3aed" stroke-width="1.8" />
        <polygon points="529,122 522,126 528,131" fill="#7c3aed" />

        <!-- Point P on rim (586, 160), radial vector r from O(504,182), tangential velocity v upward-left/back -->
        <line x1="504" y1="182" x2="586" y2="160" stroke="#0284c7" stroke-width="2.4" marker-end="url(#xi11-c6-xp-a)" />
        <text x="548" y="182" fill="#0369a1" font-size="10.8" font-weight="800" font-style="italic">r</text>
        <circle cx="586" cy="160" r="5" fill="#e11d48" stroke="#ffffff" stroke-width="1.2" />
        <text x="596" y="164" fill="#0f172a" font-size="10.5" font-weight="800">P</text>

        <!-- Tangential velocity vector v perpendicular to r -->
        <line x1="586" y1="160" x2="554" y2="118" stroke="#e11d48" stroke-width="2.5" marker-end="url(#xi11-c6-xp-v)" />
        <text x="546" y="114" text-anchor="end" fill="#be123c" font-size="10.8" font-weight="800">v = ω × r</text>

        <rect x="372" y="238" width="264" height="24" rx="6" fill="#eef2ff" stroke="#818cf8" />
        <text x="504" y="254" text-anchor="middle" fill="#312e81" font-size="10.2" font-weight="800" font-family="JetBrains Mono, monospace">Speed v = r⊥·ω   (ω same for all P)</text>
      </svg>
    `,
  },

  XI11_CH6_LEVER_COUPLE_EQUILIBRIUM: {
    caption:
      'Figure 6.3: Left — Torque τ = r × F equals Force multiplied by perpendicular lever arm r⊥ = r sin θ. Right — A Couple (equal opposite forces separated by d) produces zero net force yet pure rotational torque τ = F·d, alongside Lever equilibrium.',
    svg: `
      <svg viewBox="0 0 680 286" class="w-full h-auto max-w-[680px] mx-auto select-none" role="img" aria-label="Torque perpendicular lever arm r sin theta on left and pure couple torque F times d with lever equilibrium on right">
        <defs>
          <marker id="xi11-c6-tq-r" markerWidth="7" markerHeight="5" refX="6" refY="2.5" orient="auto">
            <polygon points="0,0 7,2.5 0,5" fill="#0284c7" />
          </marker>
          <marker id="xi11-c6-tq-f" markerWidth="7" markerHeight="5" refX="6" refY="2.5" orient="auto">
            <polygon points="0,0 7,2.5 0,5" fill="#e11d48" />
          </marker>
          <marker id="xi11-c6-tq-g" markerWidth="7" markerHeight="5" refX="6" refY="2.5" orient="auto">
            <polygon points="0,0 7,2.5 0,5" fill="#059669" />
          </marker>
        </defs>

        <rect width="680" height="286" rx="16" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5" />
        <text x="340" y="25" text-anchor="middle" fill="#0f172a" font-size="13.5" font-weight="800" font-family="Plus Jakarta Sans, sans-serif">Moment of Force (Torque τ = r⊥F) &amp; Principle of Moments in Equilibrium</text>

        <!-- LEFT: Lever Arm & Angled Force r x F -->
        <rect x="18" y="42" width="314" height="228" rx="12" fill="#ffffff" stroke="#e2e8f0" />
        <rect x="32" y="54" width="218" height="22" rx="7" fill="#fff1f2" stroke="#fda4af" />
        <text x="141" y="69" text-anchor="middle" fill="#9f1239" font-size="10.2" font-weight="800">PERPENDICULAR LEVER ARM: τ = r F sin θ</text>

        <!-- Pivot O at (78, 186), Point P at (232, 146) -->
        <circle cx="78" cy="186" r="5" fill="#0f172a" />
        <text x="68" y="198" text-anchor="end" fill="#0f172a" font-size="11" font-weight="800">O</text>
        <line x1="78" y1="186" x2="232" y2="146" stroke="#0284c7" stroke-width="2.6" marker-end="url(#xi11-c6-tq-r)" />
        <text x="150" y="156" fill="#0369a1" font-size="11" font-weight="800" font-style="italic">r</text>

        <!-- Line of action of Force F passing through P (232, 146) sloped upward-right -->
        <line x1="168" y1="214" x2="294" y2="82" stroke="#fda4af" stroke-width="1.4" stroke-dasharray="4 3" />
        <line x1="232" y1="146" x2="288" y2="88" stroke="#e11d48" stroke-width="2.8" marker-end="url(#xi11-c6-tq-f)" />
        <text x="292" y="102" fill="#be123c" font-size="11.5" font-weight="800">F</text>
        <text x="242" y="154" fill="#334155" font-size="10.5" font-weight="700" font-style="italic">θ</text>

        <!-- Perpendicular drop r_perp from O (78, 186) onto line of action at approx (135, 248)? Wait check direction:
             Line passes through (232,146) with dir (56, -58), normal is (58, 56): drop from (78, 186) to (135, 245)? Look visually: if line goes steeply down-left (168,214) -> slope dy/dx = -1.04: perp from O(78,186) hits (142, 232) cleanly! Let's extend dashed line to (148, 234) and drop perpendicular there! -->
        <line x1="78" y1="186" x2="160" y2="222" stroke="#059669" stroke-width="2.3" stroke-dasharray="4 3" />
        <text x="108" y="218" fill="#047857" font-size="10.5" font-weight="800">r⊥ = r sin θ</text>

        <rect x="34" y="232" width="282" height="24" rx="6" fill="#eef2ff" stroke="#818cf8" />
        <text x="175" y="248" text-anchor="middle" fill="#312e81" font-size="10.2" font-weight="800" font-family="JetBrains Mono, monospace">θ = 0°,180° ⇒ τ = 0   |   θ = 90° ⇒ τ_max = rF</text>

        <!-- RIGHT: Balanced Beam Lever & Couple -->
        <rect x="346" y="42" width="316" height="228" rx="12" fill="#ffffff" stroke="#e2e8f0" />
        <rect x="362" y="54" width="234" height="22" rx="7" fill="#ecfdf5" stroke="#34d399" />
        <text x="479" y="69" text-anchor="middle" fill="#065f46" font-size="10.2" font-weight="800">LEVER MOMENTS &amp; PURE COUPLE (ΣF = 0)</text>

        <!-- Balanced Lever Beam pivoted at x=504, y=132 -->
        <line x1="382" y1="132" x2="626" y2="132" stroke="#334155" stroke-width="5" stroke-linecap="round" />
        <polygon points="504,135 492,158 516,158" fill="#64748b" />
        <!-- Upward Normal Reaction R -->
        <line x1="504" y1="129" x2="504" y2="90" stroke="#059669" stroke-width="2.4" marker-end="url(#xi11-c6-tq-g)" />
        <text x="514" y="99" fill="#047857" font-size="10" font-weight="800">R = F₁ + F₂</text>
        <!-- Left Load Force F1 -->
        <line x1="406" y1="134" x2="406" y2="188" stroke="#e11d48" stroke-width="2.4" marker-end="url(#xi11-c6-tq-f)" />
        <text x="398" y="182" text-anchor="end" fill="#be123c" font-size="10.5" font-weight="800">F₁</text>
        <text x="455" y="122" text-anchor="middle" fill="#0369a1" font-size="9.8" font-weight="800">d₁</text>
        <!-- Right Effort Force F2 -->
        <line x1="602" y1="134" x2="602" y2="180" stroke="#0284c7" stroke-width="2.4" marker-end="url(#xi11-c6-tq-r)" />
        <text x="611" y="176" fill="#0369a1" font-size="10.5" font-weight="800">F₂</text>
        <text x="553" y="122" text-anchor="middle" fill="#0369a1" font-size="9.8" font-weight="800">d₂</text>

        <!-- Summary Box at bottom right -->
        <rect x="364" y="200" width="280" height="56" rx="8" fill="#f8fafc" stroke="#cbd5e1" />
        <text x="504" y="218" text-anchor="middle" fill="#0f172a" font-size="10.5" font-weight="800" font-family="JetBrains Mono, monospace">Equilibrium: F₁ d₁ = F₂ d₂   (Στ = 0)</text>
        <text x="504" y="236" text-anchor="middle" fill="#9f1239" font-size="10" font-weight="700" font-family="JetBrains Mono, monospace">Couple (+F, −F spaced d): ΣF = 0, τ = F·d</text>
        <text x="504" y="249" text-anchor="middle" fill="#475569" font-size="8.8" font-weight="600">(Couple produces pure rotation independent of origin)</text>
      </svg>
    `,
  },

  XI11_CH6_MOI_TABLE: {
    caption:
      'Figure 6.4: Standard NCERT Moment of Inertia (I = MK²) geometries for uniform bodies of mass M about their listed symmetry axes (Radius of Gyration K = √(I/M)).',
    svg: `
      <svg viewBox="0 0 680 286" class="w-full h-auto max-w-[680px] mx-auto select-none" role="img" aria-label="Moment of inertia visual comparison for thin rod, thin ring, solid disc, hollow sphere, and solid sphere about symmetry axes">
        <rect width="680" height="286" rx="16" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5" />
        <text x="340" y="25" text-anchor="middle" fill="#0f172a" font-size="13.5" font-weight="800" font-family="Plus Jakarta Sans, sans-serif">NCERT Reference: Moment of Inertia (I) About Principal Symmetry Axes</text>

        <!-- 5 Mini Body Cards Across Row (w = 122, gap = 10, start x = 15) -->
        <!-- 1. Thin Ring: MR^2 -->
        <rect x="15" y="44" width="122" height="178" rx="11" fill="#ffffff" stroke="#e2e8f0" />
        <circle cx="76" cy="112" r="34" fill="none" stroke="#0891b2" stroke-width="6.5" />
        <line x1="76" y1="62" x2="76" y2="162" stroke="#334155" stroke-width="1.4" stroke-dasharray="4 3" />
        <circle cx="76" cy="112" r="3.5" fill="#0f172a" />
        <text x="76" y="182" text-anchor="middle" fill="#0f172a" font-size="10.2" font-weight="800">Thin Ring</text>
        <text x="76" y="197" text-anchor="middle" fill="#0369a1" font-size="10.5" font-weight="800" font-family="JetBrains Mono, monospace">I = MR²</text>
        <text x="76" y="212" text-anchor="middle" fill="#64748b" font-size="8.8" font-weight="700">Axis ⊥ Plane (Diam: ½MR²)</text>

        <!-- 2. Solid Disc / Cylinder: 1/2 MR^2 -->
        <rect x="147" y="44" width="122" height="178" rx="11" fill="#ffffff" stroke="#e2e8f0" />
        <circle cx="208" cy="112" r="35" fill="#bae6fd" stroke="#0284c7" stroke-width="2.2" />
        <line x1="208" y1="62" x2="208" y2="162" stroke="#334155" stroke-width="1.4" stroke-dasharray="4 3" />
        <circle cx="208" cy="112" r="3.5" fill="#0f172a" />
        <text x="208" y="182" text-anchor="middle" fill="#0f172a" font-size="10.2" font-weight="800">Disc / Cylinder</text>
        <text x="208" y="197" text-anchor="middle" fill="#0369a1" font-size="10.5" font-weight="800" font-family="JetBrains Mono, monospace">I = ½ MR²</text>
        <text x="208" y="212" text-anchor="middle" fill="#64748b" font-size="8.8" font-weight="700">Sym Axis (Diam: ¼MR²)</text>

        <!-- 3. Hollow Sphere: 2/3 MR^2 -->
        <rect x="279" y="44" width="122" height="178" rx="11" fill="#ffffff" stroke="#e2e8f0" />
        <circle cx="340" cy="112" r="35" fill="#f5f3ff" stroke="#7c3aed" stroke-width="4" />
        <ellipse cx="340" cy="112" rx="35" ry="11" fill="none" stroke="#8b5cf6" stroke-width="1.3" stroke-dasharray="3 3" />
        <line x1="340" y1="62" x2="340" y2="162" stroke="#334155" stroke-width="1.4" stroke-dasharray="4 3" />
        <text x="340" y="182" text-anchor="middle" fill="#0f172a" font-size="10.2" font-weight="800">Hollow Sphere</text>
        <text x="340" y="197" text-anchor="middle" fill="#5b21b6" font-size="10.5" font-weight="800" font-family="JetBrains Mono, monospace">I = ⅔ MR²</text>
        <text x="340" y="212" text-anchor="middle" fill="#64748b" font-size="8.8" font-weight="700">Any Diameter (Shell)</text>

        <!-- 4. Solid Sphere: 2/5 MR^2 -->
        <rect x="411" y="44" width="122" height="178" rx="11" fill="#ffffff" stroke="#e2e8f0" />
        <circle cx="472" cy="112" r="35" fill="#a7f3d0" stroke="#059669" stroke-width="2.2" />
        <ellipse cx="472" cy="112" rx="35" ry="11" fill="none" stroke="#047857" stroke-width="1.2" stroke-dasharray="3 3" />
        <line x1="472" y1="62" x2="472" y2="162" stroke="#334155" stroke-width="1.4" stroke-dasharray="4 3" />
        <text x="472" y="182" text-anchor="middle" fill="#0f172a" font-size="10.2" font-weight="800">Solid Sphere</text>
        <text x="472" y="197" text-anchor="middle" fill="#047857" font-size="10.5" font-weight="800" font-family="JetBrains Mono, monospace">I = ⅖ MR²</text>
        <text x="472" y="212" text-anchor="middle" fill="#64748b" font-size="8.8" font-weight="700">Any Diameter (K=0.63R)</text>

        <!-- 5. Thin Uniform Rod: 1/12 ML^2 -->
        <rect x="543" y="44" width="122" height="178" rx="11" fill="#ffffff" stroke="#e2e8f0" />
        <rect x="562" y="106" width="84" height="11" rx="3" fill="#fde68a" stroke="#d97706" stroke-width="1.8" />
        <line x1="604" y1="62" x2="604" y2="162" stroke="#334155" stroke-width="1.6" stroke-dasharray="4 3" />
        <circle cx="604" cy="111.5" r="3.5" fill="#0f172a" />
        <text x="604" y="182" text-anchor="middle" fill="#0f172a" font-size="10.2" font-weight="800">Thin Uniform Rod</text>
        <text x="604" y="197" text-anchor="middle" fill="#b45309" font-size="10.5" font-weight="800" font-family="JetBrains Mono, monospace">I = ¹⁄₁₂ ML²</text>
        <text x="604" y="212" text-anchor="middle" fill="#64748b" font-size="8.8" font-weight="700">⊥ Axis via Midpoint</text>

        <!-- Bottom Insight Pill -->
        <rect x="74" y="236" width="532" height="32" rx="9" fill="#eef2ff" stroke="#818cf8" />
        <text x="340" y="256" text-anchor="middle" fill="#312e81" font-size="10.5" font-weight="800" font-family="JetBrains Mono, monospace">Radius of Gyration K = √(I / M)   ⇒   Ring (R) &gt; Hollow Sphere (0.82R) &gt; Disc (0.71R) &gt; Solid Sphere (0.63R)</text>
      </svg>
    `,
  },
};

export const CLASS11_CH6_ENTRIES: PhysicsEntry[] = [
  /* ==========================================================================
     1. CHAPTER NOTES (6 Comprehensive Editorial Notes)
     ========================================================================== */
  {
    id: 'xi-6-not-1',
    classLevel: 'XI',
    chapterNum: 6,
    category: 'derivations',
    title: '6.1 Rigid Bodies, Centre of Mass (COM) & Motion of Centre of Mass',
    sourceBadge: 'NCERT Ch 6 §6.1–6.3',
    pyqTag: 'NCERT Ch 6 • Centre of Mass & COM Motion',
    content: `
[STATEMENT]
An ideal **Rigid Body** maintains strictly constant inter-particle distances even under large applied forces. While any general rigid displacement combines **translation** and **rotation**, the entire translational dynamics of a system of particles tracks cleanly through a single weighted point — the **Centre of Mass (COM)**:
$$\\vec{R}_{\\text{cm}} = \\frac{\\sum_{i=1}^{n} m_i \\vec{r}_i}{\\sum_{i=1}^{n} m_i} = \\frac{1}{M}\\sum_{i=1}^{n} m_i \\vec{r}_i$$
For two particles separated by distance $d = x_2 - x_1$:
$$x_{\\text{cm}} = \\frac{m_1 x_1 + m_2 x_2}{m_1 + m_2} \\qquad \\text{and} \\qquad m_1 d_1 = m_2 d_2$$
[\/STATEMENT]

[DERIVATION]
[DIAGRAM:XI11_CH6_COM_SHELL_PARABOLA]

### 1. Discrete vs. Continuous Rigid Bodies
* **Two-Particle Balance Rule ($m_1 d_1 = m_2 d_2$):** Taking the origin directly at the COM makes $\\sum m_i x_i = 0$. Therefore, the COM divides the line joining two particles inversely in the ratio of their masses ($d_1 : d_2 = m_2 : m_1$) — lying strictly **closer to the heavier particle**.
* **Continuous Mass Distribution:** Replacing summation with integration over infinitesimal elements $dm$:
  $$X_{\\text{cm}} = \\frac{1}{M}\\int x\\,dm, \\qquad Y_{\\text{cm}} = \\frac{1}{M}\\int y\\,dm, \\qquad Z_{\\text{cm}} = \\frac{1}{M}\\int z\\,dm$$
* **Symmetric Uniform Bodies:** For homogeneous bodies with geometric symmetry (uniform thin rod at $L/2$, circular ring, uniform disc, hollow/solid sphere, cube), every element $+\\vec{r}$ pairs with $-\\vec{r}$, placing the COM at the **geometric centre**.

<details class="flux-derivation-box" id="deriv-ch6-com-rod">
<summary><span class="flux-deriv-summary-left"><span class="flux-deriv-pill">Proof + SVG</span><span>Show Complete Step-by-Step Derivation (COM of Uniform Thin Rod = L/2)</span></span><span class="flux-deriv-chevron" aria-hidden="true">▾</span></summary>
<div class="flux-derivation-body">
<div class="flux-deriv-diagram-frame">
<svg viewBox="0 0 520 190" class="flux-deriv-svg" role="img" aria-label="Uniform thin rod of mass M and length L along x-axis from 0 to L showing elemental slice dx with mass dm at distance x and centre of mass at L/2">
<defs>
<marker id="deriv-ch6-rod-arrow-axis" markerWidth="8" markerHeight="6" refX="7" refY="3" orient="auto"><path d="M0,0 L8,3 L0,6 z" class="ds-axis-f" /></marker>
<marker id="deriv-ch6-rod-arrow-x" markerWidth="7" markerHeight="5" refX="6" refY="2.5" orient="auto"><path d="M0,0 L7,2.5 L0,5 z" class="ds-sky-f" /></marker>
</defs>
<rect x="6" y="6" width="508" height="178" rx="12" class="ds-bg" stroke-width="1.4" />
<text x="260" y="25" text-anchor="middle" font-size="12" font-weight="800" font-family="Plus Jakarta Sans, sans-serif" class="ds-ink">Uniform Thin Rod Along +x Axis (Mass M, Length L)</text>
<line x1="68" y1="114" x2="68" y2="42" class="ds-axis" stroke-width="2" marker-end="url(#deriv-ch6-rod-arrow-axis)" />
<line x1="48" y1="114" x2="492" y2="114" class="ds-axis" stroke-width="2" marker-end="url(#deriv-ch6-rod-arrow-axis)" />
<rect x="68" y="102" width="380" height="24" rx="3" class="ds-block" fill-opacity="0.35" stroke-width="2" />
<rect x="330" y="102" width="16" height="24" fill="#f59e0b" fill-opacity="0.45" class="ds-amber-s" stroke-width="1.8" />
<circle cx="258" cy="114" r="4.5" class="ds-rose-f" />
<line x1="258" y1="86" x2="258" y2="108" class="ds-rose-s" stroke-width="1.5" stroke-dasharray="3 2" />
<text x="258" y="79" text-anchor="middle" font-size="11" font-weight="800" class="ds-rose-f">COM (L/2)</text>
<line x1="338" y1="80" x2="338" y2="101" class="ds-amber-s" stroke-width="1.5" />
<text x="348" y="69" text-anchor="start" font-size="10.5" font-weight="800" class="ds-amber-f">Element dm = (M/L) dx</text>
<text x="338" y="95" text-anchor="middle" font-size="10.5" font-weight="800" class="ds-amber-f ds-label">dx</text>
<line x1="68" y1="138" x2="334" y2="138" class="ds-sky-s" stroke-width="1.6" marker-end="url(#deriv-ch6-rod-arrow-x)" />
<line x1="338" y1="128" x2="338" y2="144" class="ds-amber-s" stroke-width="1.3" stroke-dasharray="3 2" />
<text x="203" y="151" text-anchor="middle" font-size="11" font-weight="800" class="ds-sky-f">x</text>
<path d="M 68 158 L 68 164 L 448 164 L 448 158" fill="none" class="ds-ink-s" stroke-width="1.4" />
<text x="258" y="177" text-anchor="middle" font-size="11" font-weight="800" class="ds-ink">Total Length = L</text>
<text x="58" y="102" text-anchor="end" font-size="11" font-weight="700" class="ds-muted">O (0)</text>
<text x="60" y="46" text-anchor="end" font-size="11" font-weight="700" class="ds-muted">y</text>
<text x="448" y="96" text-anchor="middle" font-size="11" font-weight="800" class="ds-ink">x = L</text>
<text x="496" y="118" font-size="11" font-weight="700" class="ds-muted">x</text>
</svg>
</div>
<ol class="flux-deriv-steps">
<li><strong>Define linear mass density ($\\lambda$) for the uniform rod:</strong> Since mass $M$ distributes evenly over length $L$:
$$\\lambda = \\frac{M}{L} \\qquad (\\text{constant throughout the rod})$$</li>
<li><strong>Choose an elemental slice of thickness $dx$ at coordinate $x$:</strong> Its infinitesimal mass is:
$$dm = \\lambda\\,dx = \\frac{M}{L}\\,dx$$</li>
<li><strong>Write the continuous Centre of Mass formula along the $x$-axis:</strong>
$$X_{\\text{cm}} = \\frac{1}{M}\\int x\\,dm$$</li>
<li><strong>Substitute $dm = \\frac{M}{L}\\,dx$ and integrate across the full rod ($x = 0$ to $x = L$):</strong>
$$X_{\\text{cm}} = \\frac{1}{M}\\int_0^L x\\left(\\frac{M}{L}\\,dx\\right)$$</li>
<li><strong>Cancel common mass factor $M$ and pull constant $1/L$ outside the integral:</strong>
$$X_{\\text{cm}} = \\frac{\\cancel{M}}{\\cancel{M}L}\\int_0^L x\\,dx = \\frac{1}{L}\\int_0^L x\\,dx$$</li>
<li><strong>Apply power rule $\\int x\\,dx = \\frac{x^2}{2}$ and evaluate between $0$ and $L$:</strong>
$$X_{\\text{cm}} = \\frac{1}{L}\\left[\\frac{x^2}{2}\\right]_0^L = \\frac{1}{L}\\left(\\frac{L^2}{2} - 0\\right) = \\frac{L}{2}$$</li>
</ol>
</div>
</details>

**Important Note:** The Centre of Mass does **NOT** have to lie inside solid material! For a uniform circular ring, hollow sphere, horseshoe magnet, or L-shaped lamina, the COM lies in empty space outside the physical body.

### 2. Motion of Centre of Mass & Linear Momentum Conservation
Differentiating $M\\vec{R} = \\sum m_i \\vec{r}_i$ once and twice with respect to time $t$ (holding particle masses constant):
1. **COM Velocity & Total Momentum:**
   $$M\\vec{V} = \\sum_{i=1}^{n} m_i \\vec{v}_i = \\sum_{i=1}^{n} \\vec{p}_i = \\vec{P}_{\\text{total}}$$
2. **COM Acceleration & Newton's Second Law for a System:**
   $$M\\vec{A} = \\sum_{i=1}^{n} m_i \\vec{a}_i = \\sum_{i=1}^{n} (\\vec{F}_{i,\\text{ext}} + \\vec{F}_{i,\\text{int}}) = \\vec{F}_{\\text{ext}}$$
   By **Newton's Third Law**, internal action–reaction force pairs are equal and opposite ($\\vec{F}_{ij} + \\vec{F}_{ji} = \\vec{0}$) and cancel out completely!
3. **Classic NCERT Shell Explosion:** When a projectile shell explodes mid-flight into jagged fragments, the explosion consists purely of **internal chemical forces**. Because $\\vec{F}_{\\text{ext}} = M\\vec{g}$ stays unchanged, the COM of all scattered fragments continues along the **exact same undisturbed parabola**!

**Key Takeaway:** Whenever net external force vanishes ($\\vec{F}_{\\text{ext}} = \\vec{0}$), total linear momentum $\\vec{P} = M\\vec{V}$ remains conserved — so an initially stationary COM remains permanently fixed ($\\Delta \\vec{R}_{\\text{cm}} = \\vec{0}$), governing boat–plank and radioactive decay problems.
[\/DERIVATION]

[RESULT]
$$\\vec{R}_{\\text{cm}} = \\frac{1}{M}\\sum_{i=1}^n m_i \\vec{r}_i \\qquad M\\vec{V}_{\\text{cm}} = \\vec{P} \\qquad M\\vec{A}_{\\text{cm}} = \\vec{F}_{\\text{ext}}$$
[\/RESULT]
    `,
  },
  {
    id: 'xi-6-not-2',
    classLevel: 'XI',
    chapterNum: 6,
    category: 'derivations',
    title: '6.2 Vector (Cross) Product, Angular Velocity & Fixed-Axis Kinematics',
    sourceBadge: 'NCERT Ch 6 §6.4–6.5',
    pyqTag: 'NCERT Ch 6 • Cross Product & Rotational Vectors',
    content: `
[STATEMENT]
Unlike dot products (scalars), rotational laws describe turning sense and axis orientation through **Axial Vectors** built via the **Vector (Cross) Product**:
$$\\vec{C} = \\vec{A} \\times \\vec{B} = (A\\,B\\sin\\theta)\\,\\hat{n} \\qquad (\\text{where } 0^\\circ \\le \\theta \\le 180^\\circ)$$
The unit normal $\\hat{n}$ stands perpendicular to the plane of $\\vec{A}$ and $\\vec{B}$ along the **Right-Hand Screw / Curl Rule**. For a rigid body rotating with angular velocity $\\vec{\\omega}$, every particle at position $\\vec{r}$ moves with linear velocity:
$$\\vec{v} = \\vec{\\omega} \\times \\vec{r}$$
[\/STATEMENT]

[DERIVATION]
[DIAGRAM:XI11_CH6_CROSS_PRODUCT_AXIS]

### 1. Algebraic Rules & $3\\times 3$ Determinant Expansion
* **Anti-Commutative (Order Matters!):** Reversing vector order flips direction:
  $$\\vec{A} \\times \\vec{B} = -(\\vec{B} \\times \\vec{A}) \\implies \\vec{A} \\times \\vec{A} = \\vec{0}$$
* **Distributive over Addition:** $\\vec{A}\\times(\\vec{B}+\\vec{C}) = \\vec{A}\\times\\vec{B} + \\vec{A}\\times\\vec{C}$.
* **Cyclic Triad Products:** Self cross products vanish ($\\hat{i}\\times\\hat{i} = \\hat{j}\\times\\hat{j} = \\hat{k}\\times\\hat{k} = \\vec{0}$), while cyclic pairs yield:
  $$\\hat{i}\\times\\hat{j} = \\hat{k}, \\quad \\hat{j}\\times\\hat{k} = \\hat{i}, \\quad \\hat{k}\\times\\hat{i} = \\hat{j} \\qquad (\\text{anti-cyclic flips sign: } \\hat{j}\\times\\hat{i} = -\\hat{k})$$
* **Component Determinant Formula:**
  $$\\vec{A}\\times\\vec{B} = \\begin{vmatrix} \\hat{i} & \\hat{j} & \\hat{k} \\\\ A_x & A_y & A_z \\\\ B_x & B_y & B_z \\end{vmatrix} = (A_y B_z - A_z B_y)\\hat{i} - (A_x B_z - A_z B_x)\\hat{j} + (A_x B_y - A_y B_x)\\hat{k}$$

### 2. Angular Velocity Vector ($\\vec{\\omega}$) & Angular Acceleration ($\\vec{\\alpha}$)
* **Right-Hand Thumb Rule:** Curl the fingers of your right hand in the rotation sense of the rigid body; your outstretched thumb points cleanly along **$\\vec{\\omega}$** (fixed along the rotation axis). Every particle on a rigid body shares the **exact same $\\vec{\\omega}$**, even though points farther from the axis move with larger tangential speed $v = r_\\perp\\omega$.
* **Linear–Angular Vector Bridge:** If $\\vec{r}$ originates on the axis at $O$ making angle $\\phi$ with $\\vec{\\omega}$, then $r_\\perp = r\\sin\\phi$, giving $v = |\\vec{\\omega}\\times\\vec{r}| = \\omega r\\sin\\phi = r_\\perp\\omega$.
* **Angular Acceleration Vector:** Defined as $\\vec{\\alpha} = \\dfrac{d\\vec{\\omega}}{dt}$ (directed along $+\\vec{\\omega}$ during spin-up and opposite $-\\vec{\\omega}$ when braking).

**Sign Convention:** In 2D fixed-axis rotation, **anticlockwise** rotation ($+\\hat{k}$ pointing out of page) is taken as **positive**, while **clockwise** rotation ($-\\hat{k}$ into page) is taken as **negative**.
[\/DERIVATION]

[RESULT]
$$\\vec{A}\\times\\vec{B} = (AB\\sin\\theta)\\hat{n} = -\\vec{B}\\times\\vec{A} \\qquad \\vec{v} = \\vec{\\omega}\\times\\vec{r} \\qquad \\vec{\\alpha} = \\frac{d\\vec{\\omega}}{dt}$$
[\/RESULT]
    `,
  },
  {
    id: 'xi-6-not-3',
    classLevel: 'XI',
    chapterNum: 6,
    category: 'derivations',
    title: '6.3 Torque, Angular Momentum & Law of Conservation of Angular Momentum',
    sourceBadge: 'NCERT Ch 6 §6.6–6.7',
    pyqTag: 'NCERT Ch 6 • Torque, Angular Momentum & τ_ext = dL/dt',
    content: `
[STATEMENT]
The rotational analogue of Force is **Torque (Moment of Force)** $\\vec{\\tau}$, and the rotational analogue of Linear Momentum is **Angular Momentum (Moment of Momentum)** $\\vec{L}$ about reference origin $O$:
$$\\vec{\\tau} = \\vec{r} \\times \\vec{F} \\qquad (\\tau = rF\\sin\\theta = r_\\perp F = r F_\\perp, \\quad \\text{SI Unit: } \\text{N}\\cdot\\text{m}, \\; [M^1 L^2 T^{-2}])$$
$$\\vec{L} = \\vec{r} \\times \\vec{p} \\qquad (L = rp\\sin\\theta = r_\\perp p = r p_\\perp, \\quad \\text{SI Unit: } \\text{kg}\\cdot\\text{m}^2\\text{ s}^{-1}, \\; [M^1 L^2 T^{-1}])$$
Their exact time-rate relation for any system of particles mirrors Newton's Second Law:
$$\\vec{\\tau}_{\\text{ext}} = \\frac{d\\vec{L}_{\\text{total}}}{dt}$$
[\/STATEMENT]

[DERIVATION]
[DIAGRAM:XI11_CH6_LEVER_COUPLE_EQUILIBRIUM]

### 1. Step-by-Step Vector Proof of $\\vec{\\tau} = \\dfrac{d\\vec{L}}{dt}$
Consider a particle of position $\\vec{r}$ and linear momentum $\\vec{p} = m\\vec{v}$:
1. Differentiate $\\vec{L} = \\vec{r} \\times \\vec{p}$ with respect to time $t$ via the product rule (strictly preserving cross-product order!):
   $$\\frac{d\\vec{L}}{dt} = \\frac{d\\vec{r}}{dt} \\times \\vec{p} + \\vec{r} \\times \\frac{d\\vec{p}}{dt}$$
2. Notice the first term uses $\\frac{d\\vec{r}}{dt} = \\vec{v}$ and $\\vec{p} = m\\vec{v}$, which are parallel:
   $$\\vec{v} \\times (m\\vec{v}) = m(\\vec{v} \\times \\vec{v}) = \\vec{0}$$
3. In the second term, Newton's Second Law gives $\\frac{d\\vec{p}}{dt} = \\vec{F}$:
   $$\\frac{d\\vec{L}}{dt} = \\vec{0} + \\vec{r} \\times \\vec{F} = \\vec{\\tau}$$

### 2. Extension to a System of Particles & Angular Momentum Conservation
Summing over all $n$ particles: $\\frac{d\\vec{L}_{\\text{total}}}{dt} = \\sum \\vec{\\tau}_{i,\\text{ext}} + \\sum \\vec{\\tau}_{i,\\text{int}}$. Internal forces act in equal, opposite pairs **along the line joining the particles** (central forces), so every pair $\\vec{r}_i\\times\\vec{F}_{ij} + \\vec{r}_j\\times\\vec{F}_{ji} = (\\vec{r}_i - \\vec{r}_j)\\times\\vec{F}_{ij} = \\vec{0}$ vanishes! Thus:
$$\\vec{\\tau}_{\\text{ext}} = \\frac{d\\vec{L}_{\\text{total}}}{dt}$$
* **Conservation of Angular Momentum:** When net external torque vanishes ($\\vec{\\tau}_{\\text{ext}} = \\vec{0}$), total angular momentum $\\vec{L}$ remains strictly **conserved ($\\vec{L} = \\text{constant}$)**:
  $$I_1\\omega_1 = I_2\\omega_2$$
* **Figure Skater / Turntable Spin-Up:** Pulling outstretched arms inward reduces moment of inertia $I$, forcing angular speed $\\omega = L/I$ to surge upward automatically! Notice rotational kinetic energy $K_{\\text{rot}} = \\frac{L^2}{2I}$ actually **increases** because the skater performs positive internal muscular work pulling mass inward.

<details class="flux-derivation-box" id="deriv-ch6-torque-angular-momentum">
<summary><span class="flux-deriv-summary-left"><span class="flux-deriv-pill">Proof + SVG</span><span>Show Complete Step-by-Step Derivation (τ_ext = dL/dt for Particle &amp; System)</span></span><span class="flux-deriv-chevron" aria-hidden="true">▾</span></summary>
<div class="flux-derivation-body">
<div class="flux-deriv-diagram-frame">
<svg viewBox="0 0 540 265" class="flux-deriv-svg" role="img" aria-label="3D perspective diagram of position r, momentum p, and force F producing vertical angular momentum L = r x p and torque tau = r x F along +z axis, plus two-particle internal pair F_ij = -F_ji cancellation inset">
<defs>
<marker id="deriv-ch6-tau-arrow-axis" markerWidth="8" markerHeight="6" refX="7" refY="3" orient="auto"><path d="M0,0 L8,3 L0,6 z" class="ds-axis-f" /></marker>
<marker id="deriv-ch6-tau-arrow-r" markerWidth="8" markerHeight="6" refX="7" refY="3" orient="auto"><path d="M0,0 L8,3 L0,6 z" class="ds-sky-f" /></marker>
<marker id="deriv-ch6-tau-arrow-f" markerWidth="8" markerHeight="6" refX="7" refY="3" orient="auto"><path d="M0,0 L8,3 L0,6 z" class="ds-rose-f" /></marker>
<marker id="deriv-ch6-tau-arrow-p" markerWidth="8" markerHeight="6" refX="7" refY="3" orient="auto"><path d="M0,0 L8,3 L0,6 z" class="ds-emerald-f" /></marker>
<marker id="deriv-ch6-tau-arrow-l" markerWidth="8" markerHeight="6" refX="7" refY="3" orient="auto"><path d="M0,0 L8,3 L0,6 z" class="ds-indigo-f" /></marker>
</defs>
<rect x="6" y="6" width="528" height="253" rx="12" class="ds-bg" stroke-width="1.4" />
<rect x="14" y="14" width="334" height="237" rx="10" class="ds-panel" stroke-width="1.2" />
<rect x="356" y="14" width="170" height="237" rx="10" class="ds-panel" stroke-width="1.2" />
<text x="181" y="33" text-anchor="middle" font-size="11.5" font-weight="800" class="ds-ink">Single Particle: L = r × p &amp; τ = r × F</text>
<text x="441" y="33" text-anchor="middle" font-size="11" font-weight="800" class="ds-ink">Internal Pair Cancellation</text>
<polygon points="108,186 248,186 298,144 158,144" fill="#0284c7" fill-opacity="0.09" class="ds-grid" stroke-width="1.1" />
<line x1="108" y1="186" x2="108" y2="48" class="ds-axis" stroke-width="1.8" marker-end="url(#deriv-ch6-tau-arrow-axis)" />
<line x1="108" y1="186" x2="48" y2="232" class="ds-axis" stroke-width="1.7" marker-end="url(#deriv-ch6-tau-arrow-axis)" />
<line x1="108" y1="186" x2="320" y2="186" class="ds-axis" stroke-width="1.7" marker-end="url(#deriv-ch6-tau-arrow-axis)" />
<line x1="108" y1="186" x2="215" y2="165" class="ds-sky-s" stroke-width="2.6" marker-end="url(#deriv-ch6-tau-arrow-r)" />
<line x1="219" y1="164" x2="294" y2="149" class="ds-grid" stroke-width="1.4" stroke-dasharray="4 3" />
<line x1="219" y1="164" x2="292" y2="178" class="ds-emerald-s" stroke-width="2.4" marker-end="url(#deriv-ch6-tau-arrow-p)" />
<line x1="219" y1="164" x2="275" y2="112" class="ds-rose-s" stroke-width="2.5" marker-end="url(#deriv-ch6-tau-arrow-f)" />
<path d="M 248 158 A 28 28 0 0 0 241 143" fill="none" class="ds-rose-s" stroke-width="1.5" />
<text x="253" y="148" font-size="10.5" font-weight="800" font-style="italic" class="ds-rose-f ds-label">θ</text>
<line x1="108" y1="186" x2="108" y2="80" class="ds-indigo-s" stroke-width="3" marker-end="url(#deriv-ch6-tau-arrow-l)" />
<circle cx="108" cy="186" r="3.6" class="ds-ink" />
<circle cx="219" cy="164" r="4.8" class="ds-ink" />
<text x="97" y="191" text-anchor="end" font-size="11.5" font-weight="800" class="ds-ink">O</text>
<text x="41" y="242" font-size="10.5" font-weight="700" class="ds-muted">x</text>
<text x="326" y="190" font-size="10.5" font-weight="700" class="ds-muted">y</text>
<text x="115" y="54" font-size="10.5" font-weight="700" class="ds-muted">+z</text>
<text x="118" y="88" font-size="11.5" font-weight="800" class="ds-indigo-f ds-label">L, τ (⊥ xy)</text>
<text x="158" y="166" font-size="11.5" font-weight="800" class="ds-sky-f ds-label">r</text>
<text x="210" y="152" text-anchor="end" font-size="11" font-weight="800" class="ds-ink">P (m)</text>
<text x="282" y="112" font-size="11.5" font-weight="800" class="ds-rose-f">F</text>
<text x="298" y="182" font-size="11.5" font-weight="800" class="ds-emerald-f">p = mv</text>
<text x="181" y="236" text-anchor="middle" font-size="10" font-weight="700" class="ds-indigo-f">Right-Hand Rule: dL/dt = τ</text>
<circle cx="386" cy="196" r="3.5" class="ds-ink" />
<text x="378" y="206" font-size="11" font-weight="800" class="ds-ink">O</text>
<line x1="386" y1="196" x2="404" y2="112" class="ds-sky-s" stroke-width="1.8" marker-end="url(#deriv-ch6-tau-arrow-r)" />
<line x1="386" y1="196" x2="480" y2="80" class="ds-sky-s" stroke-width="1.8" marker-end="url(#deriv-ch6-tau-arrow-r)" />
<line x1="406" y1="108" x2="484" y2="76" class="ds-grid" stroke-width="1.4" stroke-dasharray="4 3" />
<line x1="406" y1="108" x2="438" y2="95" class="ds-rose-s" stroke-width="2.2" marker-end="url(#deriv-ch6-tau-arrow-f)" />
<line x1="484" y1="76" x2="452" y2="89" class="ds-amber-s" stroke-width="2.2" marker-end="url(#deriv-ch6-tau-arrow-l)" />
<circle cx="406" cy="108" r="4.5" class="ds-block" stroke-width="1.6" />
<circle cx="484" cy="76" r="4.5" class="ds-block" stroke-width="1.6" />
<text x="394" y="106" text-anchor="end" font-size="10.5" font-weight="800" class="ds-ink">i</text>
<text x="493" y="74" font-size="10.5" font-weight="800" class="ds-ink">j</text>
<text x="387" y="156" font-size="10" font-weight="700" class="ds-sky-f">r<tspan dy="2" font-size="7.5">i</tspan></text>
<text x="448" y="148" font-size="10" font-weight="700" class="ds-sky-f">r<tspan dy="2" font-size="7.5">j</tspan></text>
<text x="424" y="84" text-anchor="middle" font-size="9.5" font-weight="800" class="ds-rose-f ds-label">F<tspan dy="2" font-size="7">ij</tspan></text>
<text x="470" y="106" text-anchor="middle" font-size="9.5" font-weight="800" class="ds-indigo-f ds-label">F<tspan dy="2" font-size="7">ji</tspan></text>
<text x="441" y="220" text-anchor="middle" font-size="9.5" font-weight="800" class="ds-rose-f">Collinear pairs cancel:</text>
<text x="441" y="236" text-anchor="middle" font-size="9.5" font-weight="800" class="ds-ink">(r<tspan dy="2" font-size="7">i</tspan><tspan dy="-2"> − r</tspan><tspan dy="2" font-size="7">j</tspan><tspan dy="-2">) × F</tspan><tspan dy="2" font-size="7">ij</tspan><tspan dy="-2"> = 0</tspan></text>
</svg>
</div>
<ol class="flux-deriv-steps">
<li><strong>Single-particle Angular Momentum:</strong> Define $\\vec{L}$ about origin $O$ as:
$$\\vec{L} = \\vec{r} \\times \\vec{p}$$</li>
<li><strong>Differentiate with respect to time $t$</strong> <span class="flux-deriv-note">(applying cross-product rule in fixed vector order):</span>
$$\\frac{d\\vec{L}}{dt} = \\left(\\frac{d\\vec{r}}{dt} \\times \\vec{p}\\right) + \\left(\\vec{r} \\times \\frac{d\\vec{p}}{dt}\\right)$$</li>
<li><strong>Substitute $\\dfrac{d\\vec{r}}{dt} = \\vec{v}$, $\\vec{p} = m\\vec{v}$, and Newton's 2nd Law $\\dfrac{d\\vec{p}}{dt} = \\vec{F}$:</strong>
$$\\frac{d\\vec{L}}{dt} = (\\vec{v} \\times m\\vec{v}) + (\\vec{r} \\times \\vec{F})$$</li>
<li><strong>Use $\\vec{v} \\times \\vec{v} = \\vec{0}$</strong> <span class="flux-deriv-note">(angle between parallel vectors is $0^\\circ$)</span> and identify $\\vec{\\tau} = \\vec{r} \\times \\vec{F}$:
$$\\frac{d\\vec{L}}{dt} = m(\\cancel{\\vec{v} \\times \\vec{v}}) + \\vec{\\tau} = \\vec{\\tau}$$</li>
<li><strong>Extend to an $N$-particle system:</strong> Sum $\\vec{L}_{\\text{sys}} = \\sum_{i=1}^N \\vec{L}_i$ and split each net force $\\vec{F}_i = \\vec{F}_i^{\\text{ext}} + \\sum_{j \\ne i}\\vec{F}_{ij}$:
$$\\frac{d\\vec{L}_{\\text{sys}}}{dt} = \\sum_{i=1}^N (\\vec{r}_i \\times \\vec{F}_i^{\\text{ext}}) + \\sum_{i=1}^N \\sum_{j \\ne i} (\\vec{r}_i \\times \\vec{F}_{ij})$$</li>
<li><strong>Show all internal torques cancel pairwise:</strong> By Newton's 3rd Law, mutual forces between particles $i$ and $j$ are equal, opposite ($\vec{F}_{ji} = -\\vec{F}_{ij}$), and act <strong>along the line joining $i$ and $j$</strong> (parallel to $\\vec{r}_i - \\vec{r}_j$):
$$(\\vec{r}_i \\times \\vec{F}_{ij}) + (\\vec{r}_j \\times \\vec{F}_{ji}) = (\\vec{r}_i - \\vec{r}_j) \\times \\vec{F}_{ij} = \\vec{0}$$</li>
<li><strong>Final General Theorem:</strong> Every internal torque pair vanishes identically:
$$\\frac{d\\vec{L}_{\\text{sys}}}{dt} = \\vec{\\tau}_{\\text{ext}} \\qquad \\left(\\text{when } \\vec{\\tau}_{\\text{ext}} = \\vec{0} \\implies \\vec{L}_{\\text{sys}} = \\text{constant}\\right)$$</li>
</ol>
</div>
</details>

**Board Tip:** Although Torque $\\tau = rF\\sin\\theta$ shares dimensions $[ML^2T^{-2}]$ with Work/Energy, write its SI unit strictly as **$\\text{N}\\cdot\\text{m}$** (never joules!) because torque is a rotational turning vector whereas energy is scalar. Meanwhile, Angular Momentum ($\\text{J}\\cdot\\text{s}$) has identical dimensions $[ML^2T^{-1}]$ to **Planck's Constant ($h$)**!
[\/DERIVATION]

[RESULT]
$$\\vec{\\tau}_{\\text{ext}} = \\frac{d\\vec{L}}{dt} \\qquad \\text{If } \\vec{\\tau}_{\\text{ext}} = \\vec{0} \\implies \\vec{L} = I_1\\omega_1 = I_2\\omega_2 = \\text{const}$$
[\/RESULT]
    `,
  },
  {
    id: 'xi-6-not-4',
    classLevel: 'XI',
    chapterNum: 6,
    category: 'derivations',
    title: '6.4 Mechanical Equilibrium, Principle of Moments & Centre of Gravity',
    sourceBadge: 'NCERT Ch 6 §6.8',
    pyqTag: 'NCERT Ch 6 • Equilibrium, Couple & Principle of Moments',
    content: `
[STATEMENT]
A rigid body rests in **complete mechanical equilibrium** (zero linear acceleration and zero angular acceleration) if and only if two vector conditions hold simultaneously:
1. **Translational Equilibrium (Vector Sum of Forces Vanishes):** $\\displaystyle \\sum_{i=1}^n \\vec{F}_i = \\vec{0}$ (Linear momentum $\\vec{P}$ stays constant).
2. **Rotational Equilibrium (Vector Sum of Torques Vanishes):** $\\displaystyle \\sum_{i=1}^n \\vec{\\tau}_i = \\sum_{i=1}^n (\\vec{r}_i \\times \\vec{F}_i) = \\vec{0}$ (Angular momentum $\\vec{L}$ stays constant).
[\/STATEMENT]

[DERIVATION]
### 1. Rotational Equilibrium Is Independent of Choice of Origin
Suppose $\\sum \\vec{F}_i = \\vec{0}$ and $\\sum (\\vec{r}_i \\times \\vec{F}_i) = \\vec{0}$ about origin $O$. Changing reference point to $O'$ shifted by $\\vec{r}_0$ transforms every position vector to $\\vec{r}_i' = \\vec{r}_i - \\vec{r}_0$:
$$\\sum \\vec{\\tau}_i' = \\sum (\\vec{r}_i - \\vec{r}_0)\\times\\vec{F}_i = \\sum (\\vec{r}_i\\times\\vec{F}_i) - \\vec{r}_0 \\times \\left(\\sum \\vec{F}_i\\right) = \\vec{0} - \\vec{0} = \\vec{0}$$
Thus, whenever $\\sum \\vec{F}_i = \\vec{0}$, you are free to choose **any convenient pivot** (such as one with unknown reaction force!) to simplify equilibrium numericals!

### 2. Couple vs. Principle of Moments for a Lever
* **Couple:** A pair of equal and opposite parallel forces with **non-collinear lines of action** separated by perpendicular couple arm $d$. A couple yields **zero net force ($\\sum\\vec{F} = \\vec{0}$)** yet **non-zero pure torque ($\\tau = F\\cdot d \\ne 0$)** — e.g., twisting a bottle cap, steering a car wheel, or turning a compass needle in a magnetic field. Because $\\sum\\vec{F} = \\vec{0}$, the torque of a couple is **identical about every point**!
* **Principle of Moments (Ideal Lever):** Balancing clockwise effort torque against anticlockwise load torque about the fulcrum $F$:
  $$\\text{Load } (F_1) \\times \\text{Load Arm } (d_1) = \\text{Effort } (F_2) \\times \\text{Effort Arm } (d_2) \\implies \\text{Mechanical Advantage (MA)} = \\frac{F_1}{F_2} = \\frac{d_2}{d_1}$$

### 3. Centre of Gravity (CG) vs. Centre of Mass (COM)
* **Centre of Gravity (CG)** is the point where total **gravitational torque** on a body vanishes ($\\sum \\vec{r}_i \\times m_i \\vec{g} = \\vec{0}$), allowing weight $M\\vec{g}$ to be treated as acting at that single point.
* In a **uniform gravitational field** ($\\vec{g}$ constant across the body), $\\left(\\sum m_i\\vec{r}_i\\right)\\times\\vec{g} = \\vec{0}$, so **CG coincides identically with COM**. Only on colossal structures (e.g., tall mountain ranges or extended spacecraft experiencing gravity gradients) does CG sit slightly lower than COM.

**Common Trap:** Passing translational equilibrium ($\\sum\\vec{F} = \\vec{0}$) does **NOT** guarantee rotational equilibrium! A rod pulled by a pure couple accelerates angularly ($\\alpha \\neq 0$) even while its centre of mass remains stationary!
[\/DERIVATION]

[RESULT]
$$\\sum \\vec{F}_i = \\vec{0} \\quad \\text{and} \\quad \\sum \\vec{\\tau}_i = \\vec{0} \\qquad | \\qquad F_1 d_1 = F_2 d_2 \\qquad \\tau_{\\text{couple}} = F\\cdot d$$
[\/RESULT]
    `,
  },
  {
    id: 'xi-6-not-5',
    classLevel: 'XI',
    chapterNum: 6,
    category: 'derivations',
    title: '6.5 Moment of Inertia, Radius of Gyration & Standard NCERT Geometries',
    sourceBadge: 'NCERT Ch 6 §6.9–6.10 & Table 6.1',
    pyqTag: 'NCERT Ch 6 • Moment of Inertia & Radius of Gyration (Interactive Studio)',
    content: `
[STATEMENT]
In linear motion, **mass ($m$)** alone measures inertia. In fixed-axis rotational motion, rotational inertia depends not just on total mass $M$, but quadratically on **how far each mass element sits from the chosen axis of rotation**:
$$I = \\sum_{i=1}^{n} m_i r_i^2 = \\int r^2\\,dm \\qquad (\\text{SI Unit: } \\text{kg}\\cdot\\text{m}^2, \\; \\text{Dimensions: } [M^1 L^2 T^0])$$
**Radius of Gyration ($K$):** The effective radial distance from the axis where the body's entire mass $M$ could be concentrated to produce the exact same moment of inertia:
$$I = M K^2 \\implies K = \\sqrt{\\frac{I}{M}} \\qquad (\\text{SI Unit: } \\text{m}, \\; [M^0 L^1 T^0])$$
[\/STATEMENT]

[DERIVATION]
[DIAGRAM:XI11_CH6_MOI_TABLE]

### 1. Standard Moment of Inertia Values (Strictly Rationalised NCERT Table 6.1)
Notice how concentrating mass closer to the rotation axis shrinks both $I$ and $K$ for the same total mass $M$ and outer radius $R$:

| Uniform Rigid Body (Mass $M$) | Chosen Axis of Rotation | Moment of Inertia ($I$) | Radius of Gyration ($K$) |
| :--- | :--- | :--- | :--- |
| **Thin Circular Ring (radius $R$)** | Axis $\\perp$ to plane through centre $O$ | **$M R^2$** | $R$ ($1.00R$) |
| **Thin Circular Ring (radius $R$)** | Any diameter (in plane) | **$\\frac{1}{2} M R^2$** | $R / \\sqrt{2}$ ($0.707R$) |
| **Thin Circular Disc (radius $R$)** | Axis $\\perp$ to plane through centre $O$ | **$\\frac{1}{2} M R^2$** | $R / \\sqrt{2}$ ($0.707R$) |
| **Thin Circular Disc (radius $R$)** | Any diameter (in plane) | **$\\frac{1}{4} M R^2$** | $R / 2$ ($0.500R$) |
| **Hollow Cylinder (radius $R$)** | Central longitudinal symmetry axis | **$M R^2$** | $R$ ($1.00R$) |
| **Solid Cylinder (radius $R$)** | Central longitudinal symmetry axis | **$\\frac{1}{2} M R^2$** | $R / \\sqrt{2}$ ($0.707R$) |
| **Thin Uniform Rod (length $L$)** | Axis $\\perp$ to rod through its midpoint | **$\\frac{1}{12} M L^2$** | $L / \\sqrt{12}$ |
| **Hollow Spherical Shell (radius $R$)** | Any diameter through centre $O$ | **$\\frac{2}{3} M R^2$** | $\\sqrt{\\frac{2}{3}}\\,R$ ($0.816R$) |
| **Solid Sphere (radius $R$)** | Any diameter through centre $O$ | **$\\frac{2}{5} M R^2$** | $\\sqrt{\\frac{2}{5}}\\,R$ ($0.632R$) |

### 2. Why Flywheels Carry Heavy Rims
In steam engines and electric generators, rotational kinetic energy equals $K_{\\text{rot}} = \\frac{1}{2}I\\omega^2$. Concentrating mass along the outer rim maximizes **$\\sum m_i r_i^2$ ($I = MR^2$)** without adding heavy dead-weight near the hub — giving the flywheel huge rotational inertia to smooth out jerky engine torque pulses!

**Key Takeaway:** Always inspect the **axis** first before writing $I$! Unlike scalar mass $m$, **Moment of Inertia $I$ is NOT a fixed constant for a body** — a circular disc has $I = \\frac{1}{2}MR^2$ perpendicular to its face, yet $I = \\frac{1}{4}MR^2$ about a diameter!
[\/DERIVATION]

[RESULT]
$$I = \\sum m_i r_i^2 = M K^2 \\implies K = \\sqrt{\\frac{I}{M}}$$
$$I_{\\text{ring}} = MR^2 > I_{\\text{hollow sphere}} = \\frac{2}{3}MR^2 > I_{\\text{disc/cyl}} = \\frac{1}{2}MR^2 > I_{\\text{solid sphere}} = \\frac{2}{5}MR^2$$
[\/RESULT]
    `,
  },
  {
    id: 'xi-6-not-6',
    classLevel: 'XI',
    chapterNum: 6,
    category: 'derivations',
    title: '6.6 Kinematics & Dynamics of Fixed-Axis Rotation + Linear–Rotational Analogy',
    sourceBadge: 'NCERT Ch 6 §6.11–6.13',
    pyqTag: 'NCERT Ch 6 • Fixed-Axis τ = Iα, Power & Linear Analogy',
    content: `
[STATEMENT]
When a rigid body rotates about a **fixed axis** ($z$-axis), angular velocity $\\vec{\\omega} = \\omega\\hat{k}$ and angular acceleration $\\vec{\\alpha} = \\alpha\\hat{k}$ are collinear with the axis, reducing rotational laws to crisp scalar equations analogous to 1D kinematics and dynamics:
$$\\tau = I\\,\\alpha \\qquad L_z = I\\,\\omega \\qquad K_{\\text{rot}} = \\frac{1}{2}I\\,\\omega^2 = \\frac{L_z^2}{2I}$$
$$dW = \\tau\\,d\\theta \\qquad \\text{and} \\qquad P = \\frac{dW}{dt} = \\tau\\,\\omega$$
[\/STATEMENT]

[DERIVATION]
### 1. Rotational Kinematic Equations (Constant Angular Acceleration $\\alpha$)
Integrating $\\alpha = \\frac{d\\omega}{dt}$ and $\\omega = \\frac{d\\theta}{dt}$ for constant $\\alpha$ with initial angular velocity $\\omega_0$ at $t = 0$:
1. $\\mathbf{\\omega = \\omega_0 + \\alpha t}$
2. $\\mathbf{\\theta = \\omega_0 t + \\frac{1}{2}\\alpha t^2}$
3. $\\mathbf{\\omega^2 = \\omega_0^2 + 2\\alpha\\theta}$
4. Displacement in $n^{\\text{th}}$ second: $\\theta_n = \\omega_0 + \\frac{\\alpha}{2}(2n - 1)$.

### 2. Fixed-Axis Rotational Work–Energy Theorem ($W_{\\text{rot}} = \\Delta K_{\\text{rot}}$)
Each particle $i$ at radius $r_i$ has tangential speed $v_i = r_i\\omega$, so total kinetic energy is:
$$K_{\\text{rot}} = \\sum \\frac{1}{2} m_i v_i^2 = \\frac{1}{2}\\left(\\sum m_i r_i^2\\right)\\omega^2 = \\mathbf{\\frac{1}{2}I\\omega^2}$$
Taking work rate $P = \\tau\\omega = (I\\alpha)\\omega = I\\omega\\frac{d\\omega}{dt} = \\frac{d}{dt}\\left(\\frac{1}{2}I\\omega^2\\right) \\implies \\mathbf{W_{\\text{ext}} = \\Delta K_{\\text{rot}}}$.

<details class="flux-derivation-box" id="deriv-ch6-rotational-ke-torque">
<summary><span class="flux-deriv-summary-left"><span class="flux-deriv-pill">Proof + SVG</span><span>Show Complete Step-by-Step Derivation (Rotational KE = ½ I ω² &amp; τ = I α)</span></span><span class="flux-deriv-chevron" aria-hidden="true">▾</span></summary>
<div class="flux-derivation-body">
<div class="flux-deriv-diagram-frame">
<svg viewBox="0 0 520 265" class="flux-deriv-svg" role="img" aria-label="Rigid irregular body rotating about fixed z-axis showing particle m_i on circular path of radius r_i with tangential velocity v_i = r_i omega and tangential force F_ti">
<defs>
<marker id="deriv-ch6-ke-arrow-axis" markerWidth="8" markerHeight="6" refX="7" refY="3" orient="auto"><path d="M0,0 L8,3 L0,6 z" class="ds-axis-f" /></marker>
<marker id="deriv-ch6-ke-arrow-r" markerWidth="7" markerHeight="5" refX="6" refY="2.5" orient="auto"><path d="M0,0 L7,2.5 L0,5 z" class="ds-sky-f" /></marker>
<marker id="deriv-ch6-ke-arrow-v" markerWidth="8" markerHeight="6" refX="7" refY="3" orient="auto"><path d="M0,0 L8,3 L0,6 z" class="ds-emerald-f" /></marker>
<marker id="deriv-ch6-ke-arrow-f" markerWidth="8" markerHeight="6" refX="7" refY="3" orient="auto"><path d="M0,0 L8,3 L0,6 z" class="ds-rose-f" /></marker>
</defs>
<rect x="6" y="6" width="508" height="253" rx="12" class="ds-bg" stroke-width="1.4" />
<text x="260" y="25" text-anchor="middle" font-size="12" font-weight="800" font-family="Plus Jakarta Sans, sans-serif" class="ds-ink">Fixed-Axis Rigid Body Rotation: Element m<tspan dy="2" font-size="8.5">i</tspan><tspan dy="-2"> Tracing Radius r</tspan><tspan dy="2" font-size="8.5">i</tspan></text>
<path d="M 110 92 Q 175 68 258 96 Q 326 122 308 176 Q 288 226 190 220 Q 94 212 86 154 Q 80 112 110 92 Z" class="ds-wedge" fill-opacity="0.35" stroke-width="1.8" />
<line x1="172" y1="244" x2="172" y2="42" class="ds-ink-s" stroke-width="2" marker-end="url(#deriv-ch6-ke-arrow-axis)" />
<text x="172" y="37" text-anchor="middle" font-size="11" font-weight="800" class="ds-ink">z-axis</text>
<path d="M 150 56 C 150 64, 194 64, 194 56" fill="none" class="ds-indigo-s" stroke-width="2" marker-end="url(#deriv-ch6-ke-arrow-r)" />
<text x="206" y="60" font-size="11.5" font-weight="800" font-style="italic" class="ds-indigo-f">ω, α</text>
<ellipse cx="172" cy="146" rx="108" ry="28" fill="none" class="ds-sky-s" stroke-width="1.6" stroke-dasharray="4 3" />
<polyline points="172,136 182,136 182,146" fill="none" class="ds-axis" stroke-width="1.3" />
<line x1="172" y1="146" x2="275" y2="146" class="ds-sky-s" stroke-width="2.4" marker-end="url(#deriv-ch6-ke-arrow-r)" />
<line x1="280" y1="146" x2="248" y2="104" class="ds-emerald-s" stroke-width="2.5" marker-end="url(#deriv-ch6-ke-arrow-v)" />
<line x1="280" y1="146" x2="310" y2="186" class="ds-rose-s" stroke-width="2.4" marker-end="url(#deriv-ch6-ke-arrow-f)" />
<circle cx="172" cy="146" r="3.5" class="ds-ink" />
<circle cx="280" cy="146" r="5" class="ds-amber-f" />
<text x="163" y="159" text-anchor="end" font-size="11" font-weight="800" class="ds-ink">O</text>
<text x="226" y="139" text-anchor="middle" font-size="11.5" font-weight="800" class="ds-sky-f ds-label">r<tspan dy="2" font-size="8.5">i</tspan></text>
<text x="292" y="148" font-size="11.5" font-weight="800" class="ds-ink ds-label">m<tspan dy="2" font-size="8.5">i</tspan></text>
<text x="256" y="80" text-anchor="middle" font-size="11" font-weight="800" class="ds-emerald-f ds-label">v<tspan dy="2" font-size="8">i</tspan><tspan dy="-2"> = r</tspan><tspan dy="2" font-size="8">i</tspan><tspan dy="-2">ω (⊥ r</tspan><tspan dy="2" font-size="8">i</tspan><tspan dy="-2">)</tspan></text>
<text x="316" y="192" text-anchor="start" font-size="11" font-weight="800" class="ds-rose-f ds-label">F<tspan dy="2" font-size="8">ti</tspan></text>
<rect x="344" y="72" width="156" height="96" rx="10" class="ds-panel" stroke-width="1.2" />
<text x="422" y="92" text-anchor="middle" font-size="10.5" font-weight="800" class="ds-indigo-f">Particle i Relations</text>
<text x="356" y="114" font-size="10.5" font-weight="700" class="ds-ink">• v<tspan dy="2" font-size="7.5">i</tspan><tspan dy="-2"> = r</tspan><tspan dy="2" font-size="7.5">i</tspan><tspan dy="-2"> ω</tspan></text>
<text x="356" y="133" font-size="10.5" font-weight="700" class="ds-ink">• K<tspan dy="2" font-size="7.5">i</tspan><tspan dy="-2"> = ½ m</tspan><tspan dy="2" font-size="7.5">i</tspan><tspan dy="-2"> r</tspan><tspan dy="2" font-size="7.5">i</tspan><tspan dy="-4" font-size="7.5">2</tspan><tspan dy="2"> ω²</tspan></text>
<text x="356" y="153" font-size="10.5" font-weight="700" class="ds-ink">• τ<tspan dy="2" font-size="7.5">i</tspan><tspan dy="-2"> = r</tspan><tspan dy="2" font-size="7.5">i</tspan><tspan dy="-2"> F</tspan><tspan dy="2" font-size="7.5">ti</tspan><tspan dy="-2"> = m</tspan><tspan dy="2" font-size="7.5">i</tspan><tspan dy="-2"> r</tspan><tspan dy="2" font-size="7.5">i</tspan><tspan dy="-4" font-size="7.5">2</tspan><tspan dy="2"> α</tspan></text>
<text x="422" y="206" text-anchor="middle" font-size="10.5" font-weight="800" class="ds-sky-f">Sum over i: I = Σ m<tspan dy="2" font-size="8">i</tspan><tspan dy="-2"> r</tspan><tspan dy="2" font-size="8">i</tspan><tspan dy="-4" font-size="8">2</tspan></text>
</svg>
</div>
<h4 class="flux-deriv-subhead">Part A: Rotational Kinetic Energy ($K_{\\text{rot}} = \\tfrac{1}{2}I\\omega^2$)</h4>
<ol class="flux-deriv-steps">
<li><strong>Relate linear speed of the $i^{\\text{th}}$ particle to common angular speed $\\omega$:</strong> A particle of mass $m_i$ at perpendicular distance $r_i$ from the fixed axis traces a circle of radius $r_i$ with linear speed:
$$v_i = r_i\\,\\omega$$</li>
<li><strong>Write kinetic energy of the $i^{\\text{th}}$ particle:</strong>
$$K_i = \\frac{1}{2}m_i v_i^2 = \\frac{1}{2}m_i(r_i\\omega)^2 = \\frac{1}{2}m_i r_i^2\\omega^2$$</li>
<li><strong>Sum over all $N$ particles in the rigid body</strong> <span class="flux-deriv-note">(factoring out common $\\frac{1}{2}\\omega^2$ since every particle shares the same $\\omega$):</span>
$$K_{\\text{rot}} = \\sum_{i=1}^N K_i = \\frac{1}{2}\\left(\\sum_{i=1}^N m_i r_i^2\\right)\\omega^2$$</li>
<li><strong>Substitute Moment of Inertia $I = \\sum_{i=1}^N m_i r_i^2$:</strong>
$$K_{\\text{rot}} = \\frac{1}{2}I\\,\\omega^2$$</li>
</ol>
<h4 class="flux-deriv-subhead">Part B: Rigid-Body Rotational Equation ($\\tau = I\\alpha$)</h4>
<ol class="flux-deriv-steps">
<li><strong>Tangential acceleration &amp; force on particle $m_i$:</strong> For angular acceleration $\\alpha$, tangential acceleration is $a_{ti} = r_i\\alpha$, requiring tangential force:
$$F_{ti} = m_i a_{ti} = m_i r_i\\,\\alpha$$</li>
<li><strong>Axial torque on particle $m_i$:</strong> Since $F_{ti} \\perp r_i$ ($\sin 90^\\circ = 1$):
$$\\tau_i = r_i F_{ti} = r_i(m_i r_i\\alpha) = m_i r_i^2\\,\\alpha$$</li>
<li><strong>Sum over all $N$ particles</strong> <span class="flux-deriv-note">(factoring out common angular acceleration $\\alpha$):</span>
$$\\tau = \\sum_{i=1}^N \\tau_i = \\left(\\sum_{i=1}^N m_i r_i^2\\right)\\alpha = I\\,\\alpha$$</li>
</ol>
</div>
</details>

### 3. Complete Linear vs. Rotational Translation Analogy Table
| Linear / Translational Motion | Fixed-Axis Rotational Motion | Bridging Relation ($r_\\perp$ radius) |
| :--- | :--- | :--- |
| Linear position **$x$** ($\\text{m}$) | Angular position **$\\theta$** ($\\text{rad}$) | $s = r\\theta$ |
| Linear velocity **$v = dx/dt$** | Angular velocity **$\\omega = d\\theta/dt$** | $v = r\\omega$ |
| Linear acceleration **$a = dv/dt$** | Angular acceleration **$\\alpha = d\\omega/dt$** | $a_t = r\\alpha$ (tangential) |
| Mass **$m$** ($\\text{kg}$) | Moment of Inertia **$I = \\sum m_i r_i^2$** ($\\text{kg m}^2$) | Geometry dependent |
| Linear force **$F = ma$** ($\\text{N}$) | External torque **$\\tau = I\\alpha$** ($\\text{N m}$) | $\\vec{\\tau} = \\vec{r}\\times\\vec{F}$ |
| Linear momentum **$p = mv$** | Angular momentum **$L = I\\omega$** | $\\vec{L} = \\vec{r}\\times\\vec{p}$ |
| Kinetic energy **$K = \\frac{1}{2}mv^2 = \\frac{p^2}{2m}$** | Rotational KE **$K_{\\text{rot}} = \\frac{1}{2}I\\omega^2 = \\frac{L^2}{2I}$** | — |
| Work **$W = \\int F\\,dx$** & Power **$P = Fv$** | Work **$W = \\int \\tau\\,d\\theta$** & Power **$P = \\tau\\omega$** | — |

**Board Tip:** Always convert angular speed given in **$\\text{rpm}$** (revolutions per minute) into SI **$\\text{rad s}^{-1}$** FIRST using **$\\omega = \\dfrac{2\\pi \\times \\text{rpm}}{60}$** before plugging numbers into $\\tau = I\\alpha$, $P = \\tau\\omega$, or $K_{\\text{rot}} = \\frac{1}{2}I\\omega^2$!
[\/DERIVATION]

[RESULT]
$$\\omega = \\omega_0 + \\alpha t \\qquad \\theta = \\omega_0 t + \\frac{1}{2}\\alpha t^2 \\qquad \\omega^2 = \\omega_0^2 + 2\\alpha\\theta$$
$$\\tau = I\\alpha \\qquad W = \\tau\\theta \\qquad P = \\tau\\omega \\qquad K_{\\text{rot}} = \\frac{1}{2}I\\omega^2 = \\frac{L^2}{2I}$$
[\/RESULT]
    `,
  },

  /* ==========================================================================
     2. WORKED NCERT EXAMPLES & EXERCISES (6 Rationalised Numerical Problems)
     ========================================================================== */
  {
    id: 'xi-6-ex-1',
    classLevel: 'XI',
    chapterNum: 6,
    category: 'examples',
    title: 'NCERT Example 6.1: Centre of Mass of Three Particles at Vertices of an Equilateral Triangle',
    sourceBadge: 'NCERT Example 6.1',
    pyqTag: 'NCERT Solved Example • Discrete System COM',
    content: `
[STATEMENT]
Find the **centre of mass** of three particles at the vertices of an equilateral triangle of side length **$a = 0.5\\text{ m}$**. The masses of the particles are **$m_1 = 100\\text{ g}$**, **$m_2 = 150\\text{ g}$**, and **$m_3 = 200\\text{ g}$**.
[\/STATEMENT]

[DERIVATION]
1. **Place coordinate axes cleanly on the triangle:**
   Put $m_1 = 100\\text{ g}$ at the origin $O(0, 0)$, put $m_2 = 150\\text{ g}$ along the $+x$-axis at $(0.5, 0)$, and place $m_3 = 200\\text{ g}$ at the apex $(0.5\\cos 60^\\circ, \\; 0.5\\sin 60^\\circ)$:
   $$(x_1, y_1) = (0, 0), \\qquad (x_2, y_2) = (0.5, 0), \\qquad (x_3, y_3) = \\left(0.25, \\; \\frac{\\sqrt{3}}{4}\\right)$$
   Total mass: $M = 100 + 150 + 200 = \\mathbf{450\\text{ g}}$.

2. **Compute $X_{\\text{cm}}$ and $Y_{\\text{cm}}$:**
   $$X_{\\text{cm}} = \\frac{m_1 x_1 + m_2 x_2 + m_3 x_3}{M} = \\frac{100(0) + 150(0.5) + 200(0.25)}{450} = \\frac{75 + 50}{450} = \\frac{125}{450} = \\mathbf{\\frac{5}{18}\\text{ m}}$$
   $$Y_{\\text{cm}} = \\frac{m_1 y_1 + m_2 y_2 + m_3 y_3}{M} = \\frac{100(0) + 150(0) + 200\\left(\\frac{\\sqrt{3}}{4}\\right)}{450} = \\frac{50\\sqrt{3}}{450} = \\frac{\\sqrt{3}}{9} = \\mathbf{\\frac{1}{3\\sqrt{3}}\\text{ m}}$$
[\/DERIVATION]

[RESULT]
$$(X_{\\text{cm}}, \\, Y_{\\text{cm}}) = \\mathbf{\\left(\\frac{5}{18}\\text{ m}, \\; \\frac{1}{3\\sqrt{3}}\\text{ m}\\right) \\approx (0.278\\text{ m}, \\; 0.192\\text{ m})}$$
*(Shifted toward the heaviest $200\\text{ g}$ apex above the triangle centroid.)*
[\/RESULT]
    `,
  },
  {
    id: 'xi-6-ex-2',
    classLevel: 'XI',
    chapterNum: 6,
    category: 'examples',
    title: 'NCERT Example 6.3: Centre of Mass of a Uniform L-Shaped Lamina',
    sourceBadge: 'NCERT Example 6.3',
    pyqTag: 'NCERT Solved Example • Composite Lamina Symmetry',
    content: `
[STATEMENT]
Find the **centre of mass** of a uniform **L-shaped lamina** (thin flat plate) of dimensions $2\\text{ m}\\times 2\\text{ m}$ outer arms and $1\\text{ m}$ arm thickness, with total mass **$3\\text{ kg}$**.
[\/STATEMENT]

[DERIVATION]
1. **Decompose into Three Identical Unit Squares ($1\\text{ m}\\times 1\\text{ m}$ each):**
   Since the lamina is uniform and has total area $3\\text{ m}^2$ and total mass $3\\text{ kg}$, each square has mass **$m = 1\\text{ kg}$**, with its own COM at its geometric centre:
   * Bottom-left square $C_1$: $(0.5\\text{ m}, \\; 0.5\\text{ m})$, mass $1\\text{ kg}$
   * Bottom-right square $C_2$: $(1.5\\text{ m}, \\; 0.5\\text{ m})$, mass $1\\text{ kg}$
   * Top-left square $C_3$: $(0.5\\text{ m}, \\; 1.5\\text{ m})$, mass $1\\text{ kg}$

2. **Compute Composite COM Coordinates:**
   $$X_{\\text{cm}} = \\frac{1(0.5) + 1(1.5) + 1(0.5)}{1 + 1 + 1} = \\frac{2.5}{3} = \\mathbf{\\frac{5}{6}\\text{ m}}$$
   $$Y_{\\text{cm}} = \\frac{1(0.5) + 1(0.5) + 1(1.5)}{1 + 1 + 1} = \\frac{2.5}{3} = \\mathbf{\\frac{5}{6}\\text{ m}}$$

3. **Symmetry Check:** Since $X_{\\text{cm}} = Y_{\\text{cm}}$, the COM lies strictly along the diagonal line of symmetry $y = x$ at $\\left(\\frac{5}{6}\\text{ m}, \\frac{5}{6}\\text{ m}\\right)$!
[\/DERIVATION]

[RESULT]
$$(X_{\\text{cm}}, \\, Y_{\\text{cm}}) = \\mathbf{\\left(\\frac{5}{6}\\text{ m}, \\; \\frac{5}{6}\\text{ m}\\right)} \\qquad (\\text{Lies on line of symmetry } y = x)$$
[\/RESULT]
    `,
  },
  {
    id: 'xi-6-ex-3',
    classLevel: 'XI',
    chapterNum: 6,
    category: 'examples',
    title: 'NCERT Example 6.5: Finding 3D Torque of a Force via Cross-Product Determinant',
    sourceBadge: 'NCERT Example 6.5',
    pyqTag: 'NCERT Solved Example • Torque Cross Product',
    content: `
[STATEMENT]
Find the **torque** of a force **$\\vec{F} = (7\\hat{i} + 3\\hat{j} - 5\\hat{k})\\text{ N}$** about the origin acting on a particle whose position vector is **$\\vec{r} = (\\hat{i} - \\hat{j} + \\hat{k})\\text{ m}$**.
[\/STATEMENT]

[DERIVATION]
Apply the definition $\\vec{\\tau} = \\vec{r} \\times \\vec{F}$ with $(r_x, r_y, r_z) = (1, -1, 1)$ and $(F_x, F_y, F_z) = (7, 3, -5)$:
$$\\vec{\\tau} = \\begin{vmatrix} \\hat{i} & \\hat{j} & \\hat{k} \\\\ 1 & -1 & 1 \\\\ 7 & 3 & -5 \\end{vmatrix}$$
Expand carefully along the first row (paying strict attention to the minus sign on the $\\hat{j}$ cofactor!):
* **$\\hat{i}$ component:** $(-1)(-5) - (1)(3) = 5 - 3 = \\mathbf{+2}$
* **$-\\hat{j}$ component:** $-[(1)(-5) - (1)(7)] = -[-5 - 7] = \\mathbf{+12}$
* **$\\hat{k}$ component:** $(1)(3) - (-1)(7) = 3 + 7 = \\mathbf{+10}$

Combining all components yields:
$$\\vec{\\tau} = \\mathbf{2\\hat{i} + 12\\hat{j} + 10\\hat{k}\\text{ N}\\cdot\\text{m}}$$
[\/DERIVATION]

[RESULT]
$$\\vec{\\tau} = \\mathbf{(2\\hat{i} + 12\\hat{j} + 10\\hat{k})\\text{ N}\\cdot\\text{m}} \\qquad |\\vec{\\tau}| = \\sqrt{2^2 + 12^2 + 10^2} = \\sqrt{248} \\approx 15.75\\text{ N}\\cdot\\text{m}$$
[\/RESULT]
    `,
  },
  {
    id: 'xi-6-ex-4',
    classLevel: 'XI',
    chapterNum: 6,
    category: 'examples',
    title: 'NCERT Example 6.8: Rigid Metal Bar Equilibrium Supported on Two Knife-Edges',
    sourceBadge: 'NCERT Example 6.8',
    pyqTag: 'NCERT Solved Example • Rigid Body Equilibrium',
    content: `
[STATEMENT]
A uniform metal bar of length **$70\\text{ cm}$** and mass **$4.0\\text{ kg}$** rests symmetrically on two knife-edges placed **$10\\text{ cm}$** from each end. A **$6.0\\text{ kg}$** weight is suspended at **$30\\text{ cm}$** from one end. Calculate the **normal reactions $R_1$ and $R_2$** exerted by the two knife-edges ($g = 9.8\\text{ m s}^{-2}$).
[\/STATEMENT]

[DERIVATION]
1. **Mark coordinates along the $0.70\\text{ m}$ bar from left end $A(x = 0)$:**
   * Knife-edge $K_1$: $x = 10\\text{ cm} = 0.10\\text{ m}$ (upward reaction $R_1$).
   * Knife-edge $K_2$: $x = 60\\text{ cm} = 0.60\\text{ m}$ (upward reaction $R_2$).
   * Suspended load $W_L = 6.0 \\times 9.8 = 58.8\\text{ N}$ at $x = 30\\text{ cm} = 0.30\\text{ m}$.
   * Weight of uniform bar $W_b = 4.0 \\times 9.8 = 39.2\\text{ N}$ at midpoint $G(x = 35\\text{ cm} = 0.35\\text{ m})$.

2. **Condition 1 — Translational Equilibrium ($\\sum F_y = 0$):**
   $$R_1 + R_2 = W_L + W_b = 58.8 + 39.2 = \\mathbf{98.0\\text{ N}}$$

3. **Condition 2 — Rotational Equilibrium about Knife-Edge $K_1$ ($\\sum \\tau_{K_1} = 0$):**
   Notice taking moments about $K_1$ eliminates $R_1$ cleanly!
   * Clockwise torque of $W_L$ (arm $0.30 - 0.10 = 0.20\\text{ m}$): $58.8 \\times 0.20 = 11.76\\text{ N}\\cdot\\text{m}$.
   * Clockwise torque of $W_b$ (arm $0.35 - 0.10 = 0.25\\text{ m}$): $39.2 \\times 0.25 = 9.80\\text{ N}\\cdot\\text{m}$.
   * Anticlockwise torque of $R_2$ (arm $0.60 - 0.10 = 0.50\\text{ m}$): $R_2 \\times 0.50$.
   Equating CCW and CW torques:
   $$0.50\\,R_2 = 11.76 + 9.80 = 21.56 \\implies R_2 = \\frac{21.56}{0.50} = \\mathbf{43.12\\text{ N}}$$

4. **Solve for $R_1$:**
   $$R_1 = 98.0 - 43.12 = \\mathbf{54.88\\text{ N}}$$
[\/DERIVATION]

[RESULT]
$$\\mathbf{R_1 = 54.88\\text{ N}} \\; (\\text{nearer load}) \\qquad \\mathbf{R_2 = 43.12\\text{ N}} \\; (\\text{farther edge})$$
[\/RESULT]
    `,
  },
  {
    id: 'xi-6-exc-1',
    classLevel: 'XI',
    chapterNum: 6,
    category: 'exercises',
    title: 'NCERT Exercise: Cord Wound Around Hollow Cylinder — Fixed-Axis Torque & Rope Acceleration',
    sourceBadge: 'NCERT Exercise 6.7',
    pyqTag: 'NCERT Exercise • Fixed-Axis τ = Iα',
    content: `
[STATEMENT]
A rope of negligible mass is wound round a **hollow cylinder** of mass **$M = 3.0\\text{ kg}$** and radius **$R = 40\\text{ cm}$** mounted cleanly about its fixed horizontal symmetry axis. What is the **angular acceleration ($\\alpha$)** of the cylinder if the rope is pulled with a constant tangential force **$F = 30\\text{ N}$**? Also find the **linear acceleration ($a$)** of the rope (assuming no slipping).
[\/STATEMENT]

[DERIVATION]
1. **Moment of Inertia of the Hollow Cylinder about its Axis:**
   Convert radius to SI: $R = 40\\text{ cm} = 0.40\\text{ m}$. From Table 6.1, all mass sits at rim distance $R$:
   $$I = M R^2 = 3.0 \\times (0.40)^2 = 3.0 \\times 0.16 = \\mathbf{0.48\\text{ kg}\\cdot\\text{m}^2}$$

2. **Tangential Torque & Angular Acceleration ($\\tau = I\\alpha$):**
   $$\\tau = F\\,R = 30 \\times 0.40 = \\mathbf{12.0\\text{ N}\\cdot\\text{m}}$$
   $$\\alpha = \\frac{\\tau}{I} = \\frac{12.0}{0.48} = \\mathbf{25\\text{ rad s}^{-2}}$$

3. **Linear Acceleration of the Unwinding Rope ($a = \\alpha R$):**
   $$a = \\alpha\\,R = 25 \\times 0.40 = \\mathbf{10\\text{ m s}^{-2}}$$
[\/DERIVATION]

[RESULT]
* **Angular Acceleration ($\\alpha$):** $\\mathbf{25\\text{ rad s}^{-2}}$
* **Linear Rope Acceleration ($a$):** $\\mathbf{10\\text{ m s}^{-2}}$
[\/RESULT]
    `,
  },
  {
    id: 'xi-6-exc-2',
    classLevel: 'XI',
    chapterNum: 6,
    category: 'exercises',
    title: 'NCERT Exercise: Child on a Rotating Turntable — Conservation of Angular Momentum & KE Ratio',
    sourceBadge: 'NCERT Exercise 6.8',
    pyqTag: 'NCERT Exercise • Angular Momentum Conservation',
    content: `
[STATEMENT]
A child stands at the centre of a freely spinning turntable with outstretched arms. The turntable rotates with an angular speed of **$40\\text{ rev/min}$**. Next, the child folds hands back and reduces the system's moment of inertia to **$\\frac{2}{5}$ times** its initial value.
1. How fast does the turntable now rotate ($\\omega_f$)?
2. Prove that the child's **new rotational kinetic energy** exceeds the initial kinetic energy (compute exact ratio $K_f / K_i$) and explain where the extra energy originates.
[\/STATEMENT]

[DERIVATION]
1. **Conserve Angular Momentum ($\\tau_{\\text{ext}} = 0 \\implies L = I\\omega = \\text{const}$):**
   Since friction at the turntable axle is negligible, there is **zero external vertical torque**:
   $$I_i\\,\\omega_i = I_f\\,\\omega_f \\implies \\omega_f = \\left(\\frac{I_i}{I_f}\\right)\\omega_i = \\left(\\frac{5}{2}\\right) \\times 40 = \\mathbf{100\\text{ rev/min}}$$

2. **Compute Ratio of Kinetic Energies ($K_{\\text{rot}} = \\frac{1}{2}I\\omega^2 = \\frac{L^2}{2I}$):**
   Since $L_f = L_i = L$:
   $$\\frac{K_f}{K_i} = \\frac{L^2 / (2I_f)}{L^2 / (2I_i)} = \\frac{I_i}{I_f} = \\frac{5}{2} = \\mathbf{2.5}$$

3. **Origin of the Extra Kinetic Energy ($K_f = 2.5 K_i$):**
   Pulling rotating masses inward requires overcoming the outward centrifugal tendency. The child performs **positive internal muscular work ($W_{\\text{int}} > 0$)** using biochemical energy inside the body, converting chemical energy into the extra rotational kinetic energy!
[\/DERIVATION]

[RESULT]
* **New Angular Speed:** $\\mathbf{100\\text{ rev/min}}$ | **KE Ratio ($K_f / K_i$):** $\\mathbf{2.5}$ (supplied by internal muscular work)
[\/RESULT]
    `,
  },

  /* ==========================================================================
     3. COMPETENCY-BASED QUESTIONS (CBQ & JEE/NEET Foundation — 10 Cards)
     ========================================================================== */
  {
    id: 'xi-6-cbq-1',
    classLevel: 'XI',
    chapterNum: 6,
    category: 'competitive',
    title: 'CBQ 1 (Assertion–Reason): Translational Equilibrium vs. Couple & Spin-Up KE Gain',
    sourceBadge: 'CBSE Assertion–Reason (Rationalised)',
    pyqTag: 'CBQ • Equilibrium & Angular Momentum Traps',
    content: `
For **Parts A and B**, select the correct option:
**(a)** Both A and R true, R explains A; **(b)** Both true, R does NOT explain A; **(c)** A true, R false; **(d)** A false, R true.

* **Part A:**
  * **Assertion (A):** A rigid body in translational equilibrium ($\\sum \\vec{F}_i = \\vec{0}$) is necessarily in complete mechanical equilibrium.
  * **Reason (R):** Two equal and opposite forces acting along different parallel lines constitute a couple with zero net force yet non-zero torque.

* **Part B:**
  * **Assertion (A):** When an ice skater pulls her outstretched arms close to her torso, her angular momentum stays constant while her rotational kinetic energy increases.
  * **Reason (R):** Because external torque is zero, $L = I\\omega$ stays constant while $K_{\\text{rot}} = \\dfrac{L^2}{2I}$ increases inversely as $I$ decreases.

<details class="mt-3 p-3 rounded-xl bg-slate-100 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 cursor-pointer">
  <summary class="font-bold text-indigo-700 dark:text-cyan-400">Show Step-by-Step Solution & Answer</summary>
  <div class="mt-2 space-y-2 text-sm">
    <ul>
      <li><strong>Part A — Option (d) [A is False, R is True]:</strong> Complete equilibrium demands BOTH $\\sum\\vec{F} = \\vec{0}$ AND $\\sum\\vec{\\tau} = \\vec{0}$. A couple satisfies $\\sum\\vec{F} = \\vec{0}$ yet creates pure angular acceleration ($\\tau = F\\cdot d \\ne 0$).</li>
      <li><strong>Part B — Option (a) [Both True, R explains A]:</strong> With $\\tau_{\\text{ext}} = 0$, $L$ is locked constant, so shrinking $I$ forces $K_{\\text{rot}} = \\frac{L^2}{2I}$ upward via internal muscular work pulling mass inward.</li>
    </ul>
  </div>
</details>
    `,
  },
  {
    id: 'xi-6-cbq-2',
    classLevel: 'XI',
    chapterNum: 6,
    category: 'competitive',
    title: 'CBQ 2 (Case-Study): Balanced Tower Crane & Electric Flywheel Braking',
    sourceBadge: 'CBSE Case-Study (4 Marks)',
    pyqTag: 'CBQ • Principle of Moments & Flywheel Power',
    content: `
An engineering site operates a horizontal tower crane jib pivoted at mast $O$, plus a solid disc motor flywheel ($M = 20\\text{ kg}$, $R = 0.50\\text{ m}$, $I = \\frac{1}{2}MR^2$):
1. A load of **$1.5\\text{ kN}$** hangs **$12\\text{ m}$** right of mast $O$. At what distance left of $O$ must a **$4.5\\text{ kN}$** concrete counterweight sit to achieve rotational balance ($\\sum\\tau = 0$)?
2. Convert the flywheel's motor speed of **$600\\text{ rpm}$** into SI $\\text{rad s}^{-1}$.
3. Compute the constant braking torque needed to bring this flywheel cleanly to rest in **$10\\text{ s}$**.
4. Compute the instantaneous mechanical braking power at the moment braking starts.

<details class="mt-3 p-3 rounded-xl bg-slate-100 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 cursor-pointer">
  <summary class="font-bold text-indigo-700 dark:text-cyan-400">Show Step-by-Step Solution & Answer</summary>
  <div class="mt-2 space-y-2 text-sm">
    <ol>
      <li><strong>Principle of Moments:</strong> $F_1 d_1 = F_2 d_2 \\implies 4.5 \\times d_1 = 1.5 \\times 12 \\implies d_1 = \\frac{18}{4.5} = \\mathbf{4.0\\text{ m}}$.</li>
      <li><strong>SI Angular Speed:</strong> $\\omega_0 = \\frac{2\\pi \\times 600}{60} = \\mathbf{20\\pi \\approx 62.83\\text{ rad s}^{-1}}$.</li>
      <li><strong>Braking Torque:</strong> $I = \\frac{1}{2}(20)(0.50)^2 = 2.5\\text{ kg m}^2$. $\\alpha = \\frac{0 - 20\\pi}{10} = -2\\pi\\text{ rad s}^{-2}$. Magnitude $\\tau = I|\\alpha| = 2.5 \\times 2\\pi = \\mathbf{5\\pi \\approx 15.71\\text{ N}\\cdot\\text{m}}$.</li>
      <li><strong>Initial Braking Power ($P = \\tau\\omega_0$):</strong> $P = (5\\pi)(20\\pi) = 100\\pi^2 \\approx \\mathbf{987\\text{ W}}$.</li>
    </ol>
  </div>
</details>
    `,
  },
  {
    id: 'xi-6-cbq-3',
    classLevel: 'XI',
    chapterNum: 6,
    category: 'competitive',
    title: 'CBQ 3: Exploding Projectile Shell at Apex — Landing Coordinate of Second Half',
    sourceBadge: 'JEE / NEET Signature COM Problem',
    pyqTag: 'CBQ • Exploding Projectile COM',
    content: `
A shell of mass $M$ is fired from the origin $O$ at angle $45^\\circ$ such that its horizontal range on level ground is **$R$**. Right at the highest point of its trajectory ($x = R/2$), an internal fuse explodes it into **two equal fragments** ($M/2$ each). One fragment loses all horizontal velocity and falls **vertically straight down** to land at $x_1 = R/2$. Where does the **second fragment** strike the ground?

<details class="mt-3 p-3 rounded-xl bg-slate-100 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 cursor-pointer">
  <summary class="font-bold text-indigo-700 dark:text-cyan-400">Show Step-by-Step Solution & Answer</summary>
  <div class="mt-2 space-y-2 text-sm">
    <p>Explosion consists solely of internal forces, so $\\vec{F}_{\\text{ext}} = M\\vec{g}$ stays unchanged and both halves hit the ground simultaneously while the **COM still lands at $X_{\\text{cm}} = R$**!</p>
    $$X_{\\text{cm}} = \\frac{(M/2)\\,x_1 + (M/2)\\,x_2}{M} = \\frac{x_1 + x_2}{2} = R$$
    <p>Substitute $x_1 = R/2$:</p>
    $$\\frac{(R/2) + x_2}{2} = R \\implies x_2 = 2R - \\frac{R}{2} = \\mathbf{\\frac{3R}{2}} \\; (\\text{from launch } O)$$
  </div>
</details>
    `,
  },
  {
    id: 'xi-6-cbq-4',
    classLevel: 'XI',
    chapterNum: 6,
    category: 'competitive',
    title: 'CBQ 4: Centre of Mass Shift After Cutting a Circular Cavity from a Disc',
    sourceBadge: 'JEE / NEET Negative-Mass Trick',
    pyqTag: 'CBQ • Cavity / Cut-Out Disc COM',
    content: `
From a uniform circular metal disc of radius **$R$** centered at origin $(0, 0)$, a smaller circular hole of radius **$R/2$** is punched out cleanly tangent to the right edge so the hole's centre sits at **$(+R/2, 0)$**. Find the new **centre of mass** of the remaining crescent-shaped disc.

<details class="mt-3 p-3 rounded-xl bg-slate-100 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 cursor-pointer">
  <summary class="font-bold text-indigo-700 dark:text-cyan-400">Show Step-by-Step Solution & Answer</summary>
  <div class="mt-2 space-y-2 text-sm">
    <p>Using the **Negative-Mass Superposition Principle** (uniform area density $\\sigma$):</p>
    <ul>
      <li>Full original disc: mass $M_1 = \\sigma\\pi R^2 = M$, COM at $x_1 = 0$.</li>
      <li>Cut-out cavity (negative mass): radius $R/2 \\implies M_{\\text{hole}} = -\\sigma\\pi (R/2)^2 = -\\frac{M}{4}$, centered at $x_2 = +\\frac{R}{2}$.</li>
    </ul>
    $$X_{\\text{cm}} = \\frac{M(0) + (-M/4)(R/2)}{M - M/4} = \\frac{-MR/8}{3M/4} = \\mathbf{-\\frac{R}{6}}$$
    <p>The COM shifts by **$\\mathbf{R/6}$ directly away from the punched hole**.</p>
  </div>
</details>
    `,
  },
  {
    id: 'xi-6-cbq-5',
    classLevel: 'XI',
    chapterNum: 6,
    category: 'competitive',
    title: 'CBQ 5: Zero-Shift COM — Two People Swapping Ends on a Frictionless Boat',
    sourceBadge: 'JEE / NEET Conservation Classic',
    pyqTag: 'CBQ • Zero External Force ΔX_cm = 0',
    content: `
Two people of masses **$m_1 = 40\\text{ kg}$** (left end) and **$m_2 = 60\\text{ kg}$** (right end) stand at opposite ends of a uniform boat of length **$L = 4.0\\text{ m}$** and mass **$M_b = 100\\text{ kg}$** floating at rest on still, frictionless water. Both people walk along the boat and **swap places**. Calculate the **distance and direction** the boat shifts across the water.

<details class="mt-3 p-3 rounded-xl bg-slate-100 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 cursor-pointer">
  <summary class="font-bold text-indigo-700 dark:text-cyan-400">Show Step-by-Step Solution & Answer</summary>
  <div class="mt-2 space-y-2 text-sm">
    <p>Because water is frictionless ($F_{\\text{ext},x} = 0$) and the system starts from rest, total system COM cannot move ($\\Delta X_{\\text{cm}} = 0$). Let the boat shift rightward by $\\Delta x_b$:</p>
    <ul>
      <li>$40\\text{ kg}$ person walks $+4.0\\text{ m}$ relative to boat $\\implies \\Delta x_1 = +4.0 + \\Delta x_b$.</li>
      <li>$60\\text{ kg}$ person walks $-4.0\\text{ m}$ relative to boat $\\implies \\Delta x_2 = -4.0 + \\Delta x_b$.</li>
    </ul>
    $$m_1(4.0 + \\Delta x_b) + m_2(-4.0 + \\Delta x_b) + M_b\\,\\Delta x_b = 0$$
    $$40(4.0) + 60(-4.0) + (40 + 60 + 100)\\Delta x_b = 0 \\implies 160 - 240 + 200\\,\\Delta x_b = 0 \\implies \\Delta x_b = \\mathbf{+0.40\\text{ m}}$$
    <p>The boat shifts **$\\mathbf{0.40\\text{ m}}$ toward the right** (toward the side initially occupied by the heavier $60\\text{ kg}$ person) so total system COM stays fixed!</p>
  </div>
</details>
    `,
  },
  {
    id: 'xi-6-cbq-6',
    classLevel: 'XI',
    chapterNum: 6,
    category: 'competitive',
    title: 'CBQ 6: SI Unit Distinction & Planck’s Constant Dimensional Twin',
    sourceBadge: 'CBSE / NEET Conceptual Trap',
    pyqTag: 'CBQ • Dimensions [ML²T⁻²] vs [ML²T⁻¹]',
    content: `
Examine the rotational vs. quantum mechanical pairs below:
1. Why is Torque expressed in **$\\text{N}\\cdot\\text{m}$** rather than **joules ($\\text{J}$)**, even though both share dimensions $[M^1 L^2 T^{-2}]$?
2. Which fundamental physical constant shares the exact same dimensions $[M^1 L^2 T^{-1}]$ and SI units ($\\text{J}\\cdot\\text{s}$) as **Angular Momentum ($L$)**?
   * **(a)** Boltzmann Constant $k_B$ &nbsp; **(b)** Planck's Constant $h$ &nbsp; **(c)** Universal Gas Constant $R$ &nbsp; **(d)** Stefan Constant $\\sigma$

<details class="mt-3 p-3 rounded-xl bg-slate-100 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 cursor-pointer">
  <summary class="font-bold text-indigo-700 dark:text-cyan-400">Show Step-by-Step Solution & Answer</summary>
  <div class="mt-2 space-y-2 text-sm">
    <ol>
      <li><strong>Work vs. Torque:</strong> Work ($W = \\vec{F}\\cdot\\vec{d}$) is a **scalar energy transfer** defined via dot product ($1\\text{ N}\\cdot\\text{m}$ parallel = $1\\text{ J}$). Torque ($\\vec{\\tau} = \\vec{r}\\times\\vec{F}$) is an **axial vector turning moment** ($\\vec{r} \\perp \\vec{F}$); naming it $\\text{N}\\cdot\\text{m}$ prevents confusing a twisting couple with thermal/mechanical energy!</li>
      <li><strong>Dimensional Twin:</strong> From $E = h\\nu \\implies h = \\frac{E}{\\nu} = \\frac{[ML^2T^{-2}]}{[T^{-1}]} = \\mathbf{[M^1 L^2 T^{-1}]}$ — matching Angular Momentum ($L = r p = [L][MLT^{-1}] = [M^1 L^2 T^{-1}]$). <strong>Correct Option: (b) Planck's Constant $h$.</strong></li>
    </ol>
  </div>
</details>
    `,
  },
  {
    id: 'xi-6-cbq-7',
    classLevel: 'XI',
    chapterNum: 6,
    category: 'competitive',
    title: 'CBQ 7: Equal Angular Momentum KE Ratio — Thin Ring vs. Solid Disc',
    sourceBadge: 'NEET / JEE Rotational Ratio Trap',
    pyqTag: 'CBQ • K_rot = L² / 2I Ratio',
    content: `
A uniform thin circular ring ($I_{\\text{ring}} = MR^2$) and a uniform circular disc ($I_{\\text{disc}} = \\frac{1}{2}MR^2$) of **identical mass $M$ and radius $R$** spin about their central symmetry axes.
1. If both possess the **exact same angular momentum ($L_{\\text{ring}} = L_{\\text{disc}}$)**, find the ratio $K_{\\text{disc}} : K_{\\text{ring}}$.
2. Conversely, if both are spun up from rest by the **exact same torque $\\tau$** for the **same angle $\\theta$**, compare their final kinetic energies $K_{\\text{disc}} : K_{\\text{ring}}$ and angular speeds $\\omega_{\\text{disc}} : \\omega_{\\text{ring}}$.

<details class="mt-3 p-3 rounded-xl bg-slate-100 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 cursor-pointer">
  <summary class="font-bold text-indigo-700 dark:text-cyan-400">Show Step-by-Step Solution & Answer</summary>
  <div class="mt-2 space-y-2 text-sm">
    <ol>
      <li><strong>Equal Angular Momentum ($L$ constant):</strong> Use $K_{\\text{rot}} = \\dfrac{L^2}{2I} \\propto \\dfrac{1}{I}$:
        $$\\frac{K_{\\text{disc}}}{K_{\\text{ring}}} = \\frac{I_{\\text{ring}}}{I_{\\text{disc}}} = \\frac{MR^2}{\\frac{1}{2}MR^2} = \\mathbf{2 : 1} \\quad (K_{\\text{disc}} = 2 K_{\\text{ring}})$$
      </li>
      <li><strong>Equal Torque for Same Angle $\\theta$ ($W = \\tau\\theta$ identical!):</strong> By rotational Work–Energy theorem, both gain the **same kinetic energy ($K_{\\text{disc}} : K_{\\text{ring}} = 1 : 1$)**, while $\\frac{1}{2}I\\omega^2 = \\tau\\theta \\implies \\omega \\propto 1/\\sqrt{I}$, giving **$\\omega_{\\text{disc}} : \\omega_{\\text{ring}} = \\sqrt{2} : 1$**!</li>
    </ol>
  </div>
</details>
    `,
  },
  {
    id: 'xi-6-cbq-8',
    classLevel: 'XI',
    chapterNum: 6,
    category: 'competitive',
    title: 'CBQ 8: Two Coaxial Discs Coupled Gently — Final Speed & Fractional Heat Loss',
    sourceBadge: 'JEE Main Signature Two-Disc Problem',
    pyqTag: 'CBQ • Coaxial Angular Momentum Coupling',
    content: `
A flywheel disc of moment of inertia **$I_1$** rotates freely about a vertical axle at angular velocity **$\\omega_1$**. A second stationary coaxial disc of moment of inertia **$I_2$** drops gently onto it until slipping stops and both rotate together as one unit. Derive:
1. Their common final angular speed **$\\omega$**.
2. The exact **fractional rotational kinetic energy lost** as heat during friction clutch coupling.

<details class="mt-3 p-3 rounded-xl bg-slate-100 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 cursor-pointer">
  <summary class="font-bold text-indigo-700 dark:text-cyan-400">Show Step-by-Step Solution & Answer</summary>
  <div class="mt-2 space-y-2 text-sm">
    <ol>
      <li><strong>Conserve Angular Momentum (clutch friction is internal, $\\tau_{\\text{ext}} = 0$):</strong>
        $$L_i = I_1\\omega_1 = (I_1 + I_2)\\omega \\implies \\omega = \\mathbf{\\frac{I_1\\,\\omega_1}{I_1 + I_2}}$$
      </li>
      <li><strong>Rotational KE Lost as Friction Heat:</strong>
        $$K_f = \\frac{1}{2}(I_1 + I_2)\\omega^2 = \\frac{1}{2}(I_1 + I_2)\\left(\\frac{I_1\\omega_1}{I_1 + I_2}\\right)^2 = K_i\\left(\\frac{I_1}{I_1 + I_2}\\right)$$
        $$\\text{Fractional KE Lost} = \\frac{K_i - K_f}{K_i} = 1 - \\frac{I_1}{I_1 + I_2} = \\mathbf{\\frac{I_2}{I_1 + I_2}}$$
      </li>
    </ol>
  </div>
</details>
    `,
  },
  {
    id: 'xi-6-cbq-9',
    classLevel: 'XI',
    chapterNum: 6,
    category: 'competitive',
    title: 'CBQ 9: Car Weight Distribution Across Front & Rear Axles (NCERT Classic)',
    sourceBadge: 'NCERT Example 6.7 • Equilibrium Numerical',
    pyqTag: 'CBQ • Static Axle Load Moments',
    content: `
A passenger car weighs **$1800\\text{ kg}$**. The distance between its front and back axles (wheelbase) is **$1.80\\text{ m}$**, and its centre of gravity sits **$1.05\\text{ m}$** behind the front axle. Taking $g = 9.8\\text{ m s}^{-2}$, compute the **normal force** exerted by the level ground on **each front wheel** and **each rear wheel** (2 front wheels + 2 rear wheels).

<details class="mt-3 p-3 rounded-xl bg-slate-100 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 cursor-pointer">
  <summary class="font-bold text-indigo-700 dark:text-cyan-400">Show Step-by-Step Solution & Answer</summary>
  <div class="mt-2 space-y-2 text-sm">
    <ul>
      <li>Total weight $W = 1800 \\times 9.8 = 17{,}640\\text{ N}$. CG distance to rear axle $= 1.80 - 1.05 = 0.75\\text{ m}$.</li>
      <li>Let $F_f$ = total force on both front wheels, $F_b$ = total force on both rear wheels:
        $$F_f + F_b = 17{,}640\\text{ N}$$
      </li>
      <li>Take moments about CG ($\\sum \\tau_{\\text{CG}} = 0$):
        $$F_f(1.05) = F_b(0.75) \\implies \\frac{F_f}{F_b} = \\frac{0.75}{1.05} = \\frac{5}{7}$$
      </li>
      <li>Solving gives $F_f = \\frac{5}{12}(17{,}640) = 7350\\text{ N}$ and $F_b = \\frac{7}{12}(17{,}640) = 10{,}290\\text{ N}$.</li>
      <li><strong>Force on Each Wheel (divide by 2):</strong> Each Front Wheel = **$\\mathbf{3675\\text{ N}}$** | Each Rear Wheel = **$\\mathbf{5145\\text{ N}}$**.</li>
    </ul>
  </div>
</details>
    `,
  },
  {
    id: 'xi-6-cbq-10',
    classLevel: 'XI',
    chapterNum: 6,
    category: 'competitive',
    title: 'CBQ 10: Ranking Radius of Gyration & Moment of Inertia of NCERT Bodies',
    sourceBadge: 'NEET / JEE Conceptual Ranking',
    pyqTag: 'CBQ • Radius of Gyration K = √(I/M)',
    content: `
Four uniform rigid objects — **(1) Thin Circular Ring**, **(2) Hollow Spherical Shell**, **(3) Solid Circular Disc**, and **(4) Solid Sphere** — all have identical mass **$M$** and identical outer radius **$R$**. Arrange them cleanly in **decreasing order** of their Radius of Gyration **$K = \\sqrt{I/M}$** about their respective central symmetry axes / diameters, and compute the ratio $K_{\\text{ring}} : K_{\\text{solid sphere}}$.

<details class="mt-3 p-3 rounded-xl bg-slate-100 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 cursor-pointer">
  <summary class="font-bold text-indigo-700 dark:text-cyan-400">Show Step-by-Step Solution & Answer</summary>
  <div class="mt-2 space-y-2 text-sm">
    <ul>
      <li>Thin Circular Ring ($I = MR^2$): $K_{\\text{ring}} = \\mathbf{1.000\\,R}$</li>
      <li>Hollow Spherical Shell ($I = \\frac{2}{3}MR^2$): $K_{\\text{hollow sphere}} = \\sqrt{\\frac{2}{3}}\\,R \\approx \\mathbf{0.816\\,R}$</li>
      <li>Solid Circular Disc ($I = \\frac{1}{2}MR^2$): $K_{\\text{disc}} = \\sqrt{\\frac{1}{2}}\\,R \\approx \\mathbf{0.707\\,R}$</li>
      <li>Solid Sphere ($I = \\frac{2}{5}MR^2$): $K_{\\text{solid sphere}} = \\sqrt{\\frac{2}{5}}\\,R \\approx \\mathbf{0.632\\,R}$</li>
    </ul>
    <p><strong>Decreasing Order:</strong> **Thin Ring $>$ Hollow Sphere $>$ Solid Disc $>$ Solid Sphere**. Ratio $\\frac{K_{\\text{ring}}}{K_{\\text{solid sphere}}} = \\mathbf{\\sqrt{\\frac{5}{2}} \\approx 1.581}$.</p>
  </div>
</details>
    `,
  },
];
