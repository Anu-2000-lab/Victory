export type ProgramCategory =
  | 'all'
  | 'foundation'
  | 'boards'
  | 'senior'
  | 'revision';

export interface StudyTrackOption {
  id: string;
  label: string;
  shortLabel: string;
  batchCode: string;
  targetGrades: string;
  subjects: string[];
  testFrequency: string;
  timings: string;
  batchCap: string;
  focusSummary: string;
  programValue: string;
}

export interface ProgramItem {
  id: string;
  category: Exclude<ProgramCategory, 'all'>;
  batchCode: string;
  title: string;
  targetGrades: string;
  subjects: string;
  mode: string;
  testCadence: string;
  summary: string;
  highlights: string[];
  recommendedTiming: string;
  formOption: string;
}

export interface BatchSlot {
  id: string;
  batchCode: string;
  program: string;
  grades: string;
  days: string;
  timeWindow: string;
  session: 'morning' | 'evening' | 'weekend';
  weeklyTestDay: string;
  seatsStatus: string;
}

export interface TestimonialItem {
  id: string;
  name: string;
  role: string;
  context: string;
  outcome: string;
  quote: string;
}

export const PHONE_DISPLAY = '07678680154';
export const PHONE_HREF = 'tel:07678680154';
export const CAMPUS_ADDRESS = 'Pusta Main Road, Delhi';

export const STUDY_TRACK_TICKER_ITEMS = [
  'Class 9–12 Board Exam Mastery',
  'Concept-First Math & Science Foundations',
  'Weekly Test Series & Personal Doubt Sessions',
];

export const HERO_STUDY_TRACKS: StudyTrackOption[] = [
  {
    id: 'class-6-8',
    label: 'Class 6–8 Foundation',
    shortLabel: 'Class 6–8',
    batchCode: 'VC-FND-26',
    targetGrades: 'Classes 6, 7 & 8 (CBSE / ICSE)',
    subjects: ['Mathematics', 'Science', 'English Grammar & Writing'],
    testFrequency: 'Every Saturday · Chapter & Skill Check',
    timings: '3:30 PM – 5:00 PM (Mon–Sat)',
    batchCap: 'Max 16 Students / Batch',
    focusSummary:
      'Strong arithmetic, algebraic thinking, and daily notebook supervision so students build study discipline early.',
    programValue: 'Foundation Excellence Batch (Class 6–8)',
  },
  {
    id: 'class-9-10',
    label: 'Class 9–10 Boards',
    shortLabel: 'Class 9–10',
    batchCode: 'VC-BRD-10',
    targetGrades: 'Classes 9 & 10 Board Track',
    subjects: ['Mathematics (Standard / Basic)', 'Science (Phy, Chem, Bio)', 'Social Science Support'],
    testFrequency: 'Weekly Cumulative Tests + Monthly Full Mock',
    timings: '4:00 PM – 6:00 PM or 6:30 AM – 8:00 AM',
    batchCap: 'Max 18 Students / Batch',
    focusSummary:
      'NCERT line-by-line mastery, exemplar numericals, and board-style step-marking answer sheet evaluation.',
    programValue: 'Secondary Board Mastery (Class 9–10)',
  },
  {
    id: 'class-11-12',
    label: 'Class 11–12 Science / Commerce',
    shortLabel: 'Class 11–12',
    batchCode: 'VC-SNR-12',
    targetGrades: 'Senior Secondary (CBSE Board & Entrance Base)',
    subjects: ['Physics, Chemistry, Mathematics', 'Accountancy & Economics'],
    testFrequency: 'Bi-Weekly Topic Drills + Subjective Boards',
    timings: '7:00 AM – 8:45 AM or 5:30 PM – 7:30 PM',
    batchCap: 'Max 18 Students / Batch',
    focusSummary:
      'Deep derivations, multi-concept numerical problem solving, and case-study question readiness for Class 12.',
    programValue: 'Senior Secondary Subject Batches (Class 11–12)',
  },
  {
    id: 'test-series',
    label: 'Exam Revision & Test Series',
    shortLabel: 'Test Series',
    batchCode: 'VC-TST-26',
    targetGrades: 'Classes 9, 10, 11 & 12',
    subjects: ['Full Syllabus Sample Papers', 'Time-Bound Mock Exams', 'Remedial Clinics'],
    testFrequency: '2 Timed Papers / Week + Answer Review',
    timings: 'Weekend Slots (Sat & Sun, 9:00 AM – 12:30 PM)',
    batchCap: 'Individual Paper Grading',
    focusSummary:
      'Simulate real board exam pressure, fix recurring calculation mistakes, and tighten 3-hour time allocation.',
    programValue: 'Pre-Board & Sample Paper Test Series',
  },
];

export const PROGRAM_TABS: { id: ProgramCategory; label: string }[] = [
  { id: 'all', label: 'All Programs' },
  { id: 'foundation', label: 'Class 6–8 Foundation' },
  { id: 'boards', label: 'Class 9–10 Boards' },
  { id: 'senior', label: 'Class 11–12 Senior' },
  { id: 'revision', label: 'Test & Revision' },
];

export const PROGRAMS_LIST: ProgramItem[] = [
  {
    id: 'foundation-excellence',
    category: 'foundation',
    batchCode: 'VC-FND-068',
    title: 'Foundation Excellence Batch',
    targetGrades: 'Class 6–8',
    subjects: 'Mathematics, Science & English',
    mode: 'Offline Classroom · Pusta Main Road',
    testCadence: 'Weekly Saturday Skill Check',
    summary:
      'Builds rock-solid fundamentals in fractions, algebra, scientific reasoning, and structured writing with regular homework checks.',
    highlights: [
      'Step-by-step concept clarity before textbook exercises',
      'Daily homework & classwork copy verification',
      'Monthly parent-teacher progress call & score sheet',
    ],
    recommendedTiming: 'Afternoon (3:30 PM – 5:00 PM)',
    formOption: 'Foundation Excellence Batch (Class 6–8)',
  },
  {
    id: 'secondary-board-mastery',
    category: 'boards',
    batchCode: 'VC-BRD-091',
    title: 'Secondary Board Mastery',
    targetGrades: 'Class 9 & 10',
    subjects: 'Mathematics, Science (Phy · Chem · Bio)',
    mode: 'Offline Classroom · Pusta Main Road',
    testCadence: 'Weekly Chapter Test + Pre-Boards',
    summary:
      'NCERT line-by-line coverage, NCERT Exemplar practice, diagram precision, and CBSE board-pattern answer writing drills.',
    highlights: [
      'Complete syllabus completion well ahead of pre-boards',
      'Assertion-reasoning & competency-based question banks',
      'Step-wise marking feedback on every checked test copy',
    ],
    recommendedTiming: 'Evening (4:00 PM – 6:00 PM)',
    formOption: 'Secondary Board Mastery (Class 9–10)',
  },
  {
    id: 'senior-secondary-batches',
    category: 'senior',
    batchCode: 'VC-SNR-112',
    title: 'Senior Secondary Subject Batches',
    targetGrades: 'Class 11 & 12',
    subjects: 'Physics, Chemistry, Maths · Accountancy & Economics',
    mode: 'Offline Classroom · Pusta Main Road',
    testCadence: 'Bi-Weekly Numericals & Board Drills',
    summary:
      'Focused subject depth combining core derivations, numerical problem-solving fluency, and board exam presentation strategy.',
    highlights: [
      'Separate focused batches for Science & Commerce streams',
      'Curated formula sheets & derivation practice booklets',
      'Previous 10-year CBSE board paper analysis per chapter',
    ],
    recommendedTiming: 'Morning (6:30 AM – 8:30 AM) / Evening',
    formOption: 'Senior Secondary Subject Batches (Class 11–12)',
  },
  {
    id: 'weekend-doubt-clinic',
    category: 'revision',
    batchCode: 'VC-RMD-WKD',
    title: 'Weekend Doubt & Revision Clinic',
    targetGrades: 'Class 6–12 Remedial',
    subjects: 'Custom Chapter Backlogs · Math & Science',
    mode: 'Offline Classroom · Pusta Main Road',
    testCadence: 'Diagnostic Mini-Test After Clearing',
    summary:
      'Dedicated small-group and 1-on-1 remedial sessions designed to clear pending backlogs and strengthen weak chapters before unit tests.',
    highlights: [
      'Ideal for students joining mid-session or needing extra pace',
      'Targeted re-teaching of missed foundational concepts',
      'Guided worksheet practice right in front of faculty',
    ],
    recommendedTiming: 'Weekend (Sat & Sun)',
    formOption: 'Weekend Doubt & Revision Clinic',
  },
  {
    id: 'pre-board-test-series',
    category: 'revision',
    batchCode: 'VC-TST-PRE',
    title: 'Pre-Board & Sample Paper Test Series',
    targetGrades: 'Class 9–12 Exam Track',
    subjects: 'Full-Syllabus Mock Exams (Latest CBSE Pattern)',
    mode: 'Offline Classroom · Pusta Main Road',
    testCadence: '2 Timed Mock Exams Every Week',
    summary:
      'Strict 3-hour exam-hall simulation with individualized answer-sheet checking so students eliminate silly errors and manage time confidently.',
    highlights: [
      'Line-by-line grading with actionable score improvement notes',
      'Dedicated post-test paper discussion & mistake logbook',
      'Parent performance report after every test cycle',
    ],
    recommendedTiming: 'Weekend (Sat & Sun)',
    formOption: 'Pre-Board & Sample Paper Test Series',
  },
];

export const BATCH_SCHEDULE: BatchSlot[] = [
  {
    id: 'slot-1',
    batchCode: 'VC-M01',
    program: 'Senior Secondary Science (Phy / Chem / Math)',
    grades: 'Class 11 & 12',
    days: 'Mon – Sat',
    timeWindow: '06:45 AM – 08:30 AM',
    session: 'morning',
    weeklyTestDay: 'Saturday',
    seatsStatus: 'Open · 4 Seats Left',
  },
  {
    id: 'slot-2',
    batchCode: 'VC-M02',
    program: 'Secondary Board Morning Batch',
    grades: 'Class 10',
    days: 'Mon – Sat',
    timeWindow: '07:00 AM – 08:30 AM',
    session: 'morning',
    weeklyTestDay: 'Saturday',
    seatsStatus: 'Open · 6 Seats Left',
  },
  {
    id: 'slot-3',
    batchCode: 'VC-E01',
    program: 'Foundation Excellence Batch',
    grades: 'Class 6 – 8',
    days: 'Mon – Sat',
    timeWindow: '03:30 PM – 05:00 PM',
    session: 'evening',
    weeklyTestDay: 'Saturday',
    seatsStatus: 'Open · Enrollments Active',
  },
  {
    id: 'slot-4',
    batchCode: 'VC-E02',
    program: 'Secondary Board Mastery',
    grades: 'Class 9 & 10',
    days: 'Mon – Sat',
    timeWindow: '04:15 PM – 06:15 PM',
    session: 'evening',
    weeklyTestDay: 'Saturday',
    seatsStatus: 'Open · 5 Seats Left',
  },
  {
    id: 'slot-5',
    batchCode: 'VC-E03',
    program: 'Senior Secondary Commerce & Math',
    grades: 'Class 11 & 12',
    days: 'Mon – Sat',
    timeWindow: '05:30 PM – 07:30 PM',
    session: 'evening',
    weeklyTestDay: 'Sunday',
    seatsStatus: 'Open · Enrollments Active',
  },
  {
    id: 'slot-6',
    batchCode: 'VC-W01',
    program: 'Doubt Clinic & Pre-Board Test Series',
    grades: 'Class 6 – 12',
    days: 'Sat & Sun',
    timeWindow: '09:00 AM – 12:30 PM',
    session: 'weekend',
    weeklyTestDay: 'Every Sat / Sun',
    seatsStatus: 'Open · Weekly Registration',
  },
];

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: 'rev-1',
    name: 'Sunita Verma',
    role: 'Parent of Aarav Verma · Class 10 CBSE',
    context: 'Joined in Class 9 · Pusta Main Road Batch',
    outcome: 'Improved Math score from 64% to 93% in Boards',
    quote:
      'Earlier Aarav used to memorize steps without understanding why they worked. At Victory Classes, the teachers checked his rough work every single week and shared test marks directly with us. The small batch made all the difference.',
  },
  {
    id: 'rev-2',
    name: 'Rohan Chauhan',
    role: 'Class 12 Science Student · Physics & Maths',
    context: 'Morning Batch · 2025–26 Session',
    outcome: 'Cleared all Chapter Backlogs in 6 Weeks',
    quote:
      'Electrostatics and Calculus felt overwhelming until our teacher broke down every derivation from basics on the board. Whenever I missed a school practical day, the weekend doubt clinic helped me catch up without falling behind.',
  },
  {
    id: 'rev-3',
    name: 'Rajeshwari Tiwari',
    role: 'Parent of Ananya Tiwari · Class 8 Foundation',
    context: 'Evening Batch · 10-minute commute via Pusta Main Road',
    outcome: 'Consistent 90%+ across Term 1 & Term 2',
    quote:
      'The classroom atmosphere is calm, disciplined, and very safe for evening students. Because it is right on Pusta Main Road, commute is effortless, and teachers genuinely know every child by name and strength.',
  },
  {
    id: 'rev-4',
    name: 'Kunal Bhatia',
    role: 'Class 10 Student · Pre-Board Test Series',
    context: 'Weekend Sample Paper Track',
    outcome: 'Finished Board Maths Paper 15 Minutes Early',
    quote:
      'Writing full 3-hour tests every weekend fixed my time management. The checked answer sheets showed exactly where half-marks were getting cut in geometry proofs and chemical equations.',
  },
];
