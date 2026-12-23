import type { Metadata } from 'next';
import PathwayFinder from '@/components/tools/PathwayFinder';
import ToolLayout from '@/components/tools/ToolLayout';

export const metadata: Metadata = {
  title: 'Find Your Immigration Pathway – Personalised Starting Points',
  description: 'Answer six questions to see possible immigration pathways and resources for study, work, PR or visits.',
  alternates: { canonical: '/tools/pathway-finder' },
};

export default function Page() {
  return (
    <ToolLayout
      crumb='Find Your Pathway'
      title=<>Find Your <span className="text-red">Immigration Pathway</span></>
      text='Answer six questions to see pathways worth researching and the website resources that can help you next.'
      steps={['Tell us where you are and where you want to go.', 'Add your education, experience, goal and timeline.', 'See possible pathways and resources.', 'Book a consultation for a full review.']}
      disclaimer="This tool gives general guidance only. It is not legal or immigration advice, an eligibility decision or a guarantee of any outcome."
      related={[{ href: '/glossary', label: 'Immigration glossary' }, { href: '/tools', label: 'All tools' }]}
    >
      <PathwayFinder />
    </ToolLayout>
  );
}
