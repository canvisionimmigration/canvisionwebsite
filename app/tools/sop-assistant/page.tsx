import type { Metadata } from 'next';
import SopAssistant from '@/components/tools/SopAssistant';
import ToolLayout from '@/components/tools/ToolLayout';

export const metadata: Metadata = {
  title: 'SOP & Study Plan Assistant – Statement of Purpose Help',
  description: 'Organise and improve your statement of purpose or study plan. Never invents facts. Edit and download your draft.',
  alternates: { canonical: '/tools/sop-assistant' },
};

export default function Page() {
  return (
    <ToolLayout
      crumb='SOP & Study Plan Assistant'
      title=<>SOP &amp; Study Plan <span className="text-red">Assistant</span></>
      text='Organise your statement of purpose or study plan in your own words, improve its grammar and clarity, then edit and download it.'
      steps={['Answer each section in your own words.', 'Build your outline.', 'Edit, and optionally improve grammar and clarity.', 'Download or copy your draft.']}
      disclaimer="This tool gives general guidance only. It is not legal or immigration advice, an eligibility decision or a guarantee of any outcome."
      related={[{ href: '/glossary', label: 'Immigration glossary' }, { href: '/tools', label: 'All tools' }]}
    >
      <SopAssistant />
    </ToolLayout>
  );
}
