import type { Metadata } from 'next';
import InterviewPractice from '@/components/tools/InterviewPractice';
import ToolLayout from '@/components/tools/ToolLayout';

export const metadata: Metadata = {
  title: 'Visa Interview Practice Simulator – Student, Visitor & Work',
  description: 'Practise visa interview questions for the USA, Canada, UK, Australia, New Zealand and Europe, with feedback on your answers.',
  alternates: { canonical: '/tools/interview-practice' },
};

export default function Page() {
  return (
    <ToolLayout
      crumb='Visa Interview Practice'
      title=<>Visa Interview <span className="text-red">Practice</span></>
      text='Practise common student, visitor and work visa interview questions by country, and get feedback on clarity and completeness.'
      steps={['Choose a country and interview type.', 'Read the question and type or speak your answer.', 'Get feedback and suggestions.', 'Try the next or a random question.']}
      disclaimer="This tool gives general guidance only. It is not legal or immigration advice, an eligibility decision or a guarantee of any outcome."
      related={[{ href: '/glossary', label: 'Immigration glossary' }, { href: '/tools', label: 'All tools' }]}
    >
      <InterviewPractice />
    </ToolLayout>
  );
}
