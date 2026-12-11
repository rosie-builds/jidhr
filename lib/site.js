// Presentation data: people, figures, pricing. Everything here is sample data.

export const TEACHERS = [
  {
    name: { ar: 'محمود الشريف', en: 'Mahmoud El-Sherif' },
    role: { ar: 'جبر وتفاضل — ثانية وثالثة ثانوي', en: 'Algebra and calculus — Grades 11–12' },
    bio: {
      ar: 'بيشرح التفاضل والتكامل بترتيب بيبدأ من السؤال، وبيعتبر إن الطالب اللي فاهم ليه القانون موجود مش محتاج يحفظه.',
      en: 'Teaches differentiation and integration by starting from the question, on the view that a student who sees why a rule exists does not need to memorise it.',
    },
    img: '/img/teacher-1.jpg',
  },
  {
    name: { ar: 'هبة عبد الرحمن', en: 'Heba Abdel-Rahman' },
    role: { ar: 'حساب مثلثات وإحصاء — أولى وثانية ثانوي', en: 'Trigonometry and statistics — Grades 10–11' },
    bio: {
      ar: 'شغلها على ربط حساب المثلثات بالرسم قبل القانون، وعلى مسائل الإحصاء اللي بتيجي في الامتحان بنفس الصيغة كل سنة.',
      en: 'Focuses on linking trigonometry to the diagram before the formula, and on the statistics questions that appear in the same shape every year.',
    },
    img: '/img/teacher-2.jpg',
  },
  {
    name: { ar: 'سمير فهمي', en: 'Samir Fahmy' },
    role: { ar: 'هندسة وأعداد مركبة — ثالثة ثانوي', en: 'Geometry and complex numbers — Grade 12' },
    bio: {
      ar: 'أربعين سنة في تدريس الهندسة. بيراجع كل مسألة هندسية في المنصة قبل نشرها، وبيكتب حلولها بخطوات كاملة.',
      en: 'Forty years teaching geometry. Reviews every geometry problem on the platform before publication and writes its solution in full steps.',
    },
    img: '/img/teacher-3.jpg',
  },
];

export const FIGURES = [
  { value: '9', label: { ar: 'أبواب كاملة', en: 'complete chapters' } },
  { value: '27', label: { ar: 'درس مشروح', en: 'lessons' } },
  { value: '36', label: { ar: 'سؤال بتصحيح وحل', en: 'marked questions' } },
  { value: '3', label: { ar: 'صفوف دراسية', en: 'school grades' } },
];

export const RESULT_FIGURES = [
  { value: '+23%', label: { ar: 'متوسط تحسن في التدريب', en: 'average practice gain' } },
  { value: '18,400', label: { ar: 'سؤال تم حله', en: 'questions solved' } },
  { value: '1,260', label: { ar: 'طالب في التجربة', en: 'students in pilot' } },
  { value: '72%', label: { ar: 'أكملوا أول باب', en: 'finished a first chapter' } },
];

export const TESTIMONIALS = [
  {
    quote: {
      ar: 'أول مرة أفهم ليه بنقسم على الأس الجديد في التكامل، مش بس أحفظها.',
      en: 'First time I understood why we divide by the new power in integration instead of just memorising it.',
    },
    who: { ar: 'طالب — ثالثة ثانوي علمي', en: 'Student — Grade 12 science' },
  },
  {
    quote: {
      ar: 'التدريب اللي بيتصحح فورًا خلاني أعرف إني بغلط في إشارة السالب في المتتابعات، وده كان بيضيع مني درجات.',
      en: 'The instant marking showed me I was losing marks on negative signs in sequences, which I never noticed before.',
    },
    who: { ar: 'طالبة — ثانية ثانوي علمي', en: 'Student — Grade 11 science' },
  },
  {
    quote: {
      ar: 'ورقة القوانين في آخر كل باب هي اللي بذاكر منها آخر يوم.',
      en: 'The formula sheet at the end of each chapter is what I revise from on the last day.',
    },
    who: { ar: 'طالبة — ثالثة ثانوي أدبي', en: 'Student — Grade 12 arts' },
  },
];

export const PLANS = [
  {
    id: 'free',
    featured: false,
    monthly: 0,
    term: 0,
  },
  {
    id: 'full',
    featured: true,
    monthly: 149,
    term: 476,
  },
  {
    id: 'elite',
    featured: false,
    monthly: 249,
    term: 797,
  },
];

export const FEATURED = ['integration', 'limits-and-derivatives', 'sequences-and-binomial'];

export const CONTACT = {
  email: 'hello@jidhr.example',
  phone: '+20 100 000 0000',
};
