'use client';

import Link from 'next/link';
import { useState } from 'react';
import { countryOptions } from '@/lib/validation';
import Icon from './Icon';

// A simple, preliminary self-check. It runs entirely in the browser:
// nothing is sent or stored. It is NOT an official eligibility decision.

const questions = [
  { key: 'country', label: 'Which country are you interested in?', options: [...countryOptions, 'Not sure yet'] },
  { key: 'age', label: 'What is your age range?', options: ['Under 18', '18–24', '25–32', '33–39', '40–44', '45 or older'] },
  { key: 'education', label: 'What is your highest education?', options: ['Secondary school (10th)', 'Senior secondary (12th)', 'Diploma', "Bachelor's degree", "Master's degree or higher"] },
  { key: 'experience', label: 'How many years of work experience do you have?', options: ['None', 'Less than 1 year', '1–2 years', '3–5 years', 'More than 5 years'] },
  { key: 'purpose', label: 'What is your purpose of travel?', options: ['Study', 'Work', 'Visit / tourism', 'Visit family', 'Permanent residency'] },
  { key: 'english', label: 'What is your English language level?', options: ['Not taken a test yet', 'Basic', 'Intermediate', 'Advanced (test taken)', 'Native / fluent'] },
] as const;

type Key = (typeof questions)[number]['key'];
type Answers = Partial<Record<Key, string>>;
type Note = { tone: 'good' | 'check'; text: string };

function assess(a: Answers) {
  const notes: Note[] = [];
  const purpose = a.purpose || '';
  const service =
    purpose === 'Study' ? 'Student Visa' :
    purpose === 'Work' ? 'Work Visa' :
    purpose === 'Permanent residency' ? 'Permanent Residency' :
    purpose.startsWith('Visit') ? 'Visitor Visa' : 'Immigration Consultation';

  if (purpose === 'Study') {
    notes.push({ tone: 'good', text: `With ${a.education?.toLowerCase()} you can explore courses at the next level of study.` });
    if (a.age === 'Under 18') notes.push({ tone: 'check', text: 'Applicants under 18 usually need extra guardian and welfare arrangements.' });
  }
  if (purpose === 'Work' || purpose === 'Permanent residency') {
    if (a.experience === 'None' || a.experience === 'Less than 1 year')
      notes.push({ tone: 'check', text: 'Many work and skilled routes look for relevant work experience or a job offer. Study first can be an option to discuss.' });
    else notes.push({ tone: 'good', text: `Your ${a.experience?.toLowerCase()} of experience is an important part of most work and skilled profiles.` });
    if (a.education === 'Secondary school (10th)' || a.education === 'Senior secondary (12th)')
      notes.push({ tone: 'check', text: 'Some skilled pathways need a recognised qualification or skills assessment in your occupation.' });
  }
  if (purpose === 'Permanent residency') {
    if (a.age === '40–44' || a.age === '45 or older')
      notes.push({ tone: 'check', text: 'Age can affect points-based programs in several countries. Other pathways, such as employer or family routes, may still be worth exploring.' });
    else if (a.age && a.age !== 'Under 18') notes.push({ tone: 'good', text: 'Your age range is generally considered favourably in many points-based programs.' });
  }
  if (purpose.startsWith('Visit')) {
    notes.push({ tone: 'check', text: 'Visitor applications usually need proof of funds, the purpose of your trip and ties to your home country, such as a job, studies or property.' });
    if (purpose === 'Visit family') notes.push({ tone: 'good', text: 'An invitation letter and proof of relationship from your family member can support your application.' });
  }
  if (purpose !== '' && !purpose.startsWith('Visit')) {
    if (a.english === 'Not taken a test yet' || a.english === 'Basic')
      notes.push({ tone: 'check', text: 'Most study, work and residency programs ask for an English test such as IELTS, PTE or TOEFL. Preparing for one is a useful next step.' });
    else notes.push({ tone: 'good', text: 'Your English level is a strength. Check the exact score your program or visa needs.' });
  }
  if (a.country === 'Not sure yet' || a.country === 'Other Countries')
    notes.push({ tone: 'check', text: 'Choosing the right country depends on your goals, budget and profile. We can compare options with you.' });

  return { service, notes };
}

export default function EligibilityCheck() {
  const [answers, setAnswers] = useState<Answers>({});
  const [step, setStep] = useState(0);
  const [done, setDone] = useState(false);

  const q = questions[step];
  const progress = Math.round(((done ? questions.length : step) / questions.length) * 100);

  function choose(value: string) {
    const next = { ...answers, [q.key]: value };
    setAnswers(next);
    if (step < questions.length - 1) setStep(step + 1);
    else setDone(true);
  }

  function restart() {
    setAnswers({});
    setStep(0);
    setDone(false);
  }

  const result = done ? assess(answers) : null;
  const contactCountry = answers.country && answers.country !== 'Not sure yet' ? answers.country : '';

  return (
    <div className="card overflow-hidden">
      <div className="flex items-center justify-between gap-4 bg-navy px-6 py-4 text-white">
        <p className="font-display text-lg font-bold uppercase tracking-wide">Visa Pre-Assessment</p>
        <p className="text-sm tabular-nums text-white/70">{done ? 'Complete' : `Question ${step + 1} of ${questions.length}`}</p>
      </div>
      <div className="h-1.5 bg-mist" aria-hidden="true"><div className="h-full bg-red transition-all" style={{ width: `${progress}%` }} /></div>

      <div className="p-6 md:p-8">
        {!done && (
          <fieldset>
            <legend className="font-display text-2xl font-bold uppercase text-navy md:text-3xl">{q.label}</legend>
            <div className="mt-6 grid gap-3 sm:grid-cols-2">
              {q.options.map((o) => (
                <button
                  key={o}
                  type="button"
                  onClick={() => choose(o)}
                  aria-pressed={answers[q.key] === o}
                  className={`flex items-center justify-between gap-3 rounded-xl border px-5 py-4 text-left font-semibold transition hover:border-navy hover:bg-white ${answers[q.key] === o ? 'border-navy bg-white text-navy' : 'border-line bg-mist text-ink'}`}
                >
                  {o}
                  <Icon name="arrow" className="h-4 w-4 text-red" />
                </button>
              ))}
            </div>
            {step > 0 && (
              <button type="button" onClick={() => setStep(step - 1)} className="mt-6 font-semibold text-navy underline">Back</button>
            )}
          </fieldset>
        )}

        {result && (
          <div className="flex flex-col gap-6" aria-live="polite">
            <div>
              <p className="eyebrow">Your preliminary result</p>
              <h3 className="mt-2 font-display text-3xl font-bold uppercase text-navy">Suggested starting point: {result.service}</h3>
              <p className="mt-2 text-muted">
                Destination: <strong className="text-ink">{answers.country}</strong> · Purpose: <strong className="text-ink">{answers.purpose}</strong>
              </p>
            </div>
            <ul className="grid gap-3">
              {result.notes.map((n, i) => (
                <li key={i} className="flex gap-3 rounded-xl bg-mist p-4">
                  <span className={`mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full text-white ${n.tone === 'good' ? 'bg-[#1f8a4c]' : 'bg-[#c27c0e]'}`}>
                    <Icon name={n.tone === 'good' ? 'check' : 'compass'} className="h-3.5 w-3.5" strokeWidth={2.6} />
                  </span>
                  <span><span className="sr-only">{n.tone === 'good' ? 'Strength: ' : 'To check: '}</span>{n.text}</span>
                </li>
              ))}
            </ul>
            <p className="rounded-xl border border-line p-4 text-sm text-muted">
              <strong className="text-navy">This is not an official eligibility determination or a guarantee.</strong> It is a general guide based on six answers. Real eligibility depends on the specific country, visa category and your full circumstances, and is decided only by the relevant government authority.
            </p>
            <div className="flex flex-wrap gap-3">
              <Link
                href={`/contact?service=${encodeURIComponent(result.service)}${contactCountry ? `&country=${encodeURIComponent(contactCountry)}` : ''}#enquiry`}
                className="btn btn-red"
              >
                Book a Free Consultation
              </Link>
              <button type="button" onClick={restart} className="btn text-navy ring-2 ring-line">Start Again</button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
