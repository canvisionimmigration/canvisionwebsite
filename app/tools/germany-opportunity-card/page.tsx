import type { Metadata } from 'next';
import DeCalculator from '@/components/tools/DeCalculator';
import ToolLayout, { standardDisclaimer } from '@/components/tools/ToolLayout';
import { meta } from '@/lib/rules/germany-opportunity-card';

export const metadata: Metadata = {
  title: 'Germany Opportunity Card Points Calculator – Chancenkarte',
  description: 'Calculate your Germany Opportunity Card (Chancenkarte) points: recognition, experience, German, English, age and ties to Germany.',
  alternates: { canonical: '/tools/germany-opportunity-card' },
};

export default function Page() {
  return (
    <ToolLayout
      crumb='Germany Opportunity Card'
      title=<>Germany Opportunity Card <span className="text-red">Points Calculator</span></>
      text='Check the Chancenkarte points system for job seekers in Germany. You need at least 6 points and the basic requirements.'
      steps={['Confirm the basic qualification and language requirements.', 'Add recognition, experience and language points.', 'Add age and other points.', 'See your total against the 6-point minimum.']} meta={meta}
      disclaimer={standardDisclaimer}
      related={[{ href: '/destinations/europe', label: 'Europe immigration' }]}
    >
      <DeCalculator />
    </ToolLayout>
  );
}
