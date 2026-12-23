// ============================================================
// PROCESSING TIME SOURCES
// We never publish our own processing times. Each entry points to the
// official government page that publishes current estimates.
// Update `lastChecked` whenever staff re-check the links.
// ============================================================
import type { CountryKey } from './checklists';

export type ProcessingSource = { category: string; label: string; href: string; note?: string };
export type ProcessingCountry = { key: CountryKey; name: string; lastChecked: string; intro: string; sources: ProcessingSource[] };

export const processing: ProcessingCountry[] = [
  {
    key: 'canada', name: 'Canada', lastChecked: '2026-11-05',
    intro: 'IRCC publishes estimated processing times for every application type. Times for visitor visas, study and work permits depend on the country you apply from.',
    sources: [
      { category: 'Study permit, work permit, visitor visa, super visa', label: 'IRCC – Check processing times (choose your application and country)', href: 'https://www.canada.ca/en/immigration-refugees-citizenship/services/application/check-processing-times.html' },
      { category: 'Express Entry and permanent residence', label: 'IRCC – Check processing times (Economic immigration)', href: 'https://www.canada.ca/en/immigration-refugees-citizenship/services/application/check-processing-times.html' },
      { category: 'Family sponsorship and citizenship', label: 'IRCC – Check processing times (Family sponsorship / Citizenship)', href: 'https://www.canada.ca/en/immigration-refugees-citizenship/services/application/check-processing-times.html' },
      { category: 'Track an application you already submitted', label: 'IRCC – Check your application status', href: 'https://www.canada.ca/en/immigration-refugees-citizenship/services/application/check-status.html' },
    ],
  },
  {
    key: 'australia', name: 'Australia', lastChecked: '2026-11-05',
    intro: 'Home Affairs publishes global processing times by visa subclass, showing how long most applications took recently.',
    sources: [
      { category: 'Student, visitor, skilled, employer-sponsored and family visas', label: 'Home Affairs – Visa processing times', href: 'https://immi.homeaffairs.gov.au/visas/getting-a-visa/visa-processing-times' },
      { category: 'How skilled visas are prioritised', label: 'Home Affairs – Processing skilled visas', href: 'https://immi.homeaffairs.gov.au/what-we-do/skilled-migration-program/processing-skilled-visas' },
      { category: 'Parent visas', label: 'Home Affairs – Parent visa processing priorities', href: 'https://immi.homeaffairs.gov.au/visas/getting-a-visa/visa-processing-times/visa-processing-priorities/parent-visas' },
    ],
  },
  {
    key: 'usa', name: 'United States', lastChecked: '2026-11-05',
    intro: 'The U.S. has three different kinds of timing. Interview wait times are set by each U.S. embassy or consulate. USCIS processing times cover petitions such as I-129, I-130, I-140 and I-485. The Visa Bulletin shows when a green card number is available.',
    sources: [
      { category: 'F-1, B-1/B-2 and other visa interview wait times', label: 'U.S. Department of State – Visa appointment wait times', href: 'https://travel.state.gov/content/travel/en/us-visas/visa-information-resources/wait-times.html', note: 'Waiting time for an interview, not a decision time.' },
      { category: 'Employment and family petitions, green card applications', label: 'USCIS – Check case processing times', href: 'https://egov.uscis.gov/processing-times/' },
      { category: 'Family-based and employment-based green card categories', label: 'U.S. Department of State – Visa Bulletin', href: 'https://travel.state.gov/content/travel/en/legal/visa-law0/visa-bulletin.html', note: 'Shows which priority dates can move forward each month.' },
    ],
  },
  {
    key: 'new-zealand', name: 'New Zealand', lastChecked: '2026-11-05',
    intro: 'Immigration New Zealand publishes wait times for each visa group, updated regularly.',
    sources: [
      { category: 'Student visas', label: 'Immigration NZ – Student visa wait times', href: 'https://www.immigration.govt.nz/study/for-education-providers/data-and-processing-times-for-international-student-visas/student-visa-wait-times/' },
      { category: 'Visitor visas and NZeTA', label: 'Immigration NZ – Visitor visa and NZeTA wait times', href: 'https://www.immigration.govt.nz/process-to-apply/waiting-for-a-visa/processing-a-visa-application/how-long-it-takes-to-process-an-application/visitor-visa-and-nzeta-wait-times/' },
      { category: 'Work visas', label: 'Immigration NZ – Work visa wait times', href: 'https://www.immigration.govt.nz/process-to-apply/waiting-for-a-visa/processing-a-visa-application/how-long-it-takes-to-process-an-application/work-visa-wait-times/' },
      { category: 'AEWV, job check and employer accreditation', label: 'Immigration NZ – Accreditation, job check and AEWV wait times', href: 'https://www.immigration.govt.nz/process-to-apply/waiting-for-a-visa/processing-a-visa-application/how-long-it-takes-to-process-an-application/employer-accreditation-job-check-and-aewv-wait-times/' },
      { category: 'Skilled residence and family resident visas', label: 'Immigration NZ – Resident visa wait times', href: 'https://www.immigration.govt.nz/process-to-apply/waiting-for-a-visa/processing-a-visa-application/how-long-it-takes-to-process-an-application/resident-visa-wait-times/' },
    ],
  },
  {
    key: 'uk', name: 'United Kingdom', lastChecked: '2026-11-05',
    intro: 'UK Visas and Immigration publishes service standards for applications made outside the UK, and offers paid priority services in some locations.',
    sources: [
      { category: 'Student, Skilled Worker, visitor and family visas', label: 'GOV.UK – Visa processing times: applications outside the UK', href: 'https://www.gov.uk/guidance/visa-processing-times-applications-outside-the-uk' },
      { category: 'Current decision waiting times', label: 'GOV.UK – Visa decision waiting times: applications outside the UK', href: 'https://www.gov.uk/guidance/visa-decision-waiting-times-applications-outside-the-uk' },
      { category: 'Priority and super priority services', label: 'GOV.UK – Get a faster decision on your visa', href: 'https://www.gov.uk/faster-decision-visa-settlement/applying-from-outside-the-uk' },
    ],
  },
  {
    key: 'europe', name: 'Europe', lastChecked: '2026-11-05',
    intro: 'Each European country processes its own visas. Schengen short-stay visas are normally decided within 15 calendar days of a complete application, which can be extended in some cases. Long-stay (national) visas depend on the country.',
    sources: [
      { category: 'Schengen short-stay visa rules', label: 'European Commission – Visa policy', href: 'https://home-affairs.ec.europa.eu/policies/schengen-borders-and-visa/visa-policy_en' },
      { category: 'Germany', label: 'German Federal Foreign Office – Visa information', href: 'https://www.auswaertiges-amt.de/en/visa-service' },
      { category: 'France', label: 'France-Visas (official)', href: 'https://france-visas.gouv.fr/' },
      { category: 'Italy', label: 'Visto per l’Italia (official)', href: 'https://vistoperitalia.esteri.it/' },
      { category: 'Spain', label: 'Spanish Ministry of Foreign Affairs – Visas', href: 'https://www.exteriores.gob.es/' },
      { category: 'Portugal', label: 'Portugal – Consular visa portal', href: 'https://vistos.mne.gov.pt/' },
      { category: 'Netherlands', label: 'IND – Immigration and Naturalisation Service', href: 'https://ind.nl/en' },
    ],
  },
];
