'use client';

import { useState } from 'react';
import { contactMethodOptions, countryOptions, serviceOptions, validateContact, type Errors } from '@/lib/validation';
import { aria, ErrorBox, Field, Honeypot, postJson, SuccessBox } from './FormBits';

export default function ContactForm({ defaultService = '', defaultCountry = '' }: { defaultService?: string; defaultCountry?: string }) {
  const empty = { name: '', phone: '', email: '', country: defaultCountry, service: defaultService, method: '', message: '' };
  const [values, setValues] = useState(empty);
  const [company, setCompany] = useState('');
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent'>('idle');
  const [serverError, setServerError] = useState('');

  const set = (k: keyof typeof empty) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setValues((v) => ({ ...v, [k]: e.target.value }));
    if (errors[k]) setErrors(({ [k]: _drop, ...rest }) => rest);
  };

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setServerError('');
    const { errors: found } = validateContact(values);
    setErrors(found);
    if (Object.keys(found).length) {
      const first = Object.keys(found)[0];
      document.getElementById(`cf-${first}`)?.focus();
      return;
    }
    setStatus('sending');
    const result = await postJson('/api/contact', { ...values, company });
    if (result.ok) {
      setStatus('sent');
      return;
    }
    setStatus('idle');
    if (result.errors) setErrors(result.errors);
    setServerError(result.error || 'Your request could not be sent.');
  }

  if (status === 'sent') {
    return (
      <SuccessBox title="Request received" onReset={() => { setValues(empty); setStatus('idle'); }}>
        <p>Thank you, {values.name.split(' ')[0]}. Your consultation request has been sent to our team. We will contact you by {values.method.toLowerCase()} soon.</p>
      </SuccessBox>
    );
  }

  const f = (k: string) => aria(`cf-${k}`, errors[k]);

  return (
    <form onSubmit={onSubmit} noValidate className="relative grid gap-5 sm:grid-cols-2">
      <Honeypot value={company} onChange={setCompany} />
      <Field id="cf-name" label="Full Name" error={errors.name}>
        <input {...f('name')} className="input" autoComplete="name" value={values.name} onChange={set('name')} placeholder="Your full name" />
      </Field>
      <Field id="cf-phone" label="Phone Number" error={errors.phone}>
        <input {...f('phone')} className="input" type="tel" autoComplete="tel" inputMode="tel" value={values.phone} onChange={set('phone')} placeholder="+91 98765 43210" />
      </Field>
      <Field id="cf-email" label="Email Address" error={errors.email} className="sm:col-span-2">
        <input {...f('email')} className="input" type="email" autoComplete="email" value={values.email} onChange={set('email')} placeholder="name@example.com" />
      </Field>
      <Field id="cf-country" label="Country of Interest" error={errors.country}>
        <select {...f('country')} className="input" value={values.country} onChange={set('country')}>
          <option value="">Select a country</option>
          {countryOptions.map((o) => <option key={o}>{o}</option>)}
        </select>
      </Field>
      <Field id="cf-service" label="Service Required" error={errors.service}>
        <select {...f('service')} className="input" value={values.service} onChange={set('service')}>
          <option value="">Select a service</option>
          {serviceOptions.map((o) => <option key={o}>{o}</option>)}
        </select>
      </Field>
      <fieldset className="field sm:col-span-2" aria-describedby={errors.method ? 'cf-method-error' : undefined}>
        <legend className="mb-1">Preferred Contact Method<span className="text-red" aria-hidden="true"> *</span></legend>
        <div className="flex flex-wrap gap-2">
          {contactMethodOptions.map((o, i) => (
            <label key={o} className={`cursor-pointer rounded-full border px-4 py-2 font-medium transition has-[:checked]:border-navy has-[:checked]:bg-navy has-[:checked]:text-white has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-red ${errors.method ? 'border-red' : 'border-line bg-mist'}`}>
              <input type="radio" id={i === 0 ? 'cf-method' : undefined} name="method" value={o} checked={values.method === o} onChange={set('method')} className="sr-only" />
              {o}
            </label>
          ))}
        </div>
        {errors.method && <span id="cf-method-error" className="field-error" role="alert">{errors.method}</span>}
      </fieldset>
      <Field id="cf-message" label="Message" error={errors.message} className="sm:col-span-2">
        <textarea {...f('message')} className="input min-h-32" value={values.message} onChange={set('message')} maxLength={2000} placeholder="Tell us about your education, work experience and plans" />
      </Field>
      {serverError && <div className="sm:col-span-2"><ErrorBox message={serverError} /></div>}
      <div className="flex flex-col gap-3 sm:col-span-2 sm:flex-row sm:items-center">
        <button type="submit" className="btn btn-red" disabled={status === 'sending'}>
          {status === 'sending' ? 'Sending…' : 'Request Free Consultation'}
        </button>
        <p className="text-xs text-muted">We use your details only to respond to your enquiry. See our <a href="/privacy-policy" className="underline">Privacy Policy</a>.</p>
      </div>
    </form>
  );
}
