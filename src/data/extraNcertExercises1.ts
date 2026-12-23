import { PhysicsEntry } from './types';

/* ==========================================================================
   EXTRA RATIONALISED NCERT EXERCISES — PART 1 (CLASS XII CHAPTERS 1 TO 4)
   4 Additional Rationalised NCERT Exercises per Chapter (Reaching 8 Total/Ch)
   ========================================================================== */

export const EXTRA_NCERT_EXERCISES_PART1_ENTRIES: PhysicsEntry[] = [
  /* ------------------------------------------------------------------------
     CHAPTER 1: ELECTRIC CHARGES AND FIELDS (4 ADDITIONAL NCERT EXERCISES)
     ------------------------------------------------------------------------ */
  {
    id: 'xii-1-ex-5',
    classLevel: 'XII',
    chapterNum: 1,
    category: 'Selected NCERT Exercises',
    title:
      'NCERT Exercise 1.6 (Rationalised) — Net Electrostatic Force on a Central Charge in a Square Array of Four Point Charges (Symmetry Cancellation)',
    sourceBadge: 'NCERT Class XII • Board High-Yield',
    pyqTag: 'CBSE Board • 3M Numerical',
    content: `[STATEMENT]
Four point charges $q_A = 2\\text{ }\\mu\\text{C}$, $q_B = -5\\text{ }\\mu\\text{C}$, $q_C = 2\\text{ }\\mu\\text{C}$, and $q_D = -5\\text{ }\\mu\\text{C}$ are located at the corners of a square $ABCD$ of side $a = 10\\text{ cm}$. What is the force on a charge of $q_0 = 1\\text{ }\\mu\\text{C}$ placed at the centre $O$ of the square?
[/STATEMENT]

[DERIVATION]
**1. Geometry of the Square $ABCD$:**
Let the square $ABCD$ have side $a = 10\\text{ cm} = 0.10\\text{ m}$ and centre $O$ (the intersection of the two diagonals $AC$ and $BD$).
- Length of each diagonal:
  $$AC = BD = a\\sqrt{2} = 10\\sqrt{2}\\text{ cm}$$
- Distance of the centre $O$ from each of the four vertices $A, B, C, D$:
  $$r = OA = OB = OC = OD = \\frac{a\\sqrt{2}}{2} = \\frac{a}{\\sqrt{2}} = \\frac{0.10}{\\sqrt{2}}\\text{ m}$$

**2. Pairwise Force Analysis on the Central Test Charge $q_0 = +1\\text{ }\\mu\\text{C}$ at $O$:**
By the **Principle of Superposition**, the net force on $q_0$ is the vector sum of the four Coulomb forces:
$$\\vec{F}_{\\text{net}} = \\vec{F}_{OA} + \\vec{F}_{OC} + \\vec{F}_{OB} + \\vec{F}_{OD}$$

- **Forces Due to Diagonal Pair $q_A = +2\\text{ }\\mu\\text{C}$ and $q_C = +2\\text{ }\\mu\\text{C}$:**
  Both $q_A$ and $q_C$ are equal positive charges ($+2\\text{ }\\mu\\text{C}$) at equal distance $r$ on opposite ends of diagonal $AC$. Both repel $q_0 = +1\\text{ }\\mu\\text{C}$ with equal magnitudes in **opposite directions** ($\\vec{F}_{OA}$ points along $\\overrightarrow{OC}$ and $\\vec{F}_{OC}$ points along $\\overrightarrow{OA}$):
  $$|\\vec{F}_{OA}| = |\\vec{F}_{OC}| = \\frac{1}{4\\pi\\varepsilon_0}\\frac{|q_A q_0|}{r^2} \\implies \\vec{F}_{OA} + \\vec{F}_{OC} = \\vec{0}$$

- **Forces Due to Diagonal Pair $q_B = -5\\text{ }\\mu\\text{C}$ and $q_D = -5\\text{ }\\mu\\text{C}$:**
  Both $q_B$ and $q_D$ are equal negative charges ($-5\\text{ }\\mu\\text{C}$) at equal distance $r$ on opposite ends of diagonal $BD$. Both attract $q_0 = +1\\text{ }\\mu\\text{C}$ with equal magnitudes in **opposite directions** ($\\vec{F}_{OB}$ points along $\\overrightarrow{OB}$ and $\\vec{F}_{OD}$ points along $\\overrightarrow{OD}$):
  $$|\\vec{F}_{OB}| = |\\vec{F}_{OD}| = \\frac{1}{4\\pi\\varepsilon_0}\\frac{|q_B q_0|}{r^2} \\implies \\vec{F}_{OB} + \\vec{F}_{OD} = \\vec{0}$$

**3. Resultant Electrostatic Force at Centre $O$:**
$$\\vec{F}_{\\text{net}} = (\\vec{F}_{OA} + \\vec{F}_{OC}) + (\\vec{F}_{OB} + \\vec{F}_{OD}) = \\vec{0} + \\vec{0} = \\vec{0}\\text{ N}$$
[/DERIVATION]

[RESULT]
$$\\vec{F}_{\\text{net}} = \\vec{0}\\text{ N} \\quad (\\text{Zero resultant force by diagonal charge symmetry } q_A = q_C \\text{ and } q_B = q_D)$$
[/RESULT]

[TIP]
**CBSE General Symmetry Rule:** Whenever diametrically opposite vertices of any regular polygon carry equal charges ($q_A = q_C$ and $q_B = q_D$), the net electric field $\\vec{E}_O$ at the geometric centre is identically **zero**, so **any** charge $q_0$ placed at the centre experiences zero net force! However, the electrostatic potential $V_O = \\frac{1}{4\\pi\\varepsilon_0 r}(q_A + q_B + q_C + q_D)$ is non-zero because $2 + (-5) + 2 + (-5) = -6\\text{ }\\mu\\text{C} \\neq 0$.
[/TIP]`,
  },

  {
    id: 'xii-1-ex-6',
    classLevel: 'XII',
    chapterNum: 1,
    category: 'Selected NCERT Exercises',
    title:
      'NCERT Exercise 1.14 — Parabolic Tracks of Three Charged Particles in a Uniform Transverse Electric Field & Charge-to-Mass Ratio ($|q|/m$)',
    sourceBadge: 'NCERT Class XII • Board High-Yield',
    pyqTag: 'CBSE Board • 2M/3M Conceptual & Derivation',
    content: `[STATEMENT]
Figure 1.33 (NCERT) shows tracks of three charged particles $1$, $2$, and $3$ projected horizontally with identical initial speed $v_x$ into a region of uniform vertical electrostatic field $\\vec{E}$ between two parallel plates (upper plate positively charged $+$, lower plate negatively charged $-$).
- Particles $1$ and $2$ deflect **upward** toward the positive upper plate.
- Particle $3$ deflects **downward** toward the negative lower plate, and achieves the **largest vertical deflection** $|y|$ at the exit edge $x = L$ of the plates.

(a) Give the signs of the three charges $1$, $2$, and $3$.
(b) Derive the vertical deflection equation $y = \\frac{1}{2}\\left(\\frac{q E}{m}\\right)\\left(\\frac{x}{v_x}\\right)^2$ and determine which particle has the highest charge-to-mass ratio ($|q|/m$).
[/STATEMENT]

[DERIVATION]
**Part (a): Signs of the Three Charges ($1$, $2$, and $3$):**
Since opposite charges attract and like charges repel:
1. **Particles $1$ and $2$** curve **upward** toward the positively charged upper plate (opposite to the downward electric field $\\vec{E}$). Therefore, particles **$1$ and $2$ are negatively charged** ($q_1 < 0, q_2 < 0$).
2. **Particle $3$** curves **downward** toward the negatively charged lower plate (along the direction of $\\vec{E}$). Therefore, particle **$3$ is positively charged** ($q_3 > 0$).

---

**Part (b): Derivation of Transverse Deflection & Highest Specific Charge ($|q|/m$):**
1. **Horizontal Motion (Uniform Velocity along $x$-axis):**
   There is no horizontal force ($a_x = 0$), so a particle entering with horizontal speed $v_x$ covers horizontal distance $x$ in time:
   $$t = \\frac{x}{v_x}$$
2. **Vertical Motion (Uniform Electrostatic Acceleration along $y$-axis):**
   A particle of charge $q$ and mass $m$ experiences a constant vertical electrostatic force $F_y = |q| E$, producing vertical acceleration:
   $$a_y = \\frac{F_y}{m} = \\frac{|q| E}{m}$$
   Since the particle enters horizontally ($u_y = 0$), its vertical deflection $|y|$ after travelling horizontal distance $x$ is:
   $$|y| = u_y t + \\frac{1}{2} a_y t^2 = \\frac{1}{2}\\left(\\frac{|q| E}{m}\\right)\\left(\\frac{x}{v_x}\\right)^2$$
3. **Proportionality with Charge-to-Mass Ratio ($|q|/m$):**
   For particles entering with the same horizontal velocity $v_x$ in the same electric field $E$ over the same plate length $x = L$:
   $$|y| \\propto \\frac{|q|}{m}$$
   Because **Particle $3$** undergoes the **maximum vertical deflection** $|y_3| > |y_2|, |y_1|$, **Particle $3$ has the highest charge-to-mass ratio ($|q|/m$)**.
[/DERIVATION]

[RESULT]
$$\\text{(a) Particles } 1 \\text{ \\& } 2: \\text{Negative } (-); \\quad \\text{Particle } 3: \\text{Positive } (+). \\qquad \\text{(b) } |y| = \\frac{1}{2}\\left(\\frac{|q|E}{m}\\right)\\frac{x^2}{v_x^2} \\propto \\frac{|q|}{m} \\implies \\text{Particle } 3 \\text{ has maximum } \\frac{|q|}{m}$$
[/RESULT]

[TIP]
**What if the Particles Enter with Identical Kinetic Energy $K$ Instead of Identical Speed $v_x$?**
If two particles enter with the same kinetic energy $K = \\frac{1}{2}m v_x^2$, then $m v_x^2 = 2K$, and the deflection becomes $|y| = \\frac{|q| E x^2}{4 K} \\propto |q|$ (independent of mass $m$!). Always check whether the problem specifies **same initial velocity** ($y \\propto |q|/m$) or **same kinetic energy / accelerating potential**!
[/TIP]`,
  },

  {
    id: 'xii-1-ex-7',
    classLevel: 'XII',
    chapterNum: 1,
    category: 'Selected NCERT Exercises',
    title:
      'NCERT Exercise 1.17 & 1.18 — Gauss’s Law for a Black Box & Electric Flux of a Point Charge Above the Centre of a Square ($\Phi_E = \\frac{q}{6\\varepsilon_0}$)',
    sourceBadge: 'NCERT Class XII • Board High-Yield',
    pyqTag: 'CBSE Board • 3M Numerical (Repeated 5×)',
    content: `[STATEMENT]
**(A) NCERT Exercise 1.17 (Black Box Flux):** Careful measurement of the electric field at the surface of a black box indicates that the net outward flux through the surface of the box is $\\Phi_E = 8.0 \\times 10^3\\text{ N m}^2\\text{ C}^{-1}$.
(a) What is the net charge inside the box?
(b) If the net outward flux through the surface of the box were zero, could you conclude that there were no charges inside the box? Why or why not?

**(B) NCERT Exercise 1.18 (Point Charge Above a Square):** A point charge $+10\\text{ }\\mu\\text{C}$ is at a distance $d/2 = 5\\text{ cm}$ directly above the centre of a square of side $d = 10\\text{ cm}$. What is the magnitude of the electric flux through the square? *(Hint: Think of the square as one face of a cube with edge $10\\text{ cm}$.)*
[/STATEMENT]

[DERIVATION]
**Part (A): NCERT Exercise 1.17 — Net Charge Inside the Black Box:**
1. **(a) Net Enclosed Charge ($q_{\\text{enc}}$):**
   By Gauss’s Law, $\\Phi_E = \\frac{q_{\\text{enc}}}{\\varepsilon_0}$. Substituting $\\Phi_E = 8.0 \\times 10^3\\text{ N m}^2\\text{ C}^{-1}$ and $\\varepsilon_0 = 8.854 \\times 10^{-12}\\text{ C}^2\\text{ N}^{-1}\\text{ m}^{-2}$:
   $$q_{\\text{enc}} = \\varepsilon_0 \\Phi_E = (8.854 \\times 10^{-12}) \\times (8.0 \\times 10^3) = 7.08 \\times 10^{-8}\\text{ C} \\approx 0.071\\text{ }\\mu\\text{C}$$
2. **(b) Interpretation of Zero Net Flux ($\\Phi_E = 0$):**
   **No.** We cannot conclude that there are no charges inside the box; we can only conclude that the **algebraic sum (net charge)** inside the box is zero ($\\sum q_{\\text{inside}} = 0$). For example, the box could contain one or more electric dipoles (equal and opposite charges $+q$ and $-q$) whose fluxes cancel out.

---

**Part (B): NCERT Exercise 1.18 — Flux Through a Square of Side $10\\text{ cm}$:**
1. **Constructing a Symmetric Gaussian Cube of Edge $d = 10\\text{ cm}$:**
   Since the point charge $q = +10\\text{ }\\mu\\text{C} = 1.0 \\times 10^{-5}\\text{ C}$ lies at distance $5\\text{ cm} = \\frac{d}{2}$ directly above the centre of the square of side $d = 10\\text{ cm}$, we imagine a closed **Gaussian cube** of edge $d = 10\\text{ cm}$ having the given square as its bottom face, so the charge $q$ sits at the **exact geometric centre** of the cube.
2. **Total Flux Through All 6 Identical Faces of the Cube:**
   By Gauss’s Law, the total electric flux emerging through the entire closed cube is:
   $$\\Phi_{\\text{cube}} = \\frac{q}{\\varepsilon_0}$$
3. **Flux Through One Square Face by 6-Fold Cubic Symmetry:**
   Because the centre of the cube is equidistant and symmetric with respect to all $6$ identical square faces, one-sixth of the total flux passes through the given square:
   $$\\Phi_{\\text{square}} = \\frac{\\Phi_{\\text{cube}}}{6} = \\frac{q}{6\\varepsilon_0} = \\frac{1.0 \\times 10^{-5}\\text{ C}}{6 \\times 8.854 \\times 10^{-12}\\text{ C}^2\\text{ N}^{-1}\\text{ m}^{-2}} \\approx 1.88 \\times 10^5\\text{ N m}^2\\text{ C}^{-1}$$
[/DERIVATION]

[RESULT]
$$\\text{(A) } q_{\\text{enc}} = 0.071\\text{ }\\mu\\text{C}; \\quad \\Phi_E = 0 \\implies q_{\\text{net}} = 0 \\text{ (dipoles may be present)}. \\qquad \\text{(B) } \\Phi_{\\text{square}} = \\frac{q}{6\\varepsilon_0} = 1.88 \\times 10^5\\text{ N m}^2\\text{ C}^{-1}$$
[/RESULT]

[TIP]
**Independence from Square Size $d$ (as long as distance is $d/2$):** Notice that in $\\Phi_{\\text{square}} = \\frac{q}{6\\varepsilon_0}$, the side length $d = 10\\text{ cm}$ cancels out! Whether it is a charge at height $5\\text{ cm}$ above a $10\\text{ cm}$ square or at height $a/2$ above a square of side $a$, the solid angle subtended at the charge is always $\\frac{4\\pi}{6} = \\frac{2\\pi}{3}\\text{ sr}$, so the flux is always $\\frac{q}{6\\varepsilon_0}$.
[/TIP]`,
  },

  {
    id: 'xii-1-ex-8',
    classLevel: 'XII',
    chapterNum: 1,
    category: 'Selected NCERT Exercises',
    title:
      'NCERT Exercise 1.23 & 1.24 — Linear Charge Density of an Infinite Wire & Electric Field of Two Oppositely Charged Parallel Metal Plates',
    sourceBadge: 'NCERT Class XII • Board High-Yield',
    pyqTag: 'CBSE Board • 3M Numerical',
    content: `[STATEMENT]
**(A) NCERT Exercise 1.23 (Infinite Line Charge):** An infinite line charge produces a radial electric field of $E = 9 \\times 10^4\\text{ N C}^{-1}$ at a perpendicular distance of $r = 2\\text{ cm}$. Calculate the linear charge density $\\lambda$.

**(B) NCERT Exercise 1.24 (Two Oppositely Charged Parallel Plates):** Two large, thin metal plates are parallel and close to each other. On their inner faces, the plates have surface charge densities of opposite signs and of magnitude $\\sigma = 17.0 \\times 10^{-22}\\text{ C m}^{-2}$. What is the electric field $\\vec{E}$:
(a) in the outer region of the first plate,
(b) in the outer region of the second plate, and
(c) between the plates?
[/STATEMENT]

[DERIVATION]
**Part (A): NCERT Exercise 1.23 — Linear Charge Density ($\\lambda$) of the Infinite Wire:**
1. The electric field at radial distance $r = 2\\text{ cm} = 0.02\\text{ m}$ from an infinitely long uniform line charge is:
   $$E = \\frac{\\lambda}{2\\pi\\varepsilon_0 r} = \\frac{2 k \\lambda}{r}$$
   where $k = \\frac{1}{4\\pi\\varepsilon_0} = 9 \\times 10^9\\text{ N m}^2\\text{ C}^{-2}$, so $2k = 1.8 \\times 10^{10}\\text{ N m}^2\\text{ C}^{-2}$.
2. Solving for $\\lambda$:
   $$\\lambda = \\frac{E \\cdot r}{2k} = \\frac{(9 \\times 10^4\\text{ N C}^{-1}) \\times (0.02\\text{ m})}{2 \\times 9 \\times 10^9\\text{ N m}^2\\text{ C}^{-2}} = 1.0 \\times 10^{-7}\\text{ C m}^{-1} = 0.10\\text{ }\\mu\\text{C m}^{-1}$$

---

**Part (B): NCERT Exercise 1.24 — Electric Field Due to Two Oppositely Charged Parallel Plates ($+\\sigma$ and $-\\sigma$):**
Let Plate 1 carry uniform surface charge density $+\\sigma$ and Plate 2 carry $-\\sigma$, where $\\sigma = 17.0 \\times 10^{-22}\\text{ C m}^{-2}$. Each large charged sheet produces a uniform field of magnitude $E_1 = E_2 = \\frac{\\sigma}{2\\varepsilon_0}$:
1. **(a) In the Outer Region of the First Plate (Region I, to the left of both plates):**
   The field $\\vec{E}_1$ due to $+\\sigma$ points away (leftward) and the field $\\vec{E}_2$ due to $-\\sigma$ points toward it (rightward). Since both have equal magnitude $\\frac{\\sigma}{2\\varepsilon_0}$ and opposite directions:
   $$E_{\\text{I}} = \\frac{\\sigma}{2\\varepsilon_0} - \\frac{\\sigma}{2\\varepsilon_0} = 0\\text{ N C}^{-1}$$
2. **(b) In the Outer Region of the Second Plate (Region III, to the right of both plates):**
   Similarly, $\\vec{E}_1$ points rightward and $\\vec{E}_2$ points leftward with equal magnitudes:
   $$E_{\\text{III}} = \\frac{\\sigma}{2\\varepsilon_0} - \\frac{\\sigma}{2\\varepsilon_0} = 0\\text{ N C}^{-1}$$
3. **(c) Between the Two Plates (Region II, from $+\\sigma$ toward $-\\sigma$):**
   Between the plates, both $\\vec{E}_1$ (away from $+\\sigma$) and $\\vec{E}_2$ (toward $-\\sigma$) point in the **same direction** (from the positive plate to the negative plate), so they add constructively:
   $$E_{\\text{II}} = \\frac{\\sigma}{2\\varepsilon_0} + \\frac{\\sigma}{2\\varepsilon_0} = \\frac{\\sigma}{\\varepsilon_0} = \\frac{17.0 \\times 10^{-22}\\text{ C m}^{-2}}{8.854 \\times 10^{-12}\\text{ C}^2\\text{ N}^{-1}\\text{ m}^{-2}} \\approx 1.92 \\times 10^{-10}\\text{ N C}^{-1}$$
[/DERIVATION]

[RESULT]
$$\\text{(A) } \\lambda = 0.10\\text{ }\\mu\\text{C m}^{-1}; \\qquad \\text{(B) Outer regions (a) \\& (b): } E = 0; \\quad \\text{Between plates (c): } E = \\frac{\\sigma}{\\varepsilon_0} = 1.92 \\times 10^{-10}\\text{ N C}^{-1}$$
[/RESULT]

[TIP]
**Why Use $\\frac{1}{2\\pi\\varepsilon_0} = 2k = 18 \\times 10^9$?** Never waste exam time dividing by $\\varepsilon_0 = 8.854 \\times 10^{-12}$ in line-charge problems! Multiplying top and bottom of $E = \\frac{\\lambda}{2\\pi\\varepsilon_0 r}$ by $2$ gives $E = \\frac{2 k \\lambda}{r} = \\frac{18 \\times 10^9 \\lambda}{r}$, which simplifies mentally in seconds.
[/TIP]`,
  },

  /* ------------------------------------------------------------------------
     CHAPTER 2: ELECTROSTATIC POTENTIAL AND CAPACITANCE (4 ADDITIONAL EXERCISES)
     ------------------------------------------------------------------------ */
  {
    id: 'xii-2-ex-5',
    classLevel: 'XII',
    chapterNum: 2,
    category: 'Selected NCERT Exercises',
    title:
      'NCERT Exercise 2.1 — Internal & External Zero-Potential Points on the Line Joining Two Point Charges ($5 \\times 10^{-8}\\text{ C}$ and $-3 \\times 10^{-8}\\text{ C}$)',
    sourceBadge: 'NCERT Class XII • Board High-Yield',
    pyqTag: 'CBSE Board • 3M Numerical (Repeated 6×)',
    content: `[STATEMENT]
Two charges $q_1 = 5 \\times 10^{-8}\\text{ C}$ and $q_2 = -3 \\times 10^{-8}\\text{ C}$ are located $d = 16\\text{ cm}$ apart. At what point(s) on the line joining the two charges is the electric potential zero? Take the potential at infinity to be zero.
[/STATEMENT]

[DERIVATION]
Let $q_1 = +5 \\times 10^{-8}\\text{ C}$ be at $A$ and $q_2 = -3 \\times 10^{-8}\\text{ C}$ be at $B$, separated by $AB = d = 16\\text{ cm}$. Since $|q_2| < |q_1|$ and the two charges have opposite signs, there are **two points** on the line $AB$ where $V = V_1 + V_2 = 0$: one **between** $A$ and $B$, and one **outside** $AB$ closer to the smaller-magnitude charge $q_2$.

**1. Case I — Internal Point $P_1$ Between $q_1$ and $q_2$ ($0 < x < 16\\text{ cm}$):**
Let $P_1$ be at distance $x$ (in $\\text{cm}$) from $q_1$, so its distance from $q_2$ is $(16 - x)\\text{ cm}$. Setting the net electrostatic potential at $P_1$ to zero:
$$V = \\frac{1}{4\\pi\\varepsilon_0}\\left(\\frac{q_1}{x} + \\frac{q_2}{16 - x}\\right) = 0$$
Substituting $q_1 = 5 \\times 10^{-8}\\text{ C}$ and $q_2 = -3 \\times 10^{-8}\\text{ C}$:
$$\\frac{5 \\times 10^{-8}}{x} - \\frac{3 \\times 10^{-8}}{16 - x} = 0 \\implies \\frac{5}{x} = \\frac{3}{16 - x}$$
$$5(16 - x) = 3x \\implies 80 - 5x = 3x \\implies 8x = 80 \\implies x = 10\\text{ cm}$$
So the first zero-potential point lies **$10\\text{ cm}$ from $q_1$ (and $6\\text{ cm}$ from $q_2$) between the two charges**.

---

**2. Case II — External Point $P_2$ on the Side of $q_2$ ($x' > 16\\text{ cm}$ from $q_1$):**
Let $P_2$ lie on the extended line $AB$ beyond $q_2$ at a distance $x'$ (in $\\text{cm}$) from $q_1$, so its distance from $q_2$ is $(x' - 16)\\text{ cm}$. Setting $V = 0$:
$$\\frac{1}{4\\pi\\varepsilon_0}\\left(\\frac{5 \\times 10^{-8}}{x'} - \\frac{3 \\times 10^{-8}}{x' - 16}\\right) = 0 \\implies \\frac{5}{x'} = \\frac{3}{x' - 16}$$
$$5(x' - 16) = 3x' \\implies 5x' - 80 = 3x' \\implies 2x' = 80 \\implies x' = 40\\text{ cm}$$
So the second zero-potential point lies **$40\\text{ cm}$ from $q_1$ (or $24\\text{ cm}$ away from $q_2$ on the side away from $q_1$)**.
[/DERIVATION]

[RESULT]
$$V = 0 \\text{ at two points on the line: (1) } x = 10\\text{ cm from } q_1 \\text{ (between the charges), and (2) } x' = 40\\text{ cm from } q_1 \\text{ (on the side of } q_2\\text{)}$$
[/RESULT]

[TIP]
**Common CBSE Mistake:** Students often find only the internal point ($x = 10\\text{ cm}$) and lose $1.5$ marks! Whenever two charges have **opposite signs and unequal magnitudes**, there are **always two** zero-potential points on their line of centres (internal: $x_1 = \\frac{|q_1|d}{|q_1| + |q_2|}$, external: $x_2 = \\frac{|q_1|d}{|q_1| - |q_2|}$), whereas there is only **one** zero-electric-field point (outside, closer to the smaller charge).
[/TIP]`,
  },

  {
    id: 'xii-2-ex-6',
    classLevel: 'XII',
    chapterNum: 2,
    category: 'Selected NCERT Exercises',
    title:
      'NCERT Exercise 2.2 — Electrostatic Potential & Electric Field at the Centre of a Regular Hexagon of Side $10\\text{ cm}$ Carrying $5\\text{ }\\mu\\text{C}$ at Each Vertex',
    sourceBadge: 'NCERT Class XII • Board High-Yield',
    pyqTag: 'CBSE Board • 2M/3M Numerical',
    content: `[STATEMENT]
A regular hexagon of side $a = 10\\text{ cm}$ has a charge $q = 5\\text{ }\\mu\\text{C}$ at each of its six vertices. Calculate the electrostatic potential $V$ (and compare with the net electric field $\\vec{E}$) at the centre $O$ of the hexagon.
[/STATEMENT]

[DERIVATION]
**1. Geometry of a Regular Hexagon of Side $a = 10\\text{ cm}$:**
A regular hexagon $ABCDEF$ is composed of **six equilateral triangles** meeting at the geometric centre $O$, each having all interior angles equal to $60^{\\circ}$.
Therefore, the distance $r$ from the centre $O$ to each of the six vertices equals the side length $a$ of the hexagon:
$$r = OA = OB = OC = OD = OE = OF = a = 10\\text{ cm} = 0.10\\text{ m}$$

**2. Electrostatic Potential $V_O$ at the Centre $O$ (Scalar Superposition):**
Electrostatic potential is a **scalar quantity**, so the potentials due to the six identical positive charges $q = 5\\text{ }\\mu\\text{C} = 5 \\times 10^{-6}\\text{ C}$ add algebraically without cancellation:
$$V_O = V_A + V_B + V_C + V_D + V_E + V_F = 6 \\times \\left(\\frac{1}{4\\pi\\varepsilon_0}\\frac{q}{r}\\right)$$
Substituting $\\frac{1}{4\\pi\\varepsilon_0} = 9 \\times 10^9\\text{ N m}^2\\text{ C}^{-2}$, $q = 5 \\times 10^{-6}\\text{ C}$, and $r = 0.10\\text{ m}$:
$$V_O = 6 \\times \\frac{(9 \\times 10^9) \\times (5 \\times 10^{-6})}{0.10} = 6 \\times 4.5 \\times 10^5\\text{ V} = 2.7 \\times 10^6\\text{ V}$$

**3. Comparison with Electric Field $\\vec{E}_O$ at the Centre $O$ (Vector Cancellation):**
Because opposite vertices $(A, D)$, $(B, E)$, and $(C, F)$ carry identical charges $+q$ at equal distances $r$, their electric field vectors at $O$ are equal and opposite in pairs, so:
$$\\vec{E}_O = \\vec{0}\\text{ N C}^{-1} \\quad \\text{even though} \\quad V_O = 2.7 \\times 10^6\\text{ V} \\neq 0$$
[/DERIVATION]

[RESULT]
$$V_O = \\frac{6 q}{4\\pi\\varepsilon_0 a} = 2.7 \\times 10^6\\text{ V} = 2.7\\text{ MV} \\qquad (\\text{while } \\vec{E}_O = \\vec{0})$$
[/RESULT]

[TIP]
**Classic CBSE Proof that $\\vec{E} = \\vec{0}$ Does NOT Imply $V = 0$:** This regular hexagon (or any uniformly charged spherical shell) is the standard textbook example when CBSE asks: *"Give an example of a point in space where the electric field $\\vec{E}$ is zero, but the electrostatic potential $V$ is non-zero."*
[/TIP]`,
  },

  {
    id: 'xii-2-ex-7',
    classLevel: 'XII',
    chapterNum: 2,
    category: 'Selected NCERT Exercises',
    title:
      'NCERT Exercise 2.5 — Scaling of Parallel-Plate Capacitance When Plate Separation is Halved and Dielectric ($K = 6$) is Inserted',
    sourceBadge: 'NCERT Class XII • Board High-Yield',
    pyqTag: 'CBSE Board • 2M Numerical',
    content: `[STATEMENT]
A parallel plate capacitor with air between the plates has a capacitance of $C_0 = 8\\text{ pF}$ ($1\\text{ pF} = 10^{-12}\\text{ F}$). What will be the capacitance if the distance between the plates is reduced by half, and the space between them is completely filled with a substance of dielectric constant (relative permittivity) $K = 6$?
[/STATEMENT]

[DERIVATION]
**1. Initial Air-Core Capacitance ($C_0$):**
For a parallel plate capacitor with plate area $A$, plate separation $d$, and air ($K_{\\text{air}} \\approx 1$) between the plates, the capacitance is:
$$C_0 = \\frac{\\varepsilon_0 A}{d} = 8\\text{ pF} \\quad \\text{--- (1)}$$

**2. Modified Capacitance ($C'$) After Halving $d$ and Inserting Dielectric ($K = 6$):**
- New plate separation:
  $$d' = \\frac{d}{2}$$
- Dielectric constant of the medium filling the space between the plates:
  $$K = 6$$
Substituting $d'$ and $K$ into the general parallel-plate capacitance formula:
$$C' = \\frac{K \\varepsilon_0 A}{d'} = \\frac{K \\varepsilon_0 A}{d / 2} = 2 K \\left(\\frac{\\varepsilon_0 A}{d}\\right) = 2 K C_0$$

**3. Numerical Evaluation:**
Substituting $K = 6$ and $C_0 = 8\\text{ pF}$:
$$C' = 2 \\times 6 \\times 8\\text{ pF} = 12 \\times 8\\text{ pF} = 96\\text{ pF} = 9.6 \\times 10^{-11}\\text{ F}$$
[/DERIVATION]

[RESULT]
$$C' = 2 K C_0 = 96\\text{ pF} = 9.6 \\times 10^{-11}\\text{ F}$$
[/RESULT]

[TIP]
**What if the Dielectric Slab Only Fills Half the Original Thickness ($t = d/2$) Without Moving the Plates?**
Do not confuse the two questions! If the plates remain at distance $d$ and a slab of thickness $t = d/2$ is inserted, then $C = \\frac{C_0}{1 - \\frac{1}{2}\\left(1 - \\frac{1}{K}\\right)} = \\frac{2 K C_0}{K + 1}$. Here in NCERT 2.5, the plate separation itself is reduced to $d/2$ and completely filled with dielectric, giving $C' = 2 K C_0$.
[/TIP]`,
  },

  {
    id: 'xii-2-ex-8',
    classLevel: 'XII',
    chapterNum: 2,
    category: 'Selected NCERT Exercises',
    title:
      'NCERT Exercise 2.8 & 2.9 — Parallel Plate Capacitor With Mica Dielectric ($K = 6$): Battery Connected vs. Battery Disconnected',
    sourceBadge: 'NCERT Class XII • Board High-Yield',
    pyqTag: 'CBSE Board • 5M Sure-Shot (Repeated 7×)',
    content: `[STATEMENT]
**(A) NCERT Exercise 2.8:** In a parallel plate capacitor with air between the plates, each plate has an area of $A = 6 \\times 10^{-3}\\text{ m}^2$ and the distance between the plates is $d = 3\\text{ mm}$. Calculate the capacitance of the capacitor. If this capacitor is connected to a $V_0 = 100\\text{ V}$ supply, what is the charge on each plate of the capacitor?

**(B) NCERT Exercise 2.9:** Explain what would happen if in the capacitor given in Exercise 2.8, a $3\\text{ mm}$ thick mica sheet (of dielectric constant $K = 6$) were inserted between the plates:
(a) while the voltage supply remains connected ($V = V_0 = \\text{constant}$).
(b) after the supply was disconnected ($Q = Q_0 = \\text{constant}$).
Compare the final Capacitance $C$, Voltage $V$, Charge $Q$, Electric Field $E$, and Stored Energy $U$ in both cases.
[/STATEMENT]

[DERIVATION]
**Part (A): NCERT Exercise 2.8 — Air-Core Capacitance ($C_0$) and Initial Charge ($Q_0$):**
Given $A = 6 \\times 10^{-3}\\text{ m}^2$, $d = 3\\text{ mm} = 3 \\times 10^{-3}\\text{ m}$, and $V_0 = 100\\text{ V}$:
1. **Capacitance ($C_0$):**
   $$C_0 = \\frac{\\varepsilon_0 A}{d} = \\frac{(8.854 \\times 10^{-12}\\text{ F m}^{-1}) \\times (6 \\times 10^{-3}\\text{ m}^2)}{3 \\times 10^{-3}\\text{ m}} = 17.71 \\times 10^{-12}\\text{ F} \\approx 18\\text{ pF}$$
2. **Initial Charge on Each Plate ($Q_0$):**
   $$Q_0 = C_0 V_0 = (1.771 \\times 10^{-11}\\text{ F}) \\times (100\\text{ V}) = 1.771 \\times 10^{-9}\\text{ C} \\approx 1.8\\text{ nC}$$
   *(And initial stored energy $U_0 = \\frac{1}{2}C_0 V_0^2 = \\frac{1}{2}(1.771 \\times 10^{-11})(100)^2 = 8.85 \\times 10^{-8}\\text{ J}$.)*

---

**Part (B): NCERT Exercise 2.9 — Inserting Mica Sheet ($K = 6$) filling $d = 3\\text{ mm}$:**
In **both** cases (a) and (b), capacitance is a purely geometric/material property and increases by a factor of $K = 6$:
$$C = K C_0 = 6 \\times 18\\text{ pF} = 108\\text{ pF} \\quad (\\text{or } 6 \\times 17.71\\text{ pF} = 106.3\\text{ pF})$$

1. **Case (a) — Voltage Supply Remains Connected ($V = V_0 = 100\\text{ V}$):**
   - **Potential Difference ($V$):** Remains constant at $V = V_0 = 100\\text{ V}$ (clamped by the battery).
   - **Charge on Plates ($Q$):** Additional charge flows from the battery so $Q$ increases $K$ times:
     $$Q = C V_0 = (K C_0) V_0 = K Q_0 = 6 \\times 1.8\\text{ nC} = 10.8\\text{ nC} = 1.08 \\times 10^{-8}\\text{ C}$$
   - **Electric Field ($E$):** $E = V_0 / d$ remains **unchanged**.
   - **Stored Energy ($U$):** Increases $K$ times: $U = \\frac{1}{2}C V_0^2 = K U_0 = 6 \\times 8.85 \\times 10^{-8}\\text{ J} = 5.31 \\times 10^{-7}\\text{ J}$.

2. **Case (b) — Supply is Disconnected Before Inserting Mica ($Q = Q_0 = 1.8\\text{ nC}$):**
   - **Charge on Plates ($Q$):** Remains conserved on the isolated plates at $Q = Q_0 = 1.8\\text{ nC}$.
   - **Potential Difference ($V$):** Decreases by a factor of $K = 6$:
     $$V = \\frac{Q_0}{C} = \\frac{Q_0}{K C_0} = \\frac{V_0}{K} = \\frac{100\\text{ V}}{6} \\approx 16.67\\text{ V}$$
   - **Electric Field ($E$):** Decreases by a factor of $K = 6$ ($E = E_0 / K$) due to opposing induced bound charges on the mica surfaces.
   - **Stored Energy ($U$):** Decreases by a factor of $K = 6$:
     $$U = \\frac{Q_0^2}{2 C} = \\frac{U_0}{K} = \\frac{8.85 \\times 10^{-8}\\text{ J}}{6} \\approx 1.48 \\times 10^{-8}\\text{ J}$$
[/DERIVATION]

[RESULT]
$$C_0 = 18\\text{ pF}, \\; Q_0 = 1.8\\text{ nC}, \\; C = 108\\text{ pF}; \\qquad \\text{(a) Connected: } V = 100\\text{ V}, \\; Q = 10.8\\text{ nC}, \\; U = 6U_0; \\qquad \\text{(b) Disconnected: } Q = 1.8\\text{ nC}, \\; V = 16.7\\text{ V}, \\; U = U_0/6$$
[/RESULT]

[TIP]
**Master CBSE Comparison Table for Inserting a Dielectric ($K > 1$):**
- **Battery Connected ($V = V_0$):** $C' = KC_0$, $V' = V_0$, $Q' = KQ_0$, $E' = E_0$, $U' = KU_0$.
- **Battery Disconnected ($Q = Q_0$):** $C' = KC_0$, $Q' = Q_0$, $V' = V_0/K$, $E' = E_0/K$, $U' = U_0/K$ (the missing energy $U_0 - U_0/K$ is spent as mechanical work pulling the dielectric slab into the fringe field!).
[/TIP]`,
  },

  /* ------------------------------------------------------------------------
     CHAPTER 3: CURRENT ELECTRICITY (4 ADDITIONAL NCERT EXERCISES)
     ------------------------------------------------------------------------ */
  {
    id: 'xii-3-ex-5',
    classLevel: 'XII',
    chapterNum: 3,
    category: 'Selected NCERT Exercises',
    title:
      'NCERT Exercise 3.1 — Maximum Short-Circuit Current Drawn from an Automobile Storage Battery ($I_{\\max} = \\varepsilon / r$)',
    sourceBadge: 'NCERT Class XII • Board High-Yield',
    pyqTag: 'CBSE Board • 2M Numerical',
    content: `[STATEMENT]
The storage battery of a car has an emf of $\\varepsilon = 12\\text{ V}$. If the internal resistance of the battery is $r = 0.4\\text{ }\\Omega$, what is the maximum current that can be drawn from the battery?
[/STATEMENT]

[DERIVATION]
**1. Current Delivered by a Cell of EMF $\\varepsilon$ and Internal Resistance $r$:**
When a battery of emf $\\varepsilon$ and internal resistance $r$ is connected across an external load resistance $R$, the circuit current is given by:
$$I = \\frac{\\varepsilon}{R + r}$$

**2. Condition for Maximum Current ($R = 0$):**
Since $R \\ge 0$, the denominator $(R + r)$ is minimum—and the current $I$ is **maximum**—when the external load resistance is reduced to zero ($R = 0\\text{ }\\Omega$, i.e., short-circuiting the terminals):
$$I_{\\max} = \\frac{\\varepsilon}{0 + r} = \\frac{\\varepsilon}{r}$$

**3. Numerical Substitution:**
Given $\\varepsilon = 12\\text{ V}$ and $r = 0.4\\text{ }\\Omega$:
$$I_{\\max} = \\frac{12\\text{ V}}{0.4\\text{ }\\Omega} = \\frac{120}{4}\\text{ A} = 30\\text{ A}$$
[/DERIVATION]

[RESULT]
$$I_{\\max} = \\frac{\\varepsilon}{r} = \\frac{12\\text{ V}}{0.4\\text{ }\\Omega} = 30\\text{ A}$$
[/RESULT]

[TIP]
**Maximum Current ($R = 0$) vs. Maximum Power Transfer ($R = r$):**
- **Maximum Current** occurs at $R = 0$, giving $I_{\\max} = \\frac{\\varepsilon}{r} = 30\\text{ A}$ (where terminal voltage $V = \\varepsilon - I_{\\max} r = 0\\text{ V}$).
- **Maximum External Power** $P_{\\max} = I^2 R$ occurs when the load matches the internal resistance ($R = r = 0.4\\text{ }\\Omega$), where $I = \\frac{\\varepsilon}{2r} = 15\\text{ A}$ and $P_{\\max} = \\frac{\\varepsilon^2}{4r} = 90\\text{ W}$.
[/TIP]`,
  },

  {
    id: 'xii-3-ex-6',
    classLevel: 'XII',
    chapterNum: 3,
    category: 'Selected NCERT Exercises',
    title:
      'NCERT Exercise 3.2 — External Load Resistance & Terminal Potential Difference of a Discharging Battery ($V = \\varepsilon - Ir$)',
    sourceBadge: 'NCERT Class XII • Board High-Yield',
    pyqTag: 'CBSE Board • 2M/3M Numerical',
    content: `[STATEMENT]
A battery of emf $\\varepsilon = 10\\text{ V}$ and internal resistance $r = 3\\text{ }\\Omega$ is connected to an external resistor $R$. If the current in the circuit is $I = 0.5\\text{ A}$, what is the resistance $R$ of the resistor? What is the terminal voltage $V$ of the battery when the circuit is closed?
[/STATEMENT]

[DERIVATION]
**1. Calculating External Load Resistance ($R$):**
Given $\\varepsilon = 10\\text{ V}$, $r = 3\\text{ }\\Omega$, and $I = 0.5\\text{ A}$. Applying Ohm’s law to the complete closed circuit:
$$I = \\frac{\\varepsilon}{R + r} \\implies R + r = \\frac{\\varepsilon}{I}$$
Substituting the numerical values:
$$R + 3 = \\frac{10\\text{ V}}{0.5\\text{ A}} = 20\\text{ }\\Omega \\implies R = 20\\text{ }\\Omega - 3\\text{ }\\Omega = 17\\text{ }\\Omega$$

**2. Calculating Terminal Voltage ($V$) When the Circuit is Closed:**
When a battery is discharging a current $I$ through an external circuit, its terminal potential difference $V$ is less than its open-circuit emf $\\varepsilon$ by the internal potential drop $I r$:
$$V = \\varepsilon - I r = 10\\text{ V} - (0.5\\text{ A})(3\\text{ }\\Omega) = 10\\text{ V} - 1.5\\text{ V} = 8.5\\text{ V}$$
*(Verification via external Ohm’s law: $V = I R = (0.5\\text{ A})(17\\text{ }\\Omega) = 8.5\\text{ V}$.)*
[/DERIVATION]

[RESULT]
$$R = 17\\text{ }\\Omega; \\qquad \\text{Closed-Circuit Terminal Voltage: } V = \\varepsilon - Ir = I R = 8.5\\text{ V}$$
[/RESULT]

[TIP]
**Why Does a Voltmeter Reading Drop When the Switch is Closed?**
- Switch **Open** ($I = 0$): The voltmeter reads the full **EMF** $\\varepsilon = 10\\text{ V}$.
- Switch **Closed** ($I = 0.5\\text{ A}$): The voltmeter reads the **terminal voltage** $V = \\varepsilon - Ir = 8.5\\text{ V}$. The difference $\\varepsilon - V = Ir = 1.5\\text{ V}$ is the "lost volts" dropped across the internal electrolyte resistance $r$.
[/TIP]`,
  },

  {
    id: 'xii-3-ex-7',
    classLevel: 'XII',
    chapterNum: 3,
    category: 'Selected NCERT Exercises',
    title:
      'NCERT Exercise 3.5 & 3.6 (Rationalised) — Temperature of a Heating Element from Resistance Change & Electrical Resistivity of a Wire',
    sourceBadge: 'NCERT Class XII • Board High-Yield',
    pyqTag: 'CBSE Board • 3M Numerical',
    content: `[STATEMENT]
**(A) NCERT Heating Element Problem:** At room temperature ($T_0 = 27.0^{\\circ}\\text{C}$), the resistance of a heating element is $R_0 = 100\\text{ }\\Omega$. What is the steady temperature $T$ of the element if its resistance is found to be $R_T = 117\\text{ }\\Omega$, given that the temperature coefficient of resistance of the material is $\\alpha = 1.70 \\times 10^{-4}\\text{ }^{\\circ}\\text{C}^{-1}$?

**(B) NCERT Resistivity Problem:** A negligibly small current is passed through a wire of length $l = 15\\text{ m}$ and uniform cross-section $A = 6.0 \\times 10^{-7}\\text{ m}^2$, and its resistance is measured to be $R = 5.0\\text{ }\\Omega$. What is the resistivity $\\rho$ of the material at the temperature of the experiment?
[/STATEMENT]

[DERIVATION]
**Part (A): Steady Temperature ($T$) of the Heating Element:**
1. **Linear Temperature Variation of Resistance:**
   Over a moderate temperature range where $\\alpha$ is constant, resistance varies with temperature according to:
   $$R_T = R_0\\left[1 + \\alpha (T - T_0)\\right] \\implies T - T_0 = \\frac{R_T - R_0}{R_0 \\alpha}$$
2. **Numerical Substitution:**
   Given $T_0 = 27.0^{\\circ}\\text{C}$, $R_0 = 100\\text{ }\\Omega$, $R_T = 117\\text{ }\\Omega$, and $\\alpha = 1.70 \\times 10^{-4}\\text{ }^{\\circ}\\text{C}^{-1}$:
   $$T - 27.0 = \\frac{117 - 100}{100 \\times (1.70 \\times 10^{-4})} = \\frac{17}{1.70 \\times 10^{-2}} = 1000^{\\circ}\\text{C}$$
   Solving for $T$:
   $$T = 1000^{\\circ}\\text{C} + 27.0^{\\circ}\\text{C} = 1027^{\\circ}\\text{C}$$

---

**Part (B): Resistivity ($\\rho$) of the Material of the Wire:**
1. **Relation Between Resistance ($R$) and Resistivity ($\\rho$):**
   $$R = \\rho \\frac{l}{A} \\implies \\rho = \\frac{R A}{l}$$
2. **Numerical Substitution:**
   Given $R = 5.0\\text{ }\\Omega$, $A = 6.0 \\times 10^{-7}\\text{ m}^2$, and $l = 15\\text{ m}$:
   $$\\rho = \\frac{(5.0\\text{ }\\Omega) \\times (6.0 \\times 10^{-7}\\text{ m}^2)}{15\\text{ m}} = \\frac{30.0 \\times 10^{-7}}{15}\\text{ }\\Omega\\text{ m} = 2.0 \\times 10^{-7}\\text{ }\\Omega\\text{ m}$$
[/DERIVATION]

[RESULT]
$$\\text{(A) Heating Element Temperature: } T = 1027^{\\circ}\\text{C}; \\qquad \\text{(B) Resistivity of Wire: } \\rho = 2.0 \\times 10^{-7}\\text{ }\\Omega\\text{ m}$$
[/RESULT]

[TIP]
**Why Does NCERT Specify "A Negligibly Small Current is Passed Through the Wire" in Part (B)?**
If a large current $I$ were passed through the wire during resistance measurement, Joule heating ($I^2 R t$) would raise the temperature $T$ of the wire and alter its resistivity $\\rho(T) = \\rho_0[1 + \\alpha(T - T_0)]$. Passing a negligibly small current ensures the wire stays at the ambient room temperature!
[/TIP]`,
  },

  {
    id: 'xii-3-ex-8',
    classLevel: 'XII',
    chapterNum: 3,
    category: 'Selected NCERT Exercises',
    title:
      'NCERT Exercise 3.8 — Charging a Storage Battery from a High-Voltage DC Supply ($V = \\varepsilon + Ir$) & Role of Series Current-Limiting Resistor',
    sourceBadge: 'NCERT Class XII • Board High-Yield',
    pyqTag: 'CBSE Board • 3M Numerical (Repeated 5×)',
    content: `[STATEMENT]
A storage battery of emf $\\varepsilon = 8.0\\text{ V}$ and internal resistance $r = 0.5\\text{ }\\Omega$ is being charged by a $V_s = 120\\text{ V}$ dc supply using a series resistor of $R = 15.5\\text{ }\\Omega$.
(a) What is the charging current $I$ and the terminal voltage $V$ of the battery during charging?
(b) What is the purpose of having a series resistor in the charging circuit?
[/STATEMENT]

[DERIVATION]
**Part (a): Charging Current ($I$) and Terminal Voltage ($V$) During Charging:**
1. **Effective Driving Voltage in the Charging Loop:**
   During charging, the positive terminal of the external $120\\text{ V}$ DC supply is connected to the positive terminal of the $8.0\\text{ V}$ storage battery, so the battery’s emf $\\varepsilon = 8.0\\text{ V}$ **opposes** the external charging supply $V_s = 120\\text{ V}$:
   $$V_{\\text{eff}} = V_s - \\varepsilon = 120\\text{ V} - 8.0\\text{ V} = 112.0\\text{ V}$$
2. **Charging Current ($I$):**
   The total resistance in the series loop is $R_{\\text{total}} = R + r = 15.5\\text{ }\\Omega + 0.5\\text{ }\\Omega = 16.0\\text{ }\\Omega$. By Kirchhoff’s Voltage Law:
   $$I = \\frac{V_s - \\varepsilon}{R + r} = \\frac{112.0\\text{ V}}{16.0\\text{ }\\Omega} = 7.0\\text{ A}$$
3. **Terminal Potential Difference ($V$) Across the Battery During Charging:**
   Because current $I = 7.0\\text{ A}$ is forced **into** the positive terminal of the battery (opposite to normal discharge), the potential drop $I r$ across the internal resistance **adds** to the emf $\\varepsilon$:
   $$V = \\varepsilon + I r = 8.0\\text{ V} + (7.0\\text{ A})(0.5\\text{ }\\Omega) = 8.0\\text{ V} + 3.5\\text{ V} = 11.5\\text{ V}$$
   *(Equivalently, $V = V_s - I R = 120\\text{ V} - (7.0\\text{ A})(15.5\\text{ }\\Omega) = 120\\text{ V} - 108.5\\text{ V} = 11.5\\text{ V}$.)*

---

**Part (b): Purpose of the Series Resistor ($R = 15.5\\text{ }\\Omega$) in the Charging Circuit:**
Without the series current-limiting resistor ($R = 0$), connecting the $120\\text{ V}$ DC supply directly across the battery ($\\varepsilon = 8.0\\text{ V}, r = 0.5\\text{ }\\Omega$) would drive a dangerously large current:
$$I_{\\text{uncontrolled}} = \\frac{120 - 8.0}{0.5} = 224\\text{ A}$$
This would cause violent Joule heating ($I^2 r = 25.1\\text{ kW}$) and permanently damage or explode the storage battery. Thus, the series resistor $R$ **limits the charging current drawn from the external DC source to a safe value** ($7.0\\text{ A}$).
[/DERIVATION]

[RESULT]
$$\\text{Charging Current: } I = 7.0\\text{ A}; \\qquad \\text{Terminal Voltage During Charging: } V = \\varepsilon + Ir = 11.5\\text{ V} \\quad (> \\varepsilon)$$
[/RESULT]

[TIP]
**Crucial Sign Distinction for CBSE 1M & 3M Questions:**
- **Discharging Cell** (current leaves $+$ terminal): $V = \\varepsilon - I r < \\varepsilon$.
- **Charging Cell** (current enters $+$ terminal): $V = \\varepsilon + I r > \\varepsilon$.
- **Open Circuit** ($I = 0$): $V = \\varepsilon$.
[/TIP]`,
  },

  /* ------------------------------------------------------------------------
     CHAPTER 4: MOVING CHARGES AND MAGNETISM (4 ADDITIONAL NCERT EXERCISES)
     ------------------------------------------------------------------------ */
  {
    id: 'xii-4-ex-5',
    classLevel: 'XII',
    chapterNum: 4,
    category: 'Selected NCERT Exercises',
    title:
      'NCERT Exercise 4.2 & 4.3 — Magnetic Field Magnitude & Direction Around Long Straight Horizontal Conductors (Right-Hand Thumb Rule)',
    sourceBadge: 'NCERT Class XII • Board High-Yield',
    pyqTag: 'CBSE Board • 2M/3M Numerical',
    content: `[STATEMENT]
**(A) NCERT Exercise 4.2:** A long straight wire in the horizontal plane carries a current of $I_1 = 50\\text{ A}$ in the **north to south** direction. Give the magnitude and direction of $\\vec{B}$ at a point $r_1 = 2.5\\text{ m}$ **east** of the wire.

**(B) NCERT Exercise 4.3:** A horizontal overhead power line carries a current of $I_2 = 90\\text{ A}$ in the **east to west** direction. What is the magnitude and direction of the magnetic field due to the current at a point $r_2 = 1.5\\text{ m}$ **below** the line?
[/STATEMENT]

[DERIVATION]
**Part (A): NCERT Exercise 4.2 — Wire Carrying $50\\text{ A}$ from North to South (Point $2.5\\text{ m}$ East):**
1. **Magnitude of Magnetic Field ($B_1$):**
   For an infinitely long straight conductor carrying current $I_1 = 50\\text{ A}$, the magnetic field at perpendicular distance $r_1 = 2.5\\text{ m}$ is:
   $$B_1 = \\frac{\\mu_0 I_1}{2\\pi r_1} = \\frac{(4\\pi \\times 10^{-7}\\text{ T m A}^{-1}) \\times (50\\text{ A})}{2\\pi \\times (2.5\\text{ m})} = \\frac{2 \\times 10^{-7} \\times 50}{2.5} = 4.0 \\times 10^{-6}\\text{ T}$$
2. **Direction of $\\vec{B}_1$ (Right-Hand Thumb Rule / Biot–Savart Cross Product $d\\vec{l} \\times \\hat{r}$):**
   - Point the thumb of the right hand in the direction of current: **North to South** ($d\\vec{l}$ along $-\\hat{j}$, South).
   - At a point to the **East** ($\\hat{r}$ along $+\\hat{i}$, East) in the same horizontal plane, the curled fingers of the right hand point **vertically upward** (out of the horizontal plane, $(-\\hat{j}) \\times (+\\hat{i}) = +\\hat{k}$).
   - Hence, $\\vec{B}_1$ is directed **vertically upward**.

---

**Part (B): NCERT Exercise 4.3 — Overhead Line Carrying $90\\text{ A}$ from East to West (Point $1.5\\text{ m}$ Below):**
1. **Magnitude of Magnetic Field ($B_2$):**
   Given $I_2 = 90\\text{ A}$ and $r_2 = 1.5\\text{ m}$:
   $$B_2 = \\frac{\\mu_0 I_2}{2\\pi r_2} = \\frac{2 \\times 10^{-7} \\times 90}{1.5} = 1.2 \\times 10^{-5}\\text{ T}$$
2. **Direction of $\\vec{B}_2$ at a Point Vertically Below the Wire:**
   - Point the right thumb along the current direction: **East to West** ($d\\vec{l}$ along $-\\hat{i}$, West).
   - The observation point is **vertically below** the wire ($\\hat{r}$ along $-\\hat{k}$, downward).
   - By the right-hand thumb rule (or cross product $(-\\hat{i}) \\times (-\\hat{k}) = -\\hat{j}$, South), the fingers curl toward the **South**.
   - Hence, $\\vec{B}_2$ is directed horizontally **towards South**.
[/DERIVATION]

[RESULT]
$$\\text{(A) } B_1 = 4.0 \\times 10^{-6}\\text{ T (Vertically Upward)}; \\qquad \\text{(B) } B_2 = 1.2 \\times 10^{-5}\\text{ T (Towards South)}$$
[/RESULT]

[TIP]
**Foolproof Coordinate Check for 3D Compass Directions ($d\\vec{l} \\times \\hat{r}$):**
Set East $= +\\hat{i}$, North $= +\\hat{j}$, Vertically Upward $= +\\hat{k}$:
- Ex 4.2: $d\\vec{l} = -\\hat{j}$ (South), $\\hat{r} = +\\hat{i}$ (East) $\\implies (-\\hat{j}) \\times (+\\hat{i}) = +\\hat{k}$ (**Vertically Upward**).
- Ex 4.3: $d\\vec{l} = -\\hat{i}$ (West), $\\hat{r} = -\\hat{k}$ (Below) $\\implies (-\\hat{i}) \\times (-\\hat{k}) = -\\hat{j}$ (**Towards South**).
[/TIP]`,
  },

  {
    id: 'xii-4-ex-6',
    classLevel: 'XII',
    chapterNum: 4,
    category: 'Selected NCERT Exercises',
    title:
      'NCERT Exercise 4.5 — Magnetic Force per Unit Length on a Current-Carrying Conductor Inclined at $30^{\\circ}$ to a Uniform Magnetic Field',
    sourceBadge: 'NCERT Class XII • Board High-Yield',
    pyqTag: 'CBSE Board • 2M Numerical',
    content: `[STATEMENT]
What is the magnitude of magnetic force per unit length on a straight wire carrying a current of $I = 8\\text{ A}$ and making an angle of $\\theta = 30^{\\circ}$ with the direction of a uniform magnetic field of $B = 0.15\\text{ T}$?
[/STATEMENT]

[DERIVATION]
**1. Magnetic Force on a Straight Conductor of Length $l$ in a Uniform Field $\\vec{B}$:**
A straight conductor of length vector $\\vec{l}$ carrying steady current $I$ in a uniform magnetic field $\\vec{B}$ experiences a magnetic Lorentz force:
$$\\vec{F}_m = I (\\vec{l} \\times \\vec{B}) \\implies F_m = B I l \\sin\\theta$$
where $\\theta$ is the angle between the direction of current flow $\\vec{l}$ and the magnetic field $\\vec{B}$.

**2. Magnetic Force per Unit Length ($f = F_m / l$):**
Dividing both sides by the length $l$ of the conductor:
$$f = \\frac{F_m}{l} = B I \\sin\\theta$$

**3. Numerical Substitution:**
Given $I = 8\\text{ A}$, $B = 0.15\\text{ T}$, and $\\theta = 30^{\\circ}$ ($\\sin 30^{\\circ} = 0.5$):
$$f = (0.15\\text{ T}) \\times (8\\text{ A}) \\times \\sin 30^{\\circ} = 1.2 \\times 0.5 = 0.60\\text{ N m}^{-1}$$
[/DERIVATION]

[RESULT]
$$f = \\frac{F_m}{l} = B I \\sin\\theta = 0.60\\text{ N m}^{-1}$$
[/RESULT]

[TIP]
**Check Whether the Angle $\\theta$ is Given With the Field or With the Normal to the Field:**
In $\\vec{F} = I(\\vec{l} \\times \\vec{B})$, $\\theta$ is Always the angle between the wire axis $\\vec{l}$ and the magnetic field vector $\\vec{B}$:
- Parallel to field ($\\theta = 0^{\\circ}$ or $180^{\\circ}$): $f = 0$ (minimum force).
- Perpendicular to field ($\\theta = 90^{\\circ}$): $f_{\\max} = B I$ (maximum force).
[/TIP]`,
  },

  {
    id: 'xii-4-ex-7',
    classLevel: 'XII',
    chapterNum: 4,
    category: 'Selected NCERT Exercises',
    title:
      'NCERT Exercise 4.8 — Magnetic Field Inside a Multi-Layer Closely Wound Long Solenoid ($B = \\mu_0 n I$)',
    sourceBadge: 'NCERT Class XII • Board High-Yield',
    pyqTag: 'CBSE Board • 2M/3M Numerical',
    content: `[STATEMENT]
A closely wound solenoid $L = 80\\text{ cm}$ long has $5$ layers of windings of $400$ turns each. The diameter of the solenoid is $D = 1.8\\text{ cm}$. If the current carried is $I = 8.0\\text{ A}$, estimate the magnitude of $\\vec{B}$ inside the solenoid near its centre.
[/STATEMENT]

[DERIVATION]
**1. Validity of the Long-Solenoid Approximation ($L \\gg D$):**
Since the length of the solenoid ($L = 80\\text{ cm}$) is much greater than its diameter ($D = 1.8\\text{ cm}$, with $L / D \\approx 44.4 \\gg 1$), the magnetic field deep inside the solenoid near its centre is uniform, parallel to the solenoid axis, and independent of the diameter $D$.

**2. Total Number of Turns ($N$) and Turn Density ($n = N / L$):**
- Total number of turns across all $5$ coaxial layers:
  $$N = (\\text{Number of layers}) \\times (\\text{Turns per layer}) = 5 \\times 400 = 2000\\text{ turns}$$
- Number of turns per unit length ($n$) for $L = 80\\text{ cm} = 0.80\\text{ m}$:
  $$n = \\frac{N}{L} = \\frac{2000}{0.80\\text{ m}} = 2500\\text{ turns m}^{-1}$$

**3. Magnetic Field Magnitude Near the Centre ($B = \\mu_0 n I$):**
By Ampere’s Circuital Law for an ideal long solenoid:
$$B = \\mu_0 n I = (4\\pi \\times 10^{-7}\\text{ T m A}^{-1}) \\times (2500\\text{ m}^{-1}) \\times (8.0\\text{ A})$$
$$B = 4\\pi \\times 10^{-7} \\times 2.0 \\times 10^4 = 8\\pi \\times 10^{-3}\\text{ T} \\approx 2.51 \\times 10^{-2}\\text{ T}$$
[/DERIVATION]

[RESULT]
$$n = 2500\\text{ turns m}^{-1}; \\qquad B = \\mu_0 n I = 8\\pi \\times 10^{-3}\\text{ T} \\approx 2.51 \\times 10^{-2}\\text{ T} \\quad (\\text{along the solenoid axis})$$
[/RESULT]

[TIP]
**Why is the Solenoid Diameter $D = 1.8\\text{ cm}$ Given in the Problem?**
It is an intentional **distractor** to test whether you know that the interior magnetic field $B = \\mu_0 n I$ of a long solenoid ($L \\gg D$) does **not** depend on its cross-sectional radius or diameter! The diameter $D$ is only needed if the question asks for the magnetic flux $\\Phi_B = B A = B(\\pi D^2 / 4)$ or self-inductance $L_{\\text{ind}} = \\mu_0 n^2 A L$.
[/TIP]`,
  },

  {
    id: 'xii-4-ex-8',
    classLevel: 'XII',
    chapterNum: 4,
    category: 'Selected NCERT Exercises',
    title:
      'NCERT Exercise 4.10 — Ratio of Current Sensitivity ($I_s = \\frac{NBA}{k}$) and Voltage Sensitivity ($V_s = \\frac{NBA}{kR}$) of Two Moving-Coil Galvanometers',
    sourceBadge: 'NCERT Class XII • Board High-Yield',
    pyqTag: 'CBSE Board • 3M Sure-Shot (Repeated 6×)',
    content: `[STATEMENT]
Two moving coil meters, $M_1$ and $M_2$, have the following particulars:
- **Meter $M_1$:** $R_1 = 10\\text{ }\\Omega$, $N_1 = 30$, $A_1 = 3.6 \\times 10^{-3}\\text{ m}^2$, $B_1 = 0.25\\text{ T}$
- **Meter $M_2$:** $R_2 = 14\\text{ }\\Omega$, $N_2 = 42$, $A_2 = 1.8 \\times 10^{-3}\\text{ m}^2$, $B_2 = 0.50\\text{ T}$

(The spring constants $k$ are identical for the two meters: $k_1 = k_2 = k$.)
Determine the ratio of:
(a) **Current sensitivity** of $M_2$ and $M_1$, and
(b) **Voltage sensitivity** of $M_2$ and $M_1$.
[/STATEMENT]

[DERIVATION]
**1. Equilibrium Deflection of a Moving-Coil Galvanometer:**
In a radial magnetic field $B$, the deflecting magnetic torque $\\tau_d = N I A B$ is balanced by the restoring spring torque $\\tau_r = k \\phi$:
$$k \\phi = N B A I \\implies \\phi = \\left(\\frac{N B A}{k}\\right) I$$

---

**Part (a): Ratio of Current Sensitivity ($I_s = \\frac{\\phi}{I} = \\frac{N B A}{k}$):**
Since the torsional spring constants are identical ($k_1 = k_2 = k$), the ratio of the current sensitivity of $M_2$ to that of $M_1$ is:
$$\\frac{(I_s)_2}{(I_s)_1} = \\frac{N_2 B_2 A_2 / k}{N_1 B_1 A_1 / k} = \\left(\\frac{N_2}{N_1}\\right)\\left(\\frac{B_2}{B_1}\\right)\\left(\\frac{A_2}{A_1}\\right)$$
Substituting the given parameters:
$$\\frac{(I_s)_2}{(I_s)_1} = \\left(\\frac{42}{30}\\right) \\times \\left(\\frac{0.50\\text{ T}}{0.25\\text{ T}}\\right) \\times \\left(\\frac{1.8 \\times 10^{-3}\\text{ m}^2}{3.6 \\times 10^{-3}\\text{ m}^2}\\right)$$
$$\\frac{(I_s)_2}{(I_s)_1} = (1.4) \\times (2) \\times (0.5) = 1.4 = \\frac{7}{5}$$

---

**Part (b): Ratio of Voltage Sensitivity ($V_s = \\frac{\\phi}{V} = \\frac{\\phi}{I R} = \\frac{I_s}{R} = \\frac{N B A}{k R}$):**
Dividing the current sensitivity of each meter by its coil resistance $R$:
$$\\frac{(V_s)_2}{(V_s)_1} = \\frac{(I_s)_2 / R_2}{(I_s)_1 / R_1} = \\left(\\frac{(I_s)_2}{(I_s)_1}\\right) \\times \\left(\\frac{R_1}{R_2}\\right)$$
Substituting $\\frac{(I_s)_2}{(I_s)_1} = 1.4$, $R_1 = 10\\text{ }\\Omega$, and $R_2 = 14\\text{ }\\Omega$:
$$\\frac{(V_s)_2}{(V_s)_1} = 1.4 \\times \\frac{10\\text{ }\\Omega}{14\\text{ }\\Omega} = \\frac{14}{14} = 1.0 = 1 : 1$$
[/DERIVATION]

[RESULT]
$$\\text{(a) Current Sensitivity Ratio: } \\frac{(I_s)_2}{(I_s)_1} = 1.4 = 7 : 5; \\qquad \\text{(b) Voltage Sensitivity Ratio: } \\frac{(V_s)_2}{(V_s)_1} = 1.0 = 1 : 1$$
[/RESULT]

[TIP]
**Key CBSE Conceptual Takeaway Demonstrated by This Problem:**
Increasing the number of turns ($N_1 = 30 \\to N_2 = 42$) increased the **current sensitivity** by $40\\%$ ($1.4 : 1$), but because the longer wire also increased the coil resistance proportionally ($R_1 = 10\\text{ }\\Omega \\to R_2 = 14\\text{ }\\Omega$), the **voltage sensitivity remained completely unchanged ($1 : 1$)**! Thus, increasing current sensitivity does **not** necessarily increase voltage sensitivity.
[/TIP]`,
  },
];
