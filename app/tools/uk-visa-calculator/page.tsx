import type { Metadata } from 'next';
import UkCalculator from '@/components/tools/UkCalculator';
import ToolLayout, { standardDisclaimer } from '@/components/tools/ToolLayout';
import { meta } from '@/lib/rules/uk-skilled-worker';

export const metadata: Metadata = {
  title: 'UK Skilled Worker Visa Points Calculator 2026',
  description: 'Check UK Skilled Worker visa eligibility: 70 points, £41,700 general salary threshold, RQF 6 skill level and B2 English.',
  alternates: { canonical: '/tools/uk-visa-calculator' },
};

export default function Page() {
  return (
    <ToolLayout
      crumb='UK Skilled Worker Calculator'
      title=<>UK Skilled Worker <span className="text-red">Eligibility Calculator</span></>
      text='Check the 70 points needed for a Skilled Worker visa: sponsorship, skill level, English and salary, using current Home Office thresholds.'
      steps={['Confirm your job offer and its skill level.', 'Confirm your English level.', 'Enter the salary and the going rate for your occupation.', 'See your points and any eligibility issues.']} meta={meta}
      disclaimer={standardDisclaimer}
      related={[{ href: '/destinations/uk', label: 'UK immigration' }, { href: '/tools/document-checklists', label: 'UK Skilled Worker checklist' }]}
    >
      <UkCalculator />
    </ToolLayout>
  );
}
