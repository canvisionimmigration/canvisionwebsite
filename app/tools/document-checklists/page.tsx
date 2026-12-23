import type { Metadata } from 'next';
import ChecklistGenerator from '@/components/tools/ChecklistGenerator';
import PageHero from '@/components/PageHero';
import { checklistById, checklistCountries, type CountryKey } from '@/lib/checklists';

export const metadata: Metadata = {
  title: 'Smart Document Checklist – Visa Documents by Country',
  description: 'Generate a personalised visa document checklist for Canada, Australia, the USA, New Zealand, the UK and Europe. Required, conditional, supporting and optional documents.',
  alternates: { canonical: '/tools/document-checklists' },
};

type Props = { searchParams: Promise<{ visa?: string }> };

export default async function ChecklistsPage({ searchParams }: Props) {
  const sp = await searchParams;
  const pre = sp.visa ? checklistById(sp.visa) : undefined;
  return (
    <>
      <PageHero crumb="Document Checklists" title={<>CanVision Smart <span className="text-red">Document Checklist</span></>} text="Choose your country and visa, answer a few questions, and get a checklist grouped into required, conditional, supporting and optional documents." />
      <section className="section bg-mist">
        <div className="container-x">
          <ChecklistGenerator initialCountry={pre?.country as CountryKey | undefined} initialVisa={pre?.id} />
          <p className="mt-8 text-sm text-muted print:hidden">Available for {checklistCountries.map((c) => c.name).join(', ')}. Progress is saved only in your own browser.</p>
        </div>
      </section>
    </>
  );
}
