// Shared validation used by the forms (in the browser) and the API routes (on the server).

export const countryOptions = [
  'Canada', 'Australia', 'United Kingdom', 'United States', 'New Zealand', 'Europe', 'Other Countries',
] as const;

export const serviceOptions = [
  'Student Visa', 'Work Visa', 'Visitor Visa', 'Permanent Residency', 'Immigration Consultation', 'Other',
] as const;

export const contactMethodOptions = ['Phone call', 'WhatsApp', 'Email'] as const;

export const consultationTypes = [
  'In person at our Tarn Taran office', 'Online video call', 'Phone call',
] as const;

export const appointmentCategories = [
  'Student Visa Consultation', 'Work Visa Consultation', 'Visitor Visa Consultation',
  'Permanent Residency Consultation', 'Immigration Assessment', 'General Consultation',
] as const;

export type Errors = Record<string, string>;

const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function isEmail(v: string) {
  return emailRe.test(v.trim());
}

/** Accepts international formats: +91 98765 43210, 778-258-1111, (778) 258 1111 */
export function isPhone(v: string) {
  const digits = v.replace(/\D/g, '');
  return /^\+?[\d\s().-]+$/.test(v.trim()) && digits.length >= 8 && digits.length <= 15;
}

const clean = (v: unknown, max = 2000) => (typeof v === 'string' ? v.trim().slice(0, max) : '');

export type ContactData = {
  name: string; phone: string; email: string; country: string; service: string; method: string; message: string;
};

export function validateContact(input: Record<string, unknown>) {
  const data: ContactData = {
    name: clean(input.name, 100),
    phone: clean(input.phone, 30),
    email: clean(input.email, 150),
    country: clean(input.country, 60),
    service: clean(input.service, 60),
    method: clean(input.method, 30),
    message: clean(input.message, 2000),
  };
  const errors: Errors = {};
  if (data.name.length < 2) errors.name = 'Please enter your full name.';
  if (!isPhone(data.phone)) errors.phone = 'Please enter a valid phone number, including the country code if outside India.';
  if (!isEmail(data.email)) errors.email = 'Please enter a valid email address, like name@example.com.';
  if (!(countryOptions as readonly string[]).includes(data.country)) errors.country = 'Please choose a country of interest.';
  if (!(serviceOptions as readonly string[]).includes(data.service)) errors.service = 'Please choose the service you need.';
  if (!(contactMethodOptions as readonly string[]).includes(data.method)) errors.method = 'Please choose how we should contact you.';
  if (data.message.length < 10) errors.message = 'Please tell us a little about your plans (at least 10 characters).';
  return { data, errors };
}

export type AppointmentData = {
  country: string; category: string; type: string; date: string; time: string; name: string; phone: string; email: string; notes: string; timezone: string;
};

export function validateAppointment(
  input: Record<string, unknown>,
  opts: { slots: string[]; closedWeekdays: number[] },
) {
  const data: AppointmentData = {
    country: clean(input.country, 60),
    category: clean(input.category, 60),
    type: clean(input.type, 60),
    date: clean(input.date, 10),
    time: clean(input.time, 12),
    name: clean(input.name, 100),
    phone: clean(input.phone, 30),
    email: clean(input.email, 150),
    notes: clean(input.notes, 1000),
    timezone: clean(input.timezone, 60),
  };
  const errors: Errors = {};
  if (!(countryOptions as readonly string[]).includes(data.country)) errors.country = 'Please choose a country.';
  if (!(appointmentCategories as readonly string[]).includes(data.category)) errors.category = 'Please choose a visa category.';
  if (!(consultationTypes as readonly string[]).includes(data.type)) errors.type = 'Please choose online or in person.';
  const d = /^\d{4}-\d{2}-\d{2}$/.test(data.date) ? new Date(`${data.date}T12:00:00`) : null;
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  if (!d || isNaN(d.getTime())) errors.date = 'Please choose a date.';
  else if (d <= today) errors.date = 'Please choose a date from tomorrow onwards.';
  else if (opts.closedWeekdays.includes(d.getDay())) errors.date = 'Our office is closed on that day. Please choose another date.';
  if (!opts.slots.includes(data.time)) errors.time = 'Please choose a time.';
  if (data.name.length < 2) errors.name = 'Please enter your full name.';
  if (!isPhone(data.phone)) errors.phone = 'Please enter a valid phone number.';
  if (!isEmail(data.email)) errors.email = 'Please enter a valid email address.';
  if (data.notes.length < 10) errors.notes = 'Please describe your requirements in a sentence or two.';
  return { data, errors };
}
