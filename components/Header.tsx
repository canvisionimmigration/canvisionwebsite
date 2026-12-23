'use client';

import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import { destinationMenu, moreMenu, nav, site, telHref, toolsMenu } from '@/lib/site';
import Icon from './Icon';

type Item = { href: string; label: string; menu?: { href: string; label: string }[] };

const short: Record<string, string> = { 'About Us': 'About', 'Our Services': 'Services', 'Contact Us': 'Contact' };

function Chevron({ open }: { open?: boolean }) {
  return <svg viewBox="0 0 24 24" className={`h-3.5 w-3.5 transition-transform ${open ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" strokeWidth="2.6" aria-hidden="true"><path d="M6 9l6 6 6-6" /></svg>;
}

export default function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [dropdown, setDropdown] = useState<string | null>(null);
  const navRef = useRef<HTMLElement>(null);

  const items: Item[] = [
    ...nav.map((n) => ({ ...n, menu: n.href === '/destinations' ? destinationMenu : n.href === '/tools' ? toolsMenu : undefined })),
    { href: '#more', label: 'More', menu: moreMenu },
  ];

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => { setOpen(false); setDropdown(null); }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') { setOpen(false); setDropdown(null); } };
    const onClick = (e: MouseEvent) => { if (navRef.current && !navRef.current.contains(e.target as Node)) setDropdown(null); };
    window.addEventListener('keydown', onKey);
    document.addEventListener('click', onClick);
    return () => { window.removeEventListener('keydown', onKey); document.removeEventListener('click', onClick); };
  }, [open]);

  const isActive = (href: string, menu?: { href: string }[]) => {
    if (href === '#more') return !!menu?.some((m) => pathname === m.href);
    return href === '/' ? pathname === '/' : !!pathname?.startsWith(href);
  };

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-40 px-3" style={{ paddingTop: 'max(0.75rem, env(safe-area-inset-top))' }}>
        <nav
          ref={navRef}
          aria-label="Main"
          className={`mx-auto flex max-w-6xl items-center justify-between gap-2 rounded-full px-2 py-2 ring-1 backdrop-blur-xl transition-all duration-300 ${scrolled ? 'bg-[#071B46]/85 shadow-[0_18px_50px_-20px_rgb(0_0_0/0.7)] ring-white/15' : 'bg-[#0b1f4d]/55 ring-white/10'}`}
        >
          <Link href="/" className="group flex shrink-0 items-center gap-2.5 rounded-full py-1 pl-2 pr-3" aria-label={`${site.name} – home`}>
            <Image src="/logo-mark-light.png" alt="" width={227} height={160} priority className="h-9 w-auto transition-transform duration-500 group-hover:rotate-[-8deg] md:h-10" />
            <span className="leading-none">
              <span className="block font-display text-xl font-extrabold uppercase tracking-wide text-white">Can<span className="text-red">Vision</span></span>
              <span className="hidden text-[0.6rem] font-semibold uppercase tracking-[0.22em] text-white/55 sm:block">Immigration &amp; Consultancy</span>
            </span>
          </Link>

          <ul className="hidden items-center gap-0.5 lg:flex">
            {items.map((item) => {
              const active = isActive(item.href, item.menu);
              const pill = `relative flex items-center gap-1 rounded-full px-3 py-2 text-[0.92rem] font-semibold transition-all duration-300 xl:px-4 ${active ? 'bg-red text-white shadow-[0_0_28px_-4px_rgb(215_25_32/0.8)]' : 'text-white/80 hover:bg-white/10 hover:text-white'}`;
              const ring = active && <span className="nav-orbit pointer-events-none absolute -left-2 -top-2 h-6 w-6 rounded-full border border-red/80" aria-hidden="true" />;
              const label = short[item.label] || item.label;
              if (!item.menu) {
                return (
                  <li key={item.href}>
                    <Link href={item.href} aria-current={active ? 'page' : undefined} className={pill}>{ring}{label}</Link>
                  </li>
                );
              }
              const isOpen = dropdown === item.href;
              return (
                <li key={item.href} className="relative" onMouseEnter={() => setDropdown(item.href)} onMouseLeave={() => setDropdown((d) => (d === item.href ? null : d))}>
                  <button type="button" aria-expanded={isOpen} aria-haspopup="true" onClick={() => setDropdown(isOpen ? null : item.href)} className={pill}>
                    {ring}{label}<Chevron open={isOpen} />
                  </button>
                  <div className={`absolute top-full z-50 pt-3 transition-all duration-200 ${item.href === '#more' ? 'right-0' : 'left-0'} ${isOpen ? 'visible translate-y-0 opacity-100' : 'invisible -translate-y-1 opacity-0'}`}>
                    <ul className="w-64 overflow-hidden rounded-2xl bg-[#071B46]/95 p-1.5 shadow-[0_24px_60px_-20px_rgb(0_0_0/0.8)] ring-1 ring-white/15 backdrop-blur-xl">
                      {item.menu.map((m) => (
                        <li key={m.href}>
                          <Link href={m.href} className={`flex items-center justify-between rounded-xl px-3.5 py-2.5 text-[0.92rem] font-medium transition hover:bg-white/10 ${pathname === m.href ? 'text-red' : 'text-white/85 hover:text-white'} ${m.label.startsWith('All ') ? 'mt-1 border-t border-white/10 font-semibold' : ''}`}>
                            {m.label}<Icon name="arrow" className="h-3.5 w-3.5 opacity-50" />
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                </li>
              );
            })}
          </ul>

          <div className="flex items-center gap-2">
            <Link href="/track" className="hidden items-center gap-1.5 whitespace-nowrap rounded-full px-3 py-2 text-sm font-semibold text-white/80 ring-1 ring-white/15 transition hover:bg-white/10 hover:text-white xl:inline-flex"><Icon name="compass" className="h-4 w-4" />Track Case</Link>
            <Link href="/appointment" className="btn btn-red btn-sm hidden sm:inline-flex">Book Now</Link>
            <button
              type="button"
              onClick={() => setOpen((o) => !o)}
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? 'Close menu' : 'Open menu'}
              className="grid h-11 w-11 place-items-center rounded-full bg-white/10 text-white ring-1 ring-white/15 lg:hidden"
            >
              <Icon name={open ? 'close' : 'menu'} className="h-6 w-6" strokeWidth={2.2} />
            </button>
          </div>
        </nav>
      </header>

      <div id="mobile-menu" hidden={!open} className="fixed inset-0 z-30 overflow-y-auto bg-[#050f2b]/95 pt-24 text-white backdrop-blur-xl lg:hidden">
        <nav aria-label="Mobile" className="container-x flex flex-col gap-1 pb-10">
          {items.map((item) => (
            <div key={item.href}>
              {item.href === '#more' ? (
                <p className="px-4 pb-1 pt-4 text-xs font-semibold uppercase tracking-[0.2em] text-white/50">More</p>
              ) : (
                <Link href={item.href} aria-current={isActive(item.href) ? 'page' : undefined}
                  className={`flex items-center justify-between rounded-2xl px-4 py-3.5 font-display text-2xl font-bold uppercase tracking-wide ${isActive(item.href) ? 'bg-red text-white' : 'text-white/85 hover:bg-white/5'}`}>
                  {item.label}<Icon name="arrow" className="h-5 w-5" />
                </Link>
              )}
              {item.menu && (
                <ul className={`mb-2 grid grid-cols-2 gap-x-2 ${item.href === '#more' ? 'px-4' : 'ml-4 border-l border-white/15 pl-3'}`}>
                  {item.menu.filter((m) => !m.label.startsWith('All ')).map((m) => (
                    <li key={m.href}><Link href={m.href} className="block py-1.5 text-sm text-white/70 hover:text-white">{m.label}</Link></li>
                  ))}
                </ul>
              )}
            </div>
          ))}
          <Link href="/appointment" className="btn btn-red mt-4">Book an Appointment</Link>
          <a href={telHref} className="btn btn-outline mt-2 text-white"><Icon name="phone" className="h-5 w-5" />Call {site.phoneDisplay}</a>
          <p className="mt-6 text-center font-script text-xl text-white/80">{site.tagline}</p>
        </nav>
      </div>
    </>
  );
}
