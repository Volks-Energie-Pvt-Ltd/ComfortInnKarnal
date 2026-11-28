'use client';

import { useEffect } from 'react';
import { usePathname } from 'next/navigation';

export default function ClientPluginsInit() {
  const pathname = usePathname();

  useEffect(() => {
    const elements = document.querySelectorAll('.animate-box');
    if (!elements.length) return;

    if (typeof IntersectionObserver === 'undefined') {
      elements.forEach((el) => el.classList.add('fadeInUp', 'animated'));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const el = entry.target;
            const effect = el.getAttribute('data-animate-effect');
            if (effect === 'fadeIn') el.classList.add('fadeIn', 'animated');
            else if (effect === 'fadeInLeft') el.classList.add('fadeInLeft', 'animated');
            else if (effect === 'fadeInRight') el.classList.add('fadeInRight', 'animated');
            else el.classList.add('fadeInUp', 'animated');
            observer.unobserve(el);
          }
        });
      },
      { threshold: 0.1 }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [pathname]);

  return null;
}
