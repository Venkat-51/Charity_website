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
    name: 'Kaviarasan Karunanidhi',
    role: 'President, RISE Foundation',
    roleBadge: 'PRESIDENT',
    category: 'executive',
    badgeColor: '#4a90a4',
    cardImage:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuB4VfJodJzu7xH3j_3XdMOp6-_nzDS75ZaRkNKft4P_TYH18LRjYgu20fDbdzcjjzDDDNBFXIH4vgkhZewfIkqwVLG2oYcqd26Y5pEWe9hIgyMHFa8PRQOzfFyUdS7aUzDF-Ng6oJvu7wYkgxr-gkWHgo2Fdt7XSc55x9jpsPuYbeDPY1b2CEjvvSmFNJGr96vSQXswQD3oXZJ55AXfZ5f3q1vOG32U-X84JVv_APvQIv5M_njXDgk2vg',
    modalAvatar:
      'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&crop=faces,top&w=400&h=400&q=80',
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
    role: 'Vice-President & Clinical Advisor',
    roleBadge: 'VICE-PRESIDENT',
    category: 'executive',
    badgeColor: '#4a90a4',
    cardImage:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuC5q-WEguAL4B3hL7Mwr-G8dwdPAjr9vYA4Xta5gUbi_YqnC60XGvNTfP3ozPTL80TlYdZ8hfq_K6jcFu10iDn3kFpUU6xtWGTUsLSXgMn806XldhMDgdkcZyDW2nKTWJyCkS-u1GHHLAnk6C3SqayO06LuqDwiRvO0ouh0F8AKC6X880IQXRkr3RBvKkHUFc0UJMOeMh_llJKBKYtTc7_a639BXAAoSKnv9ArwmvK6m54WX-q78ULgGw',
    modalAvatar:
      'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&crop=faces,top&w=400&h=400&q=80',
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
      'https://lh3.googleusercontent.com/aida-public/AB6AXuAGNWGfP1KgXiM9YfvzEQI0WeslAFfTpmOyNBIziH2ZYpHAyYg5Gx5FbVNiquiBVabbh5xYj-PpytevPLhvum76N-4z21UbMgUrjOdyRZqfd9leSOdziJ9dg0Xt-W0dHZxKgYtuVh0Jz1Nt9ckZKM7LNHMikt3CtYF3O4FVc_ABZiJM98Z7tHmvBhb2Aj39ojGo0lY8T3D291RJC0PdWCI92D3VMisBAsIDN6Kq_Nwu2Chq9LV3mkB8Ig',
    modalAvatar:
      'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&crop=faces,top&w=400&h=400&q=80',
    summary:
      'Manages constitutional filings, statutory charity governance with the Charity Commission, communications, and organizational record-keeping for RISE Foundation UK.',
    bio: [
      'Dr Subramanian Ganesan serves as General Secretary of RISE Foundation UK. He oversees statutory administrative compliance with the Charity Commission for England & Wales, coordinates trustee governance assemblies, and facilitates transparent communication across all operational projects.',
    ],
  },
  {
    id: 'prasad',
    name: 'Gamma Manohara Prasad',
    role: 'Treasurer & Financial Governance',
    roleBadge: 'TREASURER',
    category: 'executive',
    badgeColor: '#4a90a4',
    cardImage:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuCv2lhHKU-Psg6ePFzaJKiY4dOfoMa4ffY_kXSnvv576XtKipmFHtYwpbmikUfilNR8pxbMZXPbI0pJ20-i3GEb4VKkKJOxSlholNuWk5CXp7-p-So97GhBEUef5hxKum00pB-rDaKzDsAMmibg_IRAVKGzUdiE1m5z7ypqPsM3DD8HRFMxhl4ISnpbRucx0yklymfgfDBMLmLYzryUg3zJLbGhB-bJP63sNsHa6jzpw7SgK5eli8p9Yw',
    modalAvatar:
      'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&crop=faces,top&w=400&h=400&q=80',
    summary:
      'Provides robust fiscal stewardship, supervising charity budgeting, statutory audits, fund allocation, and transparent 100% donation distribution to frontline programmes.',
    bio: [
      'Gamma Manohara Prasad acts as Honorary Treasurer of RISE Foundation UK. He brings deep commercial acumen and financial discipline, guaranteeing our strict 100% voluntary expenditure model where donations directly fuel grassroots initiatives without administrative overhead.',
    ],
  },
  {
    id: 'sundaram',
    name: 'Dr Premkumar Sundaram',
    role: 'Trustee & Clinical Lead',
    roleBadge: 'TRUSTEE',
    category: 'trustees',
    badgeColor: '#047857',
    cardImage:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuDg6yDkVOexnazldn1Vcny0G2F1TvWXouK_dLZzrrgygTxCEkHdkynxeZRlxyBRw6YuhdQvgfrbp7HvqbVA0lg7tZWmIoGtwQEy_aHYqwCqE-KkN5JuLeMk4O4QSXWKVSu8uT0_e4bMWG5K1lUgvdQnO7bSb40KiMlglxuy31Lps3uX83ts8PLEMDEOfXxOVb5rSuL4rLJ39ogoJOTn3h96aTb2HhlbEqHY84yABBnW7S7J-9-UCgwCLA',
    modalAvatar:
      'https://images.unsplash.com/photo-1556157382-97eda2d62296?auto=format&fit=crop&crop=faces,top&w=400&h=400&q=80',
    summary:
      "Brings extensive clinical experience and healthcare insight, guiding RISE's clinical workshops, community medical events, and young scholar bursary programmes.",
    bio: [
      'Dr Premkumar Sundaram is a Trustee of RISE Foundation. With senior NHS medical experience, Dr Sundaram provides clinical stewardship to community wellness screening sessions and supports medical school admissions masterclasses for underrepresented students.',
    ],
  },
  {
    id: 'seetharaman',
    name: 'Suresh Seetharaman',
    role: 'Trustee & Community Operations',
    roleBadge: 'TRUSTEE',
    category: 'trustees',
    badgeColor: '#047857',
    cardImage:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuCftJHk_IZRg2M9O3ATpc73ovM6vJd1QI3SPLuItaP2ZVL5vzTvylT9f2cfKjVQEUYj9loj0WujVDX7tPkn4fKfgxganHdKbuf5vn5-scuDdR8yOvCEXEisCtWPgmUzXmWxmldX-nhuK-gLga34H-j0582aLBq2NMz-Qgurr5gbD-xLhitBkO4TMlMyGenyWic4IIARyPa88gjQm3_irciOrs0pOeMgwmC_aZHWdx7zLEax5JoqMHVMuw',
    modalAvatar:
      'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&crop=faces,top&w=400&h=400&q=80',
    summary:
      'Active community organizer coordinating grassroots volunteer networks, logistics for festive relief initiatives, and regional partnerships in Leicestershire.',
    bio: [
      'Suresh Seetharaman serves as a Trustee for RISE Foundation, directing frontline community logistics, relief supply drives, and regional collaborations with local educational and charitable trusts throughout Leicestershire.',
    ],
  },
  {
    id: 'nambi',
    name: 'Dr Balamurugan Nambi',
    role: 'Trustee & Clinical Lead',
    roleBadge: 'TRUSTEE',
    category: 'trustees',
    badgeColor: '#047857',
    cardImage:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuAve9Uh4D_fOMgJvFNYSs-oC2xRaHgCUW1yz6OxxZLjBryvtmp45X6DihC3UXNWcB_4Qa-aiFjsaLeDDIg54opekUwXeshKoATWLiJAtrB9uj9fmzLXqudDUCBg4KjSAwXiLNncVGx0GqgWxyP97g_qWd0AWXOODkciZrr2w_azEZkXociRSvvfoCFrADiG7mOTKzcjgilyrromQI5_YaRcB-sBgZqb0csyH5F35OyqltjF5m2F5ZuPfA',
    modalAvatar:
      'https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&crop=faces,top&w=400&h=400&q=80',
    summary:
      "NHS clinical practitioner contributing to RISE's medical screening programmes, cardiovascular health literacy drives, and public wellbeing workshops.",
    bio: [
      'Dr Balamurugan Nambi is an active medical practitioner and Trustee. He directs preventive health literacy modules and plays an integral role in structuring academic career guidance workshops for young people in the Midlands.',
    ],
  },
  {
    id: 'durairaj',
    name: 'Dr Saravanan Durairaj',
    role: 'Trustee & Academic Lead',
    roleBadge: 'TRUSTEE',
    category: 'trustees',
    badgeColor: '#047857',
    cardImage:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuDBBlJuh0At49yLeAHBqpWPsnA5rJRRr5KAMzwikRd-kdpDDeJqzvMZ7-t44PWFhC30ZZFcIdDp1kYxm1x4HEwadT9OuMZvdFjnPXVc2RlVkSQnqgZqujUYdHjgpaqNobMhHmhbqUXY7GDdKpHLg70MfQnEFazvD4Vo134u2nR8UkQTO-EB5pIikwZmQPcpLR6rKlfeXC2HdgzAwAHL-BsS_FngIX_j5OKtIOQJ17VgoBpkiVj1qiC7zw',
    modalAvatar:
      'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&crop=faces,top&w=400&h=400&q=80',
    summary:
      'Specialises in youth higher education access, supporting mock interviews and educational enrichment initiatives for state school pupils aspiring to enter STEM and healthcare careers.',
    bio: [
      'Dr Saravanan Durairaj is a Trustee committed to widening participation in higher education. He helps organize simulated interview stations, university bursary programs, and mentoring networks for state school pupils.',
    ],
  },
  {
    id: 'sridhar',
    name: 'Dr Thiagarajan Sridhar',
    role: 'Trustee & Clinical Lead',
    roleBadge: 'TRUSTEE',
    category: 'trustees',
    badgeColor: '#047857',
    cardImage:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuDFl1lbGjl7QGQMAGSo3TY-zEr7Dk6gin2GK_Ha83NeDCyek1b-GtDS7HhD4WUAqGDNEE8RoUdN7L9qoYs-5gB7MjOO8b5Pd8ubmtDi1RKhnw2Q-f7aM5avGUy3QXBK2T2CCPY99XLAXD8XnSOdNf-s4w2XMGXOEpa5morFaIxo-IT0a72T0WAZ8zCPtxZyWUOks6YukjzwP2nOewKv5w_2AFfFZcUx1NPjrYVqVNuYGE4bXWQQIb9sYw',
    modalAvatar:
      'https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?auto=format&fit=crop&crop=faces,top&w=400&h=400&q=80',
    summary:
      'Supports charitable governance and health wellness programmes, championing preventative public health workshops and student clinical shadowing opportunities.',
    bio: [
      'Dr Thiagarajan Sridhar serves as Trustee for RISE Foundation, contributing clinical oversight, ethical compliance, and supporting Leicester community health camps that screen for early diabetes and cardiovascular risks.',
    ],
  },
  {
    id: 'rayan',
    name: 'Dr Faizal M Rayan',
    role: 'Trustee & Clinical Lead',
    roleBadge: 'TRUSTEE',
    category: 'trustees',
    badgeColor: '#047857',
    cardImage:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuARFBYTHldRsN0v15KcWSLLkkLA_B1_Ta-jX3dH-oWOV2XJMuKprFHfvmCMG0_cPVe_CNrAlBeqyxcN7zQIVwHqhKWw09GT9AAh4azgER2QwvDMKIEQH9d1JZK3qHa4jmO4yJTKJ7X7dUKYu7O5zIIzkofQT2ovfyvsrCPZGssl3c268lRzHEzKNlFXl6D-_JzlDp4-gi8E41Vsxx2u7Ero6pNpTxLOFoh1zxiYhPjleM0Z4SAq-acNkg',
    modalAvatar:
      'https://images.unsplash.com/photo-1537368910025-700350fe46c7?auto=format&fit=crop&crop=faces,top&w=400&h=400&q=80',
    summary:
      "Oversees medical mentorship modules, community health camp delivery, and clinical leadership strategies within RISE Foundation's core philanthropic focus areas.",
    bio: [
      'Dr Faizal M Rayan is a Trustee championing medical student mentorship, clinical skill seminars, and charitable volunteer mobilisation across Leicester and the surrounding East Midlands communities.',
    ],
  },
];
