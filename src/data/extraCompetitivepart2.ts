import { PhysicsEntry } from './types';

/* ==========================================================================
   EXTRA COMPETITIVE & REFERENCE PROBLEMS — PART 2 (CLASS XII CHAPTERS 8 TO 14)
   2 Additional CBSE-Competency & University Reference Problems per Chapter
   ========================================================================== */

export const EXTRA_COMPETITIVE_PART2_ENTRIES: PhysicsEntry[] = [
  /* ------------------------------------------------------------------------
     CHAPTER 8: ELECTROMAGNETIC WAVES (2 ADDITIONAL PROBLEMS)
     ------------------------------------------------------------------------ */
  {
    id: 'xii-8-comp-3',
    classLevel: 'XII',
    chapterNum: 8,
    category: 'Reference & Competitive Edge',
    title:
      'Poynting Intensity, RMS Electric Field & Peak Magnetic Field at Distance $r$ from an Isotropic Point Source vs. Collimated Laser Beam',
    sourceBadge: 'Halliday, Resnick & Walker — Fundamentals of Physics',
    pyqTag: 'CBSE Competency • 3M/5M',
    content: `[STATEMENT]
**(A) Derivation of Intensity–Field Relation:** Prove that for a plane electromagnetic wave propagating in free space with speed $c = \\frac{1}{\\sqrt{\\mu_0 \\varepsilon_0}}$, the average intensity $I$ (power crossing unit area perpendicular to wave propagation) at distance $r$ from an isotropic point source of electromagnetic power $P$ is given by:
$$I = \\frac{P}{4\\pi r^2} = u_{\\text{av}} c = c\\varepsilon_0 E_{\\text{rms}}^2 = \\frac{1}{2}c\\varepsilon_0 E_0^2 = \\frac{c B_0^2}{2\\mu_0}$$

**(B) Quantitative Comparison — Isotropic Bulb vs. Collimated Laser Beam:**
1. A $100\\text{ W}$ incandescent bulb converts $5\\%$ of its electrical power into visible electromagnetic radiation emitted isotropically in all directions. Calculate the intensity $I$, root-mean-square electric field $E_{\\text{rms}}$, peak electric field $E_0$, and peak magnetic field $B_0$ at a distance $r = 2.0\\text{ m}$ from the bulb.
2. Compare this with a $5.0\\text{ mW}$ helium-neon laser beam focused into a circular spot of diameter $d = 2.0\\text{ mm}$.
[/STATEMENT]

[DERIVATION]
**Part (A): Derivation of Average Electromagnetic Intensity ($I$):**
1. **Average Energy Density of the Wave ($u_{\\text{av}}$):**
   In an electromagnetic wave, the instantaneous electric energy density $u_E = \\frac{1}{2}\\varepsilon_0 E^2$ and magnetic energy density $u_B = \\frac{B^2}{2\\mu_0}$ are equal at every instant ($E = c B$ and $c = 1/\\sqrt{\\mu_0\\varepsilon_0}$). Averaging $\\sin^2(kx - \\omega t)$ over a complete cycle gives $\\langle \\sin^2(kx - \\omega t) \\rangle = \\frac{1}{2}$:
   $$u_{\\text{av}} = \\langle u_E \\rangle + \\langle u_B \\rangle = 2 \\times \\left(\\frac{1}{4}\\varepsilon_0 E_0^2\\right) = \\frac{1}{2}\\varepsilon_0 E_0^2 = \\varepsilon_0 E_{\\text{rms}}^2$$
   where $E_{\\text{rms}} = \\frac{E_0}{\\sqrt{2}}$.

2. **Energy Crossing Unit Area per Second ($I$):**
   In time $\\Delta t$, all electromagnetic energy contained within a cylinder of cross-sectional area $A$ and length $c\\,\\Delta t$ crosses the surface $A$:
   $$\\Delta U = u_{\\text{av}} (A c\\,\\Delta t) \\implies I = \\frac{\\Delta U}{A\\,\\Delta t} = u_{\\text{av}} c = c\\varepsilon_0 E_{\\text{rms}}^2 = \\frac{1}{2}c\\varepsilon_0 E_0^2$$
   For an isotropic point source radiating electromagnetic power $P_{\\text{rad}}$ uniformly over a spherical wavefront of area $4\\pi r^2$:
   $$I = \\frac{P_{\\text{rad}}}{4\\pi r^2} = \\frac{1}{2}c\\varepsilon_0 E_0^2 = \\frac{c B_0^2}{2\\mu_0}$$

---

**Part (B): Numerical Evaluation:**
1. **Case 1 — Isotropic Bulb ($P_{\\text{rad}} = 5\\% \\text{ of } 100\\text{ W} = 5.0\\text{ W}$ at $r = 2.0\\text{ m}$):**
   - **Intensity ($I_1$):**
     $$I_1 = \\frac{P_{\\text{rad}}}{4\\pi r^2} = \\frac{5.0}{4\\pi (2.0)^2} = \\frac{5.0}{16\\pi} \\approx 0.0995\\text{ W m}^{-2}$$
   - **RMS Electric Field ($E_{\\text{rms}}$):**
     $$E_{\\text{rms}} = \\sqrt{\\frac{I_1}{c\\varepsilon_0}} = \\sqrt{\\frac{0.0995}{(3.0 \\times 10^8)(8.854 \\times 10^{-12})}} = \\sqrt{\\frac{0.0995}{2.656 \\times 10^{-3}}} = \\sqrt{37.46} \\approx 6.12\\text{ V m}^{-1}$$
   - **Peak Electric Field ($E_0$) and Peak Magnetic Field ($B_0$):**
     $$E_0 = \\sqrt{2}\\,E_{\\text{rms}} = 1.414 \\times 6.12 \\approx 8.65\\text{ V m}^{-1}$$
     $$B_0 = \\frac{E_0}{c} = \\frac{8.65}{3.0 \\times 10^8} \\approx 2.88 \\times 10^{-8}\\text{ T}$$

2. **Case 2 — Collimated Laser Beam ($P_L = 5.0 \\times 10^{-3}\\text{ W}$, radius $a = 1.0 \\times 10^{-3}\\text{ m}$):**
   - **Intensity ($I_2$):**
     $$I_2 = \\frac{P_L}{\\pi a^2} = \\frac{5.0 \\times 10^{-3}}{\\pi (1.0 \\times 10^{-3})^2} \\approx 1.59 \\times 10^3\\text{ W m}^{-2}$$
   - **Peak Electric & Magnetic Fields in the Laser Beam:**
     $$E_0 = \\sqrt{\\frac{2 I_2}{c\\varepsilon_0}} = \\sqrt{\\frac{2 \\times 1.59 \\times 10^3}{2.656 \\times 10^{-3}}} = \\sqrt{1.198 \\times 10^6} \\approx 1.09 \\times 10^3\\text{ V m}^{-1}$$
     $$B_0 = \\frac{E_0}{c} = \\frac{1.09 \\times 10^3}{3.0 \\times 10^8} \\approx 3.65 \\times 10^{-6}\\text{ T}$$
[/DERIVATION]

[RESULT]
$$\\text{Bulb } (r=2\\text{ m}): E_{\\text{rms}} \\approx 6.12\\text{ V m}^{-1}, \\; E_0 \\approx 8.65\\text{ V m}^{-1}, \\; B_0 \\approx 2.88 \\times 10^{-8}\\text{ T}; \\qquad \\text{Laser}: E_0 \\approx 1.09 \\times 10^3\\text{ V m}^{-1}$$
[/RESULT]

[TIP]
**Fast CBSE Calculation Shortcut:** Remember that the free-space impedance factor is $c\\varepsilon_0 = \\frac{1}{Z_0} \\approx \\frac{1}{377}\\,\\Omega^{-1} \\approx 2.654 \\times 10^{-3}\\text{ A V}^{-1}$. Hence $E_{\\text{rms}} = \\sqrt{377\\,I}$ gives an immediate accuracy check in board exams!
[/TIP]`,
  },

  {
    id: 'xii-8-comp-4',
    classLevel: 'XII',
    chapterNum: 8,
    category: 'Reference & Competitive Edge',
    title:
      'Refractive Index $n = \\sqrt{\\mu_r \\varepsilon_r}$ and Wave Vector / Frequency Relations in a Non-Magnetic Dielectric Medium',
    sourceBadge: 'Serway & Jewett — Physics for Scientists and Engineers',
    pyqTag: 'CBSE Competency • 3M/5M',
    content: `[STATEMENT]
The magnetic field vector of a plane monochromatic electromagnetic wave travelling through a transparent, non-magnetic dielectric medium ($\\mu_r = 1$) is represented in SI units by:
$$\\vec{B}(y, t) = \\left(4.0 \\times 10^{-8}\\text{ T}\\right) \\sin\\!\\left(1.5 \\times 10^7 y + 3.0 \\times 10^{15} t\\right) \\hat{i}$$
Determine:
(a) The direction of wave propagation, the wave number $k$, angular frequency $\\omega$, wavelength $\\lambda_{\\text{med}}$ in the medium, and frequency $\\nu$.
(b) The phase speed $v$ of the wave in the medium, the refractive index $n$, and the dielectric constant $\\varepsilon_r$ ($K$) of the medium.
(c) The complete vector expression for the accompanying electric field $\\vec{E}(y, t)$, ensuring the Poynting vector $\\vec{S} = \\frac{1}{\\mu_0}(\\vec{E} \\times \\vec{B})$ points in the direction of wave propagation.
[/STATEMENT]

[DERIVATION]
**Part (a): Propagation Direction, Wave Number ($k$), Wavelength ($\\lambda_{\\text{med}}$), and Frequency ($\\nu$):**
1. Comparing the phase argument $(1.5 \\times 10^7 y + 3.0 \\times 10^{15} t)$ with the standard travelling wave form $(ky + \\omega t)$:
   - Because $ky$ and $\\omega t$ have the **same sign** ($+$), a crest of constant phase satisfies $y = -\\frac{\\omega}{k}t$, meaning the electromagnetic wave propagates along the **negative $y$-axis** ($-\\hat{j}$ direction).
   - Wave number in the medium:
     $$k = 1.5 \\times 10^7\\text{ rad m}^{-1} \\implies \\lambda_{\\text{med}} = \\frac{2\\pi}{k} = \\frac{2\\pi}{1.5 \\times 10^7} \\approx 4.19 \\times 10^{-7}\\text{ m} = 419\\text{ nm}$$
   - Angular frequency and linear frequency:
     $$\\omega = 3.0 \\times 10^{15}\\text{ rad s}^{-1} \\implies \\nu = \\frac{\\omega}{2\\pi} = \\frac{3.0 \\times 10^{15}}{2\\pi} \\approx 4.77 \\times 10^{14}\\text{ Hz}$$

---

**Part (b): Wave Speed ($v$), Refractive Index ($n$), and Relative Permittivity ($\\varepsilon_r$):**
1. **Wave Speed in the Medium ($v$):**
   $$v = \\frac{\\omega}{k} = \\frac{3.0 \\times 10^{15}\\text{ rad s}^{-1}}{1.5 \\times 10^7\\text{ rad m}^{-1}} = 2.0 \\times 10^8\\text{ m s}^{-1}$$
2. **Refractive Index ($n$) and Dielectric Constant ($\\varepsilon_r$):**
   Since $v = \\frac{1}{\\sqrt{\\mu \\varepsilon}} = \\frac{c}{\\sqrt{\\mu_r \\varepsilon_r}}$, the refractive index of the medium is:
   $$n = \\frac{c}{v} = \\frac{3.0 \\times 10^8}{2.0 \\times 10^8} = 1.5$$
   For a non-magnetic dielectric ($\\mu_r = 1$), $n = \\sqrt{\\mu_r \\varepsilon_r} = \\sqrt{\\varepsilon_r}$, which yields:
   $$\\varepsilon_r = K = n^2 = (1.5)^2 = 2.25$$

---

**Part (c): Complete Vector Equation for the Electric Field $\\vec{E}(y, t)$:**
1. **Peak Electric Field Amplitude ($E_0$) in the Dielectric Medium:**
   In any medium where the wave travels with speed $v$, the field amplitudes satisfy $\\frac{E_0}{B_0} = v$ (not $c$!):
   $$E_0 = v B_0 = (2.0 \\times 10^8\\text{ m s}^{-1})(4.0 \\times 10^{-8}\\text{ T}) = 8.0\\text{ V m}^{-1}$$
2. **Unit Vector Direction of $\\vec{E}$:**
   The unit vector along wave propagation $\\hat{n} = -\\hat{j}$ is in the direction of $\\vec{E} \\times \\vec{B}$. Since $\\vec{B}$ is along $+\\hat{i}$, we require:
   $$\\hat{E} \\times \\hat{i} = -\\hat{j} \\implies \\hat{E} = +\\hat{k} \\qquad (\\text{since } \\hat{k} \\times \\hat{i} = +\\hat{j}, \\text{ wait: } (-\\hat{k}) \\times \\hat{i} = -\\hat{j})$$
   Checking the right-hand cross product rule carefully:
   $$(-\\hat{k}) \\times (+\\hat{i}) = -(\\hat{k} \\times \\hat{i}) = -\\hat{j}$$
   Therefore, when $\\vec{B}$ points along $+\\hat{i}$, $\\vec{E}$ must point along $-\\hat{k}$ so that $\\vec{E} \\times \\vec{B}$ points along $-\\hat{j}$:
   $$\\vec{E}(y, t) = -\\left(8.0\\text{ V m}^{-1}\\right) \\sin\\!\\left(1.5 \\times 10^7 y + 3.0 \\times 10^{15} t\\right) \\hat{k}$$
[/DERIVATION]

[RESULT]
$$v = 2.0 \\times 10^8\\text{ m s}^{-1}, \\quad n = 1.5, \\quad \\varepsilon_r = 2.25, \\quad \\vec{E}(y,t) = -(8.0\\text{ V m}^{-1})\\sin(1.5\\times 10^7 y + 3.0\\times 10^{15}t)\\,\\hat{k}$$
[/RESULT]

[TIP]
**Crucial Board & Competitive Trap:** Inside a refractive medium of index $n$, the ratio of electric to magnetic field amplitude is $E_0 / B_0 = v = c / n$, **not** $c$. Also, always verify the sign of $\\hat{E}$ using the cyclic cross-product rule $\\hat{i} \\times \\hat{j} = \\hat{k}$, $\\hat{j} \\times \\hat{k} = \\hat{i}$, $\\hat{k} \\times \\hat{i} = \\hat{j}$.
[/TIP]`,
  },

  /* ------------------------------------------------------------------------
     CHAPTER 9: RAY OPTICS AND OPTICAL INSTRUMENTS (2 ADDITIONAL PROBLEMS)
     ------------------------------------------------------------------------ */
  {
    id: 'xii-9-comp-3',
    classLevel: 'XII',
    chapterNum: 9,
    category: 'Reference & Competitive Edge',
    title:
      'Silvered Thin Lens (Lens + Spherical Mirror Combination) & Equivalent Focal Length ($\\frac{1}{F} = \\frac{2}{f_l} + \\frac{1}{f_m}$)',
    sourceBadge: 'NCERT Exemplar / CBSE Competency',
    pyqTag: 'CBSE Competency • 3M/5M',
    content: `[STATEMENT]
A thin lens of focal length $f_l$ has one of its surfaces silvered so that the silvered back surface acts as a spherical mirror of focal length $f_m = R_2 / 2$.
(a) Considering that an incident paraxial ray undergoes **refraction through the lens**, **reflection from the silvered mirror surface**, and a **second refraction back through the lens**, prove that the combination behaves as an equivalent spherical mirror of effective optical power $P_{\\text{eq}}$ and effective focal length $F_{\\text{eq}}$ given by:
$$P_{\\text{eq}} = 2 P_l + P_m \\implies \\frac{1}{F_{\\text{eq}}} = \\frac{2}{f_l} + \\frac{1}{f_m} \\quad (\\text{using magnitudes for a converging setup})$$
(b) Apply this result to a thin plano-convex lens of refractive index $n = 1.5$ and radius of curvature $R = 20\\text{ cm}$ in two cases:
   - **Case I:** When its **plane surface** is silvered.
   - **Case II:** When its **convex curved surface** is silvered.
[/STATEMENT]

[DERIVATION]
**Part (a): Derivation of Equivalent Focal Length of a Silvered Thin Lens:**
Let an object $O$ be placed at distance $u$ in front of a thin silvered lens:
1. **First Pass (Refraction through the Thin Lens of focal length $f_l$):**
   The ray refracts through the lens and forms an intermediate image $I_1$ at $v_1$:
   $$\\frac{1}{v_1} - \\frac{1}{u} = \\frac{1}{f_l} \\quad \\text{--- (1)}$$
2. **Reflection at the Silvered Surface (Spherical Mirror of focal length $f_m$):**
   Image $I_1$ serves as a virtual object for the adjacent silvered mirror surface, which reflects the rays to form a second intermediate image $I_2$ at $v_2$:
   $$\\frac{1}{v_2} + \\frac{1}{v_1} = \\frac{1}{f_m} \\quad \\text{--- (2)}$$
3. **Second Pass (Refraction Back through the Lens):**
   As the reflected rays travel back through the lens into the original medium, the lens bends them again to form the final image $I$ at $v$. In the reversed ray direction (or using optical power additivity $P_{\\text{eq}} = P_l + P_m + P_l$):
   Since the light traverses the converging lens **twice** ($2 P_l$) and reflects from the mirror **once** ($P_m$), the net converging power of the equivalent mirror is:
   $$P_{\\text{eq}} = 2 P_l + P_m \\implies -\\frac{1}{F_{\\text{eq}}} = \\frac{2}{f_l} - \\frac{1}{f_m}$$
   Using standard magnitude convention (where converging lens focal length $f_l > 0$ and concave mirror radius/focal length $f_m = R_{\\text{mirror}}/2 > 0$ contribute positively to convergence):
   $$\\frac{1}{|F_{\\text{eq}}|} = \\frac{2}{f_l} + \\frac{1}{f_m}$$

---

**Part (b): Application to Plano-Convex Lens ($n = 1.5, R = 20\\text{ cm}$):**
First, by the Lens Maker’s Formula for the unsilvered plano-convex lens ($R_1 = +R = 20\\text{ cm}, R_2 = \\infty$):
$$\\frac{1}{f_l} = (n - 1)\\left(\\frac{1}{R} - \\frac{1}{\\infty}\\right) = \\frac{1.5 - 1}{20\\text{ cm}} = \\frac{0.5}{20} = \\frac{1}{40}\\text{ cm}^{-1} \\implies f_l = +40\\text{ cm}$$

1. **Case I — Plane Surface Silvered ($R_{\\text{mirror}} = \\infty \\implies f_m = \\infty$):**
   $$\\frac{1}{|F_{\\text{eq, I}}|} = \\frac{2}{f_l} + \\frac{1}{\\infty} = \\frac{2}{40\\text{ cm}} + 0 = \\frac{1}{20\\text{ cm}} \\implies |F_{\\text{eq, I}}| = 20\\text{ cm} = \\frac{R}{2(n-1)}$$
   The system acts as a **concave mirror** of focal length $20\\text{ cm}$.

2. **Case II — Convex Curved Surface Silvered ($R_{\\text{mirror}} = 20\\text{ cm} \\implies f_m = \\frac{R}{2} = 10\\text{ cm}$):**
   $$\\frac{1}{|F_{\\text{eq, II}}|} = \\frac{2}{f_l} + \\frac{1}{f_m} = \\frac{2}{40\\text{ cm}} + \\frac{1}{10\\text{ cm}} = \\frac{1 + 2}{20\\text{ cm}} = \\frac{3}{20\\text{ cm}} \\implies |F_{\\text{eq, II}}| = \\frac{20}{3}\\text{ cm} \\approx 6.67\\text{ cm} = \\frac{R}{2n}$$
   The system acts as a **concave mirror** of focal length $6.67\\text{ cm}$.
[/DERIVATION]

[RESULT]
$$\\frac{1}{|F_{\\text{eq}}|} = \\frac{2}{f_l} + \\frac{1}{f_m}; \\qquad \\text{Plane Silvered: } |F_{\\text{eq}}| = \\frac{R}{2(n-1)} = 20\\text{ cm}; \\qquad \\text{Curved Silvered: } |F_{\\text{eq}}| = \\frac{R}{2n} = 6.67\\text{ cm}$$
[/RESULT]

[TIP]
**Universal Silvered Plano-Convex Formula:** Memorize the two compact algebraic results for any plano-convex lens of refractive index $n$ and radius $R$:
- Plane face silvered: $F = \\frac{R}{2(n-1)}$
- Curved face silvered: $F = \\frac{R}{2n}$
[/TIP]`,
  },

  {
    id: 'xii-9-comp-4',
    classLevel: 'XII',
    chapterNum: 9,
    category: 'Reference & Competitive Edge',
    title:
      'Condition for No Emergence (Total Internal Reflection for All Angles of Incidence: $A > 2i_c$) & Grazing Emergence in a Triangular Prism',
    sourceBadge: 'Young & Freedman — University Physics',
    pyqTag: 'CBSE Competency • 3M/5M',
    content: `[STATEMENT]
A monochromatic ray of light is incident at an angle $i_1$ on the first refracting face $AB$ of a triangular glass prism of refracting angle $A$ and refractive index $n$ (critical angle $i_c = \\sin^{-1}(1/n)$).
(a) Prove that for **no light ray to emerge** from the second refracting face $AC$ regardless of the angle of incidence $i_1$ (from $i_1 = 0^{\\circ}$ to $i_1 = 90^{\\circ}$), the refracting angle $A$ of the prism must satisfy:
$$A > 2 i_c \\iff n > \\frac{1}{\\sin(A/2)} = \\csc\\!\\left(\\frac{A}{2}\\right)$$
(b) If $A < 2 i_c$, derive the minimum angle of incidence $i_{\\min}$ at the first face for which the ray just grazes the second face ($e = i_2 = 90^{\\circ}$) and is transmitted without total internal reflection.
[/STATEMENT]

[DERIVATION]
**Part (a): Condition for No Emergence for Any Angle of Incidence ($A > 2i_c$):**
1. **Prism Angle and Internal Angles of Refraction:**
   Inside the prism, the angle of refraction $r_1$ at the first face $AB$ and the angle of incidence $r_2$ at the second face $AC$ obey:
   $$r_1 + r_2 = A \\implies r_2 = A - r_1$$
2. **Condition for Total Internal Reflection (TIR) at the Second Face $AC$:**
   The ray fails to emerge through face $AC$ if the internal angle of incidence $r_2$ exceeds the critical angle $i_c = \\sin^{-1}(1/n)$ for **every** possible incident angle $i_1 \\in [0^{\\circ}, 90^{\\circ}]$:
   $$(r_2)_{\\min} > i_c$$
3. **Finding $(r_2)_{\\min}$:**
   Since $r_2 = A - r_1$, $r_2$ is minimum when $r_1$ is **maximum**.
   By Snell’s law at the first face, $\\sin i_1 = n \\sin r_1$. As $i_1$ increases to its maximum grazing incidence $i_1 = 90^{\\circ}$, $\\sin i_1 = 1$, so $r_1$ reaches its maximum possible value:
   $$\\sin(r_1)_{\\max} = \\frac{1}{n} = \\sin i_c \\implies (r_1)_{\\max} = i_c$$
   Substituting $(r_1)_{\\max} = i_c$ into $(r_2)_{\\min} = A - (r_1)_{\\max}$:
   $$(r_2)_{\\min} = A - i_c$$
   For TIR to occur even for this most favorable ray:
   $$A - i_c > i_c \\implies A > 2 i_c \\implies \\sin\\!\\left(\\frac{A}{2}\\right) > \\sin i_c = \\frac{1}{n} \\implies n > \\csc\\!\\left(\\frac{A}{2}\\right)$$
   *(For example, for an equilateral prism with $A = 60^{\\circ}$, no ray can emerge if $n > \\csc 30^{\\circ} = 2.0$.)*

---

**Part (b): Minimum Angle of Incidence ($i_{\\min}$) for Grazing Emergence ($e = 90^{\\circ}$):**
When the ray just grazes the second face $AC$ upon emergence ($e = 90^{\\circ}$):
1. At the second face, $r_2 = i_c$, so the angle of refraction at the first face is:
   $$r_1 = A - r_2 = A - i_c$$
2. Applying Snell’s law at the first face ($1 \\cdot \\sin i_{\\min} = n \\sin r_1$):
   $$\\sin i_{\\min} = n \\sin(A - i_c) = n\\left(\\sin A \\cos i_c - \\cos A \\sin i_c\\right)$$
   Substituting $\\sin i_c = \\frac{1}{n}$ and $\\cos i_c = \\sqrt{1 - \\frac{1}{n^2}} = \\frac{\\sqrt{n^2 - 1}}{n}$:
   $$\\sin i_{\\min} = n\\left(\\sin A \\cdot \\frac{\\sqrt{n^2 - 1}}{n} - \\cos A \\cdot \\frac{1}{n}\\right) = \\sqrt{n^2 - 1}\\,\\sin A - \\cos A$$
   Hence:
   $$i_{\\min} = \\sin^{-1}\\!\\left(\\sqrt{n^2 - 1}\\,\\sin A - \\cos A\\right)$$
[/DERIVATION]

[RESULT]
$$\\text{No Emergence for all } i_1: A > 2 i_c \\;\\left(n > \\csc\\frac{A}{2}\\right); \\qquad \\text{Grazing Emergence: } \\sin i_{\\min} = \\sqrt{n^2 - 1}\\,\\sin A - \\cos A$$
[/RESULT]

[TIP]
**Three Critical Prism Thresholds for $r_2 = A - r_1$:**
- If $A > 2i_c$: **No ray emerges** for any $i_1$ (even grazing incidence $i_1 = 90^{\\circ}$ suffers TIR).
- If $i_c < A < 2i_c$: Rays with $i_1 > i_{\\min}$ emerge; normal incidence ($i_1 = 0^{\\circ} \\implies r_1 = 0^{\\circ}, r_2 = A > i_c$) suffers TIR.
- If $A < i_c$: **All rays emerge** for every $i_1 \\in [0^{\\circ}, 90^{\\circ}]$.
[/TIP]`,
  },

  /* ------------------------------------------------------------------------
     CHAPTER 10: WAVE OPTICS (2 ADDITIONAL PROBLEMS)
     ------------------------------------------------------------------------ */
  {
    id: 'xii-10-comp-3',
    classLevel: 'XII',
    chapterNum: 10,
    category: 'Reference & Competitive Edge',
    title:
      'Missing Wavelengths in Front of One Slit in Young’s Double-Slit Experiment ($\\lambda = \\frac{d^2}{(2n-1)D}$)',
    sourceBadge: 'Halliday, Resnick & Walker — Fundamentals of Physics',
    pyqTag: 'CBSE Competency • 3M/5M',
    content: `[STATEMENT]
In a Young’s double-slit setup, two narrow parallel slits $S_1$ and $S_2$ separated by a small distance $d$ are illuminated by a collimated beam of polychromatic (white) light containing a continuous range of wavelengths. The interference pattern is observed on a screen placed at a distance $D \\gg d$ from the plane of the slits, and a spectroscope slit is positioned on the screen at point $P$ **directly in front of slit $S_1$** (at distance $y = \\frac{d}{2}$ from the central axis $O$).
(a) Derive the exact and paraxial path difference $\\Delta x = S_2 P - S_1 P$ at point $P$.
(b) Prove that the wavelengths $\\lambda_n$ that are **completely absent (missing)** from the spectrum recorded at $P$ are given by:
$$\\lambda_n = \\frac{d^2}{(2n - 1)D} \\qquad (n = 1, 2, 3, \\dots)$$
Write down the first three missing wavelengths ($\\lambda_1, \\lambda_2, \\lambda_3$).
[/STATEMENT]

[DERIVATION]
**Part (a): Path Difference $\\Delta x$ at Point $P$ Directly Opposite Slit $S_1$ ($y = d/2$):**
1. **Geometry of the Two Optical Paths $S_1 P$ and $S_2 P$:**
   Since point $P$ lies on the screen directly opposite slit $S_1$:
   - The ray from $S_1$ travels perpendicular to the slit plane across the screen distance $D$:
     $$S_1 P = D$$
   - The ray from $S_2$ forms the hypotenuse of the right-angled triangle $\\triangle S_1 S_2 P$ with base $S_1 P = D$ and perpendicular $S_1 S_2 = d$:
     $$S_2 P = \\sqrt{D^2 + d^2} = D\\left(1 + \\frac{d^2}{D^2}\\right)^{1/2}$$
2. **Binomial Expansion for $d \\ll D$:**
   Using $(1 + x)^{1/2} \\approx 1 + \\frac{1}{2}x$ for $\\frac{d^2}{D^2} \\ll 1$:
   $$S_2 P \\approx D\\left(1 + \\frac{d^2}{2 D^2}\\right) = D + \\frac{d^2}{2D}$$
   *(Equivalently, using the standard YDSE formula $\\Delta x = \\frac{y d}{D}$ at $y = \\frac{d}{2}$ gives $\\Delta x = \\frac{(d/2)d}{D} = \\frac{d^2}{2D}$.)*
   Thus, the geometric path difference at $P$ is:
   $$\\Delta x = S_2 P - S_1 P = \\frac{d^2}{2D}$$

---

**Part (b): Condition for Missing Wavelengths (Destructive Interference at $P$):**
1. A wavelength $\\lambda_n$ is completely missing (extinguished) at point $P$ if the two waves from $S_1$ and $S_2$ arrive at $P$ in opposite phase and undergo **complete destructive interference** (dark fringe condition):
   $$\\Delta x = (2n - 1)\\frac{\\lambda_n}{2} \\qquad (n = 1, 2, 3, \\dots)$$
2. Equating the two expressions for $\\Delta x$:
   $$\\frac{d^2}{2D} = (2n - 1)\\frac{\\lambda_n}{2} \\implies \\lambda_n = \\frac{d^2}{(2n - 1)D}$$
3. **First Three Missing Wavelengths ($n = 1, 2, 3$):**
   - For $n = 1$: $\\lambda_1 = \\frac{d^2}{D}$
   - For $n = 2$: $\\lambda_2 = \\frac{d^2}{3D}$
   - For $n = 3$: $\\lambda_3 = \\frac{d^2}{5D}$
[/DERIVATION]

[RESULT]
$$\\Delta x = \\frac{d^2}{2D}; \\qquad \\lambda_n = \\frac{d^2}{(2n - 1)D} \\implies \\lambda_1 = \\frac{d^2}{D}, \\; \\lambda_2 = \\frac{d^2}{3D}, \\; \\lambda_3 = \\frac{d^2}{5D}$$
[/RESULT]

[TIP]
**If $D$ is Comparable to $d$ (Non-Paraxial Competency Case):** Do not use the binomial approximation if $d$ is not much smaller than $D$! Instead, use the exact Pythagorean path difference $\\Delta x = \\sqrt{D^2 + d^2} - D = (2n - 1)\\frac{\\lambda_n}{2}$.
[/TIP]`,
  },

  {
    id: 'xii-10-comp-4',
    classLevel: 'XII',
    chapterNum: 10,
    category: 'Reference & Competitive Edge',
    title:
      'Combined Double-Slit Interference & Single-Slit Diffraction Envelope: Missing Orders ($n = d/a$) & Fringes Inside the Central Maximum',
    sourceBadge: 'Serway & Jewett — Physics for Scientists and Engineers',
    pyqTag: 'CBSE Competency • 3M/5M',
    content: `[STATEMENT]
In a realistic Young’s double-slit experiment, each of the two slits has a finite width $a$ while their centers are separated by distance $d$ ($d > a$). The double-slit interference fringes of angular spacing $\\theta_{\\text{int}} = \\lambda / d$ are modulated by the single-slit diffraction envelope of angular half-width $\\theta_{\\text{diff}} = \\lambda / a$.
(a) Derive the condition under which the $n^{\\text{th}}$-order double-slit interference maximum coincides with the first-order single-slit diffraction minimum (**first missing interference order**).
(b) Prove that if $\\frac{d}{a} = n$ is an integer, the total number of bright interference fringes strictly visible inside the central diffraction maximum (between $-\\lambda/a$ and $+\\lambda/a$) is $N = 2n - 1$. Calculate $N$ when $d = 0.50\\text{ mm}$ and $a = 0.10\\text{ mm}$.
[/STATEMENT]

[DERIVATION]
**Part (a): Condition for Coincidence of $n^{\\text{th}}$ Interference Maximum and $1^{\\text{st}}$ Diffraction Minimum:**
1. **Angular Position of Double-Slit Interference Maxima:**
   Constructive interference between waves from the two slit centers separated by $d$ occurs at angles $\\theta$ satisfying:
   $$d \\sin\\theta = n\\lambda \\qquad (n = 0, \\pm 1, \\pm 2, \\dots) \\quad \\text{--- (1)}$$
2. **Angular Position of Single-Slit Diffraction Minima:**
   Each individual slit of finite width $a$ produces zero intensity (diffraction minimum) at angles $\\theta$ satisfying:
   $$a \\sin\\theta = m\\lambda \\qquad (m = \\pm 1, \\pm 2, \\dots) \\quad \\text{--- (2)}$$
3. **Coincidence Condition (Missing Order):**
   When the $n^{\\text{th}}$ interference maximum falls at the exact same angle $\\theta$ as the first diffraction minimum ($m = 1$), the diffraction envelope reduces its intensity to zero, suppressing that interference bright fringe. Dividing equation (1) by equation (2) with $m = 1$:
   $$\\frac{d \\sin\\theta}{a \\sin\\theta} = \\frac{n\\lambda}{1 \\cdot \\lambda} \\implies n = \\frac{d}{a}$$
   More generally, the $n^{\\text{th}}$ interference order is missing whenever $\\frac{n}{m} = \\frac{d}{a}$.

---

**Part (b): Total Number of Interference Maxima Inside the Central Diffraction Envelope:**
1. The central diffraction maximum extends between the two first-order diffraction minima at $\\sin\\theta = -\\frac{\\lambda}{a}$ and $\\sin\\theta = +\\frac{\\lambda}{a}$.
2. Since the $n^{\\text{th}}$ interference maxima at $n = \\pm \\frac{d}{a}$ coincide with the zero-intensity boundaries of the central diffraction maximum, the visible interference bright fringes inside the central envelope correspond to the integer orders:
   $$k \\in \\{ -(n - 1), \\dots, -2, -1, 0, +1, +2, \\dots, +(n - 1) \\}$$
3. Counting the central maximum ($k = 0$) plus $(n - 1)$ fringes on either side:
   $$N = 2(n - 1) + 1 = 2n - 1 = 2\\left(\\frac{d}{a}\\right) - 1$$
4. **Numerical Evaluation for $d = 0.50\\text{ mm}$ and $a = 0.10\\text{ mm}$:**
   $$n = \\frac{d}{a} = \\frac{0.50\\text{ mm}}{0.10\\text{ mm}} = 5 \\quad (\\text{so the } 5^{\\text{th}} \\text{ interference maximum is missing})$$
   $$N = 2(5) - 1 = 9 \\text{ bright interference fringes inside the central diffraction maximum.}$$
[/DERIVATION]

[RESULT]
$$\\text{Missing Order: } n = \\frac{d}{a}; \\qquad \\text{Bright Fringes in Central Diffraction Peak: } N = 2\\left(\\frac{d}{a}\\right) - 1 \\; (= 9 \\text{ for } d/a = 5)$$
[/RESULT]

[TIP]
**Independence from Wavelength $\\lambda$:** Notice that both the angular width of an interference fringe ($\\beta_\\theta = \\lambda/d$) and the angular half-width of the central diffraction peak ($\\theta_1 = \\lambda/a$) are proportional to $\\lambda$. Therefore, the number of interference fringes inside the central diffraction peak depends **only** on the geometric ratio $d/a$ and is completely independent of $\\lambda$!
[/TIP]`,
  },

  /* ------------------------------------------------------------------------
     CHAPTER 11: DUAL NATURE OF RADIATION AND MATTER (2 ADDITIONAL PROBLEMS)
     ------------------------------------------------------------------------ */
  {
    id: 'xii-11-comp-3',
    classLevel: 'XII',
    chapterNum: 11,
    category: 'Reference & Competitive Edge',
    title:
      'Stopping Potential Shift When Incident Wavelength Changes from $\\lambda_1$ to $\\lambda_2$: Solving for Planck’s Constant $h$ & Threshold Wavelength $\\lambda_0$',
    sourceBadge: 'NCERT Exemplar / CBSE Competency',
    pyqTag: 'CBSE Competency • 3M/5M',
    content: `[STATEMENT]
When a photosensitive metallic surface of work function $\\phi_0 = \\frac{hc}{\\lambda_0}$ is illuminated successively by monochromatic radiation of wavelengths $\\lambda_1$ and $\\lambda_2$ ($\\lambda_1 < \\lambda_2 < \\lambda_0$), the corresponding stopping potentials measured are $V_{01}$ and $V_{02}$ respectively.
(a) Using Einstein’s photoelectric equation, eliminate $\\phi_0$ to derive an algebraic expression for Planck’s constant $h$ in terms of $e, c, \\lambda_1, \\lambda_2, V_{01}, V_{02}$, and eliminate $hc$ to derive an explicit formula for the threshold wavelength $\\lambda_0$.
(b) In a particular CBSE board experiment, if changing the incident wavelength from $\\lambda_1 = \\lambda$ to $\\lambda_2 = 2\\lambda$ reduces the stopping potential from $V_{01} = 3 V_0$ to $V_{02} = V_0$, find the threshold wavelength $\\lambda_0$ in terms of $\\lambda$.
[/STATEMENT]

[DERIVATION]
**Part (a): General Algebraic Expressions for $h$ and Threshold Wavelength $\\lambda_0$:**
1. **Einstein’s Photoelectric Equations for $\\lambda_1$ and $\\lambda_2$:**
   $$e V_{01} = \\frac{h c}{\\lambda_1} - \\phi_0 = h c\\left(\\frac{1}{\\lambda_1} - \\frac{1}{\\lambda_0}\\right) \\quad \\text{--- (1)}$$
   $$e V_{02} = \\frac{h c}{\\lambda_2} - \\phi_0 = h c\\left(\\frac{1}{\\lambda_2} - \\frac{1}{\\lambda_0}\\right) \\quad \\text{--- (2)}$$
2. **Eliminating $\\phi_0$ to Find Planck’s Constant ($h$):**
   Subtracting equation (2) from equation (1):
   $$e(V_{01} - V_{02}) = h c\\left(\\frac{1}{\\lambda_1} - \\frac{1}{\\lambda_2}\\right) = h c\\left(\\frac{\\lambda_2 - \\lambda_1}{\\lambda_1 \\lambda_2}\\right)$$
   Solving for $h$:
   $$h = \\frac{e(V_{01} - V_{02})\\lambda_1 \\lambda_2}{c(\\lambda_2 - \\lambda_1)}$$
3. **Eliminating $hc$ to Find Threshold Wavelength ($\\lambda_0$):**
   Dividing equation (1) by equation (2):
   $$\\frac{V_{01}}{V_{02}} = \\frac{\\frac{1}{\\lambda_1} - \\frac{1}{\\lambda_0}}{\\frac{1}{\\lambda_2} - \\frac{1}{\\lambda_0}} \\implies \\frac{V_{01}}{\\lambda_2} - \\frac{V_{01}}{\\lambda_0} = \\frac{V_{02}}{\\lambda_1} - \\frac{V_{02}}{\\lambda_0}$$
   Grouping the $\\frac{1}{\\lambda_0}$ terms together:
   $$\\frac{V_{01} - V_{02}}{\\lambda_0} = \\frac{V_{01}}{\\lambda_2} - \\frac{V_{02}}{\\lambda_1} = \\frac{V_{01}\\lambda_1 - V_{02}\\lambda_2}{\\lambda_1 \\lambda_2}$$
   Inverting gives the universal threshold wavelength formula:
   $$\\lambda_0 = \\frac{(V_{01} - V_{02})\\lambda_1 \\lambda_2}{V_{01}\\lambda_1 - V_{02}\\lambda_2}$$

---

**Part (b): Application to $\\lambda_1 = \\lambda, V_{01} = 3V_0$ and $\\lambda_2 = 2\\lambda, V_{02} = V_0$:**
Substituting directly into the threshold wavelength formula (or multiplying the second photoelectric equation by $3$ and subtracting):
$$3 e V_0 = \\frac{hc}{\\lambda} - \\frac{hc}{\\lambda_0} \\quad \\text{and} \\quad 3(e V_0) = 3\\left(\\frac{hc}{2\\lambda} - \\frac{hc}{\\lambda_0}\\right)$$
Equating the two right-hand sides and dividing by $hc$:
$$\\frac{1}{\\lambda} - \\frac{1}{\\lambda_0} = \\frac{3}{2\\lambda} - \\frac{3}{\\lambda_0} \\implies \\frac{2}{\\lambda_0} = \\frac{3}{2\\lambda} - \\frac{1}{\\lambda} = \\frac{1}{2\\lambda} \\implies \\lambda_0 = 4\\lambda$$
[/DERIVATION]

[RESULT]
$$h = \\frac{e(V_{01} - V_{02})\\lambda_1 \\lambda_2}{c(\\lambda_2 - \\lambda_1)}; \\qquad \\lambda_0 = \\frac{(V_{01} - V_{02})\\lambda_1 \\lambda_2}{V_{01}\\lambda_1 - V_{02}\\lambda_2}; \\qquad \\text{For } (\\lambda, 3V_0) \\text{ \\& } (2\\lambda, V_0): \\lambda_0 = 4\\lambda$$
[/RESULT]

[TIP]
**Non-Linearity Alert:** Stopping potential $V_0$ is a linear function of **frequency** $\\nu$ (and of $1/\\lambda$), NOT of $\\lambda$. Halving the wavelength ($\\lambda \\to \\lambda/2$) doubles the photon energy ($2E_{\\text{ph}}$), so the new kinetic energy becomes $K_{\\max}' = 2E_{\\text{ph}} - \\phi_0 = 2(E_{\\text{ph}} - \\phi_0) + \\phi_0 = 2K_{\\max} + \\phi_0 > 2K_{\\max}$ (more than doubles!).
[/TIP]`,
  },

  {
    id: 'xii-11-comp-4',
    classLevel: 'XII',
    chapterNum: 11,
    category: 'Reference & Competitive Edge',
    title:
      'de Broglie Wavelength of a Thermal Neutron at Temperature $T$ ($\\lambda = \\frac{h}{\\sqrt{3 m_n k_B T}}$) vs. Accelerated Electron & Crystal Diffraction',
    sourceBadge: 'Halliday, Resnick & Walker — Fundamentals of Physics',
    pyqTag: 'CBSE Competency • 3M/5M',
    content: `[STATEMENT]
A beam of high-energy neutrons emerging from a nuclear reactor is slowed down ("moderated") by repeated elastic collisions in heavy water at absolute temperature $T$ until the neutrons reach thermal equilibrium with the moderator molecules.
(a) Assuming the average translational kinetic energy of a **thermal neutron** of mass $m_n$ at temperature $T$ is $K = \\frac{3}{2} k_B T$ (where $k_B = 1.38 \\times 10^{-23}\\text{ J K}^{-1}$ is Boltzmann’s constant), derive the expression for its de Broglie wavelength $\\lambda_n$.
(b) Calculate $\\lambda_n$ in Ångströms ($\\text{\\AA}$) at room temperature $T = 300\\text{ K}$ ($m_n = 1.675 \\times 10^{-27}\\text{ kg}$) and explain why thermal neutrons—unlike fast fission neutrons ($K \\sim 2\\text{ MeV}$)—are ideal probes for crystal structure diffraction.
[/STATEMENT]

[DERIVATION]
**Part (a): Derivation of Thermal Neutron de Broglie Wavelength ($\\lambda_n$):**
1. **Momentum of a Particle in Terms of Kinetic Energy ($K$):**
   For a non-relativistic neutron of mass $m_n$ and kinetic energy $K = \\frac{p^2}{2 m_n}$, the linear momentum is:
   $$p = \\sqrt{2 m_n K}$$
2. **Substituting Average Thermal Kinetic Energy $K = \\frac{3}{2} k_B T$:**
   In thermal equilibrium at absolute temperature $T$, equipartition of energy across $3$ translational degrees of freedom gives $K_{\\text{av}} = \\frac{3}{2} k_B T$. Substituting this into de Broglie’s relation $\\lambda = \\frac{h}{p}$:
   $$\\lambda_n = \\frac{h}{\\sqrt{2 m_n K_{\\text{av}}}} = \\frac{h}{\\sqrt{2 m_n \\left(\\frac{3}{2} k_B T\\right)}} = \\frac{h}{\\sqrt{3 m_n k_B T}}$$
   *(Note: If the problem states the most probable kinetic energy $K = k_B T$, then $\\lambda_n = \\frac{h}{\\sqrt{2 m_n k_B T}}$.)*

---

**Part (b): Numerical Evaluation at $T = 300\\text{ K}$ and Physical Significance:**
1. **Calculating $\\sqrt{3 m_n k_B T}$ at $T = 300\\text{ K}$:**
   $$3 m_n k_B T = 3 \\times (1.675 \\times 10^{-27}\\text{ kg}) \\times (1.38 \\times 10^{-23}\\text{ J K}^{-1}) \\times (300\\text{ K})$$
   $$3 m_n k_B T = 2.080 \\times 10^{-47}\\text{ kg}^2\\text{ m}^2\\text{ s}^{-2}$$
   Taking the square root gives the thermal momentum:
   $$p = \\sqrt{2.080 \\times 10^{-47}} = \\sqrt{20.80 \\times 10^{-48}} \\approx 4.56 \\times 10^{-24}\\text{ kg m s}^{-1}$$
2. **de Broglie Wavelength $\\lambda_n$:**
   $$\\lambda_n = \\frac{h}{p} = \\frac{6.626 \\times 10^{-34}\\text{ J s}}{4.56 \\times 10^{-24}\\text{ kg m s}^{-1}} \\approx 1.45 \\times 10^{-10}\\text{ m} = 1.45\\text{ \\AA}$$
   $$\\left(\\text{Shortcut formula: } \\lambda_n(\\text{\\AA}) \\approx \\frac{25.17}{\\sqrt{T(\\text{K})}} = \\frac{25.17}{\\sqrt{300}} \\approx 1.45\\text{ \\AA}\\right)$$
3. **Why Thermalization is Required for Crystal Diffraction:**
   Pronounced wave diffraction from a crystal lattice requires the de Broglie wavelength $\\lambda$ to be comparable to the interatomic lattice spacing $d \\sim 1\\text{ \\AA} \\text{ to } 3\\text{ \\AA}$.
   - **Thermal neutrons** ($K \\approx 0.039\\text{ eV}$) have $\\lambda_n \\approx 1.45\\text{ \\AA} \\sim d$, producing sharp Bragg diffraction peaks.
   - **Fast unmoderated neutrons** ($K \\sim 2\\text{ MeV}$) have $\\lambda \\sim 2 \\times 10^{-14}\\text{ m} \\ll d$, which is $10,000$ times smaller than interatomic spacing and shows no crystal diffraction.
[/DERIVATION]

[RESULT]
$$\\lambda_n = \\frac{h}{\\sqrt{3 m_n k_B T}} \\propto \\frac{1}{\\sqrt{T}}; \\qquad \\text{At } T = 300\\text{ K}: \\lambda_n \\approx 1.45\\text{ \\AA} = 0.145\\text{ nm}$$
[/RESULT]

[TIP]
**Comparison of Equal-Wavelength Electron vs. Neutron:** Since $\\lambda = \\frac{h}{\\sqrt{2mK}}$, for an electron and a neutron to have the **same** de Broglie wavelength ($1.45\\text{ \\AA}$), their kinetic energies scale inversely with mass ($K \\propto 1/m$). Because $m_n \\approx 1839\\,m_e$, the electron requires $K_e \\approx 1839 \\times 0.039\\text{ eV} \\approx 71.5\\text{ eV}$ whereas the thermal neutron needs only $0.039\\text{ eV}$!
[/TIP]`,
  },

  /* ------------------------------------------------------------------------
     CHAPTER 12: ATOMS (2 ADDITIONAL PROBLEMS)
     ------------------------------------------------------------------------ */
  {
    id: 'xii-12-comp-3',
    classLevel: 'XII',
    chapterNum: 12,
    category: 'Reference & Competitive Edge',
    title:
      'Maximum Number of Spectral Lines $N = \\frac{n(n-1)}{2}$ & Ritz Combination Principle for Wavelengths ($\\frac{1}{\\lambda_{3\\to 1}} = \\frac{1}{\\lambda_{3\\to 2}} + \\frac{1}{\\lambda_{2\\to 1}}$)',
    sourceBadge: 'NCERT Exemplar / CBSE Competency',
    pyqTag: 'CBSE Competency • 3M/5M',
    content: `[STATEMENT]
A sample of atomic hydrogen gas in the ground state ($n = 1$) absorbs monochromatic radiation of photon energy $\\Delta E$ such that upon subsequent de-excitation of the ensemble of atoms, a total of $N = 6$ distinct emission spectral lines are observed.
(a) Prove that de-excitation of an ensemble of hydrogen atoms from the $n^{\\text{th}}$ excited state (principal quantum number $n$) down to the ground state produces a maximum of $N = \\frac{n(n-1)}{2}$ spectral lines, and determine the excited level $n$ and the absorbed photon energy $\\Delta E$ for $N = 6$.
(b) Prove the **Ritz Combination Principle** for any intermediate state $n_i$ between $n_3$ and $n_1$ ($n_3 > n_2 > n_1$):
$$\\nu_{3\\to 1} = \\nu_{3\\to 2} + \\nu_{2\\to 1} \\iff \\frac{1}{\\lambda_{3\\to 1}} = \\frac{1}{\\lambda_{3\\to 2}} + \\frac{1}{\\lambda_{2\\to 1}} \\implies \\lambda_{3\\to 1} = \\frac{\\lambda_{3\\to 2}\\,\\lambda_{2\\to 1}}{\\lambda_{3\\to 2} + \\lambda_{2\\to 1}}$$
Calculate the wavelength of the Lyman-$\\beta$ line ($3 \\to 1$) given the Lyman-$\\alpha$ wavelength $\\lambda_{2\\to 1} = 121.5\\text{ nm}$ and Balmer-$H_\\alpha$ wavelength $\\lambda_{3\\to 2} = 656.3\\text{ nm}$.
[/STATEMENT]

[DERIVATION]
**Part (a):Combinatorial Formula $N = \\frac{n(n-1)}{2}$ and Excitation Energy for $N = 6$:**
1. **Derivation of $N = \\frac{n(n-1)}{2}$:**
   Every downward radiative transition occurs from a higher energy level $n_i$ to a lower energy level $n_f$ ($1 \\le n_f < n_i \\le n$). Choosing any pair of distinct levels $(n_i, n_f)$ out of the $n$ available energy levels yields one unique spectral line:
   $$N = \\binom{n}{2} = (n - 1) + (n - 2) + \\dots + 2 + 1 = \\frac{n(n - 1)}{2}$$
2. **Finding $n$ and Absorbed Energy $\\Delta E$ for $N = 6$:**
   Setting $N = 6$:
   $$\\frac{n(n - 1)}{2} = 6 \\implies n^2 - n - 12 = 0 \\implies (n - 4)(n + 3) = 0 \\implies n = 4$$
   The atoms were excited from the ground state $n = 1$ ($E_1 = -13.6\\text{ eV}$) to the $3^{\\text{rd}}$ excited state $n = 4$ ($E_4 = -\\frac{13.6}{4^2} = -0.85\\text{ eV}$).
   The energy of the absorbed incident photons is:
   $$\\Delta E = E_4 - E_1 = -0.85\\text{ eV} - (-13.6\\text{ eV}) = 12.75\\text{ eV}$$
   The $6$ emitted lines consist of $3$ Lyman lines ($4\\to 1, 3\\to 1, 2\\to 1$), $2$ Balmer lines ($4\\to 2, 3\\to 2$), and $1$ Paschen line ($4\\to 3$).

---

**Part (b): Ritz Combination Principle & Lyman-$\\beta$ Wavelength Calculation:**
1. **Energy Additivity Across Cascade Transitions ($n_3 \\to n_2 \\to n_1$):**
   By conservation of energy between stationary Bohr states $E_3, E_2, E_1$:
   $$E_3 - E_1 = (E_3 - E_2) + (E_2 - E_1)$$
   Using Bohr’s frequency postulate $E_i - E_f = h\\nu_{i\\to f} = \\frac{hc}{\\lambda_{i\\to f}}$:
   $$\\frac{hc}{\\lambda_{3\\to 1}} = \\frac{hc}{\\lambda_{3\\to 2}} + \\frac{hc}{\\lambda_{2\\to 1}} \\implies \\frac{1}{\\lambda_{3\\to 1}} = \\frac{1}{\\lambda_{3\\to 2}} + \\frac{1}{\\lambda_{2\\to 1}}$$
   Solving for $\\lambda_{3\\to 1}$:
   $$\\lambda_{3\\to 1} = \\frac{\\lambda_{3\\to 2}\\,\\lambda_{2\\to 1}}{\\lambda_{3\\to 2} + \\lambda_{2\\to 1}}$$
2. **Numerical Evaluation for Lyman-$\\beta$ ($3 \\to 1$):**
   Given $\\lambda_{2\\to 1} = 121.5\\text{ nm}$ (Lyman-$\\alpha$) and $\\lambda_{3\\to 2} = 656.3\\text{ nm}$ (Balmer-$H_\\alpha$):
   $$\\lambda_{3\\to 1} = \\frac{656.3 \\times 121.5}{656.3 + 121.5} = \\frac{79740.45}{777.8} \\approx 102.5\\text{ nm}$$
[/DERIVATION]

[RESULT]
$$N = \\frac{n(n-1)}{2} = 6 \\implies n = 4, \\; \\Delta E = 12.75\\text{ eV}; \\qquad \\frac{1}{\\lambda_{3\\to 1}} = \\frac{1}{\\lambda_{3\\to 2}} + \\frac{1}{\\lambda_{2\\to 1}} \\implies \\lambda_{3\\to 1} \\approx 102.5\\text{ nm}$$
[/RESULT]

[TIP]
**Single Atom vs. Gas Sample (CBSE 1-Mark Conceptual Trap):** An **ensemble (gas sample)** of many hydrogen atoms in state $n$ can emit up to $\\frac{n(n-1)}{2}$ different spectral lines simultaneously, whereas a **single isolated hydrogen atom** in state $n$ can emit at most $(n - 1)$ photons during a single cascade ($n \\to n-1 \\to \\dots \\to 1$).
[/TIP]`,
  },

  {
    id: 'xii-12-comp-4',
    classLevel: 'XII',
    chapterNum: 12,
    category: 'Reference & Competitive Edge',
    title:
      'Scaling Laws of Bohr Orbits Across Hydrogen-Like Ions ($\\text{H}, \\text{He}^+, \\text{Li}^{2+}$): Radius, Speed, Time Period ($T_n \\propto n^3/Z^2$) & Energy',
    sourceBadge: 'Young & Freedman — University Physics',
    pyqTag: 'CBSE Competency • 3M/5M',
    content: `[STATEMENT]
Consider a single-electron (hydrogen-like) ion of atomic number $Z$ (such as $\\text{H}$ with $Z = 1$, $\\text{He}^+$ with $Z = 2$, or $\\text{Li}^{2+}$ with $Z = 3$) with its lone electron in the $n^{\\text{th}}$ stationary Bohr orbit.
(a) Starting from Coulomb attraction $\\frac{Z e^2}{4\\pi\\varepsilon_0 r_n^2} = \\frac{m v_n^2}{r_n}$ and Bohr’s angular momentum quantization $m v_n r_n = \\frac{n h}{2\\pi}$, establish the exact scaling dependence on $(n, Z)$ for:
   1. Orbital radius $r_n \\propto \\frac{n^2}{Z}$,
   2. Orbital speed $v_n \\propto \\frac{Z}{n}$,
   3. Time period of revolution $T_n \\propto \\frac{n^3}{Z^2}$ and orbital frequency $f_n \\propto \\frac{Z^2}{n^3}$,
   4. Total energy $E_n \\propto -\\frac{Z^2}{n^2}$.
(b) Prove that the $n = 2$ state of $\\text{He}^+$ ($Z = 2$) and the $n = 3$ state of $\\text{Li}^{2+}$ ($Z = 3$) have the **exact same total energy, orbital speed, and orbital radius** as the $n = 1$ ground state of Hydrogen ($Z = 1$),except that $r_n$ scales as $n^2/Z$. Compare their exact numerical ratios relative to ground-state Hydrogen.
[/STATEMENT]

[DERIVATION]
**Part (a): Derivation of Bohr Scaling Laws with $(n, Z)$:**
1. **Orbital Speed ($v_n$) and Radius ($r_n$):**
   Writing the centripetal force equation and angular momentum quantization for nuclear charge $+Ze$:
   $$\\frac{1}{4\\pi\\varepsilon_0}\\frac{Z e^2}{r_n} = m v_n^2 \\quad \\text{--- (1)} \\qquad \\text{and} \\qquad m v_n r_n = \\frac{n h}{2\\pi} \\quad \\text{--- (2)}$$
   Dividing equation (1) by equation (2) eliminates $m$ and $r_n$:
   $$v_n = \\left(\\frac{e^2}{2\\varepsilon_0 h}\\right) \\frac{Z}{n} = v_1 \\frac{Z}{n} \\propto \\frac{Z}{n} \\qquad \\left(v_1 = \\frac{c}{137} \\approx 2.19 \\times 10^6\\text{ m s}^{-1}\\right)$$
   Substituting $v_n$ back into equation (2) solves for the orbital radius $r_n$:
   $$r_n = \\frac{n h}{2\\pi m v_n} = \\left(\\frac{\\varepsilon_0 h^2}{\\pi m e^2}\\right) \\frac{n^2}{Z} = a_0 \\frac{n^2}{Z} \\propto \\frac{n^2}{Z} \\qquad (a_0 = 0.529\\text{ \\AA})$$

2. **Time Period of Revolution ($T_n$) and Orbital Frequency ($f_n$):**
   The time taken by the electron to complete one circular orbit of circumference $2\\pi r_n$ at speed $v_n$ is:
   $$T_n = \\frac{2\\pi r_n}{v_n} = \\frac{2\\pi (a_0 n^2 / Z)}{v_1 (Z / n)} = \\left(\\frac{2\\pi a_0}{v_1}\\right) \\frac{n^3}{Z^2} = T_1 \\frac{n^3}{Z^2} \\propto \\frac{n^3}{Z^2}$$
   Consequently, the orbital revolution frequency (and equivalent current $I_n = e / T_n$) scales as:
   $$f_n = \\frac{1}{T_n} \\propto \\frac{Z^2}{n^3}$$

3. **Total Mechanical Energy ($E_n$):**
   $$E_n = -K_n = \\frac{U_n}{2} = -\\frac{1}{8\\pi\\varepsilon_0}\\frac{Z e^2}{r_n} = -13.6\\text{ eV} \\times \\frac{Z^2}{n^2} \\propto -\\frac{Z^2}{n^2}$$

---

**Part (b): Quantitative Comparison of $\\text{H}\\,(n=1, Z=1)$, $\\text{He}^+\\,(n=2, Z=2)$, and $\\text{Li}^{2+}\\,(n=3, Z=3)$:**
Notice that for all three states, the ratio $\\frac{n}{Z} = 1$:
1. **Orbital Speed ($v_n \\propto Z/n = 1$):**
   $$v(\\text{H}, 1) : v(\\text{He}^+, 2) : v(\\text{Li}^{2+}, 3) = 1 : 1 : 1 \\qquad (\\text{all equal } 2.19 \\times 10^6\\text{ m s}^{-1})$$
2. **Total Energy ($E_n \\propto -Z^2/n^2 = -1$):**
   $$E(\\text{H}, 1) = E(\\text{He}^+, 2) = E(\\text{Li}^{2+}, 3) = -13.6\\text{ eV} \\qquad (\\text{ratio } 1 : 1 : 1)$$
3. **Orbital Radius ($r_n \\propto n^2/Z = n \\cdot (n/Z) = n$):**
   $$r(\\text{H}, 1) : r(\\text{He}^+, 2) : r(\\text{Li}^{2+}, 3) = \\frac{1^2}{1} : \\frac{2^2}{2} : \\frac{3^2}{3} = 1 : 2 : 3$$
4. **Time Period ($T_n \\propto n^3/Z^2 = n \\cdot (n/Z)^2 = n$):**
   $$T(\\text{H}, 1) : T(\\text{He}^+, 2) : T(\\text{Li}^{2+}, 3) = \\frac{1^3}{1^2} : \\frac{2^3}{2^2} : \\frac{3^3}{3^2} = 1 : 2 : 3$$
[/DERIVATION]

[RESULT]
$$r_n \\propto \\frac{n^2}{Z}, \\quad v_n \\propto \\frac{Z}{n}, \\quad T_n \\propto \\frac{n^3}{Z^2}, \\quad E_n \\propto -\\frac{Z^2}{n^2}; \\qquad \\text{For } n = Z: E_n = -13.6\\text{ eV}, \\; r_n = n a_0$$
[/RESULT]

[TIP]
**Kepler’s Third Law in the Bohr Atom:** For a fixed nucleus ($Z = \\text{constant}$), since $r_n \\propto n^2$ and $T_n \\propto n^3$, we have $T_n^2 \\propto n^6 \\propto r_n^3$. This is identical to Kepler’s Law of Periods ($T^2 \\propto r^3$) because both Electrostatic Coulomb and Gravitational forces follow an inverse-square law ($F \\propto 1/r^2$)!
[/TIP]`,
  },

  /* ------------------------------------------------------------------------
     CHAPTER 13: NUCLEI (2 ADDITIONAL PROBLEMS)
     ------------------------------------------------------------------------ */
  {
    id: 'xii-13-comp-3',
    classLevel: 'XII',
    chapterNum: 13,
    category: 'Reference & Competitive Edge',
    title:
      'Energetics of Symmetric Fission of a Heavy Nucleus ($A = 240$) vs. Fusion of Light Nuclei Using the Binding Energy per Nucleon ($E_{bn}$) Curve',
    sourceBadge: 'NCERT Exemplar / CBSE Competency',
    pyqTag: 'CBSE Competency • 3M/5M',
    content: `[STATEMENT]
The binding energy per nucleon ($E_{bn} = E_b / A$) reaches a broad maximum of about $8.5\\text{ MeV}$ to $8.75\\text{ MeV}$ for intermediate-mass nuclei ($50 < A < 120$) and drops to $7.6\\text{ MeV}$ for heavy nuclei around $A = 240$.
(a) Prove the general $Q$-value rule in terms of binding energies:
$$Q = \\sum (E_b)_{\\text{products}} - \\sum (E_b)_{\\text{reactants}}$$
Explain why energy is **released** ($Q > 0$) only when total binding energy **increases** (i.e., moving from less tightly bound nuclei to more tightly bound nuclei).
(b) A heavy nucleus $X$ of mass number $A = 240$ and binding energy per nucleon $E_{bn}(X) = 7.6\\text{ MeV}$ undergoes symmetric nuclear fission into two identical intermediate fragments $Y$ each of mass number $A' = 120$ and $E_{bn}(Y) = 8.5\\text{ MeV}$. Calculate:
   1. The total energy $Q$ released per fission event (in $\\text{MeV}$),
   2. The kinetic energy shared per nucleon ($\\Delta E_{bn}$), and
   3. Whether symmetric splitting of an intermediate nucleus ($A = 100, E_{bn} = 8.7\\text{ MeV}$) into two $A = 50$ nuclei ($E_{bn} = 8.5\\text{ MeV}$) is exothermic or endothermic.
[/STATEMENT]

[DERIVATION]
**Part (a): Derivation of $Q = (E_b)_{\\text{products}} - (E_b)_{\\text{reactants}}$:**
1. Let a parent nucleus $X$ ($Z$ protons, $N$ neutrons) transform into product nuclei $Y_1 + Y_2$ conserving total proton number $Z$ and neutron number $N$.
2. By definition of mass defect $\\Delta M$, the nuclear rest mass of any nucleus is the mass of its constituent nucleons minus its binding energy equivalent ($E_b / c^2$):
   $$M_{\\text{nucleus}} c^2 = \\left[Z m_p + N m_n\\right] c^2 - E_b$$
3. Substituting this into the reaction $Q$-value definition $Q = (M_{\\text{reactants}} - M_{\\text{products}})c^2$:
   $$Q = \\left(\\left[Z m_p + N m_n\\right]c^2 - (E_b)_{\\text{reactants}}\\right) - \\left(\\left[Z m_p + N m_n\\right]c^2 - (E_b)_{\\text{products}}\\right)$$
   Since nucleon numbers $Z$ and $N$ are conserved, the free-nucleon mass terms cancel identically:
   $$Q = (E_b)_{\\text{products}} - (E_b)_{\\text{reactants}}$$
   Because binding energy is the **negative potential energy well depth** ($E_{\\text{total}} = -E_b$), a deeper potential well (larger $E_b$ in products) releases the difference as positive kinetic energy $Q > 0$.

---

**Part (b): Quantitative Calculation for $A = 240 \\to 2 \\times (A' = 120)$:**
1. **Total Binding Energy of the Initial Heavy Nucleus ($A = 240$):**
   $$(E_b)_{\\text{initial}} = A \\times E_{bn}(X) = 240 \\times 7.6\\text{ MeV} = 1824.0\\text{ MeV}$$
2. **Total Binding Energy of the Two Fission Fragments ($2 \\times 120$):**
   $$(E_b)_{\\text{final}} = 2 \\times \\left[A' \\times E_{bn}(Y)\\right] = 240 \\times 8.5\\text{ MeV} = 2040.0\\text{ MeV}$$
3. **Energy Released per Fission Event ($Q$) and Gain per Nucleon ($\\Delta E_{bn}$):**
   $$\\Delta E_{bn} = 8.5\\text{ MeV} - 7.6\\text{ MeV} = +0.9\\text{ MeV/nucleon}$$
   $$Q = (E_b)_{\\text{final}} - (E_b)_{\\text{initial}} = 240 \\times (8.5 - 7.6)\\text{ MeV} = 240 \\times 0.9\\text{ MeV} = +216.0\\text{ MeV}$$
4. **Splitting an Intermediate Nucleus ($A = 100 \\to 2 \\times 50$):**
   $$Q' = 100 \\times (8.5\\text{ MeV} - 8.7\\text{ MeV}) = -20.0\\text{ MeV} < 0 \\quad (\\text{Endothermic — cannot occur spontaneously!})$$
[/DERIVATION]

[RESULT]
$$Q = \\sum (E_b)_{\\text{products}} - \\sum (E_b)_{\\text{reactants}}; \\qquad \\text{For } A = 240 \\to 2 \\times 120: \\Delta E_{bn} = 0.9\\text{ MeV}, \\; Q = +216\\text{ MeV}$$
[/RESULT]

[TIP]
**Watch Out for the Sign Inversion:**
- With **masses**: $Q = (M_{\\text{initial}} - M_{\\text{final}})c^2$ (Initial minus Final)
- With **binding energies**: $Q = (E_b)_{\\text{final}} - (E_b)_{\\text{initial}}$ (Final minus Initial)
Reversing these two signs is the #1 error in CBSE Chapter 13 numericals!
[/TIP]`,
  },

  {
    id: 'xii-13-comp-4',
    classLevel: 'XII',
    chapterNum: 13,
    category: 'Reference & Competitive Edge',
    title:
      'Distance of Closest Approach ($r_0$) & Quantitative Proof of Nuclear Density Invariance Across $^{4}_{2}\\text{He}$ vs. $^{208}_{82}\\text{Pb}$',
    sourceBadge: 'Halliday, Resnick & Walker — Fundamentals of Physics',
    pyqTag: 'CBSE Competency • 3M/5M',
    content: `[STATEMENT]
**(A) Distance of Closest Approach ($r_0$) in Head-On Rutherford Scattering:** An $\\alpha$-particle (charge $q_\\alpha = +2e$, kinetic energy $K_\\alpha$) is projected directly head-on toward a stationary heavy gold/lead target nucleus of atomic number $Z$ (charge $Q = +Ze$). Derive the expression for the distance of closest approach $r_0$ and explain how $r_0$ changes if:
1. The kinetic energy $K_\\alpha$ is doubled, or
2. The $\\alpha$-particle is replaced by a proton ($q_p = +e$) of the **same** kinetic energy $K$.

**(B) Invariance of Nuclear Mass Density ($\\rho_{\\text{nuc}}$):** Given the empirical nuclear radius law $R = R_0 A^{1/3}$ ($R_0 = 1.2 \\times 10^{-15}\\text{ m}$, nucleon mass $m \\approx 1.66 \\times 10^{-27}\\text{ kg}$), prove that the nuclear volume ratio of $^{208}_{82}\\text{Pb}$ to $^{4}_{2}\\text{He}$ is $52 : 1$, while their nuclear mass density ratio is strictly $1 : 1$, and evaluate $\\rho_{\\text{nuc}}$ in $\\text{kg m}^{-3}$.
[/STATEMENT]

[DERIVATION]
**Part (A): Distance of Closest Approach ($r_0$) & Scaling:**
1. At the point of closest approach $r_0$ in a head-on collision, the incoming particle of charge $q$ comes momentarily to rest ($K_{\\text{final}} = 0$), converting its entire initial kinetic energy $K$ into electrostatic potential energy $U(r_0)$:
   $$K = U(r_0) = \\frac{1}{4\\pi\\varepsilon_0}\\frac{q (Z e)}{r_0} \\implies r_0 = \\frac{1}{4\\pi\\varepsilon_0}\\frac{q Z e}{K}$$
   For an $\\alpha$-particle ($q = 2e$):
   $$r_0 = \\frac{1}{4\\pi\\varepsilon_0}\\frac{2 Z e^2}{K_\\alpha}$$
2. **Effect of Doubling $K_\\alpha$ or Replacing $\\alpha$-Particle with a Proton ($q_p = +e$) at Same $K$:**
   - Since $r_0 \\propto \\frac{q}{K}$, doubling $K_\\alpha \\to 2 K_\\alpha$ halves the distance of closest approach: $r_0' = \\frac{r_0}{2}$.
   - Replacing the $\\alpha$-particle ($q = 2e$) with a proton ($q = 1e$) of the **same kinetic energy $K$** also halves the numerator charge $q$, so the proton penetrates twice as close: $r_{0,p} = \\frac{r_{0,\\alpha}}{2}$.
   *(Note: If the proton and $\\alpha$-particle are accelerated through the **same potential difference $V_0$**, then $K = q V_0$, so $r_0 = \\frac{q Z e}{4\\pi\\varepsilon_0 (q V_0)} = \\frac{Z e}{4\\pi\\varepsilon_0 V_0}$ is **independent** of $q$ and both reach the exact same $r_0$!)*

---

**Part (B): Volume Scaling ($V \\propto A$) vs. Nuclear Density Invariance ($\\rho_{\\text{nuc}} = \\text{constant}$):**
1. **Nuclear Volume Ratio of $^{208}_{82}\\text{Pb}$ ($A_1 = 208$) to $^{4}_{2}\\text{He}$ ($A_2 = 4$):**
   Assuming a spherical nucleus of radius $R = R_0 A^{1/3}$:
   $$V = \\frac{4}{3}\\pi R^3 = \\frac{4}{3}\\pi (R_0 A^{1/3})^3 = \\left(\\frac{4}{3}\\pi R_0^3\\right) A \\propto A$$
   Hence the ratio of their nuclear volumes is:
   $$\\frac{V(\\text{Pb})}{V(\\text{He})} = \\frac{A_1}{A_2} = \\frac{208}{4} = 52 : 1$$

2. **Nuclear Mass Density ($\\rho_{\\text{nuc}}$) and Numerical Value:**
   Since the mass of a nucleus of mass number $A$ is $M \\approx A m$:
   $$\\rho_{\\text{nuc}} = \\frac{\\text{Mass}}{\\text{Volume}} = \\frac{A m}{\\frac{4}{3}\\pi R_0^3 A} = \\frac{3 m}{4\\pi R_0^3}$$
   Notice that the mass number $A$ cancels out completely from numerator and denominator! Therefore:
   $$\\frac{\\rho_{\\text{nuc}}(^{208}_{82}\\text{Pb})}{\\rho_{\\text{nuc}}(^{4}_{2}\\text{He})} = 1 : 1$$
   Substituting $m = 1.66 \\times 10^{-27}\\text{ kg}$ and $R_0 = 1.2 \\times 10^{-15}\\text{ m}$:
   $$\\rho_{\\text{nuc}} = \\frac{3 \\times 1.66 \\times 10^{-27}}{4\\pi \\times (1.2 \\times 10^{-15})^3} = \\frac{4.98 \\times 10^{-27}}{2.171 \\times 10^{-44}} \\approx 2.29 \\times 10^{17}\\text{ kg m}^{-3}$$
[/DERIVATION]

[RESULT]
$$r_0 = \\frac{1}{4\\pi\\varepsilon_0}\\frac{2 Z e^2}{K_\\alpha}; \\qquad \\frac{V(^{208}\\text{Pb})}{V(^{4}\\text{He})} = 52 : 1; \\qquad \\frac{\\rho_{\\text{nuc}}(^{208}\\text{Pb})}{\\rho_{\\text{nuc}}(^{4}\\text{He})} = 1 : 1 \\quad (\\rho_{\\text{nuc}} \\approx 2.3 \\times 10^{17}\\text{ kg m}^{-3})$$
[/RESULT]

[TIP]
**Same Kinetic Energy $K$ vs. Same Accelerating Voltage $V_0$:**
- Same kinetic energy $K$: $r_0 \\propto q$ ($r_{0,\\alpha} = 2 r_{0,p}$).
- Same accelerating potential $V_0$ ($K = qV_0$): $r_0 = \\frac{Ze}{4\\pi\\varepsilon_0 V_0}$ is **identical** ($1 : 1$) for proton, deuteron, and $\\alpha$-particle!
[/TIP]`,
  },

  /* ------------------------------------------------------------------------
     CHAPTER 14: SEMICONDUCTOR ELECTRONICS (2 ADDITIONAL PROBLEMS)
     ------------------------------------------------------------------------ */
  {
    id: 'xii-14-comp-3',
    classLevel: 'XII',
    chapterNum: 14,
    category: 'Reference & Competitive Edge',
    title:
      'Multi-Diode Parallel Branch & Bridge Networks Under DC Polarity Reversal: Forward vs. Reverse Bias Current Analysis',
    sourceBadge: 'NCERT Exemplar / CBSE Competency',
    pyqTag: 'CBSE Competency • 3M/5M',
    content: `[STATEMENT]
A DC supply of EMF $V = 6.0\\text{ V}$ (internal resistance negligible) is connected through a main series limiting resistor $R_s = 100\\,\\Omega$ to two parallel branches $AB$:
- **Branch 1** contains silicon diode $D_1$ (oriented with its $p$-side connected to $A$ and $n$-side to $B$) in series with resistor $R_1 = 200\\,\\Omega$.
- **Branch 2** contains silicon diode $D_2$ (oriented in opposition, with its $n$-side connected to $A$ and $p$-side to $B$) in series with resistor $R_2 = 300\\,\\Omega$.

Calculate the current through the battery ($I$), branch currents ($I_1, I_2$), and the potential difference $V_{AB}$ across the parallel combination in two cases:
(a) Assuming **ideal diodes** (forward threshold $V_\\gamma = 0\\text{ V}$, forward resistance $r_f = 0\\,\\Omega$, reverse resistance $r_r = \\infty$) when (i) terminal $A$ is connected to the positive battery terminal ($V_A > V_B$), and (ii) battery polarity is reversed ($V_B > V_A$).
(b) Assuming **practical silicon diodes** with barrier threshold voltage $V_\\gamma = 0.7\\text{ V}$ when $V_A > V_B$.
[/STATEMENT]

[DERIVATION]
**Part (a): Ideal Diodes ($V_\\gamma = 0\\text{ V}, r_f = 0\\,\\Omega, r_r = \\infty$):**
1. **Subcase (i) — Positive Terminal at $A$ ($V_A > V_B$):**
   - **Diode $D_1$ ($p$ at $A$, $n$ at $B$):** Since $V_p > V_n$, $D_1$ is **forward-biased** and acts as a closed switch (short circuit).
   - **Diode $D_2$ ($n$ at $A$, $p$ at $B$):** Since $V_n > V_p$, $D_2$ is **reverse-biased** and acts as an **open circuit**, so no current flows through Branch 2:
     $$I_2 = 0\\text{ A}$$
   - The effective circuit reduces to a single loop containing $R_s = 100\\,\\Omega$ and $R_1 = 200\\,\\Omega$ in series:
     $$R_{\\text{eq}} = R_s + R_1 = 100\\,\\Omega + 200\\,\\Omega = 300\\,\\Omega$$
     $$I = I_1 = \\frac{V}{R_s + R_1} = \\frac{6.0\\text{ V}}{300\\,\\Omega} = 0.020\\text{ A} = 20\\text{ mA}$$
   - **Potential Difference Across $AB$:**
     $$V_{AB} = I_1 R_1 = (0.020\\text{ A})(200\\,\\Omega) = 4.0\\text{ V}$$

2. **Subcase (ii) — Reversed Battery Polarity ($V_B > V_A$):**
   - Now $D_1$ is **reverse-biased** ($I_1 = 0\\text{ A}$) and $D_2$ is **forward-biased** (closed switch).
   - Current flows only through $R_s = 100\\,\\Omega$ and $R_2 = 300\\,\\Omega$ in series:
     $$R_{\\text{eq}}' = R_s + R_2 = 100\\,\\Omega + 300\\,\\Omega = 400\\,\\Omega$$
     $$I' = I_2' = \\frac{6.0\\text{ V}}{400\\,\\Omega} = 0.015\\text{ A} = 15\\text{ mA}, \\qquad V_{BA} = I_2' R_2 = (0.015\\text{ A})(300\\,\\Omega) = 4.5\\text{ V}$$

---

**Part (b): Practical Silicon Diode ($V_\\gamma = 0.7\\text{ V}$) with $V_A > V_B$:**
1. Diode $D_2$ remains reverse-biased ($I_2 = 0\\text{ A}$), while forward-biased silicon diode $D_1$ introduces a constant threshold voltage drop $V_\\gamma = 0.7\\text{ V}$ opposing the source EMF $V = 6.0\\text{ V}$.
2. Applying Kirchhoff’s Voltage Law (KVL) around the active loop:
   $$V - I_1 R_s - V_\\gamma - I_1 R_1 = 0 \\implies I_1 = \\frac{V - V_\\gamma}{R_s + R_1}$$
   $$I_1 = \\frac{6.0\\text{ V} - 0.7\\text{ V}}{100\\,\\Omega + 200\\,\\Omega} = \\frac{5.3\\text{ V}}{300\\,\\Omega} \\approx 0.0177\\text{ A} = 17.67\\text{ mA}$$
3. **Potential Difference $V_{AB}$ Across the Parallel Node:**
   $$V_{AB} = V - I_1 R_s = V_\\gamma + I_1 R_1 = 0.7\\text{ V} + (0.01767\\text{ A})(200\\,\\Omega) = 0.7\\text{ V} + 3.53\\text{ V} = 4.23\\text{ V}$$
[/DERIVATION]

[RESULT]
$$\\text{Ideal } (V_A > V_B): I_1 = 20\\text{ mA}, \\; I_2 = 0, \\; V_{AB} = 4.0\\text{ V}; \\qquad \\text{Si } (V_\\gamma = 0.7\\text{ V}): I_1 = 17.67\\text{ mA}, \\; V_{AB} = 4.23\\text{ V}$$
[/RESULT]

[TIP]
**3-Step Algorithm for Multi-Diode Circuit Problems:**
1. Find the open-circuit node potentials $V_p$ and $V_n$ across each diode.
2. Replace every reverse-biased diode ($V_p < V_n$) with a **broken wire (open circuit)** and completely ignore any resistor in series with that broken branch!
3. Replace each forward-biased diode with a closed wire (ideal) or an opposing battery of EMF $V_\\gamma$ ($0.7\\text{ V}$ for $\\text{Si}$, $0.3\\text{ V}$ for $\\text{Ge}$).
[/TIP]`,
  },

  {
    id: 'xii-14-comp-4',
    classLevel: 'XII',
    chapterNum: 14,
    category: 'Reference & Competitive Edge',
    title:
      'Mass-Action Law ($n_e n_h = n_i^2$), Counter-Doping (Compensation) of Silicon & Temperature Dependence of Semiconductor Conductivity',
    sourceBadge: 'Serway & Jewett — Physics for Scientists and Engineers',
    pyqTag: 'CBSE Competency • 3M/5M',
    content: `[STATEMENT]
A pure intrinsic silicon crystal containing $N_{\\text{Si}} = 5.0 \\times 10^{28}\\text{ atoms m}^{-3}$ has an intrinsic carrier concentration $n_i = 1.5 \\times 10^{16}\\text{ m}^{-3}$ at room temperature ($T = 300\\text{ K}$).
(a) **Stage 1 (Pentavalent Doping):** The crystal is first doped with pentavalent Arsenic ($\\text{As}$) at a concentration of $1$ impurity atom per $10^6$ silicon atoms. Determine the majority and minority carrier concentrations ($n_e, n_h$) and identify the semiconductor type.
(b) **Stage 2 (Counter-Doping / Compensation):** The same sample is subsequently counter-doped with trivalent Indium ($\\text{In}$) at $2 \\times 10^{22}\\text{ atoms m}^{-3}$ ($N_a < N_d$), and then in a second specimen at $N_a' = 8.0 \\times 10^{22}\\text{ atoms m}^{-3}$ ($N_a' > N_d$). Calculate the new equilibrium electron and hole concentrations in both cases using charge neutrality and the mass-action law $n_e n_h = n_i^2$.
(c) Explain why the electrical conductivity $\\sigma = e(n_e \\mu_e + n_h \\mu_h)$ of a semiconductor **increases exponentially** with temperature $T$ ($\\alpha < 0$), whereas for a metal it decreases with $T$.
[/STATEMENT]

[DERIVATION]
**Part (a): Stage 1 — Pentavalent Arsenic Doping ($n$-Type Silicon):**
1. **Donor Concentration ($N_d$):**
   $$N_d = \\frac{N_{\\text{Si}}}{10^6} = \\frac{5.0 \\times 10^{28}\\text{ m}^{-3}}{10^6} = 5.0 \\times 10^{22}\\text{ m}^{-3}$$
2. **Majority Electrons ($n_e$) and Minority Holes ($n_h$):**
   Since $N_d \\gg n_i$, complete ionization at $300\\text{ K}$ gives:
   $$n_e \\approx N_d = 5.0 \\times 10^{22}\\text{ m}^{-3} \\qquad (\\text{majority carriers } \\implies n\\text{-type semiconductor})$$
   By the **Mass-Action Law** in thermal equilibrium ($n_e n_h = n_i^2$):
   $$n_h = \\frac{n_i^2}{n_e} = \\frac{(1.5 \\times 10^{16})^2}{5.0 \\times 10^{22}} = \\frac{2.25 \\times 10^{32}}{5.0 \\times 10^{22}} = 4.5 \\times 10^9\\text{ m}^{-3}$$
   Notice that doping increased $n_e$ by a factor of $3.3 \\times 10^6$ while suppressing $n_h$ by the exact same factor due to enhanced electron-hole recombination!

---

**Part (b): Stage 2 — Counter-Doping (Compensation by Donor–Acceptor Subtraction):**
By space-charge neutrality inside the crystal lattice, $n_e + N_a^- = n_h + N_d^+ \\implies n_e - n_h = N_d - N_a$:
1. **Case 1 — Partial Compensation ($N_a = 2.0 \\times 10^{22}\\text{ m}^{-3} < N_d = 5.0 \\times 10^{22}\\text{ m}^{-3}$):**
   The net effective donor concentration is:
   $$N_{d,\\text{eff}} = N_d - N_a = (5.0 - 2.0) \\times 10^{22} = 3.0 \\times 10^{22}\\text{ m}^{-3} \\quad (\\text{remains } n\\text{-type})$$
   $$n_e \\approx N_{d,\\text{eff}} = 3.0 \\times 10^{22}\\text{ m}^{-3}, \\qquad n_h = \\frac{n_i^2}{n_e} = \\frac{2.25 \\times 10^{32}}{3.0 \\times 10^{22}} = 7.5 \\times 10^9\\text{ m}^{-3}$$

2. **Case 2 — Over-Compensation / Type Inversion ($N_a' = 8.0 \\times 10^{22}\\text{ m}^{-3} > N_d = 5.0 \\times 10^{22}\\text{ m}^{-3}$):**
   Since acceptors outnumber donors, the semiconductor **inverts from $n$-type to $p$-type** with net effective acceptor concentration:
   $$N_{a,\\text{eff}} = N_a' - N_d = (8.0 - 5.0) \\times 10^{22} = 3.0 \\times 10^{22}\\text{ m}^{-3} \\quad (p\\text{-type!})$$
   $$n_h \\approx N_{a,\\text{eff}} = 3.0 \\times 10^{22}\\text{ m}^{-3}, \\qquad n_e = \\frac{n_i^2}{n_h} = \\frac{2.25 \\times 10^{32}}{3.0 \\times 10^{22}} = 7.5 \\times 10^9\\text{ m}^{-3}$$

---

**Part (c): Temperature Dependence of Conductivity $\\sigma = e(n_e \\mu_e + n_h \\mu_h)$:**
When temperature $T$ rises:
- Although lattice phonon scattering slightly decreases the carrier mobilities ($\\mu_e, \\mu_h$) and relaxation time $\\tau$, the covalent bond breakage across the forbidden energy gap $E_g$ causes the carrier concentrations ($n_i \\propto e^{-E_g / 2k_B T}$) to **increase exponentially**.
- The exponential surge in carrier density $(n_e, n_h)$ completely dominates the mild decrease in $\\tau$, so conductivity $\\sigma$ increases rapidly and resistivity $\\rho = 1/\\sigma$ drops exponentially with $T$ (negative temperature coefficient of resistivity, $\\alpha < 0$).
[/DERIVATION]

[RESULT]
$$\\text{Stage 1: } n_e = 5.0\\times 10^{22}\\text{ m}^{-3}, \\; n_h = 4.5\\times 10^9\\text{ m}^{-3}; \\qquad \\text{Over-doped } (N_a' > N_d): p\\text{-type with } n_h = 3.0\\times 10^{22}\\text{ m}^{-3}, \\; n_e = 7.5\\times 10^9\\text{ m}^{-3}$$
[/RESULT]

[TIP]
**Exact Compensation ($N_d = N_a$):** If a crystal is doped with **equal** concentrations of pentavalent donors and trivalent acceptors ($N_d = N_a$), every donor electron is captured by an acceptor atom. Then $n_e - n_h = N_d - N_a = 0 \\implies n_e = n_h = n_i$, and the crystal behaves electrically like an **intrinsic semiconductor**!
[/TIP]`,
  },
];
