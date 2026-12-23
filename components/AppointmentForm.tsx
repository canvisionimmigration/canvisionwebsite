'use client';

import { useEffect, useMemo, useState } from 'react';
import { appointmentSlots, closedWeekdays, officeTimeZone } from '@/lib/site';
import { appointmentCategories, consultationTypes, countryOptions, validateAppointment, type Errors } from '@/lib/validation';
import { aria, ErrorBox, Field, Honeypot, postJson, SuccessBox } from './FormBits';

const pad = (n: number) => String(n).padStart(2, '0');
const iso = (d: Date) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;

/** Converts an office slot (e.g. "3:00 pm" IST) on a date into the visitor's local time. */
function localTime(date: string, slot: string, tz: string) {
  if (!date || !tz || tz === officeTimeZone.iana) return '';
  const m = slot.match(/^(\d{1,2}):(\d{2}) (am|pm)$/);
  if (!m) return '';
  let h = Number(m[1]) % 12;
  if (m[3] === 'pm') h += 12;
  const utc = Date.UTC(Number(date.slice(0, 4)), Number(date.slice(5, 7)) - 1, Number(date.slice(8, 10)), h, Number(m[2])) - officeTimeZone.utcOffsetMinutes * 60000;
  try {
    return new Intl.DateTimeFormat('en-IN', { hour: 'numeric', minute: '2-digit', weekday: 'short', timeZone: tz }).format(new Date(utc));
  } catch {
    return '';
  }
}

export default function AppointmentForm({ defaultCategory = '', defaultCountry = '' }: { defaultCategory?: string; defaultCountry?: string }) {
  const empty = { country: defaultCountry, category: defaultCategory, type: '', date: '', time: '', name: '', phone: '', email: '', notes: '' };
  const [values, setValues] = useState(empty);
  const [company, setCompany] = useState('');
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent'>('idle');
  const [serverError, setServerError] = useState('');
  const [tz, setTz] = useState('');

  useEffect(() => {
    try { setTz(Intl.DateTimeFormat().resolvedOptions().timeZone || ''); } catch { /* unknown time zone */ }
  }, []);

  const { minDate, maxDate } = useMemo(() => {
    const t = new Date();
    return { minDate: iso(new Date(t.getFullYear(), t.getMonth(), t.getDate() + 1)), maxDate: iso(new Date(t.getFullYear(), t.getMonth(), t.getDate() + 60)) };
  }, []);

  const set = (k: keyof typeof empty) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setValues((v) => ({ ...v, [k]: e.target.value }));
    if (errors[k]) setErrors(({ [k]: _drop, ...rest }) => rest);
  };

  const closedDay = values.date && closedWeekdays.includes(new Date(`${values.date}T12:00:00`).getDay());

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setServerError('');
    const { errors: found } = validateAppointment({ ...values, timezone: tz }, { slots: appointmentSlots, closedWeekdays });
    setErrors(found);
    if (Object.keys(found).length) {
      document.getElementById(`ap-${Object.keys(found)[0]}`)?.focus();
      return;
    }
    setStatus('sending');
    const result = await postJson('/api/appointment', { ...values, timezone: tz, company });
    if (result.ok) return setStatus('sent');
    setStatus('idle');
    if (result.errors) setErrors(result.errors);
    setServerError(result.error || 'Your booking request could not be sent.');
  }

  if (status === 'sent') {
    const nice = new Date(`${values.date}T12:00:00`).toLocaleDateString('en-IN', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });
    return (
      <SuccessBox title="Appointment request received" onReset={() => { setValues(empty); setStatus('idle'); }}>
        <p>Thank you, {values.name.split(' ')[0]}. We received your request for a <strong>{values.category.toLowerCase()}</strong> ({values.type.toLowerCase()}) on <strong>{nice}</strong> at <strong>{values.time} IST</strong>.</p>
        <p className="mt-2">Our team will call or email you to confirm. Your appointment is confirmed only after we contact you.</p>
      </SuccessBox>
    );
  }

  const f = (k: string) => aria(`ap-${k}`, errors[k]);

  return (
    <form onSubmit={onSubmit} noValidate className="relative grid gap-5 sm:grid-cols-2">
      <Honeypot value={company} onChange={setCompany} />
      <Field id="ap-country" label="Preferred Country" error={errors.country}>
        <select {...f('country')} className="input" value={values.country} onChange={set('country')}>
          <option value="">Select a country</option>
          {countryOptions.map((o) => <option key={o}>{o}</option>)}
        </select>
      </Field>
      <Field id="ap-category" label="Visa Category" error={errors.category}>
        <select {...f('category')} className="input" value={values.category} onChange={set('category')}>
          <option value="">Select a category</option>
          {appointmentCategories.map((o) => <option key={o}>{o}</option>)}
        </select>
      </Field>
      <fieldset className="field sm:col-span-2" aria-describedby={errors.type ? 'ap-type-error' : undefined}>
        <legend className="mb-1">Consultation Type<span className="text-red" aria-hidden="true"> *</span></legend>
        <div className="flex flex-wrap gap-2">
          {consultationTypes.map((o, i) => (
            <label key={o} className={`cursor-pointer rounded-full border px-4 py-2 font-medium transition has-[:checked]:border-navy has-[:checked]:bg-navy has-[:checked]:text-white has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-red ${errors.type ? 'border-red' : 'border-line bg-mist'}`}>
              <input type="radio" id={i === 0 ? 'ap-type' : undefined} name="type" value={o} checked={values.type === o} onChange={set('type')} className="sr-only" />
              {o}
            </label>
          ))}
        </div>
        {errors.type && <span id="ap-type-error" className="field-error" role="alert">{errors.type}</span>}
      </fieldset>
      <Field id="ap-date" label="Preferred Date" error={errors.date || (closedDay ? 'Our office is closed on Sundays. Please choose another date.' : undefined)}>
        <input {...f('date')} type="date" className="input" min={minDate} max={maxDate} value={values.date} onChange={set('date')} />
      </Field>
      <div className="field">
        <span>Time zone</span>
        <p className="rounded-xl bg-mist px-4 py-3 text-sm font-normal text-muted">Times are in {officeTimeZone.label}.{tz && tz !== officeTimeZone.iana ? ` Your local time is shown under each slot (${tz}).` : ''}</p>
      </div>
      <fieldset className="field sm:col-span-2" aria-describedby={errors.time ? 'ap-time-error' : undefined}>
        <legend className="mb-1">Available Times (IST)<span className="text-red" aria-hidden="true"> *</span></legend>
        <div className="grid grid-cols-[repeat(auto-fill,minmax(6.5rem,1fr))] gap-2">
          {appointmentSlots.map((s, i) => {
            const local = localTime(values.date, s, tz);
            return (
              <label key={s} className={`flex cursor-pointer flex-col items-center whitespace-nowrap rounded-lg border px-2 py-2.5 text-center text-sm font-medium tabular-nums transition has-[:checked]:border-navy has-[:checked]:bg-navy has-[:checked]:text-white has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-red ${errors.time ? 'border-red' : 'border-line bg-mist'}`}>
                <input type="radio" id={i === 0 ? 'ap-time' : undefined} name="time" value={s} checked={values.time === s} onChange={set('time')} className="sr-only" />
                {s}
                {local && <span className="text-[0.7rem] font-normal opacity-75">{local} your time</span>}
              </label>
            );
          })}
        </div>
        {errors.time && <span id="ap-time-error" className="field-error" role="alert">{errors.time}</span>}
      </fieldset>
      <Field id="ap-name" label="Full Name" error={errors.name}>
        <input {...f('name')} className="input" autoComplete="name" value={values.name} onChange={set('name')} placeholder="Your full name" />
      </Field>
      <Field id="ap-phone" label="Phone Number" error={errors.phone}>
        <input {...f('phone')} className="input" type="tel" autoComplete="tel" inputMode="tel" value={values.phone} onChange={set('phone')} placeholder="+91 98765 43210" />
      </Field>
      <Field id="ap-email" label="Email Address" error={errors.email} className="sm:col-span-2">
        <input {...f('email')} className="input" type="email" autoComplete="email" value={values.email} onChange={set('email')} placeholder="name@example.com" />
      </Field>
      <Field id="ap-notes" label="Your Immigration Requirements" error={errors.notes} className="sm:col-span-2">
        <textarea {...f('notes')} className="input min-h-24" value={values.notes} onChange={set('notes')} maxLength={1000} placeholder="For example: I have a bachelor's in IT and 3 years' experience, and I want to explore Canada PR." />
      </Field>
      {serverError && <div className="sm:col-span-2"><ErrorBox message={serverError} /></div>}
      <div className="flex flex-col gap-3 sm:col-span-2 sm:flex-row sm:items-center">
        <button type="submit" className="btn btn-red" disabled={status === 'sending'}>{status === 'sending' ? 'Sending…' : 'Book Appointment'}</button>
        <p className="text-xs text-muted">This sends a booking request. We confirm every appointment by phone or email.</p>
      </div>
    </form>
  );
}
