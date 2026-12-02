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
    cardImage:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuARemOlcaLVOzRtXHmsbUKQ0atgb6VaIyQs0lk1Rij05IeaS8nz7tmzCa0DbWNY-stIvLEnHoWa5DGiB6jD4F1VdJktiaLdTwNA6pPVnSD5s3Ng6lELT31gWz7WXThwIdsRVzmGlmf7DLOPXUyFPsAh4JRfZ4izxSSUvpF6Y6XcqkfRckYh0A1fOUrGmi925BdBVzvteXVLAd32iobPtaXU3Y7VBFXRle9uvqog5OWM4PBi10t3gm3Fww',
    fullImage:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuDxjX2QJLuhoolNgzWoADs6d1wHZ2HzG3porbR-Y1YmjgVkxYW38FyCWhKx6-ZDv3rZUbwdwqkJNXWeD2t0UgddxrNXAyb0W8S-G0YVOFhLFEZv_smfRsp42QXOTb2q1wxrzmd5OXaf_LOqSqQWUbNI2JqJgq4I87wcr5V0EsD8tdJstriqnnStkQSiEHdrxZpzWVz6txtclmPMeYkDTNN7chyGJjwodiTT4oIhkouWlWctciyc594zVw',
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
    cardImage:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuCyqrAodqI_0dds_ohqGvcxqb_oQpgBIfCjjUtLm6wGPRheU8MG8cPBrRPAojBm8tnQDJIX3rAhl2nSX1IH5FqN9epG2sQ-GdX_VxW7ywbf5xuqMzg8_Zx3LtJ8obkLr_m8Y_EWPimL-wlKs19ih0ZG8dZXfGbeyd87C2t8XJ4zvpEUeddX6LY148cfNKeMMuUvUsv6NdefKaI4Sz2BmT7J-sVllQ0zfIMHhmK9ypaanAFEw_7duiUo5A',
    fullImage:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuD9liG7K2X6pK-RxvPDhOov1ucklRhty0Tpsxy-kTUtMmIdANb0wIKcryd-lOaNJgPkn-X--tMWOpgKEwYBHiztQSJLZsOOwdihWLFJkNuDxC_Yj29IRJTtBYyH-f4fBlUvei0Q3xXCp7IqzOMPttF5-NiqnpHaFKDlvtyVnlUD7BlgT1BekOGI-Krc2uxQ1PdjoTSvZnwWIfB5nsCjKlOj_ovR0gA-paAd0LsovIzX4Noh_EVJO3N_7Q',
    alt: 'Annual Community Christmas Gathering',
    badge: 'Community Gathering',
    cardTitle: 'Annual Festive Celebration',
    lightboxTitle: 'Annual Community Christmas & Family Celebration',
    lightboxDesc:
      'Large group photo with Santa Claus, children, families, volunteers, and trustees gathered in the community hall.',
    lightboxCategory: 'Community Gathering',
    categories: ['gatherings'],
  },
  {
    id: 2,
    cardImage:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuDa1r9O6pjbs4ewvIJrf1kmVDwkxvW8OslNIas9s9y3rm2DX4DP45nzt2WIXJrrF6ffjZZDtHova8NTeGjBdZ5oFDtmzKIZM1Vtpq95_eRWAc7R3ntf23ACiEU26GqVKJr_lySxnfCST0wwoN0fIbR0FtXAZWIfYyyZ64BdJgs4WmQE9oj7MzfHE3Iad99H3cA1ntbvqDaLZcSlglZbreGcdu6mQTQMiN_ZPUaFHKCYoPKYEUnYG7H3pA',
    fullImage:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuAiusGBncLX-PUxh0a3xio-X1ZgE0KTUvYkvFLlqzFYfAdk9FgUqDZCYJ44cP0yogZEbr_4HyqdnmHzRGb3FCjhs3_W2Di9oKkNsTxdxjspYzgqMws9isL6Rd1Vk6JRoPeiqXTMqhw7u9neMw1klEa15Gxq-y84sy7Q38wDE873BvEH1sa7YI45lI2QPag-P1mpLtczFNbdEggRrKj_RYVwICLaRwUCjFjBzD3IXKrbT26okdA7iS1olw',
    alt: 'Peak District Volunteer Trek',
    badge: 'Volunteer & Wellness',
    cardTitle: 'Peak District Volunteer Trek',
    lightboxTitle: 'Peak District Community Volunteer Trek',
    lightboxDesc:
      'Group of trustees, organizers, and outdoor walking volunteers in winter gear outside the stone cottage retreat.',
    lightboxCategory: 'Volunteer Trek',
    categories: ['volunteer', 'sports'],
  },
  {
    id: 3,
    cardImage:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuAyla03pVbVmODVJgAVnA4yub53xpDMjdKhc6NkxwSFOe2pnN8sS4xRTVm9GQNw5v6Wv0rlM1qnW9NjY-BIKPM8lGrzATNJWa7WHDg4JrPb5Q_SQHtiiOGZFqa8YQduKP-NiCJMYqs6ZsC0dHV9lO8yxrm6VHmtS2uq48NBO2sK4QtmWC1PJTtzsvq__8NHz6Qb-1bbMySR3B-8ZowPNNJ3c72rc6bHz8vVBYNwVIcPU0DMq4_LFB-TnQ',
    fullImage:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuCVsgsC-JlVSE0fP0M2KTavwnBS6jp9KsgjDlnmFKC4bDkgDrjCgbZG0yMBhEdgr7rS3oNVv7MymCAIdoe70cuwiYynLNJBcQzax1hYdH5rcKbFEmqK4sLqrEnu0YP7MWHTc7b3Iiju1vZ4rcNFBUCRrZubNgaCgBD2aoC1KNZnca20kg7jcy_hbWg7g5pBG93PGyNtIQO2PsjDysThirNjoStTjtZSBOJO7NM51s9Kvf-V57SNXlluFA',
    alt: 'Volunteer Briefing & Candidate Logistics',
    badge: 'MMI Preparation',
    cardTitle: 'Morning Hall Logistics & Briefing',
    lightboxTitle: 'MMI Candidate Briefing & Setup Session',
    lightboxDesc:
      'Volunteers and candidates assembled in the hall with materials, face masks, and station coordinators.',
    lightboxCategory: 'MMI Setup & Briefing',
    categories: ['volunteer', 'mmi'],
  },
  {
    id: 4,
    cardImage:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuDfI3CJjvMwtoPQubnZ4vWRFHMg_xr2t5pB84k4HXerEA3-eDGCd_mo2xZrqTdcNyUG5kZ5ecJwSGBzLJIT13jy6WKOBBCwY4PDNNWpzbGGgycPEu1YfbEIG2IZNxpfJ6vxI1AtN9vsh0aAQDtZtiSR52OUl5P0YU3AG8nsRcKBZF4yg9PIQO52nqMLwh8m6xopsl156ZCGOQmvPClBK91ZKkWZtLWgkWnTGNDhYde4MXELz8IsF6WuWg',
    fullImage:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuBiQ_HOZeN4hXYK9D1cooe-Txc6zN-pnABT5sjv3VQ6z4RtpghHsithPV8p3-AC8FmwYxwnhRGcQyThJShG5n8pEIN9Mm2RMRFYqdMNaiZF15B09IPnH6pRtUMcfWi_cY7JvyS2hxsZpT3TCo_qRHNCTXoR5O6IXKL853NAya2R37LyvUoriYKC2uLMY4ZdyPo8eOPD7ELJI_S7UGHfKMEHYvMoo1kvp9vw44pJ8hOqaJXuYkKqo8coAA',
    alt: 'Admissions Ethics Seminar & Q&A',
    badge: 'Clinical Guidance',
    cardTitle: 'Interactive Admissions Q&A',
    lightboxTitle: 'MMI Seminar & Mentorship Keynote',
    lightboxDesc:
      'Keynote speech by clinical mentor in front of projector screen, Christmas tree, and official RISE banner with packed audience.',
    lightboxCategory: 'Clinical Keynote',
    categories: ['mmi'],
  },
  {
    id: 5,
    cardImage:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuCQqY8jPRBDu9emHEsXaB9gnKO4FjALbmSVpqqTKVUf5ILgjINE0ICC-T_QVALtJGY7_svpMLMaJ-JsnpfvuE7xNWLU1hH8OPSe0kZZFfL3l5JaeKLyOS2_CD9JnnuE9mT6eC17OYNf7J3OqlZ5DLcTTT5JJ_7_ajy9u7VbFoBOebpx8WbuMp-LbZsoc3TD4x4rPPuVN3jmgHa_im4KDn8-4iyHaB2WCBAMsvUHvDdcUdTDD9zoY0f35Q',
    fullImage:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuA0EF3AoW0IQ2Lzy8nD_yPEZSll7jrFpklpfB1imo7EIATlXpNTkMkTUO1_K0XHADhdi7f9Lyn9viJAMMeYzZElN682VdEAMa07zdSr90of3WtXCfcP6juwQeXXyHDAD42Ji4j0XCkq5QT12qWkIopr3WvAdRVIWymwzPY9t5oiGx7EOh5kep0MbE2Jp_y4Lc9-6U3kT5hXgILfMQ0YpJpvx9kyIkgAsJAFaNKHFJ4mZn9iqpWvBGSFfg',
    alt: 'Community Hall Mock Practice & Networking',
    badge: 'Community Hall',
    cardTitle: 'Candidate Workshop & Break',
    lightboxTitle: 'Community Networking & Refreshment Break',
    lightboxDesc:
      'Attendees, volunteers, and students mingling during an interactive workshop and break with projector demonstration.',
    lightboxCategory: 'Community Networking',
    categories: ['gatherings', 'mmi'],
  },
  {
    id: 6,
    cardImage:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuBAlo0_QG1SE5aE3HeARpLn7P3A1lTRR-KIAzt3R1MXIeiNAmMwA3yQd6wBP-SCY3YZUnOJ6QnRovWCeY0fETVs_RySskzR6UJ2OMlX71Xyxg5LHkfK3hdnlvwxQT7RkFR12bX8zD-zRWXjXt3mCodze34fOZpaVUngQCp3-x67rKipCbwUICqN3ypjd3uUZWNEPKFySshki0Rn35kl4OpG7SC-5vzvH9J6Yb67QQUtwi4JMFa-SVUkrQ',
    fullImage:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuBueYtTzf8hQSVo3Q02lGjMpytBYALgmlVSssa892QkfJ76bmNI704jRY9zoHf9XF43mpvL-QHX4F6MJ6OP5S_mUy_8_aIU4Cg8PaYOmbP8Ypqbf9jwfxYcCAGUzXAQChsvUDIfXFy7PtqmNI2T_D0RYKLfdByQALZ9AQQGqnD81zPsSni_pKd2AT5XOGhbwkI8AGXazXoBSyvOvJMIxHtdBqPhQTfJEPwfFZmVza0rHAGPZItT-f6GZg',
    alt: 'Audience Mentorship & Lecture',
    badge: 'Mentorship Keynote',
    cardTitle: 'Clinical Evaluation Overview',
    lightboxTitle: 'Interactive Clinical Presentation & Q&A',
    lightboxDesc:
      'Clinician speaker addressing students and parents on medical school admissions and interview ethics.',
    lightboxCategory: 'Interactive Q&A',
    categories: ['mmi'],
  },
  {
    id: 7,
    cardImage:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuDKaQIsELb7GeIZROHYsf7th_u4WGU6AFlpOhKrS-bhStsXquqKLFjotjmTNKFV1OhkoBJMhb27hzrMWdWzjVXLWsWy6MGGIt4dV6zjElyaC_KfzZBWYD1D5rXYT9W7SGcU7X627XTFKh7P5RsUtQXwxt5SDjzAMp_6MrNcFZ351wlJpU8feaxxoY5I9_KvJGEUq0J55fTYumhlaKBsLodpo29FiYoP2X-vjH2LTBgtCu7NLo-h0MsTEA',
    fullImage:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuDjmHmDc3AIuegUXiHBeWn-Q6cO2GcoWarG0Gm8wPh7QYAtybA6YSKlDLff0nFhzJf9jOTaqWr0SIq055FlOQ0XV6fL1HQ7KC--hFVeLNuozhgqDhOLQCC6S-hUlpuwBssTD3nJiOT0-sn1NzekUS4EsxJ9U7Ro9Xe2gHjPeVc1BGOpVZOSiaxM7u3xjG2K095AszIqNZ93-49y1oweV7HEnVmm9CkLaHKayM2ZyNUsFR1ipf0w0YQ08g',
    alt: 'Community Volunteers & Feast Hospitality',
    badge: 'Community Feast',
    cardTitle: 'Volunteer Hospitality & Lunch',
    lightboxTitle: 'Volunteer Catering & Community Feast',
    lightboxDesc:
      'Trustees and volunteers serving warm, nutritious community meals and traditional refreshments.',
    lightboxCategory: 'Community Feast',
    categories: ['gatherings', 'volunteer'],
  },
  {
    id: 8,
    cardImage:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuDGKBzxLrCuN2rs9KV0Xlrn1ftrGI_urRZfTmiEcdIxUyHKODqJgwtj8xA1jHMlSSKKF979CDBNRD6h1oaH-NW2sweW9MXuL9y3-02oueuBukmrBs6ZMOY6S6GUu1__WXAK8kS5PtgHHpCI67wpUDIuqxT22S56hfAlqcbptMnozlUfyKIcm80DTGH4AwOapBTv6ANKL-5OU-dFR7mWF1HCwS5mZWzS_DDplJdWhLVWaF9udRg-lmD60w',
    fullImage:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuAYiUe6OooG_oKLZO_L2qHKBNaI5KLqq9aUv-DrYMSDr-9PIdadGuL-yvKbq0Rfjk9m68A-s1OklU1NRB47raAmmrY43QNCnJ852lOnppmYkFn42HUORVyLeg17PmoGAe9a10HTrTe_HbwVF71WpGHzx4o_FDsuqkFmi9rWRfsE7HFrftdP1AfJqRMLz6Em92NF5x0ek7DYV6sUHAQippxua-EV1Y53kZxfWk1SfYeq7-1wKFnGndTpjQ',
    alt: 'Sports Day Ribbon Medals',
    badge: 'Sports & Vitality',
    cardTitle: 'Youth Tournament Medals',
    lightboxTitle: 'RISE Sports Day & Achievement Medals',
    lightboxDesc:
      'Row of ribboned sports day medals on polished wooden table celebrating youth sports day achievements.',
    lightboxCategory: 'Youth Sports',
    categories: ['sports'],
  },
  {
    id: 9,
    cardImage:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuDS5VekhCF-c1vKu5TPXKt5ArtxPOUOKvtx2txWGEiBTWmYw5Je2kpIAu8k4QxK-EojgMB2qWKsEobf65ljmy7WskjVo5xx9zyea0-5xvKavzukozBBEtrqqv-o0wP4cmJxQejAQYXxx1vBNrALeGUN8rPsyhD_tXqcD1qAMiOA5cr46xpAD5LIT1DXfL-X7XiNp9aEmJdc1jj-3T_qAi0pgWY-pd9_NPDlqDOHwQi6j_KdIY_KPvDW0w',
    fullImage:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuD587nQuyRZCnOupkq845JHUiqZyIw0GN7s0PzxkrT3LL4I0-YSI4Q41AGyVNqwinnKfERAqjLUmhidR4ZwjOWiKnuA7A4lZbYUDTCwGj9jCoSM07yqC3o9ImLsDDCKT3oXKOiGIyAzblC1cBL8yOByudyEq9sB4-C8aEXvQ2Vege8-PsNuLOZfJVawGPvVg3fxNVFQyAMMiaheVfVowLZZwbAbUVp9JSf1ZJ3mMkgaE0KuQZHc_0u43A',
    alt: 'Morning Hall Setup & Coordination',
    badge: 'Volunteer Action',
    cardTitle: 'Hall Assembly & Station Preparation',
    lightboxTitle: 'Volunteer Hall Coordination & Preparation',
    lightboxDesc:
      'Morning briefing and logistical setup before welcoming attendees into the community venue.',
    lightboxCategory: 'Volunteer Action',
    categories: ['volunteer'],
  },
  {
    id: 10,
    cardImage:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuBcOUpgoiSSfLhjT_uIuYin1lf_HS_WIshvH2Rebkp2yiqbbzcWRRDg-Vi4Pa88lb142Ea-_AkaRJSjMMcT99ku-0NMnXm-XVgd6l3e0gpZRaqubQCbx5uyaWSK-ik1-aVFCpEUBGAVpgh3kk3ZkEFhuStCI08lAXQwy0FY0L7oEreWJYnkXddC-2mEqq8j4GBDlpHdmNKU0YdPHfNXacXrsrwbm2UYA1W1-tG5ijm7Bkhr0DgBZRahtw',
    fullImage:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuDvXCTCMNd40K3X8hFJkwKVQQblBGygWnSA7PotWA9MF8cciSTaLWf83SXoRkT612K0Tq2adAe0ujD_kmcwvjBZ_TUTILi6YvkhdPJGpN9KCmyzoUsF0Jk8STE5166zyBkcDzMkSCqShX5T4Mm41rXnr_VFLQ9F6UYbWIeN4mttxTNQVp97m0EqRdWN59ulN8KM3E5qNbseElhchIBheYzalz3HADS1KF7PN3bM8cRlTApqJ24QPhB1AQ',
    alt: 'Youth Registration Team',
    badge: 'Youth Empowerment',
    cardTitle: 'Youth Registration & Welcome Desk',
    lightboxTitle: 'Youth Registration & Welcoming Desk',
    lightboxDesc:
      'Smiling youth volunteers and sixth form helpers at the registration desk with attendee files, sanitizer, and badge materials.',
    lightboxCategory: 'Youth Empowerment',
    categories: ['volunteer', 'mmi'],
  },
];
