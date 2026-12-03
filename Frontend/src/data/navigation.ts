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
  emblemLogo: '/tree.png',
  wordmarkLogo: '/logo.jpeg',
  footerEmblemLogo: '/tree.png',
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
  {
    title: 'Donate to RISE Foundation UK',
    description: 'Support our 100% volunteer-run Leicestershire programmes via PayPal, Card, or Gift Aid.',
    href: '/donate',
    category: 'Donate',
  },
];
