import type { PhysicsEntry, PrebuiltDiagram } from './types';

export const CLASS11_CH13_DRIVE_LINK =
  'https://drive.google.com/drive/folders/1-fluxlab-class11-ch13-oscillations';

export const CLASS11_CH13_DIAGRAMS: Record<string, PrebuiltDiagram> = {
  XI11_CH13_REFERENCE_CIRCLE: {
    caption:
      'Figure 13.1: Uniform Circular Motion Reference Circle of radius A projecting onto the horizontal x-axis as x(t) = A cos(ωt + φ) — showing why 0 → A/2 takes T/12 (30° arc) while A/2 → A takes T/6 (60° arc).',
    svg: `
      <svg viewBox="0 0 680 278" class="w-full h-auto max-w-[680px] mx-auto select-none" role="img" aria-label="Reference circle of radius A illustrating uniform circular motion projecting onto horizontal simple harmonic motion along the x-axis with T/12 and T/6 angle sectors">
        <defs>
          <marker id="xi11-c13-ax" markerWidth="7" markerHeight="5" refX="6" refY="2.5" orient="auto">
            <polygon points="0,0 7,2.5 0,5" fill="#475569" />
          </marker>
          <marker id="xi11-c13-cy" markerWidth="7" markerHeight="5" refX="6" refY="2.5" orient="auto">
            <polygon points="0,0 7,2.5 0,5" fill="#0284c7" />
          </marker>
        </defs>

        <rect width="680" height="278" rx="16" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5" />
        <text x="340" y="24" text-anchor="middle" fill="#0f172a" font-size="13.5" font-weight="800" font-family="Plus Jakarta Sans, sans-serif">Reference Circle Proof: SHM as Projection of Uniform Circular Motion</text>

        <!-- LEFT: Reference Circle & Horizontal Shadow Projection -->
        <rect x="20" y="40" width="380" height="222" rx="12" fill="#ffffff" stroke="#e2e8f0" />

        <!-- Axes -->
        <line x1="88" y1="138" x2="312" y2="138" stroke="#475569" stroke-width="1.6" marker-end="url(#xi11-c13-ax)" />
        <line x1="200" y1="226" x2="200" y2="50" stroke="#475569" stroke-width="1.6" marker-end="url(#xi11-c13-ax)" />
        <text x="316" y="142" fill="#0f172a" font-size="9.5" font-weight="800">+A</text>
        <text x="74" y="142" text-anchor="end" fill="#0f172a" font-size="9.5" font-weight="800">−A</text>

        <!-- Circle center (200, 138), radius 74 -->
        <circle cx="200" cy="138" r="74" fill="#f8fafc" stroke="#0284c7" stroke-width="2.4" />

        <!-- Radius vector at 52 deg above +x -->
        <!-- x = 200 + 74*cos(52) = 245.6, y = 138 - 74*sin(52) = 79.7 -->
        <line x1="200" y1="138" x2="245.6" y2="79.7" stroke="#4f46e5" stroke-width="2.8" marker-end="url(#xi11-c13-cy)" />
        <circle cx="245.6" cy="79.7" r="5.5" fill="#4f46e5" stroke="#ffffff" stroke-width="1.4" />
        <text x="256" y="76" fill="#312e81" font-size="9.5" font-weight="800">P(t)</text>

        <!-- Vertical dashed drop onto horizontal track at y = 240 -->
        <line x1="245.6" y1="79.7" x2="245.6" y2="238" stroke="#e11d48" stroke-width="1.6" stroke-dasharray="4 3" />

        <!-- Horizontal Shadow Track at y=240 -->
        <line x1="126" y1="240" x2="274" y2="240" stroke="#334155" stroke-width="2.6" />
        <line x1="126" y1="234" x2="126" y2="246" stroke="#334155" stroke-width="2" />
        <line x1="274" y1="234" x2="274" y2="246" stroke="#334155" stroke-width="2" />
        <circle cx="200" cy="240" r="3" fill="#64748b" />
        <circle cx="245.6" cy="240" r="6" fill="#0284c7" stroke="#ffffff" stroke-width="1.5" />

        <!-- Labels -->
        <text x="228" y="129" fill="#3730a3" font-size="9.2" font-weight="800">ωt + φ</text>
        <text x="224" y="103" fill="#4f46e5" font-size="9.2" font-weight="800">A</text>
        <text x="200" y="256" text-anchor="middle" fill="#0369a1" font-size="9.6" font-weight="800">Shadow x(t) = A cos(ωt + φ)</text>

        <!-- RIGHT: Angle Timing Shortcut Card (T/12 vs T/6) -->
        <rect x="416" y="40" width="244" height="222" rx="12" fill="#ecfeff" stroke="#22d3ee" />
        <text x="538" y="64" text-anchor="middle" fill="#155e75" font-size="10.2" font-weight="800">PHASOR TIME-INTERVAL SHORTCUT</text>
        <line x1="434" y1="74" x2="642" y2="74" stroke="#67e8f9" />

        <text x="434" y="96" fill="#0f172a" font-size="9.5" font-weight="800">1. Inner Half (0 → +A/2):</text>
        <text x="444" y="112" fill="#0369a1" font-size="9.4" font-weight="700" font-family="JetBrains Mono, monospace">sin 30° = 1/2 ⇒ Δθ = π/6 rad</text>
        <rect x="444" y="120" width="160" height="22" rx="6" fill="#ffffff" stroke="#38bdf8" />
        <text x="524" y="135" text-anchor="middle" fill="#0369a1" font-size="9.5" font-weight="800" font-family="JetBrains Mono, monospace">Δt = T / 12  (Fast Zone)</text>

        <text x="434" y="166" fill="#0f172a" font-size="9.5" font-weight="800">2. Outer Half (+A/2 → +A):</text>
        <text x="444" y="182" fill="#be123c" font-size="9.4" font-weight="700" font-family="JetBrains Mono, monospace">Sweeps 30° → 90° (Δθ = π/3)</text>
        <rect x="444" y="190" width="160" height="22" rx="6" fill="#ffffff" stroke="#fda4af" />
        <text x="524" y="205" text-anchor="middle" fill="#be123c" font-size="9.5" font-weight="800" font-family="JetBrains Mono, monospace">Δt = T / 6   (2× Slower!)</text>

        <text x="538" y="246" text-anchor="middle" fill="#155e75" font-size="9.2" font-weight="800" font-family="JetBrains Mono, monospace">Total Mean → Extreme = T/12 + T/6 = T/4 ✓</text>
      </svg>
    `,
  },

  XI11_CH13_SPRINGS_SETUP: {
    caption:
      'Figure 13.2: Four standard spring–mass configurations — Horizontal (T = 2π√(m/k)), Vertical with static elongation l₀ = mg/k, Parallel (k_eff = k₁ + k₂), and Series (1/k_eff = 1/k₁ + 1/k₂).',
    svg: `
      <svg viewBox="0 0 680 278" class="w-full h-auto max-w-[680px] mx-auto select-none" role="img" aria-label="Four spring oscillator panels showing Horizontal, Vertical, Parallel, and Series spring combinations and effective stiffness">
        <rect width="680" height="278" rx="16" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5" />
        <text x="340" y="24" text-anchor="middle" fill="#0f172a" font-size="13.5" font-weight="800" font-family="Plus Jakarta Sans, sans-serif">Spring–Block Configurations &amp; Combination Stiffness</text>

        <!-- Panel 1: Horizontal -->
        <rect x="16" y="40" width="154" height="222" rx="12" fill="#ffffff" stroke="#e2e8f0" />
        <text x="93" y="60" text-anchor="middle" fill="#0369a1" font-size="10" font-weight="800">HORIZONTAL</text>
        <line x1="28" y1="86" x2="28" y2="152" stroke="#334155" stroke-width="3" />
        <line x1="28" y1="152" x2="156" y2="152" stroke="#475569" stroke-width="2" />
        <polyline points="28,136 40,126 52,146 64,126 76,146 88,126 98,136" fill="none" stroke="#0284c7" stroke-width="2.4" stroke-linejoin="round" />
        <rect x="98" y="120" width="34" height="32" rx="4" fill="#38bdf8" stroke="#0369a1" stroke-width="1.6" />
        <text x="115" y="140" text-anchor="middle" fill="#082f49" font-size="10.5" font-weight="800">m</text>
        <text x="64" y="114" text-anchor="middle" fill="#0284c7" font-size="9.5" font-weight="800">k</text>
        <text x="93" y="220" text-anchor="middle" fill="#0f172a" font-size="9.5" font-weight="800" font-family="JetBrains Mono, monospace">T = 2π √(m / k)</text>
        <text x="93" y="240" text-anchor="middle" fill="#64748b" font-size="8.6" font-weight="700">Independent of g</text>

        <!-- Panel 2: Vertical -->
        <rect x="180" y="40" width="154" height="222" rx="12" fill="#ffffff" stroke="#e2e8f0" />
        <text x="257" y="60" text-anchor="middle" fill="#065f46" font-size="10" font-weight="800">VERTICAL SPRING</text>
        <line x1="210" y1="76" x2="304" y2="76" stroke="#334155" stroke-width="3" />
        <polyline points="257,76 247,90 267,102 247,114 267,126 247,138 257,148" fill="none" stroke="#059669" stroke-width="2.4" stroke-linejoin="round" />
        <rect x="241" y="148" width="32" height="28" rx="4" fill="#34d399" stroke="#065f46" stroke-width="1.6" />
        <text x="257" y="166" text-anchor="middle" fill="#064e3b" font-size="10.5" font-weight="800">m</text>
        <text x="288" y="132" fill="#047857" font-size="8.8" font-weight="800">l₀=mg/k</text>
        <text x="257" y="220" text-anchor="middle" fill="#0f172a" font-size="9.5" font-weight="800" font-family="JetBrains Mono, monospace">T = 2π √(l₀ / g)</text>
        <text x="257" y="240" text-anchor="middle" fill="#64748b" font-size="8.6" font-weight="700">g only shifts eqm!</text>

        <!-- Panel 3: Parallel -->
        <rect x="344" y="40" width="154" height="222" rx="12" fill="#ffffff" stroke="#e2e8f0" />
        <text x="421" y="60" text-anchor="middle" fill="#4f46e5" font-size="10" font-weight="800">PARALLEL SPRINGS</text>
        <line x1="372" y1="76" x2="470" y2="76" stroke="#334155" stroke-width="3" />
        <polyline points="396,76 388,92 404,104 388,116 404,128 396,142" fill="none" stroke="#4f46e5" stroke-width="2.2" />
        <polyline points="446,76 438,92 454,104 438,116 454,128 446,142" fill="none" stroke="#4f46e5" stroke-width="2.2" />
        <text x="380" y="114" fill="#4338ca" font-size="9" font-weight="800">k₁</text>
        <text x="462" y="114" fill="#4338ca" font-size="9" font-weight="800">k₂</text>
        <rect x="388" y="142" width="66" height="28" rx="4" fill="#a5b4fc" stroke="#4338ca" stroke-width="1.6" />
        <text x="421" y="160" text-anchor="middle" fill="#1e1b4b" font-size="10.5" font-weight="800">m</text>
        <text x="421" y="220" text-anchor="middle" fill="#312e81" font-size="9.5" font-weight="800" font-family="JetBrains Mono, monospace">k_p = k₁ + k₂</text>
        <text x="421" y="240" text-anchor="middle" fill="#64748b" font-size="8.6" font-weight="700">Stiffer ⇒ Smaller T</text>

        <!-- Panel 4: Series -->
        <rect x="508" y="40" width="156" height="222" rx="12" fill="#ffffff" stroke="#e2e8f0" />
        <text x="586" y="60" text-anchor="middle" fill="#be123c" font-size="10" font-weight="800">SERIES SPRINGS</text>
        <line x1="538" y1="76" x2="634" y2="76" stroke="#334155" stroke-width="3" />
        <polyline points="586,76 578,86 594,96 578,106 586,114" fill="none" stroke="#e11d48" stroke-width="2.2" />
        <line x1="586" y1="114" x2="586" y2="122" stroke="#64748b" stroke-width="2" />
        <polyline points="586,122 578,132 594,142 578,152 586,160" fill="none" stroke="#d97706" stroke-width="2.2" />
        <text x="606" y="100" fill="#be123c" font-size="9" font-weight="800">k₁</text>
        <text x="606" y="144" fill="#b45309" font-size="9" font-weight="800">k₂</text>
        <rect x="570" y="160" width="32" height="24" rx="4" fill="#fecdd3" stroke="#be123c" stroke-width="1.6" />
        <text x="586" y="176" text-anchor="middle" fill="#881337" font-size="10" font-weight="800">m</text>
        <text x="586" y="220" text-anchor="middle" fill="#9f1239" font-size="9.4" font-weight="800" font-family="JetBrains Mono, monospace">1/k_s = 1/k₁ + 1/k₂</text>
        <text x="586" y="240" text-anchor="middle" fill="#64748b" font-size="8.6" font-weight="700">Softer ⇒ Larger T</text>
      </svg>
    `,
  },

  XI11_CH13_SIMPLE_PENDULUM: {
    caption:
      'Figure 13.3: Forces acting on a displaced Simple Pendulum bob — radial mg cos θ balances tension T_str, while tangential −mg sin θ ≈ −mg θ drives SHM with period T = 2π√(L / g_eff).',
    svg: `
      <svg viewBox="0 0 680 278" class="w-full h-auto max-w-[680px] mx-auto select-none" role="img" aria-label="Force decomposition on simple pendulum bob showing radial balance T equals mg cos theta and tangential restoring force minus mg sin theta giving period T equals 2 pi root L over g">
        <defs>
          <marker id="xi11-c13-pf" markerWidth="7" markerHeight="5" refX="6" refY="2.5" orient="auto">
            <polygon points="0,0 7,2.5 0,5" fill="#e11d48" />
          </marker>
          <marker id="xi11-c13-pb" markerWidth="7" markerHeight="5" refX="6" refY="2.5" orient="auto">
            <polygon points="0,0 7,2.5 0,5" fill="#0284c7" />
          </marker>
        </defs>

        <rect width="680" height="278" rx="16" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5" />
        <text x="340" y="24" text-anchor="middle" fill="#0f172a" font-size="13.5" font-weight="800" font-family="Plus Jakarta Sans, sans-serif">Simple Pendulum Torque &amp; Small-Angle SHM Derivation</text>

        <!-- LEFT: Pendulum Force Diagram -->
        <rect x="20" y="40" width="352" height="222" rx="12" fill="#ffffff" stroke="#e2e8f0" />
        <line x1="92" y1="58" x2="268" y2="58" stroke="#334155" stroke-width="3.5" />
        <!-- Mean vertical dashed line from (162, 58) -->
        <line x1="162" y1="58" x2="162" y2="218" stroke="#94a3b8" stroke-width="1.5" stroke-dasharray="4 3" />

        <!-- Displaced string by 24 deg to bob at (224, 178) -->
        <line x1="162" y1="58" x2="224" y2="178" stroke="#0f172a" stroke-width="2.2" />
        <text x="184" y="114" fill="#334155" font-size="10" font-weight="800">L</text>
        <text x="172" y="96" fill="#0369a1" font-size="9.5" font-weight="800">θ</text>

        <!-- Tension arrow along string upward -->
        <line x1="224" y1="178" x2="201" y2="134" stroke="#0284c7" stroke-width="2.6" marker-end="url(#xi11-c13-pb)" />
        <text x="218" y="138" fill="#0369a1" font-size="9.2" font-weight="800">T_str</text>

        <!-- Weight mg straight down -->
        <line x1="224" y1="178" x2="224" y2="246" stroke="#334155" stroke-width="2.4" />
        <text x="234" y="244" fill="#0f172a" font-size="9.6" font-weight="800">mg</text>

        <!-- Radial mg cos theta (down-right along string extension) -->
        <line x1="224" y1="178" x2="249" y2="228" stroke="#64748b" stroke-width="1.8" stroke-dasharray="3 2" />
        <text x="256" y="226" fill="#475569" font-size="8.8" font-weight="700">mg cosθ</text>

        <!-- Tangential restoring mg sin theta pointing left back toward vertical -->
        <line x1="224" y1="178" x2="180" y2="200" stroke="#e11d48" stroke-width="2.6" marker-end="url(#xi11-c13-pf)" />
        <text x="172" y="212" text-anchor="end" fill="#be123c" font-size="9.4" font-weight="800">−mg sinθ</text>

        <!-- Bob -->
        <circle cx="224" cy="178" r="10.5" fill="#0ea5e9" stroke="#0369a1" stroke-width="1.8" />
        <text x="224" y="182" text-anchor="middle" fill="#ffffff" font-size="9.2" font-weight="800">m</text>

        <!-- RIGHT: Summary & Effective Gravity Rules -->
        <rect x="388" y="40" width="272" height="222" rx="12" fill="#eef2ff" stroke="#818cf8" />
        <text x="524" y="64" text-anchor="middle" fill="#312e81" font-size="10.2" font-weight="800">TIME PERIOD &amp; g_eff RULES</text>
        <line x1="406" y1="74" x2="642" y2="74" stroke="#a5b4fc" />
        <text x="406" y="96" fill="#1e1b4b" font-size="9.2" font-weight="700">Restoring Torque: τ = −L(mg sinθ)</text>
        <text x="406" y="114" fill="#4338ca" font-size="9.3" font-weight="800" font-family="JetBrains Mono, monospace">Small θ: sinθ ≈ θ ⇒ α = −(g/L)θ</text>
        <rect x="406" y="124" width="236" height="30" rx="8" fill="#ffffff" stroke="#4f46e5" />
        <text x="524" y="143" text-anchor="middle" fill="#312e81" font-size="10.5" font-weight="800" font-family="JetBrains Mono, monospace">T = 2π √(L / g_eff)</text>

        <text x="406" y="176" fill="#065f46" font-size="9" font-weight="800">• Lift Up (+a): g_eff = g + a (T ↓)</text>
        <text x="406" y="194" fill="#b45309" font-size="9" font-weight="800">• Lift Down (−a): g_eff = g − a (T ↑)</text>
        <text x="406" y="212" fill="#be123c" font-size="9" font-weight="800">• Free Fall: g_eff = 0 ⇒ T = ∞ (No SHM)</text>
        <text x="406" y="232" fill="#3730a3" font-size="9" font-weight="800">• Seconds Pendulum: T = 2 s, L ≈ 0.994 m</text>
      </svg>
    `,
  },
};

export const CLASS11_CH13_ENTRIES: PhysicsEntry[] = [
  /* ==========================================================================
     1. CHAPTER NOTES (5 High-Yield Short-Notes Cards)
     ========================================================================== */
  {
    id: 'xi-13-not-1',
    classLevel: 'XI',
    chapterNum: 13,
    category: 'derivations',
    title: '13.1 Periodic Motion, SHM & Reference Circle',
    sourceBadge: 'NCERT Ch 13 §13.1–13.4',
    pyqTag: 'NCERT Ch 13 • Classification & SHM Reference Circle',
    content: `[STATEMENT]
- **Hierarchy Rule:** Every **Simple Harmonic Motion (SHM)** is oscillatory and periodic, but NOT every periodic motion is oscillatory *(e.g., uniform planetary orbit is periodic, not oscillatory)*.
- **Core Relations:** Time period $T$, frequency $\\nu = \\frac{1}{T}$ ($\\text{Hz}$), angular frequency $\\omega = 2\\pi\\nu = \\frac{2\\pi}{T}$, and canonical SHM displacement:
$$x(t) = A\\cos(\\omega t + \\phi) \\qquad (A = \\text{amplitude},\\; \\omega t + \\phi = \\text{phase},\\; \\phi = \\text{epoch})$$
[/STATEMENT]

[DIAGRAM:XI11_CH13_REFERENCE_CIRCLE]

[DERIVATION]
| Motion Type | Defining Test | Standard Function Examples | Period $T$ |
| :--- | :--- | :--- | :--- |
| **Simple Harmonic (SHM)** | Single harmonic, $a \\propto -x$ | $\\sin\\omega t$, $\\cos\\omega t$, $a\\sin\\omega t \\pm b\\cos\\omega t$ | $2\\pi / \\omega$ |
| **Periodic (NOT SHM)** | Repeats $f(t+T) = f(t)$ | $\\sin^3\\omega t$, $\\sin\\omega t + \\sin 2\\omega t$ | $2\\pi / \\omega$ |
| **Non-Periodic** | Never repeats | $e^{-\\omega t}$, $\\log(\\omega t)$ | None |

**Board Tip:** SHM is the linear diameter projection of uniform circular motion — travelling **$0 \\to A/2$** sweeps $30^\\circ$ (**$\\Delta t = T/12$**), whereas **$A/2 \\to A$** sweeps $60^\\circ$ (**$\\Delta t = T/6$**, twice as slow!).
[/DERIVATION]

[RESULT]
$$\\omega = 2\\pi\\nu = \\frac{2\\pi}{T} \\qquad x(t) = A\\cos(\\omega t + \\phi) \\qquad \\Delta t(0 \\to A/2) = \\frac{T}{12}, \\quad \\Delta t(A/2 \\to A) = \\frac{T}{6}$$
[/RESULT]`,
  },
  {
    id: 'xi-13-not-2',
    classLevel: 'XI',
    chapterNum: 13,
    category: 'derivations',
    title: '13.2 Velocity, Acceleration & Phase Offsets in SHM',
    sourceBadge: 'NCERT Ch 13 §13.5',
    pyqTag: 'NCERT Ch 13 • SHM Velocity, Acceleration & Phase Table',
    content: `[STATEMENT]
- **Instantaneous Velocity:** Maximum at the mean position ($x = 0$) and zero at extreme turning points ($x = \\pm A$):
$$v(t) = -\\omega A\\sin(\\omega t + \\phi) = \\pm\\omega\\sqrt{A^2 - x^2} \\qquad (v_{\\max} = \\omega A)$$
- **Instantaneous Acceleration:** Zero at the mean position ($x = 0$) and maximum magnitude ($\\omega^2 A$) at $x = \\pm A$, always directed toward mean equilibrium:
$$a(t) = -\\omega^2 x \\qquad (a_{\\max} = \\omega^2 A)$$
[/STATEMENT]

[DERIVATION]
| Relation | Phase Offset | Graphical Shape &amp; Key Slope |
| :--- | :--- | :--- |
| **$v$ vs. $x$** | Velocity **leads** $x$ by **$\\frac{\\pi}{2}$ ($90^\\circ$)** | $v\\text{–}x$ trajectory is an **Ellipse**: $\\dfrac{x^2}{A^2} + \\dfrac{v^2}{(\\omega A)^2} = 1$ |
| **$a$ vs. $v$ &amp; $x$** | $a$ **leads** $v$ by **$\\frac{\\pi}{2}$** and is **$\\pi$ ($180^\\circ$) out of phase** with $x$ | $a\\text{–}x$ graph is a **straight line** through origin of slope **$-\\omega^2$** |

<details class="flux-derivation-box" id="deriv-ch13-velocity-accel">
<summary><span class="flux-deriv-summary-left"><span class="flux-deriv-pill">Derivation</span> <strong>Reference-Circle Kinematics Proof of $v = \\pm\\omega\\sqrt{A^2 - x^2}$ &amp; $a = -\\omega^2 x$</strong></span><span class="flux-deriv-chevron" aria-hidden="true">▾</span></summary>
<div class="flux-derivation-body">
<div class="flux-deriv-diagram-frame">
<svg class="flux-deriv-svg" viewBox="0 0 540 242" width="100%" role="img" aria-label="Reference circle of radius A at angle omega t plus phi showing x projection, tangential velocity omega A, and centripetal acceleration omega squared A">
<defs>
<marker id="deriv-c13-va-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M 1 2 L 9 5 L 1 8 z" class="ds-axis-f"/></marker>
<marker id="deriv-c13-va-v" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M 1 2 L 9 5 L 1 8 z" class="ds-emerald-f"/></marker>
<marker id="deriv-c13-va-a" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M 1 2 L 9 5 L 1 8 z" class="ds-rose-f"/></marker>
<marker id="deriv-c13-va-r" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M 1 2 L 9 5 L 1 8 z" class="ds-indigo-f"/></marker>
</defs>
<rect x="6" y="6" width="276" height="230" rx="10" class="ds-panel"/>
<rect x="290" y="6" width="244" height="230" rx="10" class="ds-panel"/>
<text x="144" y="24" text-anchor="middle" font-size="11.5" font-weight="700" class="ds-ink">Reference Circle Phasor (Radius A)</text>
<line x1="44" y1="128" x2="250" y2="128" class="ds-axis" stroke-width="1.3" marker-end="url(#deriv-c13-va-arr)"/>
<line x1="144" y1="210" x2="144" y2="38" class="ds-axis" stroke-width="1.3" marker-end="url(#deriv-c13-va-arr)"/>
<circle cx="144" cy="128" r="68" fill="none" class="ds-sky-s" stroke-width="2"/>
<line x1="144" y1="128" x2="197.6" y2="86.1" class="ds-indigo-s" stroke-width="2" marker-end="url(#deriv-c13-va-r)"/>
<circle cx="197.6" cy="86.1" r="4" class="ds-indigo-f"/>
<path d="M 168 128 A 24 24 0 0 0 162.9 113.2" fill="none" class="ds-amber-s" stroke-width="1.5"/>
<text x="172" y="118" font-size="10.5" font-weight="700" class="ds-ink">θ=ωt+φ</text>
<text x="163" y="102" font-size="10.5" font-weight="700" class="ds-ink">A</text>
<line x1="197.6" y1="86.1" x2="197.6" y2="128" class="ds-muted" stroke-width="1.2" stroke-dasharray="3 3"/>
<circle cx="197.6" cy="128" r="3.4" class="ds-sky-f"/>
<text x="198" y="142" text-anchor="middle" font-size="10" font-weight="700" class="ds-ink">x = A cosθ</text>
<line x1="197.6" y1="86.1" x2="168.1" y2="48.3" class="ds-emerald-s" stroke-width="2.1" marker-end="url(#deriv-c13-va-v)"/>
<text x="160" y="45" text-anchor="end" font-size="10.5" font-weight="700" class="ds-ink ds-label">v_T = ωA</text>
<line x1="197.6" y1="86.1" x2="164.5" y2="112" class="ds-rose-s" stroke-width="2" marker-end="url(#deriv-c13-va-a)"/>
<text x="206" y="79" text-anchor="start" font-size="10" font-weight="700" class="ds-ink">P(t)</text>
<text x="144" y="224" text-anchor="middle" font-size="10" font-weight="700" class="ds-ink">x-projections: v = −ωA sinθ, a = −ω²x</text>
<text x="412" y="24" text-anchor="middle" font-size="11.5" font-weight="700" class="ds-ink">Phase Lead Ladder &amp; Graphs</text>
<rect x="306" y="42" width="212" height="44" rx="8" class="ds-bg" stroke-width="1"/>
<text x="412" y="60" text-anchor="middle" font-size="10.5" font-weight="700" class="ds-ink">x(t) = A cos(ωt + φ)</text>
<text x="412" y="76" text-anchor="middle" font-size="10" font-weight="600" class="ds-muted">Phase reference = 0 rad</text>
<line x1="412" y1="86" x2="412" y2="104" class="ds-emerald-s" stroke-width="1.8" marker-end="url(#deriv-c13-va-v)"/>
<text x="422" y="99" font-size="9.8" font-weight="700" class="ds-ink">+π/2 lead (d/dt)</text>
<rect x="306" y="106" width="212" height="44" rx="8" class="ds-bg" stroke-width="1"/>
<text x="412" y="124" text-anchor="middle" font-size="10.5" font-weight="700" class="ds-ink">v(t) = ωA cos(ωt + φ + π/2)</text>
<text x="412" y="140" text-anchor="middle" font-size="10" font-weight="600" class="ds-muted">v–x curve: Ellipse</text>
<line x1="412" y1="150" x2="412" y2="168" class="ds-rose-s" stroke-width="1.8" marker-end="url(#deriv-c13-va-a)"/>
<text x="422" y="163" font-size="9.8" font-weight="700" class="ds-ink">+π/2 lead (+π over x)</text>
<rect x="306" y="170" width="212" height="48" rx="8" class="ds-bg" stroke-width="1"/>
<text x="412" y="189" text-anchor="middle" font-size="10.5" font-weight="700" class="ds-ink">a(t) = −ω²x = ω²A cos(θ + π)</text>
<text x="412" y="207" text-anchor="middle" font-size="10" font-weight="600" class="ds-muted">a–x graph: Line of slope −ω²</text>
</svg>
</div>
<h4 class="flux-deriv-subhead">Zero-Skipped-Step Calculus &amp; Time-Elimination Proof</h4>
<ol class="flux-deriv-steps">
<li>Start from the reference-circle horizontal shadow projection $x(t) = A\\cos(\\omega t + \\phi)$, where $\\theta = \\omega t + \\phi$.</li>
<li>Differentiate displacement with respect to $t$ using the chain rule ($\\frac{d\\theta}{dt} = \\omega$) to obtain velocity:
$$v(t) = \\frac{dx}{dt} = -\\omega A\\sin(\\omega t + \\phi) = \\omega A\\cos\\!\\left(\\omega t + \\phi + \\frac{\\pi}{2}\\right)$$</li>
<li>Eliminate time $t$ using Pythagorean identity $\\sin^2\\theta + \\cos^2\\theta = 1$ with $\\cos\\theta = x/A$:
$$v = \\pm\\omega A\\sqrt{1 - \\cos^2\\theta} = \\pm\\omega A\\sqrt{1 - \\frac{x^2}{A^2}} = \\pm\\omega\\sqrt{A^2 - x^2}$$
Dividing and squaring gives $\\frac{x^2}{A^2} + \\frac{v^2}{(\\omega A)^2} = 1$ (an ellipse!).</li>
<li>Differentiate velocity with respect to $t$ to obtain instantaneous acceleration:
$$a(t) = \\frac{dv}{dt} = -\\omega^2 A\\cos(\\omega t + \\phi) = \\omega^2 A\\cos(\\omega t + \\phi + \\pi)$$</li>
<li>Substitute $x = A\\cos(\\omega t + \\phi)$ cleanly into step 4:
$$a(t) = -\\omega^2 x \\qquad (|a_{\\max}| = \\omega^2 A \\text{ at extremes } x = \\pm A)$$</li>
</ol>
</div>
</details>
[/DERIVATION]

[RESULT]
$$v = \\pm\\omega\\sqrt{A^2 - x^2} \\; (v_{\\max} = \\omega A) \\qquad a = -\\omega^2 x \\; (a_{\\max} = \\omega^2 A)$$
[/RESULT]`,
  },
  {
    id: 'xi-13-not-3',
    classLevel: 'XI',
    chapterNum: 13,
    category: 'derivations',
    title: '13.3 Force Law & Energy Conservation in SHM (Interactive Studio)',
    sourceBadge: 'NCERT Ch 13 §13.6–13.7 (Interactive Studio)',
    pyqTag: 'NCERT Ch 13 • Force Law F = −kx & SHM Energy Partition',
    content: `[STATEMENT]
- **Restoring Force Law:** $F = ma = -m\\omega^2 x = -kx$, where spring/force constant $k = m\\omega^2$ fixes:
$$\\omega = \\sqrt{\\frac{k}{m}} \\qquad T = 2\\pi\\sqrt{\\frac{m}{k}}$$
- **Mechanical Energy Formulas:**
$$U = \\frac{1}{2}kx^2 = \\frac{1}{2}m\\omega^2 A^2\\cos^2(\\omega t + \\phi) \\qquad K = \\frac{1}{2}k(A^2 - x^2) = \\frac{1}{2}m\\omega^2 A^2\\sin^2(\\omega t + \\phi)$$
$$E = K + U = \\frac{1}{2}kA^2 = \\frac{1}{2}m\\omega^2 A^2 = 2\\pi^2 m\\nu^2 A^2 = \\text{constant} \\qquad (E \\propto A^2,\\; E \\propto \\nu^2)$$
[/STATEMENT]

[DERIVATION]
**Exam Trap:** Equal partition **$K = U = \\frac{E}{2}$** occurs at **$x = \\pm\\frac{A}{\\sqrt{2}}$** — NOT at $x = \\pm A/2$ (where $U = \\frac{E}{4}$ and $K = \\frac{3E}{4}$)!

**Exam Trap:** Both $K(t)$ and $U(t)$ oscillate at **DOUBLE frequency ($2\\nu$)** of the SHM displacement, reaching peak value twice every cycle!

<details class="flux-derivation-box" id="deriv-ch13-shm-energy">
<summary><span class="flux-deriv-summary-left"><span class="flux-deriv-pill">Derivation</span> <strong>SHM Energy Parabolic Well ($K + U = \\frac{1}{2}kA^2$), $x = \\pm A/\\sqrt{2}$ &amp; Double Frequency ($2\\nu$)</strong></span><span class="flux-deriv-chevron" aria-hidden="true">▾</span></summary>
<div class="flux-derivation-body">
<div class="flux-deriv-diagram-frame">
<svg class="flux-deriv-svg" viewBox="0 0 540 240" width="100%" role="img" aria-label="Parabolic potential energy U and kinetic energy K curves in SHM intersecting at x equals plus or minus A over root 2 with constant total energy E line">
<defs>
<marker id="deriv-c13-en-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M 1 2 L 9 5 L 1 8 z" class="ds-axis-f"/></marker>
</defs>
<rect x="6" y="6" width="354" height="228" rx="10" class="ds-panel"/>
<rect x="368" y="6" width="166" height="228" rx="10" class="ds-panel"/>
<text x="183" y="24" text-anchor="middle" font-size="11.5" font-weight="700" class="ds-ink">SHM Energy vs. Displacement (U, K &amp; E)</text>
<line x1="40" y1="198" x2="338" y2="198" class="ds-axis" stroke-width="1.5" marker-end="url(#deriv-c13-en-arr)"/>
<line x1="192" y1="210" x2="192" y2="42" class="ds-axis" stroke-width="1.5" marker-end="url(#deriv-c13-en-arr)"/>
<text x="342" y="202" font-size="11" font-weight="700" class="ds-ink">x</text>
<text x="192" y="36" text-anchor="middle" font-size="10.5" font-weight="700" class="ds-ink">Energy</text>
<line x1="78" y1="72" x2="314" y2="72" class="ds-emerald-s" stroke-width="2" stroke-dasharray="5 3"/>
<text x="72" y="75" text-anchor="end" font-size="10.5" font-weight="700" class="ds-ink">E = ½kA²</text>
<path d="M 84 72 Q 192 324 300 72" fill="none" class="ds-rose-s" stroke-width="2.4"/>
<path d="M 84 198 Q 192 -54 300 198" fill="none" class="ds-indigo-s" stroke-width="2.4"/>
<line x1="115.6" y1="135" x2="115.6" y2="198" class="ds-muted" stroke-width="1.1" stroke-dasharray="3 3"/>
<line x1="268.4" y1="135" x2="268.4" y2="198" class="ds-muted" stroke-width="1.1" stroke-dasharray="3 3"/>
<circle cx="115.6" cy="135" r="3.6" class="ds-amber-f"/>
<circle cx="268.4" cy="135" r="3.6" class="ds-amber-f"/>
<text x="84" y="213" text-anchor="middle" font-size="10" font-weight="700" class="ds-ink">−A</text>
<text x="115.6" y="213" text-anchor="middle" font-size="9.5" font-weight="700" class="ds-ink">−A/√2</text>
<text x="192" y="213" text-anchor="middle" font-size="10" font-weight="700" class="ds-ink">0</text>
<text x="268.4" y="213" text-anchor="middle" font-size="9.5" font-weight="700" class="ds-ink">+A/√2</text>
<text x="300" y="213" text-anchor="middle" font-size="10" font-weight="700" class="ds-ink">+A</text>
<text x="292" y="102" font-size="10.5" font-weight="700" class="ds-ink ds-label">U = ½kx²</text>
<text x="234" y="88" font-size="10.5" font-weight="700" class="ds-ink ds-label">K = ½k(A²−x²)</text>
<text x="451" y="28" text-anchor="middle" font-size="11" font-weight="700" class="ds-ink">Energy Key Facts</text>
<rect x="380" y="46" width="142" height="50" rx="8" class="ds-bg" stroke-width="1"/>
<text x="451" y="66" text-anchor="middle" font-size="10.5" font-weight="700" class="ds-ink">K = U = E/2 Crossing</text>
<text x="451" y="84" text-anchor="middle" font-size="10.5" font-weight="700" class="ds-ink">at x = ±A/√2 ≈ ±0.71A</text>
<rect x="380" y="108" width="142" height="50" rx="8" class="ds-bg" stroke-width="1"/>
<text x="451" y="128" text-anchor="middle" font-size="10.5" font-weight="700" class="ds-ink">Double Frequency</text>
<text x="451" y="146" text-anchor="middle" font-size="10.5" font-weight="700" class="ds-ink">ν_K = ν_U = 2ν_SHM</text>
<rect x="380" y="170" width="142" height="48" rx="8" class="ds-bg" stroke-width="1"/>
<text x="451" y="190" text-anchor="middle" font-size="10.5" font-weight="700" class="ds-ink">Cycle Average</text>
<text x="451" y="207" text-anchor="middle" font-size="10.5" font-weight="700" class="ds-ink">⟨K⟩ = ⟨U⟩ = E/2</text>
</svg>
</div>
<h4 class="flux-deriv-subhead">Zero-Skipped-Step Energy &amp; Double-Frequency Proof</h4>
<ol class="flux-deriv-steps">
<li>Integrate restoring force work $W = -\\int_0^x (-kx')\\,dx'$ to get potential energy:
$$U(x) = \\frac{1}{2}kx^2 = \\frac{1}{2}kA^2\\cos^2(\\omega t + \\phi)$$</li>
<li>Evaluate kinetic energy using $v^2 = \\omega^2(A^2 - x^2)$ and $k = m\\omega^2$:
$$K(x) = \\frac{1}{2}m v^2 = \\frac{1}{2}m\\omega^2(A^2 - x^2) = \\frac{1}{2}k(A^2 - x^2) = \\frac{1}{2}kA^2\\sin^2(\\omega t + \\phi)$$</li>
<li>Add $K$ and $U$ at any instant using $\\sin^2\\theta + \\cos^2\\theta = 1$:
$$E = K + U = \\frac{1}{2}kx^2 + \\frac{1}{2}k(A^2 - x^2) = \\frac{1}{2}kA^2 = \\text{constant}$$</li>
<li>Solve $U = K = E/2$: $\\frac{1}{2}kx^2 = \\frac{1}{4}kA^2 \\implies x^2 = \\frac{A^2}{2} \\implies x = \\pm\\frac{A}{\\sqrt{2}}$.</li>
<li>Apply the double-angle trigonometric identity to $U(t)$ (and similarly $K(t)$):
$$U(t) = \\frac{1}{2}kA^2\\cos^2(\\omega t) = \\frac{1}{4}kA^2\\left[1 + \\cos(2\\omega t)\\right]$$
The oscillatory term $\\cos(2\\omega t)$ has angular frequency $2\\omega$, proving $\\nu_{\\text{energy}} = 2\\nu$.</li>
</ol>
</div>
</details>
[/DERIVATION]

[RESULT]
$$F = -kx \\; \\left(T = 2\\pi\\sqrt{\\frac{m}{k}}\\right) \\qquad E = \\frac{1}{2}kA^2 \\qquad K = U = \\frac{E}{2} \\text{ at } x = \\pm\\frac{A}{\\sqrt{2}}$$
[/RESULT]`,
  },
  {
    id: 'xi-13-not-4',
    classLevel: 'XI',
    chapterNum: 13,
    category: 'derivations',
    title: '13.4 Loaded Spring Systems & Combinations',
    sourceBadge: 'NCERT Ch 13 §13.7 (Spring Systems)',
    pyqTag: 'NCERT Ch 13 • Horizontal, Vertical, Parallel & Series Springs',
    content: `[STATEMENT]
- **Universal Spring Period:** Both horizontal and vertical spring–mass oscillators share **$T = 2\\pi\\sqrt{\\frac{m}{k}}$**, completely independent of $g$ and oscillation amplitude $A$.
- **Vertical Equilibrium Offset:** Gravity shifts mean equilibrium downward by static stretch $l_0 = \\frac{mg}{k}$, giving the equivalent relation **$T = 2\\pi\\sqrt{\\frac{l_0}{g}}$**.
[/STATEMENT]

[DIAGRAM:XI11_CH13_SPRINGS_SETUP]

[DERIVATION]
| Spring Configuration | Governing Condition | Effective Stiffness $k_{\\text{eff}}$ |
| :--- | :--- | :--- |
| **Parallel Springs** | Same extension $y$; forces add ($F = F_1 + F_2$) | $k_{\\text{eff}} = k_1 + k_2$ |
| **Series Springs** | Same tension $F$; stretches add ($y = y_1 + y_2$) | $\\dfrac{1}{k_{\\text{eff}}} = \\dfrac{1}{k_1} + \\dfrac{1}{k_2} \\implies k_{\\text{eff}} = \\dfrac{k_1 k_2}{k_1 + k_2}$ |
| **Cutting a Spring ($k \\propto 1/l$)** | Spring cut into $n$ equal segments | Each piece has stiffness **$n\\,k$** |

<details class="flux-derivation-box" id="deriv-ch13-vertical-spring">
<summary><span class="flux-deriv-summary-left"><span class="flux-deriv-pill">Derivation</span> <strong>Vertical Spring Gravity Cancellation ($F_{\\text{net}} = -ky$) &amp; Series/Parallel $k_{\\text{eff}}$ Proofs</strong></span><span class="flux-deriv-chevron" aria-hidden="true">▾</span></summary>
<div class="flux-derivation-body">
<div class="flux-deriv-diagram-frame">
<svg class="flux-deriv-svg" viewBox="0 0 540 245" width="100%" role="img" aria-label="Vertical spring static equilibrium at l0 where kl0 equals mg, displaced state y with net force minus ky, plus parallel and series spring diagrams">
<defs>
<marker id="deriv-c13-vs-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M 1 2 L 9 5 L 1 8 z" class="ds-axis-f"/></marker>
<marker id="deriv-c13-vs-up" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M 1 2 L 9 5 L 1 8 z" class="ds-emerald-f"/></marker>
<marker id="deriv-c13-vs-dn" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M 1 2 L 9 5 L 1 8 z" class="ds-rose-f"/></marker>
</defs>
<rect x="6" y="6" width="166" height="233" rx="10" class="ds-panel"/>
<rect x="180" y="6" width="176" height="233" rx="10" class="ds-panel"/>
<rect x="364" y="6" width="170" height="233" rx="10" class="ds-panel"/>
<text x="89" y="24" text-anchor="middle" font-size="11" font-weight="700" class="ds-ink">1. Equilibrium (l₀)</text>
<line x1="48" y1="42" x2="130" y2="42" class="ds-ink-s" stroke-width="2.6"/>
<polyline points="89,42 81,54 97,64 81,74 97,84 81,94 89,104" fill="none" class="ds-sky-s" stroke-width="2"/>
<rect x="73" y="104" width="32" height="26" rx="4" class="ds-block" stroke-width="1.6"/>
<text x="89" y="121" text-anchor="middle" font-size="10.5" font-weight="700" class="ds-ink">m</text>
<line x1="60" y1="104" x2="60" y2="66" class="ds-emerald-s" stroke-width="2" marker-end="url(#deriv-c13-vs-up)"/>
<text x="54" y="84" text-anchor="end" font-size="10" font-weight="700" class="ds-ink">kl₀</text>
<line x1="89" y1="130" x2="89" y2="168" class="ds-rose-s" stroke-width="2" marker-end="url(#deriv-c13-vs-dn)"/>
<text x="97" y="158" font-size="10" font-weight="700" class="ds-ink">mg</text>
<text x="89" y="200" text-anchor="middle" font-size="10.5" font-weight="700" class="ds-ink">kl₀ = mg ⇒ T = 2π√(l₀/g)</text>
<text x="268" y="24" text-anchor="middle" font-size="11" font-weight="700" class="ds-ink">2. Displaced (+y)</text>
<line x1="226" y1="42" x2="310" y2="42" class="ds-ink-s" stroke-width="2.6"/>
<polyline points="268,42 260,57 276,70 260,83 276,96 260,109 276,122 268,134" fill="none" class="ds-indigo-s" stroke-width="2"/>
<line x1="196" y1="104" x2="340" y2="104" class="ds-muted" stroke-width="1" stroke-dasharray="3 3"/>
<rect x="252" y="134" width="32" height="26" rx="4" class="ds-block" stroke-width="1.6"/>
<text x="268" y="151" text-anchor="middle" font-size="10.5" font-weight="700" class="ds-ink">m</text>
<line x1="230" y1="134" x2="230" y2="86" class="ds-emerald-s" stroke-width="2" marker-end="url(#deriv-c13-vs-up)"/>
<text x="224" y="96" text-anchor="end" font-size="9.5" font-weight="700" class="ds-ink">k(l₀+y)</text>
<line x1="268" y1="160" x2="268" y2="196" class="ds-rose-s" stroke-width="2" marker-end="url(#deriv-c13-vs-dn)"/>
<text x="276" y="186" font-size="10" font-weight="700" class="ds-ink">mg</text>
<text x="268" y="220" text-anchor="middle" font-size="10" font-weight="700" class="ds-ink">F_net = mg − k(l₀+y) = −ky</text>
<text x="449" y="24" text-anchor="middle" font-size="11" font-weight="700" class="ds-ink">3. Parallel vs. Series</text>
<line x1="398" y1="42" x2="500" y2="42" class="ds-ink-s" stroke-width="2.4"/>
<polyline points="424,42 418,54 430,64 418,74 424,84" fill="none" class="ds-indigo-s" stroke-width="1.8"/>
<polyline points="474,42 468,54 480,64 468,74 474,84" fill="none" class="ds-indigo-s" stroke-width="1.8"/>
<rect x="412" y="84" width="74" height="18" rx="3" class="ds-block" stroke-width="1.4"/>
<text x="449" y="118" text-anchor="middle" font-size="9.8" font-weight="700" class="ds-ink">Parallel: k_p = k₁ + k₂</text>
<line x1="406" y1="130" x2="492" y2="130" class="ds-ink-s" stroke-width="2.4"/>
<polyline points="449,130 442,140 456,148 442,156 449,164" fill="none" class="ds-rose-s" stroke-width="1.8"/>
<polyline points="449,164 442,174 456,182 442,190 449,198" fill="none" class="ds-amber-s" stroke-width="1.8"/>
<rect x="434" y="198" width="30" height="16" rx="3" class="ds-block" stroke-width="1.4"/>
<text x="449" y="230" text-anchor="middle" font-size="9.6" font-weight="700" class="ds-ink">Series: 1/k_s = 1/k₁ + 1/k₂</text>
</svg>
</div>
<h4 class="flux-deriv-subhead">Zero-Skipped-Step Spring &amp; Combination Proofs</h4>
<ol class="flux-deriv-steps">
<li><strong>Vertical Spring Equilibrium:</strong> A suspended mass $m$ stretches the spring statically by $l_0$ until upward tension balances weight:
$$k\\,l_0 = m g \\implies \\frac{m}{k} = \\frac{l_0}{g}$$</li>
<li><strong>Displaced Motion:</strong> Pull the block down by extra displacement $y$ <em>(taking downward as $+y$)</em>; net force is gravity minus total spring pull:
$$F_{\\text{net}} = m g - k(l_0 + y) = (m g - k l_0) - k y = -k y$$
Because $m g = k l_0$ cancels identically, $a = -(k/m)y$ gives $T = 2\\pi\\sqrt{m/k} = 2\\pi\\sqrt{l_0/g}$.</li>
<li><strong>Parallel Springs ($y_1 = y_2 = y$):</strong> Displacing block by $y$ stretches both springs equally, so restoring forces add:
$$F = F_1 + F_2 = -k_1 y - k_2 y = -(k_1 + k_2)y \\implies k_{\\text{eff}} = k_1 + k_2$$</li>
<li><strong>Series Springs ($F_1 = F_2 = F$):</strong> Massless series junction transmits identical tension $F$ through both springs, so total stretch adds:
$$y = y_1 + y_2 = -\\frac{F}{k_1} - \\frac{F}{k_2} = -F\\left(\\frac{1}{k_1} + \\frac{1}{k_2}\\right) \\implies \\frac{1}{k_{\\text{eff}}} = \\frac{1}{k_1} + \\frac{1}{k_2}$$</li>
</ol>
</div>
</details>
[/DERIVATION]

[RESULT]
$$T = 2\\pi\\sqrt{\\frac{m}{k}} = 2\\pi\\sqrt{\\frac{l_0}{g}} \\qquad k_{\\text{parallel}} = k_1 + k_2 \\qquad k_{\\text{series}} = \\frac{k_1 k_2}{k_1 + k_2} \\qquad k_{\\text{cut } n} = nk$$
[/RESULT]`,
  },
  {
    id: 'xi-13-not-5',
    classLevel: 'XI',
    chapterNum: 13,
    category: 'derivations',
    title: '13.5 Simple Pendulum & Effective Gravity',
    sourceBadge: 'NCERT Ch 13 §13.8',
    pyqTag: 'NCERT Ch 13 • Simple Pendulum & Effective Gravity',
    content: `[STATEMENT]
- **Time Period:** Valid strictly for small angular amplitude ($\\theta \\lesssim 10^\\circ$) and completely **independent of bob mass $m$**:
$$T = 2\\pi\\sqrt{\\frac{L}{g_{\\text{eff}}}}$$
- **Seconds Pendulum:** Period $T = 2\\text{ s} \\implies L = \\frac{g}{\\pi^2} \\approx 0.994\\text{ m}$ on Earth.
[/STATEMENT]

[DIAGRAM:XI11_CH13_SIMPLE_PENDULUM]

[DERIVATION]
| Accelerating Reference Frame | Effective Gravity $g_{\\text{eff}}$ | Impact on Period $T$ |
| :--- | :--- | :--- |
| Lift accelerating **up** ($+a$) | $g_{\\text{eff}} = g + a$ | $T$ **decreases** (swings faster) |
| Lift accelerating **down** ($a < g$) | $g_{\\text{eff}} = g - a$ | $T$ **increases** (swings slower) |
| **Free fall** ($a = g$) / satellite | $g_{\\text{eff}} = 0$ | $T = \\infty$ (**no oscillation**) |
| Vehicle accelerating **horizontally** ($a$) | $g_{\\text{eff}} = \\sqrt{g^2 + a^2}$ | $T$ **decreases** |

**Board Tip:** For a pendulum of infinite length ($L \\gg R_E$), central radial gravity bounds its period at **$T_{\\max} = 2\\pi\\sqrt{\\frac{R_E}{g}} \\approx 84.6\\text{ min}$**!

<details class="flux-derivation-box" id="deriv-ch13-simple-pendulum">
<summary><span class="flux-deriv-summary-left"><span class="flux-deriv-pill">Derivation</span> <strong>Simple Pendulum 5-Mark Torque Proof ($\\alpha = -\\frac{g}{L}\\theta \\implies T = 2\\pi\\sqrt{L/g}$)</strong></span><span class="flux-deriv-chevron" aria-hidden="true">▾</span></summary>
<div class="flux-derivation-body">
<div class="flux-deriv-diagram-frame">
<svg class="flux-deriv-svg" viewBox="0 0 540 240" width="100%" role="img" aria-label="Simple pendulum bob of mass m suspended by string L at small angle theta showing tension T, radial mg cos theta, and tangential restoring force minus mg sin theta">
<defs>
<marker id="deriv-c13-sp-t" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M 1 2 L 9 5 L 1 8 z" class="ds-sky-f"/></marker>
<marker id="deriv-c13-sp-w" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M 1 2 L 9 5 L 1 8 z" class="ds-axis-f"/></marker>
<marker id="deriv-c13-sp-f" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M 1 2 L 9 5 L 1 8 z" class="ds-rose-f"/></marker>
</defs>
<rect x="6" y="6" width="290" height="228" rx="10" class="ds-panel"/>
<rect x="304" y="6" width="230" height="228" rx="10" class="ds-panel"/>
<text x="151" y="24" text-anchor="middle" font-size="11.5" font-weight="700" class="ds-ink">Pendulum Free-Body Diagram (θ &lt; 10°)</text>
<line x1="90" y1="42" x2="212" y2="42" class="ds-ink-s" stroke-width="2.8"/>
<line x1="150" y1="42" x2="150" y2="214" class="ds-muted" stroke-width="1.2" stroke-dasharray="4 3"/>
<line x1="150" y1="42" x2="200.4" y2="155.3" class="ds-ink-s" stroke-width="2"/>
<path d="M 150 76 A 34 34 0 0 0 163.8 73.1" fill="none" class="ds-amber-s" stroke-width="1.5"/>
<text x="160" y="90" font-size="10.5" font-weight="700" class="ds-ink">θ</text>
<text x="169" y="102" font-size="10.5" font-weight="700" class="ds-ink">L</text>
<line x1="200.4" y1="155.3" x2="180" y2="109.6" class="ds-sky-s" stroke-width="2.2" marker-end="url(#deriv-c13-sp-t)"/>
<text x="176" y="114" text-anchor="end" font-size="10.5" font-weight="700" class="ds-ink ds-label">T</text>
<line x1="200.4" y1="155.3" x2="200.4" y2="219.3" class="ds-axis" stroke-width="2" marker-end="url(#deriv-c13-sp-w)"/>
<text x="208" y="220" font-size="10.5" font-weight="700" class="ds-ink">mg</text>
<line x1="200.4" y1="155.3" x2="224.2" y2="208.7" class="ds-indigo-s" stroke-width="1.6" stroke-dasharray="3 2"/>
<text x="230" y="205" font-size="9.8" font-weight="700" class="ds-ink">mg cosθ</text>
<line x1="200.4" y1="155.3" x2="176.6" y2="165.9" class="ds-rose-s" stroke-width="2.2" marker-end="url(#deriv-c13-sp-f)"/>
<text x="171" y="176" text-anchor="end" font-size="10" font-weight="700" class="ds-ink ds-label">−mg sinθ</text>
<circle cx="200.4" cy="155.3" r="8.5" class="ds-block" stroke-width="1.8"/>
<text x="200.4" y="159" text-anchor="middle" font-size="9.5" font-weight="700" class="ds-ink">m</text>
<text x="419" y="24" text-anchor="middle" font-size="11.5" font-weight="700" class="ds-ink">Small-Angle Angular SHM</text>
<rect x="320" y="48" width="198" height="44" rx="8" class="ds-bg" stroke-width="1"/>
<text x="419" y="67" text-anchor="middle" font-size="10.5" font-weight="700" class="ds-ink">τ = −L(mg sinθ) ≈ −mgLθ</text>
<text x="419" y="83" text-anchor="middle" font-size="9.8" font-weight="600" class="ds-muted">Radial T − mg cosθ = mv²/L</text>
<rect x="320" y="106" width="198" height="44" rx="8" class="ds-bg" stroke-width="1"/>
<text x="419" y="125" text-anchor="middle" font-size="10.5" font-weight="700" class="ds-ink">Iα = mL²α = −mgLθ</text>
<text x="419" y="141" text-anchor="middle" font-size="10.2" font-weight="700" class="ds-ink">⇒ α = −(g/L)θ</text>
<rect x="320" y="164" width="198" height="50" rx="8" class="ds-bg" stroke-width="1"/>
<text x="419" y="184" text-anchor="middle" font-size="11" font-weight="700" class="ds-ink">ω = √(g/L)</text>
<text x="419" y="203" text-anchor="middle" font-size="11" font-weight="700" class="ds-ink">T = 2π √(L / g)</text>
</svg>
</div>
<h4 class="flux-deriv-subhead">Zero-Skipped-Step Torque &amp; Angular SHM Proof</h4>
<ol class="flux-deriv-steps">
<li>Displace a point bob of mass $m$ suspended on a rigid massless string of length $L$ by small angle $\\theta$ from vertical.</li>
<li>Resolve weight $mg$ into radial and tangential components: $mg\\cos\\theta$ balances string tension ($T - mg\\cos\\theta = m v^2/L$), while tangential component $F_t = -mg\\sin\\theta$ acts along the circular arc back toward equilibrium.</li>
<li>Compute restoring torque $\\tau$ about pivot $O$ (lever arm $L$, moment of inertia $I = mL^2$):
$$\\tau = I\\alpha = -L\\,(mg\\sin\\theta) \\implies m L^2\\alpha = -mg L\\sin\\theta$$</li>
<li>Divide both sides by $mL^2$ <em>(note bob mass $m$ cancels completely!)</em>:
$$\\alpha = -\\frac{g}{L}\\sin\\theta$$</li>
<li>Invoke the small-angle radian approximation $\\sin\\theta \\approx \\theta$ (for $\\theta \\lesssim 10^\\circ$):
$$\\alpha = -\\left(\\frac{g}{L}\\right)\\theta$$</li>
<li>Compare directly with standard angular SHM equation $\\alpha = -\\omega^2\\theta$ to read off $\\omega = \\sqrt{g/L}$:
$$T = \\frac{2\\pi}{\\omega} = 2\\pi\\sqrt{\\frac{L}{g}}$$</li>
</ol>
</div>
</details>
[/DERIVATION]

[RESULT]
$$T = 2\\pi\\sqrt{\\frac{L}{g_{\\text{eff}}}} \\qquad \\text{Seconds Pendulum: } L \\approx 0.994\\text{ m} \\qquad T_{L\\to\\infty} \\approx 84.6\\text{ min}$$
[/RESULT]`,
  },

  /* ==========================================================================
     2. WORKED NCERT EXAMPLES & EXERCISES (6 Rationalised Problems)
     ========================================================================== */
  {
    id: 'xi-13-ex-1',
    classLevel: 'XI',
    chapterNum: 13,
    category: 'examples',
    title: 'NCERT Example 13.1: Classifying Periodic, SHM & Non-Periodic Functions',
    sourceBadge: 'NCERT Ch 13 Example (Periodic vs. SHM)',
    pyqTag: 'NCERT Solved Example • Function Classification',
    content: `
[STATEMENT]
Which of the following functions of time represent **(i) SHM**, **(ii) Periodic but NOT SHM**, and **(iii) Non-Periodic motion**? Give the period for each periodic case ($\\omega > 0$):
(a) $\\sin\\omega t - \\cos\\omega t$ $\\quad$ (b) $\\sin^3\\omega t$ $\\quad$ (c) $3\\cos(\\pi/4 - 2\\omega t)$ $\\quad$ (d) $e^{-\\omega^2 t^2}$
[\/STATEMENT]

[DERIVATION]
1. **(a) $\\sin\\omega t - \\cos\\omega t$:**
   Multiply and divide by $\\sqrt{2}$:
   $$\\sqrt{2}\\left(\\sin\\omega t\\cos\\frac{\\pi}{4} - \\cos\\omega t\\sin\\frac{\\pi}{4}\\right) = \\sqrt{2}\\sin\\!\\left(\\omega t - \\frac{\\pi}{4}\\right)$$
   Single-frequency sinusoidal harmonic $\\implies$ **SHM**, period **$T = \\frac{2\\pi}{\\omega}$**.
2. **(b) $\\sin^3\\omega t$:**
   Using identity $\\sin 3\\theta = 3\\sin\\theta - 4\\sin^3\\theta$:
   $$\\sin^3\\omega t = \\frac{3}{4}\\sin\\omega t - \\frac{1}{4}\\sin(3\\omega t)$$
   Combination of two harmonics ($\\omega$ and $3\\omega$) $\\implies$ **Periodic (NOT SHM)** with period **$T = \\frac{2\\pi}{\\omega}$**.
3. **(c) $3\\cos(\\pi/4 - 2\\omega t) = 3\\cos(2\\omega t - \\pi/4)$:**
   Single cosine function with angular frequency $2\\omega$ $\\implies$ **SHM**, period **$T = \\frac{2\\pi}{2\\omega} = \\frac{\\pi}{\\omega}$**.
4. **(d) $e^{-\\omega^2 t^2}$:**
   Decays monotonically to $0$ as $t \\to \\infty$ and never repeats $\\implies$ **Non-Periodic**.
[\/DERIVATION]

[RESULT]
* **(a) SHM** ($T = 2\\pi/\\omega$) | **(b) Periodic, NOT SHM** ($T = 2\\pi/\\omega$) | **(c) SHM** ($T = \\pi/\\omega$) | **(d) Non-Periodic**
[\/RESULT]
    `,
  },
  {
    id: 'xi-13-ex-2',
    classLevel: 'XI',
    chapterNum: 13,
    category: 'examples',
    title: 'NCERT Example 13.2: Computing Displacement, Velocity & Acceleration at t = 1.5 s',
    sourceBadge: 'NCERT Ch 13 Example (SHM Kinematics)',
    pyqTag: 'NCERT Solved Example • Phase Evaluation at Given Time',
    content: `
[STATEMENT]
A body oscillates in SHM according to equation $x(t) = (5.0\\text{ m})\\cos\\!\\left[\\left(2\\pi\\text{ rad s}^{-1}\\right)t + \\frac{\\pi}{4}\\right]$. At **$t = 1.5\\text{ s}$**, calculate: (a) **Displacement**, (b) **Velocity**, and (c) **Acceleration** of the body.
[\/STATEMENT]

[DERIVATION]
Read parameters directly: $A = 5.0\\text{ m}$, $\\; \\omega = 2\\pi\\text{ rad s}^{-1}$, $\\; \\phi = \\frac{\\pi}{4}$.
1. **Instantaneous Phase at $t = 1.5\\text{ s}$:**
   $$\\theta = 2\\pi(1.5) + \\frac{\\pi}{4} = 3\\pi + \\frac{\\pi}{4}$$
   Note $\\cos\\!\\left(3\\pi + \\frac{\\pi}{4}\\right) = -\\cos\\frac{\\pi}{4} = -0.7071$ and $\\sin\\!\\left(3\\pi + \\frac{\\pi}{4}\\right) = -\\sin\\frac{\\pi}{4} = -0.7071$.
2. **(a) Displacement $x(1.5)$:**
   $$x = 5.0\\cos\\!\\left(3\\pi + \\frac{\\pi}{4}\\right) = 5.0(-0.7071) = \\mathbf{-3.535\\text{ m}}$$
3. **(b) Velocity $v(1.5) = -\\omega A\\sin\\theta$:**
   $$v = -(2\\pi)(5.0)(-0.7071) = 10\\pi(0.7071) = \\mathbf{+22.2\\text{ m s}^{-1}}$$
4. **(c) Acceleration $a(1.5) = -\\omega^2 x$:**
   $$a = -(2\\pi)^2(-3.535) = 4(9.87)(3.535) = \\mathbf{+139.6\\text{ m s}^{-2}}$$
[\/DERIVATION]

[RESULT]
$$\\mathbf{x = -3.54\\text{ m}} \\qquad \\mathbf{v = +22.2\\text{ m s}^{-1}} \\qquad \\mathbf{a = +139.6\\text{ m s}^{-2}}$$
[\/RESULT]
    `,
  },
  {
    id: 'xi-13-ex-3',
    classLevel: 'XI',
    chapterNum: 13,
    category: 'examples',
    title: 'NCERT Example 13.3: Loaded Spring Collar (Two Side-Springs Frequency, a_max & v_max)',
    sourceBadge: 'NCERT Ch 13 Example (Spring Collar)',
    pyqTag: 'NCERT Solved Example • Parallel Spring Collar',
    content: `
[STATEMENT]
Two identical springs each of force constant **$k = 1200\\text{ N m}^{-1}$** are attached on opposite sides of a **$3.0\\text{ kg}$ collar** sliding horizontally on a frictionless rod. The collar is pulled aside by **$A = 2.0\\text{ cm}$** and released. Calculate: (i) **Frequency of oscillation**, (ii) **Maximum acceleration**, and (iii) **Maximum speed** of the collar.
[\/STATEMENT]

[DERIVATION]
1. **Effective Stiffness ($k_{\\text{eff}}$):** When displaced by $x$, one spring pulls back ($-kx$) while the other pushes back ($-kx$), so forces add identically as **Parallel springs**:
   $$k_{\\text{eff}} = k + k = 2(1200) = \\mathbf{2400\\text{ N m}^{-1}}$$
2. **Angular Frequency & Linear Frequency ($\\nu = \\omega / 2\\pi$):**
   $$\\omega = \\sqrt{\\frac{k_{\\text{eff}}}{m}} = \\sqrt{\\frac{2400}{3.0}} = \\sqrt{800} = 28.28\\text{ rad s}^{-1}$$
   $$\\nu = \\frac{\\omega}{2\\pi} = \\frac{28.28}{2\\pi} = \\mathbf{4.50\\text{ Hz}} \\qquad (T = 0.222\\text{ s})$$
3. **Max Acceleration ($a_{\\max} = \\omega^2 A$) & Max Speed ($v_{\\max} = \\omega A$)** with $A = 0.02\\text{ m}$:
   $$a_{\\max} = (800)(0.02) = \\mathbf{16\\text{ m s}^{-2}}, \\qquad v_{\\max} = (28.28)(0.02) = \\mathbf{0.566\\text{ m s}^{-1}}$$
[\/DERIVATION]

[RESULT]
$$\\mathbf{\\nu = 4.50\\text{ Hz}} \\qquad \\mathbf{a_{\\max} = 16\\text{ m s}^{-2}} \\qquad \\mathbf{v_{\\max} = 0.566\\text{ m s}^{-1}}$$
[\/RESULT]
    `,
  },
  {
    id: 'xi-13-exc-1',
    classLevel: 'XI',
    chapterNum: 13,
    category: 'exercises',
    title: 'NCERT Exercise 13.1: Spring Balance Scale Calibration & Oscillating Body Weight',
    sourceBadge: 'NCERT Ch 13 Exercise (Spring Balance)',
    pyqTag: 'NCERT Exercise • Spring Balance Stiffness & Weight',
    content: `
[STATEMENT]
A spring balance has a scale that reads from **$0$ to $50\\text{ kg}$**. The length of the scale is **$20\\text{ cm}$**. A body suspended from this balance, when displaced and released, oscillates with a period of **$0.60\\text{ s}$**. What is the **mass / weight of the body**? ($g = 9.8\\text{ m s}^{-2}$).
[\/STATEMENT]

[DERIVATION]
1. **Determine Spring Constant ($k$) From Full-Scale Deflection:**
   Maximum load $F = M g = 50 \\times 9.8 = 490\\text{ N}$ produces stretch $x = 20\\text{ cm} = 0.20\\text{ m}$:
   $$k = \\frac{F}{x} = \\frac{490}{0.20} = \\mathbf{2450\\text{ N m}^{-1}}$$
2. **Solve for Unknown Suspended Mass ($m$) Using Period $T = 0.60\\text{ s}$:**
   $$T = 2\\pi\\sqrt{\\frac{m}{k}} \\implies m = \\frac{k\\,T^2}{4\\pi^2} = \\frac{2450 \\times (0.60)^2}{4\\pi^2} = \\frac{882}{39.478} = \\mathbf{22.34\\text{ kg}} \\; (\\approx 22.36\\text{ kg using } \\pi = 3.14)$$
3. **Compute Weight in SI Newtons ($W = mg$):**
   $$W = 22.34 \\times 9.8 = \\mathbf{219\\text{ N}} \\; (22.36\\text{ kgf})$$
[\/DERIVATION]

[RESULT]
$$\\mathbf{\\text{Weight} = 219\\text{ N} \\; (\\text{Mass } \\approx 22.36\\text{ kgf})}$$
[\/RESULT]
    `,
  },
  {
    id: 'xi-13-exc-2',
    classLevel: 'XI',
    chapterNum: 13,
    category: 'exercises',
    title: 'NCERT Exercise 13.2: Maximum Speed of a Piston Executing SHM Inside a Cylinder',
    sourceBadge: 'NCERT Ch 13 Exercise (Engine Piston SHM)',
    pyqTag: 'NCERT Exercise • Piston Stroke vs. Amplitude',
    content: `
[STATEMENT]
A cylindrical piston in a cylinder head executes SHM with a **stroke of $1.0\\text{ m}$**. If the piston oscillates at angular frequency **$200\\text{ rad min}^{-1}$**, what is its **maximum speed**? *(Warning: Stroke = Full end-to-end distance $= 2A$!)*
[\/STATEMENT]

[DERIVATION]
1. **Convert Stroke & Angular Frequency to Strict SI Units:**
   - **Amplitude ($A$):** Stroke spans from $-A$ to $+A$, so $2A = 1.0\\text{ m} \\implies \\mathbf{A = 0.50\\text{ m}}$.
   - **Angular Frequency ($\\omega$):**
     $$\\omega = \\frac{200\\text{ rad}}{60\\text{ s}} = \\frac{10}{3}\\text{ rad s}^{-1}$$
2. **Compute Maximum Piston Speed ($v_{\\max} = \\omega A$):**
   $$v_{\\max} = \\left(\\frac{10}{3}\\right)(0.50) = \\frac{5}{3} = \\mathbf{1.67\\text{ m s}^{-1}}$$
[\/DERIVATION]

[RESULT]
$$\\mathbf{v_{\\max} = 1.67\\text{ m s}^{-1}}$$
[\/RESULT]
    `,
  },
  {
    id: 'xi-13-exc-3',
    classLevel: 'XI',
    chapterNum: 13,
    category: 'exercises',
    title: 'NCERT Exercise 13.3: Seconds Pendulum Length & Earth Pendulum Moved to Moon',
    sourceBadge: 'NCERT Ch 13 Exercise (Pendulum Scaling)',
    pyqTag: 'NCERT Exercise • Seconds Pendulum & Moon g Scaling',
    content: `
[STATEMENT]
1. What is the **length of a seconds pendulum** on Earth ($g = 9.8\\text{ m s}^{-2}$)?
2. What is the **acceleration due to gravity on the surface of the moon** if an astronaut's simple pendulum with period **$3.5\\text{ s}$ on Earth** ($g_E = 9.8\\text{ m s}^{-2}$) is moved to the Moon where $g_M = 1.7\\text{ m s}^{-2}$? Find its **new time period on the Moon**.
[\/STATEMENT]

[DERIVATION]
1. **Length of a Seconds Pendulum ($T = 2.0\\text{ s}$):**
   $$T = 2\\pi\\sqrt{\\frac{L}{g}} \\implies L = \\frac{g T^2}{4\\pi^2} = \\frac{9.8 \\times (2.0)^2}{4\\pi^2} = \\frac{9.8}{9.87} = \\mathbf{0.993\\text{ m}} \\; (\\approx 1.0\\text{ m})$$
2. **Time Period Scaling on the Moon ($T \\propto 1/\\sqrt{g}$ for fixed $L$):**
   $$\\frac{T_{\\text{Moon}}}{T_{\\text{Earth}}} = \\sqrt{\\frac{g_E}{g_M}} \\implies T_{\\text{Moon}} = 3.5\\sqrt{\\frac{9.8}{1.7}} = 3.5 \\times 2.401 = \\mathbf{8.40\\text{ s}}$$
[\/DERIVATION]

[RESULT]
$$\\mathbf{L_{\\text{seconds}} \\approx 0.993\\text{ m}} \\qquad \\mathbf{T_{\\text{Moon}} \\approx 8.4\\text{ s}}$$
[\/RESULT]
    `,
  },

  /* ==========================================================================
     3. HIGH-YIELD COMPETENCY & JEE/NEET EDGE QUESTIONS (10 CBQs)
     ========================================================================== */
  {
    id: 'xi-13-cbq-1',
    classLevel: 'XI',
    chapterNum: 13,
    category: 'competitive',
    title: 'CBQ 1 (Assertion–Reason): Small-Angle Limit for Simple Pendulum SHM',
    sourceBadge: 'CBSE Assertion–Reason',
    pyqTag: 'CBQ • Simple Pendulum Small-Angle Condition',
    content: `
**Assertion (A):** A simple pendulum executes strictly Simple Harmonic Motion only when its angular amplitude $\\theta_0$ is kept small ($\\lesssim 10^\\circ$).  
**Reason (R):** Only for small angles does $\\sin\\theta \\approx \\theta$, making restoring torque $\\tau = -mgL\\sin\\theta$ linear in $\\theta$; for large angles, $\\sin\\theta < \\theta$ causes the actual period to exceed $2\\pi\\sqrt{L/g}$.

<details class="mt-3 p-3 rounded-xl bg-slate-100 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 cursor-pointer">
  <summary class="font-bold text-indigo-700 dark:text-cyan-400">Show Answer & Reasoning</summary>
  <div class="mt-2 space-y-2 text-sm">
    <p><strong>Correct Option: Both (A) and (R) are true, and (R) is the correct explanation of (A).</strong></p>
    <p>When $\\theta_0$ becomes large, $\\sin\\theta = \\theta - \\theta^3/6 + \\dots$ drops slightly below $\\theta$, weakening the restoring torque so the swing takes measurably longer than $2\\pi\\sqrt{L/g}$!</p>
  </div>
</details>
    `,
  },
  {
    id: 'xi-13-cbq-2',
    classLevel: 'XI',
    chapterNum: 13,
    category: 'competitive',
    title: 'CBQ 2 (Assertion–Reason): Moving a Spring Clock vs. Pendulum Clock to the Moon',
    sourceBadge: 'CBSE / NEET Gravitation–SHM Link',
    pyqTag: 'CBQ • Moon Clock Comparison',
    content: `
**Assertion (A):** A pendulum clock loses time (runs much slower) on the Moon, whereas a spring-driven wristwatch keeps exact time identically on Earth and on the Moon.  
**Reason (R):** Pendulum period $T = 2\\pi\\sqrt{L/g}$ increases inversely as $1/\\sqrt{g}$ under weak lunar gravity, whereas spring period $T = 2\\pi\\sqrt{m/k}$ depends only on inertial mass $m$ and spring stiffness $k$.

<details class="mt-3 p-3 rounded-xl bg-slate-100 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 cursor-pointer">
  <summary class="font-bold text-indigo-700 dark:text-cyan-400">Show Answer & Reasoning</summary>
  <div class="mt-2 space-y-2 text-sm">
    <p><strong>Correct Option: Both (A) and (R) are true, and (R) correctly explains (A).</strong></p>
    <p>Since $g_{\\text{Moon}} \\approx g_{\\text{Earth}}/6$, a pendulum clock ticks slower by factor $\\sqrt{6} \\approx 2.45\\times$, whereas spring oscillations remain unaffected by gravity!</p>
  </div>
</details>
    `,
  },
  {
    id: 'xi-13-cbq-3',
    classLevel: 'XI',
    chapterNum: 13,
    category: 'competitive',
    title: 'CBQ 3 (Case-Study): Spring vs. Pendulum Seismograph Inside an Accelerating Elevator',
    sourceBadge: 'CBSE Case Study ($g_{eff}$ Elevator)',
    pyqTag: 'CBQ • Non-Inertial Lift Frame Oscillators',
    content: `
An aerospace engineer mounts both a **vertical spring–mass oscillator** (period $T_s = 2.0\\text{ s}$ at rest) and a **simple pendulum** (period $T_p = 2.0\\text{ s}$ at rest) inside an elevator cabin:
1. When the elevator accelerates **upward at $a = g/3$**, calculate the new periods **$T_s'$ and $T_p'$**.
2. Suppose the elevator cable suddenly snaps and the cabin enters **free fall** ($a = g$ downward). Describe the behaviour of both oscillators!

<details class="mt-3 p-3 rounded-xl bg-slate-100 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 cursor-pointer">
  <summary class="font-bold text-indigo-700 dark:text-cyan-400">Show Step-by-Step Solution & Answer</summary>
  <div class="mt-2 space-y-2 text-sm">
    <ol>
      <li><strong>Upward Lift ($a = g/3 \\implies g_{\\text{eff}} = g + g/3 = \\frac{4}{3}g$):</strong>
        - Spring oscillator period stays **completely invariant**: **$T_s' = \\mathbf{2.0\\text{ s}}$** (only equilibrium shifts downward slightly!).
        - Pendulum speeds up: $T_p' = T_p\\sqrt{\\frac{g}{g_{\\text{eff}}}} = 2.0\\sqrt{\\frac{3}{4}} = \\mathbf{\\sqrt{3} \\approx 1.73\\text{ s}}$.
      </li>
      <li><strong>Free Fall ($a = g \\implies g_{\\text{eff}} = 0$):</strong>
        - Pendulum tension vanishes ($T_p \\to \\mathbf{\\infty}$): zero restoring gravity means **NO pendulum oscillation**!
        - Spring–mass STILL oscillates cleanly about its natural unstretched length with **$T_s' = 2.0\\text{ s}$**!
      </li>
    </ol>
  </div>
</details>
    `,
  },
  {
    id: 'xi-13-cbq-4',
    classLevel: 'XI',
    chapterNum: 13,
    category: 'competitive',
    title: 'CBQ 4 (Graph-Based): Reading ω from a–x Line, v–x Ellipse & Double-Freq K(t)',
    sourceBadge: 'CBSE Competency Graph Analysis',
    pyqTag: 'CBQ • Reading SHM Plots & Double Energy Frequency',
    content: `
1. An SHM acceleration–displacement ($a$ vs. $x$) straight-line graph passes through $(x = +0.20\\text{ m}, \\; a = -5.0\\text{ m s}^{-2})$. Calculate the oscillator's **angular frequency $\\omega$** and **time period $T$**.
2. A $v\\text{–}x$ phase ellipse has semi-major axis $x_{\\max} = 4\\text{ cm}$ and vertical intercept $v_{\\max} = 12\\text{ cm s}^{-1}$. Find **$\\omega$**.
3. If $K(t)$ hits **$10$ peaks per second**, what is the displacement **SHM frequency $\\nu$**?

<details class="mt-3 p-3 rounded-xl bg-slate-100 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 cursor-pointer">
  <summary class="font-bold text-indigo-700 dark:text-cyan-400">Show Step-by-Step Solution & Answer</summary>
  <div class="mt-2 space-y-2 text-sm">
    <ol>
      <li><strong>Slope of $a\\text{–}x$ Line ($a = -\\omega^2 x$):</strong>
        $$\\omega^2 = -\\frac{a}{x} = \\frac{5.0}{0.20} = 25\\text{ s}^{-2} \\implies \\mathbf{\\omega = 5.0\\text{ rad s}^{-1}}, \\quad T = \\frac{2\\pi}{5} = \\mathbf{1.26\\text{ s}}$$
      </li>
      <li><strong>From $v\\text{–}x$ Ellipse ($v_{\\max} = \\omega A$):</strong> $\\omega = \\frac{12\\text{ cm s}^{-1}}{4\\text{ cm}} = \\mathbf{3.0\\text{ rad s}^{-1}}$.</li>
      <li><strong>Double-Frequency Trap:</strong> Kinetic energy peaks twice per SHM cycle ($\\nu_K = 2\\nu$), so **$\\nu = 10 / 2 = \\mathbf{5.0\\text{ Hz}}$**!</li>
    </ol>
  </div>
</details>
    `,
  },
  {
    id: 'xi-13-cbq-5',
    classLevel: 'XI',
    chapterNum: 13,
    category: 'competitive',
    title: 'CBQ 5 (Energy Split): Exact KE & PE Fractions at Half-Amplitude (x = A/2 vs. A/√2)',
    sourceBadge: 'NEET / JEE Classic Energy Split',
    pyqTag: 'CBQ • SHM Energy Fraction Ratios',
    content: `
An SHM particle oscillates with total mechanical energy **$E$** and amplitude **$A$**.
1. At half-amplitude **$x = A/2$**, compute the exact fractions **$U/E$** and **$K/E$** (and ratio $K : U$).
2. At what displacement $x$ does kinetic energy equal **three times** potential energy (**$K = 3U$**)?

<details class="mt-3 p-3 rounded-xl bg-slate-100 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 cursor-pointer">
  <summary class="font-bold text-indigo-700 dark:text-cyan-400">Show Step-by-Step Solution & Answer</summary>
  <div class="mt-2 space-y-2 text-sm">
    <ol>
      <li><strong>At $x = A/2$:</strong>
        $$\\frac{U}{E} = \\frac{\\frac{1}{2}kx^2}{\\frac{1}{2}kA^2} = \\left(\\frac{x}{A}\\right)^2 = \\left(\\frac{1}{2}\\right)^2 = \\mathbf{\\frac{1}{4}} \\implies \\frac{K}{E} = 1 - \\frac{1}{4} = \\mathbf{\\frac{3}{4}}$$
        Hence **$K : U = 3 : 1$** ($75\\%$ Kinetic, $25\\%$ Potential)!
      </li>
      <li><strong>Where $K = 3U$ (i.e., $U = E/4$):</strong> Directly above gives **$x = \\pm \\dfrac{A}{2}$**! *(While $K = U = E/2$ sits at $x = \\pm A/\\sqrt{2}$!)*</li>
    </ol>
  </div>
</details>
    `,
  },
  {
    id: 'xi-13-cbq-6',
    classLevel: 'XI',
    chapterNum: 13,
    category: 'competitive',
    title: 'CBQ 6 (Reference Circle Timing): Shortest Time From 0 → A/2 vs. A/2 → A (T = 6 s)',
    sourceBadge: 'JEE Main Phasor Classic',
    pyqTag: 'CBQ • T/12 vs T/6 Time Interval',
    content: `
A particle executes SHM with time period **$T = 6.0\\text{ s}$** and amplitude $A$. Calculate the minimum time required for it to travel:
1. From mean equilibrium **$x = 0$ to $x = +A/2$** ($t_1$),
2. From **$x = +A/2$ to extreme $x = +A$** ($t_2$).

<details class="mt-3 p-3 rounded-xl bg-slate-100 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 cursor-pointer">
  <summary class="font-bold text-indigo-700 dark:text-cyan-400">Show Step-by-Step Solution & Answer</summary>
  <div class="mt-2 space-y-2 text-sm">
    <ol>
      <li><strong>From $x = 0 \\to A/2$ (Use $x = A\\sin\\omega t$):</strong> $\\sin(\\omega t_1) = 1/2 \\implies \\omega t_1 = \\frac{\\pi}{6} \\implies t_1 = \\frac{T}{12} = \\frac{6.0}{12} = \\mathbf{0.50\\text{ s}}$.</li>
      <li><strong>From $x = A/2 \\to A$:</strong> Mean to extreme takes $T/4 = 1.50\\text{ s}$, so remaining time $t_2 = \\frac{T}{4} - \\frac{T}{12} = \\frac{T}{6} = \\frac{6.0}{6} = \\mathbf{1.00\\text{ s}}$!</li>
    </ol>
  </div>
</details>
    `,
  },
  {
    id: 'xi-13-cbq-7',
    classLevel: 'XI',
    chapterNum: 13,
    category: 'competitive',
    title: 'CBQ 7 (Drainage COM Paradox): Hollow Pendulum Bob Filled With Leaking Water',
    sourceBadge: 'CBSE Conceptual Paradox',
    pyqTag: 'CBQ • Effective Length Shift of Leaking Bob',
    content: `
A hollow spherical pendulum bob is completely filled with water and suspended by a long thread. A tiny pinhole is pierced at the bottom of the bob so water leaks slowly out until it empties completely. How does the **time period $T$ vary continuously from start to finish**?

<details class="mt-3 p-3 rounded-xl bg-slate-100 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 cursor-pointer">
  <summary class="font-bold text-indigo-700 dark:text-cyan-400">Show Answer & Reasoning</summary>
  <div class="mt-2 space-y-2 text-sm">
    <p><strong>Time period $T$ FIRST INCREASES, reaches a maximum, and THEN DECREASES back to its exact initial value!</strong></p>
    <ul>
      <li>Recall **$L$ is measured strictly from pivot to the combined Centre of Mass (COM)** of bob + water, NOT to the geometric bob centre!</li>
      <li>Initially full, COM sits at sphere centre ($L = L_0$). As top water drains out, the lower remaining water shifts COM **downward**, increasing effective length $L > L_0 \\implies T$ **rises**!</li>
      <li>Once water drains completely, empty spherical shell COM snaps back cleanly to sphere centre ($L = L_0 \\implies T$ returns to initial **$T_0$**)!</li>
    </ul>
  </div>
</details>
    `,
  },
  {
    id: 'xi-13-cbq-8',
    classLevel: 'XI',
    chapterNum: 13,
    category: 'competitive',
    title: 'CBQ 8: Cutting a Spring into 3 Equal Pieces & Reconnecting in Parallel ($T\' / T$)',
    sourceBadge: 'NEET / JEE Spring Cutting Classic',
    pyqTag: 'CBQ • Spring Cutting & Parallel Combination',
    content: `
A mass $M$ suspended from a uniform spring of stiffness $k$ oscillates with period **$T$**. The spring is cut into **$3$ equal pieces** and **all $3$ pieces are connected in parallel** to carry the exact same mass $M$. Find the **new time period $T'$** in terms of $T$.

<details class="mt-3 p-3 rounded-xl bg-slate-100 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 cursor-pointer">
  <summary class="font-bold text-indigo-700 dark:text-cyan-400">Show Step-by-Step Solution & Answer</summary>
  <div class="mt-2 space-y-2 text-sm">
    <ol>
      <li><strong>Cutting into $n = 3$ Equal Pieces ($k_{\\text{piece}} = 3k$):</strong> Each third-length segment resists stretch $3\\times$ harder.</li>
      <li><strong>Connecting All 3 Pieces in Parallel:</strong>
        $$k_{\\text{eff}} = k_1 + k_2 + k_3 = 3k + 3k + 3k = \\mathbf{9k}$$
      </li>
      <li><strong>New Time Period ($T \\propto 1/\\sqrt{k}$):</strong>
        $$\\frac{T'}{T} = \\sqrt{\\frac{k}{k_{\\text{eff}}}} = \\sqrt{\\frac{k}{9k}} = \\frac{1}{3} \\implies \\mathbf{T' = \\frac{T}{3}}$$
      </li>
    </ol>
  </div>
</details>
    `,
  },
  {
    id: 'xi-13-cbq-9',
    classLevel: 'XI',
    chapterNum: 13,
    category: 'competitive',
    title: 'CBQ 9: Proving SHM Time Period From Two Speeds ($v_1, v_2$) at Positions ($x_1, x_2$)',
    sourceBadge: 'JEE Main Speed–Position Formula',
    pyqTag: 'CBQ • Two-Point SHM Period Extraction',
    content: `
A particle executing SHM has velocities **$v_1$ at displacement $x_1$** and **$v_2$ at displacement $x_2$** from the mean position. Without knowing amplitude $A$, prove that its time period equals:
$$T = 2\\pi\\sqrt{\\frac{x_2^2 - x_1^2}{v_1^2 - v_2^2}}$$

<details class="mt-3 p-3 rounded-xl bg-slate-100 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 cursor-pointer">
  <summary class="font-bold text-indigo-700 dark:text-cyan-400">Show Step-by-Step Solution & Answer</summary>
  <div class="mt-2 space-y-2 text-sm">
    <p>Square $v = \\omega\\sqrt{A^2 - x^2}$ at both coordinates:</p>
    $$v_1^2 = \\omega^2(A^2 - x_1^2), \\qquad v_2^2 = \\omega^2(A^2 - x_2^2)$$
    <p>Subtract the second equation from the first so $A^2$ cancels completely:</p>
    $$v_1^2 - v_2^2 = \\omega^2(x_2^2 - x_1^2) \\implies \\omega = \\sqrt{\\frac{v_1^2 - v_2^2}{x_2^2 - x_1^2}}$$
    <p>Therefore $T = \\dfrac{2\\pi}{\\omega} = \\mathbf{2\\pi\\sqrt{\\dfrac{x_2^2 - x_1^2}{v_1^2 - v_2^2}}}$!</p>
  </div>
</details>
    `,
  },
  {
    id: 'xi-13-cbq-10',
    classLevel: 'XI',
    chapterNum: 13,
    category: 'competitive',
    title: 'CBQ 10: SHM of a Liquid Column in a U-Tube ($T = 2π√(L / 2g)$)',
    sourceBadge: 'JEE / CBSE Fluid SHM Derivation',
    pyqTag: 'CBQ • Liquid U-Tube SHM Proof',
    content: `
A uniform frictionless U-tube of cross-sectional area $A$ holds liquid of density $\\rho$ and total length **$L$** (occupying height $L/2$ in both vertical limbs at equilibrium). One side is depressed by a small displacement $y$ and released. Derive the **time period $T$ of vertical SHM oscillations** of the liquid column!

<details class="mt-3 p-3 rounded-xl bg-slate-100 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 cursor-pointer">
  <summary class="font-bold text-indigo-700 dark:text-cyan-400">Show Step-by-Step Solution & Answer</summary>
  <div class="mt-2 space-y-2 text-sm">
    <ol>
      <li><strong>Total Oscillating Liquid Mass:</strong> $M = \\rho A L$.</li>
      <li><strong>Level Difference & Restoring Weight:</strong> Pushing left limb down by $y$ lifts right limb up by $y$, creating total column height imbalance **$h = 2y$**. Unbalanced downward restoring weight $= -(A \\cdot 2y)\\rho g = -(2 A \\rho g) y$.</li>
      <li><strong>Compute Acceleration ($a = F / M$):</strong>
        $$a = -\\frac{2 A \\rho g}{\\rho A L} y = -\\left(\\frac{2g}{L}\\right) y \\implies \\omega^2 = \\frac{2g}{L}$$
      </li>
      <li><strong>Time Period:</strong> **$T = \\mathbf{2\\pi\\sqrt{\\dfrac{L}{2g}}}$** *(independent of liquid density $\\rho$ and tube area $A$!)*</li>
    </ol>
  </div>
</details>
    `,
  },
];
