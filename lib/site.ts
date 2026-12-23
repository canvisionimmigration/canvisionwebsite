// ============================================================
// SITE SETTINGS — change business details here.
// Every page reads from this file.
// ============================================================

export const site = {
  name: 'CanVision Immigration & Consultancy',
  shortName: 'CanVision',
  tagline: 'Your Future. Our Guidance.',
  slogan: 'One Consultancy. Worldwide Opportunities.',
  description:
    'Your trusted partner for international education, work, travel and immigration guidance.',
  url: (process.env.NEXT_PUBLIC_SITE_URL || 'https://www.canvisionimmigration.com').replace(/\/$/, ''),

  phoneDisplay: '778-258-1111',
  // Full international number for click-to-call and WhatsApp links.
  // CHECK THE COUNTRY CODE: 778 is a Canadian (British Columbia) area code, so +1 is used.
  // If this is an Indian mobile number, replace it, e.g. '+91XXXXXXXXXX'.
  phoneE164: '+17782581111',

  email: 'canvisionimmigration@gmail.com',

  address: {
    locality: 'Tarn Taran',
    region: 'Punjab',
    country: 'India',
    countryCode: 'IN',
    // Add the exact street address when ready. The map appears on the
    // Contact page only after this is filled in.
    street: '',
    postalCode: '',
  },

  // Shown on the Contact page. Leave empty to hide.
  hours: [] as { days: string; time: string }[],
  // Example: [{ days: 'Monday – Saturday', time: '10:00 am – 6:00 pm' }]

  // Airplane that follows the mouse on desktop (turns off automatically for reduced motion).
  cursorPlane: true,

  // Turn on ONLY if the phone number above is registered on WhatsApp.
  whatsappEnabled: false,

  // Licence / registration statement. Leave blank unless confirmed with documents.
  licenceText: '',

  // Social media profile links. Empty links are shown as "coming soon".
  social: {
    facebook: '',
    instagram: '',
    youtube: '',
    linkedin: '',
  },
};

export const nav = [
  { href: '/', label: 'Home' },
  { href: '/about', label: 'About Us' },
  { href: '/services', label: 'Our Services' },
  { href: '/destinations', label: 'Destinations' },
  { href: '/tools', label: 'Tools' },
  { href: '/contact', label: 'Contact Us' },
];

// Dropdown menus in the header
export const destinationMenu = [
  { href: '/destinations/canada', label: 'Canada' },
  { href: '/destinations/australia', label: 'Australia' },
  { href: '/destinations/usa', label: 'United States' },
  { href: '/destinations/new-zealand', label: 'New Zealand' },
  { href: '/destinations/uk', label: 'United Kingdom' },
  { href: '/destinations/europe', label: 'Europe' },
  { href: '/destinations', label: 'All destinations' },
];
export const toolsMenu = [
  { href: '/tools/canada-crs-calculator', label: 'Canada CRS Calculator' },
  { href: '/tools/canada-fsw-calculator', label: 'Canada FSW 67 Points' },
  { href: '/tools/australia-points-calculator', label: 'Australia Points' },
  { href: '/tools/new-zealand-points-calculator', label: 'New Zealand SMC Points' },
  { href: '/tools/uk-visa-calculator', label: 'UK Skilled Worker' },
  { href: '/tools/clb-calculator', label: 'CLB Calculator' },
  { href: '/tools/document-checklists', label: 'Document Checklists' },
  { href: '/tools/processing-times', label: 'Processing Times' },
  { href: '/tools/pathway-finder', label: 'Find Your Pathway' },
  { href: '/tools/interview-practice', label: 'Interview Practice' },
  { href: '/glossary', label: 'Immigration Glossary' },
  { href: '/tools', label: 'All tools' },
];

export const moreMenu = [
  { href: '/track', label: 'Track Your Case' },
  { href: '/appointment', label: 'Book an Appointment' },
  { href: '/tools/pathway-finder', label: 'Find Your Pathway' },
  { href: '/tools/document-checklists', label: 'Document Checklists' },
  { href: '/tools/processing-times', label: 'Processing Times' },
  { href: '/glossary', label: 'Immigration Glossary' },
  { href: '/privacy-policy', label: 'Privacy Policy' },
  { href: '/terms', label: 'Terms & Conditions' },
];

// Appointment time slots offered in the booking form (office local time).
export const appointmentSlots = [
  '10:00 am', '11:00 am', '12:00 pm', '2:00 pm', '3:00 pm', '4:00 pm', '5:00 pm',
];
// Office time zone used for all slots (India has no daylight saving).
export const officeTimeZone = { label: 'India Standard Time (IST)', iana: 'Asia/Kolkata', utcOffsetMinutes: 330 };
// Days the office does not take appointments (0 = Sunday … 6 = Saturday)
export const closedWeekdays = [0];

// ============================================================
// TESTIMONIALS — add GENUINE client reviews only, with their permission.
// While this list is empty, the live website hides the section.
// (During local development a clearly-labelled sample is shown.)
// ============================================================
export const testimonials: { name: string; detail: string; quote: string }[] = [
  // { name: 'Client name', detail: 'Student visa client', quote: 'Their own words.' },
];

export const telHref = `tel:${site.phoneE164}`;
export const mailHref = `mailto:${site.email}`;
export const waHref = (text = '') =>
  `https://wa.me/${site.phoneE164.replace(/\D/g, '')}${text ? `?text=${encodeURIComponent(text)}` : ''}`;
export const addressLine = [site.address.street, site.address.locality, site.address.region, site.address.postalCode, site.address.country]
  .filter(Boolean)
  .join(', ');
