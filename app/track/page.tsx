import type { Metadata } from 'next';
import CaseTracker from '@/components/CaseTracker';
import Icon from '@/components/Icon';
import PageHero from '@/components/PageHero';

export const metadata: Metadata = {
  title: 'Track Your Case – CanVision Client Case Tracker',
  description: 'CanVision clients can check where their file is with us using their case number and the last 4 digits of their phone number.',
  alternates: { canonical: '/track' },
};

export default function TrackPage() {
  return (
    <>
      <PageHero crumb="Track Your Case" title={<>Track Your <span className="text-red">Case</span></>} text="Already a CanVision client? Enter your case number to see where your file is with our team, and what you need to do next." />
      <section className="section bg-mist">
        <div className="container-x grid gap-8">
          <CaseTracker />
          <div className="grid gap-4 md:grid-cols-3">
            {[
              { icon: 'shield', title: 'Private by design', text: 'Your case number and phone digits must both match. We show only your first name and case progress.' },
              { icon: 'calendar', title: 'Updated by our team', text: 'We update your file as it moves forward. The date shows when it last changed.' },
              { icon: 'compass', title: 'No case number?', text: 'Case numbers are given when you become a client. Contact us if you have lost yours.' },
            ].map((c) => (
              <div key={c.title} className="card flex gap-4 p-5">
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-navy text-white"><Icon name={c.icon as 'shield'} className="h-5 w-5" /></span>
                <div><p className="font-display text-lg font-bold uppercase text-navy">{c.title}</p><p className="text-sm text-muted">{c.text}</p></div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
