// ============================================================
// CANVISION SMART DOCUMENT CHECKLISTS
// One list per country and visa category. Documents are grouped as:
//   required    – normally needed for every application of this type
//   conditional – needed only in certain situations (explained in `note`)
//   supporting  – strengthens the application
//   optional    – useful but not expected
// `when` links an item to a question in the checklist generator, so it
// only appears if the visitor's answer makes it relevant.
// These are guides, not official lists. Always check the official link.
// ============================================================

export type DocType = 'required' | 'conditional' | 'supporting' | 'optional';
export type Condition = 'family' | 'refusal' | 'minor' | 'sponsored';

export type DocItem = { id: string; text: string; type: DocType; note?: string; when?: Condition };
export type Checklist = {
  id: string;
  country: CountryKey;
  visa: string;
  summary: string;
  lastUpdated: string;
  official: { label: string; href: string }[];
  items: DocItem[];
};

export type CountryKey = 'canada' | 'australia' | 'usa' | 'new-zealand' | 'uk' | 'europe';
export const checklistCountries: { key: CountryKey; name: string }[] = [
  { key: 'canada', name: 'Canada' },
  { key: 'australia', name: 'Australia' },
  { key: 'usa', name: 'United States' },
  { key: 'new-zealand', name: 'New Zealand' },
  { key: 'uk', name: 'United Kingdom' },
  { key: 'europe', name: 'Europe (Schengen & Germany)' },
];

export const questions: { key: Condition; label: string }[] = [
  { key: 'family', label: 'Are family members (spouse or children) included in your application?' },
  { key: 'refusal', label: 'Have you ever been refused a visa for any country?' },
  { key: 'minor', label: 'Is the main applicant under 18?' },
  { key: 'sponsored', label: 'Is someone else inviting you or paying for your trip or studies?' },
];

// Common items reused inside a single list's definition only.
const passport = (note = 'Valid for the full planned stay, with blank pages.'): DocItem => ({ id: 'passport', text: 'Valid passport', type: 'required', note });
const refusal: DocItem = { id: 'refusal-letters', text: 'Copies of all previous visa refusal letters, with an explanation of what has changed', type: 'conditional', when: 'refusal' };
const familyCivil: DocItem = { id: 'family-civil', text: 'Marriage certificate and children’s birth certificates', type: 'conditional', when: 'family' };

const D = '2026-11-05';

export const checklists: Checklist[] = [
  // ----------------------------- CANADA -----------------------------
  {
    id: 'ca-study-permit', country: 'canada', visa: 'Study Permit', lastUpdated: D,
    summary: 'For full-time study at a Designated Learning Institution (DLI).',
    official: [{ label: 'IRCC – Study permit', href: 'https://www.canada.ca/en/immigration-refugees-citizenship/services/study-canada/study-permit.html' }],
    items: [
      passport(),
      { id: 'loa', text: 'Letter of Acceptance from a Designated Learning Institution', type: 'required' },
      { id: 'pal', text: 'Provincial or territorial attestation letter (PAL/TAL)', type: 'conditional', note: 'Required for most post-secondary applicants. Some groups, such as graduate students, may be exempt.' },
      { id: 'funds', text: 'Proof of financial support for tuition, living costs and travel', type: 'required', note: 'For example bank statements, an education loan or a Guaranteed Investment Certificate (GIC).' },
      { id: 'academics', text: 'Academic transcripts and certificates', type: 'required' },
      { id: 'sop', text: 'Statement of purpose / letter of explanation', type: 'supporting' },
      { id: 'lang', text: 'Language test results (IELTS, PTE, TOEFL, etc.)', type: 'conditional', note: 'If required by your institution or program.' },
      { id: 'biometrics', text: 'Biometrics (fingerprints and photo)', type: 'required', note: 'Usually given at a Visa Application Centre after you apply.' },
      { id: 'medical', text: 'Immigration medical exam', type: 'conditional', note: 'Required for some countries and some programs.' },
      { id: 'police', text: 'Police certificate', type: 'conditional', note: 'Only if IRCC asks for it.' },
      { id: 'custodian', text: 'Custodianship declaration', type: 'conditional', when: 'minor', note: 'For minor students, depending on age and province.' },
      { id: 'sponsor-letter', text: 'Letter and financial documents from the person paying for your studies', type: 'conditional', when: 'sponsored' },
      familyCivil, refusal,
    ],
  },
  {
    id: 'ca-work-permit', country: 'canada', visa: 'Work Permit', lastUpdated: D,
    summary: 'Employer-specific or open work permits. Documents depend on the permit type.',
    official: [{ label: 'IRCC – Work permit', href: 'https://www.canada.ca/en/immigration-refugees-citizenship/services/work-canada/permit.html' }],
    items: [
      passport(),
      { id: 'offer', text: 'Job offer letter and employment contract', type: 'conditional', note: 'For employer-specific work permits.' },
      { id: 'lmia', text: 'LMIA copy, or the employer’s offer of employment number for LMIA-exempt jobs', type: 'conditional', note: 'For employer-specific work permits.' },
      { id: 'qual', text: 'Educational qualifications', type: 'required' },
      { id: 'exp', text: 'Work experience letters showing duties, dates and hours', type: 'required' },
      { id: 'lang', text: 'Language test results', type: 'conditional', note: 'If the job or program requires them.' },
      { id: 'biometrics', text: 'Biometrics', type: 'required' },
      { id: 'medical', text: 'Immigration medical exam', type: 'conditional', note: 'For some jobs (such as health care or child care) and some countries.' },
      { id: 'police', text: 'Police certificate', type: 'conditional' },
      { id: 'spouse-open', text: 'Proof of relationship for a spouse open work permit', type: 'conditional', when: 'family' },
      familyCivil, refusal,
    ],
  },
  {
    id: 'ca-visitor', country: 'canada', visa: 'Visitor Visa', lastUpdated: D,
    summary: 'Temporary resident visa for tourism, family visits or business visits.',
    official: [{ label: 'IRCC – Visitor visa', href: 'https://www.canada.ca/en/immigration-refugees-citizenship/services/visit-canada.html' }],
    items: [
      passport(),
      { id: 'purpose', text: 'Travel purpose and itinerary', type: 'required' },
      { id: 'funds', text: 'Financial documents (bank statements, income tax returns)', type: 'required' },
      { id: 'ties', text: 'Employment or business documents (letter, leave approval, business registration)', type: 'supporting', note: 'Shows reasons to return home.' },
      { id: 'history', text: 'Previous travel history (old passports, visas)', type: 'supporting' },
      { id: 'property', text: 'Property or family ties at home', type: 'supporting' },
      { id: 'biometrics', text: 'Biometrics', type: 'required' },
      { id: 'invite', text: 'Invitation letter from your host in Canada, with their status proof', type: 'conditional', when: 'sponsored' },
      { id: 'consent', text: 'Consent letter from parents not travelling', type: 'conditional', when: 'minor' },
      familyCivil, refusal,
    ],
  },
  {
    id: 'ca-super-visa', country: 'canada', visa: 'Super Visa (parents & grandparents)', lastUpdated: D,
    summary: 'Long-stay visa for parents and grandparents of Canadian citizens or permanent residents.',
    official: [{ label: 'IRCC – Super visa', href: 'https://www.canada.ca/en/immigration-refugees-citizenship/services/visit-canada/parent-grandparent-super-visa.html' }],
    items: [
      passport(),
      { id: 'invite', text: 'Signed invitation letter from your child or grandchild in Canada, promising financial support', type: 'required' },
      { id: 'status', text: 'Proof of the host’s Canadian citizenship or permanent residence', type: 'required' },
      { id: 'income', text: 'Proof the host meets the minimum income requirement (e.g. notice of assessment)', type: 'required' },
      { id: 'relationship', text: 'Proof of relationship (birth certificates)', type: 'required' },
      { id: 'insurance', text: 'Medical insurance meeting IRCC requirements (at least $100,000 coverage, valid at least 1 year)', type: 'required' },
      { id: 'medical', text: 'Immigration medical exam', type: 'required' },
      { id: 'biometrics', text: 'Biometrics', type: 'required' },
      { id: 'ties', text: 'Ties to your home country', type: 'supporting' },
      refusal,
    ],
  },
  {
    id: 'ca-express-entry', country: 'canada', visa: 'Express Entry (FSW, CEC, FST)', lastUpdated: D,
    summary: 'Documents for the Express Entry profile and the permanent residence application after an Invitation to Apply.',
    official: [{ label: 'IRCC – Express Entry documents', href: 'https://www.canada.ca/en/immigration-refugees-citizenship/services/immigrate-canada/express-entry/documents.html' }],
    items: [
      passport(),
      { id: 'lang', text: 'Approved language test results (IELTS General, CELPIP, PTE Core, TEF Canada or TCF Canada)', type: 'required', note: 'Results must be less than 2 years old.' },
      { id: 'eca', text: 'Educational Credential Assessment (ECA) report', type: 'conditional', note: 'Required for FSW with foreign education, and if claiming points for foreign education.' },
      { id: 'edu', text: 'Education certificates and transcripts', type: 'required' },
      { id: 'refs', text: 'Work experience reference letters (job title, duties, hours, salary, dates)', type: 'required' },
      { id: 'funds', text: 'Proof of settlement funds', type: 'conditional', note: 'For FSW and FST, unless you are authorised to work in Canada and have a valid job offer. Not needed for CEC.' },
      { id: 'police', text: 'Police certificates from each country lived in for 6+ months since age 18', type: 'required' },
      { id: 'medical', text: 'Immigration medical exam', type: 'required' },
      { id: 'pnp', text: 'Provincial nomination certificate', type: 'conditional', note: 'If you have a nomination.' },
      { id: 'offer', text: 'Written job offer', type: 'conditional', note: 'If claiming job offer points or using it for eligibility.' },
      { id: 'coq', text: 'Certificate of qualification in a skilled trade', type: 'conditional', note: 'For the Federal Skilled Trades Program.' },
      familyCivil,
    ],
  },
  {
    id: 'ca-family-sponsorship', country: 'canada', visa: 'Family Sponsorship (spouse or partner)', lastUpdated: D,
    summary: 'A Canadian citizen or permanent resident sponsors their spouse or common-law partner.',
    official: [{ label: 'IRCC – Sponsor your spouse or partner', href: 'https://www.canada.ca/en/immigration-refugees-citizenship/services/immigrate-canada/family-sponsorship/spouse-partner-children.html' }],
    items: [
      passport(),
      { id: 'sponsor-status', text: 'Proof of the sponsor’s Canadian citizenship or permanent residence', type: 'required' },
      { id: 'marriage', text: 'Marriage certificate, or proof of living together for common-law partners', type: 'required' },
      { id: 'relationship', text: 'Evidence of a genuine relationship (photos, communication, joint documents)', type: 'required' },
      { id: 'police', text: 'Police certificates', type: 'required' },
      { id: 'medical', text: 'Immigration medical exam', type: 'required' },
      { id: 'biometrics', text: 'Biometrics', type: 'required' },
      { id: 'children', text: 'Documents for dependent children (birth certificates, custody documents)', type: 'conditional', when: 'family' },
      { id: 'previous', text: 'Divorce or death certificates from previous marriages', type: 'conditional', note: 'If either partner was married before.' },
      refusal,
    ],
  },

  // ----------------------------- AUSTRALIA -----------------------------
  {
    id: 'au-student-500', country: 'australia', visa: 'Student Visa (subclass 500)', lastUpdated: D,
    summary: 'For full-time study in a CRICOS-registered course.',
    official: [{ label: 'Home Affairs – Student visa (500)', href: 'https://immi.homeaffairs.gov.au/visas/getting-a-visa/visa-listing/student-500' }],
    items: [
      passport(),
      { id: 'coe', text: 'Confirmation of Enrolment (CoE) from a CRICOS-registered provider', type: 'required' },
      { id: 'gs', text: 'Answers for the Genuine Student (GS) requirement', type: 'required' },
      { id: 'oshc', text: 'Overseas Student Health Cover (OSHC) for the whole stay', type: 'required' },
      { id: 'funds', text: 'Evidence of financial capacity (tuition, living costs, travel)', type: 'conditional', note: 'Depends on your country and education provider. Check the Document Checklist Tool.' },
      { id: 'english', text: 'English test results', type: 'conditional', note: 'Depends on your country, provider and course.' },
      { id: 'academics', text: 'Academic transcripts and certificates', type: 'required' },
      { id: 'health', text: 'Health examinations', type: 'conditional', note: 'If the Department asks for them.' },
      { id: 'police', text: 'Police certificates', type: 'conditional', note: 'If requested.' },
      { id: 'welfare', text: 'Welfare arrangements (CAAW) or a nominated guardian', type: 'conditional', when: 'minor' },
      { id: 'sponsor-funds', text: 'Financial documents and relationship proof for the person paying', type: 'conditional', when: 'sponsored' },
      familyCivil, refusal,
    ],
  },
  {
    id: 'au-visitor-600', country: 'australia', visa: 'Visitor Visa (subclass 600)', lastUpdated: D,
    summary: 'Tourism, visiting family or business visitor activities.',
    official: [{ label: 'Home Affairs – Visitor visa (600)', href: 'https://immi.homeaffairs.gov.au/visas/getting-a-visa/visa-listing/visitor-600' }],
    items: [
      passport(),
      { id: 'funds', text: 'Evidence of enough money for your stay', type: 'required' },
      { id: 'purpose', text: 'Travel plans and purpose of visit', type: 'required' },
      { id: 'ties', text: 'Evidence of ties to home (employment, studies, property, family)', type: 'supporting' },
      { id: 'history', text: 'Previous travel history', type: 'supporting' },
      { id: 'invite', text: 'Invitation from a family member in Australia, or a sponsor’s documents (Sponsored Family stream)', type: 'conditional', when: 'sponsored' },
      { id: 'insurance', text: 'Travel health insurance', type: 'optional', note: 'Strongly recommended.' },
      { id: 'consent', text: 'Parental consent (Form 1229) for a child travelling without both parents', type: 'conditional', when: 'minor' },
      refusal,
    ],
  },
  {
    id: 'au-skilled', country: 'australia', visa: 'Skilled Visas (subclass 189, 190, 491)', lastUpdated: D,
    summary: 'Points-tested skilled visas after an invitation through SkillSelect.',
    official: [{ label: 'Home Affairs – Skilled Independent (189)', href: 'https://immi.homeaffairs.gov.au/visas/getting-a-visa/visa-listing/skilled-independent-189' }],
    items: [
      passport(),
      { id: 'ita', text: 'SkillSelect Invitation to Apply', type: 'required' },
      { id: 'skills', text: 'Positive skills assessment for your nominated occupation', type: 'required' },
      { id: 'english', text: 'English test results (Competent or higher)', type: 'required' },
      { id: 'quals', text: 'Qualifications claimed for points', type: 'required' },
      { id: 'employment', text: 'Skilled employment evidence (reference letters, payslips, tax records)', type: 'required' },
      { id: 'nomination', text: 'State or territory nomination (190/491) or eligible family sponsorship (491)', type: 'conditional', note: 'Not needed for subclass 189.' },
      { id: 'points-evidence', text: 'Evidence for any other points claimed (Australian study, Professional Year, NAATI CCL, regional study)', type: 'conditional' },
      { id: 'partner', text: 'Partner’s skills assessment and English results, if claiming partner points', type: 'conditional', when: 'family' },
      { id: 'police', text: 'Police certificates from each country lived in for 12+ months in the last 10 years', type: 'required' },
      { id: 'health', text: 'Health examinations', type: 'required' },
      familyCivil,
    ],
  },
  {
    id: 'au-employer', country: 'australia', visa: 'Employer-Sponsored Visas', lastUpdated: D,
    summary: 'Temporary and permanent visas where an approved Australian employer nominates you.',
    official: [{ label: 'Department of Home Affairs – Immigration and citizenship', href: 'https://immi.homeaffairs.gov.au/' }],
    items: [
      passport(),
      { id: 'nomination', text: 'Approved nomination from an approved sponsoring employer', type: 'required' },
      { id: 'contract', text: 'Employment contract', type: 'required' },
      { id: 'experience', text: 'Evidence of relevant skills and work experience', type: 'required' },
      { id: 'skills', text: 'Skills assessment', type: 'conditional', note: 'Required for some occupations and some nationalities.' },
      { id: 'english', text: 'English test results', type: 'conditional', note: 'Unless exempt.' },
      { id: 'insurance', text: 'Health insurance (temporary visas)', type: 'conditional' },
      { id: 'police', text: 'Police certificates', type: 'required' },
      { id: 'health', text: 'Health examinations', type: 'required' },
      familyCivil, refusal,
    ],
  },
  {
    id: 'au-partner', country: 'australia', visa: 'Partner Visas', lastUpdated: D,
    summary: 'For the spouse or de facto partner of an Australian citizen, permanent resident or eligible New Zealand citizen.',
    official: [{ label: 'Home Affairs – Bringing a partner or family', href: 'https://immi.homeaffairs.gov.au/visas/bringing-someone/bringing-partner-or-family' }],
    items: [
      passport(),
      { id: 'sponsor', text: 'Sponsor’s proof of Australian citizenship or permanent residence', type: 'required' },
      { id: 'relationship', text: 'Evidence of your relationship (financial, household, social, commitment)', type: 'required' },
      { id: 'marriage', text: 'Marriage certificate or de facto relationship evidence', type: 'required' },
      { id: 'statements', text: 'Personal relationship statements from both partners', type: 'supporting' },
      { id: 'witness', text: 'Statutory declarations from friends and family', type: 'supporting' },
      { id: 'police', text: 'Police certificates (applicant and sponsor)', type: 'required' },
      { id: 'health', text: 'Health examinations', type: 'required' },
      { id: 'children', text: 'Documents for dependent children', type: 'conditional', when: 'family' },
      refusal,
    ],
  },

  // ----------------------------- USA -----------------------------
  {
    id: 'us-f1', country: 'usa', visa: 'F-1 Student Visa', lastUpdated: D,
    summary: 'For academic study at a SEVP-certified school.',
    official: [{ label: 'U.S. Department of State – Student visa', href: 'https://travel.state.gov/content/travel/en/us-visas/study/student-visa.html' }],
    items: [
      passport('Generally valid for at least 6 months beyond your stay, unless your country is exempt.'),
      { id: 'i20', text: 'Form I-20 from a SEVP-certified school', type: 'required' },
      { id: 'sevis', text: 'SEVIS I-901 fee payment receipt', type: 'required' },
      { id: 'ds160', text: 'DS-160 confirmation page', type: 'required' },
      { id: 'fee', text: 'Visa application fee receipt and interview appointment letter', type: 'required' },
      { id: 'photo', text: 'Photo meeting U.S. visa requirements', type: 'required' },
      { id: 'funds', text: 'Proof of funds for tuition and living costs', type: 'required' },
      { id: 'academics', text: 'Academic transcripts, degrees and test scores (e.g. TOEFL, IELTS, GRE)', type: 'supporting' },
      { id: 'ties', text: 'Evidence of intent to return home after studies', type: 'supporting' },
      { id: 'sponsor', text: 'Sponsor’s financial documents and relationship proof', type: 'conditional', when: 'sponsored' },
      { id: 'f2', text: 'Dependants’ I-20s and relationship documents (F-2)', type: 'conditional', when: 'family' },
      refusal,
    ],
  },
  {
    id: 'us-b1b2', country: 'usa', visa: 'B-1/B-2 Visitor Visa', lastUpdated: D,
    summary: 'For business visits (B-1) or tourism and family visits (B-2).',
    official: [{ label: 'U.S. Department of State – Visitor visa', href: 'https://travel.state.gov/content/travel/en/us-visas/tourism-visit/visitor.html' }],
    items: [
      passport('Generally valid for at least 6 months beyond your stay, unless your country is exempt.'),
      { id: 'ds160', text: 'DS-160 confirmation page', type: 'required' },
      { id: 'fee', text: 'Visa fee receipt and interview appointment letter', type: 'required' },
      { id: 'photo', text: 'Photo meeting U.S. visa requirements', type: 'required' },
      { id: 'purpose', text: 'Evidence of the purpose of your trip', type: 'supporting' },
      { id: 'funds', text: 'Evidence that you can pay for the trip', type: 'supporting' },
      { id: 'ties', text: 'Evidence of ties to your home country (job, family, property)', type: 'supporting' },
      { id: 'business', text: 'Letter from the U.S. company you will visit', type: 'conditional', note: 'For business (B-1) visits.' },
      { id: 'invite', text: 'Invitation letter from your host', type: 'optional', when: 'sponsored' },
      refusal,
    ],
  },
  {
    id: 'us-h1b', country: 'usa', visa: 'H-1B Specialty Occupation', lastUpdated: D,
    summary: 'For specialty occupation jobs. The U.S. employer files the petition with USCIS.',
    official: [{ label: 'USCIS – H-1B Specialty Occupations', href: 'https://www.uscis.gov/working-in-the-united-states/h-1b-specialty-occupations' }],
    items: [
      passport(),
      { id: 'i797', text: 'Form I-797 approval notice for the employer’s I-129 petition', type: 'required' },
      { id: 'lca', text: 'Certified Labor Condition Application (filed by the employer)', type: 'required' },
      { id: 'degree', text: 'Bachelor’s degree or higher (or equivalent) in a related field', type: 'required' },
      { id: 'eval', text: 'Credential evaluation for foreign degrees', type: 'conditional' },
      { id: 'letter', text: 'Employment verification letter from the U.S. employer', type: 'required' },
      { id: 'ds160', text: 'DS-160 confirmation and interview appointment letter', type: 'required', note: 'For visa stamping at a U.S. consulate.' },
      { id: 'experience', text: 'Previous employment letters and résumé', type: 'supporting' },
      { id: 'h4', text: 'Marriage and birth certificates for H-4 dependants', type: 'conditional', when: 'family' },
      refusal,
    ],
  },
  {
    id: 'us-family', country: 'usa', visa: 'Family-Based Immigration', lastUpdated: D,
    summary: 'A U.S. citizen or permanent resident petitions for an eligible relative.',
    official: [{ label: 'USCIS – Family of U.S. citizens', href: 'https://www.uscis.gov/family/family-of-us-citizens' }],
    items: [
      passport(),
      { id: 'i130', text: 'Form I-130 petition and approval notice (filed by the relative in the U.S.)', type: 'required' },
      { id: 'status', text: 'Petitioner’s proof of U.S. citizenship or permanent residence', type: 'required' },
      { id: 'relationship', text: 'Proof of relationship (marriage or birth certificates)', type: 'required' },
      { id: 'i864', text: 'Affidavit of Support (Form I-864) with the sponsor’s financial evidence', type: 'required' },
      { id: 'civil', text: 'Civil documents (birth certificate, police certificates)', type: 'required' },
      { id: 'medical', text: 'Medical examination by a panel physician', type: 'required' },
      { id: 'ds260', text: 'DS-260 immigrant visa application (consular processing)', type: 'conditional', note: 'If applying from outside the U.S.' },
      { id: 'bona-fide', text: 'Evidence of a genuine marriage (photos, joint finances)', type: 'supporting', note: 'For spouses.' },
      refusal,
    ],
  },
  {
    id: 'us-employment-gc', country: 'usa', visa: 'Employment-Based Green Card', lastUpdated: D,
    summary: 'Permanent residence through a U.S. job offer or exceptional ability (EB-1, EB-2, EB-3).',
    official: [{ label: 'USCIS – Green card for employment-based immigrants', href: 'https://www.uscis.gov/green-card/green-card-eligibility/green-card-for-employment-based-immigrants' }],
    items: [
      passport(),
      { id: 'perm', text: 'PERM labor certification (filed by the employer)', type: 'conditional', note: 'Required for most EB-2 and EB-3 cases. Not for EB-1 or National Interest Waiver.' },
      { id: 'i140', text: 'Approved Form I-140 immigrant petition', type: 'required' },
      { id: 'priority', text: 'A current priority date in the Visa Bulletin', type: 'required' },
      { id: 'degree', text: 'Degrees and credential evaluations', type: 'required' },
      { id: 'experience', text: 'Experience letters matching the job requirements', type: 'required' },
      { id: 'civil', text: 'Birth certificate and police certificates', type: 'required' },
      { id: 'medical', text: 'Medical examination', type: 'required' },
      { id: 'adjust', text: 'Form I-485 (in the U.S.) or DS-260 (consular processing)', type: 'required' },
      familyCivil,
    ],
  },

  // ----------------------------- NEW ZEALAND -----------------------------
  {
    id: 'nz-student', country: 'new-zealand', visa: 'Student Visa', lastUpdated: D,
    summary: 'For full-time study with an approved New Zealand education provider.',
    official: [{ label: 'Immigration NZ – Student visas', href: 'https://www.immigration.govt.nz/study' }],
    items: [
      passport(),
      { id: 'offer', text: 'Offer of place from an approved education provider', type: 'required' },
      { id: 'tuition', text: 'Evidence that tuition fees are paid or will be paid', type: 'required' },
      { id: 'funds', text: 'Evidence of funds for living costs', type: 'required' },
      { id: 'travel', text: 'Evidence you can pay for an outward ticket', type: 'required' },
      { id: 'insurance', text: 'Acceptable medical and travel insurance', type: 'required' },
      { id: 'health', text: 'Chest X-ray or medical certificate', type: 'conditional', note: 'Depends on length of stay and country.' },
      { id: 'police', text: 'Police certificate', type: 'conditional', note: 'For longer stays (generally 24 months or more).' },
      { id: 'guardian', text: 'Accommodation and guardianship arrangements', type: 'conditional', when: 'minor' },
      { id: 'sponsor', text: 'Financial undertaking from a sponsor', type: 'conditional', when: 'sponsored' },
      refusal,
    ],
  },
  {
    id: 'nz-visitor', country: 'new-zealand', visa: 'Visitor Visa', lastUpdated: D,
    summary: 'For holidays, visiting family and friends, or short business visits.',
    official: [{ label: 'Immigration NZ – Visitor visa', href: 'https://www.immigration.govt.nz/visit' }],
    items: [
      passport(),
      { id: 'funds', text: 'Evidence of enough money for your stay', type: 'required' },
      { id: 'onward', text: 'Onward or return travel ticket, or funds to buy one', type: 'required' },
      { id: 'purpose', text: 'Travel plans and purpose of visit', type: 'supporting' },
      { id: 'ties', text: 'Ties to your home country', type: 'supporting' },
      { id: 'sponsor', text: 'Sponsorship form and documents from your host', type: 'conditional', when: 'sponsored' },
      { id: 'consent', text: 'Consent from parents not travelling', type: 'conditional', when: 'minor' },
      refusal,
    ],
  },
  {
    id: 'nz-aewv', country: 'new-zealand', visa: 'Accredited Employer Work Visa (AEWV)', lastUpdated: D,
    summary: 'For a job with an accredited employer that has passed a job check.',
    official: [{ label: 'Immigration NZ – Accredited Employer Work Visa', href: 'https://www.immigration.govt.nz/work' }],
    items: [
      passport(),
      { id: 'job-token', text: 'Job check approval / job token from your accredited employer', type: 'required' },
      { id: 'contract', text: 'Employment agreement', type: 'required' },
      { id: 'quals', text: 'Qualifications and work experience evidence for the role', type: 'required' },
      { id: 'english', text: 'English evidence', type: 'conditional', note: 'For some roles and skill levels.' },
      { id: 'registration', text: 'Occupational registration', type: 'conditional', note: 'If the job requires it in New Zealand.' },
      { id: 'health', text: 'Medical certificate and chest X-ray', type: 'conditional' },
      { id: 'police', text: 'Police certificates', type: 'conditional' },
      familyCivil, refusal,
    ],
  },
  {
    id: 'nz-smc', country: 'new-zealand', visa: 'Skilled Migrant Category Resident Visa', lastUpdated: D,
    summary: 'Residence for skilled workers through the points, skilled work experience or trades pathways.',
    official: [{ label: 'Immigration NZ – Skilled Migrant Category', href: 'https://www.immigration.govt.nz/visas/skilled-migrant-category-resident-visa/' }],
    items: [
      passport(),
      { id: 'job', text: 'Skilled job or job offer with an accredited employer', type: 'required' },
      { id: 'pay', text: 'Payslips and employment agreement showing pay at the required rate', type: 'required' },
      { id: 'quals', text: 'Qualifications, with an International Qualification Assessment (IQA) for overseas qualifications', type: 'conditional', note: 'If claiming qualification points.' },
      { id: 'registration', text: 'New Zealand occupational registration', type: 'conditional', note: 'If claiming registration points.' },
      { id: 'experience', text: 'Evidence of skilled work in New Zealand and relevant work experience', type: 'required' },
      { id: 'english', text: 'English test results', type: 'required' },
      { id: 'health', text: 'Medical and chest X-ray certificates', type: 'required' },
      { id: 'police', text: 'Police certificates', type: 'required' },
      familyCivil,
    ],
  },

  // ----------------------------- UK -----------------------------
  {
    id: 'uk-student', country: 'uk', visa: 'Student Visa', lastUpdated: D,
    summary: 'For courses with a licensed student sponsor.',
    official: [{ label: 'GOV.UK – Student visa', href: 'https://www.gov.uk/student-visa' }],
    items: [
      passport(),
      { id: 'cas', text: 'Confirmation of Acceptance for Studies (CAS) from a licensed student sponsor', type: 'required' },
      { id: 'funds', text: 'Proof of money for course fees and living costs', type: 'conditional', note: 'Funds generally need to be held for 28 consecutive days. Not needed in some cases.' },
      { id: 'tb', text: 'Tuberculosis (TB) test certificate', type: 'conditional', note: 'Required if you live in a listed country, such as India.' },
      { id: 'atas', text: 'ATAS certificate', type: 'conditional', note: 'For certain postgraduate science and technology subjects.' },
      { id: 'english', text: 'English language evidence used by your sponsor', type: 'conditional' },
      { id: 'academics', text: 'Qualifications listed on your CAS', type: 'required' },
      { id: 'consent', text: 'Written consent from parents or legal guardians', type: 'conditional', when: 'minor' },
      { id: 'sponsor', text: 'Financial sponsorship letter (official or government sponsor)', type: 'conditional', when: 'sponsored' },
      familyCivil, refusal,
    ],
  },
  {
    id: 'uk-skilled-worker', country: 'uk', visa: 'Skilled Worker Visa', lastUpdated: D,
    summary: 'For an eligible job with a UK employer that holds a sponsor licence.',
    official: [{ label: 'GOV.UK – Skilled Worker visa', href: 'https://www.gov.uk/skilled-worker-visa' }],
    items: [
      passport(),
      { id: 'cos', text: 'Certificate of Sponsorship (CoS) reference number', type: 'required' },
      { id: 'job', text: 'Job title, occupation code and annual salary', type: 'required' },
      { id: 'english', text: 'Proof of English at B2 level', type: 'required', note: 'Unless exempt (e.g. a degree taught in English, or nationality exemption).' },
      { id: 'funds', text: 'Proof of personal savings', type: 'conditional', note: 'Not needed if your sponsor certifies maintenance on your CoS.' },
      { id: 'tb', text: 'Tuberculosis (TB) test certificate', type: 'conditional', note: 'If you live in a listed country, such as India.' },
      { id: 'crc', text: 'Criminal record certificate', type: 'conditional', note: 'For jobs in education, health and social care.' },
      { id: 'phd', text: 'PhD certificate', type: 'conditional', note: 'If claiming PhD salary points.' },
      familyCivil, refusal,
    ],
  },
  {
    id: 'uk-visitor', country: 'uk', visa: 'Standard Visitor Visa', lastUpdated: D,
    summary: 'For tourism, visiting family, business meetings and short courses.',
    official: [{ label: 'GOV.UK – Standard Visitor visa', href: 'https://www.gov.uk/standard-visitor' }],
    items: [
      passport(),
      { id: 'funds', text: 'Evidence you can support yourself (bank statements, payslips)', type: 'supporting' },
      { id: 'accommodation', text: 'Accommodation details', type: 'supporting' },
      { id: 'plans', text: 'Travel itinerary', type: 'supporting' },
      { id: 'ties', text: 'Evidence of employment, studies or family ties at home', type: 'supporting' },
      { id: 'invite', text: 'Invitation letter from your host, with their status in the UK', type: 'conditional', when: 'sponsored' },
      { id: 'consent', text: 'Parental consent and details of the adult the child is travelling with', type: 'conditional', when: 'minor' },
      { id: 'tb', text: 'TB test certificate', type: 'conditional', note: 'Only for visits longer than 6 months from listed countries.' },
      refusal,
    ],
  },
  {
    id: 'uk-graduate', country: 'uk', visa: 'Graduate Visa', lastUpdated: D,
    summary: 'For students who completed an eligible UK course on a Student visa.',
    official: [{ label: 'GOV.UK – Graduate visa', href: 'https://www.gov.uk/graduate-visa' }],
    items: [
      passport(),
      { id: 'status', text: 'Current Student visa (eVisa)', type: 'required' },
      { id: 'completion', text: 'Your university has reported successful completion of your course', type: 'required' },
      { id: 'cas', text: 'CAS reference number from your course', type: 'required' },
      { id: 'sponsor-consent', text: 'Consent from your government or sponsor', type: 'conditional', note: 'If your course fees and living costs were paid by them.' },
      familyCivil,
    ],
  },
  {
    id: 'uk-family', country: 'uk', visa: 'Family Visa (spouse or partner)', lastUpdated: D,
    summary: 'To join a partner who is a British citizen or settled in the UK.',
    official: [{ label: 'GOV.UK – Family visas', href: 'https://www.gov.uk/uk-family-visa' }],
    items: [
      passport(),
      { id: 'partner-status', text: 'Partner’s British passport or proof of settled status', type: 'required' },
      { id: 'relationship', text: 'Marriage certificate or proof of living together for 2 years', type: 'required' },
      { id: 'financial', text: 'Evidence of meeting the financial requirement (payslips, bank statements)', type: 'required' },
      { id: 'english', text: 'English language evidence', type: 'required' },
      { id: 'accommodation', text: 'Proof of adequate accommodation in the UK', type: 'required' },
      { id: 'tb', text: 'TB test certificate', type: 'conditional', note: 'If you live in a listed country.' },
      { id: 'children', text: 'Children’s birth certificates', type: 'conditional', when: 'family' },
      refusal,
    ],
  },
  {
    id: 'uk-global-talent', country: 'uk', visa: 'Global Talent Visa', lastUpdated: D,
    summary: 'For leaders or potential leaders in academia, research, arts and culture, or digital technology.',
    official: [{ label: 'GOV.UK – Global Talent visa', href: 'https://www.gov.uk/global-talent' }],
    items: [
      passport(),
      { id: 'endorsement', text: 'Endorsement letter from an approved endorsing body, or an eligible award', type: 'required' },
      { id: 'cv', text: 'CV and evidence portfolio used for endorsement', type: 'required' },
      { id: 'letters', text: 'Letters of recommendation', type: 'conditional', note: 'As required by your endorsing body.' },
      { id: 'tb', text: 'TB test certificate', type: 'conditional', note: 'If you live in a listed country.' },
      familyCivil,
    ],
  },
  {
    id: 'uk-ilr', country: 'uk', visa: 'Settlement (Indefinite Leave to Remain)', lastUpdated: D,
    summary: 'Permanent settlement after the qualifying period on an eligible visa.',
    official: [{ label: 'GOV.UK – Indefinite leave to remain', href: 'https://www.gov.uk/indefinite-leave-to-remain-tier-2-t2-skilled-worker-visa' }],
    items: [
      passport(),
      { id: 'residence', text: 'Evidence of continuous residence for the qualifying period', type: 'required' },
      { id: 'absences', text: 'Record of absences from the UK', type: 'required' },
      { id: 'liuk', text: 'Life in the UK Test pass', type: 'required' },
      { id: 'english', text: 'English language evidence (B1 or higher)', type: 'required' },
      { id: 'employer', text: 'Employer letter confirming your job and salary', type: 'conditional', note: 'For Skilled Worker settlement.' },
      { id: 'payslips', text: 'Payslips and bank statements', type: 'supporting' },
      familyCivil,
    ],
  },

  // ----------------------------- EUROPE -----------------------------
  {
    id: 'eu-schengen-visitor', country: 'europe', visa: 'Schengen Visitor Visa (short stay)', lastUpdated: D,
    summary: 'For short stays of up to 90 days in any 180-day period in the Schengen area.',
    official: [{ label: 'European Commission – Visa policy', href: 'https://home-affairs.ec.europa.eu/policies/schengen-borders-and-visa/visa-policy_en' }],
    items: [
      passport('Issued in the last 10 years, valid for at least 3 months after you leave, with 2 blank pages.'),
      { id: 'form', text: 'Completed and signed visa application form', type: 'required' },
      { id: 'photo', text: 'Recent passport photo', type: 'required' },
      { id: 'insurance', text: 'Travel medical insurance with at least €30,000 coverage', type: 'required' },
      { id: 'itinerary', text: 'Flight reservation and travel itinerary', type: 'required' },
      { id: 'accommodation', text: 'Proof of accommodation', type: 'required' },
      { id: 'funds', text: 'Proof of funds for your stay', type: 'required' },
      { id: 'ties', text: 'Employment letter, leave approval or business documents', type: 'supporting' },
      { id: 'invite', text: 'Invitation letter or sponsorship declaration from your host', type: 'conditional', when: 'sponsored' },
      { id: 'consent', text: 'Parental consent and birth certificate', type: 'conditional', when: 'minor' },
      refusal,
    ],
  },
  {
    id: 'de-student', country: 'europe', visa: 'Germany – Student Visa', lastUpdated: D,
    summary: 'For full-time study at a German university.',
    official: [{ label: 'Make it in Germany – Which visa do I need? (PDF)', href: 'https://www.make-it-in-germany.com/fileadmin/1_Rebrush_2022/a_Fachkraefte/PDF-Dateien/1_Arbeiten_in_DE/Welche_Visa_stehen_mir_zur_Verfuegung_EN.pdf' }],
    items: [
      passport(),
      { id: 'admission', text: 'Admission letter from a German university', type: 'required' },
      { id: 'blocked', text: 'Proof of funds, usually a blocked account at the current required amount', type: 'required' },
      { id: 'insurance', text: 'Health insurance', type: 'required' },
      { id: 'aps', text: 'APS certificate', type: 'conditional', note: 'Required for applicants with Indian qualifications.' },
      { id: 'language', text: 'German or English language certificate for your course', type: 'required' },
      { id: 'academics', text: 'Academic certificates and transcripts', type: 'required' },
      { id: 'motivation', text: 'CV and motivation letter', type: 'supporting' },
      { id: 'sponsor', text: 'Formal obligation letter (Verpflichtungserklärung) from a sponsor', type: 'conditional', when: 'sponsored' },
      refusal,
    ],
  },
  {
    id: 'de-opportunity-card', country: 'europe', visa: 'Germany – Opportunity Card (job search)', lastUpdated: D,
    summary: 'Points-based job-search residence permit for up to 1 year.',
    official: [{ label: 'Make it in Germany – Opportunity Card (PDF)', href: 'https://www.make-it-in-germany.com/fileadmin/1_Rebrush_2022/a_Fachkraefte/PDF-Dateien/3_Visum_u_Aufenthalt/Visagrafik_EN/Chancenkarte_zur_Jobsuche_EN.pdf' }],
    items: [
      passport(),
      { id: 'qualification', text: 'Degree or vocational qualification (at least 2 years of training) recognised in your country', type: 'required' },
      { id: 'zab', text: 'Recognition evidence (ZAB statement or anabin listing)', type: 'required' },
      { id: 'language', text: 'German A1 or English B2 certificate', type: 'required' },
      { id: 'funds', text: 'Proof of funds (blocked account or declaration of commitment)', type: 'required' },
      { id: 'insurance', text: 'Health insurance', type: 'required' },
      { id: 'points', text: 'Evidence for each points claim (work experience letters, language certificates, previous stays)', type: 'required' },
      { id: 'partial', text: 'Partial recognition notice from a German authority', type: 'conditional', note: 'If claiming 4 points for partial recognition.' },
      { id: 'cv', text: 'CV', type: 'supporting' },
      refusal,
    ],
  },
  {
    id: 'de-blue-card', country: 'europe', visa: 'Germany – EU Blue Card', lastUpdated: D,
    summary: 'For graduates with a qualifying job offer in Germany.',
    official: [{ label: 'Make it in Germany – Skilled Immigration Act', href: 'https://www.make-it-in-germany.com/en/visa-residence/skilled-immigration-act' }],
    items: [
      passport(),
      { id: 'contract', text: 'Employment contract or binding job offer meeting the Blue Card salary threshold', type: 'required' },
      { id: 'degree', text: 'University degree recognised in Germany (anabin or ZAB statement)', type: 'required' },
      { id: 'description', text: 'Job description from the employer', type: 'required' },
      { id: 'insurance', text: 'Health insurance', type: 'required' },
      { id: 'license', text: 'Professional licence', type: 'conditional', note: 'For regulated professions such as medicine.' },
      { id: 'cv', text: 'CV', type: 'supporting' },
      familyCivil,
    ],
  },
];

export const checklistById = (id: string) => checklists.find((c) => c.id === id);
export const checklistsFor = (country: CountryKey) => checklists.filter((c) => c.country === country);
