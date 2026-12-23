import { PhysicsEntry } from './types';

/* ==========================================================================
   EXTRA RATIONALISED NCERT EXERCISES — PART 3 (CLASS XII CHAPTERS 10 TO 14)
   13 Additional Rationalised NCERT Exercises (Ch 10: +3, Ch 11: +3, Ch 12: +3, Ch 13: +2, Ch 14: +2)
   ========================================================================== */

export const EXTRA_NCERT_EXERCISES_PART3_ENTRIES: PhysicsEntry[] = [
  /* ------------------------------------------------------------------------
     CHAPTER 10: WAVE OPTICS (3 ADDITIONAL NCERT EXERCISES)
     ------------------------------------------------------------------------ */
  {
    id: 'xii-10-ex-5',
    classLevel: 'XII',
    chapterNum: 10,
    category: 'Selected NCERT Exercises',
    title:
      'NCERT Exercise 10.2 — Geometric Shape of Wavefronts: Point Source, Convex Lens with Point Source at Focus, and Distant Star',
    sourceBadge: 'NCERT Class XII • Board High-Yield',
    pyqTag: 'CBSE Board • 2M/3M Conceptual (Repeated 6×)',
    content: `[STATEMENT]
What is the geometric shape of the wavefront in each of the following cases?
(a) Light diverging from a point source in a homogeneous isotropic medium.
(b) Light emerging out of a convex lens when a point source is placed at its principal focus.
(c) The portion of the wavefront of light from a distant star intercepted by the Earth.
[/STATEMENT]

[DERIVATION]
**Fundamental Definition of a Wavefront (Huygens’ Principle):**
A **wavefront** is the continuous locus of all points in a medium that oscillate in the **same phase** at a given instant of time, and the direction of ray propagation is always **perpendicular (normal)** to the wavefront at every point.

---

**Part (a): Light Diverging from an Isotropic Point Source:**
1. In a homogeneous isotropic medium, light waves travel outward from a point source $S$ with the same speed $v$ in all radial directions.
2. After any time $t$, all disturbances that started simultaneously from $S$ lie at an equal radial distance $r = v t$ from $S$.
3. The locus of all points in space equidistant from a fixed point $S$ is a **sphere**. Hence, the wavefront is a **spherical wavefront** (diverging spherical wavefront centered at the point source).

---

**Part (b): Light Emerging Out of a Convex Lens When a Point Source is Placed at Its Focus ($F$):**
1. Diverging rays originating from a point source at the principal focus $F$ of a converging (convex) lens are refracted by the lens into a **parallel collimated beam** travelling parallel to the principal axis.
2. Since wavefronts are always perpendicular to the direction of rays, thesurfaces normal to a bundle of parallel rays are **parallel planes** (and physically, the thicker central part of the convex lens delays the axial part of the spherical wavefront just enough to flatten it).
3. Hence, the emerging wavefront is a **plane wavefront**.

---

**Part (c): Portion of the Wavefront of Light from a Distant Star Intercepted by the Earth:**
1. A distant star emits spherical wavefronts whose radius $R$ expands to an astronomically huge distance ($R \\to \\infty$) by the time the light reaches Earth.
2. A small finite element intercepted by the Earth on a sphere of virtually infinite radius has negligible curvature ($1/R \\approx 0$).
3. Hence, the intercepted portion of the wavefront is a **plane wavefront**.
[/DERIVATION]

[RESULT]
$$\\text{(a) Spherical Wavefront; \\qquad (b) Plane Wavefront; \\qquad (c) Plane Wavefront}$$
[/RESULT]

[TIP]
**Bonus 1-Mark Case Frequently Added in CBSE:**
What is the shape of the wavefront diverging from a **narrow linear slit (line source)** illuminated from behind? Because light spreads radially in planes perpendicular to the line source, the locus equidistant from a straight line is a **coaxial cylindrical wavefront**!
[/TIP]`,
  },

  {
    id: 'xii-10-ex-6',
    classLevel: 'XII',
    chapterNum: 10,
    category: 'Selected NCERT Exercises',
    title:
      'NCERT Exercise 10.3 — Speed of Light in Glass ($n = 1.5$) & Chromatic Dispersion: Why Violet Light Travels Slower Than Red Light in a Glass Prism',
    sourceBadge: 'NCERT Class XII • Board High-Yield',
    pyqTag: 'CBSE Board • 2M/3M Numerical & Conceptual',
    content: `[STATEMENT]
(a) The refractive index of glass is $n = 1.5$. What is the speed of light in glass? (Speed of light in vacuum is $c = 3.0 \\times 10^8\\text{ m s}^{-1}$.)
(b) Is the speed of light in glass independent of the colour of light? If not, which of the two colours — **red** and **violet** — travels slower in a glass prism? Justify using Cauchy’s dispersion relation.
[/STATEMENT]

[DERIVATION]
**Part (a): Speed of Light ($v$) in Glass of Refractive Index $n = 1.5$:**
By definition of absolute refractive index $n = \\frac{c}{v}$:
$$v = \\frac{c}{n} = \\frac{3.0 \\times 10^8\\text{ m s}^{-1}}{1.5} = 2.0 \\times 10^8\\text{ m s}^{-1}$$

---

**Part (b): Dependence on Colour (Wavelength) & Comparison of Red vs. Violet in Glass:**
1. **Is the Speed in Glass Independent of Colour?**
   **No.** Unlike free space (vacuum), where all colours travel at the exact same speed $c$, glass is a **dispersive medium** in which the refractive index $n(\\lambda)$—and therefore the wave speed $v(\\lambda) = \\frac{c}{n(\\lambda)}$—depends on the wavelength (colour) of light.
2. **Comparison of Violet ($\\lambda_V \\approx 400\\text{ nm}$) and Red ($\\lambda_R \\approx 700\\text{ nm}$) via Cauchy’s Relation:**
   According to Cauchy’s dispersion formula, the refractive index of glass increases as wavelength decreases ($n = A + \\frac{B}{\\lambda^2}$):
   $$\\lambda_V < \\lambda_R \\implies n_V > n_R$$
3. **Which Colour Travels Slower in Glass?**
   Since wave speed in the medium is inversely proportional to refractive index ($v = \\frac{c}{n}$):
   $$n_V > n_R \\implies \\frac{c}{n_V} < \\frac{c}{n_R} \\implies v_V < v_R$$
   Therefore, **violet light travels slower than red light** in a glass prism (and consequently suffers a larger angle of deviation $\\delta_V > \\delta_R$ according to $\\delta = (n - 1)A$).
[/DERIVATION]

[RESULT]
$$\\text{(a) } v = \\frac{c}{n} = 2.0 \\times 10^8\\text{ m s}^{-1}; \\qquad \\text{(b) No; since } n_V > n_R, \\text{ Violet travels slower than Red in glass } (v_V < v_R)$$
[/RESULT]

[TIP]
**Complete Order of Quantities for Violet ($V$) vs. Red ($R$) Inside Glass:**
- Wavelength: $\\lambda_V < \\lambda_R$
- Refractive index: $n_V > n_R$
- Speed in glass: $v_V < v_R$
- Angle of deviation in prism: $\\delta_V > \\delta_R$
- Critical angle for TIR ($\\sin i_c = 1/n$): $(i_c)_V < (i_c)_R$
[/TIP]`,
  },

  {
    id: 'xii-10-ex-7',
    classLevel: 'XII',
    chapterNum: 10,
    category: 'Selected NCERT Exercises',
    title:
      'NCERT Exercise 10.5 — Intensity at a Point in Young’s Double-Slit Experiment Where Path Difference is $\\lambda$ vs. $\\lambda / 3$ ($I = K \\cos^2(\\Delta\\phi / 2) = K / 4$)',
    sourceBadge: 'NCERT Class XII • Board High-Yield',
    pyqTag: 'CBSE Board • 3M Sure-Shot (Repeated 8×)',
    content: `[STATEMENT]
In Young’s double-slit experiment using monochromatic light of wavelength $\\lambda$, the intensity of light at a point on the screen where path difference is $\\lambda$ is $K$ units. What is the intensity of light at a point where path difference is $\\lambda / 3$?
[/STATEMENT]

[DERIVATION]
**1. Resultant Intensity Formula for Two Identical Coherent Slits ($I_1 = I_2 = I_0$):**
When two coherent waves each of intensity $I_0$ superpose with phase difference $\\Delta\\phi = \\frac{2\\pi}{\\lambda}\\Delta x$, the resultant intensity at that point on the screen is:
$$I(\\Delta\\phi) = I_0 + I_0 + 2\\sqrt{I_0 I_0}\\cos(\\Delta\\phi) = 2 I_0 (1 + \\cos\\Delta\\phi) = 4 I_0 \\cos^2\\!\\left(\\frac{\\Delta\\phi}{2}\\right)$$

**2. Evaluating $4 I_0$ Using the First Condition ($\\Delta x_1 = \\lambda \\implies I_1 = K$):**
- For path difference $\\Delta x_1 = \\lambda$, the corresponding phase difference is:
  $$\\Delta\\phi_1 = \\frac{2\\pi}{\\lambda} \\times \\lambda = 2\\pi\\text{ rad}$$
- Substituting $\\Delta\\phi_1 = 2\\pi$ into the intensity formula:
  $$I_1 = 4 I_0 \\cos^2\\!\\left(\\frac{2\\pi}{2}\\right) = 4 I_0 \\cos^2(\\pi) = 4 I_0 (-1)^2 = 4 I_0$$
  Since $I_1 = K$ units is given, the maximum fringe intensity is:
  $$4 I_0 = K \\quad \\text{--- (1)}$$

**3. Calculating Intensity at Path Difference $\\Delta x_2 = \\frac{\\lambda}{3}$:**
- Phase difference corresponding to path difference $\\Delta x_2 = \\frac{\\lambda}{3}$:
  $$\\Delta\\phi_2 = \\frac{2\\pi}{\\lambda} \\times \\left(\\frac{\\lambda}{3}\\right) = \\frac{2\\pi}{3}\\text{ rad} = 120^{\\circ}$$
- Substituting $\\Delta\\phi_2 = \\frac{2\\pi}{3}$ and $4 I_0 = K$ into the resultant intensity formula:
  $$I_2 = 4 I_0 \\cos^2\\!\\left(\\frac{\\Delta\\phi_2}{2}\\right) = K \\cos^2\\!\\left(\\frac{\\pi}{3}\\right) = K \\cos^2(60^{\\circ})$$
  Since $\\cos 60^{\\circ} = \\frac{1}{2}$:
  $$I_2 = K \\left(\\frac{1}{2}\\right)^2 = \\frac{K}{4}\\text{ units}$$
[/DERIVATION]

[RESULT]
$$\\text{For } \\Delta x = \\frac{\\lambda}{3}: \\quad \\Delta\\phi = \\frac{2\\pi}{3}\\text{ rad}, \\qquad I = K \\cos^2\\!\\left(\\frac{\\pi}{3}\\right) = \\frac{K}{4}\\text{ units}$$
[/RESULT]

[TIP]
**Quick CBSE Reference Table for Fractional Path Differences (When $I_{\\max} = 4I_0 = K$):**
- $\\Delta x = \\lambda \\implies \\Delta\\phi = 2\\pi \\implies I = K$
- $\\Delta x = \\frac{\\lambda}{6} \\implies \\Delta\\phi = \\frac{\\pi}{3} \\implies I = K\\cos^2(30^{\\circ}) = \\frac{3K}{4}$
- $\\Delta x = \\frac{\\lambda}{4} \\implies \\Delta\\phi = \\frac{\\pi}{2} \\implies I = K\\cos^2(45^{\\circ}) = \\frac{K}{2}$
- $\\Delta x = \\frac{\\lambda}{3} \\implies \\Delta\\phi = \\frac{2\\pi}{3} \\implies I = K\\cos^2(60^{\\circ}) = \\frac{K}{4}$
- $\\Delta x = \\frac{\\lambda}{2} \\implies \\Delta\\phi = \\pi \\implies I = K\\cos^2(90^{\\circ}) = 0$
[/TIP]`,
  },

  /* ------------------------------------------------------------------------
     CHAPTER 11: DUAL NATURE OF RADIATION AND MATTER (3 ADDITIONAL EXERCISES)
     ------------------------------------------------------------------------ */
  {
    id: 'xii-11-ex-5',
    classLevel: 'XII',
    chapterNum: 11,
    category: 'Selected NCERT Exercises',
    title:
      'NCERT Exercise 11.3 — Maximum Kinetic Energy ($K_{\\max} = e V_0$) and Maximum Speed of Emitted Photoelectrons from Cut-Off Voltage',
    sourceBadge: 'NCERT Class XII • Board High-Yield',
    pyqTag: 'CBSE Board • 2M Numerical',
    content: `[STATEMENT]
The photoelectric cut-off (stopping) voltage in a certain experiment is $V_0 = 1.5\\text{ V}$. What is the maximum kinetic energy $K_{\\max}$ (in both $\\text{eV}$ and $\\text{J}$) and the maximum speed $v_{\\max}$ of the photoelectrons emitted?
[/STATEMENT]

[DERIVATION]
**1. Relation Between Cut-Off (Stopping) Potential ($V_0$) and Maximum Kinetic Energy ($K_{\\max}$):**
The stopping potential $V_0$ is the minimum retarding potential applied to the collector plate that just stops even the fastest-moving photoelectrons (of charge $-e$ and maximum kinetic energy $K_{\\max}$) from reaching the collector. By work-energy theorem:
$$K_{\\max} = e V_0$$

**2. Numerical Evaluation in Electron-Volts ($\\text{eV}$) and Joules ($\\text{J}$):**
- **In electron-volts ($\\text{eV}$):**
  Since $1\\text{ eV}$ is the energy gained or lost by an electron across a potential difference of $1\\text{ V}$:
  $$K_{\\max} = e (1.5\\text{ V}) = 1.5\\text{ eV}$$
- **In SI units (Joules, $\\text{J}$):**
  Substituting $e = 1.6 \\times 10^{-19}\\text{ C}$:
  $$K_{\\max} = (1.6 \\times 10^{-19}\\text{ C}) \\times (1.5\\text{ V}) = 2.4 \\times 10^{-19}\\text{ J}$$

**3. Maximum Speed ($v_{\\max}$) of the Emitted Photoelectrons:**
Using $K_{\\max} = \\frac{1}{2} m_e v_{\\max}^2$ with $m_e = 9.1 \\times 10^{-31}\\text{ kg}$:
$$v_{\\max} = \\sqrt{\\frac{2 K_{\\max}}{m_e}} = \\sqrt{\\frac{2 \\times 2.4 \\times 10^{-19}\\text{ J}}{9.1 \\times 10^{-31}\\text{ kg}}} = \\sqrt{0.5275 \\times 10^{12}} \\approx 7.26 \\times 10^5\\text{ m s}^{-1}$$
[/DERIVATION]

[RESULT]
$$K_{\\max} = e V_0 = 1.5\\text{ eV} = 2.4 \\times 10^{-19}\\text{ J}; \\qquad v_{\\max} = \\sqrt{\\frac{2 e V_0}{m_e}} \\approx 7.26 \\times 10^5\\text{ m s}^{-1}$$
[/RESULT]

[TIP]
**Do All Emitted Photoelectrons Have Kinetic Energy Equal to $2.4 \\times 10^{-19}\\text{ J}$?**
**No!** $K_{\\max} = eV_0$ is the kinetic energy of only the **most energetic** photoelectrons ejected from the **topmost surface layer** without suffering any internal collisions. Electrons deeper inside the metal lose part of their kinetic energy in collisions before escaping, so emitted photoelectrons have a continuous distribution of kinetic energies ranging from $0$ up to $K_{\\max}$.
[/TIP]`,
  },

  {
    id: 'xii-11-ex-6',
    classLevel: 'XII',
    chapterNum: 11,
    category: 'Selected NCERT Exercises',
    title:
      'NCERT Exercise 11.7 — Energy per Photon & Rate of Photon Emission ($N/t = P \\lambda / hc$) from a $100\\text{ W}$ Monochromatic Sodium Lamp',
    sourceBadge: 'NCERT Class XII • Board High-Yield',
    pyqTag: 'CBSE Board • 3M Numerical (Repeated 5×)',
    content: `[STATEMENT]
A $P = 100\\text{ W}$ sodium lamp radiates energy uniformly in all directions. The lamp is located at the centre of a large sphere that absorbs all the sodium light which is incident on it. The wavelength of the sodium light is $\\lambda = 589\\text{ nm}$.
(a) What is the energy per photon $E$ associated with the sodium light (in $\\text{J}$ and $\\text{eV}$)?
(b) At what rate ($\\frac{dN}{dt}$) are the photons delivered to the absorbing sphere?
[/STATEMENT]

[DERIVATION]
**Part (a): Energy per Photon ($E$) of Sodium Yellow Light ($\\lambda = 589\\text{ nm} = 5.89 \\times 10^{-7}\\text{ m}$):**
1. **In Joules ($\\text{J}$):**
   Using Planck’s quantum energy relation $E = h\\nu = \\frac{h c}{\\lambda}$ with $h = 6.63 \\times 10^{-34}\\text{ J s}$ and $c = 3.0 \\times 10^8\\text{ m s}^{-1}$:
   $$E = \\frac{h c}{\\lambda} = \\frac{(6.63 \\times 10^{-34}\\text{ J s}) \\times (3.0 \\times 10^8\\text{ m s}^{-1})}{589 \\times 10^{-9}\\text{ m}} = \\frac{1.989 \\times 10^{-25}}{5.89 \\times 10^{-7}} \\approx 3.38 \\times 10^{-19}\\text{ J}$$
2. **In Electron-Volts ($\\text{eV}$):**
   Dividing by $1.6 \\times 10^{-19}\\text{ J eV}^{-1}$:
   $$E(\\text{in eV}) = \\frac{3.38 \\times 10^{-19}\\text{ J}}{1.6 \\times 10^{-19}\\text{ J eV}^{-1}} \\approx 2.11\\text{ eV}$$

---

**Part (b): Rate at Which Photons Are Delivered to the Sphere ($n = \\frac{dN}{dt}$):**
Since the sphere completely encloses the $100\\text{ W}$ lamp and absorbs all radiated light, the total radiant power $P = 100\\text{ J s}^{-1}$ equals the number of photons emitted per second ($n$) multiplied by the energy $E$ of each photon:
$$P = n E = n \\left(\\frac{h c}{\\lambda}\\right) \\implies n = \\frac{P}{E} = \\frac{P \\lambda}{h c}$$
Substituting $P = 100\\text{ W}$ and $E = 3.38 \\times 10^{-19}\\text{ J}$:
$$n = \\frac{100\\text{ J s}^{-1}}{3.38 \\times 10^{-19}\\text{ J/photon}} \\approx 2.96 \\times 10^{20}\\text{ photons s}^{-1} \\approx 3.0 \\times 10^{20}\\text{ photons s}^{-1}$$
[/DERIVATION]

[RESULT]
$$\\text{(a) } E = \\frac{hc}{\\lambda} = 3.38 \\times 10^{-19}\\text{ J} = 2.11\\text{ eV}; \\qquad \\text{(b) Photon Delivery Rate: } n = \\frac{P}{E} = 3.0 \\times 10^{20}\\text{ photons s}^{-1}$$
[/RESULT]

[TIP]
**Independence from the Radius $R$ of the Enclosing Sphere:** Notice that the rate at which photons are delivered to the **entire** enclosing sphere ($3.0 \\times 10^{20}\\text{ photons s}^{-1}$) is completely independent of the sphere’s radius $R$, whereas the **photon flux per unit area** ($\\frac{n}{4\\pi R^2}$) decreases inversely as $1/R^2$.
[/TIP]`,
  },

  {
    id: 'xii-11-ex-7',
    classLevel: 'XII',
    chapterNum: 11,
    category: 'Selected NCERT Exercises',
    title:
      'NCERT Exercise 11.8 — Predicting the Photoelectric Cut-Off (Stopping) Voltage from Incident Frequency and Threshold Frequency ($V_0 = \\frac{h}{e}(\\nu - \\nu_0)$)',
    sourceBadge: 'NCERT Class XII • Board High-Yield',
    pyqTag: 'CBSE Board • 2M/3M Numerical',
    content: `[STATEMENT]
The threshold frequency for a certain metallic surface is $\\nu_0 = 3.3 \\times 10^{14}\\text{ Hz}$. If monochromatic light of frequency $\\nu = 8.2 \\times 10^{14}\\text{ Hz}$ is incident on the metal, predict the cut-off (stopping) voltage $V_0$ for the photoelectric emission. (Take $h = 6.63 \\times 10^{-34}\\text{ J s}$ and $e = 1.6 \\times 10^{-19}\\text{ C}$.)
[/STATEMENT]

[DERIVATION]
**1. Einstein’s Photoelectric Equation in Terms of Frequency ($\\nu$) and Threshold Frequency ($\\nu_0$):**
Since the work function of the metal is $\\phi_0 = h\\nu_0$ and the maximum kinetic energy of emitted photoelectrons is $K_{\\max} = e V_0$, Einstein’s photoelectric equation gives:
$$e V_0 = h\\nu - \\phi_0 = h(\\nu - \\nu_0)$$
Dividing both sides by the electronic charge $e$:
$$V_0 = \\frac{h}{e}(\\nu - \\nu_0)$$

**2. Numerical Substitution:**
Given $\\nu = 8.2 \\times 10^{14}\\text{ Hz}$, $\\nu_0 = 3.3 \\times 10^{14}\\text{ Hz}$ (since $\\nu > \\nu_0$, photoelectric emission occurs), $h = 6.63 \\times 10^{-34}\\text{ J s}$, and $e = 1.6 \\times 10^{-19}\\text{ C}$:
- Frequency excess above threshold:
  $$\\nu - \\nu_0 = (8.2 - 3.3) \\times 10^{14}\\text{ Hz} = 4.9 \\times 10^{14}\\text{ Hz}$$
- Cut-off (stopping) voltage ($V_0$):
  $$V_0 = \\frac{(6.63 \\times 10^{-34}\\text{ J s}) \\times (4.9 \\times 10^{14}\\text{ s}^{-1})}{1.6 \\times 10^{-19}\\text{ C}}$$
  $$V_0 = \\frac{3.2487 \\times 10^{-19}\\text{ J}}{1.6 \\times 10^{-19}\\text{ C}} \\approx 2.03\\text{ V}$$
[/DERIVATION]

[RESULT]
$$V_0 = \\frac{h}{e}(\\nu - \\nu_0) = \\frac{6.63 \\times 10^{-34} \\times 4.9 \\times 10^{14}}{1.6 \\times 10^{-19}} \\approx 2.03\\text{ V}$$
[/RESULT]

[TIP]
**Universal Slope of the $V_0$ vs. $\\nu$ Graph (Millikan’s Determination of $h/e$):**
In $V_0 = \\left(\\frac{h}{e}\\right)\\nu - \\frac{\\phi_0}{e}$, the slope of the stopping-potential vs. frequency graph is $\\frac{\\Delta V_0}{\\Delta \\nu} = \\frac{h}{e} \\approx 4.14 \\times 10^{-15}\\text{ V s}$, which is a **universal constant independent of the nature of the emitter metal**!
[/TIP]`,
  },

  /* ------------------------------------------------------------------------
     CHAPTER 12: ATOMS (3 ADDITIONAL NCERT EXERCISES)
     ------------------------------------------------------------------------ */
  {
    id: 'xii-12-ex-5',
    classLevel: 'XII',
    chapterNum: 12,
    category: 'Selected NCERT Exercises',
    title:
      'NCERT Exercise 12.1 & 12.2 — Comprehensive Comparison of Thomson’s "Plum-Pudding" Model and Rutherford’s Nuclear Model of the Atom',
    sourceBadge: 'NCERT Class XII • Board High-Yield',
    pyqTag: 'CBSE Board • 2M/3M Conceptual',
    content: `[STATEMENT]
Choose the correct alternative from the clues given at the end of each statement and justify physically:
(a) The size of the atom in Thomson’s model is *[much greater than / no different from / much less than]* the atomic size in Rutherford’s model.
(b) In the ground state of *[Thomson’s model / Rutherford’s model]*, the electrons are in stable equilibrium, while in *[Thomson’s model / Rutherford’s model]* the electrons always experience a net force.
(c) A classical atom based on *[Thomson’s model / Rutherford’s model]* is doomed to collapse.
(d) An atom has a nearly continuous mass distribution in a *[Thomson’s model / Rutherford’s model]*, but has a highly non-uniform mass distribution in *[Thomson’s model / Rutherford’s model]*.
(e) The positively charged part of the atom possesses most of the mass in *[Rutherford’s model / both the models]*.
(f) Suppose you are given a chance to repeat the alpha-particle scattering experiment using a thin sheet of solid hydrogen in place of gold foil (hydrogen is a solid at temperatures below $14\\text{ K}$). What results do you expect?
[/STATEMENT]

[DERIVATION]
**Systematic Physical Comparison (NCERT Exercises 12.1 & 12.2):**

1. **(a) Atomic Size ($R \\sim 10^{-10}\\text{ m}$):**
   **No different from.** Both Thomson’s model (positive sphere of radius $\\sim 10^{-10}\\text{ m}$) and Rutherford’s model (electrons orbiting at radius $\\sim 10^{-10}\\text{ m}$ around a tiny nucleus of radius $\\sim 10^{-15}\\text{ m}$) assign the **same overall atomic radius** ($\\sim 1\\text{ \\AA}$).

2. **(b) Equilibrium vs. Net Centripetal Force on Electrons:**
   In the ground state of **Thomson’s model**, electrons embedded inside the uniform positive sphere sit at points where outward repulsion cancels inward attraction (**stable static equilibrium**, $\\vec{F}_{\\text{net}} = \\vec{0}$). In **Rutherford’s model**, orbiting electrons are continuously pulled toward the central nucleus by Coulomb attraction, so they **always experience a non-zero net centripetal force**.

3. **(c) Classical Electromagnetic Collapse:**
   A classical atom based on **Rutherford’s model** is doomed to collapse because a revolving electron is continuously accelerated ($a_c = v^2 / r$) and, by classical Maxwellian electrodynamics, must radiate electromagnetic energy continuously and spiral into the nucleus within $\\sim 10^{-8}\\text{ s}$.

4. **(d) Mass Distribution Inside the Atom:**
   An atom has a nearly continuous, uniform mass distribution in **Thomson’s model**, but has a **highly non-uniform** mass distribution in **Rutherford’s model** (where $>99.97\\%$ of the mass is concentrated inside a tiny nucleus occupying only $10^{-15}$ of the atomic volume).

5. **(e) Mass of the Positively Charged Part:**
   In **both the models**, since electrons are roughly $1836$ times lighter than a single proton, the positively charged part of the atom carries almost the entire mass of the atom.

6. **(f) Alpha-Particle Scattering by a Solid Hydrogen Foil ($m_p < m_\\alpha$):**
   An $\\alpha$-particle ($m_\\alpha = 4\\text{ u}$) is **four times heavier** than a hydrogen nucleus (proton, $m_p = 1\\text{ u}$). By elastic collision mechanics, when a heavy projectile ($m_\\alpha > m_p$) strikes a lighter stationary target, the projectile **cannot bounce backward** (maximum scattering angle $\\theta_{\\max} = \\sin^{-1}(m_p / m_\\alpha) \\approx 14.5^{\\circ}$). Hence, **no large-angle or backward scattering ($\\theta > 90^{\\circ}$) of $\\alpha$-particles would be observed** with a solid hydrogen target!
[/DERIVATION]

[RESULT]
$$\\text{(a) No different from; (b) Thomson’s / Rutherford’s; (c) Rutherford’s; (d) Thomson’s / Rutherford’s; (e) Both models; (f) No back-scattering } (m_\\alpha = 4m_p)$$
[/RESULT]

[TIP]
**Why Did Geiger and Marsden Choose Gold ($Z = 79, A = 197$) Foil?**
1. **High Malleability:** Gold can be beaten into an ultra-thin foil ($\\sim 2.1 \\times 10^{-7}\\text{ m}$ thick) so $\\alpha$-particles suffer only a **single** nuclear encounter.
2. **Heavy High-$Z$ Nucleus ($M_{\\text{Au}} \\gg m_\\alpha$):** Ensures the target nucleus remains virtually stationary during collision and exerts an intense Coulomb repulsion ($F \\propto Z e^2$) capable of deflecting $\\alpha$-particles through $180^{\\circ}$.
[/TIP]`,
  },

  {
    id: 'xii-12-ex-6',
    classLevel: 'XII',
    chapterNum: 12,
    category: 'Selected NCERT Exercises',
    title:
      'NCERT Exercise 12.8 — Radii of the $n = 2$ and $n = 3$ Stationary Bohr Orbits in Atomic Hydrogen ($r_n = n^2 r_1$)',
    sourceBadge: 'NCERT Class XII • Board High-Yield',
    pyqTag: 'CBSE Board • 2M Numerical',
    content: `[STATEMENT]
The radius of the innermost electron orbit ($n = 1$) of a hydrogen atom is $r_1 = 5.3 \\times 10^{-11}\\text{ m}$. What are the radii of the $n = 2$ (first excited) and $n = 3$ (second excited) orbits?
[/STATEMENT]

[DERIVATION]
**1. Bohr Orbit Radius Quantization Law ($r_n \\propto n^2$):**
In Bohr’s model of the hydrogen atom ($Z = 1$), combining Coulomb centripetal force $\\frac{e^2}{4\\pi\\varepsilon_0 r_n^2} = \\frac{m v_n^2}{r_n}$ with angular momentum quantization $m v_n r_n = \\frac{n h}{2\\pi}$ gives the radius of the $n^{\\text{th}}$ stationary orbit:
$$r_n = \\left(\\frac{\\varepsilon_0 h^2}{\\pi m e^2}\\right) n^2 = n^2 r_1$$
where $r_1 = a_0 = 5.3 \\times 10^{-11}\\text{ m}$ is the Bohr radius of the innermost ($n = 1$) orbit.

**2. Radius of the $n = 2$ Orbit ($r_2$):**
Substituting $n = 2$:
$$r_2 = (2)^2 r_1 = 4 \\times (5.3 \\times 10^{-11}\\text{ m}) = 2.12 \\times 10^{-10}\\text{ m} = 2.12\\text{ \\AA}$$

**3. Radius of the $n = 3$ Orbit ($r_3$):**
Substituting $n = 3$:
$$r_3 = (3)^2 r_1 = 9 \\times (5.3 \\times 10^{-11}\\text{ m}) = 4.77 \\times 10^{-10}\\text{ m} = 4.77\\text{ \\AA}$$
[/DERIVATION]

[RESULT]
$$r_n = n^2 r_1 \\implies r_2 = 4 r_1 = 2.12 \\times 10^{-10}\\text{ m}, \\qquad r_3 = 9 r_1 = 4.77 \\times 10^{-10}\\text{ m}$$
[/RESULT]

[TIP]
**First Excited State vs. $n = 1$ (Board Exam Terminology Trap):**
- Ground state $\\implies n = 1$ ($r_1 = a_0$)
- **First excited state** $\\implies n = 2$ ($r_2 = 4 a_0$)
- **Second excited state** $\\implies n = 3$ ($r_3 = 9 a_0$)
If a question asks for the ratio of radii of the *first* and *second* excited states of hydrogen, the answer is $2^2 : 3^2 = 4 : 9$ (not $1 : 4$!).
[/TIP]`,
  },

  {
    id: 'xii-12-ex-7',
    classLevel: 'XII',
    chapterNum: 12,
    category: 'Selected NCERT Exercises',
    title:
      'NCERT Exercise 12.10 — Quantum Number Characterising Earth’s Orbital Revolution Around the Sun ($n = \\frac{2\\pi M v R}{h} \\approx 2.6 \\times 10^{74}$)',
    sourceBadge: 'NCERT Class XII • Board High-Yield',
    pyqTag: 'CBSE Board • 2M/3M Numerical',
    content: `[STATEMENT]
In accordance with Bohr’s model, find the principal quantum number $n$ that characterises the Earth’s revolution around the Sun in an orbit of radius $R = 1.5 \\times 10^{11}\\text{ m}$ with orbital speed $v = 3 \\times 10^4\\text{ m s}^{-1}$. (Mass of the Earth $M = 6.0 \\times 10^{24}\\text{ kg}$.) Explain why quantum discreteness is never observed in planetary motion.
[/STATEMENT]

[DERIVATION]
**1. Bohr’s Angular Momentum Quantization Postulate:**
According to Bohr’s second postulate, the orbital angular momentum $L = M v R$ of any revolving body in the $n^{\\text{th}}$ stationary orbit is an integral multiple of $\\frac{h}{2\\pi}$:
$$L = M v R = \\frac{n h}{2\\pi} \\implies n = \\frac{2\\pi M v R}{h}$$

**2. Numerical Substitution for Earth’s Orbit:**
Given $M = 6.0 \\times 10^{24}\\text{ kg}$, $v = 3.0 \\times 10^4\\text{ m s}^{-1}$, $R = 1.5 \\times 10^{11}\\text{ m}$, and Planck’s constant $h = 6.63 \\times 10^{-34}\\text{ J s}$:
- Orbital angular momentum of the Earth ($L$):
  $$L = M v R = (6.0 \\times 10^{24}\\text{ kg}) \\times (3.0 \\times 10^4\\text{ m s}^{-1}) \\times (1.5 \\times 10^{11}\\text{ m}) = 2.7 \\times 10^{40}\\text{ kg m}^2\\text{ s}^{-1}$$
- Corresponding principal quantum number ($n$):
  $$n = \\frac{2\\pi L}{h} = \\frac{2 \\times 3.1416 \\times (2.7 \\times 10^{40}\\text{ J s})}{6.63 \\times 10^{-34}\\text{ J s}} \\approx 2.56 \\times 10^{74} \\approx 2.6 \\times 10^{74}$$

**3. Physical Interpretation (Bohr’s Correspondence Principle):**
Because the quantum number $n \\approx 2.6 \\times 10^{74}$ is astronomically large, the fractional separation between two adjacent quantized orbits ($\\frac{\\Delta R}{R} \\approx \\frac{2}{n} \\sim 10^{-74}$) is unimaginably small. Therefore, the quantized energy and radius levels merge into a **classical continuum**, and classical Newtonian mechanics holds to perfection for macroscopic planetary orbits.
[/DERIVATION]

[RESULT]
$$L = M v R = 2.7 \\times 10^{40}\\text{ J s}; \\qquad n = \\frac{2\\pi M v R}{h} \\approx 2.6 \\times 10^{74}$$
[/RESULT]

[TIP]
**Bohr’s Correspondence Principle:** In the limit of very large quantum numbers ($n \\to \\infty$), quantum predictions smoothly reduce to classical physics because the step size $\\hbar = h / 2\\pi \\approx 1.05 \\times 10^{-34}\\text{ J s}$ is negligible compared to macroscopic angular momenta ($L \\sim 10^{40}\\text{ J s}$).
[/TIP]`,
  },

  /* ------------------------------------------------------------------------
     CHAPTER 13: NUCLEI (2 ADDITIONAL NCERT EXERCISES)
     ------------------------------------------------------------------------ */
  {
    id: 'xii-13-ex-5',
    classLevel: 'XII',
    chapterNum: 13,
    category: 'Selected NCERT Exercises',
    title:
      'NCERT Exercise 13.4 — Mass Defect, Total Binding Energy ($E_b$), and Binding Energy per Nucleon ($E_{bn}$) of $^{56}_{26}\\text{Fe}$ and $^{209}_{83}\\text{Bi}$',
    sourceBadge: 'NCERT Class XII • Board High-Yield',
    pyqTag: 'CBSE Board • 3M/5M Numerical (Repeated 6×)',
    content: `[STATEMENT]
Obtain the total binding energy ($E_b$) and binding energy per nucleon ($E_{bn}$) of the nuclei $^{56}_{26}\\text{Fe}$ and $^{209}_{83}\\text{Bi}$ in units of $\\text{MeV}$ from the following data:
- $m_{\\text{H}} = m_p = 1.007825\\text{ u}$, $m_n = 1.008665\\text{ u}$
- $m\\!\\left(^{56}_{26}\\text{Fe}\\right) = 55.934939\\text{ u}$
- $m\\!\\left(^{209}_{83}\\text{Bi}\\right) = 208.980388\\text{ u}$
- $1\\text{ u} = 931.5\\text{ MeV}/c^2$

Which of the two nuclei has greater nuclear stability and why?
[/STATEMENT]

[DERIVATION]
**Part (A): Binding Energy of Iron Nucleus $^{56}_{26}\\text{Fe}$ ($Z = 26$ protons, $N = 56 - 26 = 30$ neutrons):**
1. **Total Mass of Constituent Nucleons:**
   $$M_{\\text{constituents}} = 26 m_p + 30 m_n = 26(1.007825\\text{ u}) + 30(1.008665\\text{ u})$$
   $$M_{\\text{constituents}} = 26.203450\\text{ u} + 30.259950\\text{ u} = 56.463400\\text{ u}$$
2. **Mass Defect ($\\Delta M$) of $^{56}_{26}\\text{Fe}$:**
   $$\\Delta M(\\text{Fe}) = 56.463400\\text{ u} - 55.934939\\text{ u} = 0.528461\\text{ u}$$
3. **Total Binding Energy ($E_b$) and Binding Energy per Nucleon ($E_{bn}$):**
   $$E_b(\\text{Fe}) = \\Delta M(\\text{Fe}) \\times 931.5\\text{ MeV/u} = 0.528461 \\times 931.5 \\approx 492.26\\text{ MeV}$$
   $$E_{bn}(\\text{Fe}) = \\frac{E_b(\\text{Fe})}{A} = \\frac{492.26\\text{ MeV}}{56} \\approx 8.79\\text{ MeV/nucleon}$$

---

**Part (B): Binding Energy of Bismuth Nucleus $^{209}_{83}\\text{Bi}$ ($Z = 83$ protons, $N = 209 - 83 = 126$ neutrons):**
1. **Total Mass of Constituent Nucleons:**
   $$M_{\\text{constituents}} = 83 m_p + 126 m_n = 83(1.007825\\text{ u}) + 126(1.008665\\text{ u})$$
   $$M_{\\text{constituents}} = 83.649475\\text{ u} + 127.091790\\text{ u} = 210.741265\\text{ u}$$
2. **Mass Defect ($\\Delta M$) of $^{209}_{83}\\text{Bi}$:**
   $$\\Delta M(\\text{Bi}) = 210.741265\\text{ u} - 208.980388\\text{ u} = 1.760877\\text{ u}$$
3. **Total Binding Energy ($E_b$) and Binding Energy per Nucleon ($E_{bn}$):**
   $$E_b(\\text{Bi}) = 1.760877 \\times 931.5\\text{ MeV} \\approx 1640.26\\text{ MeV}$$
   $$E_{bn}(\\text{Bi}) = \\frac{E_b(\\text{Bi})}{A} = \\frac{1640.26\\text{ MeV}}{209} \\approx 7.85\\text{ MeV/nucleon}$$

---

**Part (C): Comparison of Nuclear Stability:**
Although $^{209}_{83}\\text{Bi}$ has a larger *total* binding energy ($1640.26\\text{ MeV} > 492.26\\text{ MeV}$), nuclear stability is governed by the **binding energy per nucleon ($E_{bn}$)**. Since $E_{bn}(^{56}_{26}\\text{Fe}) = 8.79\\text{ MeV} > E_{bn}(^{209}_{83}\\text{Bi}) = 7.85\\text{ MeV}$, **$^{56}_{26}\\text{Fe}$ is much more tightly bound and stable** (reduced long-range proton-proton Coulomb repulsion compared to heavy Bismuth).
[/DERIVATION]

[RESULT]
$$^{56}_{26}\\text{Fe}: \\Delta M = 0.5285\\text{ u}, \\; E_b = 492.26\\text{ MeV}, \\; E_{bn} = 8.79\\text{ MeV}; \\qquad {}^{209}_{83}\\text{Bi}: \\Delta M = 1.7609\\text{ u}, \\; E_b = 1640.26\\text{ MeV}, \\; E_{bn} = 7.85\\text{ MeV}$$
[/RESULT]

[TIP]
**Never Judge Stability by Total Binding Energy $E_b$ Alone!**
A heavy nucleus like $^{209}_{83}\\text{Bi}$ or $^{238}_{92}\\text{U}$ always has a huge total $E_b$ simply because it contains over $200$ nucleons, yet it is less stable than $^{56}_{26}\\text{Fe}$ because **stability depends strictly on $E_{bn} = E_b / A$**!
[/TIP]`,
  },

  {
    id: 'xii-13-ex-6',
    classLevel: 'XII',
    chapterNum: 13,
    category: 'Selected NCERT Exercises',
    title:
      'NCERT Exercise 13.7 (Rationalised) — Total Energy Released in the Complete Nuclear Fission of $1\\text{ kg}$ of $^{235}_{92}\\text{U}$ ($E \\approx 8.2 \\times 10^{13}\\text{ J}$)',
    sourceBadge: 'NCERT Class XII • Board High-Yield',
    pyqTag: 'CBSE Board • 3M Numerical (Repeated 5×)',
    content: `[STATEMENT]
How long can an electric lamp of $100\\text{ W}$ be kept glowing by fusion/fission energy? Specifically, calculate the total energy released (in $\\text{MeV}$ and in $\\text{Joules}$) by the complete nuclear fission of $m = 1.0\\text{ kg}$ of $^{235}_{92}\\text{U}$, assuming that each fission of a $^{235}_{92}\\text{U}$ nucleus releases $Q = 200\\text{ MeV}$ of energy. Compare this with the chemical combustion of $1\\text{ kg}$ of coal ($\\sim 3 \\times 10^7\\text{ J}$).
[/STATEMENT]

[DERIVATION]
**1. Number of $^{235}_{92}\\text{U}$ Nuclei ($N$) in $m = 1.0\\text{ kg} = 1000\\text{ g}$ of Uranium-235:**
One gram-mole ($M_0 = 235\\text{ g}$) of $^{235}_{92}\\text{U}$ contains Avogadro’s number $N_A = 6.023 \\times 10^{23}$ atoms (nuclei). Therefore, the number of fissionable nuclei in $m = 1000\\text{ g}$ is:
$$N = \\frac{m}{M_0} N_A = \\frac{1000\\text{ g}}{235\\text{ g mol}^{-1}} \\times (6.023 \\times 10^{23}\\text{ mol}^{-1}) \\approx 2.563 \\times 10^{24}\\text{ nuclei}$$

**2. Total Energy Released ($E_{\\text{total}}$) in $\\text{MeV}$:**
Since each fission event releases $Q = 200\\text{ MeV}$:
$$E_{\\text{total}}(\\text{MeV}) = N \\times Q = (2.563 \\times 10^{24}) \\times (200\\text{ MeV}) = 5.126 \\times 10^{26}\\text{ MeV}$$

**3. Conversion to SI Units (Joules, $\\text{J}$):**
Using $1\\text{ MeV} = 1.6 \\times 10^{-13}\\text{ J}$:
$$E_{\\text{total}}(\\text{J}) = (5.126 \\times 10^{26}\\text{ MeV}) \\times (1.6 \\times 10^{-13}\\text{ J MeV}^{-1}) \\approx 8.20 \\times 10^{13}\\text{ J}$$
*(If all this energy powers a $P = 100\\text{ W}$ bulb, the operating time is $t = \\frac{E}{P} = \\frac{8.20 \\times 10^{13}\\text{ J}}{100\\text{ J s}^{-1}} = 8.20 \\times 10^{11}\\text{ s} \\approx 26,000\\text{ years}$!)*

**4. Comparison with Chemical Combustion of $1\\text{ kg}$ of Coal ($E_{\\text{coal}} \\approx 3 \\times 10^7\\text{ J}$):**
$$\\frac{E_{\\text{fission}}}{E_{\\text{coal}}} = \\frac{8.20 \\times 10^{13}\\text{ J}}{3.0 \\times 10^7\\text{ J}} \\approx 2.7 \\times 10^6$$
Thus, fission of $1\\text{ kg}$ of $^{235}_{92}\\text{U}$ releases nearly **$3$ million times** more energy than burning $1\\text{ kg}$ of coal!
[/DERIVATION]

[RESULT]
$$N = 2.563 \\times 10^{24}\\text{ nuclei}; \\qquad E_{\\text{total}} = 5.13 \\times 10^{26}\\text{ MeV} = 8.20 \\times 10^{13}\\text{ J} \\quad (\\approx 26,000\\text{ years for a } 100\\text{ W lamp})$$
[/RESULT]

[TIP]
**Fractional Mass Converted Into Energy in Nuclear Fission:**
Since $Q = 200\\text{ MeV}$ out of a rest mass energy of $235 \\times 931.5\\text{ MeV} \\approx 2.19 \\times 10^5\\text{ MeV}$, the fractional mass converted into energy in nuclear fission is $\\frac{\\Delta m}{m} \\approx \\frac{200}{219000} \\approx 0.091\\% \\approx 0.1\\%$ (so $1\\text{ kg}$ of $^{235}\\text{U}$ loses about $0.91\\text{ g}$ of rest mass as energy $\\Delta m c^2 = 8.2 \\times 10^{13}\\text{ J}$).
[/TIP]`,
  },

  /* ------------------------------------------------------------------------
     CHAPTER 14: SEMICONDUCTOR ELECTRONICS (2 ADDITIONAL NCERT EXERCISES)
     ------------------------------------------------------------------------ */
  {
    id: 'xii-14-ex-5',
    classLevel: 'XII',
    chapterNum: 14,
    category: 'Selected NCERT Exercises',
    title:
      'NCERT Exercise 14.3 — Ratio of Hole Concentration to Conduction Electron Concentration ($n_h / n_e$) in Intrinsic, $n$-Type, and $p$-Type Semiconductors',
    sourceBadge: 'NCERT Class XII • Board High-Yield',
    pyqTag: 'CBSE Board • 2M/3M Conceptual',
    content: `[STATEMENT]
What is the ratio of the number density of holes ($n_h$) to the number density of conduction electrons ($n_e$) in:
(a) an **intrinsic** semiconductor,
(b) an **$n$-type** extrinsic semiconductor, and
(c) a **$p$-type** extrinsic semiconductor?
Also state whether the crystal as a whole is electrically positive, negative, or neutral in each case.
[/STATEMENT]

[DERIVATION]
**1. Universal Thermal Equilibrium Relation (Mass-Action Law):**
In any semiconductor in thermal equilibrium at temperature $T$, the product of conduction electron density $n_e$ and valence hole density $n_h$ is constant and equals the square of the intrinsic carrier concentration $n_i$:
$$n_e n_h = n_i^2$$

---

**2. Carrier Ratio ($\\frac{n_h}{n_e}$) Across the Three Semiconductor Types:**
- **(a) Intrinsic (Pure) Semiconductor ($\\text{Si}$ or $\\text{Ge}$):**
  Every thermally broken covalent bond generates one conduction electron and one hole simultaneously, so $n_e = n_h = n_i$:
  $$\\frac{n_h}{n_e} = 1$$
- **(b) $n$-Type Extrinsic Semiconductor (Doped with Pentavalent Donors $\\text{P}, \\text{As}, \\text{Sb}$):**
  Donor atoms supply a large excess of conduction electrons ($n_e \\approx N_d \\gg n_i$), while enhanced recombination suppresses holes ($n_h = n_i^2 / N_d \\ll n_i$), so $n_e \\gg n_h$:
  $$\\frac{n_h}{n_e} \\ll 1 \\quad (\\text{less than } 1)$$
- **(c) $p$-Type Extrinsic Semiconductor (Doped with Trivalent Acceptors $\\text{B}, \\text{Al}, \\text{In}, \\text{Ga}$):**
  Acceptor atoms create a large excess of holes in the valence band ($n_h \\approx N_a \\gg n_i$), while conduction electrons are suppressed ($n_e = n_i^2 / N_a \\ll n_i$), so $n_h \\gg n_e$:
  $$\\frac{n_h}{n_e} \\gg 1 \\quad (\\text{greater than } 1)$$

---

**3. Overall Electrical Neutrality of All Three Crystals:**
All three crystals—intrinsic, $n$-type, and $p$-type—are **strictly electrically neutral as a whole** because the doped pentavalent or trivalent impurity atoms themselves are electrically neutral atoms (each mobile electron donated in an $n$-type crystal is balanced by a fixed positively charged donor ion $+e$, and each mobile hole in a $p$-type crystal is balanced by a fixed negatively charged acceptor ion $-e$).
[/DERIVATION]

[RESULT]
$$\\text{(a) Intrinsic: } \\frac{n_h}{n_e} = 1; \\qquad \\text{(b) } n\\text{-type: } \\frac{n_h}{n_e} \\ll 1; \\qquad \\text{(c) } p\\text{-type: } \\frac{n_h}{n_e} \\gg 1 \\qquad (\\text{All three are electrically neutral!})$$
[/RESULT]

[TIP]
**Favourite CBSE Assertion-Reason Trap:**
- *Assertion:* An $n$-type semiconductor has a large number of free conduction electrons ($n_e \\gg n_h$) and is therefore negatively charged.
- *Verdict:* **Assertion is FALSE!** The crystal is completely electrically neutral because the excess mobile electrons come from neutral donor atoms that become immobile positive ions ($N_d^+$) in the crystal lattice.
[/TIP]`,
  },

  {
    id: 'xii-14-ex-6',
    classLevel: 'XII',
    chapterNum: 14,
    category: 'Selected NCERT Exercises',
    title:
      'NCERT Exercise 14.7 (CBSE Diode Circuit Competency) — Current Through a $20\\text{ }\\Omega$ Load Resistor with Parallel Forward & Reverse Biased Silicon Diodes',
    sourceBadge: 'NCERT Class XII • Board High-Yield',
    pyqTag: 'CBSE Board • 3M Sure-Shot (Repeated 6×)',
    content: `[STATEMENT]
In a standard CBSE/NCERT diode circuit, two silicon $p$-$n$ junction diodes $D_1$ and $D_2$ (each having a forward knee/barrier potential $V_b = 0.7\\text{ V}$, negligible forward dynamic resistance $r_f = 0\\text{ }\\Omega$, and infinite reverse resistance $r_r = \\infty$) are connected in parallel branches across a $V = 5.0\\text{ V}$ DC battery in series with a $R = 20\\text{ }\\Omega$ load resistor:
- Diode $D_1$ has its $p$-side connected toward the $+5.0\\text{ V}$ terminal.
- Diode $D_2$ has its $n$-side connected toward the $+5.0\\text{ V}$ terminal.

Calculate:
(a) The current $I$ flowing through the $20\\text{ }\\Omega$ resistor and through each diode ($I_{D1}, I_{D2}$).
(b) The new current if both diodes $D_1$ and $D_2$ are connected in **series** in the same forward orientation across the $5.0\\text{ V}$ supply and $20\\text{ }\\Omega$ resistor.
[/STATEMENT]

[DERIVATION]
**Part (a): Parallel Opposite Diodes ($D_1$ Forward-Biased, $D_2$ Reverse-Biased):**
1. **Biasing State of Each Diode:**
   - **Diode $D_1$:** Its $p$-side is connected to the higher potential ($+5.0\\text{ V}$) and $n$-side toward the lower potential, so $D_1$ is **forward-biased** ($V > V_b = 0.7\\text{ V}$). It conducts and acts as a constant opposing potential drop of $V_b = 0.7\\text{ V}$.
   - **Diode $D_2$:** Its $n$-side is connected to $+5.0\\text{ V}$ and $p$-side to the lower potential, so $D_2$ is **reverse-biased**. Since its reverse resistance is infinite ($r_r = \\infty$), $D_2$ acts as an **open circuit**:
     $$I_{D2} = 0\\text{ A}$$
2. **Applying Kirchhoff’s Voltage Law (KVL) to the Conducting Loop ($V, D_1, R$):**
   $$V - V_b - I R = 0 \\implies I = I_{D1} = \\frac{V - V_b}{R}$$
   Substituting $V = 5.0\\text{ V}$, $V_b = 0.7\\text{ V}$, and $R = 20\\text{ }\\Omega$:
   $$I = I_{D1} = \\frac{5.0\\text{ V} - 0.7\\text{ V}}{20\\text{ }\\Omega} = \\frac{4.3\\text{ V}}{20\\text{ }\\Omega} = 0.215\\text{ A} = 215\\text{ mA}$$

---

**Part (b): Both Silicon Diodes Connected in Series in Forward Bias:**
1. When two identical silicon diodes ($V_{b1} = V_{b2} = 0.7\\text{ V}$) are connected in **series** in the forward direction, both conduct the same current $I'$ and their barrier potentials add in series:
   $$V_{b,\\text{total}} = V_{b1} + V_{b2} = 0.7\\text{ V} + 0.7\\text{ V} = 1.4\\text{ V}$$
2. Applying KVL around the series loop:
   $$I' = \\frac{V - 2 V_b}{R} = \\frac{5.0\\text{ V} - 1.4\\text{ V}}{20\\text{ }\\Omega} = \\frac{3.6\\text{ V}}{20\\text{ }\\Omega} = 0.180\\text{ A} = 180\\text{ mA}$$
[/DERIVATION]

[RESULT]
$$\\text{(a) } I_{D2} = 0, \\quad I = I_{D1} = \\frac{5.0 - 0.7}{20} = 0.215\\text{ A } (215\\text{ mA}); \\qquad \\text{(b) Series Forward: } I' = \\frac{5.0 - 1.4}{20} = 0.180\\text{ A } (180\\text{ mA})$$
[/RESULT]

[TIP]
**What if One of the Two Series Diodes is Reversed (Back-to-Back Series Diodes)?**
If $D_1$ and $D_2$ are connected in **series** with opposite polarities, one diode is always reverse-biased ($r_r = \\infty$, open switch) regardless of battery polarity, so the current in the entire series branch is **strictly zero ($I = 0\\text{ A}$)**!
[/TIP]`,
  },
];
