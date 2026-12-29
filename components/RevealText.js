'use client';

// Adapted from React Bits (https://reactbits.dev), ScrollReveal. Copyright (c) 2026 David Haz.
// MIT + Commons Clause: free to use as part of a website; the components
// themselves may not be sold or redistributed. The hero title (BlurText), the
// picture panels (AccordionGallery) and the contact steps (Stepper) are adapted
// from the same library under the same terms.

import { useEffect, useRef } from 'react';

export default function RevealText({ text, className }) {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    const words = [...el.children];
    const query = matchMedia('(prefers-reduced-motion: reduce)');
    let frame = 0;

    const paint = () => {
      frame = 0;
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight;
      const progress = query.matches ? 2 : (vh * 0.92 - rect.top) / (vh * 0.4 + rect.height * 0.5);
      words.forEach((word, i) => {
        const v = Math.min(1, Math.max(0, progress * (words.length + 5) - i) / 5);
        word.style.opacity = v >= 1 ? '' : (0.16 + 0.84 * v).toFixed(3);
        word.style.filter = v >= 1 ? '' : `blur(${((1 - v) * 4).toFixed(1)}px)`;
      });
    };
    const queue = () => { frame ||= requestAnimationFrame(paint); };

    paint();
    window.addEventListener('scroll', queue, { passive: true });
    window.addEventListener('resize', queue);
    query.addEventListener('change', queue);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', queue);
      window.removeEventListener('resize', queue);
      query.removeEventListener('change', queue);
    };
  }, []);

  return (
    <p ref={ref} className={className}>
      {text.split(' ').flatMap((word, i) => [i ? ' ' : null, <span key={i}>{word}</span>])}
    </p>
  );
}
