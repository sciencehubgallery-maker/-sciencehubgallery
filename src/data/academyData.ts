export interface ExamCode {
  code: string;
  level: string;
}

export interface SubjectInfo {
  _id: string;
  slug: string;
  name: string;
  tagline: string;
  description: string;
  examCodes: ExamCode[];
  accentColor: 'cyan' | 'gold';
  keyTopics: string[];
  examFocus: string;
  formulaLabel: string;
  price: string;
  imageUrl?: string;
  imagePublicId?: string;
}

export interface TestimonialItem {
  _id: string;
  quote: string;
  name: string;
  initials: string;
  role: string;
  highlight: string;
  rating: number;
  avatarUrl?: string;
  avatarPublicId?: string;
}

export interface ContactInfo {
  brandName: string;
  tagline: string;
  adminName: string;
  adminRole: string;
  phoneDisplay: string;
  phoneTel: string;
  whatsappNumber: string;
  facebookName?: string;
  facebookUrl?: string;
  address?: string;
  location: string;
}

export interface TuitionPriceOption {
  price: string;
  unit: string;
}

export interface TuitionPlan {
  id: string;
  title: string;
  badge: string;
  price: string;
  unit: string;
  additionalPrices?: TuitionPriceOption[];
  highlight: string;
  features: string[];
  featured?: boolean;
  formOptionValue: string;
}

export interface PracticalFeature {
  title: string;
  description: string;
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

export interface SiteContent {
  key: string;
  contactInfo: ContactInfo;
  heroPrograms: string[];
  tuitionPlans: TuitionPlan[];
  practicalFeatures: PracticalFeature[];
  tutorCredentials: string[];
  whyChooseItems: WhyChooseItem[];
  gradeLevelOptions: string[];
  subjectSelectionOptions: string[];
  lessonTypeOptions: string[];
}

export interface EnquiryPayload {
  studentName: string;
  parentName: string;
  email: string;
  phone: string;
  gradeLevel: string;
  subject: string;
  lessonType: string;
  message: string;
}

export interface CreatedEnquiry extends EnquiryPayload {
  _id: string;
  status: 'new' | 'contacted' | 'enrolled' | 'archived';
  createdAt: string;
}

export const SITE_CONTENT_DATA: SiteContent = {
  key: 'default',
  contactInfo: {
    brandName: 'SCIENCE GALLERY HUB',
    tagline: 'Secure your spot today – Boost your grades!',
    adminName: 'Mufaro Christabel',
    adminRole: 'Contact Administrator',
    phoneDisplay: '070 619 2397',
    phoneTel: '+27706192397',
    whatsappNumber: '27706192397',
    facebookName: 'Science Gallery Hub',
    facebookUrl:
      'https://www.facebook.com/people/Science-gallery-hub/61598026403800/',
    address: '30 Bax Street, Ndabeni',
    location: '30 Bax Street, Ndabeni, Cape Town & Online Worldwide',
  },
  heroPrograms: [
    'IGCSE',
    'AS & A LEVELS',
    'CAMBRIDGE',
    'CAPS CURRICULUM',
  ],
  tuitionPlans: [
    {
      id: 'one-on-one',
      title: '1-on-1 Lessons',
      badge: 'Tailored Individual Coaching',
      price: '',
      unit: '',
      additionalPrices: [
        { price: 'R200', unit: 'per hour' },
        { price: 'USD 15', unit: 'per lesson' },
      ],
      highlight: 'Minimum 2 lessons per week',
      features: [
        'R200 per hour or USD 15 per lesson',
        'Minimum 2 lessons per week',
        'Personalized learning approach',
        "Lessons tailored to each student's learning style",
        'Flexible pacing for catch-up or A* extension',
      ],
      featured: false,
      formOptionValue: '1-on-1 Lessons (R200/hour or USD 15/lesson)',
    },
    {
      id: 'small-group',
      title: 'Small Group Classes',
      badge: 'Most Popular • High Value',
      price: '',
      unit: '',
      additionalPrices: [
        { price: 'R1000', unit: 'per month' },
        { price: '$60', unit: 'per month' },
      ],
      highlight: '4–6 students per group',
      features: [
        'R1000 or $60 per month',
        '4–6 students per group',
        '3 lessons (3 hours) per week',
        'Collaborative learning environment',
        'Structured weekly past-paper workshops',
      ],
      featured: true,
      formOptionValue: 'Small Group Classes (R1000 or $60/month)',
    },
  ],
  practicalFeatures: [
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
  ],
  tutorCredentials: [
    '8+ Years Experience',
    'B.Eng in Mechanical Engineering',
    'PGCE in Mathematics & Physical Science',
    'Specialist in complex topics',
    'Past examination paper solving (all papers)',
    'Interactive online digital whiteboards and visual aids',
    'In-person / physical lessons available at 30 Bax Street, Ndabeni upon arrangement',
  ],
  whyChooseItems: [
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
        'Seamless alignment with Cambridge IGCSE, AS & A Level syllabuses alongside the South African CAPS curriculum.',
      iconName: 'book-open',
    },
    {
      title: 'Online and in-person lessons',
      description:
        'Interactive HD online sessions with digital whiteboards, plus physical lessons at 30 Bax Street, Ndabeni upon arrangement.',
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
  ],
  gradeLevelOptions: [
    'Grade 8',
    'Grade 9',
    'Grade 10',
    'Grade 11',
    'Grade 12 (Matric / CAPS)',
    'Cambridge IGCSE',
    'Cambridge AS Level',
    'Cambridge A Level',
  ],
  subjectSelectionOptions: [
    'Physics (IGCSE 0625 / AS & A Level 9702 / CAPS)',
    'Chemistry (IGCSE 0620 / AS & A Level 9701 / CAPS)',
    'Mathematics (Cambridge 0580 / CAPS)',
    'General Science (Combined Science 0653 / CAPS)',
    'Physics & Chemistry',
    'Physics, Chemistry & Mathematics (Multiple Subjects)',
    'CAPS Curriculum Support',
    'AS Level Practicals',
  ],
  lessonTypeOptions: [
    'Free Consultation',
    '1-on-1 Lessons (R200/hour or USD 15/lesson)',
    'Small Group Classes (R1000 or $60/month)',
    'AS Level Practical Lessons (On-site / Remote)',
    'In-Person Lessons (30 Bax Street, Ndabeni)',
  ],
};

export const SUBJECTS_DATA: SubjectInfo[] = [
  {
    _id: '6b2a4cf085bade6ee78718dd',
    slug: 'physics',
    name: 'Physics',
    tagline: 'IGCSE, AS & A Levels (Cambridge) & CAPS',
    description:
      'Master forces, electricity, waves, and modern physics through clear reasoning and real-world problem solving.',
    examCodes: [
      { code: '0625', level: 'IGCSE Physics (Cambridge)' },
      { code: '9702', level: 'AS & A Level Physics (Cambridge)' },
      { code: 'CAPS', level: 'CAPS Curriculum Physics' },
    ],
    accentColor: 'gold',
    keyTopics: [
      'Mechanics, Kinematics, Forces & Energy',
      'Waves, Optics & Superposition',
      'Electricity, Circuits & Electromagnetism',
      'Thermal, Nuclear & Quantum Physics',
      'AS Paper 3 Practical Skills & Uncertainty Analysis',
    ],
    examFocus:
      'Structured calculations, free-body diagrams, unit conversions, uncertainty analysis, and past-paper practice across Papers 1–5.',
    formulaLabel: 'F = ma  |  E = mc²',
    price: '',
    imageUrl: '',
    imagePublicId: '',
  },
  {
    _id: '6b2a4cf085bade6ee78718de',
    slug: 'chemistry',
    name: 'Chemistry',
    tagline: 'IGCSE, AS & A Levels (Cambridge) & CAPS',
    description:
      'Understand atomic structure, stoichiometry, energetics, and organic reactions with step-by-step clarity.',
    examCodes: [
      { code: '0620', level: 'IGCSE Chemistry (Cambridge)' },
      { code: '9701', level: 'AS & A Level Chemistry (Cambridge)' },
      { code: 'CAPS', level: 'CAPS Curriculum Chemistry' },
    ],
    accentColor: 'cyan',
    keyTopics: [
      'Atomic Structure, Bonding & Periodicity',
      'Stoichiometry, Moles & Chemical Calculations',
      'Energetics, Kinetics & Chemical Equilibria',
      'Organic Chemistry & Reaction Mechanisms',
      'Titrations, Qualitative Analysis & Practical Papers',
    ],
    examFocus:
      'Balanced equations, mole-ratio accuracy, marking-scheme terminology, and live HD titration & qualitative analysis demonstrations.',
    formulaLabel: 'PV = nRT  |  pH = -log[H⁺]',
    price: '',
    imageUrl: '',
    imagePublicId: '',
  },
  {
    _id: '6b2a4cf085bade6ee78718dc',
    slug: 'mathematics',
    name: 'Mathematics',
    tagline: 'Cambridge (IGCSE, AS & A Levels) & CAPS Curriculum',
    description:
      'Build strong number sense, master algebra and approach calculus with confidence.',
    examCodes: [
      { code: '0580', level: 'IGCSE Mathematics (Cambridge)' },
      { code: 'CAPS', level: 'CAPS Curriculum Mathematics (Grades 8–12)' },
    ],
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
    price: '',
    imageUrl: '',
    imagePublicId: '',
  },
  {
    _id: '6b2a4cf085bade6ee78718df',
    slug: 'general-science',
    name: 'General Science',
    tagline: 'IGCSE Combined Science (Cambridge) & CAPS',
    description:
      'Build strong foundations across Physics, Chemistry, and Biology through clear explanations and real-world examples.',
    examCodes: [
      { code: '0653', level: 'Combined Science (IGCSE Cambridge)' },
      { code: 'CAPS', level: 'CAPS Curriculum Natural Sciences' },
    ],
    accentColor: 'gold',
    keyTopics: [
      'Physics Foundations: Forces, Energy, Waves & Electricity',
      'Chemistry Foundations: Matter, Bonding, Reactions & Acids',
      'Biology Foundations: Cells, Systems & Experimental Design',
      'Scientific Method, Practical Skills & Data Analysis',
      'Past Examination Paper Solving Across All Variants',
    ],
    examFocus:
      'Structured problem-solving, core definitions, calculation accuracy, and visual concept revision across Combined Science & General Science papers.',
    formulaLabel: 'F = ma  |  PV = nRT',
    price: '',
    imageUrl: '',
    imagePublicId: '',
  },
];

export const TESTIMONIALS_DATA: TestimonialItem[] = [
  {
    _id: '6b2a4cf085bade6ee78718e0',
    quote:
      'Science Gallery Hub transformed my son’s confidence in Cambridge AS Level Physics and Chemistry. The HD live practical demonstrations made Paper 3 effortless even from home, and his term marks jumped from 58% to 84%.',
    name: 'Thandiwe Moyo',
    initials: 'TM',
    role: 'Parent • Cambridge AS Level',
    highlight: '58% → 84% in AS Level',
    rating: 5,
    avatarUrl: '',
    avatarPublicId: '',
  },
  {
    _id: '6b2a4cf085bade6ee78718e1',
    quote:
      'Having an engineer explain complex mechanics, stoichiometry, and calculus step by step on the digital whiteboard changed everything for me. Past paper walkthroughs gave me the exact exam technique I needed for IGCSE.',
    name: 'Kieran Naidoo',
    initials: 'KN',
    role: 'IGCSE Student • Mathematics (0580) & Science',
    highlight: 'A* in IGCSE Maths & Science',
    rating: 5,
    avatarUrl: '',
    avatarPublicId: '',
  },
  {
    _id: '6b2a4cf085bade6ee78718e2',
    quote:
      'Our daughter joined the small group classes for Grade 11 and Matric CAPS Mathematics & Physical Science. With only 5 learners in the group, she asked questions freely and stayed motivated every week.',
    name: 'Nomsa Dlamini',
    initials: 'ND',
    role: 'Parent • Grade 12 CAPS',
    highlight: 'Small Group Success',
    rating: 5,
    avatarUrl: '',
    avatarPublicId: '',
  },
  {
    _id: '6b2a4cf085bade6ee78718e3',
    quote:
      'I struggled with organic chemistry mechanisms and electricity circuits before joining Science Gallery Hub. We solved full past papers across all variants until every question felt familiar on exam day.',
    name: 'Zainab Patel',
    initials: 'ZP',
    role: 'A Level Candidate • Science (9701 / 9702)',
    highlight: 'University Engineering Offer',
    rating: 5,
    avatarUrl: '',
    avatarPublicId: '',
  },
  {
    _id: '6b2a4cf085bade6ee78718e4',
    quote:
      'Booking in-person revision sessions in Cape Town ahead of finals alongside weekly online lessons gave my twins structured accountability. Mufaro made scheduling and communication effortless from day one.',
    name: 'Graham Hendricks',
    initials: 'GH',
    role: 'Parent • Grade 10 & O Level',
    highlight: 'Cape Town & Online Hybrid',
    rating: 5,
    avatarUrl: '',
    avatarPublicId: '',
  },
  {
    _id: '6b2a4cf085bade6ee78718e5',
    quote:
      'Combined Science (0653) used to overwhelm me because there were three disciplines to juggle. The visual summaries and formula drills helped me raise my mock grade by two full symbols in one term.',
    name: 'Amahle Khumalo',
    initials: 'AK',
    role: 'IGCSE Student • Combined Science (0653)',
    highlight: '+2 Grade Jump in One Term',
    rating: 5,
    avatarUrl: '',
    avatarPublicId: '',
  },
];

const ENQUIRIES_STORAGE_KEY = 'science_gallery_hub_enquiries';

export function saveEnquiryLocally(payload: EnquiryPayload): CreatedEnquiry {
  const enquiry: CreatedEnquiry = {
    ...payload,
    _id:
      typeof crypto !== 'undefined' && 'randomUUID' in crypto
        ? crypto.randomUUID()
        : `${Date.now()}`,
    status: 'new',
    createdAt: new Date().toISOString(),
  };

  try {
    const existingRaw = window.localStorage.getItem(ENQUIRIES_STORAGE_KEY);
    const existing = existingRaw ? (JSON.parse(existingRaw) as CreatedEnquiry[]) : [];
    existing.unshift(enquiry);
    window.localStorage.setItem(ENQUIRIES_STORAGE_KEY, JSON.stringify(existing));
  } catch {
    // Ignore storage quota or private browsing errors; WhatsApp handoff still works.
  }

  return enquiry;
}
