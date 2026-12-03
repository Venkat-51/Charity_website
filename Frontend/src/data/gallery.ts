export interface GalleryPhoto {
  id: number;
  cardImage: string;
  fullImage: string;
  alt: string;
  badge: string;
  cardTitle: string;
  lightboxTitle: string;
  lightboxDesc: string;
  lightboxCategory: string;
  categories: Array<'mmi' | 'gatherings' | 'volunteer' | 'sports'>;
}

export const GALLERY_FILTERS = [
  { key: 'all', label: 'All Photos (11)' },
  { key: 'mmi', label: 'MMI Medical Prep & Mentoring' },
  { key: 'gatherings', label: 'Community Gatherings & Feasts' },
  { key: 'volunteer', label: 'Volunteer & Youth Action' },
  { key: 'sports', label: 'Sports & Wellness' },
] as const;

export const GALLERY_PHOTOS: GalleryPhoto[] = [
  {
    id: 0,
    cardImage: 'https://risefoundationuk.com/wp-content/uploads/2025/02/17-1024x684.jpg',
    fullImage: 'https://risefoundationuk.com/wp-content/uploads/2025/02/17.jpg',
    alt: 'MMI Mentorship Seminar & Keynote',
    badge: 'MMI Medical Mentoring',
    cardTitle: 'Keynote & Medical Seminar',
    lightboxTitle: 'MMI Practice Day Mock Stations in Action',
    lightboxDesc:
      'Clinical mentors guiding aspiring medical students with presentation projection and official RISE banners in Leicestershire.',
    lightboxCategory: 'MMI Practice Day',
    categories: ['mmi'],
  },
  {
    id: 1,
    cardImage: 'https://risefoundationuk.com/wp-content/uploads/2023/11/RISE-christmas-1024x706.png',
    fullImage: 'https://risefoundationuk.com/wp-content/uploads/2023/11/RISE-christmas.png',
    alt: 'Annual Community Christmas Gathering',
    badge: 'Community Gathering',
    cardTitle: 'Annual Festive Celebration',
    lightboxTitle: 'Annual Community Christmas & Family Celebration',
    lightboxDesc:
      'Families, children, volunteers, and trustees gathered together for RISE Foundation UK’s annual festive celebration.',
    lightboxCategory: 'Community Gathering',
    categories: ['gatherings'],
  },
  {
    id: 2,
    cardImage: 'https://risefoundationuk.com/wp-content/uploads/2022/09/IMG_0809-1-1024x576.jpg',
    fullImage: 'https://risefoundationuk.com/wp-content/uploads/2022/09/IMG_0809-1-scaled.jpg',
    alt: 'Community Volunteer Trek & Wellness',
    badge: 'Volunteer & Wellness',
    cardTitle: 'Community Volunteer Trek',
    lightboxTitle: 'Community Volunteer Trek & Outdoor Wellness',
    lightboxDesc:
      'Trustees, organisers, and outdoor walking volunteers coming together for community fitness and fundraising.',
    lightboxCategory: 'Volunteer Trek',
    categories: ['volunteer', 'sports'],
  },
  {
    id: 3,
    cardImage: 'https://risefoundationuk.com/wp-content/uploads/2025/02/1.jpg',
    fullImage: 'https://risefoundationuk.com/wp-content/uploads/2025/02/1.jpg',
    alt: 'Volunteer Briefing & Candidate Logistics',
    badge: 'MMI Preparation',
    cardTitle: 'Morning Hall Logistics & Briefing',
    lightboxTitle: 'MMI Candidate Briefing & Setup Session',
    lightboxDesc:
      'Volunteers and candidates assembled in the hall with materials and station coordinators.',
    lightboxCategory: 'MMI Setup & Briefing',
    categories: ['volunteer', 'mmi'],
  },
  {
    id: 4,
    cardImage: 'https://risefoundationuk.com/wp-content/uploads/2025/02/6.jpg',
    fullImage: 'https://risefoundationuk.com/wp-content/uploads/2025/02/6.jpg',
    alt: 'Admissions Ethics Seminar & Q&A',
    badge: 'Clinical Guidance',
    cardTitle: 'Interactive Admissions Q&A',
    lightboxTitle: 'MMI Seminar & Mentorship Keynote',
    lightboxDesc:
      'Clinical mentors addressing students and parents on medical school admissions and interview ethics.',
    lightboxCategory: 'Clinical Keynote',
    categories: ['mmi'],
  },
  {
    id: 5,
    cardImage: 'https://risefoundationuk.com/wp-content/uploads/2025/03/group_pic-1024x684.webp',
    fullImage: 'https://risefoundationuk.com/wp-content/uploads/2025/03/group_pic.webp',
    alt: 'MMI Practice Day Cohort & Examiners',
    badge: 'Community Hall',
    cardTitle: 'MMI Cohort & Examiners',
    lightboxTitle: 'MMI Practice Day Cohort & NHS Examiners',
    lightboxDesc:
      'Aspiring medical students, NHS doctors, and RISE Foundation volunteers gathered at the MMI Practice Day.',
    lightboxCategory: 'Community Networking',
    categories: ['gatherings', 'mmi'],
  },
  {
    id: 6,
    cardImage: 'https://risefoundationuk.com/wp-content/uploads/2025/02/10.jpg',
    fullImage: 'https://risefoundationuk.com/wp-content/uploads/2025/02/10.jpg',
    alt: 'Audience Mentorship & Lecture',
    badge: 'Mentorship Keynote',
    cardTitle: 'Clinical Evaluation Overview',
    lightboxTitle: 'Interactive Clinical Presentation & Q&A',
    lightboxDesc:
      'Clinician speakers guiding students and families through structured MMI station feedback.',
    lightboxCategory: 'Interactive Q&A',
    categories: ['mmi'],
  },
  {
    id: 7,
    cardImage: 'https://risefoundationuk.com/wp-content/uploads/2021/12/DSC_0943-1024x683.jpg',
    fullImage: 'https://risefoundationuk.com/wp-content/uploads/2021/12/DSC_0943-scaled.jpg',
    alt: 'Community Volunteers & Hospitality',
    badge: 'Community Gathering',
    cardTitle: 'Volunteer Hospitality & Community',
    lightboxTitle: 'RISE Foundation Community Gathering',
    lightboxDesc:
      'Trustees, volunteers, and Leicestershire residents together at a community outreach event.',
    lightboxCategory: 'Community Gathering',
    categories: ['gatherings', 'volunteer'],
  },
  {
    id: 8,
    cardImage: 'https://risefoundationuk.com/wp-content/uploads/2022/09/IMG_0847-1024x768.jpg',
    fullImage: 'https://risefoundationuk.com/wp-content/uploads/2022/09/IMG_0847-scaled.jpg',
    alt: 'RISE Sports Day & Community Vitality',
    badge: 'Sports & Vitality',
    cardTitle: 'Youth Sports & Wellness Day',
    lightboxTitle: 'RISE Sports Day & Community Vitality',
    lightboxDesc:
      'Celebrating youth participation, teamwork, and community wellbeing at RISE Foundation sports day.',
    lightboxCategory: 'Youth Sports',
    categories: ['sports'],
  },
  {
    id: 9,
    cardImage: 'https://risefoundationuk.com/wp-content/uploads/2021/12/DSC_0925-1024x683.jpg',
    fullImage: 'https://risefoundationuk.com/wp-content/uploads/2021/12/DSC_0925-1024x683.jpg',
    alt: 'Morning Hall Setup & Coordination',
    badge: 'Volunteer Action',
    cardTitle: 'Hall Assembly & Preparation',
    lightboxTitle: 'Volunteer Hall Coordination & Preparation',
    lightboxDesc:
      'Volunteers coordinating logistics and welcoming attendees into the community venue.',
    lightboxCategory: 'Volunteer Action',
    categories: ['volunteer'],
  },
  {
    id: 10,
    cardImage: 'https://risefoundationuk.com/wp-content/uploads/2025/02/12.jpg',
    fullImage: 'https://risefoundationuk.com/wp-content/uploads/2025/02/12.jpg',
    alt: 'Youth Registration & Welcome Desk',
    badge: 'Youth Empowerment',
    cardTitle: 'Youth Registration & Welcome Desk',
    lightboxTitle: 'Youth Registration & Welcoming Desk',
    lightboxDesc:
      'Volunteers and students at the registration desk during the RISE Foundation educational workshop.',
    lightboxCategory: 'Youth Empowerment',
    categories: ['volunteer', 'mmi'],
  },
];
