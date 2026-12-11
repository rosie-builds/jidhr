// Curriculum data — part 2 (chapters 6–9)

export const CHAPTERS_B = [
  {
    slug: 'statistics-and-probability',
    grade: 'g2',
    branches: ['lit'],
    topic: 'stats',
    cover: '/img/cover-stats.jpg',
    title: { ar: 'الإحصاء والاحتمال', en: 'Statistics and Probability' },
    kicker: { ar: 'إحصاء — ثانية ثانوي أدبي', en: 'Statistics — Grade 11 Arts' },
    summary: {
      ar: 'المتوسط والوسيط والمنوال والانحراف المعياري، ثم قواعد الاحتمال البسيطة وحساب احتمال الأحداث.',
      en: 'Mean, median, mode and standard deviation, then the basic rules of probability and how to compute the chance of an event.',
    },
    units: [
      {
        ar: 'الإحصاء الوصفي',
        en: 'Descriptive statistics',
        lessons: [
          { slug: 'central-tendency', ar: 'المتوسط والوسيط والمنوال', en: 'Mean, median and mode', duration: 22, free: true },
          { slug: 'standard-deviation', ar: 'الانحراف المعياري', en: 'Standard deviation', duration: 24, free: false },
        ],
      },
      {
        ar: 'الاحتمال',
        en: 'Probability',
        lessons: [
          { slug: 'probability-rules', ar: 'الاحتمال وقواعده', en: 'Probability and its rules', duration: 20, free: false },
        ],
      },
    ],
    formulas: [
      { topic: 'statistics', expr: 'x̄ = Σ f x / Σ f', note: { ar: 'المتوسط الحسابي للبيانات الموزعة', en: 'Mean of grouped data' } },
      { topic: 'statistics', expr: 'σ = √( Σ f (x − x̄)² / Σ f )', note: { ar: 'الانحراف المعياري', en: 'Standard deviation' } },
      { topic: 'statistics', expr: 'المدى = أكبر قيمة − أصغر قيمة', note: { ar: 'مقياس تشتت بسيط', en: 'A simple measure of spread' } },
      { topic: 'probability', expr: 'P(A) = n(A) / n(S)', note: { ar: 'الاحتمال الكلاسيكي', en: 'Classical probability' } },
      { topic: 'probability', expr: '0 ≤ P(A) ≤ 1', note: { ar: 'مدى الاحتمال', en: 'Range of a probability' } },
      { topic: 'probability', expr: "P(A′) = 1 − P(A)", note: { ar: 'احتمال الحدث المتمم', en: 'Probability of the complement' } },
      { topic: 'probability', expr: 'P(A ∪ B) = P(A) + P(B) − P(A ∩ B)', note: { ar: 'قاعدة الجمع', en: 'Addition rule' } },
    ],
  },
  {
    slug: 'integration',
    grade: 'g3',
    branches: ['sci'],
    topic: 'calculus',
    cover: '/img/cover-calculus.jpg',
    title: { ar: 'التكامل وتطبيقاته', en: 'Integration and Its Applications' },
    kicker: { ar: 'التفاضل والتكامل — ثالثة ثانوي علمي', en: 'Calculus — Grade 12 Science' },
    summary: {
      ar: 'التكامل غير المحدود والمحدود، ثم حساب المساحات والحجوم الدورانية — أهم باب في رياضة ثالثة ثانوي.',
      en: 'Indefinite and definite integrals, then areas and volumes of revolution — the chapter that carries the most marks in Grade 12 maths.',
    },
    units: [
      {
        ar: 'التكامل',
        en: 'Integration',
        lessons: [
          { slug: 'indefinite-integral', ar: 'التكامل غير المحدود', en: 'The indefinite integral', duration: 26, free: true },
          { slug: 'definite-integral', ar: 'التكامل المحدود', en: 'The definite integral', duration: 28, free: false },
        ],
      },
      {
        ar: 'التطبيقات',
        en: 'Applications',
        lessons: [
          { slug: 'areas-and-volumes', ar: 'المساحات والحجوم الدورانية', en: 'Areas and volumes of revolution', duration: 26, free: false },
        ],
      },
    ],
    formulas: [
      { topic: 'indefinite', expr: '∫ xⁿ dx = x⁽ⁿ⁺¹⁾/(n + 1) + c', note: { ar: 'قاعدة القوة للتكامل، n ≠ −1', en: 'Power rule, n ≠ −1' } },
      { topic: 'indefinite', expr: '∫ (ax + b)ⁿ dx = (ax + b)⁽ⁿ⁺¹⁾ / (a(n + 1)) + c', note: { ar: 'الدالة الخطية داخل القوة', en: 'Linear inside a power' } },
      { topic: 'definite', expr: '∫ₐᵇ f(x) dx = F(b) − F(a)', note: { ar: 'النظرية الأساسية', en: 'Fundamental theorem' } },
      { topic: 'definite', expr: '∫ₐᵃ f(x) dx = 0', note: { ar: 'حدود متساوية', en: 'Equal bounds' } },
      { topic: 'applications', expr: 'A = ∫ₐᵇ (f(x) − g(x)) dx', note: { ar: 'المساحة بين منحنيين', en: 'Area between two curves' } },
      { topic: 'applications', expr: 'V = π ∫ₐᵇ y² dx', note: { ar: 'الحجم الدوراني حول محور x', en: 'Volume about the x-axis' } },
    ],
  },
  {
    slug: 'complex-numbers',
    grade: 'g3',
    branches: ['sci'],
    topic: 'algebra',
    cover: '/img/cover-algebra.jpg',
    title: { ar: 'الأعداد المركبة وكثيرات الحدود', en: 'Complex Numbers and Polynomials' },
    kicker: { ar: 'الجبر — ثالثة ثانوي علمي', en: 'Algebra — Grade 12 Science' },
    summary: {
      ar: 'العدد المركب في صورته الجبرية والقطبية، نظرية ديموافر، ثم قسمة كثيرات الحدود ونظريتا الباقي والعامل.',
      en: 'Complex numbers in algebraic and polar form, De Moivre\u2019s theorem, then polynomial division and the remainder and factor theorems.',
    },
    units: [
      {
        ar: 'الأعداد المركبة',
        en: 'Complex numbers',
        lessons: [
          { slug: 'algebraic-form', ar: 'الصورة الجبرية والعمليات', en: 'Algebraic form and operations', duration: 24, free: true },
          { slug: 'polar-demoirve', ar: 'الصورة القطبية وديموافر', en: 'Polar form and De Moivre', duration: 28, free: false },
        ],
      },
      {
        ar: 'كثيرات الحدود',
        en: 'Polynomials',
        lessons: [
          { slug: 'remainder-factor', ar: 'نظرية الباقي ونظرية العامل', en: 'Remainder and factor theorems', duration: 24, free: false },
        ],
      },
    ],
    formulas: [
      { topic: 'complex', expr: 'i² = −1', note: { ar: 'الوحدة التخيلية', en: 'The imaginary unit' } },
      { topic: 'complex', expr: '|z| = √(a² + b²)', note: { ar: 'مقياس العدد المركب z = a + bi', en: 'Modulus of z = a + bi' } },
      { topic: 'complex', expr: 'z̄ = a − bi', note: { ar: 'المرافق', en: 'The conjugate' } },
      { topic: 'complex', expr: 'z = r(cosθ + i sinθ)', note: { ar: 'الصورة القطبية', en: 'Polar form' } },
      { topic: 'complex', expr: '(cosθ + i sinθ)ⁿ = cos nθ + i sin nθ', note: { ar: 'نظرية ديموافر', en: "De Moivre's theorem" } },
      { topic: 'polynomials', expr: 'P(x) = (x − c) Q(x) + R', note: { ar: 'صورة القسمة', en: 'Division form' } },
      { topic: 'polynomials', expr: 'R = P(c)', note: { ar: 'نظرية الباقي', en: 'Remainder theorem' } },
      { topic: 'polynomials', expr: 'P(c) = 0 ⟺ (x − c) عامل', note: { ar: 'نظرية العامل', en: 'Factor theorem' } },
    ],
  },
  {
    slug: 'applied-probability',
    grade: 'g3',
    branches: ['lit'],
    topic: 'stats',
    cover: '/img/cover-stats.jpg',
    title: { ar: 'الاحتمال الشرطي والارتباط', en: 'Conditional Probability and Correlation' },
    kicker: { ar: 'إحصاء — ثالثة ثانوي أدبي', en: 'Statistics — Grade 12 Arts' },
    summary: {
      ar: 'الاحتمال الشرطي والأحداث المستقلة، ثم معامل الارتباط وخط الانحدار ومقدمة عن التوزيع الطبيعي.',
      en: 'Conditional probability and independent events, then the correlation coefficient, the regression line and an introduction to the normal distribution.',
    },
    units: [
      {
        ar: 'الاحتمال',
        en: 'Probability',
        lessons: [
          { slug: 'conditional-probability', ar: 'الاحتمال الشرطي', en: 'Conditional probability', duration: 24, free: true },
          { slug: 'independent-events', ar: 'الأحداث المستقلة', en: 'Independent events', duration: 22, free: false },
        ],
      },
      {
        ar: 'الإحصاء',
        en: 'Statistics',
        lessons: [
          { slug: 'correlation-regression', ar: 'الارتباط والانحدار', en: 'Correlation and regression', duration: 26, free: false },
        ],
      },
    ],
    formulas: [
      { topic: 'probability', expr: 'P(A | B) = P(A ∩ B) / P(B)', note: { ar: 'الاحتمال الشرطي، P(B) ≠ 0', en: 'Conditional probability, P(B) ≠ 0' } },
      { topic: 'probability', expr: 'P(A ∩ B) = P(B) · P(A | B)', note: { ar: 'قاعدة الضرب', en: 'Multiplication rule' } },
      { topic: 'probability', expr: 'P(A ∩ B) = P(A) · P(B)', note: { ar: 'عندما يكون الحدثان مستقلين', en: 'For independent events' } },
      { topic: 'statistics', expr: '−1 ≤ r ≤ 1', note: { ar: 'مدى معامل الارتباط', en: 'Range of the correlation coefficient' } },
      { topic: 'statistics', expr: 'r > 0 ارتباط طردي، r < 0 عكسي', note: { ar: 'إشارة الارتباط', en: 'Sign of the correlation' } },
      { topic: 'statistics', expr: 'y = a + bx', note: { ar: 'خط الانحدار', en: 'Regression line' } },
    ],
  },
];
