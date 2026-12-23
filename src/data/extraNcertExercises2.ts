import { PhysicsEntry } from './types';

/* ==========================================================================
   EXTRA RATIONALISED NCERT EXERCISES — PART 2 (CLASS XII CHAPTERS 5 TO 9)
   16 Additional Rationalised NCERT Exercises (Ch 5: +2, Ch 6: +3, Ch 7: +4, Ch 8: +2, Ch 9: +5)
   ========================================================================== */

export const EXTRA_NCERT_EXERCISES_PART2_ENTRIES: PhysicsEntry[] = [
  /* ------------------------------------------------------------------------
     CHAPTER 5: MAGNETISM AND MATTER (2 ADDITIONAL NCERT EXERCISES)
     ------------------------------------------------------------------------ */
  {
    id: 'xii-5-ex-5',
    classLevel: 'XII',
    chapterNum: 5,
    category: 'Selected NCERT Exercises',
    title:
      'NCERT Exercise 5.3 (Rationalised) — Equivalence of a Current-Carrying Solenoid to a Bar Magnet & Magnetic Dipole Moment ($m = NIA$)',
    sourceBadge: 'NCERT Class XII • Board High-Yield',
    pyqTag: 'CBSE Board • 2M/3M Numerical',
    content: `[STATEMENT]
A closely wound solenoid of $N = 800$ turns and area of cross-section $A = 2.5 \\times 10^{-4}\\text{ m}^2$ carries a steady current of $I = 3.0\\text{ A}$.
(a) Explain the sense in which the solenoid acts like a bar magnet.
(b) What is its associated magnetic dipole moment $m$?
[/STATEMENT]

[DERIVATION]
**Part (a): Physical Equivalence Between a Current-Carrying Solenoid and a Bar Magnet:**
1. Each circular turn of the solenoid carrying current $I$ acts as a tiny magnetic dipole of dipole moment $I \\vec{A}$ aligned along the solenoid axis.
2. Because all $N$ turns are wound coaxially in the same sense, their magnetic fields reinforce along the axis, producing continuous closed magnetic field lines that emerge from one end face (**North pole**, where current appears **anti-clockwise** when viewed head-on) and enter the opposite end face (**South pole**, where current appears **clockwise** when viewed head-on).
3. At large distances ($r \\gg l, a$), the axial magnetic field of the solenoid is $B_{\\text{axial}} = \\frac{\\mu_0}{4\\pi}\\frac{2 m}{r^3}$, which is identical to that of a permanent bar magnet of magnetic moment $m = N I A$.

---

**Part (b): Magnitude & Direction of Associated Magnetic Dipole Moment ($m$):**
Given $N = 800$, $I = 3.0\\text{ A}$, and $A = 2.5 \\times 10^{-4}\\text{ m}^2$:
$$m = N I A = 800 \\times (3.0\\text{ A}) \\times (2.5 \\times 10^{-4}\\text{ m}^2)$$
$$m = 2400 \\times 2.5 \\times 10^{-4} = 6000 \\times 10^{-4}\\text{ J T}^{-1} = 0.60\\text{ J T}^{-1}\\text{ (or A m}^2\\text{)}$$
The magnetic moment vector $\\vec{m}$ is directed along the axis of the solenoid, from its equivalent South pole to its North pole as determined by the **Right-Hand Grip Rule**.
[/DERIVATION]

[RESULT]
$$m = N I A = 0.60\\text{ J T}^{-1}\\text{ (or A m}^2\\text{)} \\quad (\\text{directed along the solenoid axis by the Right-Hand Rule})$$
[/RESULT]

[TIP]
**End-Face Polarity Rule (Clock Face Rule):**
- Current appears **Anti-Clockwise** $\\implies$ **North Pole** (field lines emerge outward).
- Current appears **Clockwise** $\\implies$ **South Pole** (field lines enter inward).
[/TIP]`,
  },

  {
    id: 'xii-5-ex-6',
    classLevel: 'XII',
    chapterNum: 5,
    category: 'Selected NCERT Exercises',
    title:
      'NCERT Exercise 5.4 (Rationalised) — Restoring Magnetic Torque on a Suspended Solenoid in a Uniform Horizontal Magnetic Field ($\\tau = m B \\sin\\theta$)',
    sourceBadge: 'NCERT Class XII • Board High-Yield',
    pyqTag: 'CBSE Board • 2M/3M Numerical',
    content: `[STATEMENT]
If the solenoid in NCERT Exercise 5.3 ($m = 0.60\\text{ J T}^{-1}$) is free to turn about the vertical direction and a uniform horizontal magnetic field of $B = 0.25\\text{ T}$ is applied, what is the magnitude of the torque $\\tau$ on the solenoid when its axis makes an angle of $\\theta = 30^{\\circ}$ with the direction of the applied field? What are its stable and unstable equilibrium orientations?
[/STATEMENT]

[DERIVATION]
**1. Magnetic Torque on a Dipole of Moment $\\vec{m}$ in a Uniform Field $\\vec{B}$:**
When a solenoid (or bar magnet) of magnetic dipole moment $\\vec{m}$ is placed in a uniform external magnetic field $\\vec{B}$ with its axis inclined at angle $\\theta$ to $\\vec{B}$, it experiences a restoring torque:
$$\\vec{\\tau} = \\vec{m} \\times \\vec{B} \\implies \\tau = m B \\sin\\theta$$

**2. Numerical Substitution:**
From NCERT Exercise 5.3, $m = N I A = 0.60\\text{ J T}^{-1}$ (or $\\text{A m}^2$), $B = 0.25\\text{ T}$, and $\\theta = 30^{\\circ}$ ($\\sin 30^{\\circ} = 0.5$):
$$\\tau = (0.60\\text{ J T}^{-1}) \\times (0.25\\text{ T}) \\times \\sin 30^{\\circ}$$
$$\\tau = 0.15 \\times 0.5 = 0.075\\text{ N m} = 7.5 \\times 10^{-2}\\text{ N m}$$
This torque acts to rotate the solenoid in the horizontal plane so as to align its magnetic moment vector $\\vec{m}$ parallel to the external magnetic field $\\vec{B}$.

**3. Equilibrium Orientations & Potential Energy ($U = -\\vec{m}\\cdot\\vec{B} = -m B \\cos\\theta$):**
- **Stable Equilibrium ($\\theta = 0^{\\circ}$, $\\vec{m} \\parallel \\vec{B}$):** $\\tau = 0$ and potential energy is minimum:
  $$U_{\\min} = -m B \\cos 0^{\\circ} = -(0.60)(0.25) = -0.15\\text{ J}$$
- **Unstable Equilibrium ($\\theta = 180^{\\circ}$, $\\vec{m}$ antiparallel to $\\vec{B}$):** $\\tau = 0$ and potential energy is maximum:
  $$U_{\\max} = -m B \\cos 180^{\\circ} = +0.15\\text{ J}$$
[/DERIVATION]

[RESULT]
$$\\tau = m B \\sin 30^{\\circ} = 7.5 \\times 10^{-2}\\text{ N m}; \\qquad U_{\\min}(\\theta = 0^{\\circ}) = -0.15\\text{ J}, \\quad U_{\\max}(\\theta = 180^{\\circ}) = +0.15\\text{ J}$$
[/RESULT]

[TIP]
**Work Done in Rotating the Solenoid from Stable to Unstable Equilibrium:**
In CBSE 3-mark extensions of this exercise, if asked for the external work required to rotate the solenoid from its stable orientation ($\\theta_1 = 0^{\\circ}$) to its unstable orientation ($\\theta_2 = 180^{\\circ}$), use $W = U_{\\max} - U_{\\min} = +2 m B = 2(0.15\\text{ J}) = +0.30\\text{ J}$.
[/TIP]`,
  },

  /* ------------------------------------------------------------------------
     CHAPTER 6: ELECTROMAGNETIC INDUCTION (3 ADDITIONAL NCERT EXERCISES)
     ------------------------------------------------------------------------ */
  {
    id: 'xii-6-ex-5',
    classLevel: 'XII',
    chapterNum: 6,
    category: 'Selected NCERT Exercises',
    title:
      'NCERT Exercise 6.2 — Lenz’s Law & Direction of Induced Current When a Loop Deforms in a Uniform Magnetic Field (Maximum Area of Circle)',
    sourceBadge: 'NCERT Class XII • Board High-Yield',
    pyqTag: 'CBSE Board • 2M/3M Conceptual (Repeated 6×)',
    content: `[STATEMENT]
Use Lenz’s law to determine the direction of induced current in the situations described by Fig. 6.19 (NCERT):
(a) A closed wire loop of irregular shape $ABCD$ is being stretched into a circular shape inside a uniform magnetic field $\\vec{B}$ directed **into the page** ($\\otimes$).
(b) A circular wire loop is being deformed (squashed) into a narrow straight wire inside a uniform magnetic field $\\vec{B}$ directed **out of the page** ($\\odot$).
[/STATEMENT]

[DERIVATION]
**Fundamental Geometric Principle (Isoperimetric Theorem):**
For a closed loop of **fixed perimeter (wire length $L$)**, a **circle encloses the maximum possible surface area** ($A_{\\text{circle}} = \\frac{L^2}{4\\pi}$).

---

**Part (a): Irregular Loop Turning into a Circular Loop in an Inward Field ($\\otimes$):**
1. **Change in Enclosed Area & Magnetic Flux ($\\Phi_B = B A$):**
   As the irregular loop is stretched into a circle, its enclosed surface area $A$ **increases** to the maximum possible value. Therefore, the **inward ($\\otimes$) magnetic flux** threading the loop **increases** ($\\frac{d\\Phi_{\\text{inward}}}{dt} > 0$).
2. **Application of Lenz’s Law:**
   To oppose the increase in inward magnetic flux, the induced current must generate an **outward ($\\odot$) induced magnetic field** (pointing towards the observer).
3. **Direction of Induced Current (Right-Hand Rule):**
   Curling the fingers of the right hand with the thumb pointing **out of the page** ($\\odot$) shows that the induced current flows in the **anti-clockwise (counter-clockwise)** sense, i.e., along **$ADCBA$**.

---

**Part (b): Circular Loop Deformed into a Narrow Straight Wire in an Outward Field ($\\odot$):**
1. **Change in Enclosed Area & Magnetic Flux ($\\Phi_B = B A$):**
   As the circular loop is squashed into a narrow straight wire, its enclosed surface area $A$ **decreases** toward zero. Consequently, the **outward ($\\odot$) magnetic flux** threading the loop **decreases** ($\\frac{d\\Phi_{\\text{outward}}}{dt} < 0$).
2. **Application of Lenz’s Law:**
   To oppose the decrease in outward magnetic flux, the induced current must reinforce the original field by producing an **outward ($\\odot$) induced magnetic field**.
3. **Direction of Induced Current:**
   By the right-hand rule (thumb pointing **out of the page** $\\odot$), the induced current again flows in the **anti-clockwise (counter-clockwise)** sense, i.e., along **$a'd'c'b'a'$**.
[/DERIVATION]

[RESULT]
$$\\text{(a) Area increases } (\\Phi_{\\otimes} \\uparrow) \\implies B_{\\text{ind}} \\text{ is Outward } (\\odot) \\implies \\text{Anti-Clockwise Current } (ADCBA)$$
$$\\text{(b) Area decreases } (\\Phi_{\\odot} \\downarrow) \\implies B_{\\text{ind}} \\text{ is Outward } (\\odot) \\implies \\text{Anti-Clockwise Current } (a'd'c'b'a')$$
[/RESULT]

[TIP]
**Memory Rule for Lenz’s Law:**
- Flux **Increasing** $\\implies$ $\\vec{B}_{\\text{induced}}$ points **Opposite** to $\\vec{B}_{\\text{external}}$.
- Flux **Decreasing** $\\implies$ $\\vec{B}_{\\text{induced}}$ points in the **Same Direction** as $\\vec{B}_{\\text{external}}$.
[/TIP]`,
  },

  {
    id: 'xii-6-ex-6',
    classLevel: 'XII',
    chapterNum: 6,
    category: 'Selected NCERT Exercises',
    title:
      'NCERT Exercise 6.3 — Induced EMF in a Small Pickup Loop Placed Coaxially Inside a Long Solenoid with Time-Varying Current',
    sourceBadge: 'NCERT Class XII • Board High-Yield',
    pyqTag: 'CBSE Board • 3M Numerical',
    content: `[STATEMENT]
A long solenoid with $n = 15$ turns per $\\text{cm}$ has a small loop of area $A = 2.0\\text{ cm}^2$ placed inside the solenoid normal to its axis. If the current carried by the solenoid changes steadily from $I_1 = 2.0\\text{ A}$ to $I_2 = 4.0\\text{ A}$ in $\\Delta t = 0.1\\text{ s}$, what is the induced emf $|\\varepsilon|$ in the loop while the current is changing?
[/STATEMENT]

[DERIVATION]
**1. Conversion of Given Parameters to SI Units:**
- Turn density of the solenoid:
  $$n = 15\\text{ turns cm}^{-1} = 15 \\times 100\\text{ turns m}^{-1} = 1500\\text{ m}^{-1}$$
- Area of the small coaxial pickup loop ($N_{\\text{loop}} = 1$):
  $$A = 2.0\\text{ cm}^2 = 2.0 \\times 10^{-4}\\text{ m}^2$$
- Rate of change of current in the solenoid:
  $$\\frac{dI}{dt} = \\frac{I_2 - I_1}{\\Delta t} = \\frac{4.0\\text{ A} - 2.0\\text{ A}}{0.1\\text{ s}} = 20\\text{ A s}^{-1}$$

**2. Magnetic Flux Linking the Small Pickup Loop ($\\Phi_B$):**
Since the loop is placed normal to the solenoid axis ($\\theta = 0^{\\circ}, \\cos 0^{\\circ} = 1$), the uniform axial magnetic field of the solenoid $B(t) = \\mu_0 n I(t)$ threads the loop perpendicularly:
$$\\Phi_B(t) = B(t) A = \\mu_0 n A I(t)$$

**3. Magnitude of Induced EMF by Faraday’s Law ($|\\varepsilon| = \\frac{d\\Phi_B}{dt}$):**
Differentiating with respect to time $t$:
$$|\\varepsilon| = \\frac{d\\Phi_B}{dt} = \\mu_0 n A \\frac{dI}{dt}$$
Substituting $\\mu_0 = 4\\pi \\times 10^{-7}\\text{ T m A}^{-1}$, $n = 1500\\text{ m}^{-1}$, $A = 2.0 \\times 10^{-4}\\text{ m}^2$, and $\\frac{dI}{dt} = 20\\text{ A s}^{-1}$:
$$|\\varepsilon| = (4 \\times 3.1416 \\times 10^{-7}) \\times (1500) \\times (2.0 \\times 10^{-4}) \\times (20)$$
$$|\\varepsilon| = (1.2566 \\times 10^{-6}) \\times (6.0) \\approx 7.54 \\times 10^{-6}\\text{ V} = 7.54\\text{ }\\mu\\text{V}$$
[/DERIVATION]

[RESULT]
$$|\\varepsilon| = \\mu_0 n A \\frac{\\Delta I}{\\Delta t} = 7.54 \\times 10^{-6}\\text{ V} = 7.54\\text{ }\\mu\\text{V}$$
[/RESULT]

[TIP]
**Connection to Mutual Inductance ($M$):** Notice that $\\Phi_B = (\\mu_0 n A) I = M I$, so the mutual inductance between the long solenoid and the single-turn internal loop is $M = \\mu_0 n A$, and the induced emf is simply $|\\varepsilon| = M \\frac{dI}{dt}$.
[/TIP]`,
  },

  {
    id: 'xii-6-ex-7',
    classLevel: 'XII',
    chapterNum: 6,
    category: 'Selected NCERT Exercises',
    title:
      'NCERT Exercise 6.5 — Rotational Motional EMF Developed Across a Metallic Rod Rotating in a Uniform Axial Magnetic Field ($\\varepsilon = \\frac{1}{2} B \\omega l^2$)',
    sourceBadge: 'NCERT Class XII • Board High-Yield',
    pyqTag: 'CBSE Board • 3M Sure-Shot (Repeated 7×)',
    content: `[STATEMENT]
A $l = 1.0\\text{ m}$ long metallic rod is rotated with an angular frequency of $\\omega = 400\\text{ rad s}^{-1}$ about an axis normal to the rod passing through its one end $O$. The other end $P$ of the rod is in contact with a circular metallic ring. A constant and uniform magnetic field of $B = 0.5\\text{ T}$ parallel to the axis exists everywhere. Calculate the emf $\\varepsilon$ developed between the centre $O$ and the ring $P$.
[/STATEMENT]

[DERIVATION]
**1. Method I — Integration of Infinitesimal Motional EMF Along the Rod:**
Consider an infinitesimal element of length $dr$ of the rod located at distance $r$ from the pivot axis $O$.
- Since the rod rotates with angular speed $\\omega$, the linear speed of this element is:
  $$v(r) = \\omega r$$
- Because $\\vec{v}$, $\\vec{B}$, and the radial length vector $\\vec{r}$ are mutually perpendicular, the motional emf induced across the element $dr$ is:
  $$d\\varepsilon = B v(r)\\,dr = B (\\omega r)\\,dr$$
- Integrating from the centre $r = 0$ to the outer rim $r = l$:
  $$\\varepsilon = \\int_0^l B \\omega r\\,dr = B \\omega \\left[\\frac{r^2}{2}\\right]_0^l = \\frac{1}{2} B \\omega l^2$$

---

**2. Method II — Faraday’s Flux-Sweeping Law:**
In one complete time period $T = \\frac{2\\pi}{\\omega}$, the rod of length $l$ sweeps out the full circular area $A = \\pi l^2$, cutting magnetic flux $\\Delta \\Phi_B = B (\\pi l^2)$:
$$\\varepsilon = \\frac{\\Delta \\Phi_B}{T} = \\frac{B \\pi l^2}{2\\pi / \\omega} = \\frac{1}{2} B \\omega l^2$$

---

**3. Numerical Substitution:**
Given $B = 0.5\\text{ T}$, $\\omega = 400\\text{ rad s}^{-1}$, and $l = 1.0\\text{ m}$:
$$\\varepsilon = \\frac{1}{2} \\times (0.5\\text{ T}) \\times (400\\text{ rad s}^{-1}) \\times (1.0\\text{ m})^2 = 100\\text{ V}$$
[/DERIVATION]

[RESULT]
$$\\varepsilon = \\frac{1}{2} B \\omega l^2 = \\frac{1}{2} (0.5)(400)(1.0)^2 = 100\\text{ V}$$
[/RESULT]

[TIP]
**What if a Bicycle Wheel Has $N$ Metallic Spokes Rotating in the Same Magnetic Field?**
All $N$ spokes are connected in **parallel** between the common central axle $O$ and the common outer metallic rim $P$. Since parallel cells of identical emf $\\varepsilon$ have an equivalent emf equal to that of a **single spoke**, the net emf across the axle and rim remains $\\varepsilon = \\frac{1}{2} B \\omega l^2$ regardless of the number of spokes!
[/TIP]`,
  },

  /* ------------------------------------------------------------------------
     CHAPTER 7: ALTERNATING CURRENT (4 ADDITIONAL NCERT EXERCISES)
     ------------------------------------------------------------------------ */
  {
    id: 'xii-7-ex-5',
    classLevel: 'XII',
    chapterNum: 7,
    category: 'Selected NCERT Exercises',
    title:
      'NCERT Exercise 7.1 — RMS Current & Average Power Consumed Over a Full Cycle in a Purely Resistive AC Circuit',
    sourceBadge: 'NCERT Class XII • Board High-Yield',
    pyqTag: 'CBSE Board • 2M Numerical',
    content: `[STATEMENT]
A $R = 100\\text{ }\\Omega$ resistor is connected to a $V_{\\text{rms}} = 220\\text{ V}$, $f = 50\\text{ Hz}$ ac supply.
(a) What is the rms value of current $I_{\\text{rms}}$ in the circuit?
(b) What is the net power $P_{\\text{avg}}$ consumed over a full cycle?
[/STATEMENT]

[DERIVATION]
**1. Understanding AC Supply Specifications:**
Unless explicitly stated as peak or instantaneous, the rated voltage of an AC supply ($220\\text{ V}$) is always its **root-mean-square (rms)** voltage:
$$V_{\\text{rms}} = 220\\text{ V}, \\qquad R = 100\\text{ }\\Omega, \\qquad f = 50\\text{ Hz}$$

---

**Part (a): RMS Value of Current ($I_{\\text{rms}}$):**
In a purely resistive AC circuit, the impedance equals the resistance ($Z = R = 100\\text{ }\\Omega$):
$$I_{\\text{rms}} = \\frac{V_{\\text{rms}}}{R} = \\frac{220\\text{ V}}{100\\text{ }\\Omega} = 2.20\\text{ A}$$
*(And the peak current is $I_0 = \\sqrt{2}\\,I_{\\text{rms}} = 1.414 \\times 2.20 \\approx 3.11\\text{ A}$.)*

---

**Part (b): Net Power Consumed Over a Full Cycle ($P_{\\text{avg}}$):**
In a pure resistor, alternating voltage and alternating current are in the **same phase** ($\\phi = 0^{\\circ}$), so the power factor is $\\cos\\phi = \\cos 0^{\\circ} = 1$:
$$P_{\\text{avg}} = V_{\\text{rms}} I_{\\text{rms}} \\cos 0^{\\circ} = (220\\text{ V}) \\times (2.20\\text{ A}) \\times 1 = 484\\text{ W}$$
*(Equivalently, $P_{\\text{avg}} = I_{\\text{rms}}^2 R = (2.20)^2 \\times 100 = 484\\text{ W}$.)*
[/DERIVATION]

[RESULT]
$$\\text{(a) } I_{\\text{rms}} = 2.20\\text{ A}; \\qquad \\text{(b) } P_{\\text{avg}} = V_{\\text{rms}} I_{\\text{rms}} = 484\\text{ W}$$
[/RESULT]

[TIP]
**Independence of Resistive Impedance from Frequency $f$:** Notice that the supply frequency $f = 50\\text{ Hz}$ does not affect $R$, $I_{\\text{rms}}$, or $P_{\\text{avg}}$ in a purely resistive circuit because a pure resistor has zero reactance ($X_L = 0, X_C = 0$).
[/TIP]`,
  },

  {
    id: 'xii-7-ex-6',
    classLevel: 'XII',
    chapterNum: 7,
    category: 'Selected NCERT Exercises',
    title:
      'NCERT Exercise 7.2 — Conversion Between Peak Value ($V_m, I_m$) and Root-Mean-Square Value ($V_{\\text{rms}}, I_{\\text{rms}}$) in AC Circuits',
    sourceBadge: 'NCERT Class XII • Board High-Yield',
    pyqTag: 'CBSE Board • 2M Numerical',
    content: `[STATEMENT]
(a) The peak voltage of an ac supply is $V_m = 300\\text{ V}$. What is the rms voltage $V_{\\text{rms}}$?
(b) The rms value of current in an ac circuit is $I_{\\text{rms}} = 10\\text{ A}$. What is the peak current $I_m$?
[/STATEMENT]

[DERIVATION]
**Fundamental Relation Between Peak (Amplitude) and RMS Values for Sinusoidal AC:**
For a sinusoidal alternating voltage $v(t) = V_m \\sin(\\omega t)$ or current $i(t) = I_m \\sin(\\omega t)$, averaging the square over a complete cycle gives $\\langle \\sin^2(\\omega t) \\rangle = \\frac{1}{2}$, so:
$$V_{\\text{rms}} = \\frac{V_m}{\\sqrt{2}} \\approx 0.707\\,V_m \\qquad \\text{and} \\qquad I_m = \\sqrt{2}\\,I_{\\text{rms}} \\approx 1.414\\,I_{\\text{rms}}$$

---

**Part (a): RMS Voltage ($V_{\\text{rms}}$) from Peak Voltage ($V_m = 300\\text{ V}$):**
$$V_{\\text{rms}} = \\frac{V_m}{\\sqrt{2}} = \\frac{300\\text{ V}}{1.4142} = 150\\sqrt{2}\\text{ V} \\approx 212.1\\text{ V}$$

---

**Part (b): Peak Current ($I_m$) from RMS Current ($I_{\\text{rms}} = 10\\text{ A}$):**
$$I_m = \\sqrt{2}\\,I_{\\text{rms}} = 1.4142 \\times (10\\text{ A}) \\approx 14.14\\text{ A}$$
[/DERIVATION]

[RESULT]
$$\\text{(a) } V_{\\text{rms}} = \\frac{300}{\\sqrt{2}} \\approx 212.1\\text{ V}; \\qquad \\text{(b) } I_m = 10\\sqrt{2} \\approx 14.14\\text{ A}$$
[/RESULT]

[TIP]
**Why is a $220\\text{ V}$ AC Mains More Dangerous Than a $220\\text{ V}$ DC Line?**
A $220\\text{ V}$ AC domestic supply has an rms voltage of $220\\text{ V}$, which means its **peak voltage** reaches $V_m = \\sqrt{2} \\times 220\\text{ V} \\approx 311\\text{ V}$ twice every cycle ($+311\\text{ V}$ and $-311\\text{ V}$), whereas $220\\text{ V}$ DC remains steady at $220\\text{ V}$.
[/TIP]`,
  },

  {
    id: 'xii-7-ex-7',
    classLevel: 'XII',
    chapterNum: 7,
    category: 'Selected NCERT Exercises',
    title:
      'NCERT Exercise 7.3, 7.4 & 7.5 — Inductive & Capacitive Reactance, RMS Current, and Zero Average Power Over a Full Cycle in Pure $L$ and Pure $C$ Circuits',
    sourceBadge: 'NCERT Class XII • Board High-Yield',
    pyqTag: 'CBSE Board • 3M Sure-Shot (Repeated 5×)',
    content: `[STATEMENT]
**(A) NCERT Exercise 7.3 (Pure Inductor):** A pure inductor of $L = 44\\text{ mH}$ is connected to a $220\\text{ V}$, $50\\text{ Hz}$ ac supply. Determine the inductive reactance $X_L$ and the rms value of current $I_{\\text{rms}}$ in the circuit.

**(B) NCERT Exercise 7.4 (Pure Capacitor):** A $C = 60\\text{ }\\mu\\text{F}$ capacitor is connected to a $110\\text{ V}$, $60\\text{ Hz}$ ac supply. Determine the capacitive reactance $X_C$ and the rms value of current $I_{\\text{rms}}$ in the circuit.

**(C) NCERT Exercise 7.5 (Zero Net Power Over a Cycle):** In Exercises 7.3 and 7.4, what is the net power absorbed by each circuit over a complete cycle? Explain your answer physically in terms of quarter-cycle energy exchange.
[/STATEMENT]

[DERIVATION]
**Part (A): Pure Inductor Circuit ($L = 44 \\times 10^{-3}\\text{ H}, V_{\\text{rms}} = 220\\text{ V}, f = 50\\text{ Hz}$):**
1. **Inductive Reactance ($X_L$):**
   $$X_L = \\omega L = 2\\pi f L = 2 \\times 3.1416 \\times 50 \\times (44 \\times 10^{-3}\\text{ H}) \\approx 13.82\\text{ }\\Omega$$
2. **RMS Current ($I_{\\text{rms}}$):**
   $$I_{\\text{rms}} = \\frac{V_{\\text{rms}}}{X_L} = \\frac{220\\text{ V}}{13.82\\text{ }\\Omega} \\approx 15.92\\text{ A}$$

---

**Part (B): Pure Capacitor Circuit ($C = 60 \\times 10^{-6}\\text{ F}, V_{\\text{rms}} = 110\\text{ V}, f = 60\\text{ Hz}$):**
1. **Capacitive Reactance ($X_C$):**
   $$X_C = \\frac{1}{\\omega C} = \\frac{1}{2\\pi f C} = \\frac{1}{2 \\times 3.1416 \\times 60 \\times (60 \\times 10^{-6}\\text{ F})} \\approx 44.21\\text{ }\\Omega$$
2. **RMS Current ($I_{\\text{rms}}$):**
   $$I_{\\text{rms}} = \\frac{V_{\\text{rms}}}{X_C} = \\frac{110\\text{ V}}{44.21\\text{ }\\Omega} \\approx 2.49\\text{ A}$$

---

**Part (C): Net Power Absorbed Over a Complete Cycle ($P_{\\text{avg}} = 0$):**
1. **Mathematical Proof via Phase Difference ($\\phi = \\pm 90^{\\circ}$):**
   - In a **pure inductor**, current lags voltage by $\\phi = +90^{\\circ} = \\frac{\\pi}{2}$.
   - In a **pure capacitor**, current leads voltage by $\\phi = -90^{\\circ} = -\\frac{\\pi}{2}$.
   In both circuits, the instantaneous power is:
   $$p(t) = v(t) i(t) = (V_m \\sin\\omega t)(\\pm I_m \\cos\\omega t) = \\pm \\frac{1}{2} V_m I_m \\sin(2\\omega t)$$
   Since the average of $\\sin(2\\omega t)$ over a full cycle is zero (or using $P_{\\text{avg}} = V_{\\text{rms}} I_{\\text{rms}} \\cos(\\pm 90^{\\circ}) = 0$):
   $$P_{\\text{avg}} = 0\\text{ W}$$
2. **Physical Explanation (Quarter-Cycle Energy Storage & Return):**
   During one quarter-cycle as $|i|$ or $|v|$ builds up, energy is absorbed from the AC source to build the magnetic field ($\\frac{1}{2}LI^2$) in the inductor or the electric field ($\\frac{1}{2}CV^2$) in the capacitor. During the very next quarter-cycle, as the field collapses, the **exact same amount of energy is returned to the AC source**, resulting in **zero net power dissipation** over a full cycle.
[/DERIVATION]

[RESULT]
$$\\text{(A) } X_L = 13.82\\text{ }\\Omega, \\; I_{\\text{rms}} = 15.92\\text{ A}; \\quad \\text{(B) } X_C = 44.21\\text{ }\\Omega, \\; I_{\\text{rms}} = 2.49\\text{ A}; \\quad \\text{(C) } P_{\\text{avg}} = V_{\\text{rms}}I_{\\text{rms}}\\cos 90^{\\circ} = 0\\text{ W}$$
[/RESULT]

[TIP]
**Instantaneous Power Frequency is $2f$:** While voltage and current oscillate at frequency $f$, the instantaneous power $p(t) = \\pm \\frac{1}{2}V_m I_m \\sin(2\\omega t)$ in a pure $L$ or $C$ circuit oscillates at **twice the supply frequency ($2f$)**!
[/TIP]`,
  },

  {
    id: 'xii-7-ex-8',
    classLevel: 'XII',
    chapterNum: 7,
    category: 'Selected NCERT Exercises',
    title:
      'NCERT Exercise 7.9 (Rationalised) — Resonant Frequency & Maximum Average Power Transferred to a Series LCR Circuit at Resonance',
    sourceBadge: 'NCERT Class XII • Board High-Yield',
    pyqTag: 'CBSE Board • 3M Numerical',
    content: `[STATEMENT]
A series LCR circuit with $R = 20\\text{ }\\Omega$, $L = 1.5\\text{ H}$, and $C = 35\\text{ }\\mu\\text{F}$ is connected to a variable-frequency $V_{\\text{rms}} = 200\\text{ V}$ ac supply. When the frequency of the supply equals the natural (resonant) frequency of the circuit, what is the average power $P_{\\text{avg}}$ transferred to the circuit in one complete cycle? Also calculate the resonant frequency $f_0$ and rms current $I_{\\text{rms}}$.
[/STATEMENT]

[DERIVATION]
**1. Condition for Electrical Resonance ($\omega = \\omega_0$):**
When the driving frequency of the AC supply equals the natural resonant frequency of the series LCR circuit:
$$\\omega_0 = \\frac{1}{\\sqrt{L C}} = \\frac{1}{\\sqrt{(1.5\\text{ H}) \\times (35 \\times 10^{-6}\\text{ F})}} = \\frac{1}{\\sqrt{5.25 \\times 10^{-5}}} \\approx 138.0\\text{ rad s}^{-1}$$
$$f_0 = \\frac{\\omega_0}{2\\pi} = \\frac{138.0}{2\\pi} \\approx 22.0\\text{ Hz}$$
At this frequency, the inductive reactance and capacitive reactance are equal ($X_L = X_C$) and cancel each other completely.

**2. Impedance ($Z$), Phase Angle ($\\phi$), and RMS Current ($I_{\\text{rms}}$) at Resonance:**
- Impedance is minimum and purely resistive:
  $$Z = \\sqrt{R^2 + (X_L - X_C)^2} = R = 20\\text{ }\\Omega$$
- Phase angle between voltage and current is $\\phi = 0^{\\circ}$, so the power factor is maximum:
  $$\\cos\\phi = \\cos 0^{\\circ} = 1$$
- RMS current at resonance is maximum:
  $$I_{\\text{rms}} = \\frac{V_{\\text{rms}}}{Z} = \\frac{V_{\\text{rms}}}{R} = \\frac{200\\text{ V}}{20\\text{ }\\Omega} = 10\\text{ A}$$

**3. Average Power Transferred in One Complete Cycle ($P_{\\text{avg}}$):**
$$P_{\\text{avg}} = V_{\\text{rms}} I_{\\text{rms}} \\cos\\phi = (200\\text{ V}) \\times (10\\text{ A}) \\times 1 = 2000\\text{ W} = 2.0\\text{ kW}$$
*(Or directly via $P_{\\text{avg}} = \\frac{V_{\\text{rms}}^2}{R} = \\frac{(200)^2}{20} = 2000\\text{ W}$.)*
[/DERIVATION]

[RESULT]
$$f_0 \\approx 22.0\\text{ Hz}; \\qquad Z_{\\min} = R = 20\\text{ }\\Omega; \\qquad I_{\\text{rms}} = 10\\text{ A}; \\qquad P_{\\text{avg}} = \\frac{V_{\\text{rms}}^2}{R} = 2000\\text{ W} = 2.0\\text{ kW}$$
[/RESULT]

[TIP]
**Fast Exam Recognition:** Whenever a question states *"the frequency of the supply equals the natural frequency of the LCR circuit"*, you do **not** even need $L$ and $C$ to find the average power! At resonance, $Z = R$ and $\\cos\\phi = 1$, so $P_{\\text{avg}} = \\frac{V_{\\text{rms}}^2}{R}$ immediately.
[/TIP]`,
  },

  /* ------------------------------------------------------------------------
     CHAPTER 8: ELECTROMAGNETIC WAVES (2 ADDITIONAL NCERT EXERCISES)
     ------------------------------------------------------------------------ */
  {
    id: 'xii-8-ex-5',
    classLevel: 'XII',
    chapterNum: 8,
    category: 'Selected NCERT Exercises',
    title:
      'NCERT Exercise 8.3 — Invariant Physical Quantity Across X-Rays, Visible Red Light, and Radio Waves in Vacuum',
    sourceBadge: 'NCERT Class XII • Board High-Yield',
    pyqTag: 'CBSE Board • 1M/2M Conceptual',
    content: `[STATEMENT]
What physical quantity is the same for X-rays of wavelength $\\lambda_1 = 10^{-10}\\text{ m}$, red light of wavelength $\\lambda_2 = 6800\\text{ \\AA}$ ($6.8 \\times 10^{-7}\\text{ m}$), and radio waves of wavelength $\\lambda_3 = 500\\text{ m}$? Contrast their frequencies and photon energies in vacuum, and state what happens if they enter a dispersive medium like glass.
[/STATEMENT]

[DERIVATION]
**1. Invariant Quantity in Free Space (Vacuum):**
All electromagnetic waves—regardless of their wavelength $\\lambda$ or frequency $\\nu$—travel through free space (vacuum) with the **exact same speed of light $c$**:
$$c = \\frac{1}{\\sqrt{\\mu_0 \\varepsilon_0}} = 2.9979 \\times 10^8\\text{ m s}^{-1} \\approx 3.0 \\times 10^8\\text{ m s}^{-1}$$
Thus, **the speed of propagation in vacuum ($c = 3 \\times 10^8\\text{ m s}^{-1}$)** is identical for X-rays, red light, and radio waves.

**2. Comparison of Their Frequencies ($\\nu = c / \\lambda$) and Photon Energies ($E = h\\nu$):**
Because $c = \\nu \\lambda$ is constant in vacuum, their frequencies and photon energies differ by many orders of magnitude:
- **X-rays ($\\lambda_1 = 10^{-10}\\text{ m}$):**
  $$\\nu_1 = \\frac{3 \\times 10^8}{10^{-10}} = 3.0 \\times 10^{18}\\text{ Hz} \\qquad (\\text{highest frequency \\& photon energy } E_1 \\approx 12.4\\text{ keV})$$
- **Visible Red Light ($\\lambda_2 = 6.8 \\times 10^{-7}\\text{ m}$):**
  $$\\nu_2 = \\frac{3 \\times 10^8}{6.8 \\times 10^{-7}} \\approx 4.41 \\times 10^{14}\\text{ Hz} \\qquad (E_2 \\approx 1.82\\text{ eV})$$
- **Radio Waves ($\\lambda_3 = 500\\text{ m}$):**
  $$\\nu_3 = \\frac{3 \\times 10^8}{500} = 6.0 \\times 10^5\\text{ Hz} = 600\\text{ kHz} \\qquad (\\text{lowest frequency \\& photon energy})$$

**3. Contrast Between Vacuum and a Material Medium (e.g., Glass or Water):**
In vacuum, $c$ is independent of wavelength (non-dispersive). However, inside a material medium of refractive index $n(\\lambda)$, different wavelengths travel at **different speeds** $v(\\lambda) = \\frac{c}{n(\\lambda)}$, causing optical dispersion.
[/DERIVATION]

[RESULT]
$$\\text{Same Physical Quantity in Vacuum: Speed of propagation } c = \\frac{1}{\\sqrt{\\mu_0\\varepsilon_0}} = 3.0 \\times 10^8\\text{ m s}^{-1}$$
[/RESULT]

[TIP]
**Two Classic CBSE 1-Mark Follow-Ups:**
1. *Does the ratio $E_0 / B_0$ differ for X-rays and radio waves in vacuum?* **No**, $\\frac{E_0}{B_0} = c = 3 \\times 10^8\\text{ m s}^{-1}$ is also identical for all EM waves in vacuum!
2. *When an EM wave goes from air into glass, which quantity remains unchanged?* Its **frequency $\\nu$** remains unchanged (while speed $v$ and wavelength $\\lambda$ decrease by factor $n$).
[/TIP]`,
  },

  {
    id: 'xii-8-ex-6',
    classLevel: 'XII',
    chapterNum: 8,
    category: 'Selected NCERT Exercises',
    title:
      'NCERT Exercise 8.4 & 8.5 — Transverse Orientation of $\\vec{E}$ and $\\vec{B}$ Vectors, Wavelength of a $30\\text{ MHz}$ Wave & Spectrum Identification',
    sourceBadge: 'NCERT Class XII • Board High-Yield',
    pyqTag: 'CBSE Board • 2M/3M Numerical & Conceptual',
    content: `[STATEMENT]
**(A) NCERT Exercise 8.4:** A plane electromagnetic wave travels in vacuum along the $+z$-direction. What can you say about the directions of its electric and magnetic field vectors $\\vec{E}$ and $\\vec{B}$? If the frequency of the wave is $\\nu = 30\\text{ MHz}$, what is its wavelength $\\lambda$?

**(B) NCERT Exercise 8.5:** A radio can tune in to any station in the $7.5\\text{ MHz}$ to $12\\text{ MHz}$ band (shortwave radio band). What is the corresponding wavelength band?
[/STATEMENT]

[DERIVATION]
**Part (A): NCERT Exercise 8.4 — Orientation of $\\vec{E}, \\vec{B}$ and Wavelength at $30\\text{ MHz}$:**
1. **Directions of $\\vec{E}$ and $\\vec{B}$:**
   Electromagnetic waves are **transverse waves** in which the electric field vector $\\vec{E}$, the magnetic field vector $\\vec{B}$, and the propagation vector $\\vec{k}$ are mutually perpendicular ($\\vec{E} \\perp \\vec{B} \\perp \\vec{k}$) such that $\\vec{E} \\times \\vec{B}$ points along the direction of propagation ($+z$-axis, $\\hat{k}$).
   - Therefore, $\\vec{E}$ and $\\vec{B}$ must lie in the **$x$-$y$ plane** (perpendicular to the $z$-axis) and be mutually perpendicular to each other (for instance, if $\\vec{E}$ is along $+\\hat{i}$, then $\\vec{B}$ must be along $+\\hat{j}$ since $\\hat{i} \\times \\hat{j} = +\\hat{k}$).
2. **Wavelength ($\\lambda$) for $\\nu = 30\\text{ MHz} = 30 \\times 10^6\\text{ Hz}$:**
   $$\\lambda = \\frac{c}{\\nu} = \\frac{3.0 \\times 10^8\\text{ m s}^{-1}}{30 \\times 10^6\\text{ s}^{-1}} = 10\\text{ m} \\qquad (\\text{Shortwave Radio Band})$$

---

**Part (B): NCERT Exercise 8.5 — Wavelength Band Corresponding to $7.5\\text{ MHz}$ to $12\\text{ MHz}$:**
1. **Maximum Wavelength ($\\lambda_{\\max}$) at the Lowest Frequency ($\\nu_{\\min} = 7.5\\text{ MHz} = 7.5 \\times 10^6\\text{ Hz}$):**
   $$\\lambda_{\\max} = \\frac{c}{\\nu_{\\min}} = \\frac{3.0 \\times 10^8\\text{ m s}^{-1}}{7.5 \\times 10^6\\text{ s}^{-1}} = 40\\text{ m}$$
2. **Minimum Wavelength ($\\lambda_{\\min}$) at the Highest Frequency ($\\nu_{\\max} = 12\\text{ MHz} = 12 \\times 10^6\\text{ Hz}$):**
   $$\\lambda_{\\min} = \\frac{c}{\\nu_{\\max}} = \\frac{3.0 \\times 10^8\\text{ m s}^{-1}}{12 \\times 10^6\\text{ s}^{-1}} = 25\\text{ m}$$
   Thus, the corresponding wavelength band is **$25\\text{ m}$ to $40\\text{ m}$**.
[/DERIVATION]

[RESULT]
$$\\text{(A) } \\vec{E}, \\vec{B} \\text{ lie in the } x\\text{-}y \\text{ plane } (\\vec{E}\\perp\\vec{B}, \\; \\vec{E}\\times\\vec{B} \\parallel +\\hat{k}), \\quad \\lambda = 10\\text{ m}; \\qquad \\text{(B) Wavelength Band: } 25\\text{ m to } 40\\text{ m}$$
[/RESULT]

[TIP]
**Right-Hand Cross Product Check:** Never state merely that "$\\vec{E}$ and $\\vec{B}$ lie in the $x$-$y$ plane"—for full marks in CBSE, explicitly mention both conditions: (1) $\\vec{E} \\perp \\vec{B}$ in the $x$-$y$ plane, and (2) $\\vec{E} \\times \\vec{B}$ is directed along $+\\hat{k}$.
[/TIP]`,
  },

  /* ------------------------------------------------------------------------
     CHAPTER 9: RAY OPTICS AND OPTICAL INSTRUMENTS (5 ADDITIONAL EXERCISES)
     ------------------------------------------------------------------------ */
  {
    id: 'xii-9-ex-5',
    classLevel: 'XII',
    chapterNum: 9,
    category: 'Selected NCERT Exercises',
    title:
      'NCERT Exercise 9.3 — Real & Apparent Depth of a Needle in a Liquid Tank and Microscope Refocusing Shift ($\\Delta h = h_{\\text{app},1} - h_{\\text{app},2}$)',
    sourceBadge: 'NCERT Class XII • Board High-Yield',
    pyqTag: 'CBSE Board • 3M Numerical',
    content: `[STATEMENT]
A tank is filled with water to a height of $h_{\\text{real}} = 12.5\\text{ cm}$. The apparent depth of a needle lying at the bottom of the tank is measured by a microscope to be $h_{\\text{app,1}} = 9.4\\text{ cm}$.
(a) What is the refractive index $n_w$ of water?
(b) If water is replaced by a liquid of refractive index $n_l = 1.63$ up to the same height ($12.5\\text{ cm}$), by what distance and in which direction would the microscope have to be moved to focus on the needle again?
[/STATEMENT]

[DERIVATION]
**Part (a): Refractive Index of Water ($n_w$) from Real and Apparent Depth:**
For near-normal viewing from air ($n_{\\text{air}} = 1$) into a denser medium of refractive index $n_w$:
$$n_w = \\frac{\\text{Real depth } (h_{\\text{real}})}{\\text{Apparent depth } (h_{\\text{app,1}})}$$
Substituting $h_{\\text{real}} = 12.5\\text{ cm}$ and $h_{\\text{app,1}} = 9.4\\text{ cm}$:
$$n_w = \\frac{12.5\\text{ cm}}{9.4\\text{ cm}} \\approx 1.33$$

---

**Part (b): New Apparent Depth in Liquid ($n_l = 1.63$) & Microscope Displacement:**
1. **New Apparent Depth ($h_{\\text{app,2}}$) When Filled with Liquid of $n_l = 1.63$:**
   $$h_{\\text{app,2}} = \\frac{h_{\\text{real}}}{n_l} = \\frac{12.5\\text{ cm}}{1.63} \\approx 7.67\\text{ cm}$$
2. **Distance and Direction Through Which the Microscope Must Be Moved:**
   Because $n_l = 1.63 > n_w = 1.33$, the virtual image of the needle is raised **higher** toward the free surface (from $9.4\\text{ cm}$ below the surface to $7.67\\text{ cm}$ below the surface).
   Therefore, to refocus on the needle, the microscope must be moved **upward** (away from the bottom) by a distance:
   $$\\Delta d = h_{\\text{app,1}} - h_{\\text{app,2}} = 9.4\\text{ cm} - 7.67\\text{ cm} = 1.73\\text{ cm} \\approx 1.7\\text{ cm}$$
[/DERIVATION]

[RESULT]
$$\\text{(a) } n_w = \\frac{12.5}{9.4} = 1.33; \\qquad \\text{(b) New apparent depth } = 7.67\\text{ cm}, \\text{ microscope moved UPWARD by } 1.73\\text{ cm}$$
[/RESULT]

[TIP]
**Normal Shift Formula:** The upward apparent shift of an object at the bottom of a slab/tank of thickness $h$ and refractive index $n$ is $\\Delta y = h\\left(1 - \\frac{1}{n}\\right)$. Higher refractive index $n$ always produces a **smaller apparent depth** and a **larger upward shift**!
[/TIP]`,
  },

  {
    id: 'xii-9-ex-6',
    classLevel: 'XII',
    chapterNum: 9,
    category: 'Selected NCERT Exercises',
    title:
      'NCERT Exercise 9.7 (Rationalised) — Designing an Equiconvex Lens Using the Lens Maker’s Formula ($R = 2(n - 1)f$)',
    sourceBadge: 'NCERT Class XII • Board High-Yield',
    pyqTag: 'CBSE Board • 2M/3M Numerical (Repeated 6×)',
    content: `[STATEMENT]
Double-convex lenses are to be manufactured from a glass of refractive index $n = 1.55$, with both faces of the same radius of curvature ($|R_1| = |R_2| = R$). What is the radius of curvature $R$ required if the focal length is to be $f = 20\\text{ cm}$?
[/STATEMENT]

[DERIVATION]
**1. Cartesian Sign Convention for a Double-Convex (Equiconvex) Lens:**
Let light be incident from left to right:
- The first refracting surface is convex toward the incident light, so its centre of curvature lies to the right:
  $$R_1 = +R$$
- The second refracting surface has its centre of curvature to the left:
  $$R_2 = -R$$
- The focal length of a converging lens is positive:
  $$f = +20\\text{ cm}, \\qquad n = 1.55$$

**2. Application of the Lens Maker’s Formula:**
$$\\frac{1}{f} = (n - 1)\\left(\\frac{1}{R_1} - \\frac{1}{R_2}\\right)$$
Substituting $R_1 = +R$ and $R_2 = -R$:
$$\\frac{1}{f} = (n - 1)\\left(\\frac{1}{R} - \\frac{1}{-R}\\right) = (n - 1)\\left(\\frac{2}{R}\\right) \\implies R = 2(n - 1)f$$

**3. Numerical Substitution:**
Substituting $n = 1.55$ and $f = 20\\text{ cm}$:
$$R = 2 \\times (1.55 - 1) \\times 20\\text{ cm} = 2 \\times 0.55 \\times 20\\text{ cm} = 22.0\\text{ cm}$$
[/DERIVATION]

[RESULT]
$$R = 2(n - 1)f = 2(1.55 - 1)(20\\text{ cm}) = 22.0\\text{ cm}$$
[/RESULT]

[TIP]
**Handy Equiconvex & Plano-Convex Shortcuts:**
- **Equiconvex Lens** ($R_1 = +R, R_2 = -R$): $f = \\frac{R}{2(n - 1)}$ (for crown glass $n = 1.5$, $f = R$).
- **Plano-Convex Lens** ($R_1 = +R, R_2 = \\infty$): $f = \\frac{R}{n - 1}$ (for crown glass $n = 1.5$, $f = 2R$).
Cutting an equiconvex lens vertically into two plano-convex halves **doubles** the focal length of each half ($f' = 2f$)!
[/TIP]`,
  },

  {
    id: 'xii-9-ex-7',
    classLevel: 'XII',
    chapterNum: 9,
    category: 'Selected NCERT Exercises',
    title:
      'NCERT Exercise 9.8 (Rationalised) — Convergent Beam Intercepted by a Convex or Concave Lens (Virtual Object at $u = +12\\text{ cm}$)',
    sourceBadge: 'NCERT Class XII • Board High-Yield',
    pyqTag: 'CBSE Board • 3M Sure-Shot (Repeated 7×)',
    content: `[STATEMENT]
A beam of light converges at a point $P$. Now a lens is placed in the path of the convergent beam $12\\text{ cm}$ from $P$. At what point does the beam converge if the lens is:
(a) a convex lens of focal length $20\\text{ cm}$, and
(b) a concave lens of focal length $16\\text{ cm}$?
[/STATEMENT]

[DERIVATION]
**1. Virtual Object Concept & Sign of Object Distance ($u$):**
Take the direction of the incident convergent rays as positive (left to right). In the absence of the lens, the rays would meet at point $P$ located $12\\text{ cm}$ **to the right (behind)** the optical centre $O$ of the interposed lens.
Thus, point $P$ acts as a **virtual object** with positive object distance:
$$u = +12\\text{ cm}$$

---

**Part (a): Convex Lens of Focal Length $f = +20\\text{ cm}$ Interposed $12\\text{ cm}$ Before $P$:**
Using the thin lens formula $\\frac{1}{v} - \\frac{1}{u} = \\frac{1}{f}$:
$$\\frac{1}{v} = \\frac{1}{f} + \\frac{1}{u} = \\frac{1}{+20} + \\frac{1}{+12} = \\frac{3 + 5}{60} = \\frac{8}{60} = \\frac{2}{15}\\text{ cm}^{-1}$$
$$v = +\\frac{15}{2}\\text{ cm} = +7.5\\text{ cm}$$
Since $v > 0$, the convex lens increases convergence so the beam converges closer to the lens, forming a **real image at $7.5\\text{ cm}$ to the right of the lens**.

---

**Part (b): Concave Lens of Focal Length $f = -16\\text{ cm}$ Interposed $12\\text{ cm}$ Before $P$:**
Substituting $u = +12\\text{ cm}$ and $f = -16\\text{ cm}$ into the thin lens formula:
$$\\frac{1}{v} = \\frac{1}{f} + \\frac{1}{u} = \\frac{1}{-16} + \\frac{1}{+12} = \\frac{-3 + 4}{48} = +\\frac{1}{48}\\text{ cm}^{-1}$$
$$v = +48\\text{ cm}$$
Even though a concave lens is diverging, because the virtual object distance $u = 12\\text{ cm}$ is less than the focal length magnitude $|f| = 16\\text{ cm}$, the rays remain convergent after refraction and form a **real image at $48\\text{ cm}$ to the right of the lens**.
[/DERIVATION]

[RESULT]
$$\\text{Virtual Object } u = +12\\text{ cm}: \\qquad \\text{(a) Convex } (f = +20\\text{ cm}): v = +7.5\\text{ cm}; \\qquad \\text{(b) Concave } (f = -16\\text{ cm}): v = +48\\text{ cm}$$
[/RESULT]

[TIP]
**Can a Concave Lens Ever Form a Real Image?**
**Yes!** While a concave lens always forms a virtual image of a **real object** ($u < 0$), it forms a **real image** ($v > 0$) of a **virtual object** ($0 < u < |f|$) whenever a converging beam is intercepted within its focal length!
[/TIP]`,
  },

  {
    id: 'xii-9-ex-8',
    classLevel: 'XII',
    chapterNum: 9,
    category: 'Selected NCERT Exercises',
    title:
      'NCERT Exercise 9.10 (Rationalised) — Equivalent Focal Length & Optical Power of a Convex Lens ($f_1 = +30\\text{ cm}$) in Contact with a Concave Lens ($f_2 = -20\\text{ cm}$)',
    sourceBadge: 'NCERT Class XII • Board High-Yield',
    pyqTag: 'CBSE Board • 2M/3M Numerical',
    content: `[STATEMENT]
What is the equivalent focal length $F$ and optical power $P$ of a convex lens of focal length $30\\text{ cm}$ in contact with a concave lens of focal length $20\\text{ cm}$? Is the system a converging or a diverging lens? Ignore thickness of the lenses.
[/STATEMENT]

[DERIVATION]
**1. Focal Lengths with Sign Convention:**
- Convex (converging) lens:
  $$f_1 = +30\\text{ cm} = +0.30\\text{ m}$$
- Concave (diverging) lens:
  $$f_2 = -20\\text{ cm} = -0.20\\text{ m}$$

**2. Equivalent Focal Length ($F$) of Two Thin Lenses in Contact:**
For two coaxial thin lenses in contact, the combined focal length $F$ is given by:
$$\\frac{1}{F} = \\frac{1}{f_1} + \\frac{1}{f_2}$$
Substituting $f_1 = +30\\text{ cm}$ and $f_2 = -20\\text{ cm}$:
$$\\frac{1}{F} = \\frac{1}{+30} + \\frac{1}{-20} = \\frac{2 - 3}{60} = -\\frac{1}{60}\\text{ cm}^{-1}$$
$$F = -60\\text{ cm} = -0.60\\text{ m}$$

**3. Equivalent Optical Power ($P$) and Nature of the Combination:**
$$P = \\frac{1}{F(\\text{in m})} = \\frac{100}{F(\\text{in cm})} = \\frac{100}{-60}\\text{ D} = -1.67\\text{ D}$$
Because the equivalent focal length $F = -60\\text{ cm}$ and power $P = -1.67\\text{ D}$ are **negative** (the shorter-focal-length concave lens has greater optical power $|P_2| = 5.0\\text{ D} > P_1 = 3.33\\text{ D}$), the combination behaves as a **diverging lens**.
[/DERIVATION]

[RESULT]
$$F = -60\\text{ cm} = -0.60\\text{ m}, \\qquad P = -1.67\\text{ D} \\quad (\\text{Diverging Lens System})$$
[/RESULT]

[TIP]
**Which Lens Dominates a Contact Combination?**
Since optical power is inversely proportional to focal length ($P = 1/f$), the lens with the **smaller focal length magnitude $|f|$** always has the **larger optical power $|P|$** and determines the converging/diverging nature of the combination!
[/TIP]`,
  },

  {
    id: 'xii-9-ex-9',
    classLevel: 'XII',
    chapterNum: 9,
    category: 'Selected NCERT Exercises',
    title:
      'NCERT Exercise 9.14 (Rationalised) — Angle of Incidence on a $60^{\\circ}$ Glass Prism ($n = 1.524$) for Just Total Internal Reflection at the Second Face',
    sourceBadge: 'NCERT Class XII • Board High-Yield',
    pyqTag: 'CBSE Board • 3M Sure-Shot (Repeated 6×)',
    content: `[STATEMENT]
At what angle $i_1$ should a ray of light be incident on the first face of a prism of refracting angle $A = 60^{\\circ}$ so that it **just suffers total internal reflection** at the second refracting face? The refractive index of the material of the prism is $n = 1.524$.
[/STATEMENT]

[DERIVATION]
**1. Critical Angle ($i_c$) of the Prism Material ($n = 1.524$):**
For a ray inside the prism just suffering total internal reflection (grazing emergence, $e = 90^{\\circ}$) at the second face, the internal angle of incidence $r_2$ on the second face must equal the critical angle $i_c$:
$$\\sin r_2 = \\sin i_c = \\frac{1}{n} = \\frac{1}{1.524} \\approx 0.6562$$
Looking up the inverse sine:
$$r_2 = i_c = \\sin^{-1}(0.6562) \\approx 41^{\\circ}$$

**2. Angle of Refraction ($r_1$) at the First Face:**
In any triangular prism of refracting angle $A = 60^{\\circ}$, the interior refraction angles obey $r_1 + r_2 = A$:
$$r_1 = A - r_2 = 60^{\\circ} - 41^{\\circ} = 19^{\\circ}$$

**3. Required Angle of Incidence ($i_1$) at the First Face by Snell’s Law:**
Applying Snell’s law at the first face ($1 \\cdot \\sin i_1 = n \\sin r_1$):
$$\\sin i_1 = n \\sin r_1 = 1.524 \\times \\sin 19^{\\circ} = 1.524 \\times 0.3256 \\approx 0.4962$$
Taking the inverse sine gives:
$$i_1 = \\sin^{-1}(0.4962) \\approx 29.75^{\\circ} \\approx 30^{\\circ}$$
[/DERIVATION]

[RESULT]
$$i_c = 41^{\\circ}, \\qquad r_1 = A - i_c = 19^{\\circ}, \\qquad i_1 = \\sin^{-1}(n \\sin 19^{\\circ}) \\approx 29.75^{\\circ} \\approx 30^{\\circ}$$
[/RESULT]

[TIP]
**What Happens if the Incident Angle $i_1$ is Decreased Below $29.75^{\\circ}$ or Increased Above $29.75^{\\circ}$?**
- If **$i_1 < 29.75^{\\circ}$**: Then $r_1 < 19^{\\circ}$, so $r_2 = 60^{\\circ} - r_1 > 41^{\\circ} = i_c$, and the ray undergoes **Total Internal Reflection** inside the prism!
- If **$i_1 > 29.75^{\\circ}$**: Then $r_1 > 19^{\\circ}$, so $r_2 < i_c$, and the ray **emerges into air** through the second face.
[/TIP]`,
  },
];
