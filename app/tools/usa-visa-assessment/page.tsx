import type { Metadata } from 'next';
import UsaAssessment from '@/components/tools/UsaAssessment';
import ToolLayout, { standardDisclaimer } from '@/components/tools/ToolLayout';

export const metadata: Metadata = {
  title: 'USA Visa Eligibility Assessment – F-1, B-1/B-2, H-1B, Green Card',
  description: 'Preliminary U.S. visa assessments for student, visitor, employment, family and employment-based green card routes. No points score.',
  alternates: { canonical: '/tools/usa-visa-assessment' },
};

export default function Page() {
  return (
    <ToolLayout
      crumb='USA Visa Assessments'
      title=<>USA Visa <span className="text-red">Eligibility Assessments</span></>
      text='Five preliminary assessments for student, visitor, employment, family-based and employment-based green card routes. The U.S. has no general points system.'
      steps={['Choose an assessment.', 'Answer each question.', 'See the routes that may be worth discussing.', 'Check the official source and book a consultation.']}
      disclaimer={standardDisclaimer}
      related={[{ href: '/destinations/usa', label: 'USA immigration' }, { href: '/tools/document-checklists', label: 'USA document checklists' }]}
    >
      <UsaAssessment />
    </ToolLayout>
  );
}
