'use client';

import { useEffect, useRef, useState } from 'react';

// A small airplane that follows the mouse, banks toward the direction of
// travel and leaves a short contrail, with a soft glow under the pointer.
// Runs only for mouse/trackpad users and is off when the visitor has
// "reduce motion" turned on. Turn it off site-wide in lib/site.ts (cursorPlane).

const TRAIL = 10;

export default function CursorPlane() {
  const [enabled, setEnabled] = useState(false);
  const plane = useRef<HTMLDivElement>(null);
  const glow = useRef<HTMLDivElement>(null);
  const dots = useRef<(HTMLSpanElement | null)[]>([]);

  useEffect(() => {
    const fine = window.matchMedia('(pointer: fine)');
    const calm = window.matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => setEnabled(fine.matches && !calm.matches);
    update();
    fine.addEventListener('change', update);
    calm.addEventListener('change', update);
    return () => { fine.removeEventListener('change', update); calm.removeEventListener('change', update); };
  }, []);

  useEffect(() => {
    if (!enabled) return;
    let mx = -100, my = -100, x = -100, y = -100, angle = 0, visible = false, raf = 0;
    const trail = Array.from({ length: TRAIL }, () => ({ x: -100, y: -100 }));

    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return;
      mx = e.clientX; my = e.clientY;
      if (!visible) { visible = true; x = mx; y = my; document.documentElement.classList.add('has-cursor-plane'); }
    };
    const onLeave = () => { visible = false; document.documentElement.classList.remove('has-cursor-plane'); };

    const tick = () => {
      // Ease the plane toward the pointer, a little behind it.
      const dx = mx - x, dy = my - y;
      x += dx * 0.16; y += dy * 0.16;
      const speed = Math.hypot(dx, dy);
      if (speed > 1.5) {
        const target = (Math.atan2(dy, dx) * 180) / Math.PI;
        const diff = ((target - angle + 540) % 360) - 180;
        angle += diff * 0.18;
      }
      const o = visible ? 1 : 0;
      if (plane.current) {
        plane.current.style.transform = `translate3d(${x + 14}px, ${y + 14}px, 0) rotate(${angle}deg)`;
        plane.current.style.opacity = String(o);
      }
      if (glow.current) {
        glow.current.style.transform = `translate3d(${mx - 160}px, ${my - 160}px, 0)`;
        glow.current.style.opacity = String(o);
      }
      trail.pop();
      trail.unshift({ x: x + 14, y: y + 14 });
      dots.current.forEach((d, i) => {
        if (!d) return;
        const p = trail[Math.min(trail.length - 1, i * 1 + 1)];
        const fade = visible && speed > 2 ? (1 - i / TRAIL) * 0.55 : 0;
        d.style.transform = `translate3d(${p.x}px, ${p.y}px, 0)`;
        d.style.opacity = String(fade);
      });
      raf = requestAnimationFrame(tick);
    };

    window.addEventListener('pointermove', onMove, { passive: true });
    document.addEventListener('pointerleave', onLeave);
    window.addEventListener('blur', onLeave);
    raf = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('pointermove', onMove);
      document.removeEventListener('pointerleave', onLeave);
      window.removeEventListener('blur', onLeave);
      document.documentElement.classList.remove('has-cursor-plane');
    };
  }, [enabled]);

  if (!enabled) return null;
  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-[60] overflow-hidden print:hidden">
      <div ref={glow} className="absolute left-0 top-0 h-80 w-80 rounded-full opacity-0 transition-opacity duration-300 [background:radial-gradient(circle,rgb(215_25_32/0.10),rgb(215_25_32/0.04)_40%,transparent_70%)]" />
      {Array.from({ length: TRAIL }, (_, i) => (
        <span key={i} ref={(el) => { dots.current[i] = el; }} className="absolute -left-[2px] -top-[2px] h-[4px] w-[4px] rounded-full bg-red opacity-0" />
      ))}
      <div ref={plane} className="absolute -left-[13px] -top-[13px] h-[26px] w-[26px] opacity-0 transition-opacity duration-300 will-change-transform">
        <svg viewBox="0 0 24 24" className="h-full w-full drop-shadow-[0_2px_3px_rgb(7_27_70/0.35)]">
          {/* Plane drawn pointing right (0°) so rotation matches movement direction. */}
          <path fill="#D71920" stroke="#fff" strokeWidth="1.3" strokeLinejoin="round" d="M21 12c0-.8-.6-1.3-1.4-1.3H14.5L9.8 3.5H7.6l2.3 7.2H5.2L3.6 8.6H2l1 3.4-1 3.4h1.6l1.6-2.1h4.7l-2.3 7.2h2.2l4.7-7.2h5.1c.8 0 1.4-.5 1.4-1.3z" />
        </svg>
      </div>
    </div>
  );
}
