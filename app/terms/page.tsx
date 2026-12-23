import type { Metadata } from 'next';
import Link from 'next/link';
import PageHero from '@/components/PageHero';
import { addressLine, mailHref, site } from '@/lib/site';

export const metadata: Metadata = {
  title: 'Terms & Conditions',
  description: 'Terms and conditions for using the CanVision Immigration & Consultancy website, online tools and consultation services.',
  alternates: { canonical: '/terms' },
};

// NOTE FOR CANVISION: General terms for this website and your consultation
// service. Add your fee and refund policy in section 6, and have the full
// text reviewed by a legal professional before launch.
const UPDATED = '5 November 2026';

const clauses: { id: string; title: string; body: React.ReactNode }[] = [
  { id: 'about', title: 'About us and these terms', body: <><p>This website is run by {site.name}, {addressLine}. By using the website, its tools or our consultation services, you agree to these terms. If you do not agree, please do not use them.</p></> },
  { id: 'guidance', title: 'Our service is guidance', body: <><p>We provide information and guidance about study, work, visitor, residence and other immigration options. We are not a government body. Unless we confirm otherwise in writing, we do not act as a licensed lawyer or as an authorised immigration representative of any foreign government.</p><p>General information on this website does not replace official immigration advice for your situation.</p></> },
  { id: 'no-guarantee', title: 'No guarantee of any outcome', body: <><p>Visa, permit, residence and citizenship decisions are made only by the relevant government authorities. Admissions are decided by institutions, and job offers by employers. We do not and cannot guarantee:</p><ul><li>approval of any visa, permit or application</li><li>permanent residency or citizenship</li><li>university or college admission</li><li>employment or a job offer</li><li>any processing time</li></ul></> },
  { id: 'client', title: 'Your responsibilities', body: <><ul><li>Give us complete, true and current information.</li><li>Provide genuine documents only. We will not prepare or submit false or altered documents, and we will stop working with anyone who asks us to.</li><li>Tell us promptly about any change in your circumstances.</li><li>Check and sign every application yourself. You are responsible for the content of applications made in your name.</li><li>Meet deadlines given by authorities, institutions and us.</li></ul></> },
  { id: 'appointments', title: 'Appointments', body: <><p>Booking online sends a request. An appointment is confirmed only when our team contacts you to confirm it. Please tell us as early as possible if you need to reschedule or cancel. Online consultations take place by phone or video call.</p></> },
  { id: 'fees', title: 'Fees and refunds', body: <><p>Your first consultation is free. Any fees for further services, and our refund policy, are set out in writing before you agree to them. Government fees, test fees, biometrics, medical exams, translations and courier costs are paid separately and are not refundable by us.</p></> },
  { id: 'tools', title: 'Online tools and the AI Assistant', body: <><p>Our calculators, pre-assessments, document checklists and the CanVision AI Assistant give automated estimates and general information based on published rules at the date shown. They are not official assessments or legal advice, may not cover your circumstances, and may become out of date when rules change. Always confirm with the official government source or in a consultation.</p></> },
  { id: 'third-party', title: 'Other websites', body: <><p>We link to government and other websites for your convenience. We are not responsible for their content, availability or changes.</p></> },
  { id: 'ip', title: 'Our content and brand', body: <><p>The CanVision name, logo, website design and content belong to {site.name}. You may not copy or reuse them for commercial purposes without our written permission.</p></> },
  { id: 'liability', title: 'Limitation of liability', body: <><p>To the extent permitted by law, we are not liable for losses caused by decisions of authorities, institutions or employers, by information you provided, or by reliance on general website information or automated tools.</p></> },
  { id: 'privacy', title: 'Privacy', body: <><p>How we handle personal information is explained in our <Link href="/privacy-policy">Privacy Policy</Link>.</p></> },
  { id: 'law', title: 'Governing law', body: <><p>These terms are governed by the laws of India. Courts in Punjab have jurisdiction over any dispute.</p></> },
  { id: 'changes', title: 'Changes to these terms', body: <><p>We may update these terms. The date at the top shows the latest version. Questions? Email <a href={mailHref}>{site.email}</a>.</p></> },
];

export default function TermsPage() {
  return (
    <>
      <PageHero crumb="Terms & Conditions" title={<>Terms &amp; <span className="text-red">Conditions</span></>} text={`The terms for using our website, online tools and consultation services. Last updated ${UPDATED}.`} />
      <section className="section">
        <div className="container-x grid items-start gap-10 lg:grid-cols-[260px_1fr]">
          <nav aria-label="Contents" className="card p-5 lg:sticky lg:top-36">
            <p className="font-display text-lg font-bold uppercase text-navy">Contents</p>
            <ol className="mt-3 grid gap-1.5 text-sm">
              {clauses.map((c, i) => (
                <li key={c.id}><a href={`#${c.id}`} className="flex gap-2 text-muted hover:text-red"><span className="w-5 shrink-0 font-semibold tabular-nums text-navy">{i + 1}.</span>{c.title}</a></li>
              ))}
            </ol>
          </nav>
          <div className="min-w-0 max-w-3xl">
            <div className="mb-8 rounded-2xl border-l-4 border-red bg-mist p-5 text-ink">
              <p className="font-semibold text-navy">In short</p>
              <p className="mt-1 text-sm">We give honest guidance and careful preparation support. Only governments decide visas, so we never promise outcomes. You give us true information and genuine documents.</p>
            </div>
            <div className="grid gap-4">
              {clauses.map((c, i) => (
                <article key={c.id} id={c.id} className="prose-legal scroll-mt-36 rounded-2xl border border-line p-6">
                  <h2 className="!mt-0 flex items-baseline gap-3"><span className="font-display text-red tabular-nums">{String(i + 1).padStart(2, '0')}</span>{c.title}</h2>
                  {c.body}
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
