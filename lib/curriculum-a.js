// Curriculum data — part 1 (grades, chapters 1–5)
// Arabic-first content for Egyptian secondary maths.

export const GRADES = [
  {
    id: 'g1',
    short: { ar: 'أولى ثانوي', en: 'Grade 10' },
    full: { ar: 'الصف الأول الثانوي', en: 'First secondary' },
    note: { ar: 'منهج مشترك لعلمي وأدبي', en: 'Shared by both branches' },
    branches: [
      { id: 'sci', ar: 'علمي', en: 'Science' },
      { id: 'lit', ar: 'أدبي', en: 'Arts' },
    ],
  },
  {
    id: 'g2',
    short: { ar: 'ثانية ثانوي', en: 'Grade 11' },
    full: { ar: 'الصف الثاني الثانوي', en: 'Second secondary' },
    note: { ar: 'مسارات منفصلة للعلمي والأدبي', en: 'Separate science and arts tracks' },
    branches: [
      { id: 'sci', ar: 'علمي', en: 'Science' },
      { id: 'lit', ar: 'أدبي', en: 'Arts' },
    ],
  },
  {
    id: 'g3',
    short: { ar: 'ثالثة ثانوي', en: 'Grade 12' },
    full: { ar: 'الصف الثالث الثانوي', en: 'Third secondary' },
    note: { ar: 'سنة الثانوية العامة', en: 'The Thanaweya Amma year' },
    branches: [
      { id: 'sci', ar: 'علمي رياضة', en: 'Science (Maths)' },
      { id: 'lit', ar: 'أدبي', en: 'Arts' },
    ],
  },
];

export const TOPICS = {
  algebra: { ar: 'جبر', en: 'Algebra' },
  calculus: { ar: 'تفاضل وتكامل', en: 'Calculus' },
  trig: { ar: 'حساب مثلثات', en: 'Trigonometry' },
  geometry: { ar: 'هندسة', en: 'Geometry' },
  stats: { ar: 'إحصاء واحتمال', en: 'Statistics' },
};

export const CHAPTERS_A = [
  {
    slug: 'sets-and-functions',
    grade: 'g1',
    branches: ['sci', 'lit'],
    topic: 'algebra',
    cover: '/img/cover-algebra.jpg',
    title: { ar: 'المجموعات والدوال', en: 'Sets and Functions' },
    kicker: { ar: 'الجبر — أولى ثانوي', en: 'Algebra — Grade 10' },
    summary: {
      ar: 'أول باب في الجبر: لغة المجموعات وعملياتها، ثم العلاقة والدالة ومجالها، وأخيرًا حل المعادلة من الدرجة الثانية.',
      en: 'The first algebra chapter: the language of sets, set operations, relations and functions with their domains, then solving quadratic equations.',
    },
    units: [
      {
        ar: 'المجموعات',
        en: 'Sets',
        lessons: [
          { slug: 'set-operations', ar: 'المجموعة والعمليات عليها', en: 'Sets and set operations', duration: 18, free: true },
          { slug: 'subsets-difference', ar: 'المجموعات الجزئية والفرق', en: 'Subsets and set difference', duration: 21, free: false },
        ],
      },
      {
        ar: 'العلاقات والدوال',
        en: 'Relations and functions',
        lessons: [
          { slug: 'relation-and-function', ar: 'العلاقة والدالة ومجالها', en: 'Relations, functions and domain', duration: 24, free: false },
        ],
      },
    ],
    formulas: [
      { topic: 'sets', expr: 'n(A ∪ B) = n(A) + n(B) − n(A ∩ B)', note: { ar: 'عدد عناصر الاتحاد', en: 'Size of a union' } },
      { topic: 'sets', expr: 'n(A ∪ B ∪ C) = Σn − Σn(pairs) + n(A ∩ B ∩ C)', note: { ar: 'الاتحاد لثلاث مجموعات', en: 'Union of three sets' } },
      { topic: 'sets', expr: '2ⁿ', note: { ar: 'عدد المجموعات الجزئية لمجموعة عناصرها n', en: 'Number of subsets of an n-element set' } },
      { topic: 'sets', expr: '(A ∪ B)′ = A′ ∩ B′', note: { ar: 'قانون دي مورجان الأول', en: "De Morgan's first law" } },
      { topic: 'sets', expr: '(A ∩ B)′ = A′ ∪ B′', note: { ar: 'قانون دي مورجان الثاني', en: "De Morgan's second law" } },
      { topic: 'functions', expr: 'f(x) = ax + b', note: { ar: 'الدالة الخطية، ميلها a', en: 'Linear function, slope a' } },
      { topic: 'functions', expr: 'Δ = b² − 4ac', note: { ar: 'المميز يحدد عدد الحلول الحقيقية', en: 'Discriminant decides the number of real roots' } },
      { topic: 'functions', expr: 'x = (−b ± √Δ) / 2a', note: { ar: 'الحل العام للمعادلة التربيعية', en: 'Quadratic formula' } },
    ],
  },
  {
    slug: 'directed-angles',
    grade: 'g1',
    branches: ['sci', 'lit'],
    topic: 'trig',
    cover: '/img/cover-trig.jpg',
    title: { ar: 'الزوايا الموجَّهة والدوال المثلثية', en: 'Directed Angles and Trigonometric Functions' },
    kicker: { ar: 'حساب المثلثات — أولى ثانوي', en: 'Trigonometry — Grade 10' },
    summary: {
      ar: 'من الزاوية الموجَّهة ووحدات قياسها إلى الدوال المثلثية للزاوية الحادة، ثم المتطابقة الأساسية وقيم الزوايا الخاصة.',
      en: 'From directed angles and their units to the trigonometric functions of an acute angle, the Pythagorean identity and the special angles.',
    },
    units: [
      {
        ar: 'الزاوية الموجَّهة',
        en: 'Directed angles',
        lessons: [
          { slug: 'angle-units', ar: 'وحدات قياس الزاوية', en: 'Measuring an angle', duration: 16, free: true },
          { slug: 'acute-ratios', ar: 'الدوال المثلثية للزاوية الحادة', en: 'Trig ratios of an acute angle', duration: 22, free: false },
        ],
      },
      {
        ar: 'المتطابقات وقيم الزوايا',
        en: 'Identities and special values',
        lessons: [
          { slug: 'pythagorean-identity', ar: 'المتطابقة الأساسية وقيم الزوايا الخاصة', en: 'The basic identity and special angles', duration: 24, free: false },
        ],
      },
    ],
    formulas: [
      { topic: 'identities', expr: 'sin²θ + cos²θ = 1', note: { ar: 'المتطابقة الأساسية', en: 'The Pythagorean identity' } },
      { topic: 'identities', expr: 'tanθ = sinθ / cosθ', note: { ar: 'ظل الزاوية', en: 'Tangent as a ratio' } },
      { topic: 'identities', expr: '1 + tan²θ = sec²θ', note: { ar: 'الصورة الثانية للمتطابقة', en: 'Second form of the identity' } },
      { topic: 'identities', expr: 'sin(90° − θ) = cosθ', note: { ar: 'الدوال المتتامة', en: 'Complementary angles' } },
      { topic: 'units', expr: '180° = π rad', note: { ar: 'التحويل بين الدرجات والراديان', en: 'Degrees to radians' } },
      { topic: 'units', expr: 'θ(rad) = θ(deg) × π / 180', note: { ar: 'من الدرجة إلى الراديان', en: 'Degree to radian' } },
      { topic: 'values', expr: 'sin 30° = ½ , cos 60° = ½', note: { ar: 'الزوايا الخاصة', en: 'Special angles' } },
      { topic: 'values', expr: 'tan 45° = 1 , sin 90° = 1', note: { ar: 'قيم يجب حفظها', en: 'Values worth memorising' } },
    ],
  },
  {
    slug: 'similarity-and-circle',
    grade: 'g1',
    branches: ['sci', 'lit'],
    topic: 'geometry',
    cover: '/img/cover-geometry.jpg',
    title: { ar: 'التشابه والدائرة', en: 'Similarity and the Circle' },
    kicker: { ar: 'الهندسة — أولى ثانوي', en: 'Geometry — Grade 10' },
    summary: {
      ar: 'حالات تشابه المثلثين ونسبة المساحات، ثم الزوايا والأقواس والأوتار في الدائرة والمماسات.',
      en: 'The cases of similar triangles and the ratio of their areas, then angles, arcs, chords and tangents in a circle.',
    },
    units: [
      {
        ar: 'التشابه',
        en: 'Similarity',
        lessons: [
          { slug: 'similar-triangles', ar: 'حالات تشابه المثلثين', en: 'Cases of similar triangles', duration: 25, free: true },
          { slug: 'area-ratio', ar: 'نسبة المساحات في المثلثات المتشابهة', en: 'Area ratio of similar triangles', duration: 20, free: false },
        ],
      },
      {
        ar: 'الدائرة',
        en: 'The circle',
        lessons: [
          { slug: 'angles-arcs-chords', ar: 'الزوايا والأقواس والأوتار', en: 'Angles, arcs and chords', duration: 23, free: false },
        ],
      },
    ],
    formulas: [
      { topic: 'similarity', expr: 'Area₁ / Area₂ = (L₁ / L₂)²', note: { ar: 'النسبة بين المساحتين', en: 'Ratio of areas' } },
      { topic: 'similarity', expr: 'AB / DE = BC / EF = AC / DF', note: { ar: 'تساوي نسب الأضلاع المتناظرة', en: 'Proportional corresponding sides' } },
      { topic: 'circle', expr: 'الزاوية المركزية = 2 × الزاوية المحيطية', note: { ar: 'على القوس نفسه', en: 'On the same arc' } },
      { topic: 'circle', expr: 'Area = πr²', note: { ar: 'مساحة الدائرة', en: 'Area of a circle' } },
      { topic: 'circle', expr: 'Circumference = 2πr', note: { ar: 'محيط الدائرة', en: 'Circumference' } },
      { topic: 'circle', expr: 'a² + b² = c²', note: { ar: 'نظرية فيثاغورس', en: 'Pythagoras' } },
      { topic: 'circle', expr: 'المماس ⊥ نصف القطر عند نقطة التماس', note: { ar: 'خاصية المماس', en: 'Tangent property' } },
    ],
  },
  {
    slug: 'sequences-and-binomial',
    grade: 'g2',
    branches: ['sci'],
    topic: 'algebra',
    cover: '/img/cover-algebra.jpg',
    title: { ar: 'المتتابعات والمتسلسلات وذات الحدين', en: 'Sequences, Series and the Binomial Theorem' },
    kicker: { ar: 'الجبر — ثانية ثانوي علمي', en: 'Algebra — Grade 11 Science' },
    summary: {
      ar: 'المتتابعة الحسابية والهندسية وقوانين مجموعهما، ثم مفكوك ذات الحدين والمحددات.',
      en: 'Arithmetic and geometric sequences with their sums, then the binomial expansion and determinants.',
    },
    units: [
      {
        ar: 'المتتابعات والمتسلسلات',
        en: 'Sequences and series',
        lessons: [
          { slug: 'arithmetic-sequence', ar: 'المتتابعة الحسابية', en: 'Arithmetic sequence', duration: 26, free: true },
          { slug: 'geometric-sequence', ar: 'المتتابعة الهندسية', en: 'Geometric sequence', duration: 28, free: false },
        ],
      },
      {
        ar: 'ذات الحدين والمحددات',
        en: 'Binomial and determinants',
        lessons: [
          { slug: 'binomial-theorem', ar: 'نظرية ذات الحدين', en: 'The binomial theorem', duration: 24, free: false },
        ],
      },
    ],
    formulas: [
      { topic: 'arithmetic', expr: 'aₙ = a + (n − 1)d', note: { ar: 'الحد العام', en: 'General term' } },
      { topic: 'arithmetic', expr: 'Sₙ = n/2 [2a + (n − 1)d]', note: { ar: 'مجموع n حدًا', en: 'Sum of n terms' } },
      { topic: 'arithmetic', expr: 'Sₙ = n/2 (a + l)', note: { ar: 'بمعلومية الحد الأخير l', en: 'Using the last term l' } },
      { topic: 'geometric', expr: 'aₙ = a r⁽ⁿ⁻¹⁾', note: { ar: 'الحد العام', en: 'General term' } },
      { topic: 'geometric', expr: 'Sₙ = a(1 − rⁿ) / (1 − r)', note: { ar: 'المجموع عندما r ≠ 1', en: 'Sum when r ≠ 1' } },
      { topic: 'binomial', expr: 'Tᵣ₊₁ = C(n, r) a⁽ⁿ⁻ʳ⁾ bʳ', note: { ar: 'الحد العام في المفكوك', en: 'General term of the expansion' } },
      { topic: 'determinants', expr: '| a b ; c d | = ad − bc', note: { ar: 'محدد من الرتبة الثانية', en: '2×2 determinant' } },
    ],
  },
  {
    slug: 'limits-and-derivatives',
    grade: 'g2',
    branches: ['sci'],
    topic: 'calculus',
    cover: '/img/cover-calculus.jpg',
    title: { ar: 'النهايات والاشتقاق', en: 'Limits and Differentiation' },
    kicker: { ar: 'التفاضل — ثانية ثانوي علمي', en: 'Calculus — Grade 11 Science' },
    summary: {
      ar: 'النهاية عند نقطة والصورة غير المعينة، ثم قواعد الاشتقاق واستخدام المشتقة في القيم العظمى والصغرى.',
      en: 'The limit at a point and indeterminate forms, then the rules of differentiation and using the derivative for maxima and minima.',
    },
    units: [
      {
        ar: 'النهايات',
        en: 'Limits',
        lessons: [
          { slug: 'limit-at-point', ar: 'النهاية عند نقطة', en: 'The limit at a point', duration: 24, free: true },
          { slug: 'indeterminate', ar: 'الصور غير المعينة', en: 'Indeterminate forms', duration: 26, free: false },
        ],
      },
      {
        ar: 'الاشتقاق',
        en: 'Differentiation',
        lessons: [
          { slug: 'derivative-rules', ar: 'قواعد الاشتقاق وتطبيقاتها', en: 'Rules of differentiation and their use', duration: 28, free: false },
        ],
      },
    ],
    formulas: [
      { topic: 'limits', expr: 'lim (xⁿ − aⁿ)/(x − a) = n a⁽ⁿ⁻¹⁾', note: { ar: 'الصورة 0/0', en: 'The 0/0 form' } },
      { topic: 'limits', expr: 'lim (√x − √a)/(x − a) = 1 / (2√a)', note: { ar: 'بالضرب في المرافق', en: 'Multiply by the conjugate' } },
      { topic: 'derivatives', expr: 'd/dx (xⁿ) = n x⁽ⁿ⁻¹⁾', note: { ar: 'قاعدة القوة', en: 'Power rule' } },
      { topic: 'derivatives', expr: '(fg)′ = f′g + fg′', note: { ar: 'قاعدة الضرب', en: 'Product rule' } },
      { topic: 'derivatives', expr: '(f ∘ g)′ = f′(g(x)) · g′(x)', note: { ar: 'قاعدة السلسلة', en: 'Chain rule' } },
      { topic: 'derivatives', expr: 'f′(c) = 0', note: { ar: 'شرط النقطة الحرجة', en: 'Condition for a critical point' } },
    ],
  },
];
