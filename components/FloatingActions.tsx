'use client';

import { useEffect, useState } from 'react';
import { site, telHref, waHref } from '@/lib/site';
import Icon from './Icon';

export default function FloatingActions() {
  const [showTop, setShowTop] = useState(false);
  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 700);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const safe = { bottom: 'calc(1rem + env(safe-area-inset-bottom))' };

  return (
    <>
      <div className="fixed left-4 z-30 flex flex-col gap-3" style={safe}>
        {site.whatsappEnabled && (
          <a href={waHref('Hello CanVision, I would like to know more about your services.')} target="_blank" rel="noopener noreferrer" aria-label="Chat with us on WhatsApp" className="grid h-14 w-14 place-items-center rounded-full bg-[#1fa855] text-white shadow-lg transition hover:scale-105">
            <Icon name="whatsapp" className="h-7 w-7" />
          </a>
        )}
        <a href={telHref} aria-label={`Call CanVision on ${site.phoneDisplay}`} className="group flex h-14 items-center gap-2 rounded-full bg-red pl-4 pr-4 text-white shadow-[0_12px_28px_-10px_rgb(215_25_32/0.8)] transition hover:bg-red-700 md:pr-5">
          <Icon name="phone" className="h-6 w-6 shrink-0" />
          <span className="hidden font-display text-lg font-bold uppercase tracking-wide md:inline">Call Now</span>
        </a>
      </div>

      <button
        type="button"
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        aria-label="Back to top"
        hidden={!showTop}
        className="fixed right-4 z-30 grid h-12 w-12 place-items-center rounded-full bg-white text-navy shadow-[var(--shadow-lift)] ring-1 ring-line transition hover:text-red"
        style={{ bottom: 'calc(5.5rem + env(safe-area-inset-bottom))' }}
      >
        <Icon name="up" className="h-5 w-5" strokeWidth={2.4} />
      </button>
    </>
  );
}
