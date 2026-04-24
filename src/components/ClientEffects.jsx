'use client';

import { useEffect } from 'react';
import { usePathname } from 'next/navigation';

/**
 * Global behaviours ported from the original main.js:
 * - Scroll reveal (elements with .reveal get .visible when in viewport)
 * - Counter animation (elements with [data-counter])
 * - Accordion toggling (.accordion-header clicks)
 * Re-runs whenever the route changes so newly rendered elements are wired up.
 */
export default function ClientEffects() {
  const pathname = usePathname();

  useEffect(() => {
    // ── Scroll reveal ──
    const revealEls = document.querySelectorAll('.reveal:not(.visible)');
    let revealIO;
    if (revealEls.length) {
      revealIO = new IntersectionObserver(
        (entries) => {
          entries.forEach((e) => {
            if (e.isIntersecting) {
              e.target.classList.add('visible');
              revealIO.unobserve(e.target);
            }
          });
        },
        { threshold: 0.1 }
      );
      revealEls.forEach((el) => revealIO.observe(el));
    }

    // ── Counter animation ──
    const counters = document.querySelectorAll('[data-counter]');
    let counterIO;
    if (counters.length) {
      const animate = (el, target, duration = 2200) => {
        let start = 0;
        const step = target / (duration / 16);
        const timer = setInterval(() => {
          start += step;
          if (start >= target) {
            el.textContent = Number(target).toLocaleString('en-IN');
            clearInterval(timer);
          } else {
            el.textContent = Math.floor(start).toLocaleString('en-IN');
          }
        }, 16);
      };
      counterIO = new IntersectionObserver(
        (entries) => {
          entries.forEach((e) => {
            if (e.isIntersecting) {
              const target = parseInt(e.target.dataset.counter, 10);
              if (!Number.isNaN(target)) animate(e.target, target);
              counterIO.unobserve(e.target);
            }
          });
        },
        { threshold: 0.4 }
      );
      counters.forEach((el) => counterIO.observe(el));
    }

    // ── Accordion ──
    const headers = document.querySelectorAll('.accordion-header');
    const onHeaderClick = (header) => () => {
      const item = header.closest('.accordion-item');
      if (!item) return;
      const body = item.querySelector('.accordion-body');
      const icon = header.querySelector('.accordion-icon');
      const isOpen = item.classList.contains('open');

      document.querySelectorAll('.accordion-item.open').forEach((i) => {
        i.classList.remove('open');
        const b = i.querySelector('.accordion-body');
        const ic = i.querySelector('.accordion-icon');
        if (b) b.style.maxHeight = null;
        if (ic) ic.style.transform = '';
      });

      if (!isOpen && body) {
        item.classList.add('open');
        body.style.maxHeight = body.scrollHeight + 'px';
        if (icon) icon.style.transform = 'rotate(180deg)';
      }
    };
    const listeners = [];
    headers.forEach((h) => {
      const fn = onHeaderClick(h);
      h.addEventListener('click', fn);
      listeners.push([h, fn]);
    });

    return () => {
      if (revealIO) revealIO.disconnect();
      if (counterIO) counterIO.disconnect();
      listeners.forEach(([h, fn]) => h.removeEventListener('click', fn));
    };
  }, [pathname]);

  return null;
}
