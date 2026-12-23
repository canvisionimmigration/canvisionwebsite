import type { Metadata } from 'next';
import FswCalculator from '@/components/tools/FswCalculator';
import ToolLayout, { standardDisclaimer } from '@/components/tools/ToolLayout';
import { meta } from '@/lib/rules/canada-fsw';

export const metadata: Metadata = {
  title: 'Canada FSW 67 Points Calculator – Federal Skilled Worker',
  description: 'Calculate your Federal Skilled Worker selection grid score out of 100 and check the 67-point pass mark. Uses current IRCC rules.',
  alternates: { canonical: '/tools/canada-fsw-calculator' },
};

export default function Page() {
  return (
    <ToolLayout
      crumb='Canada FSW Calculator'
      title=<>Federal Skilled Worker <span className="text-red">67-Point Calculator</span></>
      text='Check your score on the six Federal Skilled Worker selection factors: language, education, experience, age, arranged employment and adaptability.'
      steps={['Enter your first official language results.', 'Choose your education, work experience and age.', 'Tick any adaptability factors that apply.', 'See your score out of 100 and whether you reach 67.']} meta={meta}
      disclaimer={standardDisclaimer}
      related={[{ href: '/tools/canada-crs-calculator', label: 'CRS calculator' }, { href: '/tools/clb-calculator', label: 'CLB calculator' }]}
    >
      <FswCalculator />
    </ToolLayout>
  );
}
