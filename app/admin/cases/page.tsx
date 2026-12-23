import type { Metadata } from 'next';
import CaseManager from '@/components/CaseManager';

export const metadata: Metadata = {
  title: 'Case Manager – Staff',
  robots: { index: false, follow: false },
};

export default function CaseManagerPage() {
  return (
    <section className="section bg-mist pt-32 md:pt-36">
      <div className="container-x grid gap-6">
        <div>
          <span className="eyebrow">CanVision staff</span>
          <h1 className="h-section mt-2">Case Manager</h1>
          <p className="mt-2 max-w-2xl text-muted">Update each client’s stage, next step and message. Changes appear immediately on the client’s Track Your Case page.</p>
        </div>
        <CaseManager />
      </div>
    </section>
  );
}
