'use client';

import Link from 'next/link';
import Script from 'next/script';
import { useEffect, useState } from 'react';

// Google Analytics loads ONLY after the visitor accepts.
// If NEXT_PUBLIC_GA_ID is empty, the site sets no tracking cookies and no banner is shown.
const GA_ID = process.env.NEXT_PUBLIC_GA_ID;
const KEY = 'canvision-cookie-consent';

export default function CookieConsent() {
  const [choice, setChoice] = useState<'accepted' | 'declined' | null | 'unknown'>('unknown');

  useEffect(() => {
    try {
      const v = localStorage.getItem(KEY);
      setChoice(v === 'accepted' || v === 'declined' ? v : null);
    } catch {
      setChoice(null);
    }
  }, []);

  const save = (v: 'accepted' | 'declined') => {
    setChoice(v);
    try { localStorage.setItem(KEY, v); } catch { /* storage blocked */ }
  };

  if (!GA_ID) return null;

  return (
    <>
      {choice === 'accepted' && (
        <>
          <Script src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`} strategy="afterInteractive" />
          <Script id="ga-init" strategy="afterInteractive">
            {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','${GA_ID}',{anonymize_ip:true});`}
          </Script>
        </>
      )}
      {choice === null && (
        <div role="dialog" aria-label="Cookie preferences" className="fixed inset-x-3 z-50 mx-auto max-w-2xl rounded-2xl bg-white p-5 shadow-[0_20px_60px_-15px_rgb(7_27_70/0.5)] ring-1 ring-line sm:flex sm:items-center sm:gap-5" style={{ bottom: 'calc(6rem + env(safe-area-inset-bottom))' }}>
          <p className="text-sm text-muted">
            We use analytics cookies to understand how visitors use our website. They load only if you accept. Read our <Link href="/privacy-policy" className="text-red underline">Privacy Policy</Link>.
          </p>
          <div className="mt-4 flex shrink-0 gap-2 sm:mt-0">
            <button type="button" onClick={() => save('declined')} className="btn btn-sm text-navy ring-2 ring-line">Decline</button>
            <button type="button" onClick={() => save('accepted')} className="btn btn-red btn-sm">Accept</button>
          </div>
        </div>
      )}
    </>
  );
}
