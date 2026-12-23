import type { Metadata } from 'next';
import PnpAssessment from '@/components/tools/PnpAssessment';
import ToolLayout, { standardDisclaimer } from '@/components/tools/ToolLayout';

export const metadata: Metadata = {
  title: 'Canada PNP Assessment – Provincial Nominee Program Guide',
  description: 'Preliminary Provincial Nominee Program assessment. See which PNP stream types may suit your education, occupation, language and job offer.',
  alternates: { canonical: '/tools/canada-pnp-assessment' },
};

export default function Page() {
  return (
    <ToolLayout
      crumb='Canada PNP Assessment'
      title=<>Canada <span className="text-red">PNP Assessment</span></>
      text='A preliminary look at which Provincial Nominee Program stream types may suit your profile. Each province sets its own rules, so this tool gives guidance, not a score.'
      steps={['Choose a province and describe your profile.', 'Tell us about any job offer, study or family in the province.', 'See the stream types worth researching.', 'Check the official provincial program and book a consultation.']}
      disclaimer={standardDisclaimer}
      related={[{ href: '/tools/canada-crs-calculator', label: 'CRS calculator' }, { href: '/destinations/canada', label: 'Canada immigration' }]}
    >
      <PnpAssessment />
    </ToolLayout>
  );
}
