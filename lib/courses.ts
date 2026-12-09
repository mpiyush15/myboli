export interface VideoLesson {
  id: number;
  title: string;
  duration: string;
  day: string;
  topics: string[];
}

export interface Course {
  id: string;
  slug: string;
  href: string;
  title: string;
  code: string;
  subtitle: string;
  category: string;
  badge: string;
  image: string;
  duration: string;
  mode: string;
  feeInfo: string;
  tagline: string;
  summary: string;
  overview: string;
  eligibility: string;
  targetClasses: string;
  quickMeta: string[];
  subjects: string[];
  whatYouGet: string[];
  keyFeatures: string[];
  videos?: VideoLesson[];
  dayWisePlan?: { day: string; title: string; items: string[] }[];
  curriculum: { module: string; topics: string[] }[];
  schedule: string;
  materialsProvided: string[];
}

export const coursesData: Course[] = [
  {
    id: 'cbse-sanskrit-crash-course',
    slug: 'cbse-sanskrit-crash-course',
    href: '/cbse-sanskrit-crash-course',
    title: 'CBSE Class 10 Sanskrit Crash Course',
    code: 'MB-CBSE-10',
    subtitle: '45-Day Online Crash Course · 15 Dec – 30 Jan',
    category: 'CBSE Board 2026–27',
    badge: '45-Day Live Batch',
    image: '/images/cbse-crash-poster-2.jpeg',
    duration: '45 Days (15 Dec – 30 Jan)',
    mode: 'Live Interactive Online + Recorded Videos',
    feeInfo: 'Admissions Open',
    tagline: 'Learn · Practise · Revise · Excel',
    summary: 'Complete preparation for CBSE Class 10 Board Examination 2026–27 covering व्याकरणम्, रचनात्मक लेखनम्, and पद्यांश with live classes, recordings, PDF notes, and weekly mock tests.',
    overview: 'A focused 45-day online crash course designed to help CBSE Class 10 students build complete command over Sanskrit grammar, board-oriented writing skills, and poetry analysis.',
    eligibility: 'CBSE Class 10 students preparing for the 2026–27 Board Examination',
    targetClasses: 'CBSE Class 10',
    quickMeta: ['45 Days', 'Live + Recorded', 'Weekly Tests'],
    subjects: ['व्याकरणम् (Grammar)', 'रचनात्मक लेखनम् (Writing Skills)', 'पद्यांश (Poetry)', 'Board Model Papers'],
    whatYouGet: [
      'Live interactive online classes for concept clarity',
      'Recorded video lectures to revise anytime',
      'Chapter-wise PDF notes and practice worksheets',
      'Complete grammar, writing skills, and poetry coverage',
      'Board pattern model papers and regular weekly mock tests',
    ],
    keyFeatures: [
      'Structured 45-day timetable from 15 Dec to 30 Jan',
      'Target 100/100 preparation aligned with CBSE marking scheme',
      'Personal attention with limited seats per batch',
      'Timed weekly mock tests with teacher evaluation',
    ],
    curriculum: [
      {
        module: 'व्याकरणम् (Grammar)',
        topics: ['High-scoring grammar topics', 'Step-by-step rules and daily worksheets', 'Error-free board exam practice'],
      },
      {
        module: 'रचनात्मक लेखनम् (Writing Skills)',
        topics: ['Board-oriented writing formats', 'Letter, picture description, and composition drills', 'Presentation tips for full marks'],
      },
      {
        module: 'पद्यांश (Poetry)',
        topics: ['Detailed verse explanation and meaning', 'Question-answer framing and important board questions', 'Full syllabus model paper practice'],
      },
    ],
    schedule: '15 December – 30 January (Live Online Interactive Classes + Anytime Recordings)',
    materialsProvided: [
      'Chapter-wise PDF study notes',
      'Grammar and writing skills practice worksheets',
      'CBSE Board pattern model test papers',
    ],
  },
  {
    id: 'sanskrit-booster',
    slug: 'sanskrit-booster',
    href: '/courses/sanskrit-booster',
    title: '2-Day Sanskrit Booster',
    code: 'MB-SAN-BST',
    subtitle: 'Boost your Sanskrit skills in just 2 days!',
    category: 'Sanskrit Academic Course',
    badge: 'Special Course',
    image: '/images/sanskrit-booster.jpeg',
    duration: '2 Days Course (4 Video Lessons)',
    mode: 'Recorded Video Lessons + Online Tests',
    feeInfo: 'Standard Course Fee',
    tagline: 'Learn Smart. Practise More. Score Better!',
    summary: 'Join the MYBOLI 2-Day Sanskrit Booster and learn important grammar concepts, understand exam-oriented questions and practise essential topics with easy explanations.',
    overview: 'The MYBOLI 2-Day Sanskrit Booster is a structured academic course designed for school students (Classes 8, 9 & 10) to quickly master scoring grammar rules, understand high-yield Board exam questions, and gain total confidence in Sanskrit.',
    eligibility: 'Students of Std. 8th, 9th, and 10th (Maharashtra State Board) preparing for exams',
    targetClasses: 'Classes 8, 9 & 10',
    quickMeta: ['2 Days', '4 Videos', 'Notes & Quiz'],
    subjects: ['वर्णमाला व अनुस्वार नियम', 'अव्यय व शब्दरूप', 'धातुरूप व सन्धि', 'वाक्यरचना व बोर्ड सराव'],
    whatYouGet: [
      '4 Easy-to-understand video lessons',
      'Important Sanskrit grammar rules explained simply',
      'Board exam-oriented question practice',
      'Comprehensive downloadable PDF notes',
      'Practice quiz & online MCQ test after each session',
    ],
    keyFeatures: [
      'Learn complete exam grammar in just 2 structured days',
      'Tricks and shortcuts for memorizing शब्दरूप and धातुरूप',
      'Board-pattern question paper solving strategies',
      'Instant self-evaluation through online MCQ tests',
      'Curated by MYBOLI with 26+ years of language teaching expertise',
    ],
    videos: [
      {
        id: 1,
        day: 'DAY 1',
        title: 'वर्णमाला, अनुस्वार नियम & व्याकरण पाया',
        duration: '35 mins',
        topics: ['वर्णमाला – Quick Revision', 'अनुस्वार नियम (Pronunciation & Writing rules)', 'Common errors students make in spelling'],
      },
      {
        id: 2,
        day: 'DAY 1',
        title: 'अव्यय & शब्दरूप – Easy Learning Tricks',
        duration: '40 mins',
        topics: ['अव्यय – Most important exam words', 'शब्दरूप – Memory tricks for noun declensions', 'Day 1 Practice Worksheet & Online MCQ Test'],
      },
      {
        id: 3,
        day: 'DAY 2',
        title: 'धातुरूप & सन्धि – Exam Concepts',
        duration: '45 mins',
        topics: ['धातुरूप – Tenses, conjugations and tables', 'सन्धि – Rules made easy with exam examples', 'Common Board exam question formats'],
      },
      {
        id: 4,
        day: 'DAY 2',
        title: 'वाक्यरचना & Board Pattern Final Practice',
        duration: '50 mins',
        topics: ['वाक्यरचना – Sentence construction guidelines', 'High-weightage Board exam grammar questions', 'Final Online Comprehensive Test'],
      },
    ],
    dayWisePlan: [
      {
        day: 'DAY 1: SANSKRIT GRAMMAR',
        title: 'Building Strong Grammar Foundations',
        items: [
          'वर्णमाला – Quick Revision',
          'अनुस्वार नियम (Rules for accurate writing)',
          'अव्यय – Important Words & Usages',
          'शब्दरूप – Easy Learning Tricks & Shortcuts',
          'Practice Worksheet',
          'Online MCQ Test',
        ],
      },
      {
        day: 'DAY 2: BOARD EXAM PRACTICE',
        title: 'Exam-Oriented Questions & Mastery',
        items: [
          'धातुरूप (Verb roots & tables)',
          'सन्धि (Combination rules and identification)',
          'वाक्यरचना (Sentence construction)',
          'Important Grammar Questions',
          'Board Pattern Practice Paper',
          'Final Online Test',
        ],
      },
    ],
    curriculum: [
      {
        module: 'Day 1: Sanskrit Grammar Foundations',
        topics: [
          'वर्णमाला quick recap and phonetics',
          'अनुस्वार नियम and proper application in writing',
          'अव्यय (Indeclinable words) with examples',
          'शब्दरूप shortcuts to remember cases without confusion',
          'Day 1 Practice Worksheet & Online MCQ Test',
        ],
      },
      {
        module: 'Day 2: Board Exam Practice & Scoring',
        topics: [
          'धातुरूप (Verb roots, present, past, imperative)',
          'सन्धि rules and identification drills',
          'वाक्यरचना (Sentence formation) step-by-step',
          'Solving top repeated Board grammar questions',
          'Final comprehensive online mock test',
        ],
      },
    ],
    schedule: 'Anytime instant access to 4 video lessons + PDF Notes & Practice Quizzes',
    materialsProvided: [
      'Complete 2-Day Sanskrit Grammar PDF notes',
      'Day 1 & Day 2 Printable Worksheets',
      'Online MCQ test portal access with instant score analysis',
    ],
  },
];

export const uspsData = [
  { id: '01', title: '26+ Years of Teaching Experience', desc: 'Over two and a half decades of dedicated teaching experience and trusted academic guidance.' },
  { id: '02', title: 'Experienced and Dedicated Faculty', desc: 'Focused guidance from dedicated faculty who understand student hurdles and simplify learning.' },
  { id: '03', title: 'All Subjects Under One Roof', desc: 'Complete coaching solutions for school standards, junior college science, and languages.' },
  { id: '04', title: 'Board Examination Expertise', desc: 'Deep alignment with CBSE & State Board curricula, marking schemes, and question patterns.' },
  { id: '05', title: 'Specialised Language Programmes', desc: 'Signature coaching in Marathi, Hindi, and Sanskrit to maximize overall Board percentages.' },
  { id: '06', title: 'Regular Tests and Academic Monitoring', desc: 'Frequent assessments, performance tracking, and structured feedback for continuous progress.' },
  { id: '07', title: 'Student-Centric Learning Environment', desc: 'Supportive classrooms with personal attention to help every student progress with confidence.' },
];
