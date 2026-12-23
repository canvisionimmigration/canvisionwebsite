// ============================================================
// WEBSITE CONTENT — services, destinations, FAQs and more.
// Edit text here and every page updates.
// Immigration rules change often: check this file regularly
// against the official government websites listed below.
// ============================================================

export type IconName =
  | 'graduation' | 'briefcase' | 'plane' | 'home' | 'clipboard' | 'shield' | 'user' | 'chat'
  | 'globe' | 'handshake' | 'heart' | 'star' | 'check' | 'phone' | 'mail' | 'pin' | 'calendar' | 'compass';

export type FlagCode = 'ca' | 'au' | 'gb' | 'us' | 'nz' | 'eu' | 'world';

export type Service = {
  slug: string;
  icon: IconName;
  title: string;
  heading: string;
  tagline: string;
  summary: string;
  body: string;
  points: string[];
  cta: string;
  image?: string; // optional photo, e.g. '/images/services/student-visas.jpg'
  imageAlt: string;
};

export const services: Service[] = [
  {
    slug: 'student-visas',
    icon: 'graduation',
    title: 'Student Visas',
    heading: 'Study Abroad – Build Your Future',
    tagline: 'Top universities, bright future',
    summary: 'Guidance on choosing where to study, applying for admission and preparing your student visa application.',
    body: 'Explore international education opportunities and receive guidance throughout your study abroad journey.',
    points: [
      'Study destination guidance',
      'College and university selection assistance',
      'Admission application guidance',
      'Student visa application guidance',
      'Documentation support',
      'Pre-departure guidance',
    ],
    cta: 'Explore Study Opportunities',
    imageAlt: 'International students walking on a university campus',
  },
  {
    slug: 'work-visas',
    icon: 'briefcase',
    title: 'Work Visas',
    heading: 'Work Abroad – Explore Global Career Opportunities',
    tagline: 'Global careers, better tomorrow',
    summary: 'Information on work authorization pathways and help preparing a complete work visa application.',
    body: 'Explore international employment and work authorization pathways based on your qualifications, experience and destination.',
    points: [
      'Work visa pathway information',
      'Work permit guidance',
      'Employer-related documentation guidance',
      'Application preparation support',
      'Information about work authorization requirements',
    ],
    cta: 'Explore Work Opportunities',
    imageAlt: 'Professional working in a modern office abroad',
  },
  {
    slug: 'visitor-visas',
    icon: 'plane',
    title: 'Visitor Visas',
    heading: 'Visit the World – Stay Connected',
    tagline: 'Visit loved ones, explore the world',
    summary: 'Guidance for tourist, family visit and business visitor applications and their supporting documents.',
    body: 'Planning a holiday, visiting family or travelling internationally? Receive guidance about visitor visa requirements.',
    points: [
      'Tourist visa guidance',
      'Family visit applications',
      'Business visitor information',
      'Travel documentation guidance',
      'Visitor visa application assistance',
    ],
    cta: 'Explore Visitor Visa Services',
    imageAlt: 'Family greeting each other at an international airport',
  },
  {
    slug: 'permanent-residency',
    icon: 'home',
    title: 'Permanent Residency',
    heading: 'Plan Your Future Abroad',
    tagline: 'Settle abroad, secure tomorrow',
    summary: 'Clear information on permanent residency pathways and the options that may suit your circumstances.',
    body: 'Explore available permanent residency and long-term immigration pathways based on your personal circumstances and destination.',
    points: [
      'Skilled immigration pathway information',
      'Permanent residency options',
      'Family immigration information',
      'Eligibility assessment',
      'Documentation guidance',
      'Application support',
    ],
    cta: 'Explore PR Opportunities',
    imageAlt: 'Family standing outside their new home',
  },
  {
    slug: 'immigration-consultation',
    icon: 'clipboard',
    title: 'Immigration Consultation',
    heading: 'Get Personalized Immigration Guidance',
    tagline: 'Trusted advice, clear next steps',
    summary: 'A one-to-one session to discuss your goals, review your background and explain your options.',
    body: 'Not sure which country or immigration pathway is suitable for you? Book a consultation to discuss your goals, background and available options.',
    points: [
      'Personal profile assessment',
      'Country selection guidance',
      'Immigration pathway information',
      'Documentation checklist',
      'Application process guidance',
    ],
    cta: 'Book a Consultation',
    imageAlt: 'Consultant discussing options with a client',
  },
];

export type Destination = {
  slug: string;
  name: string;
  flag: FlagCode;
  blurb: string;
  intro: string;
  points: string[];
  official?: { label: string; href: string }[];
  image?: string; // optional photo, e.g. '/images/destinations/canada.jpg'
  imageAlt: string;
};

// Listed in no order of priority. All destinations are shown equally.
export const destinations: Destination[] = [
  {
    slug: 'canada',
    name: 'Canada',
    flag: 'ca',
    blurb: 'Study, work, visit and permanent residency pathways.',
    intro: 'Colleges and universities across the country, with defined routes for study, work, visits and permanent residence.',
    points: ['Study opportunities', 'Work permits', 'Visitor visas', 'Permanent residency pathways', 'Family immigration options'],
    official: [{ label: 'Immigration, Refugees and Citizenship Canada', href: 'https://www.canada.ca/en/services/immigration-citizenship.html' }],
    imageAlt: 'Toronto skyline with the CN Tower, Canada',
  },
  {
    slug: 'australia',
    name: 'Australia',
    flag: 'au',
    blurb: 'Student, work, visitor and skilled migration options.',
    intro: 'Well-known universities and a skilled job market, with visa options for students, workers, visitors and skilled migrants.',
    points: ['Student visas', 'Work visas', 'Visitor visas', 'Skilled migration information', 'Permanent residency pathways'],
    official: [{ label: 'Australian Department of Home Affairs', href: 'https://immi.homeaffairs.gov.au/' }],
    imageAlt: 'Sydney Opera House and Harbour Bridge, Australia',
  },
  {
    slug: 'uk',
    name: 'United Kingdom',
    flag: 'gb',
    blurb: 'Student, work, visitor, family and settlement routes.',
    intro: 'Historic universities and a large international community, with routes for study, work, visits, family and settlement.',
    points: ['Student visas', 'Work visas', 'Visitor visas', 'Family-related immigration information', 'Settlement pathways'],
    official: [{ label: 'GOV.UK – Visas and immigration', href: 'https://www.gov.uk/browse/visas-immigration' }],
    imageAlt: 'Big Ben and the Houses of Parliament, London',
  },
  {
    slug: 'usa',
    name: 'United States',
    flag: 'us',
    blurb: 'Student, visitor, employment and family visa information.',
    intro: 'A wide choice of universities and employers. US visa categories are complex, so we explain the general options and point you to official sources.',
    points: ['Student visa information', 'Visitor visas', 'Employment-based visa information', 'Family immigration information'],
    official: [
      { label: 'U.S. Department of State – Visas', href: 'https://travel.state.gov/content/travel/en/us-visas.html' },
      { label: 'U.S. Citizenship and Immigration Services', href: 'https://www.uscis.gov/' },
    ],
    imageAlt: 'New York City skyline, United States',
  },
  {
    slug: 'new-zealand',
    name: 'New Zealand',
    flag: 'nz',
    blurb: 'Student, work, visitor and skilled migration information.',
    intro: 'Quality education and a welcoming lifestyle, with visas for study, work, visits and skilled migration.',
    points: ['Student visa information', 'Work visas', 'Visitor visas', 'Skilled migration information'],
    official: [{ label: 'Immigration New Zealand', href: 'https://www.immigration.govt.nz/' }],
    imageAlt: 'Mountains and lake in New Zealand',
  },
  {
    slug: 'europe',
    name: 'Europe',
    flag: 'eu',
    blurb: 'Study, work and Schengen visitor visas across Europe.',
    intro: 'Study and work opportunities across many European countries. Short visits fall under Schengen rules, while long-stay visas are set by each country.',
    points: ['Study opportunities', 'Work opportunities', 'Visitor visas', 'Country-specific immigration guidance'],
    official: [{ label: 'European Commission – Visa policy', href: 'https://home-affairs.ec.europa.eu/policies/schengen-borders-and-visa/visa-policy_en' }],
    imageAlt: 'European flags outside the European Commission, Brussels',
  },
  {
    slug: 'other-countries',
    name: 'Other Countries Worldwide',
    flag: 'world',
    blurb: 'Guidance for other destinations based on your plans.',
    intro: 'Planning to go somewhere else? We provide information and consultation for additional countries according to your requirements.',
    points: ['Country-specific information', 'Profile review for your chosen destination', 'Document checklists', 'Consultation and next steps'],
    imageAlt: 'Airplane flying above the clouds',
  },
];

export const steps = [
  { title: 'Initial Consultation', text: 'Discuss your international goals and preferred destination.' },
  { title: 'Profile Assessment', text: 'Review your background and explore relevant options.' },
  { title: 'Documentation Guidance', text: 'Understand the documents and application requirements.' },
  { title: 'Application Support', text: 'Receive guidance throughout the relevant application process.' },
];

export const whyChoose: { icon: IconName; title: string; text: string }[] = [
  { icon: 'user', title: 'Personalized Guidance', text: 'Advice based on your own goals, background and circumstances.' },
  { icon: 'heart', title: 'Client-Focused Approach', text: 'We listen first, then help you plan the next step.' },
  { icon: 'chat', title: 'Transparent Communication', text: 'Clear information about requirements, steps and timelines.' },
  { icon: 'briefcase', title: 'Professional Support', text: 'Organised help with documents and applications.' },
  { icon: 'globe', title: 'Worldwide Opportunities', text: 'Guidance for many countries, with no single destination pushed.' },
  { icon: 'handshake', title: 'Dedicated Assistance', text: 'A team that stays with you from consultation to application.' },
];

export const values: { icon: IconName; title: string; text: string }[] = [
  { icon: 'shield', title: 'Trust', text: 'We earn your trust through honest, careful guidance.' },
  { icon: 'chat', title: 'Transparency', text: 'Clear information about your options and their requirements.' },
  { icon: 'check', title: 'Integrity', text: 'We never promise outcomes that only governments can decide.' },
  { icon: 'briefcase', title: 'Professionalism', text: 'Organised, respectful service at every step.' },
  { icon: 'star', title: 'Client Satisfaction', text: 'We measure our work by how well we support you.' },
  { icon: 'user', title: 'Personalized Support', text: 'Every client has different goals, so every plan is different.' },
];

export const faqs = [
  {
    q: 'Which countries do you provide consultancy for?',
    a: 'We provide guidance for destinations worldwide, including Canada, Australia, the United Kingdom, the United States, New Zealand and countries across Europe. If you are interested in another country, contact us and we will discuss it with you.',
  },
  {
    q: 'Can I get guidance for studying abroad?',
    a: 'Yes. We help with choosing a destination and institution, admission applications, student visa guidance, documentation and pre-departure preparation.',
  },
  {
    q: 'Do you provide work visa guidance?',
    a: 'Yes. We explain work visa and work permit pathways for different countries and help you prepare your documents. Requirements depend on the country, your occupation and your experience.',
  },
  {
    q: 'Can I apply for permanent residency?',
    a: 'It depends on the country and your circumstances, such as your occupation, age, education, work experience and English level. We can review your profile and explain which pathways may be available. Final decisions are made by the government of each country.',
  },
  {
    q: 'How can I book a consultation?',
    a: 'Use the booking form on our Contact page, call us on 778-258-1111 or email canvisionimmigration@gmail.com. The first consultation is free.',
  },
  {
    q: 'What documents are required for a visa application?',
    a: 'This depends on the country and visa type. Common documents include a valid passport, education certificates, English test results, financial documents and work experience letters. We give you a checklist for your specific application.',
  },
];

export const disclaimer =
  'CanVision Immigration & Consultancy provides general information and guidance only. General website information does not replace official immigration advice. All visa and immigration decisions are made by the relevant government authorities. We do not guarantee visa approvals, permanent residency, employment, university admission or any immigration outcome. Requirements differ between countries and visa categories and can change at any time; always check the official government website for your destination.';
