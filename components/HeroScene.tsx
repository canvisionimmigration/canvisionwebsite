'use client';

import { useEffect, useRef, useState } from 'react';
import Flag from './Flag';
import Icon from './Icon';
import type { FlagCode } from '@/lib/content';

// Hero visual: a turning globe with planes orbiting it, and a boarding pass
// whose destination flips through airport codes like a departure board.

const stops: { code: string; city: string; flag: FlagCode }[] = [
  { code: 'YYZ', city: 'Toronto · Canada', flag: 'ca' },
  { code: 'SYD', city: 'Sydney · Australia', flag: 'au' },
  { code: 'LHR', city: 'London · UK', flag: 'gb' },
  { code: 'JFK', city: 'New York · USA', flag: 'us' },
  { code: 'AKL', city: 'Auckland · New Zealand', flag: 'nz' },
  { code: 'FRA', city: 'Frankfurt · Europe', flag: 'eu' },
];

const ORBIT = (r: number) => `path("M ${210 - r} 210 a ${r} ${r} 0 1 0 ${r * 2} 0 a ${r} ${r} 0 1 0 -${r * 2} 0")`;

function Plane({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <path fill="currentColor" d="M21 12c0-.8-.6-1.3-1.4-1.3H14.5L9.8 3.5H7.6l2.3 7.2H5.2L3.6 8.6H2l1 3.4-1 3.4h1.6l1.6-2.1h4.7l-2.3 7.2h2.2l4.7-7.2h5.1c.8 0 1.4-.5 1.4-1.3z" />
    </svg>
  );
}

export default function HeroScene() {
  const [i, setI] = useState(0);
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const t = window.setInterval(() => setI((n) => (n + 1) % stops.length), 2600);
    return () => window.clearInterval(t);
  }, []);
  const s = stops[i];
  const frame = useRef<HTMLDivElement>(null);
  const pass = useRef<HTMLDivElement>(null);
  // Tilt the boarding pass toward the mouse (desktop only).
  useEffect(() => {
    if (!window.matchMedia('(pointer: fine)').matches || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const onMove = (e: PointerEvent) => {
      const el = pass.current; if (!el) return;
      const r = el.getBoundingClientRect();
      const x = (e.clientX - (r.left + r.width / 2)) / window.innerWidth;
      const y = (e.clientY - (r.top + r.height / 2)) / window.innerHeight;
      el.style.setProperty('--ry', `${Math.max(-14, Math.min(14, x * 28))}deg`);
      el.style.setProperty('--rx', `${Math.max(-12, Math.min(12, -y * 24))}deg`);
    };
    window.addEventListener('pointermove', onMove, { passive: true });
    return () => window.removeEventListener('pointermove', onMove);
  }, []);
  useEffect(() => {
    const el = frame.current;
    if (!el || !el.parentElement) return;
    const fit = () => el.style.setProperty('--hs', String((el.parentElement?.clientWidth || 420) / 420));
    fit();
    const ro = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(fit) : null;
    ro?.observe(el.parentElement);
    return () => ro?.disconnect();
  }, []);

  return (
    <div className="relative mx-auto aspect-square w-full max-w-[460px]" data-no-mv>
      {/* Globe + orbits, drawn in a 420×420 frame and scaled to fit */}
      <div className="absolute inset-0 origin-top-left" style={{ width: 420, height: 420, transform: 'scale(var(--hs, 1))' }} ref={frame}>
        <div className="radar" aria-hidden="true" />
        <div className="orbit" style={{ inset: 0 }} />
        <div className="orbit" style={{ inset: 46 }} />
        <svg viewBox="0 0 420 420" className="absolute inset-0 h-full w-full" aria-hidden="true">
          <defs>
            <radialGradient id="globeFill" cx="38%" cy="32%" r="75%">
              <stop offset="0%" stopColor="#2b5bd7" stopOpacity="0.55" />
              <stop offset="55%" stopColor="#0d2a6b" stopOpacity="0.6" />
              <stop offset="100%" stopColor="#071B46" stopOpacity="0.9" />
            </radialGradient>
          </defs>
          <circle cx="210" cy="210" r="120" fill="url(#globeFill)" stroke="rgb(255 255 255 / .35)" strokeWidth="1.2" />
          <g fill="none" stroke="rgb(255 255 255 / .28)" strokeWidth="1">
            {[0, 1, 2].map((k) => (
              <ellipse key={k} cx="210" cy="210" rx="120" ry="120">
                <animate attributeName="rx" values="120;2;120" dur="9s" begin={`${-k * 3}s`} repeatCount="indefinite" />
              </ellipse>
            ))}
            <path d="M90 210h240M104 160h212M104 260h212M130 118h160M130 302h160" />
          </g>
          <g fill="#D71920">
            <circle cx="168" cy="172" r="4"><animate attributeName="r" values="3;6;3" dur="2.4s" repeatCount="indefinite" /></circle>
            <circle cx="262" cy="236" r="4"><animate attributeName="r" values="3;6;3" dur="2.4s" begin="1.2s" repeatCount="indefinite" /></circle>
          </g>
          <path d="M168 172 Q 230 120 262 236" fill="none" stroke="#fff" strokeOpacity=".6" strokeWidth="1.5" strokeDasharray="4 6">
            <animate attributeName="stroke-dashoffset" from="40" to="0" dur="1.6s" repeatCount="indefinite" />
          </path>
        </svg>
        <span className="orbit-plane text-white" style={{ offsetPath: ORBIT(210), ['--t' as string]: '18s' }}><Plane className="h-full w-full drop-shadow-[0_0_8px_rgb(255_255_255/0.6)]" /></span>
        <span className="orbit-plane text-red" style={{ offsetPath: ORBIT(164), ['--t' as string]: '12s', ['--delay' as string]: '-5s' }}><Plane className="h-full w-full drop-shadow-[0_0_8px_rgb(215_25_32/0.8)]" /></span>
        <span className="orbit-plane text-white/70" style={{ offsetPath: ORBIT(210), ['--t' as string]: '18s', ['--delay' as string]: '-9s', width: 18, height: 18, margin: -9 }}><Plane className="h-full w-full" /></span>
      </div>

      {/* Boarding pass with flip-board destination */}
      <div data-light className="float-y absolute -bottom-2 left-1/2 w-[86%] max-w-[360px] -translate-x-1/2 sm:left-auto sm:right-0 sm:translate-x-0">
        <div ref={pass} className="tilt overflow-hidden rounded-3xl bg-white/95 text-ink shadow-[0_40px_80px_-30px_rgb(0_0_0/0.7)] ring-1 ring-white/40 backdrop-blur">
          <div className="flex items-center justify-between bg-red px-5 py-2.5 text-white">
            <span className="font-display text-base font-bold uppercase tracking-widest">Boarding Pass</span>
            <Icon name="plane" className="h-5 w-5" />
          </div>
          <div className="grid grid-cols-[auto_1fr_auto] items-end gap-3 px-5 pt-4">
            <div>
              <p className="text-[0.65rem] font-semibold uppercase tracking-widest text-muted">From</p>
              <p className="font-display text-4xl font-extrabold leading-none text-navy">ATQ</p>
            </div>
            <div className="mb-3 flex items-center gap-1 text-line" aria-hidden="true">
              <span className="h-px flex-1 border-t-2 border-dashed border-line" />
              <Plane className="h-4 w-4 text-red" />
            </div>
            <div className="text-right" aria-live="polite">
              <p className="text-[0.65rem] font-semibold uppercase tracking-widest text-muted">To</p>
              <p className="font-display text-4xl font-extrabold leading-none text-red [perspective:300px]" key={s.code} aria-label={s.code}>
                {s.code.split('').map((ch, k) => <span key={k} className="flap rounded-sm bg-[#fff0f0] px-0.5" style={{ animationDelay: `${k * 90}ms` }}>{ch}</span>)}
              </p>
            </div>
          </div>
          <div className="flex items-center justify-between gap-3 px-5 pb-4 pt-2 text-xs text-muted">
            <span>Tarn Taran · Punjab</span>
            <span className="flex items-center gap-1.5" key={s.city}><Flag code={s.flag} className="h-3 w-6" /><span className="flap">{s.city}</span></span>
          </div>
          <div className="flex items-center justify-between bg-mist px-5 py-3">
            <span className="font-script text-lg text-red">Your Future. Our Guidance.</span>
            <span className="h-7 w-20 bg-[repeating-linear-gradient(90deg,var(--color-navy)_0_2px,transparent_2px_4px,var(--color-navy)_4px_7px,transparent_7px_9px)]" aria-hidden="true" />
          </div>
        </div>
      </div>
    </div>
  );
}
