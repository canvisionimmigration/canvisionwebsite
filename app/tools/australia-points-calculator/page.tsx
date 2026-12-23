import type { Metadata } from 'next';
import AuCalculator from '@/components/tools/AuCalculator';
import ToolLayout, { standardDisclaimer } from '@/components/tools/ToolLayout';
import { meta } from '@/lib/rules/australia-points';

export const metadata: Metadata = {
  title: 'Australia PR Points Calculator – Subclass 189, 190, 491',
  description: 'Free Australian skilled migration points calculator for subclasses 189, 190 and 491. Category breakdown and 65-point threshold.',
  alternates: { canonical: '/tools/australia-points-calculator' },
};

export default function Page() {
  return (
    <ToolLayout
      crumb='Australia Points Calculator'
      title=<>Australia Skilled <span className="text-red">Points Calculator</span></>
      text='Estimate your points for the Skilled Independent (189), Skilled Nominated (190) and Skilled Work Regional (491) visas using the current points table.'
      steps={['Choose the visa subclass.', 'Enter your age and English level.', 'Add skilled employment and qualifications.', 'Add other factors such as partner skills, then review your points.']} meta={meta}
      disclaimer={standardDisclaimer}
      related={[{ href: '/destinations/australia', label: 'Australia immigration' }, { href: '/tools/document-checklists', label: 'Australia skilled visa checklist' }]}
    >
      <AuCalculator />
    </ToolLayout>
  );
}
