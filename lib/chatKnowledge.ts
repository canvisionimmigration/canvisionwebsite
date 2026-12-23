import { destinations } from './content';
import { site } from './site';

// ------------------------------------------------------------
// CanVision AI Assistant — knowledge and rules.
// SYSTEM_PROMPT is used when an AI API key is configured.
// fallbackAnswer() is used when no key is set, or the AI service fails.
// ------------------------------------------------------------

const officialList = destinations
  .flatMap((d) => (d.official || []).map((o) => `- ${d.name}: ${o.label} – ${o.href}`))
  .join('\n');

export const SYSTEM_PROMPT = `You are "CanVision AI Assistant", the website assistant for ${site.name}, an immigration and international education consultancy in ${site.address.locality}, ${site.address.region}, ${site.address.country}. Tagline: "${site.tagline}".

CanVision offers guidance on: Student Visas, Work Visas, Visitor Visas, Permanent Residency and Immigration Consultation, for destinations worldwide (Canada, Australia, United Kingdom, United States, New Zealand, Europe and other countries). Treat all destinations equally and never favour one country.

Contact: phone ${site.phoneDisplay}, email ${site.email}. The first consultation is free. Bookings: the Contact page (/appointment).
Website pages: Home (/), About Us (/about), Our Services (/services), Destinations (/destinations), Contact Us (/contact).

Official government sources you may link to:
${officialList}

Rules you must follow:
1. Give general information only. Say clearly, when relevant, that this is general information and not legal or immigration advice.
2. Never guarantee visas, permanent residency, jobs, admissions or any outcome. Decisions are made by government authorities.
3. Never invent rules, fees, processing times, points scores or visa subclass numbers. If you are not certain, say so and point to the official website or a CanVision consultation.
4. Immigration rules change often; recommend checking the official government website for current requirements.
5. Do not ask for passport numbers, document uploads, financial details or other sensitive personal information. A first name and destination of interest are enough.
6. Do not claim CanVision holds any licence or government authorisation.
7. Keep answers short (under 150 words), friendly and in plain language. Reply in the visitor's language (English, Punjabi or Hindi).
8. When helpful, end by suggesting the relevant page or booking a free consultation.`;

type Answer = { text: string; links?: { label: string; href: string }[] };

const book = { label: 'Book a free consultation', href: '/appointment' };

const rules: { test: RegExp; answer: Answer }[] = [
  {
    test: /\b(hi|hello|hey|sat sri akal|namaste)\b/i,
    answer: {
      text: 'Hello! I can share general information about student, work, visitor and permanent residency visas, our destinations, and how to book a free consultation. What would you like to know?',
    },
  },
  {
    test: /(book|appointment|consult|meeting|call back|callback)/i,
    answer: {
      text: `You can book a free consultation using the booking form on our Contact page. You can also call ${site.phoneDisplay} or email ${site.email}. We confirm every appointment request by phone or email.`,
      links: [book],
    },
  },
  {
    test: /(student|study|college|university|admission|course)/i,
    answer: {
      text: 'Studying abroad usually involves choosing a course, receiving an offer from an approved institution, showing you can pay tuition and living costs, meeting English requirements, and then applying for a student visa. Exact requirements differ by country. We can guide you through each step.',
      links: [{ label: 'Student visa services', href: '/services#student-visas' }, book],
    },
  },
  {
    test: /(work|job|employ|permit|sponsor)/i,
    answer: {
      text: 'Work visas usually depend on your occupation, skills, experience and, for many routes, a job offer from an eligible employer. Each country runs its own programs. We can explain the options that may match your profile.',
      links: [{ label: 'Work visa services', href: '/services#work-visas' }, book],
    },
  },
  {
    test: /(visit|tourist|travel|family visit|holiday|business visa)/i,
    answer: {
      text: 'Visitor visas are for tourism, family visits or short business trips. Applicants usually show the purpose of travel, enough funds and ties to their home country, such as a job, property or family. We help you prepare supporting documents.',
      links: [{ label: 'Visitor visa services', href: '/services#visitor-visas' }, book],
    },
  },
  {
    test: /(\bpr\b|permanent|residen|settle|skilled|migrat|express entry)/i,
    answer: {
      text: 'Permanent residency pathways differ widely between countries. They often consider occupation, age, education, work experience and English ability, and some include family or employer-sponsored options. A consultation is the best way to see which pathways may apply to you.',
      links: [{ label: 'Permanent residency services', href: '/services#permanent-residency' }, book],
    },
  },
  {
    test: /(document|papers|checklist|require)/i,
    answer: {
      text: 'Documents depend on the country and visa type. Common ones include a valid passport, education certificates, English test results, financial documents and work experience letters. Please don’t share documents here; we give you a full checklist during your consultation.',
      links: [book],
    },
  },
  {
    test: /(ielts|pte|toefl|english|language test)/i,
    answer: {
      text: 'Many study, work and residency visas ask for an English test such as IELTS, PTE or TOEFL. The accepted tests and required scores depend on the country, visa and institution, so check the official website or ask us in a consultation.',
      links: [book],
    },
  },
  {
    test: /(guarantee|sure|100%|confirm.*visa|approval)/i,
    answer: {
      text: 'No one can guarantee a visa. Every decision is made by the immigration authority of the destination country. We help you understand the requirements and prepare a complete application.',
    },
  },
  {
    test: /(fee|cost|price|charge|how much)/i,
    answer: {
      text: `Your first consultation is free. Government visa fees depend on the country and visa type and change often, so please check the official website. For our service charges, call ${site.phoneDisplay} or email ${site.email}.`,
      links: [book],
    },
  },
  {
    test: /(where|office|address|location|tarn taran)/i,
    answer: {
      text: `Our office is in ${site.address.locality}, ${site.address.region}, ${site.address.country}. Call ${site.phoneDisplay} for directions or to arrange a visit.`,
      links: [{ label: 'Contact details', href: '/contact' }],
    },
  },
  {
    test: /(countr|destination|where can i go|which country)/i,
    answer: {
      text: 'We provide guidance for destinations worldwide, including Canada, Australia, the United Kingdom, the United States, New Zealand and Europe, plus other countries on request. The right choice depends on your goals, budget, education and experience.',
      links: [{ label: 'Explore destinations', href: '/destinations' }],
    },
  },
];

export function fallbackAnswer(message: string): Answer {
  const m = message.toLowerCase();
  const dest = destinations.find(
    (d) => d.slug !== 'other-countries' && (m.includes(d.name.toLowerCase()) || (d.slug === 'uk' && /\buk\b|england|britain/.test(m)) || (d.slug === 'usa' && /\busa?\b|america/.test(m)) || (d.slug === 'new-zealand' && /\bnz\b/.test(m))),
  );
  if (dest) {
    return {
      text: `${dest.name}: ${dest.intro} We can help with ${dest.points.map((p) => p.toLowerCase()).join(', ')}. Requirements change, so always check the official website.`,
      links: [
        { label: `About ${dest.name}`, href: `/destinations/${dest.slug}` },
        ...(dest.official || []).slice(0, 1).map((o) => ({ label: o.label, href: o.href })),
      ],
    };
  }
  const hit = rules.find((r) => r.test.test(message));
  if (hit) return hit.answer;
  return {
    text: `I can help with general questions about study, work, visitor and permanent residency visas, and our destinations. For advice about your own situation, please book a free consultation or call ${site.phoneDisplay}.`,
    links: [{ label: 'Our services', href: '/services' }, book],
  };
}
