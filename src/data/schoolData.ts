export const SCHOOL_INFO = {
  name: 'Puna International School',
  trust: 'Shree Swaminarayan Gurukul, Zundal',
  mottoDevanagari: 'विद्या विनयेन शोभते',
  mottoEnglish: 'Knowledge shines through humility',
  session: '2027–2028',
  gradesOpen: 'Nursery to Class XI',
  streams: 'Science, Commerce & Humanities',
  board: 'CBSE Affiliated',
  address:
    'Shree Swaminarayan Gurukul, Chandkheda - Zundal Rd, Chandkheda, Ahmedabad, Zundal, Gujarat 382421',
  addressShort: 'Chandkheda - Zundal Rd, Ahmedabad',
  primaryPhoneDisplay: '099259 91800',
  primaryPhoneTel: '+919925991800',
  secondaryPhoneDisplay: '093134 81215',
  secondaryPhoneTel: '+919313481215',
  mapsUrl:
    'https://www.google.com/maps/search/?api=1&query=Shree+Swaminarayan+Gurukul+Chandkheda+Zundal+Rd+Ahmedabad+Gujarat+382421',
  visitingHours: 'Monday to Saturday, 8:00 AM – 2:30 PM',
};

export const SCHOOL_IMAGES = {
  campusMain: '/assets/aistudio/images__2__f700c9fd.jpg',
  assemblyHall: '/assets/aistudio/images__4__3323ba2d.jpg',
  swamijiBlessings: '/assets/aistudio/images__5__ebd6af77.jpg',
  sportsParade: '/assets/aistudio/images__6__f06504a2.jpg',
  admissionBanner: '/assets/aistudio/WhatsApp_Image_2026-12-25_at_1.37.00_PM_05aced2a.jpeg',
  commHumResultBanner: '/assets/aistudio/WhatsApp_Image_2026-12-25_at_1.38.16_PM_1fa63521.jpeg',
  scienceResultBanner: '/assets/aistudio/WhatsApp_Image_2026-12-25_at_1.37.07_PM_c8524f09.jpeg',
};

export interface ProofStat {
  value: string;
  label: string;
  detail: string;
}

export const HERO_PROOF_STATS: ProofStat[] = [
  {
    value: '100%',
    label: 'Board Pass Result',
    detail: 'XII Commerce & Humanities, 2025–26',
  },
  {
    value: '96.40%',
    label: 'Highest Science Score',
    detail: 'Tirth Patel, Class XII Science 2026',
  },
  {
    value: '55',
    label: 'Students Above 90%',
    detail: 'Class XII Science graduating batch',
  },
  {
    value: 'Nursery–XI',
    label: 'Admissions Open',
    detail: 'Academic Session 2027–2028',
  },
];

export interface GurukulPillar {
  number: string;
  title: string;
  description: string;
}

export const GURUKUL_PILLARS: GurukulPillar[] = [
  {
    number: '01.',
    title: 'Sanskar & Character',
    description:
      'Daily assemblies, humility, and respect for elders shaped under the spiritual guidance of Shree Swaminarayan Gurukul saints.',
  },
  {
    number: '02.',
    title: 'Focused CBSE Academics',
    description:
      'Structured concept-based teaching from foundational literacy through Class XII board preparation across Science, Commerce, and Humanities.',
  },
  {
    number: '03.',
    title: 'Discipline, Sports & Expression',
    description:
      'House parades, outdoor athletics, public speaking on stage, and cultural celebrations that build steady confidence in every student.',
  },
];

export interface AcademicStage {
  id: 'pre-primary' | 'primary-middle' | 'secondary' | 'senior-secondary';
  tabLabel: string;
  gradeRange: string;
  heading: string;
  summary: string;
  focusAreas: string[];
  outcomes: string;
}

export const ACADEMIC_STAGES: AcademicStage[] = [
  {
    id: 'pre-primary',
    tabLabel: 'Pre-Primary',
    gradeRange: 'Nursery, LKG & UKG',
    heading: 'Joyful beginnings in a safe, caring Gurukul setting',
    summary:
      'Young learners build curiosity, spoken confidence, good manners, and early motor skills through storytelling, music, guided play, and foundational phonics.',
    focusAreas: [
      'Early English phonics, vocabulary & conversation',
      'Number readiness through hands-on activities',
      'Art, rhythm, prayer & morning circle habits',
      'Personal hygiene, sharing & respectful conduct',
    ],
    outcomes: 'Prepares students smoothly for primary school routines with warmth and structure.',
  },
  {
    id: 'primary-middle',
    tabLabel: 'Primary & Middle',
    gradeRange: 'Classes I to VIII',
    heading: 'Strong fundamentals across languages, math, and inquiry',
    summary:
      'Classroom instruction pairs CBSE core subjects with speaking opportunities during morning assembly, visual projects, and disciplined study habits.',
    focusAreas: [
      'English, Hindi, Gujarati & Sanskrit foundations',
      'Mathematics reasoning & everyday problem solving',
      'Science observation, experiments & social studies',
      'Computer literacy, sports drills & stage speaking',
    ],
    outcomes: 'Builds reading fluency, neat presentation, and independent homework discipline.',
  },
  {
    id: 'secondary',
    tabLabel: 'Secondary',
    gradeRange: 'Classes IX & X',
    heading: 'Board readiness built through steady practice and mentoring',
    summary:
      'Students strengthen conceptual clarity for CBSE Class X boards with regular chapter assessments, doubt-clearing support, and close teacher-parent coordination.',
    focusAreas: [
      'Mathematics, Science & Social Science mastery',
      'Structured answer writing & periodic mock tests',
      'Individual academic progress reviews with parents',
      'Guidance for choosing XI–XII academic streams',
    ],
    outcomes: 'Equips students with calm examination confidence and clear stream goals.',
  },
  {
    id: 'senior-secondary',
    tabLabel: 'Senior Secondary',
    gradeRange: 'Classes XI & XII',
    heading: 'Focused pathways in Science, Commerce & Humanities',
    summary:
      'Backed by a 100% CBSE pass result in Commerce & Humanities (2025–26) and 55 Science students scoring above 90% in Batch 2026.',
    focusAreas: [
      'Science: Physics, Chemistry, Mathematics & Biology',
      'Commerce: Accountancy, Business Studies & Economics',
      'Humanities: History, Political Science & Social Inquiry',
      'Rigorous board revision & personalized faculty mentoring',
    ],
    outcomes: 'Consistently delivers high board percentages and university readiness.',
  },
];

export interface ScienceTopper {
  rank: number;
  name: string;
  percentage: string;
}

export const SCIENCE_TOPPERS_2026: ScienceTopper[] = [
  { rank: 1, name: 'Tirth Patel', percentage: '96.40%' },
  { rank: 2, name: 'Kushal Patel', percentage: '96.20%' },
  { rank: 3, name: 'Aadi Jain', percentage: '95.60%' },
  { rank: 3, name: 'Ankit Godara', percentage: '95.60%' },
  { rank: 5, name: 'Shaurya Patel', percentage: '95.40%' },
  { rank: 6, name: 'Priyansh Patel', percentage: '95.00%' },
  { rank: 6, name: 'Ayush Gupta', percentage: '95.00%' },
  { rank: 8, name: 'Maitri Patel', percentage: '94.60%' },
  { rank: 9, name: 'Nipun Gupta', percentage: '94.40%' },
  { rank: 9, name: 'Aayush Bansal', percentage: '94.40%' },
  { rank: 11, name: 'Yuvrajsinh Yadav', percentage: '94.20%' },
  { rank: 12, name: 'Shubham Ghanshala', percentage: '94.00%' },
  { rank: 13, name: 'Patel Rena', percentage: '93.80%' },
];

export const SCIENCE_BATCH_SUMMARY = [
  { range: 'Above 90%', count: '55', unit: 'Students' },
  { range: '85% to 90%', count: '65', unit: 'Students' },
  { range: '80% to 85%', count: '71', unit: 'Students' },
];

export interface GalleryItem {
  id: string;
  src: string;
  alt: string;
  title: string;
  category: string;
  description: string;
  objectPosition?: string;
}

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'campus-building',
    src: SCHOOL_IMAGES.campusMain,
    alt: 'Puna International School main campus building at Shree Swaminarayan Gurukul, Zundal',
    title: 'Main Academic Building',
    category: 'Campus',
    description:
      'Shaded verandas, airy classrooms, and green lawn space inside Shree Swaminarayan Gurukul on Chandkheda–Zundal Road.',
    objectPosition: 'object-center',
  },
  {
    id: 'sports-parade',
    src: SCHOOL_IMAGES.sportsParade,
    alt: 'Students marching with a saffron flag during outdoor sports assembly',
    title: 'Sports Parade & Saffron Flag March',
    category: 'Sports & Houses',
    description:
      'Students dressed in sports uniforms and orange caps leading the march-past on the school ground.',
    objectPosition: 'object-top',
  },
  {
    id: 'assembly-hall',
    src: SCHOOL_IMAGES.assemblyHall,
    alt: 'Student speaking into a microphone during morning assembly in the school hall',
    title: 'Morning Assembly & Public Speaking',
    category: 'Student Life',
    description:
      'Confidence on stage begins early—students address peers and teachers during regular gatherings in the Gurukul hall.',
    objectPosition: 'object-center',
  },
  {
    id: 'swamiji-blessings',
    src: SCHOOL_IMAGES.swamijiBlessings,
    alt: 'Swamiji in saffron robes receiving a framed portrait artwork presented by students',
    title: 'Gurukul Blessings & Cultural Honor',
    category: 'Sanskar & Values',
    description:
      'Students and parents offering artwork and seeking blessings from Swamiji, keeping humility and gratitude central to school life.',
    objectPosition: 'object-top',
  },
  {
    id: 'comm-hum-2026',
    src: SCHOOL_IMAGES.commHumResultBanner,
    alt: 'Official 100 percent result celebration poster for Class 12 Commerce and Humanities batch 2025-26',
    title: '100% Result — XII Comm. & Hum. 2025–26',
    category: 'Board Results',
    description:
      'Celebrating a perfect 100% CBSE result achieved together by our students, teachers, and parents.',
    objectPosition: 'object-center',
  },
  {
    id: 'science-2026',
    src: SCHOOL_IMAGES.scienceResultBanner,
    alt: 'Official Class 12 Science Batch 2026 top performers poster showing 55 students above 90 percent',
    title: 'Batch 2026 — XII Science Achievers',
    category: 'Board Results',
    description:
      'Top performers led by Tirth Patel (96.40%), with 55 students scoring above 90% and 191 students above 80%.',
    objectPosition: 'object-top',
  },
  {
    id: 'admission-open',
    src: SCHOOL_IMAGES.admissionBanner,
    alt: 'Official Admission Open 2027-2028 banner for Nursery to Class XI at Puna International School Zundal',
    title: 'Admissions Open 2027–2028',
    category: 'Admissions',
    description:
      'Applications invited for Nursery to Class XI across Science, Commerce, and Humanities streams. Contact 099259 91800 or 093134 81215.',
    objectPosition: 'object-center',
  },
];
