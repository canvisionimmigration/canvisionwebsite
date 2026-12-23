// Stage names shown in the case tracker. Keep in sync with lib/cases.ts.
export const caseStages = [
  { key: 'consultation', label: 'Consultation completed', text: 'We have discussed your goals and agreed a plan.' },
  { key: 'documents', label: 'Collecting documents', text: 'You are gathering the documents on your checklist.' },
  { key: 'review', label: 'Document review', text: 'Our team is checking your documents.' },
  { key: 'preparation', label: 'Application preparation', text: 'We are preparing your application with you.' },
  { key: 'submitted', label: 'Submitted to authority', text: 'Your application has been submitted to the government or institution.' },
  { key: 'biometrics', label: 'Biometrics / medical', text: 'Biometrics, medical exam or interview stage, if required.' },
  { key: 'processing', label: 'Under government review', text: 'The authority is processing your application. We cannot speed this up.' },
  { key: 'decision', label: 'Decision received', text: 'A decision has been made on your application.' },
] as const;
