import type { Metadata } from 'next';
import NzCalculator from '@/components/tools/NzCalculator';
import ToolLayout, { standardDisclaimer } from '@/components/tools/ToolLayout';
import { meta } from '@/lib/rules/nz-smc';

export const metadata: Metadata = {
  title: 'New Zealand Skilled Migrant Points Calculator – SMC 6 Points',
  description: 'Calculate your New Zealand Skilled Migrant Category points under the current 6-point system. Qualification, registration, income and NZ work.',
  alternates: { canonical: '/tools/new-zealand-points-calculator' },
};

export default function Page() {
  return (
    <ToolLayout
      crumb='New Zealand Points Calculator'
      title=<>New Zealand <span className="text-red">SMC Points Calculator</span></>
      text='Check the Skilled Migrant Category 6-point system: qualifications, occupational registration or income, plus skilled work in New Zealand.'
      steps={['Confirm your age and job offer.', 'Choose your qualification, registration and income levels.', 'Add your skilled work in New Zealand.', 'See your skilled resident points out of 6.']} meta={meta}
      disclaimer={standardDisclaimer}
      related={[{ href: '/destinations/new-zealand', label: 'New Zealand immigration' }]}
    >
      <NzCalculator />
    </ToolLayout>
  );
}
