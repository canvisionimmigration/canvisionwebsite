import type { Metadata } from 'next';
import Link from 'next/link';
import Icon, { type AnyIcon } from '@/components/Icon';
import PageHero from '@/components/PageHero';
import { addressLine, mailHref, site, telHref } from '@/lib/site';

export const metadata: Metadata = {
  title: 'Privacy Policy',
  description: 'How CanVision Immigration & Consultancy collects, uses, stores and protects personal information from consultation forms, bookings, the AI Assistant and website tools.',
  alternates: { canonical: '/privacy-policy' },
};

// NOTE FOR CANVISION: This policy is written for how this website works.
// Have it reviewed by a legal professional, and keep it in line with India's
// Digital Personal Data Protection Act, 2023 and its rules.
const UPDATED = '5 November 2026';

const glance: { icon: AnyIcon; title: string; text: string }[] = [
  { icon: 'clipboard', title: 'What we collect', text: 'Only what you type into our forms, booking page or AI Assistant.' },
  { icon: 'shield', title: 'Why', text: 'To reply to you, arrange consultations and guide your application.' },
  { icon: 'user', title: 'Who sees it', text: 'Our team, and service providers that run email and hosting for us.' },
  { icon: 'check', title: 'What we never do', text: 'We never sell your data or share it for advertising.' },
];

const data = [
  { source: 'Consultation form', items: 'Name, phone, email, country of interest, service, preferred contact method, your message' },
  { source: 'Appointment booking', items: 'Country, visa category, consultation type, date and time, name, phone, email, requirements, your time zone' },
  { source: 'CanVision AI Assistant', items: 'The questions you type. Do not enter passport numbers, documents or financial details.' },
  { source: 'Calculators, pre-assessment and checklists', items: 'Nothing is sent to us. Answers stay in your browser. Checklist progress is saved only on your device if you click Save.' },
  { source: 'Analytics (only if you accept cookies)', items: 'Pages visited, device and browser type, approximate location, collected by Google Analytics with IP anonymisation' },
];

export default function PrivacyPage() {
  return (
    <>
      <PageHero crumb="Privacy Policy" title={<>Your privacy <span className="text-red">matters to us</span></>} text={`How ${site.name} collects, uses and protects your personal information. Last updated ${UPDATED}.`} />

      <section className="relative z-10 -mt-8">
        <div className="container-x grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {glance.map((g) => (
            <div key={g.title} className="card flex flex-col gap-2 p-5">
              <span className="grid h-11 w-11 place-items-center rounded-xl bg-red text-white"><Icon name={g.icon} className="h-5 w-5" /></span>
              <p className="font-display text-lg font-bold uppercase text-navy">{g.title}</p>
              <p className="text-sm text-muted">{g.text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="section">
        <div className="container-x prose-legal max-w-3xl">
          <p>This Privacy Policy explains how {site.name} (&quot;CanVision&quot;, &quot;we&quot;, &quot;us&quot;), based in {addressLine}, handles personal information collected through this website. It is written to meet the Digital Personal Data Protection Act, 2023 (India).</p>

          <h2>1. Information we collect</h2>
          <div className="not-prose my-4 overflow-x-auto">
            <table className="w-full min-w-[520px] text-left text-sm">
              <thead><tr className="bg-navy text-white"><th className="px-4 py-3">Where</th><th className="px-4 py-3">What</th></tr></thead>
              <tbody>{data.map((d) => <tr key={d.source} className="border-b border-line align-top"><td className="px-4 py-3 font-semibold text-navy">{d.source}</td><td className="px-4 py-3 text-muted">{d.items}</td></tr>)}</tbody>
            </table>
          </div>
          <p>We do not ask for passport copies, identity numbers, bank details or other documents through this website. If you share documents with us during a consultation, we handle them under a separate client agreement.</p>

          <h2>2. How we use your information</h2>
          <ul>
            <li>To respond to your enquiry and arrange and confirm appointments.</li>
            <li>To give you the immigration and study abroad guidance you ask for.</li>
            <li>To answer your questions through the AI Assistant.</li>
            <li>To improve our website, if you have accepted analytics cookies.</li>
          </ul>
          <p>We use your information only with your consent, which you give when you submit a form or use the assistant. You can withdraw consent at any time (see section 7).</p>

          <h2>3. AI Assistant</h2>
          <p>When AI answers are switched on, your questions are processed by our AI service provider (Anthropic) to create a reply. We send only the conversation text, not your name or contact details. Answers are general information, not legal or immigration advice.</p>

          <h2>4. Who we share information with</h2>
          <ul>
            <li><strong>Service providers</strong> that host this website and deliver our email, only so they can provide that service.</li>
            <li><strong>Authorities</strong>, only where the law requires it.</li>
          </ul>
          <p>We never sell your personal information and never share it for advertising. We do not send your information to any government or institution without your instruction.</p>

          <h2>5. How long we keep it</h2>
          <p>We keep enquiry and booking details for as long as we need them to respond to you and provide our services, and then delete them, unless the law requires us to keep them longer.</p>

          <h2>6. Security</h2>
          <p>This website uses HTTPS encryption. Form submissions go directly to our business email inbox, and access is limited to our team. No method of transmission is completely secure, so please do not send sensitive documents through website forms.</p>

          <h2>7. Your rights</h2>
          <p>You can ask us to:</p>
          <ul>
            <li>Tell you what personal information we hold about you.</li>
            <li>Correct or update your information.</li>
            <li>Delete your information.</li>
            <li>Withdraw your consent.</li>
            <li>Nominate another person to exercise these rights on your behalf.</li>
          </ul>
          <p>To make a request or raise a complaint, contact us using the details below. We will respond as soon as possible. If you are not satisfied, you may contact the Data Protection Board of India.</p>

          <h2>8. Cookies</h2>
          <p>This website stores only what it needs to work, such as your cookie choice and any checklist progress you choose to save. Google Analytics cookies are used only if you click &quot;Accept&quot; in the cookie banner. To change your choice, clear this website&apos;s data in your browser.</p>

          <h2>9. Children</h2>
          <p>Students under 18 should use our forms with a parent or guardian.</p>

          <h2>10. Changes to this policy</h2>
          <p>We may update this policy. The date at the top shows when it last changed.</p>
        </div>

        <div className="container-x mt-12 max-w-3xl">
          <div className="flex flex-col gap-4 rounded-3xl bg-navy p-7 text-white sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="font-display text-2xl font-bold uppercase">Privacy questions or requests</p>
              <p className="mt-1 text-sm text-white/75">Contact our team at our Tarn Taran office.</p>
            </div>
            <div className="flex flex-col gap-1 text-sm">
              <a href={mailHref} className="font-semibold underline">{site.email}</a>
              <a href={telHref} className="font-semibold underline">{site.phoneDisplay}</a>
            </div>
          </div>
          <p className="mt-6 text-sm text-muted">See also our <Link href="/terms" className="text-red-700 underline">Terms &amp; Conditions</Link>.</p>
        </div>
      </section>
    </>
  );
}
