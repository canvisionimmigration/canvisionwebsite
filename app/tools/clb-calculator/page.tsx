import type { Metadata } from 'next';
import ClbConverter from '@/components/tools/ClbConverter';
import ToolLayout, { standardDisclaimer } from '@/components/tools/ToolLayout';
import { meta } from '@/lib/rules/clb';

export const metadata: Metadata = {
  title: 'CLB Calculator – IELTS General & PTE Core to CLB',
  description: 'Convert IELTS General Training, PTE Core and CELPIP scores into Canadian Language Benchmark (CLB) levels with official IRCC tables.',
  alternates: { canonical: '/tools/clb-calculator' },
};

export default function Page() {
  return (
    <ToolLayout
      crumb='CLB Calculator'
      title=<>Canadian Language Benchmark <span className="text-red">(CLB) Calculator</span></>
      text='Convert IELTS General Training, PTE Core and CELPIP-General scores into CLB levels, skill by skill, using the official IRCC tables.'
      steps={['Choose your test.', 'Enter your four skill scores.', 'See the CLB level for each skill.', 'Check the full conversion table below.']} meta={meta}
      disclaimer={standardDisclaimer}
      related={[{ href: '/tools/french-clb-calculator', label: 'French NCLC calculator' }, { href: '/tools/canada-crs-calculator', label: 'CRS calculator' }]}
    >
      <ClbConverter testsToShow={['ielts', 'pte', 'celpip']} />
    </ToolLayout>
  );
}
