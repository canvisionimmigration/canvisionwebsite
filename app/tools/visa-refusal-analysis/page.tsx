import type { Metadata } from 'next';
import RefusalAnalysis from '@/components/tools/RefusalAnalysis';
import ToolLayout from '@/components/tools/ToolLayout';

export const metadata: Metadata = {
  title: 'Visa Refusal Analysis – Understand Your Refusal',
  description: 'Free preliminary visa refusal analysis. Understand common refusal reasons and possible next steps before reapplying.',
  alternates: { canonical: '/tools/visa-refusal-analysis' },
};

export default function Page() {
  return (
    <ToolLayout
      crumb='Visa Refusal Analysis'
      title=<>Visa Refusal <span className="text-red">Analysis</span></>
      text='Understand the reasons in your refusal letter and what to think about before reapplying. A private, preliminary summary.'
      steps={['Choose the country, visa type and when you were refused.', 'Tick the reasons given in your refusal letter.', 'Note what has changed since.', 'Read your summary and book a refusal review.']}
      disclaimer="This tool gives general guidance only. It is not legal or immigration advice, an eligibility decision or a guarantee of any outcome."
      related={[{ href: '/glossary', label: 'Immigration glossary' }, { href: '/tools', label: 'All tools' }]}
    >
      <RefusalAnalysis />
    </ToolLayout>
  );
}
