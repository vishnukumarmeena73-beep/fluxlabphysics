import type { PhysicsEntry, PrebuiltDiagram } from './types';

export const CLASS11_CH2_DRIVE_LINK =
  'https://drive.google.com/drive/folders/1-fluxlab-class11-ch2-motion-straight-line';

export const CLASS11_CH2_DIAGRAMS: Record<string, PrebuiltDiagram> = {
  XI11_CH2_SECANT_TANGENT: {
    caption:
      'Figure 2.1: Geometric meaning of instantaneous velocity — as $\\Delta t \\to 0$, secant chords $P_1P_2 \\to P_1Q_2$ rotate and collapse onto the exact tangent line at $P_1$ ($v = dx/dt$).',
    svg: `
      <svg viewBox="0 0 680 315" class="w-full h-auto max-w-[680px] mx-auto select-none" role="img" aria-label="Secant line converging to tangent line on position-time curve x = 0.08t^3">
        <defs>
          <marker id="xi11-c2-ax" markerWidth="8" markerHeight="6" refX="7" refY="3" orient="auto">
            <polygon points="0,0 8,3 0,6" fill="#334155" />
          </marker>
          <marker id="xi11-c2-arrow-amber" markerWidth="7" markerHeight="5" refX="6" refY="2.5" orient="auto">
            <polygon points="0,0 7,2.5 0,5" fill="#d97706" />
          </marker>
          <linearGradient id="xi11-c2-curve-fill" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stop-color="#4f46e5" stop-opacity="0.16" />
            <stop offset="100%" stop-color="#4f46e5" stop-opacity="0.01" />
          </linearGradient>
        </defs>

        <rect width="680" height="315" rx="16" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5" />
        <text x="340" y="28" text-anchor="middle" fill="#0f172a" font-size="13.5" font-weight="800" font-family="Plus Jakarta Sans, sans-serif">Secant-to-Tangent Limit: x(t) = 0.08 t³</text>

        <!-- Plot Grid -->
        <g stroke="#e2e8f0" stroke-width="1">
          <line x1="80" y1="85" x2="620" y2="85" />
          <line x1="80" y1="140" x2="620" y2="140" />
          <line x1="80" y1="195" x2="620" y2="195" />
          <line x1="180" y1="50" x2="180" y2="255" />
          <line x1="310" y1="50" x2="310" y2="255" />
          <line x1="440" y1="50" x2="440" y2="255" />
          <line x1="570" y1="50" x2="570" y2="255" />
        </g>

        <!-- Axes -->
        <line x1="80" y1="255" x2="632" y2="255" stroke="#334155" stroke-width="2" marker-end="url(#xi11-c2-ax)" />
        <line x1="80" y1="255" x2="80" y2="42" stroke="#334155" stroke-width="2" marker-end="url(#xi11-c2-ax)" />
        <text x="642" y="259" fill="#0f172a" font-size="12" font-weight="700" font-style="italic">t (s)</text>
        <text x="80" y="34" text-anchor="middle" fill="#0f172a" font-size="12" font-weight="700" font-style="italic">x (m)</text>

        <!-- Shaded region + smooth cubic curve -->
        <path d="M 80 255 Q 240 253, 355 212 T 580 56 L 580 255 Z" fill="url(#xi11-c2-curve-fill)" />
        <path d="M 80 255 Q 240 253, 355 212 T 580 56" fill="none" stroke="#4f46e5" stroke-width="3.2" stroke-linecap="round" />

        <!-- Secant 1 (Wide Δt): P1(310, 224) to P2(552, 82) -->
        <line x1="250" y1="259" x2="585" y2="63" stroke="#f59e0b" stroke-width="2" stroke-dasharray="6 4" />
        <!-- Secant 2 (Narrow Δt): P1(310, 224) to Q2(445, 165) -->
        <line x1="228" y1="260" x2="555" y2="117" stroke="#fb923c" stroke-width="1.8" stroke-dasharray="4 3" />

        <!-- Exact Tangent at P1(310, 224) -->
        <line x1="175" y1="269" x2="565" y2="139" stroke="#0891b2" stroke-width="2.8" />

        <!-- Curved Limit Arrow showing P2 -> Q2 -> P1 -->
        <path d="M 548 100 C 520 132, 490 156, 460 174" fill="none" stroke="#d97706" stroke-width="2" marker-end="url(#xi11-c2-arrow-amber)" />
        <rect x="454" y="102" width="66" height="20" rx="6" fill="#fffbeb" stroke="#f59e0b" />
        <text x="487" y="116" text-anchor="middle" fill="#b45309" font-size="10.5" font-weight="700" font-family="JetBrains Mono, monospace">Δt → 0</text>

        <!-- Δx / Δt Right Triangle on Secant 1 -->
        <line x1="310" y1="224" x2="552" y2="224" stroke="#94a3b8" stroke-width="1.3" stroke-dasharray="3 3" />
        <line x1="552" y1="224" x2="552" y2="82" stroke="#94a3b8" stroke-width="1.3" stroke-dasharray="3 3" />
        <text x="431" y="241" text-anchor="middle" fill="#475569" font-size="11" font-weight="700" font-family="JetBrains Mono, monospace">Δt</text>
        <text x="568" y="160" text-anchor="start" fill="#475569" font-size="11" font-weight="700" font-family="JetBrains Mono, monospace">Δx</text>

        <!-- Key Points -->
        <circle cx="310" cy="224" r="5.5" fill="#0891b2" stroke="#ffffff" stroke-width="2" />
        <rect x="255" y="190" width="52" height="20" rx="5" fill="#ecfeff" stroke="#22d3ee" />
        <text x="281" y="204" text-anchor="middle" fill="#0e7490" font-size="10.5" font-weight="700">P₁ (t₀)</text>

        <circle cx="445" cy="165" r="4.5" fill="#fb923c" stroke="#ffffff" stroke-width="1.5" />
        <text x="433" y="154" text-anchor="end" fill="#c2410c" font-size="10.5" font-weight="700">Q₂</text>

        <circle cx="552" cy="82" r="5" fill="#d97706" stroke="#ffffff" stroke-width="1.8" />
        <text x="542" y="71" text-anchor="end" fill="#b45309" font-size="10.5" font-weight="700">P₂ (t₀+Δt)</text>

        <!-- Bottom Legend Pills -->
        <rect x="94" y="274" width="236" height="28" rx="8" fill="#fffbeb" stroke="#f59e0b" />
        <text x="212" y="292" text-anchor="middle" fill="#92400e" font-size="10.8" font-weight="700" font-family="JetBrains Mono, monospace">Secant Slope = v_avg = Δx / Δt</text>

        <rect x="350" y="274" width="256" height="28" rx="8" fill="#ecfeff" stroke="#0891b2" />
        <text x="478" y="292" text-anchor="middle" fill="#155e75" font-size="10.8" font-weight="700" font-family="JetBrains Mono, monospace">Tangent Slope = v_inst = dx / dt</text>
      </svg>
    `,
  },

  XI11_CH2_CONCAVITY: {
    caption:
      'Figure 2.2: Position–time ($x\\text{–}t$) curvature rule — concave upward ($d^2x/dt^2 > 0$) means positive acceleration, concave downward means negative acceleration, and a straight line means zero acceleration.',
    svg: `
      <svg viewBox="0 0 680 250" class="w-full h-auto max-w-[680px] mx-auto select-none" role="img" aria-label="Three-panel position-time concavity comparison for positive, negative, and zero acceleration">
        <defs>
          <marker id="xi11-c2-ax2" markerWidth="6" markerHeight="5" refX="5" refY="2.5" orient="auto">
            <polygon points="0,0 6,2.5 0,5" fill="#475569" />
          </marker>
        </defs>
        <rect width="680" height="250" rx="16" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5" />

        <!-- Panel 1: Concave Upward (a > 0) -->
        <rect x="16" y="16" width="206" height="218" rx="12" fill="#ffffff" stroke="#a7f3d0" stroke-width="1.5" />
        <rect x="28" y="26" width="182" height="24" rx="8" fill="#d1fae5" />
        <text x="119" y="42" text-anchor="middle" fill="#065f46" font-size="11" font-weight="800" font-family="Plus Jakarta Sans, sans-serif">Concave Upward (a &gt; 0)</text>
        <line x1="42" y1="168" x2="196" y2="168" stroke="#475569" stroke-width="1.5" marker-end="url(#xi11-c2-ax2)" />
        <line x1="42" y1="168" x2="42" y2="62" stroke="#475569" stroke-width="1.5" marker-end="url(#xi11-c2-ax2)" />
        <text x="200" y="172" fill="#475569" font-size="10" font-style="italic">t</text>
        <text x="42" y="56" text-anchor="middle" fill="#475569" font-size="10" font-style="italic">x</text>
        <path d="M 48 160 Q 130 156 184 72" fill="none" stroke="#10b981" stroke-width="3" stroke-linecap="round" />
        <!-- Tangent slope ticks showing increasing slope -->
        <line x1="65" y1="160" x2="105" y2="150" stroke="#047857" stroke-width="1.4" stroke-dasharray="3 2" />
        <line x1="146" y1="126" x2="188" y2="68" stroke="#047857" stroke-width="1.4" stroke-dasharray="3 2" />
        <text x="119" y="196" text-anchor="middle" fill="#065f46" font-size="10.5" font-weight="700">Slope v increases with t</text>
        <text x="119" y="214" text-anchor="middle" fill="#475569" font-size="10" font-family="JetBrains Mono, monospace">d²x/dt² &gt; 0</text>

        <!-- Panel 2: Concave Downward (a < 0) -->
        <rect x="237" y="16" width="206" height="218" rx="12" fill="#ffffff" stroke="#fecdd3" stroke-width="1.5" />
        <rect x="249" y="26" width="182" height="24" rx="8" fill="#ffe4e6" />
        <text x="340" y="42" text-anchor="middle" fill="#9f1239" font-size="11" font-weight="800" font-family="Plus Jakarta Sans, sans-serif">Concave Downward (a &lt; 0)</text>
        <line x1="263" y1="168" x2="417" y2="168" stroke="#475569" stroke-width="1.5" marker-end="url(#xi11-c2-ax2)" />
        <line x1="263" y1="168" x2="263" y2="62" stroke="#475569" stroke-width="1.5" marker-end="url(#xi11-c2-ax2)" />
        <text x="421" y="172" fill="#475569" font-size="10" font-style="italic">t</text>
        <text x="263" y="56" text-anchor="middle" fill="#475569" font-size="10" font-style="italic">x</text>
        <path d="M 270 160 Q 320 72 408 82" fill="none" stroke="#f43f5e" stroke-width="3" stroke-linecap="round" />
        <line x1="266" y1="162" x2="306" y2="95" stroke="#be123c" stroke-width="1.4" stroke-dasharray="3 2" />
        <line x1="358" y1="80" x2="412" y2="85" stroke="#be123c" stroke-width="1.4" stroke-dasharray="3 2" />
        <text x="340" y="196" text-anchor="middle" fill="#9f1239" font-size="10.5" font-weight="700">Slope v decreases with t</text>
        <text x="340" y="214" text-anchor="middle" fill="#475569" font-size="10" font-family="JetBrains Mono, monospace">d²x/dt² &lt; 0</text>

        <!-- Panel 3: Straight Line (a = 0) -->
        <rect x="458" y="16" width="206" height="218" rx="12" fill="#ffffff" stroke="#c7d2fe" stroke-width="1.5" />
        <rect x="470" y="26" width="182" height="24" rx="8" fill="#e0e7ff" />
        <text x="561" y="42" text-anchor="middle" fill="#3730a3" font-size="11" font-weight="800" font-family="Plus Jakarta Sans, sans-serif">Straight Line (a = 0)</text>
        <line x1="484" y1="168" x2="638" y2="168" stroke="#475569" stroke-width="1.5" marker-end="url(#xi11-c2-ax2)" />
        <line x1="484" y1="168" x2="484" y2="62" stroke="#475569" stroke-width="1.5" marker-end="url(#xi11-c2-ax2)" />
        <text x="642" y="172" fill="#475569" font-size="10" font-style="italic">t</text>
        <text x="484" y="56" text-anchor="middle" fill="#475569" font-size="10" font-style="italic">x</text>
        <line x1="490" y1="158" x2="625" y2="76" stroke="#4f46e5" stroke-width="3" stroke-linecap="round" />
        <text x="561" y="196" text-anchor="middle" fill="#3730a3" font-size="10.5" font-weight="700">Uniform velocity (v = const)</text>
        <text x="561" y="214" text-anchor="middle" fill="#475569" font-size="10" font-family="JetBrains Mono, monospace">d²x/dt² = 0</text>
      </svg>
    `,
  },

  XI11_CH2_VT_TRAPEZIUM: {
    caption:
      'Figure 2.3: Velocity–time ($v\\text{–}t$) trapezium for constant acceleration $a$ — line slope gives $a = (v-v_0)/t$, while total area equals displacement $v_0 t + \\frac{1}{2}at^2$.',
    svg: `
      <svg viewBox="0 0 640 270" class="w-full h-auto max-w-[640px] mx-auto select-none" role="img" aria-label="Velocity-time trapezium divided into rectangle and triangle for kinematic equations">
        <defs>
          <marker id="xi11-c2-vt-ax" markerWidth="8" markerHeight="6" refX="7" refY="3" orient="auto">
            <polygon points="0,0 8,3 0,6" fill="#334155" />
          </marker>
        </defs>
        <rect width="640" height="270" rx="16" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5" />
        <text x="320" y="26" text-anchor="middle" fill="#0f172a" font-size="13" font-weight="800" font-family="Plus Jakarta Sans, sans-serif">Graphical Derivation via v–t Trapezium Area &amp; Slope</text>

        <!-- Axes -->
        <line x1="90" y1="215" x2="540" y2="215" stroke="#334155" stroke-width="2" marker-end="url(#xi11-c2-vt-ax)" />
        <line x1="90" y1="215" x2="90" y2="42" stroke="#334155" stroke-width="2" marker-end="url(#xi11-c2-vt-ax)" />
        <text x="552" y="219" fill="#0f172a" font-size="12" font-weight="700" font-style="italic">t</text>
        <text x="90" y="34" text-anchor="middle" fill="#0f172a" font-size="12" font-weight="700" font-style="italic">v</text>

        <!-- Rectangle v0*t -->
        <rect x="90" y="145" width="340" height="70" fill="#e0e7ff" fill-opacity="0.72" stroke="#818cf8" stroke-width="1.4" />
        <text x="260" y="184" text-anchor="middle" fill="#312e81" font-size="12.5" font-weight="700" font-family="JetBrains Mono, monospace">Rectangle Area = v₀ t</text>

        <!-- Triangle ½(v - v0)t -->
        <polygon points="90,145 430,145 430,68" fill="#cffafe" fill-opacity="0.78" stroke="#0891b2" stroke-width="1.4" />
        <text x="315" y="129" text-anchor="middle" fill="#155e75" font-size="12" font-weight="700" font-family="JetBrains Mono, monospace">Triangle = ½(v−v₀)t = ½at²</text>

        <!-- Velocity Line -->
        <line x1="90" y1="145" x2="430" y2="68" stroke="#4f46e5" stroke-width="3.2" stroke-linecap="round" />
        <circle cx="90" cy="145" r="4.5" fill="#4f46e5" />
        <circle cx="430" cy="68" r="4.5" fill="#0891b2" />

        <!-- Labels -->
        <text x="76" y="149" text-anchor="end" fill="#1e293b" font-size="12" font-weight="700" font-style="italic">v₀</text>
        <line x1="90" y1="68" x2="430" y2="68" stroke="#94a3b8" stroke-dasharray="4 3" stroke-width="1.2" />
        <text x="76" y="72" text-anchor="end" fill="#1e293b" font-size="12" font-weight="700" font-style="italic">v</text>
        <text x="90" y="234" text-anchor="middle" fill="#475569" font-size="11.5" font-weight="700">0</text>
        <text x="430" y="234" text-anchor="middle" fill="#475569" font-size="11.5" font-weight="700" font-style="italic">t</text>

        <!-- Vertical height callout -->
        <line x1="452" y1="145" x2="452" y2="68" stroke="#0891b2" stroke-width="2" />
        <text x="462" y="111" fill="#0e7490" font-size="11.5" font-weight="700" font-family="JetBrains Mono, monospace">v − v₀ = at</text>

        <!-- Slope Callout -->
        <rect x="208" y="64" width="146" height="24" rx="6" fill="#eef2ff" stroke="#6366f1" />
        <text x="281" y="80" text-anchor="middle" fill="#3730a3" font-size="11" font-weight="700" font-family="JetBrains Mono, monospace">Slope = a = (v−v₀)/t</text>
      </svg>
    `,
  },

  XI11_CH2_FREEFALL_TRIPLE: {
    caption:
      'Figure 2.4: Synchronized $y\\text{–}t$, $v\\text{–}t$, and $a\\text{–}t$ graphs for a ball projected vertically upward at $+v_0$ and caught at launch height ($a = -g$ throughout, even when $v = 0$ at the peak!).',
    svg: `
      <svg viewBox="0 0 640 350" class="w-full h-auto max-w-[640px] mx-auto select-none" role="img" aria-label="Vertically stacked position-time, velocity-time, and acceleration-time graphs for free fall vertical projection">
        <defs>
          <marker id="xi11-c2-ff-ax" markerWidth="7" markerHeight="5" refX="6" refY="2.5" orient="auto">
            <polygon points="0,0 7,2.5 0,5" fill="#475569" />
          </marker>
        </defs>
        <rect width="640" height="350" rx="16" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5" />
        <text x="320" y="24" text-anchor="middle" fill="#0f172a" font-size="13" font-weight="800" font-family="Plus Jakarta Sans, sans-serif">Vertical Toss Under Gravity (+y Upward, a = −g)</text>

        <!-- Aligned Vertical Time Guides: t_peak = 315, T_flight = 510 -->
        <line x1="315" y1="36" x2="315" y2="328" stroke="#94a3b8" stroke-width="1.3" stroke-dasharray="4 4" />
        <line x1="510" y1="36" x2="510" y2="328" stroke="#94a3b8" stroke-width="1.3" stroke-dasharray="4 4" />

        <!-- 1. TOP PANEL: y vs t -->
        <rect x="28" y="34" width="584" height="92" rx="10" fill="#ffffff" stroke="#e2e8f0" />
        <text x="42" y="54" fill="#4f46e5" font-size="11" font-weight="800" font-family="Plus Jakarta Sans, sans-serif">y (m)</text>
        <line x1="120" y1="112" x2="560" y2="112" stroke="#475569" stroke-width="1.5" marker-end="url(#xi11-c2-ff-ax)" />
        <line x1="120" y1="116" x2="120" y2="42" stroke="#475569" stroke-width="1.5" marker-end="url(#xi11-c2-ff-ax)" />
        <path d="M 120 112 Q 315 -14 510 112" fill="none" stroke="#4f46e5" stroke-width="2.8" stroke-linecap="round" />
        <circle cx="315" cy="49" r="4.5" fill="#4f46e5" stroke="#ffffff" stroke-width="1.5" />
        <text x="330" y="52" fill="#312e81" font-size="10.5" font-weight="700" font-family="JetBrains Mono, monospace">H_max = v₀²/(2g)</text>
        <text x="572" y="116" fill="#475569" font-size="10.5" font-style="italic">t</text>

        <!-- 2. MIDDLE PANEL: v vs t -->
        <rect x="28" y="134" width="584" height="100" rx="10" fill="#ffffff" stroke="#e2e8f0" />
        <text x="42" y="154" fill="#0891b2" font-size="11" font-weight="800" font-family="Plus Jakarta Sans, sans-serif">v (m/s)</text>
        <line x1="120" y1="184" x2="560" y2="184" stroke="#475569" stroke-width="1.5" marker-end="url(#xi11-c2-ff-ax)" />
        <line x1="120" y1="226" x2="120" y2="142" stroke="#475569" stroke-width="1.5" marker-end="url(#xi11-c2-ff-ax)" />
        <line x1="120" y1="149" x2="510" y2="219" stroke="#0891b2" stroke-width="2.8" stroke-linecap="round" />
        <circle cx="315" cy="184" r="4.5" fill="#d97706" stroke="#ffffff" stroke-width="1.5" />
        <text x="108" y="153" text-anchor="end" fill="#0e7490" font-size="10.5" font-weight="700">+v₀</text>
        <text x="108" y="222" text-anchor="end" fill="#be123c" font-size="10.5" font-weight="700">−v₀</text>
        <text x="326" y="177" fill="#b45309" font-size="10" font-weight="700">v = 0 at Peak (t = v₀/g)</text>
        <text x="572" y="188" fill="#475569" font-size="10.5" font-style="italic">t</text>

        <!-- 3. BOTTOM PANEL: a vs t -->
        <rect x="28" y="242" width="584" height="92" rx="10" fill="#ffffff" stroke="#e2e8f0" />
        <text x="42" y="262" fill="#e11d48" font-size="11" font-weight="800" font-family="Plus Jakarta Sans, sans-serif">a (m/s²)</text>
        <line x1="120" y1="266" x2="560" y2="266" stroke="#475569" stroke-width="1.5" marker-end="url(#xi11-c2-ff-ax)" />
        <line x1="120" y1="322" x2="120" y2="248" stroke="#475569" stroke-width="1.5" marker-end="url(#xi11-c2-ff-ax)" />
        <line x1="120" y1="302" x2="510" y2="302" stroke="#f43f5e" stroke-width="2.8" />
        <text x="108" y="306" text-anchor="end" fill="#be123c" font-size="10.5" font-weight="700">−g</text>
        <text x="315" y="324" text-anchor="middle" fill="#64748b" font-size="10" font-weight="700" font-family="JetBrains Mono, monospace">t_peak = v₀/g</text>
        <text x="510" y="324" text-anchor="middle" fill="#64748b" font-size="10" font-weight="700" font-family="JetBrains Mono, monospace">T = 2v₀/g</text>
        <text x="572" y="270" fill="#475569" font-size="10.5" font-style="italic">t</text>
      </svg>
    `,
  },
};

export const CLASS11_CH2_ENTRIES: PhysicsEntry[] = [
  /* ==========================================================================
     1. CHAPTER NOTES (6 Comprehensive Editorial Notes)
     ========================================================================== */
  {
    id: 'xi-2-not-1',
    classLevel: 'XI',
    chapterNum: 2,
    category: 'derivations',
    title: '2.1 Frame of Reference, Rectilinear Motion & Elementary Calculus Toolkit',
    sourceBadge: 'NCERT Ch 2 §2.1 & Calculus Primer',
    pyqTag: 'NCERT Ch 2 • Frame of Reference & Calculus',
    content: `
[STATEMENT]
**Rest and motion are purely observer-dependent.** To specify where a particle is located and when, we attach a **rectangular coordinate system** ($x, y, z$ axes with a chosen origin $O$) to the observer together with a **synchronized clock** — this combined system is called a **Frame of Reference**.

When motion is confined along a single straight line (say the $x$-axis), it is called **rectilinear (1D) motion**, and when the physical size of an object is negligible compared with the distance it covers (e.g., an aeroplane flying between Delhi and Mumbai), we treat it as a **point object**.
[\/STATEMENT]

[DERIVATION]
### 1. Why Class XI Physics Requires Elementary Calculus
In Class IX you worked only with uniform acceleration and polygonal graphs. In **Class XI Physics**, position $x(t)$ or velocity $v(t)$ can vary continuously along smooth curves — requiring **differentiation** (finding exact slope at one instant) and **integration** (summing area under a smooth curve).

### 2. Compact Calculus Primer for Kinematics
| Calculus Tool | Geometric & Physics Meaning | Core Working Formulas |
| :--- | :--- | :--- |
| **Derivative $\\dfrac{df}{dt}$** | Slope of the tangent line to the $f(t)$ curve at instant $t$ (instantaneous rate of change). | $\\dfrac{d}{dt}(c) = 0, \\quad \\dfrac{d}{dt}(t^n) = n\\,t^{n-1}$ |
| **Linearity & Chain Rule** | Differentiate sums term-by-term; link $v$ and $x$ without time via $\\dfrac{dv}{dt} = \\dfrac{dv}{dx}\\cdot\\dfrac{dx}{dt}$. | $a = \\dfrac{dv}{dt} = v\\,\\dfrac{dv}{dx}$ |
| **Definite Integral $\\int_{t_1}^{t_2} f(t)\\,dt$** | Signed area bounded by the $f(t)$ curve and the $t$-axis from $t_1$ to $t_2$. | $\\int t^n\\,dt = \\dfrac{t^{n+1}}{n+1} \\; (n \\neq -1)$ |
| **Fundamental Theorem** | Reconstruct finite change from a rate curve cleanly by evaluating antiderivative limits. | $\\int_{t_1}^{t_2} f(t)\\,dt = \\left[F(t)\\right]_{t_1}^{t_2} = F(t_2) - F(t_1)$ |

### 3. Two Quick Calculus Micro-Examples
* **Micro-Example A (Derivative):** Given $x(t) = 4t^3 - 5t + 9\\text{ m}$, find velocity at $t = 2\\text{ s}$:
  $$v(t) = \\frac{dx}{dt} = 12t^2 - 5 \\implies v(2) = 12(4) - 5 = \\mathbf{43\\text{ m s}^{-1}}$$
* **Micro-Example B (Definite Integral):** If velocity is $v(t) = 3t^2\\text{ m s}^{-1}$, displacement from $t = 1\\text{ s}$ to $t = 3\\text{ s}$ is:
  $$\\Delta x = \\int_1^3 3t^2\\,dt = \\left[t^3\\right]_1^3 = 3^3 - 1^3 = \\mathbf{26\\text{ m}}$$
[\/DERIVATION]

[RESULT]
$$v = \\frac{dx}{dt} \\qquad a = \\frac{dv}{dt} = v\\frac{dv}{dx} \\qquad \\Delta x = \\int_{t_1}^{t_2} v(t)\\,dt$$

**Key Takeaway:** Always check the **sign of coordinates** first in any 1D problem — choosing an origin $O$ and a positive direction ($+x$ or $+y$) locks in consistent signs for displacement $\\Delta x$, velocity $v$, and acceleration $a$.
[\/RESULT]
    `,
  },
  {
    id: 'xi-2-not-2',
    classLevel: 'XI',
    chapterNum: 2,
    category: 'derivations',
    title: '2.2 Instantaneous Velocity & Instantaneous Speed',
    sourceBadge: 'NCERT Ch 2 §2.2',
    pyqTag: 'NCERT Ch 2 §2.2 • Calculus Limit',
    content: `
[STATEMENT]
Average velocity $\\bar{v} = \\dfrac{\\Delta x}{\\Delta t} = \\dfrac{x_2 - x_1}{t_2 - t_1}$ tells us only how fast an object shifted overall across a finite interval — it completely hides pauses, speed bursts, or direction reversals inside $[t_1, t_2]$.

To read exact velocity at a single instant $t$, we shrink the interval $\\Delta t$ around $t$ closer and closer to zero:
$$v = \\lim_{\\Delta t \\to 0} \\frac{\\Delta x}{\\Delta t} = \\frac{dx}{dt}$$
[\/STATEMENT]

[DERIVATION]
### 1. Geometric Interpretation: Secant Collapsing into Tangent
On an $x\\text{–}t$ curve (such as NCERT's cubic motion $x = 0.08\\,t^3\\text{ m}$):
1. A straight chord connecting $P_1(t_0, x_0)$ and $P_2(t_0+\\Delta t, x_2)$ is a **secant line** whose slope equals average velocity $\\bar{v} = \\dfrac{\\Delta x}{\\Delta t}$.
2. As we shrink $\\Delta t$ ($2.0\\text{ s} \\to 1.0\\text{ s} \\to 0.1\\text{ s} \\to 0.01\\text{ s}$), point $P_2$ slides down the curve toward $P_1$.
3. In the limit $\\Delta t \\to 0$, the secant line rotates smoothly and aligns with the **exact tangent line at $P_1$**. Thus, the derivative $\\dfrac{dx}{dt}$ equals the **slope of the tangent** to the $x\\text{–}t$ curve at $t_0$.

[DIAGRAM:XI11_CH2_SECANT_TANGENT]

### 2. Speed vs. Velocity — Finite Interval vs. Instantaneous Limit
| Comparison Metric | Over Finite Time Interval $\\Delta t$ | At a Single Instant ($dt \\to 0$) |
| :--- | :--- | :--- |
| **Governing Relation** | $\\text{Average Speed} = \\dfrac{\\text{Total Path Length}}{\\Delta t}$ vs $\\bar{v} = \\dfrac{\\Delta x}{\\Delta t}$ | $\\text{Instantaneous Speed} = \\left|\\dfrac{dx}{dt}\\right| = |v|$ |
| **Inequality / Equality** | $\\text{Average Speed} \\ge |\\text{Average Velocity}|$ (strictly $>$ if particle reverses!) | **Strictly Equal:** Speed always equals magnitude of velocity! |
| **Can Speed be $0$ while Velocity $\\neq 0$?** | No — zero path length implies zero displacement too. | Impossible: if $v \\neq 0$, then $|v| > 0$. |
[\/DERIVATION]

[RESULT]
$$v = \\lim_{\\Delta t \\to 0} \\frac{\\Delta x}{\\Delta t} = \\frac{dx}{dt} \\qquad \\text{Instantaneous Speed} = |v|$$

**Board Tip:** Distinguish carefully in 1-mark conceptual questions: **Average speed $\\ge |\\text{Average velocity}|$** (equality holds only for unidirectional motion), whereas **Instantaneous speed is ALWAYS equal to the magnitude of instantaneous velocity ($|v|$)** because a particle cannot turn around during an infinitesimal duration $dt \\to 0$.
[\/RESULT]
    `,
  },
  {
    id: 'xi-2-not-3',
    classLevel: 'XI',
    chapterNum: 2,
    category: 'derivations',
    title: '2.3 Acceleration, Sign Rules & Graphical Concavity',
    sourceBadge: 'NCERT Ch 2 §2.3',
    pyqTag: 'NCERT Ch 2 §2.3 • Sign Rules & Concavity',
    content: `
[STATEMENT]
**Acceleration** measures how rapidly velocity changes with respect to time:
$$\\bar{a} = \\frac{v_2 - v_1}{t_2 - t_1} = \\frac{\\Delta v}{\\Delta t} \\qquad \\text{and} \\qquad a = \\lim_{\\Delta t \\to 0}\\frac{\\Delta v}{\\Delta t} = \\frac{dv}{dt} = \\frac{d^2 x}{dt^2}$$
Notice that acceleration equals the **second derivative of position** ($d^2 x/dt^2$), which controls the **curvature (concavity)** of the $x\\text{–}t$ curve!
[\/STATEMENT]

[DERIVATION]
### 1. The Sign-Product Rule: Speeding Up vs. Slowing Down
In 1D rectilinear motion, both $v$ and $a$ carry algebraic signs indicating direction along the chosen coordinate axis ($+x$ or $-x$):

| Velocity $v$ | Acceleration $a$ | Sign Product ($v \\cdot a$) | Physical Behaviour of Speed $|v|$ | Everyday Example |
| :---: | :---: | :---: | :--- | :--- |
| $+$ | $+$ | **$v\\cdot a > 0$** | **Speeding Up** (in $+x$ direction) | Car accelerating eastward |
| $-$ | $-$ | **$v\\cdot a > 0$** | **Speeding Up** (in $-x$ direction) | Ball falling downward (taking $+y$ up) |
| $+$ | $-$ | **$v\\cdot a < 0$** | **Slowing Down (Retardation)** | Ball rising upward against gravity |
| $-$ | $+$ | **$v\\cdot a < 0$** | **Slowing Down (Retardation)** | Car reversing west while braking east |

### 2. Position–Time ($x\\text{–}t$) Concavity & Physical Graph Validity
Because $a = \\dfrac{d}{dt}\\left(\\dfrac{dx}{dt}\\right)$ measures how fast the slope of $x(t)$ changes:
* **Concave Upward ($\\smile$, $d^2x/dt^2 > 0$):** Tangent gets steeper positively (or less negative) $\\implies a > 0$.
* **Concave Downward ($\\frown$, $d^2x/dt^2 < 0$):** Tangent flattens or bends downward $\\implies a < 0$.
* **Straight Line ($d^2x/dt^2 = 0$):** Constant slope $\\implies a = 0$ (uniform velocity).

[DIAGRAM:XI11_CH2_CONCAVITY]

**Physical Smoothness Principle:** Real macroscopic particles have finite inertia, so physical $x\\text{–}t$ and $v\\text{–}t$ graphs are **single-valued functions of $t$** (one position at one time) and never show sudden vertical step jumps (which would imply infinite velocity or infinite acceleration).
[\/DERIVATION]

[RESULT]
$$\\mathbf{\\text{Speeding Up } \\iff v\\cdot a > 0} \\qquad \\mathbf{\\text{Slowing Down } \\iff v\\cdot a < 0}$$

**Common Mistake:** Assuming *"negative acceleration ($a < 0$) always means deceleration/slowing down."* False! A ball falling straight down (with $+y$ upward) has $v < 0$ AND $a = -g < 0$, so $v \\cdot a > 0$ and it **speeds up** continuously! Deceleration depends on $v$ and $a$ having **opposite signs**, not on $a$ being negative alone.
[\/RESULT]
    `,
  },
  {
    id: 'xi-2-not-4',
    classLevel: 'XI',
    chapterNum: 2,
    category: 'derivations',
    title: '2.4 Kinematic Equations for Uniformly Accelerated Motion (Graphical & Calculus)',
    sourceBadge: 'NCERT Ch 2 §2.4',
    pyqTag: 'NCERT Ch 2 §2.4 • Interactive Calculus Lab',
    content: `
[STATEMENT]
When a particle moves along a straight line with **strictly constant acceleration $a$** starting at $t = 0$ with initial position $x_0$ and initial velocity $v_0$, its motion is governed completely by the **Kinematic Equations of Uniformly Accelerated Motion**. Below we prove every relation using **both CBSE Graphical ($v\\text{–}t$) and Calculus Integration** methods.
[\/STATEMENT]

[DERIVATION]
### Method I: Graphical Derivation via Velocity–Time ($v\\text{–}t$) Trapezium
[DIAGRAM:XI11_CH2_VT_TRAPEZIUM]
* **1st Equation ($v = v_0 + at$):** Slope of the $v\\text{–}t$ line equals constant acceleration:
  $$a = \\frac{v - v_0}{t - 0} \\implies \\mathbf{v = v_0 + at}$$
* **2nd Equation ($x - x_0 = v_0 t + \\frac{1}{2}at^2$):** Displacement $\\Delta x$ equals area under the $v\\text{–}t$ line (Rectangle + Triangle):
  $$x - x_0 = v_0 t + \\frac{1}{2}(v - v_0)t = v_0 t + \\frac{1}{2}(at)t = \\mathbf{v_0 t + \\frac{1}{2}at^2}$$
* **3rd Equation ($v^2 = v_0^2 + 2a(x - x_0)$):** Writing trapezium area using average velocity $\\bar{v} = \\frac{v + v_0}{2}$ and $t = \\frac{v - v_0}{a}$:
  $$x - x_0 = \\left(\\frac{v + v_0}{2}\\right)\\left(\\frac{v - v_0}{a}\\right) = \\frac{v^2 - v_0^2}{2a} \\implies \\mathbf{v^2 = v_0^2 + 2a(x - x_0)}$$

<details class="flux-derivation-box" id="deriv-ch2-kinematics-graph">
<summary><span class="flux-deriv-summary-left"><span class="flux-deriv-pill">Proof + SVG</span><span>Show Complete Step-by-Step Derivation (v–t Graphical Method)</span></span><span class="flux-deriv-chevron" aria-hidden="true">▾</span></summary>
<div class="flux-derivation-body">
<div class="flux-deriv-diagram-frame">
<svg viewBox="0 0 500 280" class="flux-deriv-svg" role="img" aria-label="Velocity versus time v-t graphical derivation trapezium showing rectangle OADC and triangle ABD">
<defs>
<marker id="deriv-ch2-vt-arrow-axis" markerWidth="8" markerHeight="6" refX="7" refY="3" orient="auto"><path d="M0,0 L8,3 L0,6 z" class="ds-axis-f" /></marker>
<linearGradient id="deriv-ch2-vt-grad-rect" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" stop-color="#0284c7" stop-opacity="0.18" /><stop offset="100%" stop-color="#0284c7" stop-opacity="0.06" /></linearGradient>
<linearGradient id="deriv-ch2-vt-grad-tri" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" stop-color="#4f46e5" stop-opacity="0.22" /><stop offset="100%" stop-color="#4f46e5" stop-opacity="0.08" /></linearGradient>
</defs>
<rect x="6" y="6" width="488" height="268" rx="12" class="ds-bg" stroke-width="1.4" />
<text x="274" y="24" text-anchor="middle" font-size="11.5" font-weight="800" font-family="Plus Jakarta Sans, sans-serif" class="ds-ink">Uniformly Accelerated Motion: v–t Graph Geometry</text>
<rect x="72" y="158" width="308" height="72" fill="url(#deriv-ch2-vt-grad-rect)" />
<polygon points="72,158 380,62 380,158" fill="url(#deriv-ch2-vt-grad-tri)" />
<line x1="72" y1="230" x2="452" y2="230" class="ds-axis" stroke-width="2" marker-end="url(#deriv-ch2-vt-arrow-axis)" />
<line x1="72" y1="230" x2="72" y2="48" class="ds-axis" stroke-width="2" marker-end="url(#deriv-ch2-vt-arrow-axis)" />
<line x1="380" y1="62" x2="380" y2="230" class="ds-grid" stroke-width="1.6" stroke-dasharray="5 4" />
<line x1="72" y1="158" x2="380" y2="158" class="ds-grid" stroke-width="1.6" stroke-dasharray="5 4" />
<line x1="72" y1="62" x2="380" y2="62" class="ds-grid" stroke-width="1.2" stroke-dasharray="3 4" />
<polyline points="370,158 370,148 380,148" fill="none" class="ds-axis" stroke-width="1.4" />
<polyline points="370,230 370,220 380,220" fill="none" class="ds-axis" stroke-width="1.4" />
<path d="M 114 158 A 42 42 0 0 0 112 145" fill="none" class="ds-indigo-s" stroke-width="1.8" />
<text x="122" y="152" font-size="11.5" font-weight="700" font-style="italic" class="ds-indigo-f ds-label">θ</text>
<line x1="72" y1="158" x2="380" y2="62" class="ds-sky-s" stroke-width="2.8" stroke-linecap="round" />
<circle cx="72" cy="158" r="4" class="ds-sky-f" />
<circle cx="380" cy="62" r="4.2" class="ds-indigo-f" />
<circle cx="380" cy="158" r="3.2" class="ds-axis-f" />
<circle cx="380" cy="230" r="3.2" class="ds-axis-f" />
<text x="58" y="244" text-anchor="end" font-size="11" font-weight="700" class="ds-muted">O</text>
<text x="64" y="162" text-anchor="end" font-size="11.5" font-weight="700" class="ds-ink">A (0, u)</text>
<text x="64" y="66" text-anchor="end" font-size="11.5" font-weight="700" class="ds-ink">v</text>
<text x="380" y="50" text-anchor="middle" font-size="11.5" font-weight="800" class="ds-indigo-f ds-label">B (t, v)</text>
<text x="390" y="162" font-size="11.5" font-weight="700" class="ds-ink">D (t, u)</text>
<text x="380" y="246" text-anchor="middle" font-size="11.5" font-weight="700" class="ds-ink">C (t, 0)</text>
<text x="458" y="234" font-size="11" font-weight="700" class="ds-muted">Time (t)</text>
<text x="66" y="42" text-anchor="end" font-size="10.5" font-weight="700" class="ds-muted">Velocity</text>
<text x="226" y="198" text-anchor="middle" font-size="11.5" font-weight="700" class="ds-sky-f">Rectangle OADC: Area = u t</text>
<text x="275" y="136" text-anchor="middle" font-size="11" font-weight="700" class="ds-indigo-f ds-label">ΔABD: Area = ½ t (v − u)</text>
<text x="226" y="172" text-anchor="middle" font-size="10.5" font-weight="700" class="ds-muted ds-label">AD = t</text>
<text x="430" y="114" text-anchor="middle" font-size="11" font-weight="700" class="ds-rose-f">BD = v − u</text>
<line x1="391" y1="64" x2="391" y2="156" class="ds-rose-s" stroke-width="1.6" />
<line x1="387" y1="64" x2="395" y2="64" class="ds-rose-s" stroke-width="1.4" />
<line x1="387" y1="156" x2="395" y2="156" class="ds-rose-s" stroke-width="1.4" />
</svg>
</div>
<h4 class="flux-deriv-subhead">Equation 1: Velocity–Time Relation ($v = u + at$)</h4>
<ol class="flux-deriv-steps">
<li>Constant acceleration $a$ equals the slope of straight line $AB$ on the $v\\text{–}t$ graph:
$$a = \\tan\\theta = \\frac{\\text{Rise}}{\\text{Run}} = \\frac{BD}{AD}$$</li>
<li>From rectangle $OADC$, opposite sides are equal ($CD = OA = u$ and $AD = OC = t$), so:
$$BD = BC - CD = v - u, \\qquad AD = t$$</li>
<li>Substitute $BD$ and $AD$ into the slope expression and multiply both sides by $t$:
$$a = \\frac{v - u}{t} \\implies at = v - u$$</li>
<li>Add $u$ to both sides to isolate final velocity $v$:
$$v = u + at$$</li>
</ol>
<h4 class="flux-deriv-subhead">Equation 2: Displacement–Time Relation ($s = ut + \\tfrac{1}{2}at^2$)</h4>
<ol class="flux-deriv-steps">
<li>Displacement $s$ in time $t$ equals the total area enclosed beneath line $AB$ (Rectangle $OADC$ + right triangle $\\triangle ABD$):
$$s = \\text{Area}(OADC) + \\text{Area}(\\triangle ABD)$$</li>
<li>Evaluate both geometric areas in terms of graph coordinates:
$$s = (OA \\times OC) + \\frac{1}{2}(AD)(BD) = (u)(t) + \\frac{1}{2}(t)(v - u)$$</li>
<li>Substitute $v - u = at$ <span class="flux-deriv-note">(from Equation 1)</span>:
$$s = ut + \\frac{1}{2}t(at) = ut + \\frac{1}{2}at^2$$</li>
</ol>
<h4 class="flux-deriv-subhead">Equation 3: Velocity–Displacement Relation ($v^2 - u^2 = 2as$)</h4>
<ol class="flux-deriv-steps">
<li>Write the total area under $AB$ directly as a single trapezium $OABC$ <span class="flux-deriv-note">($\\text{Area} = \\tfrac{1}{2} \\times \\text{sum of parallel sides} \\times \\text{height}$):</span>
$$s = \\frac{1}{2}(OA + BC) \\times OC = \\frac{1}{2}(u + v)\\,t$$</li>
<li>From Equation 1 ($v - u = at$), isolate $t$ <span class="flux-deriv-note">(assuming $a \\neq 0$):</span>
$$t = \\frac{v - u}{a}$$</li>
<li>Substitute $t = \\dfrac{v - u}{a}$ into the trapezium area expression:
$$s = \\frac{1}{2}(v + u)\\left(\\frac{v - u}{a}\\right) = \\frac{(v + u)(v - u)}{2a}$$</li>
<li>Apply the difference-of-squares identity $(v + u)(v - u) = v^2 - u^2$ and multiply both sides by $2a$:
$$s = \\frac{v^2 - u^2}{2a} \\implies v^2 - u^2 = 2as$$</li>
</ol>
</div>
</details>

### Method II: Calculus Integration Derivations (Board Exam Preferred!)
1. **Velocity–Time Relation:** Since $a = \\dfrac{dv}{dt} = \\text{const}$, separate variables and integrate from $(0, v_0)$ to $(t, v)$:
   $$\\int_{v_0}^{v} dv = \\int_0^t a\\,dt \\implies v - v_0 = a\\,t \\implies \\mathbf{v = v_0 + at}$$
2. **Position–Time Relation:** Substitute $v = \\dfrac{dx}{dt} = v_0 + at$ and integrate from $(0, x_0)$ to $(t, x)$:
   $$\\int_{x_0}^x dx = \\int_0^t (v_0 + at)\\,dt \\implies x - x_0 = \\left[v_0 t + \\frac{1}{2}at^2\\right]_0^t \\implies \\mathbf{x = x_0 + v_0 t + \\frac{1}{2}at^2}$$
3. **Velocity–Position Relation:** Use the chain rule $a = v\\dfrac{dv}{dx} \\implies v\\,dv = a\\,dx$, then integrate from $x_0$ to $x$:
   $$\\int_{v_0}^v v\\,dv = \\int_{x_0}^x a\\,dx \\implies \\left[\\frac{v^2}{2}\\right]_{v_0}^v = a(x - x_0) \\implies \\mathbf{v^2 = v_0^2 + 2a(x - x_0)}$$

<details class="flux-derivation-box" id="deriv-ch2-kinematics-calculus">
<summary><span class="flux-deriv-summary-left"><span class="flux-deriv-pill">Proof</span><span>Show Complete Step-by-Step Derivation (Calculus Integration Method)</span></span><span class="flux-deriv-chevron" aria-hidden="true">▾</span></summary>
<div class="flux-derivation-body">
<p>Let a particle start at $x = 0$ at $t = 0$ with initial velocity $u$, move with constant acceleration $a$, and reach displacement $s$ with velocity $v$ at time $t$.</p>
<h4 class="flux-deriv-subhead">Equation 1: $v = u + at$</h4>
<ol class="flux-deriv-steps">
<li>Start from instantaneous acceleration: $a = \\dfrac{dv}{dt}$.</li>
<li>Separate variables <span class="flux-deriv-note">(multiplying both sides by $dt$):</span> $dv = a\\,dt$.</li>
<li>Integrate LHS from $u$ to $v$ and RHS from $0$ to $t$ <span class="flux-deriv-note">(factoring constant $a$ outside):</span>
$$\\int_u^v dv = a\\int_0^t dt$$</li>
<li>Evaluate the definite antiderivatives between limits:
$$[v]_u^v = a[t]_0^t \\implies (v - u) = a(t - 0) \\implies v - u = at \\implies v = u + at$$</li>
</ol>
<h4 class="flux-deriv-subhead">Equation 2: $s = ut + \\tfrac{1}{2}at^2$</h4>
<ol class="flux-deriv-steps">
<li>Start from instantaneous velocity: $v = \\dfrac{dx}{dt} \\implies dx = v\\,dt$.</li>
<li>Substitute $v = u + at$ <span class="flux-deriv-note">(from Equation 1):</span> $dx = (u + at)\\,dt$.</li>
<li>Integrate LHS from $x = 0$ to $x = s$ and split RHS sum from $t = 0$ to $t$:
$$\\int_0^s dx = \\int_0^t (u + at)\\,dt = \\int_0^t u\\,dt + a\\int_0^t t\\,dt$$</li>
<li>Apply the power rule $\\int t^1\\,dt = \\frac{t^2}{2}$ and evaluate upper minus lower limits:
$$[x]_0^s = u[t]_0^t + a\\left[\\frac{t^2}{2}\\right]_0^t \\implies (s - 0) = u(t - 0) + a\\left(\\frac{t^2}{2} - 0\\right) \\implies s = ut + \\frac{1}{2}at^2$$</li>
</ol>
<h4 class="flux-deriv-subhead">Equation 3: $v^2 - u^2 = 2as$</h4>
<ol class="flux-deriv-steps">
<li>Apply the chain rule to $a = \\dfrac{dv}{dt}$ <span class="flux-deriv-note">(multiplying and dividing by $dx$):</span>
$$a = \\frac{dv}{dx}\\cdot\\frac{dx}{dt} = v\\frac{dv}{dx} \\qquad \\left(\\text{since } \\frac{dx}{dt} = v\\right)$$</li>
<li>Separate variables <span class="flux-deriv-note">(multiplying both sides by $dx$):</span> $v\\,dv = a\\,dx$.</li>
<li>Integrate LHS over velocity ($u \\to v$) and RHS over position ($0 \\to s$) <span class="flux-deriv-note">(constant $a$ factored out):</span>
$$\\int_u^v v\\,dv = a\\int_0^s dx$$</li>
<li>Evaluate definite limits and multiply both sides by $2$:
$$\\left[\\frac{v^2}{2}\\right]_u^v = a[x]_0^s \\implies \\frac{v^2 - u^2}{2} = a(s - 0) \\implies v^2 - u^2 = 2as$$</li>
</ol>
</div>
</details>

### Displacement in the $n^{\\text{th}}$ Second ($s_n$)
Subtract total displacement in $(n - 1)$ seconds from total displacement in $n$ seconds:
$$s_n = x(n) - x(n-1) = \\left[v_0 n + \\frac{1}{2}a n^2\\right] - \\left[v_0(n-1) + \\frac{1}{2}a(n-1)^2\\right]$$
$$\\implies \\mathbf{s_n = v_0 + \\frac{a}{2}(2n - 1)}$$

<details class="flux-derivation-box" id="deriv-ch2-nth-second">
<summary><span class="flux-deriv-summary-left"><span class="flux-deriv-pill">Proof + SVG</span><span>Show Complete Step-by-Step Derivation (Displacement in n-th Second)</span></span><span class="flux-deriv-chevron" aria-hidden="true">▾</span></summary>
<div class="flux-derivation-body">
<div class="flux-deriv-diagram-frame">
<svg viewBox="0 0 520 178" class="flux-deriv-svg" role="img" aria-label="1D horizontal motion axis showing S_n, S_{n-1}, and n-th second displacement s_n">
<defs>
<marker id="deriv-ch2-nth-arrow-axis" markerWidth="8" markerHeight="6" refX="7" refY="3" orient="auto"><path d="M0,0 L8,3 L0,6 z" class="ds-axis-f" /></marker>
<marker id="deriv-ch2-nth-arrow-sn" markerWidth="7" markerHeight="5" refX="6" refY="2.5" orient="auto"><path d="M0,0 L7,2.5 L0,5 z" class="ds-rose-f" /></marker>
</defs>
<rect x="6" y="6" width="508" height="166" rx="12" class="ds-bg" stroke-width="1.4" />
<text x="260" y="26" text-anchor="middle" font-size="12" font-weight="800" font-family="Plus Jakarta Sans, sans-serif" class="ds-ink">1D Position Timeline for the n<tspan baseline-shift="super" font-size="8.5">th</tspan> Second Interval</text>
<line x1="48" y1="104" x2="482" y2="104" class="ds-axis" stroke-width="2" marker-end="url(#deriv-ch2-nth-arrow-axis)" />
<line x1="68" y1="96" x2="68" y2="112" class="ds-ink-s" stroke-width="2" />
<line x1="305" y1="96" x2="305" y2="112" class="ds-sky-s" stroke-width="2.2" />
<line x1="435" y1="96" x2="435" y2="112" class="ds-indigo-s" stroke-width="2.2" />
<line x1="307" y1="104" x2="431" y2="104" class="ds-rose-s" stroke-width="4" marker-end="url(#deriv-ch2-nth-arrow-sn)" />
<circle cx="68" cy="104" r="4" class="ds-ink" />
<circle cx="305" cy="104" r="4.2" class="ds-sky-f" />
<circle cx="435" cy="104" r="4.2" class="ds-indigo-f" />
<path d="M 68 78 L 68 68 L 435 68 L 435 78" fill="none" class="ds-indigo-s" stroke-width="1.7" />
<text x="251" y="60" text-anchor="middle" font-size="12" font-weight="800" class="ds-indigo-f ds-label">S<tspan dy="3" font-size="9">n</tspan><tspan dy="-3"> (total distance in n s)</tspan></text>
<path d="M 68 128 L 68 138 L 305 138 L 305 128" fill="none" class="ds-sky-s" stroke-width="1.7" />
<text x="186" y="154" text-anchor="middle" font-size="11.5" font-weight="800" class="ds-sky-f">S<tspan dy="3" font-size="9">n−1</tspan><tspan dy="-3"> (in n − 1 s)</tspan></text>
<text x="68" y="92" text-anchor="middle" font-size="10.5" font-weight="700" class="ds-muted">t = 0</text>
<text x="305" y="90" text-anchor="middle" font-size="10.5" font-weight="700" class="ds-sky-f ds-label">t = n − 1</text>
<text x="435" y="90" text-anchor="middle" font-size="10.5" font-weight="700" class="ds-indigo-f ds-label">t = n</text>
<text x="371" y="136" text-anchor="middle" font-size="11.5" font-weight="800" class="ds-rose-f">s<tspan dy="3" font-size="9">n</tspan><tspan dy="-3"> = S</tspan><tspan dy="3" font-size="9">n</tspan><tspan dy="-3"> − S</tspan><tspan dy="3" font-size="9">n−1</tspan></text>
<text x="490" y="108" font-size="11" font-weight="700" class="ds-muted">+x</text>
</svg>
</div>
<ol class="flux-deriv-steps">
<li><strong>Evaluate total displacement $S(t) = ut + \\frac{1}{2}at^2$ at $t = n$ and $t = n - 1$:</strong>
$$S_n = un + \\frac{1}{2}a n^2, \\qquad S_{n-1} = u(n - 1) + \\frac{1}{2}a(n - 1)^2$$</li>
<li><strong>Write the displacement covered strictly during the $n^{\\text{th}}$ second ($s_n = S_n - S_{n-1}$):</strong>
$$s_n = \\left[un + \\frac{1}{2}a n^2\\right] - \\left[u(n - 1) + \\frac{1}{2}a(n - 1)^2\\right]$$</li>
<li><strong>Expand $u(n - 1) = un - u$ and $(n - 1)^2 = n^2 - 2n + 1$ inside the second bracket:</strong>
$$s_n = un + \\frac{1}{2}a n^2 - \\left[un - u + \\frac{1}{2}a(n^2 - 2n + 1)\\right]$$</li>
<li><strong>Distribute $\\frac{1}{2}a$ over every term inside $(n^2 - 2n + 1)$:</strong>
$$s_n = un + \\frac{1}{2}a n^2 - \\left[un - u + \\frac{1}{2}a n^2 - a n + \\frac{1}{2}a\\right]$$</li>
<li><strong>Distribute the minus sign explicitly across the square bracket:</strong>
$$s_n = un + \\frac{1}{2}a n^2 - un + u - \\frac{1}{2}a n^2 + a n - \\frac{1}{2}a$$</li>
<li><strong>Cancel identical opposite pairs ($un - un = 0$ and $\\tfrac{1}{2}an^2 - \\tfrac{1}{2}an^2 = 0$):</strong>
$$s_n = u + a n - \\frac{1}{2}a$$</li>
<li><strong>Factor $\\frac{a}{2}$ out of the last two terms</strong> <span class="flux-deriv-note">(writing $an = \\frac{a}{2}(2n)$):</span>
$$s_n = u + \\frac{a}{2}(2n - 1)$$</li>
</ol>
</div>
</details>

* **Dimensional Note on $s_n$:** Written concisely, $s_n$ appears to mix $[LT^{-1}]$ and $[LT^{-2}]$, yet it is **100% dimensionally consistent** because an implicit unit time interval $\\tau = 1\\text{ s}$ multiplies $v_0$ and $\\tau^2 = 1\\text{ s}^2$ multiplies $\\frac{a}{2}$: $s_n = v_0(1\\text{ s}) + \\frac{a}{2}(2n-1)(1\\text{ s})^2$.
[\/DERIVATION]

[RESULT]
$$\\mathbf{v = v_0 + at} \\qquad \\mathbf{x - x_0 = v_0 t + \\frac{1}{2}at^2} \\qquad \\mathbf{v^2 = v_0^2 + 2a(x - x_0)} \\qquad \\mathbf{s_n = v_0 + \\frac{a}{2}(2n - 1)}$$

**Key Takeaway:** All four kinematic equations strictly assume **constant acceleration ($a = \\text{const}$)**. Whenever $a$ varies with time or position, switch immediately to direct integration via calculus (use the Interactive Studio above to watch secant chords converge onto tangents and compare $x\\text{–}v\\text{–}a$ curves).
[\/RESULT]
    `,
  },
  {
    id: 'xi-2-not-5',
    classLevel: 'XI',
    chapterNum: 2,
    category: 'derivations',
    title: "2.5 Free Fall Under Gravity & Galileo's Law of Odd Numbers",
    sourceBadge: 'NCERT Ch 2 §2.5',
    pyqTag: "NCERT Ch 2 • Free Fall & Galileo's Law",
    content: `
[STATEMENT]
An object released or projected vertically near Earth's surface under the sole influence of gravity (neglecting air resistance) is in **free fall**. Remarkably, all objects — regardless of mass — experience the **same downward acceleration $g \\approx 9.8\\text{ m s}^{-2}$**.

Choosing the upward direction as $+y$ sets **$a = -g$** continuously throughout upward ascent, the peak turnaround, and downward descent.
[\/STATEMENT]

[DERIVATION]
### 1. Vertical Projection from Ground ($y_0 = 0, v = +v_0$ upward, $a = -g$)
* **Time to Reach Peak ($t_{\\text{ascent}}$):** Set $v = 0$ in $v = v_0 - gt$:
  $$t_{\\text{ascent}} = \\frac{v_0}{g}$$
* **Maximum Height ($H_{\\max}$):** Set $v = 0$ in $v^2 = v_0^2 - 2gy$:
  $$H_{\\max} = \\frac{v_0^2}{2g}$$
* **Symmetry & Total Flight Time ($T_{\\text{flight}}$):** Returning to launch level sets $y = 0$:
  $$0 = v_0 T - \\frac{1}{2}gT^2 \\implies T_{\\text{flight}} = \\frac{2v_0}{g} = 2\\,t_{\\text{ascent}}$$
  Thus **$t_{\\text{ascent}} = t_{\\text{descent}}$**, and the speed upon returning to launch height is equal in magnitude ($-v_0$).

[DIAGRAM:XI11_CH2_FREEFALL_TRIPLE]

### 2. Galileo's Law of Odd Numbers (Body Dropped from Rest, $v_0 = 0$)
Divide total free-fall time into equal successive intervals $\\tau, 2\\tau, 3\\tau, 4\\tau, \\dots$:
* Total distance fallen by $t = n\\tau$: $y_n = \\frac{1}{2}g(n\\tau)^2 = n^2 \\left(\\frac{1}{2}g\\tau^2\\right) = n^2 y_1$.
* Distance fallen *specifically during* the $n^{\\text{th}}$ interval $\\Delta y_n = y_n - y_{n-1}$:
  $$\\Delta y_1 = 1^2 y_1 = 1\\,y_1$$
  $$\\Delta y_2 = (2^2 - 1^2)y_1 = 3\\,y_1$$
  $$\\Delta y_3 = (3^2 - 2^2)y_1 = 5\\,y_1$$
  $$\\Delta y_4 = (4^2 - 3^2)y_1 = 7\\,y_1$$
  $$\\implies \\mathbf{\\Delta y_1 : \\Delta y_2 : \\Delta y_3 : \\Delta y_4 : \\dots = 1 : 3 : 5 : 7 : \\dots}$$
[\/DERIVATION]

[RESULT]
$$H_{\\max} = \\frac{v_0^2}{2g} \\qquad T_{\\text{flight}} = \\frac{2v_0}{g} \\qquad \\Delta y_1 : \\Delta y_2 : \\Delta y_3 : \\dots = 1 : 3 : 5 : \\dots$$

**Key Takeaway:** At the highest point of vertical flight, **instantaneous velocity is momentarily zero ($v = 0$)** while **acceleration remains non-zero ($a = -g$)** — otherwise the ball would remain suspended mid-air forever!
[\/RESULT]
    `,
  },
  {
    id: 'xi-2-not-6',
    classLevel: 'XI',
    chapterNum: 2,
    category: 'derivations',
    title: '2.6 Stopping Distance, Reaction Time & Variable Acceleration',
    sourceBadge: 'NCERT Ch 2 Examples 2.6–2.8',
    pyqTag: 'NCERT Ch 2 • Stopping Distance & Calculus Strategy',
    content: `
[STATEMENT]
Three vital applied topics complete rationalised Class XI Ch 2: **(1) Braking Stopping Distance**, **(2) Human Reaction Time**, and **(3) Solving Non-Uniform Acceleration Problems** where constant-$a$ equations break down.
[\/STATEMENT]

[DERIVATION]
### 1. Stopping Distance & Highway Speed Trap
When brakes apply constant deceleration $a = -|a|$ to a vehicle moving at initial speed $v_0$ until $v = 0$:
$$0^2 - v_0^2 = 2(-|a|)\\,d_s \\implies \\mathbf{d_s = \\frac{v_0^2}{2|a|}}$$
* **Quadratic Scaling Law:** Since $d_s \\propto v_0^2$, **doubling vehicle speed multiplies braking distance by $4\\times$**, and tripling speed multiplies it by $9\\times$!
* **Total Stopping Distance Including Driver Reaction Time ($t_r$):** While the driver perceives a hazard and moves their foot to the pedal ($t_r$), the car rolls forward at constant speed $v_0$:
  $$\\mathbf{D_{\\text{total}} = d_{\\text{reaction}} + d_{\\text{braking}} = v_0\\,t_r + \\frac{v_0^2}{2|a|}}$$

### 2. Reaction Time via NCERT Ruler-Drop Method
Suppose a friend drops a vertical ruler from rest ($v_0 = 0$) and you catch it after it slips downward by distance $d$:
$$d = \\frac{1}{2}g\\,t_r^2 \\implies \\mathbf{t_r = \\sqrt{\\frac{2d}{g}}}$$

### 3. Variable Acceleration Calculus Decision Table
When acceleration is NOT constant ($a \\neq \\text{const}$), **never** use $v = u + at$ or $s = ut + \\frac{1}{2}at^2$. Choose the matching integration path:

| Given Functional Form | Differential Equation | Exact Calculus Solution Path |
| :--- | :---: | :--- |
| **$a(t)$ as a function of time** | $\\dfrac{dv}{dt} = a(t)$ | $v(t) = v_0 + \\int_0^t a(t)\\,dt$, then $x(t) = x_0 + \\int_0^t v(t)\\,dt$ |
| **$a(x)$ as a function of position** | $v\\,\\dfrac{dv}{dx} = a(x)$ | $\\int_{v_0}^v v\\,dv = \\int_{x_0}^x a(x)\\,dx \\implies \\dfrac{v^2 - v_0^2}{2} = \\int_{x_0}^x a(x)\\,dx$ |
| **$a(v)$ as a function of velocity** | $\\dfrac{dv}{dt} = a(v)$ | Separate variables: $\\int_{v_0}^v \\dfrac{dv}{a(v)} = \\int_0^t dt$ or $\\int_{v_0}^v \\dfrac{v\\,dv}{a(v)} = \\int_{x_0}^x dx$ |
[\/DERIVATION]

[RESULT]
$$d_s = \\frac{v_0^2}{2|a|} \\propto v_0^2 \\qquad D_{\\text{total}} = v_0 t_r + \\frac{v_0^2}{2|a|} \\qquad t_r = \\sqrt{\\frac{2d}{g}}$$

**Key Takeaway:** Check whether $a$ is strictly constant **before** reaching for $s = ut + \\frac{1}{2}at^2$. Whenever $x(t)$, $a(t)$, or $a(x)$ varies with $t$ or $x$, integrate directly using $v = \\frac{dx}{dt}$ or $v\\frac{dv}{dx} = a(x)$.
[\/RESULT]
    `,
  },

  /* ==========================================================================
     2. SELECTED NCERT EXAMPLES & EXERCISES (6 Rationalised Problems)
     ========================================================================== */
  {
    id: 'xi-2-ex-1',
    classLevel: 'XI',
    chapterNum: 2,
    category: 'examples',
    title: 'NCERT Example 2.1: Instantaneous vs Average Velocity for Quadratic Position x = a + bt²',
    sourceBadge: 'NCERT Example 2.1',
    pyqTag: 'NCERT Solved Example • Differentiation',
    content: `
[STATEMENT]
The position of an object moving along the $x$-axis is given by $x = a + bt^2$, where $a = 8.5\\text{ m}$, $b = 2.5\\text{ m s}^{-2}$, and $t$ is measured in seconds.
1. What is its **instantaneous velocity** at $t = 0\\text{ s}$ and $t = 2.0\\text{ s}$?
2. What is the **average velocity** between $t = 2.0\\text{ s}$ and $t = 4.0\\text{ s}$?
[\/STATEMENT]

[DERIVATION]
1. **Find velocity function via differentiation:**
   $$v(t) = \\frac{dx}{dt} = \\frac{d}{dt}(a + bt^2) = 0 + 2bt = 2(2.5)\\,t = 5.0\\,t\\text{ m s}^{-1}$$
   * At $t = 0\\text{ s}$: $v(0) = 5.0(0) = \\mathbf{0\\text{ m s}^{-1}}$.
   * At $t = 2.0\\text{ s}$: $v(2.0) = 5.0(2.0) = \\mathbf{10.0\\text{ m s}^{-1}}$.

2. **Compute average velocity on $[2.0\\text{ s}, 4.0\\text{ s}]$:**
   $$x(2.0) = a + b(2.0)^2 = a + 4.0b$$
   $$x(4.0) = a + b(4.0)^2 = a + 16.0b$$
   $$\\bar{v} = \\frac{x(4.0) - x(2.0)}{4.0 - 2.0} = \\frac{(a + 16.0b) - (a + 4.0b)}{2.0} = 6.0\\,b = 6.0 \\times 2.5 = \\mathbf{15.0\\text{ m s}^{-1}}$$
[\/DERIVATION]

[RESULT]
* $v(0\\text{ s}) = \\mathbf{0\\text{ m s}^{-1}}$, $\\;v(2.0\\text{ s}) = \\mathbf{10.0\\text{ m s}^{-1}}$
* $\\bar{v}_{2\\to 4} = \\mathbf{15.0\\text{ m s}^{-1}}$ (Notice $15.0 = \\frac{v(2)+v(4)}{2}$, true because $a = 2b = 5.0\\text{ m s}^{-2}$ is constant!)
[\/RESULT]
    `,
  },
  {
    id: 'xi-2-ex-2',
    classLevel: 'XI',
    chapterNum: 2,
    category: 'examples',
    title: 'NCERT Example 2.3: Multi-Storey Building Vertical Toss (Two-Stage vs Single-Equation)',
    sourceBadge: 'NCERT Example 2.3',
    pyqTag: 'NCERT Solved Example • Free Fall Sign Convention',
    content: `
[STATEMENT]
A ball is thrown vertically upwards with a velocity of $v_0 = 20\\text{ m s}^{-1}$ from the top of a multi-storey building of height $25.0\\text{ m}$ above ground (take $g = 10\\text{ m s}^{-2}$).
1. How high will the ball rise **above the ground**?
2. How long will it take before the ball **hits the ground**?
[\/STATEMENT]

[DERIVATION]
Set origin at ground ($y_{\\text{ground}} = 0$), launch roof $y_0 = +25\\text{ m}$, upward positive ($+y$), so $v_0 = +20\\text{ m s}^{-1}$ and $a = -g = -10\\text{ m s}^{-2}$.

### Method A (Single Unified Coordinate Equation — Fastest!)
1. **Peak height above roof ($\\Delta y_{\\text{up}}$):** At peak $v = 0$:
   $$0^2 - 20^2 = 2(-10)\\,\\Delta y_{\\text{up}} \\implies \\Delta y_{\\text{up}} = \\frac{400}{20} = 20\\text{ m}$$
   Total maximum height above ground: $H_{\\max} = 25 + 20 = \\mathbf{45\\text{ m}}$.
2. **Total time to hit ground ($y = 0$):**
   $$y - y_0 = v_0 t + \\frac{1}{2}at^2 \\implies 0 - 25 = 20t - 5t^2$$
   $$5t^2 - 20t - 25 = 0 \\implies t^2 - 4t - 5 = 0 \\implies (t - 5)(t + 1) = 0$$
   Rejecting $t = -1\\text{ s}$, we get **$t = 5\\text{ s}$**.

### Method B (Two-Stage Verification)
* Stage 1 (roof $\\to$ peak, $v=0$): $t_1 = \\frac{v_0}{g} = \\frac{20}{10} = 2\\text{ s}$.
* Stage 2 (peak at $45\\text{ m} \\to$ ground): $45 = \\frac{1}{2}(10)t_2^2 \\implies t_2^2 = 9 \\implies t_2 = 3\\text{ s}$.
* Total flight time: $t = t_1 + t_2 = 2 + 3 = \\mathbf{5\\text{ s}}$ (Exact match!).
[\/DERIVATION]

[RESULT]
* **(1) Maximum height above ground:** $\\mathbf{45\\text{ m}}$ ($20\\text{ m}$ above the roof).
* **(2) Total time to hit ground:** $\\mathbf{5\\text{ s}}$.
[\/RESULT]
    `,
  },
  {
    id: 'xi-2-ex-3',
    classLevel: 'XI',
    chapterNum: 2,
    category: 'examples',
    title: 'NCERT Exercise 2.6: Highway Stopping Distance, Retardation & Speed Scaling',
    sourceBadge: 'NCERT Ex 2.6 (Rationalised)',
    pyqTag: 'NCERT Solved Numerical • Braking Kinematics',
    content: `
[STATEMENT]
A car moving along a straight highway with a speed of $126\\text{ km h}^{-1}$ is brought to a stop within a distance of $200\\text{ m}$.
1. What is the uniform **retardation** of the car and **how long** does it take to stop?
2. If the same car were travelling at double the initial speed ($252\\text{ km h}^{-1}$) under identical braking force, what distance would it need to stop?
[\/STATEMENT]

[DERIVATION]
1. **Convert speed to SI units:**
   $$v_0 = 126\\text{ km h}^{-1} = 126 \\times \\frac{5}{18} = 35\\text{ m s}^{-1}, \\qquad v = 0, \\qquad s = 200\\text{ m}$$

2. **Find uniform retardation ($a$) via $v^2 = v_0^2 + 2as$:**
   $$0 - 35^2 = 2\\,a\\,(200) \\implies a = -\\frac{1225}{400} = \\mathbf{-3.06\\text{ m s}^{-2}}$$

3. **Find stopping time ($t$) via $v = v_0 + at$:**
   $$0 = 35 - 3.0625\\,t \\implies t = \\frac{35}{3.0625} = \\mathbf{11.4\\text{ s}}$$

4. **Doubling initial speed ($v_0' = 2v_0$):**
   Since braking stopping distance $d_s = \\dfrac{v_0^2}{2|a|} \\propto v_0^2$:
   $$d_s' = 4\\,d_s = 4 \\times 200\\text{ m} = \\mathbf{800\\text{ m}}$$
[\/DERIVATION]

[RESULT]
* **(1) Retardation:** $\\mathbf{3.06\\text{ m s}^{-2}}$ ($a = -3.06\\text{ m s}^{-2}$), **Stopping Time:** $\\mathbf{11.4\\text{ s}}$.
* **(2) At double speed:** Stopping distance quadruples to $\\mathbf{800\\text{ m}}$.
[\/RESULT]
    `,
  },
  {
    id: 'xi-2-exc-1',
    classLevel: 'XI',
    chapterNum: 2,
    category: 'exercises',
    title: 'NCERT Example 2.6: Calculating Human Reaction Time via Ruler-Drop Method',
    sourceBadge: 'NCERT Example 2.6',
    pyqTag: 'NCERT Activity • Free-Fall Reaction Time',
    content: `
[STATEMENT]
Reaction time is the time a person takes to observe, think, and act. Your friend holds a vertical scale just above your open fingers and drops it without warning. The ruler slips vertically downward by **$d = 21.0\\text{ cm}$** before you catch it. Calculate your **reaction time ($t_r$)** (take $g = 9.8\\text{ m s}^{-2}$).
[\/STATEMENT]

[DERIVATION]
1. **Identify initial parameters:**
   The ruler is dropped from rest ($v_0 = 0$) and falls freely under gravity ($a = +g = 9.8\\text{ m s}^{-2}$ taking downward positive) by distance $d = 21.0\\text{ cm} = 0.21\\text{ m}$.

2. **Apply 2nd kinematic equation ($d = v_0 t_r + \\frac{1}{2}g t_r^2$):**
   $$0.21 = 0 + \\frac{1}{2}(9.8)\\,t_r^2$$
   $$t_r = \\sqrt{\\frac{2d}{g}} = \\sqrt{\\frac{2 \\times 0.21}{9.8}} = \\sqrt{\\frac{0.42}{9.8}} = \\sqrt{0.04286}$$
   $$t_r \\approx 0.207\\text{ s} \\approx \\mathbf{0.2\\text{ s}}$$
[\/DERIVATION]

[RESULT]
$$\\mathbf{t_r = \\sqrt{\\frac{2d}{g}} \\approx 0.21\\text{ s} \\; (\\approx 0.2\\text{ s})}$$
Notice why doubling reaction time ($0.2\\text{ s} \\to 0.4\\text{ s}$) would require catching the ruler $4\\times$ farther down ($84\\text{ cm}$)!
[\/RESULT]
    `,
  },
  {
    id: 'xi-2-exc-2',
    classLevel: 'XI',
    chapterNum: 2,
    category: 'exercises',
    title: 'Reversing Particle Trap: Total Distance vs Net Displacement from x(t) = t³ − 6t² + 9t',
    sourceBadge: 'CBSE / JEE Foundation',
    pyqTag: 'NCERT Calculus • Distance vs Displacement',
    content: `
[STATEMENT]
A particle moves along the $x$-axis according to $x(t) = t^3 - 6t^2 + 9t$ (with $x$ in metres and $t$ in seconds).
1. Find the instants when the particle momentarily **stops and reverses direction**.
2. Compute its **net displacement** and **total distance travelled** during the interval $t = 0\\text{ s}$ to $t = 4\\text{ s}$.
[\/STATEMENT]

[DERIVATION]
1. **Locate turning points where velocity $v(t) = 0$:**
   $$v(t) = \\frac{dx}{dt} = 3t^2 - 12t + 9 = 3(t^2 - 4t + 3) = 3(t - 1)(t - 3)$$
   Thus $v = 0$ at **$t = 1\\text{ s}$** and **$t = 3\\text{ s}$**.

2. **Evaluate positions at boundary and turning instants ($0, 1, 3, 4$):**
   * $x(0) = 0\\text{ m}$
   * $x(1) = 1^3 - 6(1)^2 + 9(1) = \\mathbf{+4\\text{ m}}$
   * $x(3) = 3^3 - 6(3)^2 + 9(3) = 27 - 54 + 27 = \\mathbf{0\\text{ m}}$
   * $x(4) = 4^3 - 6(4)^2 + 9(4) = 64 - 96 + 36 = \\mathbf{+4\\text{ m}}$

3. **Compute Net Displacement vs Total Path Length:**
   * **Net Displacement:** $\\Delta x = x(4) - x(0) = 4 - 0 = \\mathbf{4\\text{ m}}$.
   * **Total Distance (sum absolute segments between turns):**
     * $0 \\to 1\\text{ s}$: $|4 - 0| = 4\\text{ m}$
     * $1 \\to 3\\text{ s}$: $|0 - 4| = 4\\text{ m}$ (moved backward!)
     * $3 \\to 4\\text{ s}$: $|4 - 0| = 4\\text{ m}$
     $$\\text{Total Distance} = 4 + 4 + 4 = \\mathbf{12\\text{ m}}$$
[\/DERIVATION]

[RESULT]
* **Turning Instants:** $t = 1\\text{ s}$ and $t = 3\\text{ s}$.
* **Net Displacement:** $\\mathbf{4\\text{ m}}$, **Total Distance Travelled:** $\\mathbf{12\\text{ m}}$.

**Key Takeaway:** Always solve $v(t) = 0$ inside $[t_1, t_2]$ before calculating distance — simply computing $|x(t_2) - x(t_1)|$ gives displacement, not path length!
[\/RESULT]
    `,
  },
  {
    id: 'xi-2-exc-3',
    classLevel: 'XI',
    chapterNum: 2,
    category: 'exercises',
    title: "Galileo's Ratio & nth-Second Distance During Vertical Free Fall",
    sourceBadge: 'NCERT Ch 2 Extension',
    pyqTag: 'NCERT Exercise • Free Fall & s_n',
    content: `
[STATEMENT]
A stone is dropped from rest ($u = 0$) from a tall bridge (take $g = 10\\text{ m s}^{-2}$):
1. If the stone covers distance $x$ in the **first $2\\text{ s}$** and distance $y$ in the **next $2\\text{ s}$**, prove that $y = 3x$.
2. Compute the exact numerical distance covered by the stone specifically in the **$5^{\\text{th}}$ second** ($t = 4\\text{ s}$ to $t = 5\\text{ s}$).
[\/STATEMENT]

[DERIVATION]
1. **Verify $y = 3x$ ($\\tau = 2\\text{ s}$ equal intervals):**
   * First $2\\text{ s}$ ($0 \\to 2\\text{ s}$): $x = \\frac{1}{2}g(2)^2 = \\frac{1}{2}(10)(4) = 20\\text{ m}$.
   * Total distance in first $4\\text{ s}$ ($0 \\to 4\\text{ s}$): $s_4 = \\frac{1}{2}(10)(4)^2 = 80\\text{ m}$.
   * Distance in next $2\\text{ s}$ ($2\\text{ s} \\to 4\\text{ s}$): $y = s_4 - x = 80 - 20 = 60\\text{ m}$.
   * Ratio: $\\dfrac{y}{x} = \\dfrac{60}{20} = 3 \\implies \\mathbf{y = 3x}$ (confirming Galileo's $1:3:5$ odd-number law!).

2. **Distance during the $5^{\\text{th}}$ second ($n = 5$):**
   Using $s_n = u + \\dfrac{g}{2}(2n - 1)$ with $u = 0$:
   $$s_5 = 0 + \\frac{10}{2}[2(5) - 1] = 5 \\times 9 = \\mathbf{45\\text{ m}}$$
   (Equivalently, $\\frac{1}{2}g(5^2 - 4^2) = 5(25 - 16) = 45\\text{ m}$; using $g=9.8\\text{ m s}^{-2}$ yields $44.1\\text{ m}$.)
[\/DERIVATION]

[RESULT]
* **(1)** $\\mathbf{y = 3x}$ ($20\\text{ m}$ and $60\\text{ m}$).
* **(2)** Distance in $5^{\\text{th}}$ second $= \\mathbf{45\\text{ m}}$ (for $g = 10\\text{ m s}^{-2}$).
[\/RESULT]
    `,
  },

  /* ==========================================================================
     3. CBQ / JEE / NEET FOUNDATION QUESTIONS (10 Competency-Based Questions)
     ========================================================================== */
  {
    id: 'xi-2-cbq-1',
    classLevel: 'XI',
    chapterNum: 2,
    category: 'competitive',
    title: 'CBQ 1: Assertion–Reasoning on Peak Velocity Zero & Negative Acceleration',
    sourceBadge: 'CBSE Assertion–Reasoning',
    pyqTag: 'CBQ • Free Fall & Sign Rule',
    content: `
**Assertion (A):** At the highest point of a ball thrown vertically upward, its instantaneous velocity is zero while its acceleration remains non-zero ($-g$).  
**Reason (R):** A body moving along a straight line with negative acceleration ($a < 0$) must always slow down.

Choose the correct option and explain briefly:
* **(a)** Both A and R are true, and R explains A.
* **(b)** Both A and R are true, but R does not explain A.
* **(c)** A is true, R is false.
* **(d)** Both A and R are false.

<details class="mt-3 p-3 rounded-xl bg-slate-100 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 cursor-pointer">
  <summary class="font-bold text-indigo-700 dark:text-cyan-400">Show Step-by-Step Solution & Answer</summary>
  <div class="mt-2 space-y-2 text-sm">
    <ul>
      <li><strong>Evaluate Assertion (A): TRUE.</strong> At the topmost point, velocity reverses from $+v$ to $-v$, passing momentarily through $v = 0$, while Earth's gravity continues pulling downward so $a = -g \\approx -9.8\\text{ m s}^{-2} \\neq 0$.</li>
      <li><strong>Evaluate Reason (R): FALSE.</strong> A particle slows down only when velocity and acceleration have <strong>opposite signs</strong> ($v \\cdot a < 0$). During downward fall (taking $+y$ upward), $v < 0$ AND $a = -g < 0$, so $v \\cdot a > 0$ and the ball <strong>speeds up</strong> despite negative acceleration!</li>
    </ul>
    <p><strong>Correct Option: (c) A is true, R is false.</strong></p>
  </div>
</details>
    `,
  },
  {
    id: 'xi-2-cbq-2',
    classLevel: 'XI',
    chapterNum: 2,
    category: 'competitive',
    title: 'CBQ 2: Highway Case Study — Reaction Distance + Braking on Dry vs Wet Roads',
    sourceBadge: 'CBSE Case Study (4-Mark)',
    pyqTag: 'CBQ • Stopping Distance Case Study',
    content: `
A car approaches a red signal on a straight road at **$v_0 = 72\\text{ km h}^{-1}$**. The driver's reaction time is **$t_r = 0.60\\text{ s}$**.
1. Calculate the **reaction distance** travelled before the brakes engage.
2. On a dry road, braking produces uniform deceleration $|a_{\\text{dry}}| = 5.0\\text{ m s}^{-2}$. Find total stopping distance ($D_{\\text{dry}}$).
3. On a wet monsoon road, maximum deceleration drops to half ($|a_{\\text{wet}}| = 2.5\\text{ m s}^{-2}$). Find the new total stopping distance ($D_{\\text{wet}}$).

<details class="mt-3 p-3 rounded-xl bg-slate-100 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 cursor-pointer">
  <summary class="font-bold text-indigo-700 dark:text-cyan-400">Show Step-by-Step Solution & Answer</summary>
  <div class="mt-2 space-y-2 text-sm">
    <p>Initial speed in SI: $v_0 = 72 \\times \\dfrac{5}{18} = 20\\text{ m s}^{-1}$.</p>
    <ol>
      <li><strong>Reaction distance:</strong> $d_r = v_0 t_r = 20 \\times 0.60 = \\mathbf{12\\text{ m}}$.</li>
      <li><strong>Dry road braking + total:</strong> $d_{s,\\text{dry}} = \\dfrac{v_0^2}{2|a_{\\text{dry}}|} = \\dfrac{20^2}{2(5.0)} = 40\\text{ m} \\implies D_{\\text{dry}} = 12 + 40 = \\mathbf{52\\text{ m}}$.</li>
      <li><strong>Wet road braking + total:</strong> $d_{s,\\text{wet}} = \\dfrac{20^2}{2(2.5)} = 80\\text{ m} \\implies D_{\\text{wet}} = 12 + 80 = \\mathbf{92\\text{ m}}$.</li>
    </ol>
  </div>
</details>
    `,
  },
  {
    id: 'xi-2-cbq-3',
    classLevel: 'XI',
    chapterNum: 2,
    category: 'competitive',
    title: 'CBQ 3: Diagnostic Graph Audit — Spotting Physically Impossible Motion Plots',
    sourceBadge: 'NCERT Exemplar / CBSE Pattern',
    pyqTag: 'CBQ • Impossible Graphs',
    content: `
Explain strictly why each of the following four graphical sketches is **physically impossible** for a real particle in 1D motion:
* **(i)** A circle-shaped closed loop on a position–time ($x\\text{–}t$) plane.
* **(ii)** Speed–time graph dropping below the horizontal time axis (negative values of speed).
* **(iii)** Total path length (distance) versus time curve that bends downward with a negative slope.
* **(iv)** A $v\\text{–}t$ plot containing an instantaneous vertical jump from $+10\\text{ m s}^{-1}$ to $-10\\text{ m s}^{-1}$ at a single $t_0$.

<details class="mt-3 p-3 rounded-xl bg-slate-100 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 cursor-pointer">
  <summary class="font-bold text-indigo-700 dark:text-cyan-400">Show Step-by-Step Diagnostic Explanations</summary>
  <div class="mt-2 space-y-2 text-sm">
    <ul>
      <li><strong>(i) Closed $x\\text{–}t$ loop:</strong> A vertical line cuts the loop at two $x$-values — a particle cannot occupy two positions simultaneously at one instant $t$ (nor can time flow backward along the lower half).</li>
      <li><strong>(ii) Negative speed:</strong> Speed is the magnitude $|v| \\ge 0$ and can never be negative (only velocity can be negative).</li>
      <li><strong>(iii) Decreasing total path length:</strong> Total distance travelled accumulates positively and is always non-decreasing ($ds = |v|dt \\ge 0$).</li>
      <li><strong>(iv) Vertical step in $v\\text{–}t$:</strong> A vertical tangent implies $\\dfrac{dv}{dt} = a \\to \\infty$, requiring an impossible infinite force on a particle of mass $m$.</li>
    </ul>
  </div>
</details>
    `,
  },
  {
    id: 'xi-2-cbq-4',
    classLevel: 'XI',
    chapterNum: 2,
    category: 'competitive',
    title: 'CBQ 4: Final Velocity from Signed Area Under a Piecewise a–t Graph',
    sourceBadge: 'NEET / CBSE Graphical Case',
    pyqTag: 'CBQ • Signed Area of a–t Curve',
    content: `
A particle starts from rest ($v(0) = 0$) and moves along the $+x$ axis with acceleration $a(t)$ given piecewise as:
* $a = +4\\text{ m s}^{-2}$ for $0 \\le t < 4\\text{ s}$,
* $a = 0$ for $4 \\le t < 6\\text{ s}$,
* $a = -5\\text{ m s}^{-2}$ for $6 \\le t \\le 10\\text{ s}$.

Find the velocity of the particle at **$t = 6\\text{ s}$** and **$t = 10\\text{ s}$**, and state whether it reverses direction before $t = 10\\text{ s}$.

<details class="mt-3 p-3 rounded-xl bg-slate-100 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 cursor-pointer">
  <summary class="font-bold text-indigo-700 dark:text-cyan-400">Show Step-by-Step Solution & Answer</summary>
  <div class="mt-2 space-y-2 text-sm">
    <p>Change in velocity equals signed area under the $a\\text{–}t$ curve ($\\Delta v = \\int a\\,dt$):</p>
    <ul>
      <li><strong>At $t = 6\\text{ s}$:</strong> $v(6) = 0 + (+4)(4) + (0)(2) = \\mathbf{+16\\text{ m s}^{-1}}$.</li>
      <li><strong>At $t = 10\\text{ s}$:</strong> $\\Delta v_{6\\to 10} = (-5)(4) = -20\\text{ m s}^{-1} \\implies v(10) = 16 - 20 = \\mathbf{-4\\text{ m s}^{-1}}$.</li>
      <li><strong>Direction reversal check:</strong> Since velocity changed from $+16$ to $-4\\text{ m s}^{-1}$ during $[6, 10]\\text{ s}$, it momentarily stopped at $16 - 5(t - 6) = 0 \\implies t = \\mathbf{9.2\\text{ s}}$ and reversed!</li>
    </ul>
  </div>
</details>
    `,
  },
  {
    id: 'xi-2-cbq-5',
    classLevel: 'XI',
    chapterNum: 2,
    category: 'competitive',
    title: 'CBQ 5: JEE / NEET Calculus Classic — Proving Retardation a = −2αv³ from t = αx² + βx',
    sourceBadge: 'JEE Main / NEET Classic',
    pyqTag: 'CBQ • Implicit Differentiation',
    content: `
The relation between time $t$ and displacement $x$ for a moving body is given by:
$$t = \\alpha\\,x^2 + \\beta\\,x$$
where $\\alpha$ and $\\beta$ are positive constants. Express the instantaneous **acceleration ($a$)** strictly in terms of velocity $v$ and constant $\\alpha$.

<details class="mt-3 p-3 rounded-xl bg-slate-100 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 cursor-pointer">
  <summary class="font-bold text-indigo-700 dark:text-cyan-400">Show Step-by-Step Solution & Answer</summary>
  <div class="mt-2 space-y-2 text-sm">
    <p><strong>Step 1:</strong> Differentiate $t = \\alpha x^2 + \\beta x$ with respect to $x$:</p>
    $$\\frac{dt}{dx} = 2\\alpha x + \\beta \\implies v = \\frac{dx}{dt} = (2\\alpha x + \\beta)^{-1}$$
    <p><strong>Step 2:</strong> Differentiate both sides with respect to time $t$ using chain rule ($\\frac{dx}{dt} = v$):</p>
    $$a = \\frac{dv}{dt} = -1\\cdot(2\\alpha x + \\beta)^{-2}\\cdot \\left(2\\alpha\\frac{dx}{dt}\\right) = -v^2 (2\\alpha v) = \\mathbf{-2\\alpha v^3}$$
    <p><strong>Answer:</strong> Acceleration is $a = -2\\alpha v^3$ (negative sign indicates retardation proportional to $v^3$).</p>
  </div>
</details>
    `,
  },
  {
    id: 'xi-2-cbq-6',
    classLevel: 'XI',
    chapterNum: 2,
    category: 'competitive',
    title: 'CBQ 6: Reading Acceleration a = v(dv/dx) Directly from a Linear v–x Plot',
    sourceBadge: 'JEE Main 2021 / NCERT Edge',
    pyqTag: 'CBQ • v–x Chain Rule',
    content: `
For a particle moving along the $+x$ axis, its velocity $v$ decreases linearly with position $x$ from **$v = 20\\text{ m s}^{-1}$ at $x = 0$** down to **$v = 0\\text{ m s}^{-1}$ at $x = 10\\text{ m}$**. Find the instantaneous acceleration of the particle when it passes **$x = 4\\text{ m}$**.

<details class="mt-3 p-3 rounded-xl bg-slate-100 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 cursor-pointer">
  <summary class="font-bold text-indigo-700 dark:text-cyan-400">Show Step-by-Step Solution & Answer</summary>
  <div class="mt-2 space-y-2 text-sm">
    <p><strong>Step 1:</strong> Write the straight-line $v(x)$ equation:</p>
    $$\\text{Slope } \\frac{dv}{dx} = \\frac{0 - 20}{10 - 0} = -2\\text{ s}^{-1} \\implies v(x) = 20 - 2x$$
    <p><strong>Step 2:</strong> Evaluate velocity at $x = 4\\text{ m}$: $v(4) = 20 - 2(4) = 12\\text{ m s}^{-1}$.</p>
    <p><strong>Step 3:</strong> Apply kinematic chain rule $a = v\\,\\dfrac{dv}{dx}$:</p>
    $$a(4) = (12\\text{ m s}^{-1}) \\times (-2\\text{ s}^{-1}) = \\mathbf{-24\\text{ m s}^{-2}}$$
  </div>
</details>
    `,
  },
  {
    id: 'xi-2-cbq-7',
    classLevel: 'XI',
    chapterNum: 2,
    category: 'competitive',
    title: 'CBQ 7: Resolving the Dimensional Check Paradox in s_n = u + ½a(2n − 1)',
    sourceBadge: 'CBSE Conceptual Diagnostic',
    pyqTag: 'CBQ • Dimensional Homogeneity Trap',
    content: `
A student writes the formula for distance travelled in the $n^{\\text{th}}$ second as $s_n = u + \\dfrac{a}{2}(2n - 1)$ and claims *"This formula is dimensionally wrong because LHS has $[L]$, the first RHS term has $[L T^{-1}]$, and the second term has $[L T^{-2}]$!"* How do you resolve this paradox mathematically?

<details class="mt-3 p-3 rounded-xl bg-slate-100 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 cursor-pointer">
  <summary class="font-bold text-indigo-700 dark:text-cyan-400">Show Step-by-Step Resolution</summary>
  <div class="mt-2 space-y-2 text-sm">
    <p>The student forgot that $s_n = x(n) - x(n - 1)$ uses an interval $\\Delta t = n - (n - 1) = \\mathbf{1\\text{ s}}$ (say $\\tau = 1\\text{ s}$) and a factor $n^2 - (n-1)^2 = (2n - 1)\\tau^2$:</p>
    $$s_n = u\\,(1\\text{ s}) + \\frac{a}{2}(2n - 1)\\,(1\\text{ s})^2$$
    <p>Checking explicit dimensions of each hidden time-scaled term:</p>
    <ul>
      <li>$[u \\cdot 1\\text{ s}] = [L T^{-1}][T] = [L]$</li>
      <li>$[\\frac{a}{2}(2n-1)(1\\text{ s})^2] = [L T^{-2}][T^2] = [L]$</li>
    </ul>
    <p><strong>Conclusion:</strong> Every term carries dimension $[L]$ — the formula is completely dimensionally consistent once the hidden $1\\text{ s}$ interval factor is shown.</p>
  </div>
</details>
    `,
  },
  {
    id: 'xi-2-cbq-8',
    classLevel: 'XI',
    chapterNum: 2,
    category: 'competitive',
    title: 'CBQ 8: Two Balls Thrown Up & Down Simultaneously from a Cliff',
    sourceBadge: 'NCERT Exemplar / JEE Main',
    pyqTag: 'CBQ • Simultaneous Free Fall',
    content: `
From the top of a tall vertical tower, **Ball A** is thrown straight **upward** with speed $u = 15\\text{ m s}^{-1}$ and, at the exact same instant, **Ball B** is thrown straight **downward** from the same point with the same speed $u = 15\\text{ m s}^{-1}$. Before either ball hits the ground, find their vertical separation at **$t = 3.0\\text{ s}$** (take $g = 10\\text{ m s}^{-2}$).

<details class="mt-3 p-3 rounded-xl bg-slate-100 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 cursor-pointer">
  <summary class="font-bold text-indigo-700 dark:text-cyan-400">Show Step-by-Step Solution & Answer</summary>
  <div class="mt-2 space-y-2 text-sm">
    <p>Taking upward as $+y$ from tower top ($y_0 = 0$) and $a = -g$ for both balls independently:</p>
    <ul>
      <li>Position of Ball A: $y_A(t) = +ut - \\dfrac{1}{2}gt^2$</li>
      <li>Position of Ball B: $y_B(t) = -ut - \\dfrac{1}{2}gt^2$</li>
    </ul>
    <p>Subtract to find vertical separation $\\Delta y = y_A - y_B$ (the $-\\frac{1}{2}gt^2$ terms cancel completely!):</p>
    $$\\Delta y = 2ut = 2(15)(3.0) = \\mathbf{90\\text{ m}}$$
    <p><strong>Insight:</strong> Notice the separation grows linearly at $2ut$ completely independent of $g$!</p>
  </div>
</details>
    `,
  },
  {
    id: 'xi-2-cbq-9',
    classLevel: 'XI',
    chapterNum: 2,
    category: 'competitive',
    title: 'CBQ 9: Variable Acceleration Integration — Speed & Displacement from a(t) = 6t − 12',
    sourceBadge: 'NEET / CBSE Competency',
    pyqTag: 'CBQ • Non-Uniform Acceleration',
    content: `
A particle starts at $x(0) = 0$ with initial velocity **$v_0 = +12\\text{ m s}^{-1}$** along the $x$-axis under time-varying acceleration **$a(t) = 6t - 12\\text{ m s}^{-2}$**.
1. Derive $v(t)$ and find when the particle **momentarily comes to rest**.
2. Compute the net **displacement** of the particle between $t = 0\\text{ s}$ and $t = 4\\text{ s}$.

<details class="mt-3 p-3 rounded-xl bg-slate-100 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 cursor-pointer">
  <summary class="font-bold text-indigo-700 dark:text-cyan-400">Show Step-by-Step Solution & Answer</summary>
  <div class="mt-2 space-y-2 text-sm">
    <p><strong>Step 1 (Integrate $a(t)$ to find $v(t)$):</strong></p>
    $$v(t) - 12 = \\int_0^t (6t - 12)\\,dt = 3t^2 - 12t \\implies v(t) = 3t^2 - 12t + 12 = 3(t - 2)^2\\text{ m s}^{-1}$$
    Setting $v(t) = 0$ gives **$t = 2\\text{ s}$**! (Notice $v(t) = 3(t-2)^2 \\ge 0$ always — it pauses at $t=2\\text{ s}$ without ever reversing backward!)
    <p><strong>Step 2 (Integrate $v(t)$ on $[0, 4]\\text{ s}$):</strong></p>
    $$\\Delta x = \\int_0^4 (3t^2 - 12t + 12)\\,dt = \\left[t^3 - 6t^2 + 12t\\right]_0^4 = 64 - 96 + 48 = \\mathbf{16\\text{ m}}$$
  </div>
</details>
    `,
  },
  {
    id: 'xi-2-cbq-10',
    classLevel: 'XI',
    chapterNum: 2,
    category: 'competitive',
    title: 'CBQ 10: Total Drop Height from Last-Second Free Fall Fraction (7H/16)',
    sourceBadge: 'JEE Main / NEET Pattern',
    pyqTag: 'CBQ • Free Fall Last-Second Distance',
    content: `
A stone dropped freely from rest from the top of a cliff falls through **$\\dfrac{7}{16}$ of the total height $H$** during the **very last second** of its motion. Calculate the **total time of fall ($T$)** and the **height of the cliff ($H$)** (take $g = 10\\text{ m s}^{-2}$).

<details class="mt-3 p-3 rounded-xl bg-slate-100 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 cursor-pointer">
  <summary class="font-bold text-indigo-700 dark:text-cyan-400">Show Step-by-Step Solution & Answer</summary>
  <div class="mt-2 space-y-2 text-sm">
    <p>In time $T$, $H = \\dfrac{1}{2}gT^2$. During the preceding $(T - 1)$ seconds, the stone covers $H - \\dfrac{7}{16}H = \\dfrac{9}{16}H$:</p>
    $$\\frac{9}{16} H = \\frac{1}{2}g(T - 1)^2$$
    <p>Divide by $H = \\frac{1}{2}gT^2$ and take positive square root:</p>
    $$\\frac{(T - 1)^2}{T^2} = \\frac{9}{16} \\implies \\frac{T - 1}{T} = \\frac{3}{4} \\implies 4T - 4 = 3T \\implies \\mathbf{T = 4\\text{ s}}$$
    <p><strong>Cliff Height:</strong> $H = \\dfrac{1}{2}(10)(4)^2 = \\mathbf{80\\text{ m}}$.</p>
  </div>
</details>
    `,
  },
];
