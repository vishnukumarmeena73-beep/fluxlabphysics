import type { PhysicsEntry, PrebuiltDiagram } from './types';

export const CLASS11_CH11_DRIVE_LINK =
  'https://drive.google.com/drive/folders/1-fluxlab-class11-ch11-thermodynamics';

export const CLASS11_CH11_DIAGRAMS: Record<string, PrebuiltDiagram> = {
  XI11_CH11_FIRST_LAW_WORK: {
    caption:
      'Figure 11.1: Work as signed area under a P–V indicator curve — positive expansion work W = +∫P dV (left → right) vs. path-dependent intermediate paths A→C→B and A→D→B sharing identical ΔU.',
    svg: `
      <svg viewBox="0 0 680 278" class="w-full h-auto max-w-[680px] mx-auto select-none" role="img" aria-label="P-V indicator diagram illustrating work done as area under the curve alongside path independence of internal energy between two states">
        <defs>
          <marker id="xi11-c11-ax" markerWidth="7" markerHeight="5" refX="6" refY="2.5" orient="auto">
            <polygon points="0,0 7,2.5 0,5" fill="#475569" />
          </marker>
          <marker id="xi11-c11-cyan" markerWidth="7" markerHeight="5" refX="6" refY="2.5" orient="auto">
            <polygon points="0,0 7,2.5 0,5" fill="#0284c7" />
          </marker>
          <marker id="xi11-c11-indigo" markerWidth="7" markerHeight="5" refX="6" refY="2.5" orient="auto">
            <polygon points="0,0 7,2.5 0,5" fill="#4f46e5" />
          </marker>
        </defs>

        <rect width="680" height="278" rx="16" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5" />
        <text x="340" y="24" text-anchor="middle" fill="#0f172a" font-size="13.5" font-weight="800" font-family="Plus Jakarta Sans, sans-serif">First Law Energy Accounting: Work as P–V Area &amp; Path Independence</text>

        <!-- LEFT: Work = Area under P-V curve -->
        <rect x="18" y="40" width="314" height="222" rx="12" fill="#ffffff" stroke="#e2e8f0" />
        <rect x="32" y="50" width="218" height="22" rx="7" fill="#ecfeff" stroke="#22d3ee" />
        <text x="141" y="65" text-anchor="middle" fill="#155e75" font-size="10" font-weight="800">EXPANSION WORK W = ∫P dV &gt; 0</text>

        <line x1="68" y1="216" x2="306" y2="216" stroke="#475569" stroke-width="1.8" marker-end="url(#xi11-c11-ax)" />
        <line x1="68" y1="224" x2="68" y2="86" stroke="#475569" stroke-width="1.8" marker-end="url(#xi11-c11-ax)" />
        <text x="302" y="232" text-anchor="end" fill="#0f172a" font-size="9.8" font-weight="700">Volume V</text>
        <text x="58" y="96" text-anchor="end" fill="#0f172a" font-size="9.8" font-weight="700">P</text>

        <!-- Shaded Area under curve (x=108..264) -->
        <path d="M 108 216 L 108 118 C 160 120, 210 156, 264 176 L 264 216 Z" fill="#cffafe" fill-opacity="0.72" />
        <path d="M 108 118 C 160 120, 210 156, 264 176" fill="none" stroke="#0284c7" stroke-width="3" marker-end="url(#xi11-c11-cyan)" />
        <line x1="108" y1="118" x2="108" y2="216" stroke="#94a3b8" stroke-dasharray="3 3" />
        <line x1="264" y1="176" x2="264" y2="216" stroke="#94a3b8" stroke-dasharray="3 3" />
        <circle cx="108" cy="118" r="4.2" fill="#0284c7" />
        <circle cx="264" cy="176" r="4.2" fill="#0284c7" />
        <text x="108" y="109" text-anchor="middle" fill="#0369a1" font-size="9.5" font-weight="800">A(V₁,P₁)</text>
        <text x="266" y="166" text-anchor="middle" fill="#0369a1" font-size="9.5" font-weight="800">B(V₂,P₂)</text>
        <text x="108" y="230" text-anchor="middle" fill="#475569" font-size="9">V₁</text>
        <text x="264" y="230" text-anchor="middle" fill="#475569" font-size="9">V₂</text>
        <text x="184" y="196" text-anchor="middle" fill="#155e75" font-size="9.8" font-weight="800">Area = +W</text>
        <text x="174" y="250" text-anchor="middle" fill="#0369a1" font-size="9.4" font-weight="800" font-family="JetBrains Mono, monospace">ΔQ = ΔU + ΔW (Expansion: ΔW &gt; 0)</text>

        <!-- RIGHT: Path Independence A->C->B vs A->D->B -->
        <rect x="348" y="40" width="314" height="222" rx="12" fill="#ffffff" stroke="#e2e8f0" />
        <rect x="362" y="50" width="248" height="22" rx="7" fill="#eef2ff" stroke="#818cf8" />
        <text x="486" y="65" text-anchor="middle" fill="#312e81" font-size="10" font-weight="800">PATH INDEPENDENCE OF ΔU</text>

        <line x1="398" y1="216" x2="636" y2="216" stroke="#475569" stroke-width="1.8" marker-end="url(#xi11-c11-ax)" />
        <line x1="398" y1="224" x2="398" y2="86" stroke="#475569" stroke-width="1.8" marker-end="url(#xi11-c11-ax)" />
        <text x="632" y="232" text-anchor="end" fill="#0f172a" font-size="9.8" font-weight="700">V</text>
        <text x="388" y="96" text-anchor="end" fill="#0f172a" font-size="9.8" font-weight="700">P</text>

        <!-- Points A(444,186), C(444,108), B(596,108), D(596,186) -->
        <!-- Path 1: A -> C -> B (Indigo) -->
        <polyline points="444,186 444,108 596,108" fill="none" stroke="#4f46e5" stroke-width="2.8" />
        <!-- Path 2: A -> D -> B (Amber dashed) -->
        <polyline points="444,186 596,186 596,108" fill="none" stroke="#d97706" stroke-width="2.6" stroke-dasharray="5 3" />

        <circle cx="444" cy="186" r="4.5" fill="#0f172a" />
        <circle cx="596" cy="108" r="4.5" fill="#059669" />
        <text x="434" y="196" text-anchor="end" fill="#0f172a" font-size="9.8" font-weight="800">A</text>
        <text x="434" y="108" text-anchor="end" fill="#3730a3" font-size="9.5" font-weight="800">C</text>
        <text x="606" y="108" fill="#065f46" font-size="9.8" font-weight="800">B</text>
        <text x="606" y="192" fill="#b45309" font-size="9.5" font-weight="800">D</text>

        <text x="520" y="98" text-anchor="middle" fill="#3730a3" font-size="9" font-weight="800">Path 1: High W₁</text>
        <text x="520" y="203" text-anchor="middle" fill="#b45309" font-size="9" font-weight="800">Path 2: Low W₂</text>
        <text x="505" y="250" text-anchor="middle" fill="#312e81" font-size="9.4" font-weight="800" font-family="JetBrains Mono, monospace">W₁ ≠ W₂, Q₁ ≠ Q₂, BUT ΔU₁ = ΔU₂!</text>
      </svg>
    `,
  },

  XI11_CH11_ISO_ADI_SLOPES: {
    caption:
      'Figure 11.2: Isothermal (PV = const) vs. Adiabatic (PV^γ = const) curves intersecting at A(V₀, P₀) — adiabatic slope −γ(P/V) is γ times steeper, producing W_iso > W_adi on expansion yet |W_adi| > |W_iso| on compression.',
    svg: `
      <svg viewBox="0 0 680 278" class="w-full h-auto max-w-[680px] mx-auto select-none" role="img" aria-label="P-V curves showing steeper adiabatic slope compared to isothermal slope for both expansion and compression">
        <defs>
          <marker id="xi11-c11-sax" markerWidth="7" markerHeight="5" refX="6" refY="2.5" orient="auto">
            <polygon points="0,0 7,2.5 0,5" fill="#475569" />
          </marker>
        </defs>

        <rect width="680" height="278" rx="16" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5" />
        <text x="340" y="24" text-anchor="middle" fill="#0f172a" font-size="13.5" font-weight="800" font-family="Plus Jakarta Sans, sans-serif">Isothermal vs. Adiabatic Slopes &amp; Expansion/Compression Asymmetry</text>

        <rect x="24" y="40" width="632" height="222" rx="12" fill="#ffffff" stroke="#e2e8f0" />

        <!-- Plot Axes: x:90..410, y:56..226 -->
        <line x1="90" y1="226" x2="416" y2="226" stroke="#475569" stroke-width="2" marker-end="url(#xi11-c11-sax)" />
        <line x1="90" y1="226" x2="90" y2="54" stroke="#475569" stroke-width="2" marker-end="url(#xi11-c11-sax)" />
        <text x="422" y="230" fill="#0f172a" font-size="10.2" font-weight="700">Volume V</text>
        <text x="80" y="64" text-anchor="end" fill="#0f172a" font-size="10" font-weight="700">P</text>

        <!-- Intersection Point A(V0=220, P0=146) -->
        <line x1="220" y1="146" x2="220" y2="226" stroke="#94a3b8" stroke-dasharray="4 3" />
        <text x="220" y="240" text-anchor="middle" fill="#334155" font-size="9.5" font-weight="800">V₀</text>
        <text x="140" y="240" text-anchor="middle" fill="#64748b" font-size="8.8" font-weight="700">V₀/2 (Comp.)</text>
        <text x="346" y="240" text-anchor="middle" fill="#64748b" font-size="8.8" font-weight="700">2V₀ (Exp.)</text>

        <!-- Isothermal hyperbola (blue): passes through (140, 96) -> A(220, 146) -> (346, 178) -->
        <path d="M 134 86 Q 176 122 220 146 Q 280 168 366 184" fill="none" stroke="#0284c7" stroke-width="3" stroke-linecap="round" />
        <text x="372" y="182" fill="#0369a1" font-size="9.5" font-weight="800">Isothermal</text>

        <!-- Steeper Adiabatic curve (rose): passes ABOVE on left (148, 66) -> A(220, 146) -> BELOW on right (346, 206) -->
        <path d="M 148 64 Q 182 114 220 146 Q 278 184 366 208" fill="none" stroke="#e11d48" stroke-width="3" stroke-linecap="round" />
        <text x="372" y="210" fill="#be123c" font-size="9.5" font-weight="800">Adiabatic</text>

        <!-- Center Intersection Dot -->
        <circle cx="220" cy="146" r="4.8" fill="#0f172a" stroke="#ffffff" stroke-width="1.4" />
        <text x="230" y="138" fill="#0f172a" font-size="9.5" font-weight="800">A(V₀, P₀)</text>

        <!-- Right Info Card inside box -->
        <rect x="448" y="64" width="190" height="170" rx="10" fill="#f8fafc" stroke="#cbd5e1" />
        <text x="543" y="84" text-anchor="middle" fill="#0f172a" font-size="10" font-weight="800">STEEPER SLOPE RULE</text>
        <text x="543" y="106" text-anchor="middle" fill="#0369a1" font-size="9.5" font-weight="700" font-family="JetBrains Mono, monospace">Slope_iso = −P / V</text>
        <text x="543" y="124" text-anchor="middle" fill="#be123c" font-size="9.5" font-weight="800" font-family="JetBrains Mono, monospace">Slope_adi = −γ P / V</text>
        <line x1="464" y1="138" x2="622" y2="138" stroke="#cbd5e1" />
        <text x="543" y="158" text-anchor="middle" fill="#065f46" font-size="9.2" font-weight="700">Expansion (V₀ → 2V₀):</text>
        <text x="543" y="173" text-anchor="middle" fill="#0f172a" font-size="9.4" font-weight="800">W_iso &gt; W_adi</text>
        <text x="543" y="196" text-anchor="middle" fill="#9f1239" font-size="9.2" font-weight="700">Compression (V₀ → V₀/2):</text>
        <text x="543" y="211" text-anchor="middle" fill="#0f172a" font-size="9.4" font-weight="800">|W_adi| &gt; |W_iso|</text>
      </svg>
    `,
  },

  XI11_CH11_CYCLIC_LOOPS: {
    caption:
      'Figure 11.3: Closed cyclic processes on a P–V indicator diagram — clockwise cycling produces net positive work done BY the gas (+Area), while anticlockwise cycling requires net work done ON the gas (−Area) with ΔU_cycle = 0.',
    svg: `
      <svg viewBox="0 0 680 272" class="w-full h-auto max-w-[680px] mx-auto select-none" role="img" aria-label="Clockwise positive work thermodynamic loop versus anticlockwise negative work thermodynamic loop">
        <defs>
          <marker id="xi11-c11-lax" markerWidth="7" markerHeight="5" refX="6" refY="2.5" orient="auto">
            <polygon points="0,0 7,2.5 0,5" fill="#475569" />
          </marker>
          <marker id="xi11-c11-lgr" markerWidth="7" markerHeight="5" refX="6" refY="2.5" orient="auto">
            <polygon points="0,0 7,2.5 0,5" fill="#059669" />
          </marker>
          <marker id="xi11-c11-lrs" markerWidth="7" markerHeight="5" refX="6" refY="2.5" orient="auto">
            <polygon points="0,0 7,2.5 0,5" fill="#e11d48" />
          </marker>
        </defs>

        <rect width="680" height="272" rx="16" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5" />
        <text x="340" y="24" text-anchor="middle" fill="#0f172a" font-size="13.5" font-weight="800" font-family="Plus Jakarta Sans, sans-serif">Cyclic P–V Loops: Clockwise (W &gt; 0) vs. Anticlockwise (W &lt; 0)</text>

        <!-- LEFT: Clockwise Loop (Positive Work by Gas) -->
        <rect x="18" y="40" width="314" height="218" rx="12" fill="#ffffff" stroke="#e2e8f0" />
        <rect x="32" y="50" width="234" height="22" rx="7" fill="#ecfdf5" stroke="#34d399" />
        <text x="149" y="65" text-anchor="middle" fill="#065f46" font-size="10" font-weight="800">CLOCKWISE LOOP: W_net = +Area &gt; 0</text>

        <line x1="68" y1="214" x2="296" y2="214" stroke="#475569" stroke-width="1.8" marker-end="url(#xi11-c11-lax)" />
        <line x1="68" y1="222" x2="68" y2="86" stroke="#475569" stroke-width="1.8" marker-end="url(#xi11-c11-lax)" />
        <text x="292" y="229" text-anchor="end" fill="#0f172a" font-size="9.5" font-weight="700">V</text>
        <text x="58" y="96" text-anchor="end" fill="#0f172a" font-size="9.5" font-weight="700">P</text>

        <ellipse cx="184" cy="148" rx="68" ry="42" fill="#d1fae5" fill-opacity="0.72" stroke="#059669" stroke-width="2.8" />
        <!-- Top rightward arrow & bottom leftward arrow -->
        <line x1="160" y1="106" x2="206" y2="106" stroke="#059669" stroke-width="2.4" marker-end="url(#xi11-c11-lgr)" />
        <line x1="206" y1="190" x2="160" y2="190" stroke="#059669" stroke-width="2.4" marker-end="url(#xi11-c11-lgr)" />
        <text x="184" y="146" text-anchor="middle" fill="#065f46" font-size="10" font-weight="800">Work BY Gas</text>
        <text x="184" y="160" text-anchor="middle" fill="#047857" font-size="9" font-weight="700">ΔU = 0, ΔQ = +W</text>
        <text x="174" y="246" text-anchor="middle" fill="#065f46" font-size="9.3" font-weight="800" font-family="JetBrains Mono, monospace">Expands at High P, Compresses at Low P</text>

        <!-- RIGHT: Anticlockwise Loop (Negative Work - on Gas) -->
        <rect x="348" y="40" width="314" height="218" rx="12" fill="#ffffff" stroke="#e2e8f0" />
        <rect x="362" y="50" width="246" height="22" rx="7" fill="#fff1f2" stroke="#fda4af" />
        <text x="485" y="65" text-anchor="middle" fill="#9f1239" font-size="10" font-weight="800">ANTICLOCKWISE LOOP: W_net = −Area &lt; 0</text>

        <line x1="398" y1="214" x2="626" y2="214" stroke="#475569" stroke-width="1.8" marker-end="url(#xi11-c11-lax)" />
        <line x1="398" y1="222" x2="398" y2="86" stroke="#475569" stroke-width="1.8" marker-end="url(#xi11-c11-lax)" />
        <text x="622" y="229" text-anchor="end" fill="#0f172a" font-size="9.5" font-weight="700">V</text>
        <text x="388" y="96" text-anchor="end" fill="#0f172a" font-size="9.5" font-weight="700">P</text>

        <ellipse cx="514" cy="148" rx="68" ry="42" fill="#ffe4e6" fill-opacity="0.72" stroke="#e11d48" stroke-width="2.8" />
        <!-- Top leftward arrow & bottom rightward arrow -->
        <line x1="538" y1="106" x2="492" y2="106" stroke="#e11d48" stroke-width="2.4" marker-end="url(#xi11-c11-lrs)" />
        <line x1="492" y1="190" x2="538" y2="190" stroke="#e11d48" stroke-width="2.4" marker-end="url(#xi11-c11-lrs)" />
        <text x="514" y="146" text-anchor="middle" fill="#9f1239" font-size="10" font-weight="800">Work ON Gas</text>
        <text x="514" y="160" text-anchor="middle" fill="#be123c" font-size="9" font-weight="700">ΔU = 0, ΔQ = −|W|</text>
        <text x="505" y="246" text-anchor="middle" fill="#9f1239" font-size="9.3" font-weight="800" font-family="JetBrains Mono, monospace">Net heat is rejected from gas over cycle</text>
      </svg>
    `,
  },
};

export const CLASS11_CH11_ENTRIES: PhysicsEntry[] = [
  /* ==========================================================================
     1. CHAPTER NOTES (5 High-Yield Short-Notes Cards)
     ========================================================================== */
  {
    id: 'xi-11-not-1',
    classLevel: 'XI',
    chapterNum: 11,
    category: 'derivations',
    title: '11.1 Thermal Equilibrium, Zeroth Law & State Variables',
    sourceBadge: 'NCERT Ch 11 §11.1–11.4',
    pyqTag: 'NCERT Ch 11 • Zeroth Law & State vs. Path Variables',
    content: `[STATEMENT]
- **Zeroth Law of Thermodynamics:** If systems $A$ and $B$ are separately in thermal equilibrium with a third system $C$, then $A$ and $B$ are in thermal equilibrium with each other — defining **Temperature ($T$)**.
- **Equation of State (Ideal Gas):** Links equilibrium state coordinates ($P V = \\mu R T$, with $R = 8.314\\text{ J mol}^{-1}\\text{ K}^{-1}$).
[/STATEMENT]

[DERIVATION]
| Variable Class | Path Dependence | Examples &amp; Key Rule |
| :--- | :--- | :--- |
| **State Variables** | Depend **ONLY on initial &amp; final states** | $P$, $V$, $T$, Internal Energy $U$ ($\\Delta U_{\\text{cyclic}} = 0$) |
| **Path Functions** | Depend **on the $P\\text{–}V$ path** taken | Heat $\\Delta Q$ and Work $\\Delta W = \\int P\\,dV$ (Area under $P\\text{–}V$ curve) |

* **Extensive Variables:** Scale proportionally with system size/mass ($V$, $U$, mass $M$, heat capacity $C$).
* **Intensive Variables:** Stay completely independent of system size ($P$, $T$, density $\\rho$, specific heat $s$, $C_p$, $C_v$).

**Board Tip:** Physics sign convention ($\\Delta Q = \\Delta U + \\Delta W$): **$\\Delta Q > 0$** (heat absorbed), **$\\Delta W > 0$** (work done **by** gas / expansion), **$\\Delta U > 0$** (ideal-gas temperature $T$ rises).
[/DERIVATION]

[RESULT]
$$\\text{Zeroth Law} \\implies T \\text{ exists} \\qquad \\Delta U_{\\text{cyclic}} = 0 \\qquad \\Delta Q > 0,\\; \\Delta W_{\\text{expansion}} > 0$$
[/RESULT]`,
  },
  {
    id: 'xi-11-not-2',
    classLevel: 'XI',
    chapterNum: 11,
    category: 'derivations',
    title: "11.2 First Law of Thermodynamics & Mayer's Relation",
    sourceBadge: 'NCERT Ch 11 §11.5–11.7',
    pyqTag: "NCERT Ch 11 • First Law & Mayer's Relation",
    content: `[STATEMENT]
- **First Law of Thermodynamics (Energy Conservation):** Heat absorbed splits cleanly between internal energy change and work done by the system:
$$\\Delta Q = \\Delta U + \\Delta W = \\Delta U + P\\,\\Delta V$$
- **Molar Specific Heats &amp; Mayer's Relation:** $C_p > C_v$ because extra heat supplies expansion work at constant $P$:
$$C_p - C_v = R \\qquad \\left(C_v = \\frac{R}{\\gamma - 1},\\; C_p = \\frac{\\gamma R}{\\gamma - 1}\\right)$$
[/STATEMENT]

[DIAGRAM:XI11_CH11_FIRST_LAW_WORK]

[DERIVATION]
* **Ideal Gas Internal Energy:** Depends **ONLY on absolute temperature $T$** — so $\\Delta U = \\mu C_v \\Delta T$ holds identically for **ALL** processes (isothermal, isobaric, adiabatic, or arbitrary).
* **Process-Dependent Specific Heat ($C = \\Delta Q / (\\mu\\Delta T)$):** Specific heat of a gas depends on constraints held fixed during heating.

**Board Tip:** For extreme gas processes, $C_{\\text{isothermal}} = \\infty$ (since $\\Delta T = 0$ even with heat flow) and $C_{\\text{adiabatic}} = 0$ (since $\\Delta Q = 0$ despite $\\Delta T \\ne 0$).

<details class="flux-derivation-box" id="deriv-ch11-mayers-relation">
<summary><span class="flux-deriv-summary-left"><span class="flux-deriv-pill">Derivation</span> <strong>Mayer's Relation ($C_p - C_v = R$) via First Law &amp; Dual-Cylinder Model</strong></span><span class="flux-deriv-chevron" aria-hidden="true">▾</span></summary>
<div class="flux-deriv-body">
<div class="flux-deriv-diagram-frame">
<svg class="flux-deriv-svg" viewBox="0 0 540 236" width="100%" role="img" aria-label="Dual cylinder comparison showing constant volume locked piston where Q_v equals dU versus constant pressure free piston where Q_p equals dU plus P dV">
<defs>
<marker id="deriv-c11-mr-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M 1 2 L 9 5 L 1 8 z" class="ds-emerald-f"/></marker>
<marker id="deriv-c11-mr-q" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M 1 2 L 9 5 L 1 8 z" class="ds-rose-f"/></marker>
</defs>
<rect x="6" y="6" width="260" height="224" rx="10" class="ds-panel"/>
<rect x="274" y="6" width="260" height="224" rx="10" class="ds-panel"/>
<text x="136" y="24" text-anchor="middle" font-size="11.2" font-weight="700" class="ds-ink">1. Constant V (Locked Piston)</text>
<rect x="92" y="106" width="88" height="72" class="ds-sky-f" fill-opacity="0.22"/>
<polyline points="92,62 92,178 180,178 180,62" fill="none" class="ds-ink-s" stroke-width="2.2"/>
<rect x="92" y="96" width="88" height="10" rx="2" class="ds-block" stroke-width="1.6"/>
<circle cx="88" cy="101" r="3" class="ds-rose-f"/><circle cx="184" cy="101" r="3" class="ds-rose-f"/>
<text x="194" y="105" font-size="9.8" font-weight="700" class="ds-ink">Fixed</text>
<text x="136" y="146" text-anchor="middle" font-size="10.5" font-weight="700" class="ds-ink">1 mol, ΔT</text>
<line x1="136" y1="204" x2="136" y2="180" class="ds-rose-s" stroke-width="2" marker-end="url(#deriv-c11-mr-q)"/>
<text x="144" y="198" font-size="10" font-weight="700" class="ds-ink">ΔQ_v = C_v ΔT</text>
<text x="136" y="219" text-anchor="middle" font-size="10.2" font-weight="700" class="ds-ink">ΔW = 0 ⇒ ΔU = C_v ΔT</text>
<text x="404" y="24" text-anchor="middle" font-size="11.2" font-weight="700" class="ds-ink">2. Constant P (Free Piston)</text>
<rect x="360" y="76" width="88" height="102" class="ds-sky-f" fill-opacity="0.22"/>
<polyline points="360,52 360,178 448,178 448,52" fill="none" class="ds-ink-s" stroke-width="2.2"/>
<line x1="360" y1="106" x2="448" y2="106" class="ds-muted" stroke-width="1.2" stroke-dasharray="3 3"/>
<rect x="360" y="66" width="88" height="10" rx="2" class="ds-block" stroke-width="1.6"/>
<line x1="460" y1="104" x2="460" y2="76" class="ds-emerald-s" stroke-width="2" marker-end="url(#deriv-c11-mr-arr)"/>
<text x="468" y="94" font-size="10" font-weight="700" class="ds-ink">ΔV (PΔV)</text>
<text x="404" y="146" text-anchor="middle" font-size="10.5" font-weight="700" class="ds-ink">1 mol, ΔT</text>
<line x1="404" y1="204" x2="404" y2="180" class="ds-rose-s" stroke-width="2" marker-end="url(#deriv-c11-mr-q)"/>
<text x="412" y="198" font-size="10" font-weight="700" class="ds-ink">ΔQ_p = C_p ΔT</text>
<text x="404" y="219" text-anchor="middle" font-size="10.2" font-weight="700" class="ds-ink">C_p ΔT = ΔU + PΔV</text>
</svg>
</div>
<h4 class="flux-deriv-subhead">Zero-Skipped-Step First Law Derivation</h4>
<ol class="flux-deriv-steps">
<li>Consider $\\mu = 1\\text{ mole}$ of an ideal gas undergoing temperature rise $\\Delta T$.</li>
<li><strong>Constant Volume Heating ($\\Delta V = 0 \\implies \\Delta W = 0$):</strong> Apply First Law $\\Delta Q = \\Delta U + \\Delta W$:
$$\\Delta Q_v = C_v\\,\\Delta T = \\Delta U + 0 \\implies \\Delta U = C_v\\,\\Delta T$$
Since ideal gas internal energy $U$ depends strictly on $T$, $\\Delta U = C_v\\Delta T$ holds for <em>any</em> process between $T$ and $T + \\Delta T$.</li>
<li><strong>Constant Pressure Heating ($P = \\text{const}$):</strong> Supplying $\\Delta Q_p = C_p\\Delta T$ warms the gas by $\\Delta U$ and expands it against constant pressure ($\\Delta W = P\\Delta V$):
$$C_p\\,\\Delta T = \\Delta U + P\\,\\Delta V = C_v\\,\\Delta T + P\\,\\Delta V$$</li>
<li>Differentiate the ideal gas law $PV = RT$ (for $1\\text{ mole}$ at constant $P$):
$$P\\,\\Delta V = R\\,\\Delta T$$</li>
<li>Substitute $P\\Delta V = R\\Delta T$ cleanly and divide every term by $\\Delta T \\ne 0$:
$$C_p\\,\\Delta T = C_v\\,\\Delta T + R\\,\\Delta T \\implies C_p - C_v = R$$</li>
</ol>
</div>
</details>
[/DERIVATION]

[RESULT]
$$\\Delta Q = \\Delta U + P\\,\\Delta V \\qquad \\Delta U = \\mu C_v \\Delta T \\; (\\text{All Paths}) \\qquad C_p - C_v = R$$
[/RESULT]`,
  },
  {
    id: 'xi-11-not-3',
    classLevel: 'XI',
    chapterNum: 11,
    category: 'derivations',
    title: '11.3 Isothermal & Adiabatic Processes (Interactive Studio)',
    sourceBadge: 'NCERT Ch 11 §11.8–11.9 (Interactive Studio)',
    pyqTag: 'NCERT Ch 11 • Isothermal vs. Adiabatic Processes',
    content: `[STATEMENT]
- **Isothermal Process ($T = \\text{const}$):** Slow, conducting-wall equilibrium transition ($PV = \\text{const}$, $\\Delta U = 0 \\implies \\Delta Q = W$).
- **Adiabatic Process ($\\Delta Q = 0$):** Fast, insulated-wall transition ($PV^\\gamma = \\text{const}$, $\\Delta W = -\\Delta U$ — expansion cools, compression heats).
[/STATEMENT]

[DIAGRAM:XI11_CH11_ISO_ADI_SLOPES]

[DERIVATION]
| Parameter | Isothermal ($T = \\text{const}$) | Adiabatic ($\\Delta Q = 0$) |
| :--- | :--- | :--- |
| **Walls &amp; Speed** | Diathermic (conducting), infinitely slow | Adiabatic (insulating), rapid |
| **State Relations** | $P V = \\text{const}$ ($P_1 V_1 = P_2 V_2$) | $P V^\\gamma = \\text{const}$, $\\;T V^{\\gamma - 1} = \\text{const}$, $\\;T^\\gamma P^{1 - \\gamma} = \\text{const}$ |
| **First Law &amp; Work** | $\\Delta U = 0$; $\\;W = \\mu RT\\ln\\!\\left(\\dfrac{V_2}{V_1}\\right) = 2.303\\,\\mu RT\\log_{10}\\!\\left(\\dfrac{V_2}{V_1}\\right)$ | $\\Delta W = -\\Delta U$; $\\;W = \\dfrac{P_1 V_1 - P_2 V_2}{\\gamma - 1} = \\dfrac{\\mu R(T_1 - T_2)}{\\gamma - 1}$ |

* **Slope Comparison Rule:** At any intersecting point on a $P\\text{–}V$ graph, the **Adiabatic curve is $\\gamma$ times steeper** than the Isothermal curve:
  $$\\left(\\frac{dP}{dV}\\right)_{\\text{adi}} = \\gamma\\left(\\frac{dP}{dV}\\right)_{\\text{iso}}$$

<details class="flux-derivation-box" id="deriv-ch11-isothermal-work">
<summary><span class="flux-deriv-summary-left"><span class="flux-deriv-pill">Derivation</span> <strong>Isothermal Work ($W_{\\text{iso}} = \\mu RT\\ln\\frac{V_2}{V_1} = 2.303\\,\\mu RT\\log_{10}\\frac{P_1}{P_2}$)</strong></span><span class="flux-deriv-chevron" aria-hidden="true">▾</span></summary>
<div class="flux-deriv-body">
<div class="flux-deriv-diagram-frame">
<svg class="flux-deriv-svg" viewBox="0 0 540 236" width="100%" role="img" aria-label="P-V hyperbolic isotherm curve from V1 to V2 showing shaded elemental area strip P dV">
<defs>
<marker id="deriv-c11-iw-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M 1 2 L 9 5 L 1 8 z" class="ds-axis-f"/></marker>
<marker id="deriv-c11-iw-c" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M 1 2 L 9 5 L 1 8 z" class="ds-sky-f"/></marker>
</defs>
<rect x="6" y="6" width="328" height="224" rx="10" class="ds-panel"/>
<rect x="342" y="6" width="192" height="224" rx="10" class="ds-panel"/>
<text x="170" y="24" text-anchor="middle" font-size="11.2" font-weight="700" class="ds-ink">Isothermal P–V Hyperbola (PV = μRT)</text>
<line x1="58" y1="200" x2="316" y2="200" class="ds-axis" stroke-width="1.5" marker-end="url(#deriv-c11-iw-arr)"/>
<line x1="58" y1="204" x2="58" y2="42" class="ds-axis" stroke-width="1.5" marker-end="url(#deriv-c11-iw-arr)"/>
<text x="320" y="204" font-size="10.5" font-weight="700" class="ds-ink">V</text>
<text x="48" y="48" text-anchor="end" font-size="10.5" font-weight="700" class="ds-ink">P</text>
<path d="M 114 200 L 114 100 L 144 125 L 174 140 L 204 150 L 234 157.1 L 264 162.5 L 264 200 Z" class="ds-sky-f" fill-opacity="0.18"/>
<rect x="174" y="140" width="16" height="60" class="ds-indigo-f" fill-opacity="0.32" stroke-width="1"/>
<path d="M 90 63.6 L 114 100 L 144 125 L 174 140 L 204 150 L 234 157.1 L 264 162.5 L 304 167.9" fill="none" class="ds-sky-s" stroke-width="2.4" stroke-linecap="round" marker-end="url(#deriv-c11-iw-c)"/>
<circle cx="114" cy="100" r="3.6" class="ds-sky-f"/>
<circle cx="264" cy="162.5" r="3.6" class="ds-sky-f"/>
<text x="114" y="90" text-anchor="middle" font-size="10" font-weight="700" class="ds-ink">A(V₁, P₁)</text>
<text x="266" y="152" text-anchor="middle" font-size="10" font-weight="700" class="ds-ink">B(V₂, P₂)</text>
<text x="114" y="214" text-anchor="middle" font-size="10" font-weight="700" class="ds-ink">V₁</text>
<text x="182" y="214" text-anchor="middle" font-size="9.5" font-weight="700" class="ds-ink">dV</text>
<text x="264" y="214" text-anchor="middle" font-size="10" font-weight="700" class="ds-ink">V₂</text>
<text x="182" y="176" text-anchor="middle" font-size="9.8" font-weight="700" class="ds-ink ds-label">P dV</text>
<text x="438" y="26" text-anchor="middle" font-size="11" font-weight="700" class="ds-ink">Integral Steps</text>
<rect x="356" y="46" width="164" height="54" rx="8" class="ds-bg" stroke-width="1"/>
<text x="438" y="66" text-anchor="middle" font-size="10.2" font-weight="700" class="ds-ink">Substitute P = μRT / V</text>
<text x="438" y="84" text-anchor="middle" font-size="10.2" font-weight="700" class="ds-ink">(T = constant moves out)</text>
<rect x="356" y="114" width="164" height="96" rx="8" class="ds-bg" stroke-width="1"/>
<text x="438" y="136" text-anchor="middle" font-size="10.2" font-weight="700" class="ds-ink">W = μRT ∫(1/V) dV</text>
<text x="438" y="158" text-anchor="middle" font-size="10.2" font-weight="700" class="ds-ink">= μRT ln(V₂ / V₁)</text>
<text x="438" y="180" text-anchor="middle" font-size="10" font-weight="700" class="ds-ink">= 2.303 μRT log₁₀(P₁/P₂)</text>
<text x="438" y="198" text-anchor="middle" font-size="9.4" font-weight="600" class="ds-muted">(Since V₂/V₁ = P₁/P₂)</text>
</svg>
</div>
<h4 class="flux-deriv-subhead">Zero-Skipped-Step Integral Proof</h4>
<ol class="flux-deriv-steps">
<li>Consider $\\mu$ moles of ideal gas expanding isothermally ($T = \\text{const}$) from $(P_1, V_1)$ to $(P_2, V_2)$.</li>
<li>Write elemental expansion work $dW = P\\,dV$ and substitute $P = \\frac{\\mu RT}{V}$ from the ideal gas law:
$$W = \\int_{V_1}^{V_2} P\\,dV = \\int_{V_1}^{V_2} \\frac{\\mu R T}{V}\\,dV = \\mu R T \\int_{V_1}^{V_2} \\frac{dV}{V}$$</li>
<li>Evaluate $\\int \\frac{dV}{V} = \\ln V$ cleanly across limits $V_1 \\to V_2$:
$$W = \\mu R T\\left[\\ln V_2 - \\ln V_1\\right] = \\mu R T\\,\\ln\\!\\left(\\frac{V_2}{V_1}\\right)$$</li>
<li>Convert natural log to base-$10$ ($\\ln x = 2.303\\log_{10} x$) and apply Boyle's law ($P_1 V_1 = P_2 V_2 \\implies \\frac{V_2}{V_1} = \\frac{P_1}{P_2}$):
$$W_{\\text{iso}} = 2.303\\,\\mu R T\\,\\log_{10}\\!\\left(\\frac{V_2}{V_1}\\right) = 2.303\\,\\mu R T\\,\\log_{10}\\!\\left(\\frac{P_1}{P_2}\\right)$$</li>
</ol>
</div>
</details>

<details class="flux-derivation-box" id="deriv-ch11-adiabatic-work">
<summary><span class="flux-deriv-summary-left"><span class="flux-deriv-pill">Derivation</span> <strong>Adiabatic Work ($W_{\\text{adi}} = \\frac{P_1 V_1 - P_2 V_2}{\\gamma - 1} = \\frac{\\mu R(T_1 - T_2)}{\\gamma - 1}$)</strong></span><span class="flux-deriv-chevron" aria-hidden="true">▾</span></summary>
<div class="flux-deriv-body">
<div class="flux-deriv-diagram-frame">
<svg class="flux-deriv-svg" viewBox="0 0 540 236" width="100%" role="img" aria-label="Steep adiabatic P-V curve from V1 to V2 showing shaded work area and dV strip">
<defs>
<marker id="deriv-c11-aw-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M 1 2 L 9 5 L 1 8 z" class="ds-axis-f"/></marker>
<marker id="deriv-c11-aw-r" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M 1 2 L 9 5 L 1 8 z" class="ds-rose-f"/></marker>
</defs>
<rect x="6" y="6" width="328" height="224" rx="10" class="ds-panel"/>
<rect x="342" y="6" width="192" height="224" rx="10" class="ds-panel"/>
<text x="170" y="24" text-anchor="middle" font-size="11.2" font-weight="700" class="ds-ink">Steep Adiabatic P–V Curve (PV^γ = k)</text>
<line x1="58" y1="200" x2="316" y2="200" class="ds-axis" stroke-width="1.5" marker-end="url(#deriv-c11-aw-arr)"/>
<line x1="58" y1="204" x2="58" y2="42" class="ds-axis" stroke-width="1.5" marker-end="url(#deriv-c11-aw-arr)"/>
<text x="320" y="204" font-size="10.5" font-weight="700" class="ds-ink">V</text>
<text x="48" y="48" text-anchor="end" font-size="10.5" font-weight="700" class="ds-ink">P</text>
<path d="M 114 200 L 114 90 L 144 126.5 L 174 146.2 L 204 158.3 L 264 172.2 L 264 200 Z" class="ds-rose-f" fill-opacity="0.16"/>
<rect x="174" y="146.2" width="16" height="53.8" class="ds-amber-f" fill-opacity="0.34" stroke-width="1"/>
<path d="M 96 50 L 114 90 L 144 126.5 L 174 146.2 L 204 158.3 L 264 172.2 L 294 176.4" fill="none" class="ds-rose-s" stroke-width="2.4" stroke-linecap="round" marker-end="url(#deriv-c11-aw-r)"/>
<circle cx="114" cy="90" r="3.6" class="ds-rose-f"/>
<circle cx="264" cy="172.2" r="3.6" class="ds-rose-f"/>
<text x="114" y="80" text-anchor="middle" font-size="10" font-weight="700" class="ds-ink">A(P₁, V₁, T₁)</text>
<text x="266" y="160" text-anchor="middle" font-size="10" font-weight="700" class="ds-ink">B(P₂, V₂, T₂)</text>
<text x="114" y="214" text-anchor="middle" font-size="10" font-weight="700" class="ds-ink">V₁</text>
<text x="182" y="214" text-anchor="middle" font-size="9.5" font-weight="700" class="ds-ink">dV</text>
<text x="264" y="214" text-anchor="middle" font-size="10" font-weight="700" class="ds-ink">V₂</text>
<text x="182" y="180" text-anchor="middle" font-size="9.6" font-weight="700" class="ds-ink ds-label">k V^−γ</text>
<text x="438" y="26" text-anchor="middle" font-size="11" font-weight="700" class="ds-ink">Power-Law Trick</text>
<rect x="356" y="46" width="164" height="56" rx="8" class="ds-bg" stroke-width="1"/>
<text x="438" y="66" text-anchor="middle" font-size="10.2" font-weight="700" class="ds-ink">k = P₁ V₁^γ = P₂ V₂^γ</text>
<text x="438" y="86" text-anchor="middle" font-size="10.2" font-weight="700" class="ds-ink">⇒ k V_i^(1−γ) = P_i V_i</text>
<rect x="356" y="116" width="164" height="94" rx="8" class="ds-bg" stroke-width="1"/>
<text x="438" y="138" text-anchor="middle" font-size="10.2" font-weight="700" class="ds-ink">W = (P₁V₁ − P₂V₂)/(γ−1)</text>
<text x="438" y="160" text-anchor="middle" font-size="10.2" font-weight="700" class="ds-ink">= μR(T₁ − T₂)/(γ − 1)</text>
<text x="438" y="184" text-anchor="middle" font-size="9.8" font-weight="700" class="ds-muted">Expansion: T₂ &lt; T₁ (Cools)</text>
</svg>
</div>
<h4 class="flux-deriv-subhead">Zero-Skipped-Step Adiabatic Integration</h4>
<ol class="flux-deriv-steps">
<li>Along an adiabatic path ($\\Delta Q = 0$), Poisson's equation gives $P V^\\gamma = k \\implies P = k V^{-\\gamma}$.</li>
<li>Integrate elemental work $dW = P\\,dV$ from $V_1$ to $V_2$:
$$W = \\int_{V_1}^{V_2} k V^{-\\gamma}\\,dV = k \\left[\\frac{V^{1-\\gamma}}{1-\\gamma}\\right]_{V_1}^{V_2} = \\frac{k V_2^{1-\\gamma} - k V_1^{1-\\gamma}}{1 - \\gamma}$$</li>
<li>Substitute $k = P_2 V_2^\\gamma$ into the first numerator term and $k = P_1 V_1^\\gamma$ into the second <em>(using $V^\\gamma V^{1-\\gamma} = V^1$)</em>:
$$k V_2^{1-\\gamma} = (P_2 V_2^\\gamma)V_2^{1-\\gamma} = P_2 V_2, \\qquad k V_1^{1-\\gamma} = (P_1 V_1^\\gamma)V_1^{1-\\gamma} = P_1 V_1$$</li>
<li>Flip numerator and denominator signs ($1 - \\gamma \\to \\gamma - 1$) and apply $PV = \\mu RT$:
$$W_{\\text{adi}} = \\frac{P_2 V_2 - P_1 V_1}{1 - \\gamma} = \\frac{P_1 V_1 - P_2 V_2}{\\gamma - 1} = \\frac{\\mu R(T_1 - T_2)}{\\gamma - 1} = -\\Delta U$$</li>
</ol>
</div>
</details>

<details class="flux-derivation-box" id="deriv-ch11-adiabatic-slope">
<summary><span class="flux-deriv-summary-left"><span class="flux-deriv-pill">Derivation</span> <strong>Slope Ratio Proof: $\\left(\\frac{dP}{dV}\\right)_{\\text{adi}} = \\gamma\\left(\\frac{dP}{dV}\\right)_{\\text{iso}}$</strong></span><span class="flux-deriv-chevron" aria-hidden="true">▾</span></summary>
<div class="flux-deriv-body">
<div class="flux-deriv-diagram-frame">
<svg class="flux-deriv-svg" viewBox="0 0 540 232" width="100%" role="img" aria-label="Intersecting isothermal and adiabatic tangent lines at P0 V0 showing adiabatic tangent is gamma times steeper">
<defs>
<marker id="deriv-c11-as-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M 1 2 L 9 5 L 1 8 z" class="ds-axis-f"/></marker>
</defs>
<rect x="6" y="6" width="324" height="220" rx="10" class="ds-panel"/>
<rect x="338" y="6" width="196" height="220" rx="10" class="ds-panel"/>
<text x="168" y="24" text-anchor="middle" font-size="11.2" font-weight="700" class="ds-ink">Intersecting Slopes at (V₀, P₀)</text>
<line x1="56" y1="196" x2="310" y2="196" class="ds-axis" stroke-width="1.5" marker-end="url(#deriv-c11-as-arr)"/>
<line x1="56" y1="200" x2="56" y2="42" class="ds-axis" stroke-width="1.5" marker-end="url(#deriv-c11-as-arr)"/>
<text x="314" y="200" font-size="10.5" font-weight="700" class="ds-ink">V</text>
<text x="46" y="48" text-anchor="end" font-size="10.5" font-weight="700" class="ds-ink">P</text>
<path d="M 104 74 Q 138 110 174 128 Q 222 148 276 164" fill="none" class="ds-sky-s" stroke-width="2.4"/>
<path d="M 118 54 Q 146 98 174 128 Q 216 162 272 184" fill="none" class="ds-rose-s" stroke-width="2.4"/>
<line x1="104" y1="96.5" x2="244" y2="159.5" class="ds-sky-s" stroke-width="1.4" stroke-dasharray="4 3"/>
<line x1="114" y1="90.2" x2="234" y2="165.8" class="ds-rose-s" stroke-width="1.4" stroke-dasharray="4 3"/>
<circle cx="174" cy="128" r="4.2" class="ds-ink-s"/>
<text x="184" y="118" font-size="10" font-weight="700" class="ds-ink">(V₀, P₀)</text>
<text x="278" y="164" font-size="9.8" font-weight="700" class="ds-ink">Iso</text>
<text x="276" y="186" font-size="9.8" font-weight="700" class="ds-ink">Adi</text>
<text x="436" y="26" text-anchor="middle" font-size="11" font-weight="700" class="ds-ink">Slope Ratio = γ &gt; 1</text>
<rect x="352" y="50" width="168" height="62" rx="8" class="ds-bg" stroke-width="1"/>
<text x="436" y="70" text-anchor="middle" font-size="10.2" font-weight="700" class="ds-ink">Isothermal (PV = c):</text>
<text x="436" y="92" text-anchor="middle" font-size="10.5" font-weight="700" class="ds-ink">(dP/dV)_iso = −P / V</text>
<rect x="352" y="128" width="168" height="72" rx="8" class="ds-bg" stroke-width="1"/>
<text x="436" y="148" text-anchor="middle" font-size="10.2" font-weight="700" class="ds-ink">Adiabatic (PV^γ = c):</text>
<text x="436" y="168" text-anchor="middle" font-size="10.5" font-weight="700" class="ds-ink">(dP/dV)_adi = −γ P / V</text>
<text x="436" y="188" text-anchor="middle" font-size="10" font-weight="700" class="ds-muted">Ratio = γ (Steeper!)</text>
</svg>
</div>
<h4 class="flux-deriv-subhead">Zero-Skipped-Step Differentiation Proof</h4>
<ol class="flux-deriv-steps">
<li><strong>Isothermal Slope:</strong> Differentiate $PV = c$ using the product rule ($d(PV) = P\\,dV + V\\,dP = 0$):
$$V\\,dP = -P\\,dV \\implies \\left(\\frac{dP}{dV}\\right)_{\\text{iso}} = -\\frac{P}{V}$$</li>
<li><strong>Adiabatic Slope:</strong> Differentiate $PV^\\gamma = c$ using the product and power rules ($\\frac{d}{dV}(V^\\gamma) = \\gamma V^{\\gamma - 1}$):
$$V^\\gamma\\,dP + P\\left(\\gamma V^{\\gamma - 1}\\,dV\\right) = 0$$</li>
<li>Divide every term by $V^{\\gamma - 1} \\ne 0$:
$$V\\,dP + \\gamma P\\,dV = 0 \\implies \\left(\\frac{dP}{dV}\\right)_{\\text{adi}} = -\\gamma\\,\\frac{P}{V}$$</li>
<li>Divide the two slopes at common state $(V_0, P_0)$:
$$\\frac{(dP/dV)_{\\text{adi}}}{(dP/dV)_{\\text{iso}}} = \\gamma > 1$$</li>
</ol>
</div>
</details>
[/DERIVATION]

[RESULT]
$$W_{\\text{iso}} = \\mu RT\\ln\\frac{V_2}{V_1} \\qquad W_{\\text{adi}} = \\frac{\\mu R(T_1 - T_2)}{\\gamma - 1} \\qquad \\left(\\frac{dP}{dV}\\right)_{\\text{adi}} = \\gamma\\left(\\frac{dP}{dV}\\right)_{\\text{iso}}$$
[/RESULT]`,
  },
  {
    id: 'xi-11-not-4',
    classLevel: 'XI',
    chapterNum: 11,
    category: 'derivations',
    title: '11.4 Isobaric, Isochoric & Cyclic Processes (Master Summary)',
    sourceBadge: 'NCERT Ch 11 §11.9–11.10',
    pyqTag: 'NCERT Ch 11 • Isobaric, Isochoric & Cyclic Processes',
    content: `[STATEMENT]
- **Master State Return Rule:** For any closed cyclic process returning to its initial $(P, V, T)$ point, **$\\Delta U_{\\text{cycle}} = 0$**, so net heat supplied equals net work done ($\\Delta Q_{\\text{net}} = W_{\\text{net}} = \\text{Enclosed Loop Area}$).
[/STATEMENT]

[DIAGRAM:XI11_CH11_CYCLIC_LOOPS]

[DERIVATION]
| Process | Constant | Work $W$ | First Law Balance |
| :--- | :--- | :--- | :--- |
| **Isochoric** | $V = \\text{const}$ | $W = 0$ | $\\Delta Q = \\Delta U = \\mu C_v \\Delta T$ |
| **Isobaric** | $P = \\text{const}$ | $W = P(V_2 - V_1) = \\mu R\\Delta T$ | $\\Delta Q = \\mu C_p \\Delta T$ |
| **Cyclic** | Returns to initial state | $W = \\text{Enclosed Loop Area}$ | $\\Delta U = 0 \\implies \\Delta Q_{\\text{net}} = W_{\\text{net}}$ |

**Exam Trap:** For the same expansion ($V_1 \\to V_2$), **$W_{\\text{isobaric}} > W_{\\text{isothermal}} > W_{\\text{adiabatic}}$**; for the same compression ($V_1 \\to V_2 < V_1$), magnitudes reverse to **$|W_{\\text{adiabatic}}| > |W_{\\text{isothermal}}| > |W_{\\text{isobaric}}|$**. A clockwise $P\\text{–}V$ loop gives $W > 0$; anticlockwise gives $W < 0$.
[/DERIVATION]

[RESULT]
$$W_{\\text{isochoric}} = 0 \\qquad W_{\\text{isobaric}} = P\\Delta V = \\mu R\\Delta T \\qquad W_{\\text{cyclic}} = \\pm\\text{Loop Area}$$
[/RESULT]`,
  },
  {
    id: 'xi-11-not-5',
    classLevel: 'XI',
    chapterNum: 11,
    category: 'derivations',
    title: '11.5 Second Law of Thermodynamics & Reversible/Irreversible Processes',
    sourceBadge: 'NCERT Ch 11 §11.11–11.12',
    pyqTag: 'NCERT Ch 11 • Second Law & Reversibility',
    content: `[STATEMENT]
- **Why Second Law Is Needed:** First Law conserves energy ($\\Delta Q = \\Delta U + \\Delta W$) equally forward or backward, whereas the **Second Law** fixes the natural **direction** of heat flow and forbids 100% heat-to-work conversion.
- **Kelvin–Planck Statement:** No cyclic process can absorb heat from a single thermal reservoir and convert it **completely** into work without rejecting some heat.
- **Clausius Statement:** Heat cannot flow spontaneously from a colder body to a hotter body without external work.
[/STATEMENT]

[DERIVATION]
| Process Class | Governing Conditions | Real-World Status &amp; Examples |
| :--- | :--- | :--- |
| **Reversible** | Infinitely slow (quasi-static), **zero** friction or dissipation, equilibrium throughout | Idealised theoretical limit (e.g., slow frictionless isothermal expansion) |
| **Irreversible** | Rapid/finite gradients with friction, viscosity, or heat flow across finite $\\Delta T$ | **All natural spontaneous processes** (free gas expansion, conduction, mixing) |
[/DERIVATION]

[RESULT]
$$\\text{All Natural Processes} \\implies \\text{Irreversible} \\qquad \\text{100\\% Single-Reservoir Heat-to-Work Conversion} \\implies \\text{Forbidden}$$
[/RESULT]`,
  },

  /* ==========================================================================
     2. WORKED NCERT EXAMPLES & EXERCISES (6 Step-by-Step Solved Problems)
     ========================================================================== */
  {
    id: 'xi-11-ex-1',
    classLevel: 'XI',
    chapterNum: 11,
    category: 'examples',
    title: 'NCERT Example 11.1: First Law Energy Partition in Boiling Water to Steam',
    sourceBadge: 'NCERT Ch 11 Example (Phase-Change First Law)',
    pyqTag: 'NCERT Solved Example • Expansion Work vs. ΔU in Boiling',
    content: `
[STATEMENT]
Calculate the **expansion work ($W$)** and **increase in internal energy ($\\Delta U$)** when **$1.0\\text{ g}$ of liquid water** (volume $1.0\\text{ cm}^3$) converts completely into **$1671\\text{ cm}^3$ of steam** at $100^\\circ\\text{C}$ under constant atmospheric pressure **$P = 1.013 \\times 10^5\\text{ Pa}$**. (Latent heat of vaporization $L_v = 2256\\text{ J g}^{-1}$).
[\/STATEMENT]

[DERIVATION]
1. **Total Heat Supplied at Constant Pressure ($\\Delta Q = m L_v$):**
   $$\\Delta Q = (1.0\\text{ g})(2256\\text{ J g}^{-1}) = \\mathbf{2256\\text{ J}}$$
2. **External Work Done Pushing Back Atmosphere ($\\Delta W = P\\Delta V$):**
   $$\\Delta V = (1671 - 1.0)\\text{ cm}^3 = 1670\\text{ cm}^3 = 1.670 \\times 10^{-3}\\text{ m}^3$$
   $$\\Delta W = (1.013 \\times 10^5)(1.670 \\times 10^{-3}) = \\mathbf{169.2\\text{ J}}$$
3. **Apply First Law ($\\Delta U = \\Delta Q - \\Delta W$):**
   $$\\Delta U = 2256 - 169.2 = \\mathbf{2086.8\\text{ J}}$$
   *(Notice $92.5\\%$ of latent heat boosts internal intermolecular potential energy, while only $7.5\\%$ lifts the atmosphere!)*
[\/DERIVATION]

[RESULT]
$$\\mathbf{\\Delta W = 169.2\\text{ J}} \\qquad \\mathbf{\\Delta U = 2086.8\\text{ J}}$$
[\/RESULT]
    `,
  },
  {
    id: 'xi-11-exc-1',
    classLevel: 'XI',
    chapterNum: 11,
    category: 'exercises',
    title: 'NCERT Exercise 11.1: Rate of Fuel Combustion in a Flowing Water Geyser',
    sourceBadge: 'NCERT Ch 11 Exercise 1',
    pyqTag: 'NCERT Exercise • Steady Flow Thermal Power',
    content: `
[STATEMENT]
A geyser heats water flowing at the rate of **$3.0\\text{ litres per minute}$** from **$27^\\circ\\text{C}$ to $77^\\circ\\text{C}$**. If the geyser operates on a gas burner, what is the **rate of consumption of the fuel** if its heat of combustion is **$4.0 \\times 10^4\\text{ J g}^{-1}$**? ($s_{\\text{water}} = 4.2\\text{ J g}^{-1}\\text{ K}^{-1}$).
[\/STATEMENT]

[DERIVATION]
1. **Mass of Water Flowing Per Minute ($1\\text{ L} = 1000\\text{ g}$):**
   $$\\frac{dm}{dt} = 3.0 \\times 1000 = 3000\\text{ g min}^{-1}$$
2. **Thermal Energy Absorbed by Water Per Minute ($\\Delta T = 77 - 27 = 50^\\circ\\text{C}$):**
   $$\\frac{dQ}{dt} = \\left(\\frac{dm}{dt}\\right) s_w\\,\\Delta T = (3000)(4.2)(50) = 6.30 \\times 10^5\\text{ J min}^{-1}$$
3. **Required Fuel Burning Rate:**
   $$\\text{Rate} = \\frac{6.30 \\times 10^5\\text{ J min}^{-1}}{4.0 \\times 10^4\\text{ J g}^{-1}} = \\mathbf{15.75\\text{ g min}^{-1}}$$
[\/DERIVATION]

[RESULT]
$$\\mathbf{\\text{Fuel Consumption Rate} = 15.75\\text{ g min}^{-1}}$$
[\/RESULT]
    `,
  },
  {
    id: 'xi-11-exc-2',
    classLevel: 'XI',
    chapterNum: 11,
    category: 'exercises',
    title: 'NCERT Exercise 11.2: Heat Needed to Warm Nitrogen Cylinder Isobarically by 45°C',
    sourceBadge: 'NCERT Ch 11 Exercise 2',
    pyqTag: 'NCERT Exercise • Diatomic Isobaric Heating',
    content: `
[STATEMENT]
What amount of heat must be supplied to **$2.0 \\times 10^{-2}\\text{ kg}$ of nitrogen** (at room temperature) to raise its temperature by **$45^\\circ\\text{C}$** at **constant pressure**? (Molecular mass of $\\text{N}_2 = 28\\text{ g mol}^{-1}$, $R = 8.3\\text{ J mol}^{-1}\\text{ K}^{-1}$).
[\/STATEMENT]

[DERIVATION]
1. **Number of Moles ($\\mu$) of Diatomic Nitrogen:**
   $$m = 2.0 \\times 10^{-2}\\text{ kg} = 20\\text{ g} \\implies \\mu = \\frac{20}{28} = 0.7143\\text{ mol}$$
2. **Isobaric Molar Specific Heat of Diatomic Gas ($\\gamma = 7/5 \\implies C_p = \\frac{7}{2}R$):**
   $$C_p = \\frac{7}{2} \\times 8.3 = 29.05\\text{ J mol}^{-1}\\text{ K}^{-1}$$
3. **Compute Heat Required ($\\Delta Q = \\mu C_p \\Delta T$, with $\\Delta T = 45\\text{ K}$):**
   $$\\Delta Q = (0.7143)(29.05)(45) = \\mathbf{933.4\\text{ J}}$$
[\/DERIVATION]

[RESULT]
$$\\mathbf{\\Delta Q \\approx 933.4\\text{ J}}$$
[\/RESULT]
    `,
  },
  {
    id: 'xi-11-exc-3',
    classLevel: 'XI',
    chapterNum: 11,
    category: 'exercises',
    title: 'NCERT Exercise 11.3: Adiabatic Compression of Ideal Diatomic Gas to Half Volume',
    sourceBadge: 'NCERT Ch 11 Exercise 3',
    pyqTag: 'NCERT Exercise • Poisson Law P–V–T Scaling',
    content: `
[STATEMENT]
A cylinder with a movable piston contains **$3\\text{ moles}$ of hydrogen** at standard temperature and pressure (**$T_1 = 273\\text{ K}, \\; P_1 = 1\\text{ atm}$**). The walls of the cylinder are made of a heat insulator, and the piston is insulated by having a pile of sand on it. By what **factor does the pressure of the gas increase** if the gas is **compressed adiabatically to half its original volume** ($V_2 = V_1 / 2$, $\\gamma = 1.4$)? Also find the **final temperature**.
[\/STATEMENT]

[DERIVATION]
1. **Apply Poisson's Pressure–Volume Relation ($P_1 V_1^\\gamma = P_2 V_2^\\gamma$):**
   $$\\frac{P_2}{P_1} = \\left(\\frac{V_1}{V_2}\\right)^\\gamma = 2^{1.4} = \\mathbf{2.64}$$
   *(So final pressure rises by a factor of **$2.64$** to $2.64\\text{ atm}$.)*
2. **Compute Adiabatic Temperature Rise ($T_1 V_1^{\\gamma - 1} = T_2 V_2^{\\gamma - 1}$):**
   $$T_2 = T_1\\left(\\frac{V_1}{V_2}\\right)^{\\gamma - 1} = 273 \\times 2^{0.4} = 273 \\times 1.3195 = \\mathbf{360.2\\text{ K}} \\; (\\approx 87.2^\\circ\\text{C})$$
[\/DERIVATION]

[RESULT]
* **Pressure Multiplier:** $\\mathbf{2.64\\times}$ | **Final Temperature:** $\\mathbf{360.2\\text{ K} \\; (87.2^\\circ\\text{C})}$
[\/RESULT]
    `,
  },
  {
    id: 'xi-11-exc-4',
    classLevel: 'XI',
    chapterNum: 11,
    category: 'exercises',
    title: 'NCERT Exercise 11.4: Adiabatic Work & State-Function Path Independence ($A \\to B$)',
    sourceBadge: 'NCERT Ch 11 Exercise 4',
    pyqTag: 'NCERT Exercise • Path-Independent ΔU',
    content: `
[STATEMENT]
In changing the state of a gas **adiabatically** from an equilibrium state **$A$** to another equilibrium state **$B$**, an amount of work equal to **$22.3\\text{ J}$** is done **on the system**. If the gas is taken from state **$A$ to $B$** via a process in which the net heat absorbed by the system is **$9.35\\text{ cal}$**, how much is the **net work done by the system** in the latter case? (Take $1\\text{ cal} = 4.19\\text{ J}$).
[\/STATEMENT]

[DERIVATION]
1. **Determine Exact State Change $\\Delta U_{AB}$ from the Adiabatic Path ($\\Delta Q_1 = 0$):**
   Work is done *on* the system, so Physics convention assigns $\\Delta W_1 = -22.3\\text{ J}$:
   $$\\Delta U_{AB} = \\Delta Q_1 - \\Delta W_1 = 0 - (-22.3\\text{ J}) = \\mathbf{+22.3\\text{ J}}$$
2. **Apply Path Independence of $\\Delta U$ to the Second Process ($A \\to B$):**
   Heat absorbed $\\Delta Q_2 = 9.35 \\times 4.19 = 39.18\\text{ J} \\approx 39.2\\text{ J}$. Since endpoints $A$ and $B$ match, $\\Delta U$ stays strictly $+22.3\\text{ J}$:
   $$\\Delta W_2 = \\Delta Q_2 - \\Delta U_{AB} = 39.2 - 22.3 = \\mathbf{+16.9\\text{ J}}$$
   *(Positive sign confirms $16.9\\text{ J}$ of net work is done **by the gas**!)*
[\/DERIVATION]

[RESULT]
$$\\mathbf{\\Delta W_2 = 16.9\\text{ J}} \\; (\\text{done BY the system})$$
[\/RESULT]
    `,
  },
  {
    id: 'xi-11-exc-5',
    classLevel: 'XI',
    chapterNum: 11,
    category: 'exercises',
    title: 'NCERT Exercise 11.5: Net Work Done Over Triangular P–V Cycle D → E → F → D',
    sourceBadge: 'NCERT Ch 11 Exercise 5',
    pyqTag: 'NCERT Exercise • Cyclic P–V Area',
    content: `
[STATEMENT]
Calculate the **total work done by a gas** as it is taken from initial state **$D$ ($P_D = 600\\text{ N m}^{-2}, \\; V_D = 2.0\\text{ m}^3$)** to **$E$ ($P_E = 300\\text{ N m}^{-2}, \\; V_E = 5.0\\text{ m}^3$)**, then isobarically to **$F$ ($P_F = 300\\text{ N m}^{-2}, \\; V_F = 2.0\\text{ m}^3$)**, and finally isochorically back to **$D$**.
[\/STATEMENT]

[DERIVATION]
1. **Trace Loop Orientation & Vertices:**
   - $D(2.0, 600) \\to E(5.0, 300)$: Linear expansion along upper slanted hypotenuse ($\\Delta V = +3.0\\text{ m}^3$).
   - $E(5.0, 300) \\to F(2.0, 300)$: Constant lower pressure compression ($\\Delta V = -3.0\\text{ m}^3$).
   - $F(2.0, 300) \\to D(2.0, 600)$: Constant volume vertical pressure rise ($W = 0$).
   Tracing $D \\to E \\to F \\to D$ moves **CLOCKWISE**, yielding net **positive** work!
2. **Compute Enclosed Right-Triangle Area:**
   $$W_{\\text{net}} = +\\frac{1}{2} \\times \\text{Base }(V_E - V_F) \\times \\text{Height }(P_D - P_F)$$
   $$W_{\\text{net}} = \\frac{1}{2}(5.0 - 2.0)(600 - 300) = \\frac{1}{2}(3.0)(300) = \\mathbf{+450\\text{ J}}$$
[\/DERIVATION]

[RESULT]
$$\\mathbf{W_{\\text{net}} = +450\\text{ J}} \\qquad (\\Delta U_{\\text{cycle}} = 0 \\implies \\Delta Q_{\\text{net}} = +450\\text{ J})$$
[\/RESULT]
    `,
  },

  /* ==========================================================================
     3. HIGH-YIELD COMPETENCY & JEE/NEET EDGE QUESTIONS (10 CBQs)
     ========================================================================== */
  {
    id: 'xi-11-cbq-1',
    classLevel: 'XI',
    chapterNum: 11,
    category: 'competitive',
    title: 'CBQ 1 (Assertion–Reason): Isothermal Heat Absorption With Zero Internal Energy Change',
    sourceBadge: 'CBSE Assertion–Reason',
    pyqTag: 'CBQ • Isothermal Energy Conversion',
    content: `
**Assertion (A):** In an isothermal expansion of an ideal gas, internal energy remains strictly constant even though large heat energy is continuously absorbed by the gas.  
**Reason (R):** For an ideal gas, internal energy $U$ depends solely on absolute temperature $T$, so $100\\%$ of the absorbed heat $\\Delta Q$ converts directly into external expansion work $\\Delta W$.

<details class="mt-3 p-3 rounded-xl bg-slate-100 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 cursor-pointer">
  <summary class="font-bold text-indigo-700 dark:text-cyan-400">Show Answer & Reasoning</summary>
  <div class="mt-2 space-y-2 text-sm">
    <p><strong>Correct Option: Both (A) and (R) are true, and (R) is the correct explanation of (A).</strong></p>
    <p>With $T$ constant, $\\Delta U = \\mu C_v \\Delta T = 0$, so the First Law gives $\\Delta Q = 0 + \\Delta W = \\Delta W$ cleanly without violating energy conservation!</p>
  </div>
</details>
    `,
  },
  {
    id: 'xi-11-cbq-2',
    classLevel: 'XI',
    chapterNum: 11,
    category: 'competitive',
    title: 'CBQ 2 (Assertion–Reason): Free Expansion of an Ideal Gas into Vacuum',
    sourceBadge: 'CBSE / JEE Irreversible Trap',
    pyqTag: 'CBQ • Adiabatic Free Expansion',
    content: `
**Assertion (A):** When an ideal gas undergoes sudden free expansion into an evacuated insulated chamber ($V_1 \\to 2V_1$), its temperature remains **unchanged**.  
**Reason (R):** During free expansion in insulated walls against zero external pressure ($P_{\\text{ext}} = 0$), both $\\Delta Q = 0$ and $\\Delta W = 0$, forcing $\\Delta U = 0$.

<details class="mt-3 p-3 rounded-xl bg-slate-100 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 cursor-pointer">
  <summary class="font-bold text-indigo-700 dark:text-cyan-400">Show Answer & Reasoning</summary>
  <div class="mt-2 space-y-2 text-sm">
    <p><strong>Correct Option: Both (A) and (R) are true, and (R) is the correct explanation of (A).</strong></p>
    <p>Warning: Never apply $T V^{\\gamma - 1} = \\text{const}$ to free expansion! Poisson's equation only applies to <em>quasi-static</em> reversible adiabatic processes, whereas free expansion is rapid, irreversible, and performs $W = 0$.</p>
  </div>
</details>
    `,
  },
  {
    id: 'xi-11-cbq-3',
    classLevel: 'XI',
    chapterNum: 11,
    category: 'competitive',
    title: 'CBQ 3 (Case-Study): Expansion vs. Compression Work Ranking Across All 4 Processes',
    sourceBadge: 'CBSE Case Study / JEE–NEET Favorite',
    pyqTag: 'CBQ • Expansion vs. Compression Asymmetry',
    content: `
Starting from identical equilibrium state $A(P_0, V_0, T_0)$:
- **Case I (Expansion to $2V_0$):** An ideal gas expands via (1) Isobaric, (2) Isothermal, and (3) Adiabatic paths to volume $2V_0$.
- **Case II (Compression to $V_0 / 2$):** An identical sample is compressed from $(P_0, V_0)$ to volume $V_0 / 2$ along the same three paths.
1. Rank the **magnitudes of work done** ($W_1, W_2, W_3$) in **Case I (Expansion)** vs. **Case II (Compression)**.
2. Rank the **final temperatures** in both cases.

<details class="mt-3 p-3 rounded-xl bg-slate-100 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 cursor-pointer">
  <summary class="font-bold text-indigo-700 dark:text-cyan-400">Show Step-by-Step Solution & Answer</summary>
  <div class="mt-2 space-y-2 text-sm">
    <ol>
      <li><strong>Classic Area Reversal (Remember the Slope!):</strong>
        - In <strong>Expansion ($V_0 \\to 2V_0$)</strong>, Isobaric stays highest and Adiabatic drops steepest: $\\mathbf{W_{\\text{isobaric}} > W_{\\text{isothermal}} > W_{\\text{adiabatic}}}$.
        - In <strong>Compression ($V_0 \\to V_0/2$)</strong>, going backward reverses height order — the Adiabatic curve skyrockets <em>above</em> Isothermal and Isobaric! Hence magnitude order reverses completely: $\\mathbf{|W_{\\text{adiabatic}}| > |W_{\\text{isothermal}}| > |W_{\\text{isobaric}}|}$!
      </li>
      <li><strong>Final Temperature Ranking ($T \\propto P V$):</strong>
        - Expansion ($V = 2V_0$): $T_{\\text{isobaric}} = 2T_0 > T_{\\text{iso}} = T_0 > T_{\\text{adi}} < T_0$.
        - Compression ($V = V_0/2$): $T_{\\text{adi}} > T_0 = T_{\\text{iso}} > T_{\\text{isobaric}} = T_0/2$.
      </li>
    </ol>
  </div>
</details>
    `,
  },
  {
    id: 'xi-11-cbq-4',
    classLevel: 'XI',
    chapterNum: 11,
    category: 'competitive',
    title: 'CBQ 4 (Graph Analysis): Figure-8 / Rectangular Cycles & V–T Axis Translation',
    sourceBadge: 'CBSE Competency Graph',
    pyqTag: 'CBQ • Indicator Loop Sign & Axis Swap',
    content: `
1. Suppose a gas traverses a **figure-8 ($\\infty$)** path on a $P\\text{–}V$ diagram where the **upper loop (area $A_1 = 300\\text{ J}$) runs anticlockwise** while the **lower loop (area $A_2 = 500\\text{ J}$) runs clockwise**. Compute total net work $W_{\\text{net}}$.
2. What shape does an **Isothermal compression** followed by an **Isobaric heating** trace on a **$V\\text{–}T$ diagram**?

<details class="mt-3 p-3 rounded-xl bg-slate-100 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 cursor-pointer">
  <summary class="font-bold text-indigo-700 dark:text-cyan-400">Show Step-by-Step Solution & Answer</summary>
  <div class="mt-2 space-y-2 text-sm">
    <ol>
      <li><strong>Signed Sum of Sub-Loops:</strong>
        Anticlockwise upper loop contributes $-300\\text{ J}$ and clockwise lower loop contributes $+500\\text{ J}$:
        $$W_{\\text{net}} = -300 + 500 = \\mathbf{+200\\text{ J}}$$
      </li>
      <li><strong>Mapping Onto $V\\text{–}T$ Axes:</strong>
        Isothermal compression ($T = \\text{const}, \\; V \\downarrow$) appears as a <strong>vertical downward line</strong>; Isobaric heating ($V \\propto T$) forms a <strong>straight line whose extension passes cleanly through the origin $(0\\text{ K}, 0)$</strong>!
      </li>
    </ol>
  </div>
</details>
    `,
  },
  {
    id: 'xi-11-cbq-5',
    classLevel: 'XI',
    chapterNum: 11,
    category: 'competitive',
    title: 'CBQ 5: Fraction of Isobaric Heat Going to ΔU vs. Work W in a Diatomic Gas',
    sourceBadge: 'JEE Main / NEET Energy Split',
    pyqTag: 'CBQ • Diatomic Isobaric Fraction',
    content: `
When a diatomic ideal gas (like $\\text{O}_2$ or $\\text{N}_2$, $\\gamma = 7/5$) is heated **isobarically** at constant pressure, find the exact **percentage of supplied heat ($\\Delta Q$)** converted into:
1. Increase in internal energy **$\\Delta U / \\Delta Q$**
2. External mechanical work **$\\Delta W / \\Delta Q$**

<details class="mt-3 p-3 rounded-xl bg-slate-100 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 cursor-pointer">
  <summary class="font-bold text-indigo-700 dark:text-cyan-400">Show Step-by-Step Solution & Answer</summary>
  <div class="mt-2 space-y-2 text-sm">
    <ol>
      <li><strong>Universal Isobaric Identity:</strong> $\\Delta Q = \\mu C_p\\Delta T$ and $\\Delta U = \\mu C_v\\Delta T$, so:
        $$\\frac{\\Delta U}{\\Delta Q} = \\frac{C_v}{C_p} = \\frac{1}{\\gamma} = \\frac{5}{7} \\approx \\mathbf{71.4\\%}$$
      </li>
      <li><strong>Fraction Used in External Expansion Work:</strong>
        $$\\frac{\\Delta W}{\\Delta Q} = 1 - \\frac{1}{\\gamma} = \\frac{2}{7} \\approx \\mathbf{28.6\\%}$$
      </li>
    </ol>
  </div>
</details>
    `,
  },
  {
    id: 'xi-11-cbq-6',
    classLevel: 'XI',
    chapterNum: 11,
    category: 'competitive',
    title: 'CBQ 6: Sudden Burst of a Bicycle Tyre — Adiabatic Cooling Calculation',
    sourceBadge: 'NCERT / NEET Adiabatic Application',
    pyqTag: 'CBQ • Sudden Expansion Cooling',
    content: `
A cycle tyre pumped to **$2.0\\text{ atm}$** pressure at **$27^\\circ\\text{C}$** suddenly bursts open into atmospheric air (**$1.0\\text{ atm}$**). Treating the fast burst as adiabatic ($\\gamma = 1.4$), estimate the **final temperature of the escaping air**. *(Use $2^{-2/7} \\approx 0.8203$).*

<details class="mt-3 p-3 rounded-xl bg-slate-100 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 cursor-pointer">
  <summary class="font-bold text-indigo-700 dark:text-cyan-400">Show Step-by-Step Solution & Answer</summary>
  <div class="mt-2 space-y-2 text-sm">
    <p>Apply Poisson's $P\\text{–}T$ equation $T_1^\\gamma P_1^{1-\\gamma} = T_2^\\gamma P_2^{1-\\gamma}$ with $T_1 = 27 + 273 = 300\\text{ K}$:</p>
    $$T_2 = T_1\\left(\\frac{P_2}{P_1}\\right)^{(\\gamma - 1)/\\gamma} = 300\\left(\\frac{1.0}{2.0}\\right)^{0.4/1.4} = 300 \\times 2^{-2/7} = \\mathbf{246.1\\text{ K} \\; (-26.9^\\circ\\text{C})}$$
    <p>This sudden adiabatic temperature drop explains why escaping high-pressure tyre air feels distinctly chilly!</p>
  </div>
</details>
    `,
  },
  {
    id: 'xi-11-cbq-7',
    classLevel: 'XI',
    chapterNum: 11,
    category: 'competitive',
    title: 'CBQ 7: Isothermal vs. Adiabatic Bulk Modulus Ratio ($B_{\\text{adi}} / B_{\\text{iso}} = \\gamma$)',
    sourceBadge: 'JEE / CBSE Thermodynamics–Waves Link',
    pyqTag: 'CBQ • Gas Bulk Modulus Proof',
    content: `
Derive expressions for the **Isothermal Bulk Modulus ($B_{\\text{iso}}$)** and **Adiabatic Bulk Modulus ($B_{\\text{adi}}$)** of an ideal gas at pressure $P$, and find their ratio **$B_{\\text{adi}} / B_{\\text{iso}}$**.

<details class="mt-3 p-3 rounded-xl bg-slate-100 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 cursor-pointer">
  <summary class="font-bold text-indigo-700 dark:text-cyan-400">Show Step-by-Step Solution & Answer</summary>
  <div class="mt-2 space-y-2 text-sm">
    <ol>
      <li><strong>Bulk Modulus Definition:</strong> $B = -V\\dfrac{dP}{dV}$.</li>
      <li><strong>Isothermal ($P V = \\text{const} \\implies \\frac{dP}{dV} = -\\frac{P}{V}$):</strong> $B_{\\text{iso}} = -V\\left(-\\frac{P}{V}\\right) = \\mathbf{P}$.</li>
      <li><strong>Adiabatic ($P V^\\gamma = \\text{const} \\implies \\frac{dP}{dV} = -\\gamma\\frac{P}{V}$):</strong> $B_{\\text{adi}} = -V\\left(-\\gamma\\frac{P}{V}\\right) = \\mathbf{\\gamma P}$.</li>
    </ol>
    <p>Ratio: $\\dfrac{B_{\\text{adi}}}{B_{\\text{iso}}} = \\mathbf{\\gamma}$ *(Laplace's speed-of-sound correction in air uses $B_{\\text{adi}} = \\gamma P$!)*</p>
  </div>
</details>
    `,
  },
  {
    id: 'xi-11-cbq-8',
    classLevel: 'XI',
    chapterNum: 11,
    category: 'competitive',
    title: 'CBQ 8: Two Alternative Paths A → C → B and A → D → B Between Same Endpoints',
    sourceBadge: 'JEE / NEET First Law Paths',
    pyqTag: 'CBQ • Two-Path Heat Calculation',
    content: `
When a system is taken from state $A$ to state $B$ along path **$A \\to C \\to B$**, it absorbs **$80\\text{ J}$** of heat and performs **$30\\text{ J}$** of work. How much **heat is absorbed** along another path **$A \\to D \\to B$** along which the system does only **$10\\text{ J}$** of work? *(And if the system returns $B \\to A$ along a curved path with $20\\text{ J}$ work done ON it, how much heat is released?)*

<details class="mt-3 p-3 rounded-xl bg-slate-100 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 cursor-pointer">
  <summary class="font-bold text-indigo-700 dark:text-cyan-400">Show Step-by-Step Solution & Answer</summary>
  <div class="mt-2 space-y-2 text-sm">
    <ol>
      <li><strong>Compute Path-Independent $\\Delta U_{AB}$ via $A \\to C \\to B$:</strong>
        $$\\Delta U_{AB} = \\Delta Q_{ACB} - \\Delta W_{ACB} = 80 - 30 = +50\\text{ J}$$
      </li>
      <li><strong>Heat Along Path $A \\to D \\to B$ ($\\Delta W_{ADB} = +10\\text{ J}$):</strong>
        $$\\Delta Q_{ADB} = \\Delta U_{AB} + \\Delta W_{ADB} = 50 + 10 = \\mathbf{+60\\text{ J}}$$
      </li>
      <li><strong>Return Path $B \\to A$ ($\\Delta U_{BA} = -50\\text{ J}, \\; \\Delta W_{BA} = -20\\text{ J}$):</strong>
        $$\\Delta Q_{BA} = -50 + (-20) = -70\\text{ J} \\; (\\mathbf{70\\text{ J} \\text{ heat released}})$$
      </li>
    </ol>
  </div>
</details>
    `,
  },
  {
    id: 'xi-11-cbq-9',
    classLevel: 'XI',
    chapterNum: 11,
    category: 'competitive',
    title: 'CBQ 9: Numerical — 1 Mole Ideal Gas Doubling Volume Isothermally at 300 K',
    sourceBadge: 'NEET / CBSE Foundation Numerical',
    pyqTag: 'CBQ • Isothermal Logarithmic Work',
    content: `
One mole of an ideal gas at **$T = 300\\text{ K}$** is expanded **isothermally** from initial volume **$V_1 = 2.0\\text{ L}$** to **$V_2 = 4.0\\text{ L}$** ($R = 8.314\\text{ J mol}^{-1}\\text{ K}^{-1}$, $\\ln 2 = 0.693$). Find:
1. **Work done ($W$)** by the gas,
2. **Change in internal energy ($\\Delta U$)**, and **Heat supplied ($\\Delta Q$)**.

<details class="mt-3 p-3 rounded-xl bg-slate-100 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 cursor-pointer">
  <summary class="font-bold text-indigo-700 dark:text-cyan-400">Show Step-by-Step Solution & Answer</summary>
  <div class="mt-2 space-y-2 text-sm">
    <ol>
      <li><strong>Work Done ($W = \\mu RT \\ln(V_2/V_1)$):</strong>
        $$W = (1)(8.314)(300)\\ln(4.0/2.0) = 2494.2 \\times 0.693 = \\mathbf{1728.5\\text{ J} \\approx 1.73\\text{ kJ}}$$
      </li>
      <li><strong>$\\Delta U$ & $\\Delta Q$:</strong> Since $T$ stays fixed, **$\\Delta U = \\mathbf{0\\text{ J}}$**, so **$\\Delta Q = \\Delta U + W = \\mathbf{1.73\\text{ kJ}}$**!</li>
    </ol>
  </div>
</details>
    `,
  },
  {
    id: 'xi-11-cbq-10',
    classLevel: 'XI',
    chapterNum: 11,
    category: 'competitive',
    title: 'CBQ 10: Sign-Convention & Swapped-Axes Trap (V on Vertical Axis, P on Horizontal)',
    sourceBadge: 'JEE Advanced Axes Trap',
    pyqTag: 'CBQ • Swapped V–P Indicator Axes',
    content: `
A cyclic diagram plots **Volume $V$ along the vertical y-axis** and **Pressure $P$ along the horizontal x-axis** as a rectangle traced clockwise: $(P_0, V_0) \\to (P_0, 2V_0) \\to (2P_0, 2V_0) \\to (2P_0, V_0) \\to (P_0, V_0)$. Is the **net work done BY the gas positive or negative**, and what is its exact magnitude?

<details class="mt-3 p-3 rounded-xl bg-slate-100 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 cursor-pointer">
  <summary class="font-bold text-indigo-700 dark:text-cyan-400">Show Step-by-Step Solution & Answer</summary>
  <div class="mt-2 space-y-2 text-sm">
    <ol>
      <li><strong>Never Memorize Clockwise Blindly — Check Which Pressure Expands!</strong>
        - Along $(P_0, V_0) \\to (P_0, 2V_0)$: Volume **expands** ($+V_0$) at **LOWER** pressure $P_0$ $\\implies W_1 = +P_0 V_0$.
        - Along $(2P_0, 2V_0) \\to (2P_0, V_0)$: Volume **compresses** ($-V_0$) at **HIGHER** pressure $2P_0$ $\\implies W_3 = -2 P_0 V_0$.
        - Isobaric legs $(P_0 \\leftrightarrow 2P_0)$ have $\\Delta V = 0$ (Wait: along fixed $V$, $W = 0$!).
      </li>
      <li><strong>Net Work Over Loop:</strong>
        $$W_{\\text{net}} = +P_0 V_0 - 2 P_0 V_0 = \\mathbf{-P_0 V_0} \\; (\\text{NEGATIVE! On } V\\text{–}P \\text{ axes, clockwise means } W < 0!)$$
      </li>
    </ol>
  </div>
</details>
    `,
  },
];
