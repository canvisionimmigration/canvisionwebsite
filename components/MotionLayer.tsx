'use client';

import { usePathname } from 'next/navigation';
import { useEffect } from 'react';

// Adds site-wide motion without changing page code:
//  - cards, headings and marked blocks rise in as they scroll into view
//  - a glow follows the mouse inside cards
// Content is never hidden: before animating it sits at 35% opacity, and
// everything shows normally if JavaScript is off or motion is reduced.

const SELECTOR = 'main .card, main .h-section, main .eyebrow, main [data-mv]';

export default function MotionLayer() {
  const pathname = usePathname();

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const root = document.documentElement;
    root.classList.add('motion-ready');

    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });

    const prepare = () => {
      document.querySelectorAll<HTMLElement>(SELECTOR).forEach((el) => {
        if (el.classList.contains('mv') || el.closest('[data-no-mv]')) return;
        const siblings = el.parentElement ? Array.from(el.parentElement.children).filter((c) => c.matches(SELECTOR)) : [];
        el.style.setProperty('--d', `${Math.min(siblings.indexOf(el), 6) * 70}ms`);
        el.classList.add('mv');
        const r = el.getBoundingClientRect();
        if (r.top < window.innerHeight && r.bottom > 0) requestAnimationFrame(() => el.classList.add('in'));
        else io.observe(el);
      });
    };
    prepare();

    let t: number | undefined;
    const mo = new MutationObserver(() => { window.clearTimeout(t); t = window.setTimeout(prepare, 60); });
    const main = document.querySelector('main');
    if (main) mo.observe(main, { childList: true, subtree: true });

    const onMove = (e: PointerEvent) => {
      const card = (e.target as Element | null)?.closest?.('.card') as HTMLElement | null;
      if (!card) return;
      const r = card.getBoundingClientRect();
      card.style.setProperty('--mx', `${e.clientX - r.left}px`);
      card.style.setProperty('--my', `${e.clientY - r.top}px`);
    };
    document.addEventListener('pointermove', onMove, { passive: true });

    return () => { io.disconnect(); mo.disconnect(); document.removeEventListener('pointermove', onMove); window.clearTimeout(t); };
  }, [pathname]);

  return null;
}
