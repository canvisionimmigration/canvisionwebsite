import Image from 'next/image';
import Link from 'next/link';
import { addressLine, mailHref, site, telHref } from '@/lib/site';
import Icon from './Icon';

const links = [
  { href: '/about', label: 'About' },
  { href: '/services', label: 'Services' },
  { href: '/destinations', label: 'Destinations' },
  { href: '/tools', label: 'Tools' },
  { href: '/appointment', label: 'Book' },
  { href: '/track', label: 'Track Case' },
  { href: '/contact', label: 'Contact' },
];
const socials = [
  { key: 'facebook', label: 'Facebook' },
  { key: 'instagram', label: 'Instagram' },
  { key: 'youtube', label: 'YouTube' },
  { key: 'linkedin', label: 'LinkedIn' },
] as const;

export default function Footer() {
  return (
    <footer className="grid-dots relative overflow-hidden bg-[#050f2b] text-white/70">
      <div className="neon-line" aria-hidden="true" />
      <div className="container-x grid gap-8 py-10 md:grid-cols-[auto_1fr_auto] md:items-center">
        <Link href="/" className="flex items-center gap-3" aria-label={`${site.name} – home`}>
          <Image src="/logo-mark-light.png" alt="" width={227} height={160} className="h-12 w-auto" />
          <span className="leading-tight">
            <span className="block font-display text-xl font-extrabold uppercase tracking-wide text-white">Can<span className="text-red">Vision</span></span>
            <span className="font-script text-base text-white/80">{site.tagline}</span>
          </span>
        </Link>
        <nav aria-label="Footer" className="flex flex-wrap gap-x-6 gap-y-2 text-sm font-semibold md:justify-center">
          {links.map((l) => <Link key={l.href} href={l.href} className="hover:text-white">{l.label}</Link>)}
        </nav>
        <div className="flex flex-col gap-2 text-sm md:items-end">
          <a href={telHref} className="flex items-center gap-2 hover:text-white"><Icon name="phone" className="h-4 w-4 text-red" />{site.phoneDisplay}</a>
          <a href={mailHref} className="flex items-center gap-2 break-all hover:text-white"><Icon name="mail" className="h-4 w-4 text-red" />{site.email}</a>
          <span className="flex items-center gap-2"><Icon name="pin" className="h-4 w-4 text-red" />{addressLine}</span>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="container-x flex flex-col gap-3 py-4 text-xs sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} {site.name}. All Rights Reserved. General information only; visa decisions are made by government authorities.</p>
          <div className="flex items-center gap-4">
            <Link href="/privacy-policy" className="hover:text-white">Privacy</Link>
            <Link href="/terms" className="hover:text-white">Terms</Link>
            <span className="flex gap-1.5" aria-label="Social media">
              {socials.map((s) => {
                const href = site.social[s.key];
                return href ? (
                  <a key={s.key} href={href} target="_blank" rel="noopener noreferrer" aria-label={s.label} className="grid h-8 w-8 place-items-center rounded-full bg-white/10 text-white hover:bg-red"><Icon name={s.key} className="h-4 w-4" /></a>
                ) : (
                  <span key={s.key} title={`${s.label} – coming soon`} aria-label={`${s.label} – coming soon`} className="grid h-8 w-8 place-items-center rounded-full bg-white/5 text-white/30"><Icon name={s.key} className="h-4 w-4" /></span>
                );
              })}
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
