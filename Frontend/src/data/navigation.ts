export interface NavLink {
  label: string;
  href: string;
  key: string;
}

export const NAV_LINKS: NavLink[] = [
  { label: 'Home', href: '/', key: 'home' },
  { label: 'About Us', href: '/about-us', key: 'about-us' },
  { label: 'Committee', href: '/committee', key: 'committee' },
  { label: 'Programmes', href: '/programmes', key: 'programmes' },
  { label: 'Rise Careers', href: '/rise-careers', key: 'rise-careers' },
  { label: 'Resources', href: '/resources', key: 'resources' },
  { label: 'Gallery', href: '/gallery', key: 'gallery' },
  { label: 'Contact', href: '/contact', key: 'contact' },
];

export const SITE_INFO = {
  name: 'RISE Foundation UK',
  charityNumber: '1190740',
  motto: 'Sharing is Caring',
  region: 'Leicestershire, United Kingdom',
  phone: '0330 120 1890',
  phoneHref: 'tel:03301201890',
  email: 'info@risefoundationuk.com',
  emailHref: 'mailto:info@risefoundationuk.com',
  donateUrl: 'https://www.paypal.com/donate/?hosted_button_id=SY9527V3F76EA',
  emblemLogo:
    'https://lh3.googleusercontent.com/aida-public/AB6AXuAOuHARDsJm14ZAHcijGKaQ9qjaLjAMoTz0SFFkuYID2QJfVrk7coeiLDpLbPKgl5sqLZbBlgeShj8rRXNeTDadhlBaTfZmt58Sp9wmkoyC-EMB79NSKnzGK4uIzeiHjQVsj45nLEtTQrLsY3JK_hxbxxb5djMBTVNZTTuWAKJVQ8tNxplWI94lxCrVlOFYK92N3k0udTMtkmvRSVNYgFZxidxHnvq-VIx9x25mFy-NM6xMktuZtSRYew',
  wordmarkLogo:
    'https://lh3.googleusercontent.com/aida/ALJJyrDIHGq_6qgKU5OusSFO5htmhF8K6xTSQ55sFQ8bRK5CRQ88A-cV6KO66UGroIYrxZxsvPVNg7E1U4jIhDSyq93ZKziJCjyQi-jiyfePaefco68_k6VKmQJiLStU7v2Y7fmapRFlCzhRd8uev5iO4_5Fi-VQvnl1GIL60T-UIvzlTzf3W9BEM0weB8IO-bMyx1wfwigIgiqPnetL6hoLBVDJONAFoRWuAJGafikHmw1Q9Q',
  footerEmblemLogo:
    'https://lh3.googleusercontent.com/aida-public/AB6AXuDbp9O0xISp8c0WezTOkqbvd-v7UzhCxxMqMWeu1pvMDpcYt0oSbWD1tzoqE1ByWrjuJ9aG7AgavO5hieu6dCktjk2PRfydy8qh1I3Mi9N2uBFnFMyv5cqA37mc-1ynUM6zdDXryRdUMBvnI4DB6-yKUKNuosLrYo-t--06cDsVjvVs9glJDunPbaQlbAYjBxSNZsFDuc5ylpHHWtGhdEcqEEbosRc_2YQWqsjVcp_IKmfx5gbk6qBBMA',
};

export interface SearchItem {
  title: string;
  description: string;
  href: string;
  category: string;
}

export const SEARCH_INDEX: SearchItem[] = [
  {
    title: 'Home — RISE Foundation UK',
    description: 'Overview of our Leicestershire community programmes, MMI 2026 announcement, impact, and ways to get involved.',
    href: '/',
    category: 'Page',
  },
  {
    title: 'About Us — Our Story & Three Pillars',
    description: 'Learn about Charity No. 1190740, our 100% voluntary model, and Education, Health & Civic Cohesion pillars.',
    href: '/about-us',
    category: 'Page',
  },
  {
    title: 'Executive Committee & Board of Trustees',
    description: 'Meet the 4 Executive Officers and 6 Trustees leading RISE Foundation UK.',
    href: '/committee',
    category: 'Governance',
  },
  {
    title: 'Medical School MMI Practice Day 2026',
    description: 'Saturday 14th November 2026 at The Kube, Leicester Racecourse. Morning & Afternoon 10+ station mock circuits.',
    href: '/programmes',
    category: 'Programme',
  },
  {
    title: 'RISE Career Guidance',
    description: 'Free 1-on-1 mentorship across Healthcare & Medicine, STEM & Tech, and Law & Finance.',
    href: '/rise-careers',
    category: 'Programme',
  },
  {
    title: 'Useful Resources & Grant Application (RF-APP-2026)',
    description: 'Download and preview the Project Proposal and Funding Application Form.',
    href: '/resources',
    category: 'Resources',
  },
  {
    title: 'Community Gallery',
    description: 'Photographs from MMI workshops, community feasts, Peak District treks, and youth sports days.',
    href: '/gallery',
    category: 'Media',
  },
  {
    title: 'Contact & Helpline',
    description: 'Reach our Leicestershire team on 0330 120 1890 or info@risefoundationuk.com.',
    href: '/contact',
    category: 'Support',
  },
];
