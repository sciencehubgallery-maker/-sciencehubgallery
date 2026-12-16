export interface ExamCode {
  code: string;
  level: string;
}

export interface SubjectInfo {
  id: 'mathematics' | 'science';
  name: string;
  tagline: string;
  description: string;
  examCodes: ExamCode[];
  accentColor: 'cyan' | 'gold';
  keyTopics: string[];
  examFocus: string;
  formulaLabel: string;
}

export interface TuitionPlan {
  id: 'one-on-one' | 'small-group';
  title: string;
  badge: string;
  price: string;
  unit: string;
  highlight: string;
  features: string[];
  featured?: boolean;
  formOptionValue: string;
}

export interface WhyChooseItem {
  title: string;
  description: string;
  iconName:
    | 'award'
    | 'user-check'
    | 'target'
    | 'book-open'
    | 'globe'
    | 'flask'
    | 'users';
}

export const CONTACT_INFO = {
  brandName: 'SCIENCE GALLERY HUB',
  tagline: 'Secure your spot today – Boost your grades!',
  adminName: 'Mufaro Christabel',
  adminRole: 'Contact Administrator',
  phoneDisplay: '069 219 4843',
  phoneTel: '+27692194843',
  whatsappNumber: '27692194843',
  location: 'Cape Town & Online Worldwide',
};

export const HERO_PROGRAMS = [
  'AS & A LEVELS',
  'IGCSE',
  'O LEVEL',
  'CAMBRIDGE & CAPS',
];

export const SUBJECTS: SubjectInfo[] = [
  {
    id: 'mathematics',
    name: 'Mathematics',
    tagline: 'Grades 8–12, IGCSE, O Level, AS & A Level',
    description:
      'Build strong number sense, master algebra and approach calculus with confidence.',
    examCodes: [{ code: '0580', level: 'IGCSE & Grades 8–12 (Cambridge & CAPS)' }],
    accentColor: 'cyan',
    keyTopics: [
      'Algebraic Manipulation, Functions & Graphs',
      'Geometry, Mensuration & Circle Theorems',
      'Trigonometry, Vectors & Transformations',
      'Probability, Statistics & Calculus',
      'Extended Paper 2 & Paper 4 Exam Technique',
    ],
    examFocus:
      'Step-by-step method marks mastery, graphical intuition, and timed drill practice with past Cambridge 0580 & CAPS papers.',
    formulaLabel: 'x = (-b ± √(b² - 4ac)) / 2a',
  },
  {
    id: 'science',
    name: 'Science',
    tagline: 'Physics, Chemistry & Combined Science',
    description:
      'Physics, chemistry and biology explained through clear thinking and real-world examples.',
    examCodes: [
      { code: '0653', level: 'Combined Science (IGCSE)' },
      { code: '0625 / 5054 / 9702', level: 'IGCSE, O, AS & A Level' },
      { code: '0620 / 5070 / 9701', level: 'IGCSE, O, AS & A Level' },
    ],
    accentColor: 'gold',
    keyTopics: [
      'Mechanics, Waves, Electricity & Modern Science Concepts',
      'Stoichiometry, Energetics, Kinetics & Organic Reactions',
      'Biology Foundations, Cells & Experimental Design',
      'AS Paper 3 Practical Skills & Uncertainty Analysis',
      'Past Examination Paper Solving Across All Variants',
    ],
    examFocus:
      'Structured problem-solving, calculation accuracy, marking-scheme phrasing, and live HD practical demonstrations across Papers 1–6.',
    formulaLabel: 'E = mc²  |  PV = nRT',
  },
];

export const TUITION_PLANS: TuitionPlan[] = [
  {
    id: 'one-on-one',
    title: '1-on-1 Lessons',
    badge: 'Tailored Individual Coaching',
    price: 'R200',
    unit: 'per hour',
    highlight: 'Minimum 2 lessons per week',
    features: [
      'R200 per hour',
      'Minimum 2 lessons per week',
      'Personalized learning approach',
      "Lessons tailored to each student's learning style",
      'Flexible pacing for catch-up or A* extension',
    ],
    featured: false,
    formOptionValue: '1-on-1 Lessons (R200/hr)',
  },
  {
    id: 'small-group',
    title: 'Small Group Classes',
    badge: 'Most Popular • High Value',
    price: 'R1000',
    unit: 'per subject / month',
    highlight: '4–6 students per group',
    features: [
      'R1000 per subject / month',
      '4–6 students per group',
      '3 lessons (3 hours) per week',
      'Collaborative learning environment',
      'Structured weekly past-paper workshops',
    ],
    featured: true,
    formOptionValue: 'Small Group Classes (R1000/subject/month)',
  },
];

export const PRACTICAL_FEATURES = [
  {
    title: 'On-site and remote practical lessons',
    description:
      'Attend live in our equipped laboratory space or join remotely from anywhere with full interactive guidance.',
  },
  {
    title: 'Step-by-step demonstrations',
    description:
      'Every titration, circuit setup, optics alignment, and data-logging stage is broken down clearly before you execute.',
  },
  {
    title: 'HD video cameras for distant students',
    description:
      'Dedicated multi-angle HD cameras stream crystal-clear close-ups of burette readings, meters, and apparatus.',
  },
  {
    title: 'Interactive practical learning experience',
    description:
      'Record real readings in real time, plot graphs, calculate percentage uncertainties, and evaluate sources of error.',
  },
];

export const TUTOR_CREDENTIALS = [
  '8+ Years Experience',
  'B.Eng in Mechanical Engineering',
  'PGCE in Mathematics & Physical Science',
  'Specialist in complex topics',
  'Past examination paper solving (all papers)',
  'Interactive online digital whiteboards and visual aids',
  'In-person / physical lessons available in Cape Town upon arrangement',
];

export const WHY_CHOOSE_ITEMS: WhyChooseItem[] = [
  {
    title: 'Experienced tutoring',
    description:
      'Over 8 years of proven results helping Grades 8–12 and Cambridge candidates turn challenging topics into top grades.',
    iconName: 'award',
  },
  {
    title: 'Personalized learning',
    description:
      'Teaching adapts to each learner’s pace, diagnostic gaps, and preferred visual or analytical reasoning style.',
    iconName: 'user-check',
  },
  {
    title: 'Examination-focused preparation',
    description:
      'Systematic drilling of full past papers, examiner reports, and marking schemes across every paper variant.',
    iconName: 'target',
  },
  {
    title: 'Cambridge and CAPS curriculum support',
    description:
      'Seamless alignment with Cambridge IGCSE, O Level, AS & A Level syllabuses alongside South African CAPS.',
    iconName: 'book-open',
  },
  {
    title: 'Online and in-person lessons',
    description:
      'Interactive HD online sessions with digital whiteboards, plus physical lessons in Cape Town upon arrangement.',
    iconName: 'globe',
  },
  {
    title: 'Practical science education',
    description:
      'Dedicated AS Level laboratory coaching with live apparatus, HD camera feeds, and experimental analysis.',
    iconName: 'flask',
  },
  {
    title: 'Small group and individual learning options',
    description:
      'Choose intensive 1-on-1 coaching or focused small groups of 4–6 students for collaborative motivation.',
    iconName: 'users',
  },
];

export const GRADE_LEVEL_OPTIONS = [
  'Grade 8',
  'Grade 9',
  'Grade 10',
  'Grade 11',
  'Grade 12 (Matric / CAPS)',
  'Cambridge IGCSE',
  'Cambridge O Level',
  'Cambridge AS Level',
  'Cambridge A Level',
];

export const SUBJECT_SELECTION_OPTIONS = [
  'Mathematics (0580 / Grades 8–12)',
  'Science (0653 / 0625 / 0620 / 5054 / 5070 / 9702 / 9701)',
  'Science & Mathematics (Both)',
  'AS Level Practicals',
];

export const LESSON_TYPE_OPTIONS = [
  'Free Consultation',
  '1-on-1 Lessons (R200/hr)',
  'Small Group Classes (R1000/subject/month)',
  'AS Level Practical Lessons (On-site / Remote)',
  'In-Person Cape Town Arrangement',
];
