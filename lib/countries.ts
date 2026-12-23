// ============================================================
// COUNTRY PAGES — /destinations/<slug>
// Each country has the same structure and equal design weight.
// Information is a general overview. Always link to official sources.
// ============================================================
import type { CountryKey } from './checklists';
import type { FlagCode } from './content';

export type VisaCategory = { id: string; title: string; text: string; points?: string[] };
export type CountryPage = {
  slug: CountryKey;
  name: string;
  flag: FlagCode;
  title: string; // SEO title
  description: string;
  intro: string;
  overview: string[];
  categories: VisaCategory[];
  tools: { href: string; label: string; text: string }[];
  eligibility: string[];
  official: { label: string; href: string }[];
  faqs: { q: string; a: string }[];
  subCountries?: { name: string; text: string; href: string; label: string }[];
};

export const countryPages: CountryPage[] = [
  {
    slug: 'canada', name: 'Canada', flag: 'ca',
    title: 'Canada Immigration – Study, Work, Express Entry & PR Guidance',
    description: 'Canada study permits, work permits, visitor and super visas, Express Entry, PNP and family sponsorship guidance from CanVision in Tarn Taran. CRS, FSW and CLB calculators included.',
    intro: 'Study permits, work permits, visitor visas and permanent residence through Express Entry, provincial nominee programs and family sponsorship.',
    overview: [
      'Canada runs temporary programs (study, work and visitor visas) and permanent residence programs. Most skilled immigrants apply through Express Entry, which ranks candidates by their Comprehensive Ranking System (CRS) score.',
      'From 3 November 2026, Express Entry gives new points for work and job offers in high-wage occupations, and job offers no longer need an LMIA to earn points.',
    ],
    categories: [
      { id: 'study-permit', title: 'Study Permit', text: 'For full-time study at a Designated Learning Institution (DLI). Most post-secondary students also need a provincial or territorial attestation letter.' },
      { id: 'work-permit', title: 'Work Permit', text: 'Employer-specific permits usually need an LMIA or an LMIA exemption. Open work permits are available to some spouses, graduates and other groups.' },
      { id: 'visitor-visa', title: 'Visitor Visa', text: 'For tourism, family visits and short business trips. Officers look at the purpose of travel, funds and ties to your home country.' },
      { id: 'super-visa', title: 'Super Visa', text: 'A long-stay visa for parents and grandparents of Canadian citizens and permanent residents. It needs an invitation, minimum income proof and medical insurance.' },
      { id: 'express-entry', title: 'Express Entry', text: 'The online system for three federal skilled programs. Candidates create a profile, get a CRS score and may receive an Invitation to Apply in a draw.' },
      { id: 'fsw', title: 'Federal Skilled Worker Program', text: 'For skilled workers with foreign experience. You need at least 67 points on the selection grid, CLB 7 language and 1 year of skilled work.' },
      { id: 'cec', title: 'Canadian Experience Class', text: 'For people with at least 1 year of skilled work experience in Canada in the last 3 years.' },
      { id: 'fst', title: 'Federal Skilled Trades Program', text: 'For qualified tradespeople with a job offer or a Canadian certificate of qualification.' },
      { id: 'pnp', title: 'Provincial Nominee Program (PNP)', text: 'Provinces and territories nominate people who meet their local needs. A nomination through Express Entry adds 600 CRS points. Each province has its own streams and rules.' },
      { id: 'family', title: 'Family Sponsorship', text: 'Citizens and permanent residents can sponsor a spouse, partner, dependent children and, through separate programs, parents and grandparents.' },
      { id: 'pr', title: 'Permanent Residency', text: 'Permanent residence through economic, family or other programs allows you to live, work and study anywhere in Canada.' },
      { id: 'other', title: 'Other Pathways', text: 'Other routes include the Atlantic Immigration Program, rural and community programs, Quebec’s own selection system and start-up visas.' },
    ],
    tools: [
      { href: '/tools/canada-crs-calculator', label: 'CRS Calculator', text: 'Estimate your Express Entry score with the 3 November 2026 grid.' },
      { href: '/tools/canada-fsw-calculator', label: 'FSW 67-Point Calculator', text: 'Check the Federal Skilled Worker selection grid.' },
      { href: '/tools/canada-pnp-assessment', label: 'PNP Assessment', text: 'See which provincial stream types may suit you.' },
      { href: '/tools/clb-calculator', label: 'CLB Calculator', text: 'Convert IELTS General, PTE Core or CELPIP scores.' },
      { href: '/tools/french-clb-calculator', label: 'French NCLC Calculator', text: 'Convert TEF Canada and TCF Canada scores.' },
    ],
    eligibility: ['Language test results from an IRCC-approved test', 'Education (with an ECA for foreign credentials where required)', 'Skilled work experience in TEER 0, 1, 2 or 3 jobs', 'Proof of funds where required', 'Medical exam and police certificates'],
    official: [
      { label: 'Immigration, Refugees and Citizenship Canada', href: 'https://www.canada.ca/en/services/immigration-citizenship.html' },
      { label: 'IRCC – Express Entry', href: 'https://www.canada.ca/en/immigration-refugees-citizenship/services/immigrate-canada/express-entry.html' },
      { label: 'IRCC – Provincial Nominee Program', href: 'https://www.canada.ca/en/immigration-refugees-citizenship/services/immigrate-canada/provincial-nominees.html' },
    ],
    faqs: [
      { q: 'What CRS score do I need for Express Entry?', a: 'There is no fixed score. IRCC sets a cut-off for each draw, and draws can target specific categories. Use our CRS calculator to estimate your score, then compare it with recent draws on the IRCC website.' },
      { q: 'Do I still need an LMIA for job offer points?', a: 'From 3 November 2026, an LMIA is no longer needed for a qualifying job offer in a high-wage occupation to earn CRS points. Officers still check that the offer is genuine.' },
      { q: 'Is IELTS Academic accepted for Canadian PR?', a: 'No. For economic immigration you need IELTS General Training, CELPIP-General, PTE Core, TEF Canada or TCF Canada.' },
    ],
  },
  {
    slug: 'australia', name: 'Australia', flag: 'au',
    title: 'Australia Immigration – Student, Skilled & Employer Visa Guidance',
    description: 'Australian student visa (500), visitor visa (600), skilled visas 189, 190 and 491, employer-sponsored and family visa guidance. Points calculator and document checklists.',
    intro: 'Student and visitor visas, points-tested skilled visas, employer-sponsored visas and family visas.',
    overview: [
      'Australia’s skilled migration program uses a points test for the Skilled Independent (189), Skilled Nominated (190) and Skilled Work Regional (491) visas. You submit an Expression of Interest in SkillSelect and may be invited to apply.',
      'The Government has announced a future reform of the points test. Until new rules are published, the current points table applies.',
    ],
    categories: [
      { id: 'student', title: 'Student Visa (subclass 500)', text: 'For full-time study in a CRICOS-registered course. You need a Confirmation of Enrolment, health cover (OSHC) and to meet the Genuine Student requirement.' },
      { id: 'skilled-189', title: 'Skilled Independent Visa (subclass 189)', text: 'A permanent, points-tested visa that does not need a sponsor or nomination.' },
      { id: 'skilled-190', title: 'Skilled Nominated Visa (subclass 190)', text: 'A permanent, points-tested visa that needs a state or territory nomination (+5 points).' },
      { id: 'skilled-491', title: 'Skilled Work Regional Visa (subclass 491)', text: 'A provisional regional visa that needs a state nomination or eligible family sponsorship (+15 points), with a pathway to permanent residence.' },
      { id: 'employer', title: 'Employer-Sponsored Visas', text: 'Temporary and permanent visas where an approved Australian employer nominates you for a job.' },
      { id: 'visitor', title: 'Visitor Visa (subclass 600)', text: 'For tourism, visiting family and business visitor activities.' },
      { id: 'family', title: 'Family Visas', text: 'Partner, child, parent and other family visas, each with its own requirements and processing priorities.' },
      { id: 'pr', title: 'Permanent Residency Pathways', text: 'Permanent residence through skilled, employer-sponsored or family streams.' },
    ],
    tools: [
      { href: '/tools/australia-points-calculator', label: 'Skilled Points Calculator', text: 'Estimate your points for subclass 189, 190 or 491.' },
    ],
    eligibility: ['Occupation on the relevant skilled occupation list', 'Positive skills assessment', 'At least Competent English', 'Under 45 at invitation', 'At least 65 points (invitations often need more)'],
    official: [
      { label: 'Department of Home Affairs – Immigration and citizenship', href: 'https://immi.homeaffairs.gov.au/' },
      { label: 'Home Affairs – Official points calculator', href: 'https://immi.homeaffairs.gov.au/help-support/tools/points-calculator' },
    ],
    faqs: [
      { q: 'Is 65 points enough for Australia?', a: '65 is the minimum to submit an Expression of Interest. Invitations depend on your occupation and competition, and many occupations need higher scores.' },
      { q: 'Is the points test changing?', a: 'The Government has announced a reform, but at our last check no new points values or start date had been published. We will update our calculator when official changes are released.' },
    ],
  },
  {
    slug: 'usa', name: 'United States', flag: 'us',
    title: 'USA Immigration – F-1, B-1/B-2, H-1B & Green Card Guidance',
    description: 'General guidance on U.S. student (F-1), visitor (B-1/B-2), H-1B, L-1, employment-based and family-based green cards. Preliminary assessments and document checklists.',
    intro: 'Student and visitor visas, work visas such as H-1B and L-1, and green cards through employment or family.',
    overview: [
      'The United States does not use a general points system. Each visa has its own requirements, and many work and green card categories start with a petition filed by an employer or relative.',
      'U.S. consulates set interview wait times, USCIS processes petitions, and the Visa Bulletin controls when many green card categories can move forward.',
    ],
    categories: [
      { id: 'f1', title: 'F-1 Student Visa', text: 'For academic study at a SEVP-certified school. You need a Form I-20, the SEVIS fee and a visa interview.' },
      { id: 'b1b2', title: 'B-1/B-2 Visitor Visa', text: 'For business meetings (B-1), tourism or family visits (B-2). Applicants show the purpose of travel and ties to home.' },
      { id: 'h1b', title: 'H-1B Specialty Occupation', text: 'For jobs that need at least a bachelor’s degree. Most new H-1B cases go through an annual registration and selection process.' },
      { id: 'l1', title: 'L-1 Intracompany Transfer', text: 'For managers, executives and specialised-knowledge employees moving to a related U.S. office of their company.' },
      { id: 'eb', title: 'Employment-Based Green Cards', text: 'Permanent residence in EB-1, EB-2 and EB-3 categories, often after PERM labor certification and an I-140 petition.' },
      { id: 'family', title: 'Family-Based Immigration', text: 'U.S. citizens and permanent residents can petition for certain relatives. Waiting times depend on the category and the Visa Bulletin.' },
      { id: 'other', title: 'Other Categories', text: 'Other categories include O-1 extraordinary ability, J-1 exchange visitors and investor routes.' },
    ],
    tools: [
      { href: '/tools/usa-visa-assessment', label: 'USA Visa Assessments', text: 'Five preliminary assessments for student, visitor, employment, family and green card routes.' },
    ],
    eligibility: ['A route that matches your purpose (no single points test)', 'For many work visas: a U.S. employer petition', 'For family green cards: an eligible U.S. relative', 'Visa interview at a U.S. embassy or consulate'],
    official: [
      { label: 'U.S. Department of State – Visas', href: 'https://travel.state.gov/content/travel/en/us-visas.html' },
      { label: 'U.S. Citizenship and Immigration Services', href: 'https://www.uscis.gov/' },
    ],
    faqs: [
      { q: 'Is there a points calculator for the USA?', a: 'No. The U.S. does not have a general immigration points system, so we offer preliminary assessments that show which routes may be worth discussing.' },
      { q: 'What is the difference between wait times and processing times?', a: 'Interview wait times show how long until you can attend an embassy interview. USCIS processing times cover petitions such as I-130 or I-140. They are separate.' },
    ],
  },
  {
    slug: 'new-zealand', name: 'New Zealand', flag: 'nz',
    title: 'New Zealand Immigration – Student, AEWV & Skilled Migrant Guidance',
    description: 'New Zealand student visas, Accredited Employer Work Visa, visitor visas, Skilled Migrant Category and residence pathway guidance. SMC 6-point calculator included.',
    intro: 'Student and visitor visas, the Accredited Employer Work Visa and residence through the Skilled Migrant Category and Green List pathways.',
    overview: [
      'New Zealand’s Skilled Migrant Category uses a 6-point system based on qualifications, occupational registration or income, plus skilled work in New Zealand. All applicants need a skilled job or offer with an accredited employer.',
      'Some occupations on the Green List have Straight to Residence or Work to Residence pathways.',
    ],
    categories: [
      { id: 'student', title: 'Student Visa', text: 'For full-time study with an approved education provider. You need an offer of place, funds and insurance.' },
      { id: 'aewv', title: 'Accredited Employer Work Visa', text: 'For a job with an accredited employer that has passed a job check.' },
      { id: 'visitor', title: 'Visitor Visa', text: 'For holidays, visiting family and short business trips.' },
      { id: 'smc', title: 'Skilled Migrant Category Resident Visa', text: 'Residence through the 6-point system, the Skilled Work Experience pathway or the Trades and Technician pathway.' },
      { id: 'str', title: 'Straight to Residence', text: 'For some Green List Tier 1 occupations with a job offer meeting the requirements.' },
      { id: 'wtr', title: 'Work to Residence', text: 'For some Green List Tier 2 occupations after working in New Zealand for a set period.' },
      { id: 'family', title: 'Family Visas', text: 'Partner, dependent child and parent visas.' },
      { id: 'prv', title: 'Permanent Resident Visa', text: 'Residents can apply for a Permanent Resident Visa after meeting the conditions, usually after 2 years.' },
    ],
    tools: [
      { href: '/tools/new-zealand-points-calculator', label: 'SMC Points Calculator', text: 'Check the 6-point skilled resident system.' },
    ],
    eligibility: ['Skilled job or offer with an accredited employer', 'Pay at or above the SMC wage threshold', '55 or younger', 'English, health and character requirements'],
    official: [
      { label: 'Immigration New Zealand', href: 'https://www.immigration.govt.nz/' },
      { label: 'Immigration NZ – Skilled Migrant Category', href: 'https://www.immigration.govt.nz/visas/skilled-migrant-category-resident-visa/' },
    ],
    faqs: [
      { q: 'Can I add qualification and income points together?', a: 'No. Points come from one category only (qualifications, registration or income), plus up to 3 points for skilled work in New Zealand.' },
      { q: 'Do I need a job offer?', a: 'Yes. All Skilled Migrant Category applicants need a skilled job or job offer with an accredited New Zealand employer.' },
    ],
  },
  {
    slug: 'uk', name: 'United Kingdom', flag: 'gb',
    title: 'UK Immigration – Student, Skilled Worker, Graduate & Family Visa Guidance',
    description: 'UK Student visa, Skilled Worker, Health and Care Worker, Graduate, Standard Visitor, Family and Global Talent visa guidance. Skilled Worker eligibility checker and checklists.',
    intro: 'Student, Skilled Worker, Graduate, visitor, family and Global Talent visas, and settlement (ILR).',
    overview: [
      'The UK uses points for work routes. The Skilled Worker visa needs 70 points from sponsorship, skill level, English and salary.',
      'Since 22 July 2025 most new Skilled Worker jobs must be at graduate level (RQF 6), and since 8 January 2026 new applicants need B2 English.',
    ],
    categories: [
      { id: 'student', title: 'Student Visa', text: 'For courses with a licensed student sponsor. You need a CAS, proof of funds and, if you live in a listed country such as India, a TB test.' },
      { id: 'skilled-worker', title: 'Skilled Worker Visa', text: 'For an eligible job with a licensed sponsor, meeting skill, salary and English requirements.' },
      { id: 'health-care', title: 'Health and Care Worker Visa', text: 'For eligible health and care jobs, with lower fees. Eligibility for care roles has changed, so check the current rules.' },
      { id: 'graduate', title: 'Graduate Visa', text: 'For students who complete an eligible UK course, allowing work without a sponsor for a set period.' },
      { id: 'visitor', title: 'Standard Visitor Visa', text: 'For tourism, family visits, business meetings and short courses.' },
      { id: 'family', title: 'Family Visa', text: 'For partners, children and some other family members of British citizens and settled people. Financial and English requirements apply.' },
      { id: 'global-talent', title: 'Global Talent Visa', text: 'For leaders or potential leaders in academia, research, arts and culture or digital technology, usually with an endorsement.' },
      { id: 'ilr', title: 'Indefinite Leave to Remain', text: 'Settlement after the qualifying period on an eligible route, with the Life in the UK Test and English requirements.' },
    ],
    tools: [
      { href: '/tools/uk-visa-calculator', label: 'Skilled Worker Eligibility', text: 'Check the 70-point Skilled Worker requirements.' },
    ],
    eligibility: ['A job offer from a licensed sponsor (Skilled Worker)', 'A job at the required skill level', 'Salary at or above the threshold for your situation', 'English at the required level'],
    official: [
      { label: 'GOV.UK – Visas and immigration', href: 'https://www.gov.uk/browse/visas-immigration' },
      { label: 'GOV.UK – Skilled Worker visa', href: 'https://www.gov.uk/skilled-worker-visa' },
    ],
    faqs: [
      { q: 'Does the points system apply to Student or Visitor visas?', a: 'No. The Skilled Worker points apply only to that route. Student, visitor and family visas have their own requirements.' },
      { q: 'What is the minimum salary for a Skilled Worker visa?', a: 'For most new applicants it is £41,700 or the going rate for the job, whichever is higher. Lower thresholds apply in some cases, such as new entrants or jobs on the Immigration Salary List.' },
    ],
  },
  {
    slug: 'europe', name: 'Europe', flag: 'eu',
    title: 'Europe Immigration – Study, Work & Schengen Visa Guidance',
    description: 'Study, work, job seeker and visitor visa guidance for Germany, France, Italy, Spain, Portugal, the Netherlands and other European countries. Germany Opportunity Card calculator.',
    intro: 'Study, work, job seeker, family and long-term residence options across European countries, plus Schengen visitor visas.',
    overview: [
      'Europe has no single immigration system. Short visits to the Schengen area use common rules, but long-stay study, work and residence visas are set by each country.',
      'Germany’s Opportunity Card is one of the few European routes with a genuine points system. Other countries use their own eligibility criteria.',
    ],
    categories: [
      { id: 'study', title: 'Student Visas', text: 'National student visas for universities in each country, often with lower tuition costs.' },
      { id: 'work', title: 'Work Visas', text: 'National work permits and, in most EU countries, the EU Blue Card for highly qualified workers.' },
      { id: 'job-seeker', title: 'Job Seeker Pathways', text: 'For example, Germany’s Opportunity Card for job searching, and job-seeker visas in some other countries.' },
      { id: 'family', title: 'Family Reunification', text: 'Spouses and children of residents can usually apply to join them, under each country’s rules.' },
      { id: 'visitor', title: 'Schengen Visitor Visas', text: 'Short stays of up to 90 days in any 180-day period across the Schengen area.' },
      { id: 'long-term', title: 'Long-Term Residence', text: 'Permanent or EU long-term residence after lawful residence for a qualifying period, often 5 years.' },
    ],
    subCountries: [
      { name: 'Germany', text: 'Study, EU Blue Card, Opportunity Card and skilled worker visas.', href: 'https://www.make-it-in-germany.com/en/visa-residence/skilled-immigration-act', label: 'Make it in Germany' },
      { name: 'France', text: 'Student, talent passport and visitor visas.', href: 'https://france-visas.gouv.fr/', label: 'France-Visas' },
      { name: 'Italy', text: 'Study, work and visitor visas.', href: 'https://vistoperitalia.esteri.it/', label: 'Visto per l’Italia' },
      { name: 'Spain', text: 'Study, work and residence visas.', href: 'https://www.exteriores.gob.es/', label: 'Ministry of Foreign Affairs' },
      { name: 'Portugal', text: 'Study, work and job seeker visas.', href: 'https://vistos.mne.gov.pt/', label: 'Portugal consular visa portal' },
      { name: 'Netherlands', text: 'Study, highly skilled migrant and family visas.', href: 'https://ind.nl/en', label: 'IND' },
    ],
    tools: [
      { href: '/tools/germany-opportunity-card', label: 'Germany Opportunity Card Points', text: 'Check the 6-point Chancenkarte system.' },
    ],
    eligibility: ['Requirements depend on the country and visa type', 'Recognised qualifications for many work routes', 'Language skills (often local language or English)', 'Proof of funds and health insurance'],
    official: [
      { label: 'European Commission – Visa policy', href: 'https://home-affairs.ec.europa.eu/policies/schengen-borders-and-visa/visa-policy_en' },
      { label: 'German Federal Foreign Office – Visa information', href: 'https://www.auswaertiges-amt.de/en/visa-service' },
    ],
    faqs: [
      { q: 'Is there one points calculator for Europe?', a: 'No. Each country has its own rules. We offer a calculator for Germany’s Opportunity Card because it has an official points system.' },
      { q: 'Can a Schengen visa be used to work?', a: 'No. Schengen short-stay visas are for visits only. Work needs a national work visa or permit.' },
    ],
  },
];

export const countryPage = (slug: string) => countryPages.find((c) => c.slug === slug);
