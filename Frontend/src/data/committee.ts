export interface CommitteeMember {
  id: string;
  name: string;
  role: string;
  roleBadge: string;
  category: 'executive' | 'trustees';
  badgeColor: string;
  cardImage: string;
  modalAvatar: string;
  summary: string;
  bio: string[];
  hasSocials?: boolean;
}

export const COMMITTEE_MEMBERS: CommitteeMember[] = [
  {
    id: 'karunanidhi',
    name: 'Mr Kaviarasan Karunanidhi',
    role: 'President, RISE Foundation',
    roleBadge: 'PRESIDENT',
    category: 'executive',
    badgeColor: '#4a90a4',
    cardImage:
      'https://risefoundationuk.com/wp-content/uploads/2021/12/kaviarasan-karunanidhi-300x300.jpg',
    modalAvatar:
      'https://risefoundationuk.com/wp-content/uploads/2021/12/kaviarasan-karunanidhi-300x300.jpg',
    summary:
      'Founding President of RISE Foundation Leicestershire, leading strategic charity development, community volunteer coordination, and inclusive philanthropic outreaches.',
    bio: [
      "Kaviarasan Karunanidhi is the President and founding driving force of RISE Foundation Leicestershire. Leading with vision and civic passion, Kaviarasan guides the foundation's strategic expansion, digital infrastructure, community partnership networks, and volunteer engagement.",
      'Under his leadership, RISE has mobilized Leicestershire youth programs, educational outreach circuits, and hardship relief campaigns with a strong focus on transparency and empowerment.',
    ],
    hasSocials: true,
  },
  {
    id: 'varadhan',
    name: 'Dr Balaji Varadhan',
    role: 'Vice-President',
    roleBadge: 'VICE-PRESIDENT',
    category: 'executive',
    badgeColor: '#4a90a4',
    cardImage:
      'https://risefoundationuk.com/wp-content/uploads/2021/12/balaji-varadhan-300x300.jpg',
    modalAvatar:
      'https://risefoundationuk.com/wp-content/uploads/2021/12/balaji-varadhan-300x300.jpg',
    summary:
      'Coordinates healthcare mentorship and operational outreach across Leicestershire, helping formulate community initiatives and student mentoring sessions.',
    bio: [
      "Dr Balaji Varadhan serves as Vice-President of RISE Foundation. As an experienced physician and community advocate, Dr Varadhan coordinates clinical alignment across the foundation's educational events, spearheading mentorship pathways and youth leadership initiatives in Leicestershire.",
    ],
  },
  {
    id: 'ganesan',
    name: 'Dr Subramanian Ganesan',
    role: 'General Secretary',
    roleBadge: 'GENERAL SECRETARY',
    category: 'executive',
    badgeColor: '#4a90a4',
    cardImage:
      'https://risefoundationuk.com/wp-content/uploads/2021/12/subramanian-ganesan-300x300.jpg',
    modalAvatar:
      'https://risefoundationuk.com/wp-content/uploads/2021/12/subramanian-ganesan-300x300.jpg',
    summary:
      'Manages constitutional filings, statutory charity governance with the Charity Commission, communications, and organizational record-keeping for RISE Foundation UK.',
    bio: [
      'Dr Subramanian Ganesan serves as General Secretary of RISE Foundation UK. He oversees statutory administrative compliance with the Charity Commission for England & Wales, coordinates trustee governance assemblies, and facilitates transparent communication across all operational projects.',
    ],
  },
  {
    id: 'prasad',
    name: 'Mr Gamma Manohara Prasad',
    role: 'Treasurer',
    roleBadge: 'TREASURER',
    category: 'executive',
    badgeColor: '#4a90a4',
    cardImage:
      'https://risefoundationuk.com/wp-content/uploads/2021/12/gamma-manohara-prasad-300x300.jpg',
    modalAvatar:
      'https://risefoundationuk.com/wp-content/uploads/2021/12/gamma-manohara-prasad-300x300.jpg',
    summary:
      'Provides robust fiscal stewardship, supervising charity budgeting, statutory audits, fund allocation, and transparent 100% donation distribution to frontline MMI.',
    bio: [
      'Gamma Manohara Prasad acts as Honorary Treasurer of RISE Foundation UK. He brings deep commercial acumen and financial discipline, guaranteeing our strict 100% voluntary expenditure model where donations directly fuel grassroots initiatives without administrative overhead.',
    ],
  },
  {
    id: 'sundaram',
    name: 'Dr Premkumar Sundaram',
    role: 'Trustee',
    roleBadge: 'TRUSTEE',
    category: 'trustees',
    badgeColor: '#047857',
    cardImage:
      'https://risefoundationuk.com/wp-content/uploads/2021/12/premkumar-sundaram-300x300.jpg',
    modalAvatar:
      'https://risefoundationuk.com/wp-content/uploads/2021/12/premkumar-sundaram-300x300.jpg',
    summary:
      "Brings extensive clinical experience and healthcare insight, guiding RISE's clinical workshops, community medical events, and young scholar bursary MMI.",
    bio: [
      'Dr Premkumar Sundaram is a Trustee of RISE Foundation. With senior NHS medical experience, Dr Sundaram provides clinical stewardship to community wellness screening sessions and supports medical school admissions masterclasses for underrepresented students.',
    ],
  },
  {
    id: 'seetharaman',
    name: 'Mr Suresh Seetharaman',
    role: 'Trustee',
    roleBadge: 'TRUSTEE',
    category: 'trustees',
    badgeColor: '#047857',
    cardImage:
      'https://risefoundationuk.com/wp-content/uploads/2021/12/suresh-seetharaman-300x300.jpg',
    modalAvatar:
      'https://risefoundationuk.com/wp-content/uploads/2021/12/suresh-seetharaman-300x300.jpg',
    summary:
      'Active community organizer coordinating grassroots volunteer networks, logistics for festive relief initiatives, and regional partnerships in Leicestershire.',
    bio: [
      'Suresh Seetharaman serves as a Trustee for RISE Foundation, directing frontline community logistics, relief supply drives, and regional collaborations with local educational and charitable trusts throughout Leicestershire.',
    ],
  },
  {
    id: 'nambi',
    name: 'Dr Balamurugan Nambi',
    role: 'Trustee',
    roleBadge: 'TRUSTEE',
    category: 'trustees',
    badgeColor: '#047857',
    cardImage:
      'https://risefoundationuk.com/wp-content/uploads/2021/12/balamurugan-nambi-300x300.jpg',
    modalAvatar:
      'https://risefoundationuk.com/wp-content/uploads/2021/12/balamurugan-nambi-300x300.jpg',
    summary:
      "NHS clinical practitioner contributing to RISE's medical screening MMI, cardiovascular health literacy drives, and public wellbeing workshops.",
    bio: [
      'Dr Balamurugan Nambi is an active medical practitioner and Trustee. He directs preventive health literacy modules and plays an integral role in structuring academic career guidance workshops for young people in the Midlands.',
    ],
  },
  {
    id: 'durairaj',
    name: 'Dr Saravanan Durairaj',
    role: 'Trustee',
    roleBadge: 'TRUSTEE',
    category: 'trustees',
    badgeColor: '#047857',
    cardImage:
      'https://risefoundationuk.com/wp-content/uploads/2023/03/Saran-600x600.png',
    modalAvatar:
      'https://risefoundationuk.com/wp-content/uploads/2023/03/Saran-600x600.png',
    summary:
      'Specialises in youth higher education access, supporting mock interviews and educational enrichment initiatives for state school pupils aspiring to enter STEM and healthcare careers.',
    bio: [
      'Dr Saravanan Durairaj is a Trustee committed to widening participation in higher education. He helps organize simulated interview stations, university bursary programs, and mentoring networks for state school pupils.',
    ],
  },
  {
    id: 'sridhar',
    name: 'Dr Thiagarajan Sridhar',
    role: 'Trustee',
    roleBadge: 'TRUSTEE',
    category: 'trustees',
    badgeColor: '#047857',
    cardImage:
      'https://risefoundationuk.com/wp-content/uploads/2021/12/thiagarajan-sridhar.jpg',
    modalAvatar:
      'https://risefoundationuk.com/wp-content/uploads/2021/12/thiagarajan-sridhar.jpg',
    summary:
      'Supports charitable governance and health wellness MMI, championing preventative public health workshops and student clinical shadowing opportunities.',
    bio: [
      'Dr Thiagarajan Sridhar serves as Trustee for RISE Foundation, contributing clinical oversight, ethical compliance, and supporting Leicester community health camps that screen for early diabetes and cardiovascular risks.',
    ],
  },
  {
    id: 'rayan',
    name: 'Dr Faizal M Rayan',
    role: 'Trustee',
    roleBadge: 'TRUSTEE',
    category: 'trustees',
    badgeColor: '#047857',
    cardImage:
      'https://risefoundationuk.com/wp-content/uploads/2021/12/faizal-m-rayan-1.jpg',
    modalAvatar:
      'https://risefoundationuk.com/wp-content/uploads/2021/12/faizal-m-rayan-1.jpg',
    summary:
      "Oversees medical mentorship modules, community health camp delivery, and clinical leadership strategies within RISE Foundation's core philanthropic focus areas.",
    bio: [
      'Dr Faizal M Rayan is a Trustee championing medical student mentorship, clinical skill seminars, and charitable volunteer mobilisation across Leicester and the surrounding East Midlands communities.',
    ],
  },
];

export interface CommitteeHistoryEntry {
  badge: string;
  name: string;
  designation: string;
  category: string;
  isCurrent?: boolean;
}

export interface CommitteeHistoryGroup {
  label: string;
  subtitle: string;
  entries: CommitteeHistoryEntry[];
}

/**
 * Officer / Presidential Leadership History.
 * Source: https://risefoundationuk.com/ & Charity Commission (1190740).
 */
export const COMMITTEE_HISTORY: CommitteeHistoryGroup[] = [
  {
    label: '2020s',
    subtitle: '2 Presidents',
    entries: [
      {
        badge: '2020',
        name: 'Dr. Premkumar Sundaram',
        designation: 'President • Leicestershire',
        category: '2020 - 2023',
        isCurrent: false,
      },
      {
        badge: '2023',
        name: 'Mr. Kaviarasan Karunanidhi',
        designation: 'President • Leicestershire',
        category: '2023 - ',
        isCurrent: true,
      },
    ],
  },
];
