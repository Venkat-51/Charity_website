export interface CourseDomain {
  domain: string;
  icon: string;
  iconBg: string;
  iconText: string;
  title: string;
  description: string;
  tagIcon: string;
  tagLabel: string;
}

export const MMI_DOMAINS: CourseDomain[] = [
  {
    domain: 'Domain 01',
    icon: 'dynamic_feed',
    iconBg: 'bg-blue-50',
    iconText: 'text-[#173b67]',
    title: 'Realistic Mock Interview Circuits',
    description:
      '10+ intense physical stations arranged in true ring formation. Experience rapid transitions between ethics, data analysis, and roleplay.',
    tagIcon: 'schedule',
    tagLabel: 'Timed buzzer rotations',
  },
  {
    domain: 'Domain 02',
    icon: 'theater_comedy',
    iconBg: 'bg-emerald-50',
    iconText: 'text-emerald-700',
    title: 'Scenario-Based Clinical & Ethical Drills',
    description:
      'Simulated patient scenarios and trained roleplayers testing bedside manner, breaking difficult news, and GMC dilemmas.',
    tagIcon: 'balance',
    tagLabel: '4-Pillar Ethical Framework',
  },
  {
    domain: 'Domain 03',
    icon: 'badge',
    iconBg: 'bg-amber-50',
    iconText: 'text-[#d97706]',
    title: 'Expert-Led NHS Evaluation',
    description:
      'Evaluated directly by practicing NHS consultants, registrars, and university admission interviewers who assess real candidates.',
    tagIcon: 'stethoscope',
    tagLabel: 'Senior NHS Clinicians',
  },
  {
    domain: 'Domain 04',
    icon: 'rate_review',
    iconBg: 'bg-purple-50',
    iconText: 'text-purple-700',
    title: 'Personalized Immediate Feedback',
    description:
      'Direct 3-minute 1-on-1 debrief at every station. Learn instantly what worked well, body language cues, and communication gaps.',
    tagIcon: 'bolt',
    tagLabel: 'Instant 1-on-1 verbal coaching',
  },
  {
    domain: 'Domain 05',
    icon: 'monitoring',
    iconBg: 'bg-teal-50',
    iconText: 'text-teal-700',
    title: 'Critical Thinking & Data Analysis',
    description:
      'Interpret epidemiological charts, NHS audit metrics, triage queues, and defend resource allocation judgements logically.',
    tagIcon: 'analytics',
    tagLabel: 'Audit, data & triage logic',
  },
  {
    domain: 'Domain 06',
    icon: 'groups_3',
    iconBg: 'bg-rose-50',
    iconText: 'text-rose-700',
    title: 'Teamwork & Multidisciplinary Action',
    description:
      'MDT collaboration drills, roleplay scenarios, and collaborative decision making under observation, showing respect across teams.',
    tagIcon: 'handshake',
    tagLabel: 'MDT & bedside manners',
  },
];

export const MMI_FAQS = [
  {
    question: 'Who can attend the RISE MMI Practice Day?',
    answer:
      'The course is tailored for Year 12 and Year 13 students across the UK preparing for undergraduate medical school admissions interviews (UCAS Medicine).',
  },
  {
    question: 'What makes RISE MMI unique compared to commercial courses?',
    answer:
      'Unlike commercial courses charging £400+, RISE MMI is an in-person, subsidised charity simulation run by 150+ NHS doctors with immediate 3-minute 1-on-1 feedback at every station.',
  },
  {
    question: 'What is included within the £150 candidate fee?',
    answer:
      'Your full 10+ station mock interview circuit, written candidate scorecards with domain metrics, printed RISE MMI Guide handbook, refreshments, and an open admissions Q&A panel.',
  },
  {
    question: 'Where is the venue and is parking available?',
    answer:
      'Held at The Kube, Leicester Racecourse (LE2 4AL). Free on-site parking is available for parents and candidates. Leicester Railway Station is ~10 minutes away.',
  },
  {
    question: 'What is the cancellation and refund policy?',
    answer:
      'Due to charitable commitments and clinician scheduling, registrations are non-refundable. You may contact our committee to request a transfer of your slot to an eligible peer.',
  },
  {
    question: 'How can we contact the programme coordinators?',
    answer: 'Email info@risefoundationuk.com or call our helpline on 0330 120 1890.',
  },
];
