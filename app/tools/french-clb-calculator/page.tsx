import type { Metadata } from 'next';
import ClbConverter from '@/components/tools/ClbConverter';
import ToolLayout, { standardDisclaimer } from '@/components/tools/ToolLayout';
import { meta } from '@/lib/rules/clb';

export const metadata: Metadata = {
  title: 'French CLB Calculator – TEF Canada & TCF Canada to NCLC',
  description: 'Convert TEF Canada and TCF Canada scores to NCLC (CLB-equivalent) levels using official IRCC conversion tables.',
  alternates: { canonical: '/tools/french-clb-calculator' },
};

export default function Page() {
  return (
    <ToolLayout
      crumb='French CLB Calculator'
      title=<>French to CLB Calculator – <span className="text-red">TEF &amp; TCF Canada</span></>
      text='Convert TEF Canada and TCF Canada results into NCLC levels, the French equivalent of the Canadian Language Benchmarks.'
      steps={['Choose TEF Canada or TCF Canada.', 'Enter your four skill scores.', 'See the NCLC level for each skill.', 'Check the official conversion table below.']} meta={meta}
      disclaimer={standardDisclaimer}
      related={[{ href: '/tools/clb-calculator', label: 'English CLB calculator' }, { href: '/tools/canada-crs-calculator', label: 'CRS calculator' }]}
    >
      <ClbConverter testsToShow={['tef', 'tcf']} />
    </ToolLayout>
  );
}
