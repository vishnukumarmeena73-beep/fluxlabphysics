export interface RayOpticsCheckField {
  key: string;
  labelHtml: string;
  placeholder: string;
  expected: number;
  tol: number;
  unit: string;
}

export interface RayOpticsQuestion {
  id: number;
  questionNumber: number;
  shortTab: string;
  topic: string;
  title: string;
  simTitle: string;
  simSubtitleHtml: string;
  bodyHtml: string;
  checks: RayOpticsCheckField[];
  solutionHtml: string;
  keywords: string[];
}

export const RAY_OPTICS_PRACTICE_ROUTE = '/practice/class-12/ray-optics';
export const RAY_OPTICS_STORAGE_KEY = 'fluxlab_ch9_ray_optics_v1';

export const RAY_OPTICS_HUB_SEARCH_META = {
  title: 'Chapter 9: Ray Optics — Interactive Practice Set (10 Live Ray-Tracing Numericals)',
  subtitle:
    'Live interactive SVG simulators + numerical answer checks for Lens Maker’s Formula, Liquid-Lens Combinations, Separated Lenses, Doublets, and Prisms.',
  route: RAY_OPTICS_PRACTICE_ROUTE,
  keywords: [
    'ray optics',
    'chapter 9',
    'ch 9',
    'class 12',
    'class xii',
    'interactive practice',
    'numericals',
    'ray tracing',
    'lens maker',
    'prism',
    'combination of lenses',
    'practice set',
  ],
};

export const RAY_OPTICS_QUESTIONS: RayOpticsQuestion[] = [
  {
    id: 0,
    questionNumber: 1,
    shortTab: "Q1 · Lens Maker's Formula",
    topic: "Lens Maker's Formula",
    title: 'Equiconvex Glass Lens Immersed in a Denser Liquid',
    simTitle: 'Interactive Immersion Tank & Thin-Lens Ray Tracer',
    simSubtitleHtml:
      'Adjust the surrounding medium refractive index to observe focal shift and converging-to-diverging reversal.',
    bodyHtml: `
      <p>An equiconvex lens made of glass (<span class="math">μ<sub>g</sub></span> = 1.50) has a focal length of <strong>+20 cm</strong> in air.</p>
      <ol class="list-[lower-alpha] pl-5 space-y-1.5">
        <li>Determine the radius of curvature <span class="math">R</span> of each spherical surface of the lens.</li>
        <li>The lens is now completely immersed in a transparent liquid of refractive index <span class="math">μ<sub>l</sub></span> = 1.65. Calculate its new focal length <span class="math">f<sub>l</sub></span> and state how its optical nature changes.</li>
        <li>For what value of liquid refractive index <span class="math">μ<sub>l</sub></span> does the lens become optically invisible (zero power)?</li>
      </ol>
    `,
    checks: [
      {
        key: 'R',
        labelHtml: '(a) Radius of curvature R (cm)',
        placeholder: 'e.g. 20',
        expected: 20,
        tol: 0.3,
        unit: 'cm',
      },
      {
        key: 'fl',
        labelHtml: '(b) Focal length in liquid f<sub>l</sub> (cm, with sign)',
        placeholder: 'e.g. -110',
        expected: -110,
        tol: 1.0,
        unit: 'cm',
      },
      {
        key: 'mul',
        labelHtml: '(c) Refractive index μ<sub>l</sub> for zero power',
        placeholder: 'e.g. 1.50',
        expected: 1.5,
        tol: 0.02,
        unit: '',
      },
    ],
    solutionHtml: `
      <p><strong>(a) Radius of curvature <span class="math">R</span>:</strong> For an equiconvex lens, <span class="math">R<sub>1</sub> = +R</span> and <span class="math">R<sub>2</sub> = −R</span>. Applying the Lens Maker's Formula in air (<span class="math">μ<sub>a</sub> = 1</span>):</p>
      <div class="eq-block">
        <span class="frac"><span>1</span><span>f<sub>a</sub></span></span> = (μ<sub>g</sub> − 1)<span class="frac"><span>2</span><span>R</span></span>
        &nbsp;⇒&nbsp;
        <span class="frac"><span>1</span><span>20</span></span> = (1.50 − 1)<span class="frac"><span>2</span><span>R</span></span> = <span class="frac"><span>1</span><span>R</span></span>
        &nbsp;⇒&nbsp; <strong>R = 20 cm</strong>
      </div>
      <p><strong>(b) Immersion in liquid (<span class="math">μ<sub>l</sub> = 1.65</span>):</strong></p>
      <div class="eq-block">
        <span class="frac"><span>1</span><span>f<sub>l</sub></span></span> = (<span class="frac"><span>μ<sub>g</sub></span><span>μ<sub>l</sub></span></span> − 1)<span class="frac"><span>2</span><span>R</span></span>
        = (<span class="frac"><span>1.50</span><span>1.65</span></span> − 1)<span class="frac"><span>2</span><span>20</span></span>
        = (<span class="frac"><span>10</span><span>11</span></span> − 1)<span class="frac"><span>1</span><span>10</span></span>
        = −<span class="frac"><span>1</span><span>110</span></span> cm<sup>−1</sup>
        &nbsp;⇒&nbsp; <strong>f<sub>l</sub> = −110 cm</strong>
      </div>
      <p>Because <span class="math">f<sub>l</sub> &lt; 0</span>, the convex lens reverses its nature and behaves as a <strong>diverging (concave) lens</strong>.</p>
      <p><strong>(c) Optically invisible condition:</strong> Power <span class="math">P = 0</span> when <span class="math">1/f<sub>l</sub> = 0</span>, which gives <strong><span class="math">μ<sub>l</sub> = μ<sub>g</sub> = 1.50</span></strong>. Incident rays pass undeviated.</p>
    `,
    keywords: [
      'lens maker',
      "lens maker's formula",
      'immersion',
      'equiconvex lens',
      'denser liquid',
      'zero power',
      'optically invisible',
      'diverging reversal',
      'refractive index',
    ],
  },
  {
    id: 1,
    questionNumber: 2,
    shortTab: 'Q2 · Liquid-Lens Combo',
    topic: "Lens Maker's Formula + Lenses in Contact",
    title: 'Two Equiconvex Lenses with Liquid Trapped Between Them',
    simTitle: 'Interactive 3-Lens Liquid-Sandwich Optical Bench',
    simSubtitleHtml:
      "Vary the trapped liquid's refractive index or object distance, or toggle the exploded view to see the equiconcave liquid lens.",
    bodyHtml: `
      <p>Two identical equiconvex glass lenses (<span class="math">μ<sub>g</sub></span> = 1.50), each of focal length <strong>+20 cm</strong> in air, are placed coaxially in contact. The thin cavity between them is completely filled with a liquid of refractive index <span class="math">μ<sub>l</sub></span> = 1.60.</p>
      <ol class="list-[lower-alpha] pl-5 space-y-1.5">
        <li>Identify the shape of the liquid lens formed between the glass lenses and calculate its focal length <span class="math">f<sub>l</sub></span>.</li>
        <li>Determine the equivalent focal length <span class="math">F<sub>eq</sub></span> and net power <span class="math">P<sub>eq</sub></span> of the three-lens combination.</li>
        <li>If a point object is placed <strong>40 cm</strong> in front of this combination, find the image distance <span class="math">v</span> and state its nature.</li>
      </ol>
    `,
    checks: [
      {
        key: 'fl',
        labelHtml: '(a) Focal length of liquid lens f<sub>l</sub> (cm, with sign)',
        placeholder: 'e.g. -16.67',
        expected: -16.67,
        tol: 0.25,
        unit: 'cm',
      },
      {
        key: 'Feq',
        labelHtml: '(b) Equivalent focal length F<sub>eq</sub> (cm)',
        placeholder: 'e.g. 25',
        expected: 25,
        tol: 0.3,
        unit: 'cm',
      },
      {
        key: 'v',
        labelHtml: '(c) Final image distance v (cm)',
        placeholder: 'e.g. 66.67',
        expected: 66.67,
        tol: 0.5,
        unit: 'cm',
      },
    ],
    solutionHtml: `
      <p><strong>(a) Liquid lens focal length:</strong> For each equiconvex glass lens, <span class="math">1/20 = (1.50 − 1)(2/R) ⇒ R = 20 cm</span>. The liquid trapped between them forms an <strong>equiconcave lens</strong> with <span class="math">R<sub>1</sub> = −20 cm</span> and <span class="math">R<sub>2</sub> = +20 cm</span>:</p>
      <div class="eq-block">
        <span class="frac"><span>1</span><span>f<sub>l</sub></span></span> = (1.60 − 1)(<span class="frac"><span>1</span><span>−20</span></span> − <span class="frac"><span>1</span><span>+20</span></span>)
        = 0.60 × (−<span class="frac"><span>1</span><span>10</span></span>) = −<span class="frac"><span>3</span><span>50</span></span> cm<sup>−1</sup>
        &nbsp;⇒&nbsp; <strong>f<sub>l</sub> = −16.67 cm</strong>
      </div>
      <p><strong>(b) Equivalent focal length &amp; power (thin lenses in contact):</strong></p>
      <div class="eq-block">
        <span class="frac"><span>1</span><span>F<sub>eq</sub></span></span> = <span class="frac"><span>1</span><span>f<sub>1</sub></span></span> + <span class="frac"><span>1</span><span>f<sub>l</sub></span></span> + <span class="frac"><span>1</span><span>f<sub>2</sub></span></span>
        = <span class="frac"><span>1</span><span>20</span></span> − <span class="frac"><span>3</span><span>50</span></span> + <span class="frac"><span>1</span><span>20</span></span>
        = <span class="frac"><span>5 − 3</span><span>50</span></span> = <span class="frac"><span>1</span><span>25</span></span> cm<sup>−1</sup>
        &nbsp;⇒&nbsp; <strong>F<sub>eq</sub> = +25 cm</strong>, &nbsp; <strong>P<sub>eq</sub> = +4.0 D</strong>
      </div>
      <p><strong>(c) Final image position (<span class="math">u = −40 cm</span>):</strong></p>
      <div class="eq-block">
        <span class="frac"><span>1</span><span>v</span></span> = <span class="frac"><span>1</span><span>F<sub>eq</sub></span></span> + <span class="frac"><span>1</span><span>u</span></span>
        = <span class="frac"><span>1</span><span>25</span></span> − <span class="frac"><span>1</span><span>40</span></span> = <span class="frac"><span>3</span><span>200</span></span>
        &nbsp;⇒&nbsp; <strong>v = +66.67 cm</strong> (Real, inverted, magnified)
      </div>
    `,
    keywords: [
      'liquid lens',
      'trapped liquid',
      'equiconcave',
      'three-lens',
      'lenses in contact',
      'equivalent focal length',
      'liquid sandwich',
      'power',
    ],
  },
  {
    id: 2,
    questionNumber: 3,
    shortTab: 'Q3 · Separated Lenses',
    topic: 'Combination of Thin Lenses',
    title: 'Coaxial Three-Lens System with Virtual Intermediate Object',
    simTitle: 'Interactive 3-Lens Coaxial Optical System',
    simSubtitleHtml:
      'Adjust object position or lens separations d<sub>1</sub> and d<sub>2</sub>. Notice why changing d<sub>2</sub> does not move the final image at the question values.',
    bodyHtml: `
      <p>Three thin coaxial lenses—converging <span class="math">L<sub>1</sub></span> (<span class="math">f<sub>1</sub></span> = +10 cm), diverging <span class="math">L<sub>2</sub></span> (<span class="math">f<sub>2</sub></span> = −10 cm), and converging <span class="math">L<sub>3</sub></span> (<span class="math">f<sub>3</sub></span> = +30 cm)—are separated by <span class="math">d<sub>1</sub></span> = 5 cm (between <span class="math">L<sub>1</sub></span> and <span class="math">L<sub>2</sub></span>) and <span class="math">d<sub>2</sub></span> = 10 cm (between <span class="math">L<sub>2</sub></span> and <span class="math">L<sub>3</sub></span>). A point object <span class="math">O</span> is placed <strong>30 cm</strong> to the left of <span class="math">L<sub>1</sub></span>.</p>
      <ol class="list-[lower-alpha] pl-5 space-y-1.5">
        <li>Find the position of the first intermediate image <span class="math">I<sub>1</sub></span> formed by <span class="math">L<sub>1</sub></span> and explain why it acts as a virtual object for <span class="math">L<sub>2</sub></span>.</li>
        <li>Determine the position of the second intermediate image <span class="math">I<sub>2</sub></span> formed by <span class="math">L<sub>2</sub></span>.</li>
        <li>Calculate the final image distance <span class="math">v<sub>3</sub></span> measured from <span class="math">L<sub>3</sub></span> and state what happens if <span class="math">d<sub>2</sub></span> is doubled to 20 cm.</li>
      </ol>
    `,
    checks: [
      {
        key: 'v1',
        labelHtml: '(a) Intermediate image v₁ from L₁ (cm)',
        placeholder: 'e.g. 15',
        expected: 15,
        tol: 0.3,
        unit: 'cm',
      },
      {
        key: 'u2',
        labelHtml: '(a) Virtual object distance u₂ for L₂ (cm, with sign)',
        placeholder: 'e.g. +10',
        expected: 10,
        tol: 0.3,
        unit: 'cm',
      },
      {
        key: 'v3',
        labelHtml: '(c) Final image distance v₃ from L₃ (cm)',
        placeholder: 'e.g. 30',
        expected: 30,
        tol: 0.5,
        unit: 'cm',
      },
    ],
    solutionHtml: `
      <p><strong>(a) Image <span class="math">I<sub>1</sub></span> due to <span class="math">L<sub>1</sub></span> (<span class="math">u<sub>1</sub> = −30 cm, f<sub>1</sub> = +10 cm</span>):</strong></p>
      <div class="eq-block">
        <span class="frac"><span>1</span><span>v<sub>1</sub></span></span> = <span class="frac"><span>1</span><span>10</span></span> + <span class="frac"><span>1</span><span>−30</span></span> = <span class="frac"><span>2</span><span>30</span></span> = <span class="frac"><span>1</span><span>15</span></span>
        &nbsp;⇒&nbsp; <strong>v<sub>1</sub> = +15 cm</strong> (to the right of L<sub>1</sub>)
      </div>
      <p>Since <span class="math">L<sub>2</sub></span> intercepts the converging beam at <span class="math">d<sub>1</sub> = 5 cm</span>, <span class="math">I<sub>1</sub></span> lies <span class="math">15 − 5 = 10 cm</span> behind <span class="math">L<sub>2</sub></span>, acting as a <strong>virtual object</strong> at <strong><span class="math">u<sub>2</sub> = +10 cm</span></strong>.</p>
      <p><strong>(b) Image <span class="math">I<sub>2</sub></span> due to <span class="math">L<sub>2</sub></span> (<span class="math">u<sub>2</sub> = +10 cm, f<sub>2</sub> = −10 cm</span>):</strong></p>
      <div class="eq-block">
        <span class="frac"><span>1</span><span>v<sub>2</sub></span></span> = <span class="frac"><span>1</span><span>−10</span></span> + <span class="frac"><span>1</span><span>+10</span></span> = 0
        &nbsp;⇒&nbsp; <strong>v<sub>2</sub> = ∞</strong> (rays emerge parallel to the principal axis)
      </div>
      <p><strong>(c) Final image <span class="math">I<sub>3</sub></span> due to <span class="math">L<sub>3</sub></span> (<span class="math">u<sub>3</sub> = −∞, f<sub>3</sub> = +30 cm</span>):</strong></p>
      <div class="eq-block">
        <span class="frac"><span>1</span><span>v<sub>3</sub></span></span> = <span class="frac"><span>1</span><span>30</span></span> + 0
        &nbsp;⇒&nbsp; <strong>v<sub>3</sub> = +30 cm</strong> (Real image at the principal focus of L<sub>3</sub>)
      </div>
      <p>Because the beam between <span class="math">L<sub>2</sub></span> and <span class="math">L<sub>3</sub></span> is parallel, doubling <span class="math">d<sub>2</sub></span> to 20 cm leaves <span class="math">v<sub>3</sub> = +30 cm</span> <strong>unchanged</strong>.</p>
    `,
    keywords: [
      'separated lenses',
      'virtual object',
      'coaxial lenses',
      'combination of thin lenses',
      'three lenses',
      'ncert',
      'parallel beam',
    ],
  },
  {
    id: 3,
    questionNumber: 4,
    shortTab: 'Q4 · Prism Min Deviation',
    topic: 'Prism (Minimum Angle of Deviation)',
    title: 'Symmetric Refraction in an Equilateral Prism & Immersion in Water',
    simTitle: 'Interactive Prism & Live δ–i Deviation Curve',
    simSubtitleHtml:
      'Slide the angle of incidence i to locate the trough of the δ–i curve, then switch the surrounding medium to water.',
    bodyHtml: `
      <p>A ray of monochromatic light passes through an equilateral glass prism (<span class="math">A</span> = 60°) such that the angle of incidence equals the angle of emergence, and each is <strong><span class="frac"><span>3</span><span>4</span></span> of the prism angle <span class="math">A</span></strong>.</p>
      <ol class="list-[lower-alpha] pl-5 space-y-1.5">
        <li>Show that the prism is in the position of minimum deviation and calculate the angle of minimum deviation <span class="math">δ<sub>m</sub></span>.</li>
        <li>Using the prism formula, determine the refractive index <span class="math">μ</span> of the glass.</li>
        <li>If the entire prism is now immersed in water (<span class="math">μ<sub>w</sub></span> = 1.33), compute the new angle of minimum deviation <span class="math">δ<sub>m</sub>'</span>.</li>
      </ol>
    `,
    checks: [
      {
        key: 'dm',
        labelHtml: '(a) Minimum deviation in air δ<sub>m</sub> (degrees)',
        placeholder: 'e.g. 30',
        expected: 30,
        tol: 0.3,
        unit: '°',
      },
      {
        key: 'mu',
        labelHtml: '(b) Refractive index of glass μ',
        placeholder: 'e.g. 1.414',
        expected: 1.414,
        tol: 0.015,
        unit: '',
      },
      {
        key: 'dmw',
        labelHtml: "(c) New minimum deviation in water δ<sub>m</sub>' (degrees)",
        placeholder: 'e.g. 4.24',
        expected: 4.24,
        tol: 0.25,
        unit: '°',
      },
    ],
    solutionHtml: `
      <p><strong>(a) Minimum deviation in air:</strong> Given <span class="math">A = 60°</span> and <span class="math">i = e = (3/4) × 60° = 45°</span>. Since <span class="math">i = e</span>, Snell's law forces <span class="math">r<sub>1</sub> = r<sub>2</sub> = A/2 = 30°</span> (ray inside is parallel to the base), which is the exact condition for minimum deviation:</p>
      <div class="eq-block">
        δ<sub>m</sub> = i + e − A = 45° + 45° − 60° = <strong>30°</strong>
      </div>
      <p><strong>(b) Refractive index of glass:</strong></p>
      <div class="eq-block">
        μ = <span class="frac"><span>sin[(A + δ<sub>m</sub>)/2]</span><span>sin(A/2)</span></span>
        = <span class="frac"><span>sin 45°</span><span>sin 30°</span></span>
        = <span class="frac"><span>1/√2</span><span>1/2</span></span> = <strong>√2 ≈ 1.414</strong>
      </div>
      <p><strong>(c) Prism immersed in water (<span class="math">μ<sub>w</sub> = 1.33</span>):</strong> Relative refractive index <span class="math">μ<sub>rel</sub> = √2 / 1.33 ≈ 1.0633</span>.</p>
      <div class="eq-block">
        sin(<span class="frac"><span>60° + δ<sub>m</sub>'</span><span>2</span></span>) = 1.0633 × sin 30° = 0.5317
        &nbsp;⇒&nbsp; <span class="frac"><span>60° + δ<sub>m</sub>'</span><span>2</span></span> = 32.12°
        &nbsp;⇒&nbsp; <strong>δ<sub>m</sub>' ≈ 4.24°</strong>
      </div>
    `,
    keywords: [
      'minimum deviation',
      'prism',
      'equilateral prism',
      'prism immersion water',
      'symmetric refraction',
      'deviation curve',
    ],
  },
  {
    id: 4,
    questionNumber: 5,
    shortTab: 'Q5 · Prism TIR & Limiting i',
    topic: 'Prism (Minimum Deviation & Critical Angle)',
    title: 'Minimum Deviation vs. Limiting Incidence for Emergence in a Prism',
    simTitle: 'Interactive Prism Refraction, Grazing Emergence & TIR Simulator',
    simSubtitleHtml:
      'Sweep the angle of incidence i from 0° to 85° to witness the transition from Total Internal Reflection to Grazing Emergence and Minimum Deviation.',
    bodyHtml: `
      <p>A glass prism of refracting angle <span class="math">A</span> = 60° has a refractive index <span class="math">μ</span> = 1.50 (placed in air).</p>
      <ol class="list-[lower-alpha] pl-5 space-y-1.5">
        <li>Calculate the angle of minimum deviation <span class="math">δ<sub>m</sub></span> and the corresponding angle of incidence <span class="math">i<sub>m</sub></span>.</li>
        <li>Determine the minimum angle of incidence <span class="math">i<sub>min</sub></span> at the first face for which the ray just emerges (grazing emergence, <span class="math">e</span> = 90°) from the second face.</li>
        <li>Predict quantitatively what happens to a ray incident at <span class="math">i</span> = 20° by comparing <span class="math">r<sub>2</sub></span> with the critical angle <span class="math">i<sub>c</sub></span>.</li>
      </ol>
    `,
    checks: [
      {
        key: 'dm',
        labelHtml: '(a) Angle of minimum deviation δ<sub>m</sub> (degrees)',
        placeholder: 'e.g. 37.2',
        expected: 37.18,
        tol: 0.35,
        unit: '°',
      },
      {
        key: 'imin',
        labelHtml: '(b) Limiting incidence i<sub>min</sub> for emergence (degrees)',
        placeholder: 'e.g. 27.9',
        expected: 27.92,
        tol: 0.35,
        unit: '°',
      },
      {
        key: 'r2',
        labelHtml: '(c) Angle r₂ at second face when i = 20° (degrees)',
        placeholder: 'e.g. 46.8',
        expected: 46.82,
        tol: 0.35,
        unit: '°',
      },
    ],
    solutionHtml: `
      <p><strong>(a) Minimum deviation &amp; <span class="math">i<sub>m</sub></span>:</strong></p>
      <div class="eq-block">
        sin(<span class="frac"><span>60° + δ<sub>m</sub></span><span>2</span></span>) = μ sin(A/2) = 1.50 × sin 30° = 0.75
        &nbsp;⇒&nbsp; <strong>i<sub>m</sub> = 48.59°</strong>, &nbsp; <strong>δ<sub>m</sub> = 2(48.59°) − 60° = 37.18°</strong>
      </div>
      <p><strong>(b) Limiting incidence <span class="math">i<sub>min</sub></span> for grazing emergence (<span class="math">e = 90°</span>):</strong></p>
      <div class="eq-block">
        i<sub>c</sub> = sin<sup>−1</sup>(1 / 1.50) = 41.81° &nbsp;⇒&nbsp; r<sub>2</sub> = 41.81°, &nbsp; r<sub>1</sub> = A − r<sub>2</sub> = 60° − 41.81° = 18.19°<br/>
        sin i<sub>min</sub> = 1.50 × sin 18.19° = 0.4683 &nbsp;⇒&nbsp; <strong>i<sub>min</sub> = 27.92°</strong>
      </div>
      <p><strong>(c) Ray incident at <span class="math">i = 20°</span>:</strong></p>
      <div class="eq-block">
        sin r<sub>1</sub> = <span class="frac"><span>sin 20°</span><span>1.50</span></span> = 0.2280 &nbsp;⇒&nbsp; r<sub>1</sub> = 13.18° &nbsp;⇒&nbsp; <strong>r<sub>2</sub> = 60° − 13.18° = 46.82°</strong>
      </div>
      <p>Since <span class="math">r<sub>2</sub> (46.82°) &gt; i<sub>c</sub> (41.81°)</span>, the ray suffers <strong>Total Internal Reflection (TIR)</strong> at the second refracting face and does not emerge.</p>
    `,
    keywords: [
      'prism tir',
      'total internal reflection',
      'grazing emergence',
      'limiting incidence',
      'critical angle',
      'minimum deviation',
    ],
  },
  {
    id: 5,
    questionNumber: 6,
    shortTab: 'Q6 · Asymmetric & Cut Lens',
    topic: "Lens Maker's Formula",
    title: 'Asymmetric Biconvex Lens: Vertical vs. Horizontal Slicing',
    simTitle: 'Interactive Asymmetric Lens & Slicing Simulator',
    simSubtitleHtml:
      'Switch between the intact lens, vertical plano-convex slices, and horizontal half-aperture cut to compare focal lengths.',
    bodyHtml: `
      <p>An asymmetric biconvex glass lens (<span class="math">μ</span> = 1.50) has radii of curvature <span class="math">R<sub>1</sub></span> = +15 cm and <span class="math">R<sub>2</sub></span> = −30 cm in air.</p>
      <ol class="list-[lower-alpha] pl-5 space-y-1.5">
        <li>Calculate its focal length <span class="math">f</span> and optical power <span class="math">P</span> in air.</li>
        <li>The lens is sliced vertically into two plano-convex halves perpendicular to the principal axis. Calculate the focal lengths <span class="math">f<sub>1</sub></span> and <span class="math">f<sub>2</sub></span> of the two pieces.</li>
        <li>If instead the original lens is cut horizontally along the principal axis into two equal halves, what is the focal length of each half, and how does the image brightness change?</li>
      </ol>
    `,
    checks: [
      {
        key: 'f',
        labelHtml: '(a) Focal length of intact lens f (cm)',
        placeholder: 'e.g. 20',
        expected: 20,
        tol: 0.3,
        unit: 'cm',
      },
      {
        key: 'f1',
        labelHtml: '(b) Left plano-convex piece f₁ (cm)',
        placeholder: 'e.g. 30',
        expected: 30,
        tol: 0.3,
        unit: 'cm',
      },
      {
        key: 'f2',
        labelHtml: '(b) Right plano-convex piece f₂ (cm)',
        placeholder: 'e.g. 60',
        expected: 60,
        tol: 0.5,
        unit: 'cm',
      },
    ],
    solutionHtml: `
      <p><strong>(a) Intact asymmetric lens (<span class="math">R<sub>1</sub> = +15 cm, R<sub>2</sub> = −30 cm, μ = 1.50</span>):</strong></p>
      <div class="eq-block">
        <span class="frac"><span>1</span><span>f</span></span> = (1.50 − 1)(<span class="frac"><span>1</span><span>15</span></span> − <span class="frac"><span>1</span><span>−30</span></span>)
        = 0.50 × <span class="frac"><span>3</span><span>30</span></span> = <span class="frac"><span>1</span><span>20</span></span> cm<sup>−1</sup>
        &nbsp;⇒&nbsp; <strong>f = +20 cm</strong>, &nbsp; <strong>P = +5.0 D</strong>
      </div>
      <p><strong>(b) Vertical slice into two plano-convex lenses:</strong></p>
      <div class="eq-block">
        Piece 1 (R<sub>1</sub> = +15 cm, R<sub>2</sub> = ∞): &nbsp; <span class="frac"><span>1</span><span>f<sub>1</sub></span></span> = 0.50(<span class="frac"><span>1</span><span>15</span></span>) = <span class="frac"><span>1</span><span>30</span></span> &nbsp;⇒&nbsp; <strong>f<sub>1</sub> = +30 cm</strong><br/>
        Piece 2 (R<sub>1</sub> = ∞, R<sub>2</sub> = −30 cm): &nbsp; <span class="frac"><span>1</span><span>f<sub>2</sub></span></span> = 0.50(<span class="frac"><span>1</span><span>30</span></span>) = <span class="frac"><span>1</span><span>60</span></span> &nbsp;⇒&nbsp; <strong>f<sub>2</sub> = +60 cm</strong>
      </div>
      <p><strong>(c) Horizontal cut along principal axis:</strong> Neither <span class="math">R<sub>1</sub></span>, <span class="math">R<sub>2</sub></span>, nor <span class="math">μ</span> changes, so each half retains <strong><span class="math">f = +20 cm</span></strong>. Because the light-gathering aperture area is halved, the image remains complete but its <strong>intensity becomes half</strong>.</p>
    `,
    keywords: [
      'cut lens',
      'sliced lens',
      'asymmetric biconvex',
      'plano-convex',
      'horizontal cut',
      'vertical slice',
      'intensity half',
      'brightness',
    ],
  },
  {
    id: 6,
    questionNumber: 7,
    shortTab: 'Q7 · Convex–Concave Doublet',
    topic: 'Combination of Thin Lenses',
    title: 'Converging–Diverging Contact Doublet & Power Reversal',
    simTitle: 'Interactive Contact Doublet Ray Tracer',
    simSubtitleHtml:
      'Adjust f<sub>1</sub>, f<sub>2</sub>, and object distance |u| to see how the doublet switches between diverging, zero-power, and converging behavior.',
    bodyHtml: `
      <p>A thin convex lens <span class="math">L<sub>1</sub></span> (<span class="math">f<sub>1</sub></span> = +30 cm) and a thin concave lens <span class="math">L<sub>2</sub></span> (<span class="math">f<sub>2</sub></span> = −20 cm) are placed coaxially in contact.</p>
      <ol class="list-[lower-alpha] pl-5 space-y-1.5">
        <li>Calculate the equivalent focal length <span class="math">F<sub>eq</sub></span> and net power <span class="math">P<sub>eq</sub></span> of the combination. State whether it behaves as a converging or diverging system.</li>
        <li>An object of height <strong>4.0 cm</strong> is placed <strong>30 cm</strong> in front of the combination. Find the image distance <span class="math">v</span> and height of the image <span class="math">h<sub>i</sub></span>.</li>
        <li>If <span class="math">L<sub>2</sub></span> is replaced by another concave lens so that the combination has a net power of <strong>+1.0 D</strong>, determine the focal length <span class="math">f<sub>2</sub>'</span> of the new concave lens.</li>
      </ol>
    `,
    checks: [
      {
        key: 'Feq',
        labelHtml: '(a) Equivalent focal length F<sub>eq</sub> (cm, with sign)',
        placeholder: 'e.g. -60',
        expected: -60,
        tol: 0.5,
        unit: 'cm',
      },
      {
        key: 'v',
        labelHtml: '(b) Image distance v (cm, with sign)',
        placeholder: 'e.g. -20',
        expected: -20,
        tol: 0.3,
        unit: 'cm',
      },
      {
        key: 'f2p',
        labelHtml: "(c) New concave lens f₂' for +1.0 D (cm)",
        placeholder: 'e.g. -42.86',
        expected: -42.86,
        tol: 0.5,
        unit: 'cm',
      },
    ],
    solutionHtml: `
      <p><strong>(a) Equivalent focal length and power:</strong></p>
      <div class="eq-block">
        <span class="frac"><span>1</span><span>F<sub>eq</sub></span></span> = <span class="frac"><span>1</span><span>30</span></span> + <span class="frac"><span>1</span><span>−20</span></span> = <span class="frac"><span>2 − 3</span><span>60</span></span> = −<span class="frac"><span>1</span><span>60</span></span> cm<sup>−1</sup>
        &nbsp;⇒&nbsp; <strong>F<sub>eq</sub> = −60 cm</strong>, &nbsp; <strong>P<sub>eq</sub> = −1.67 D</strong> (Diverging)
      </div>
      <p><strong>(b) Image position and height (<span class="math">u = −30 cm, h<sub>o</sub> = 4.0 cm</span>):</strong></p>
      <div class="eq-block">
        <span class="frac"><span>1</span><span>v</span></span> = <span class="frac"><span>1</span><span>−60</span></span> + <span class="frac"><span>1</span><span>−30</span></span> = −<span class="frac"><span>3</span><span>60</span></span> = −<span class="frac"><span>1</span><span>20</span></span>
        &nbsp;⇒&nbsp; <strong>v = −20 cm</strong> (Virtual, erect)<br/>
        m = <span class="frac"><span>v</span><span>u</span></span> = <span class="frac"><span>−20</span><span>−30</span></span> = +<span class="frac"><span>2</span><span>3</span></span>
        &nbsp;⇒&nbsp; <strong>h<sub>i</sub> = +2.67 cm</strong>
      </div>
      <p><strong>(c) New concave lens for <span class="math">P<sub>eq</sub>' = +1.0 D</span> (<span class="math">F<sub>eq</sub>' = +100 cm</span>):</strong></p>
      <div class="eq-block">
        <span class="frac"><span>1</span><span>f<sub>2</sub>'</span></span> = <span class="frac"><span>1</span><span>100</span></span> − <span class="frac"><span>1</span><span>30</span></span> = −<span class="frac"><span>7</span><span>300</span></span> cm<sup>−1</sup>
        &nbsp;⇒&nbsp; <strong>f<sub>2</sub>' = −42.86 cm</strong>
      </div>
    `,
    keywords: [
      'convex concave doublet',
      'contact doublet',
      'converging diverging',
      'power reversal',
      'net power',
      'equivalent focal length',
    ],
  },
  {
    id: 7,
    questionNumber: 8,
    shortTab: 'Q8 · Two-Lens Magnification',
    topic: 'Combination of Thin Lenses',
    title: 'Two Separated Convex Lenses Producing a Magnified Virtual Final Image',
    simTitle: 'Interactive Two-Lens Compound Stage',
    simSubtitleHtml:
      'Slide the lens separation d to move the intermediate image I<sub>1</sub> across the focus of L<sub>2</sub> and watch I<sub>2</sub> flip from virtual to real.',
    bodyHtml: `
      <p>Two converging thin lenses <span class="math">L<sub>1</sub></span> (<span class="math">f<sub>1</sub></span> = +15 cm) and <span class="math">L<sub>2</sub></span> (<span class="math">f<sub>2</sub></span> = +20 cm) are placed coaxially at a separation <span class="math">d</span> = 45 cm. An object <span class="math">O</span> of height <strong>2.0 cm</strong> is placed <strong>30 cm</strong> to the left of <span class="math">L<sub>1</sub></span>.</p>
      <ol class="list-[lower-alpha] pl-5 space-y-1.5">
        <li>Find the position <span class="math">v<sub>1</sub></span> and height <span class="math">h<sub>1</sub></span> of the intermediate image <span class="math">I<sub>1</sub></span> formed by <span class="math">L<sub>1</sub></span>.</li>
        <li>Determine the final image distance <span class="math">v<sub>2</sub></span> relative to <span class="math">L<sub>2</sub></span> and state whether <span class="math">I<sub>2</sub></span> is real or virtual.</li>
        <li>Calculate the overall linear magnification <span class="math">m</span> of the two-lens system and the final height of <span class="math">I<sub>2</sub></span>.</li>
      </ol>
    `,
    checks: [
      {
        key: 'v1',
        labelHtml: '(a) Intermediate image v₁ from L₁ (cm)',
        placeholder: 'e.g. 30',
        expected: 30,
        tol: 0.3,
        unit: 'cm',
      },
      {
        key: 'v2',
        labelHtml: '(b) Final image v₂ from L₂ (cm, with sign)',
        placeholder: 'e.g. -60',
        expected: -60,
        tol: 0.6,
        unit: 'cm',
      },
      {
        key: 'm',
        labelHtml: '(c) Overall linear magnification m (with sign)',
        placeholder: 'e.g. -4',
        expected: -4,
        tol: 0.1,
        unit: '×',
      },
    ],
    solutionHtml: `
      <p><strong>(a) Intermediate image <span class="math">I<sub>1</sub></span> due to <span class="math">L<sub>1</sub></span> (<span class="math">u<sub>1</sub> = −30 cm, f<sub>1</sub> = +15 cm</span>):</strong></p>
      <div class="eq-block">
        <span class="frac"><span>1</span><span>v<sub>1</sub></span></span> = <span class="frac"><span>1</span><span>15</span></span> + <span class="frac"><span>1</span><span>−30</span></span> = <span class="frac"><span>1</span><span>30</span></span>
        &nbsp;⇒&nbsp; <strong>v<sub>1</sub> = +30 cm</strong>, &nbsp; m<sub>1</sub> = −1, &nbsp; <strong>h<sub>1</sub> = −2.0 cm</strong>
      </div>
      <p><strong>(b) Final image <span class="math">I<sub>2</sub></span> due to <span class="math">L<sub>2</sub></span>:</strong> <span class="math">I<sub>1</sub></span> lies <span class="math">45 − 30 = 15 cm</span> to the left of <span class="math">L<sub>2</sub></span> (<span class="math">u<sub>2</sub> = −15 cm</span>, inside its focus <span class="math">f<sub>2</sub> = +20 cm</span>):</p>
      <div class="eq-block">
        <span class="frac"><span>1</span><span>v<sub>2</sub></span></span> = <span class="frac"><span>1</span><span>20</span></span> + <span class="frac"><span>1</span><span>−15</span></span> = −<span class="frac"><span>1</span><span>60</span></span>
        &nbsp;⇒&nbsp; <strong>v<sub>2</sub> = −60 cm</strong> (Virtual image, 60 cm left of L<sub>2</sub>)
      </div>
      <p><strong>(c) Overall magnification and final height:</strong></p>
      <div class="eq-block">
        m<sub>2</sub> = <span class="frac"><span>−60</span><span>−15</span></span> = +4 &nbsp;⇒&nbsp; <strong>m = m<sub>1</sub> × m<sub>2</sub> = (−1)(+4) = −4.0</strong>, &nbsp; <strong>h<sub>2</sub> = −8.0 cm</strong>
      </div>
    `,
    keywords: [
      'magnification',
      'two separated lenses',
      'compound magnification',
      'virtual final image',
      'linear magnification',
      'intermediate image',
    ],
  },
  {
    id: 8,
    questionNumber: 9,
    shortTab: 'Q9 · Prism δₘ = A & Aₘₐₓ',
    topic: 'Prism (Minimum Angle of Deviation)',
    title: 'Minimum Deviation Equal to Prism Angle & Maximum Prism Angle for Emergence',
    simTitle: 'Interactive Prism Angle Limit (A ≤ 2i<sub>c</sub>) Explorer',
    simSubtitleHtml:
      'Increase the prism angle A past 2i<sub>c</sub> (70.53°) to observe why no ray can emerge for any angle of incidence.',
    bodyHtml: `
      <p>A glass prism of refracting angle <span class="math">A</span> = 60° is placed in air. For monochromatic light, the angle of minimum deviation is found to be equal to the refracting angle of the prism (<span class="math">δ<sub>m</sub> = A</span>).</p>
      <ol class="list-[lower-alpha] pl-5 space-y-1.5">
        <li>Calculate the refractive index <span class="math">μ</span> of the prism glass.</li>
        <li>Determine the angle of incidence <span class="math">i<sub>m</sub></span> at which this minimum deviation occurs.</li>
        <li>For a prism made of this same glass, calculate the maximum refracting angle <span class="math">A<sub>max</sub></span> for which a light ray can still emerge from the second face.</li>
      </ol>
    `,
    checks: [
      {
        key: 'mu',
        labelHtml: '(a) Refractive index of glass μ',
        placeholder: 'e.g. 1.732',
        expected: 1.732,
        tol: 0.02,
        unit: '',
      },
      {
        key: 'im',
        labelHtml: '(b) Angle of incidence i<sub>m</sub> (degrees)',
        placeholder: 'e.g. 60',
        expected: 60,
        tol: 0.4,
        unit: '°',
      },
      {
        key: 'Amax',
        labelHtml: '(c) Maximum prism angle A<sub>max</sub> (degrees)',
        placeholder: 'e.g. 70.53',
        expected: 70.53,
        tol: 0.4,
        unit: '°',
      },
    ],
    solutionHtml: `
      <p><strong>(a) Refractive index <span class="math">μ</span> (with <span class="math">δ<sub>m</sub> = A = 60°</span>):</strong></p>
      <div class="eq-block">
        μ = <span class="frac"><span>sin[(A + A)/2]</span><span>sin(A/2)</span></span> = <span class="frac"><span>sin A</span><span>sin(A/2)</span></span> = 2 cos(A/2) = 2 cos 30° = <strong>√3 ≈ 1.732</strong>
      </div>
      <p><strong>(b) Angle of incidence <span class="math">i<sub>m</sub></span>:</strong></p>
      <div class="eq-block">
        i<sub>m</sub> = <span class="frac"><span>A + δ<sub>m</sub></span><span>2</span></span> = <span class="frac"><span>60° + 60°</span><span>2</span></span> = <strong>60°</strong>
      </div>
      <p><strong>(c) Maximum refracting angle <span class="math">A<sub>max</sub></span> for emergence:</strong> Emergence requires <span class="math">r<sub>1</sub> ≤ i<sub>c</sub></span> and <span class="math">r<sub>2</sub> ≤ i<sub>c</sub></span>, so <span class="math">A<sub>max</sub> = 2i<sub>c</sub></span>:</p>
      <div class="eq-block">
        i<sub>c</sub> = sin<sup>−1</sup>(<span class="frac"><span>1</span><span>√3</span></span>) = 35.26° &nbsp;⇒&nbsp; <strong>A<sub>max</sub> = 2 × 35.26° = 70.53°</strong>
      </div>
    `,
    keywords: [
      'maximum prism angle',
      'prism angle limit',
      '2ic',
      'minimum deviation',
      'delta m equals a',
      'emergence limit',
    ],
  },
  {
    id: 9,
    questionNumber: 10,
    shortTab: 'Q10 · Thin vs. Large Prism',
    topic: 'Prism (Minimum Deviation & Thin Prism)',
    title: 'Minimum Deviation, Normal Incidence TIR & Thin-Prism Approximation',
    simTitle: 'Interactive Prism & Thin-Prism Formula Comparator',
    simSubtitleHtml:
      'Compare the exact prism formula against the thin-prism relation δ<sub>m</sub> ≈ (μ − 1)A as you shrink A from 60° down to 6°.',
    bodyHtml: `
      <p>A glass prism of refracting angle <span class="math">A</span> = 60° produces a minimum deviation of <span class="math">δ<sub>m</sub></span> = 40° in air. (Given <span class="math">sin 50° = 0.766</span>)</p>
      <ol class="list-[lower-alpha] pl-5 space-y-1.5">
        <li>Calculate the refractive index <span class="math">μ</span> of the prism material.</li>
        <li>If a ray is now incident normally (<span class="math">i</span> = 0°) on the first face of this prism, verify quantitatively whether it emerges from the second face or undergoes total internal reflection.</li>
        <li>If the same glass is shaped into a thin prism of refracting angle <span class="math">A'</span> = 6°, calculate its angle of minimum deviation <span class="math">δ<sub>m</sub>'</span>.</li>
      </ol>
    `,
    checks: [
      {
        key: 'mu',
        labelHtml: '(a) Refractive index of glass μ',
        placeholder: 'e.g. 1.532',
        expected: 1.532,
        tol: 0.015,
        unit: '',
      },
      {
        key: 'ic',
        labelHtml: '(b) Critical angle i<sub>c</sub> of glass–air (degrees)',
        placeholder: 'e.g. 40.75',
        expected: 40.75,
        tol: 0.4,
        unit: '°',
      },
      {
        key: 'dmthin',
        labelHtml: "(c) Thin-prism deviation δ<sub>m</sub>' for A'=6° (degrees)",
        placeholder: 'e.g. 3.19',
        expected: 3.19,
        tol: 0.15,
        unit: '°',
      },
    ],
    solutionHtml: `
      <p><strong>(a) Refractive index <span class="math">μ</span>:</strong></p>
      <div class="eq-block">
        μ = <span class="frac"><span>sin[(60° + 40°)/2]</span><span>sin(60°/2)</span></span> = <span class="frac"><span>sin 50°</span><span>sin 30°</span></span> = <span class="frac"><span>0.766</span><span>0.50</span></span> = <strong>1.532</strong>
      </div>
      <p><strong>(b) Normal incidence (<span class="math">i = 0°</span>):</strong> At face 1, <span class="math">r<sub>1</sub> = 0°</span>, so the ray strikes face 2 at <span class="math">r<sub>2</sub> = A − 0° = 60°</span>. The critical angle is:</p>
      <div class="eq-block">
        i<sub>c</sub> = sin<sup>−1</sup>(<span class="frac"><span>1</span><span>1.532</span></span>) = <strong>40.75°</strong> &nbsp;&lt;&nbsp; r<sub>2</sub> (60°)
      </div>
      <p>Hence, the ray suffers <strong>Total Internal Reflection (TIR)</strong> at the second face.</p>
      <p><strong>(c) Thin prism (<span class="math">A' = 6°</span>):</strong></p>
      <div class="eq-block">
        δ<sub>m</sub>' = (μ − 1)A' = (1.532 − 1) × 6° = <strong>3.19°</strong>
      </div>
    `,
    keywords: [
      'thin prism',
      'thin-prism approximation',
      'normal incidence',
      'prism tir',
      'critical angle',
      'minimum deviation',
    ],
  },
];
