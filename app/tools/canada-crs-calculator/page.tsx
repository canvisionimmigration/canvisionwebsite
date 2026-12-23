import type { Metadata } from 'next';
import CrsCalculator from '@/components/tools/CrsCalculator';
import ToolLayout, { standardDisclaimer } from '@/components/tools/ToolLayout';
import { meta } from '@/lib/rules/canada-crs';

export const metadata: Metadata = {
  title: 'Canada CRS Calculator 2026 – Express Entry Score',
  description: 'Free Express Entry CRS calculator using the IRCC grid effective 3 November 2026, with high-wage occupation and job offer points. Detailed breakdown.',
  alternates: { canonical: '/tools/canada-crs-calculator' },
};

export default function Page() {
  return (
    <ToolLayout
      crumb='Canada CRS Calculator'
      title=<>Express Entry <span className="text-red">CRS Calculator</span></>
      text='Estimate your Comprehensive Ranking System score with the grid IRCC introduced on 3 November 2026, including the new high-wage occupation points.'
      steps={['Enter your age, marital status and education.', 'Add your language test scores. They are converted to CLB using IRCC charts.', 'Add Canadian and foreign work experience, and any job offer.', 'Review your score and the breakdown by category.']} meta={meta}
      disclaimer={standardDisclaimer}
      related={[{ href: '/tools/canada-fsw-calculator', label: 'FSW 67-point calculator' }, { href: '/tools/clb-calculator', label: 'CLB calculator' }, { href: '/tools/document-checklists', label: 'Express Entry document checklist' }]}
    >
      <CrsCalculator />
    </ToolLayout>
  );
}
