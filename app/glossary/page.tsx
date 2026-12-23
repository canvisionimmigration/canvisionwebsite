import type { Metadata } from 'next';
import CTABand from '@/components/CTABand';
import GlossarySearch from '@/components/GlossarySearch';
import PageHero from '@/components/PageHero';

export const metadata: Metadata = {
  title: 'Immigration Glossary – CRS, CLB, LMIA, PNP, ECA and More',
  description: 'Plain-English explanations of immigration terms such as CRS, CLB, NCLC, LMIA, PNP, ECA, GIC, SOP, biometrics, BOWP, PR and Invitation to Apply.',
  alternates: { canonical: '/glossary' },
};

export default function GlossaryPage() {
  return (
    <>
      <PageHero crumb="Immigration Glossary" title={<>Immigration <span className="text-red">Glossary</span></>} text="Immigration has a lot of abbreviations. Search any term for a simple explanation." />
      <section className="section bg-mist"><div className="container-x"><GlossarySearch /></div></section>
      <CTABand title="Still have questions? Talk to our team" />
    </>
  );
}
