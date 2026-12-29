'use client';

import { useEffect, useRef, useState } from 'react';
import ArrowLink from './ArrowLink';

// On wide screens one picture stays in view and changes with the entry being
// read. On narrow screens each entry carries its own picture.
export default function ServiceEntries({ items, includedHeading, bestForHeading }) {
  const list = useRef(null);
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const entries = [...list.current.children];
    let frame = 0;
    const measure = () => {
      frame = 0;
      const line = window.innerHeight * 0.45;
      setCurrent(Math.max(0, entries.findLastIndex((el) => el.getBoundingClientRect().top <= line)));
    };
    const queue = () => {
      frame ||= requestAnimationFrame(measure);
    };
    measure();
    window.addEventListener('scroll', queue, { passive: true });
    window.addEventListener('resize', queue);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', queue);
      window.removeEventListener('resize', queue);
    };
  }, []);

  return (
    <div className="beside beside--services">
      <div className="beside-picture" aria-hidden="true">
        {items.map((s, i) => (
          <img key={s.id} src={s.image} alt="" width="1100" height="1100" loading="lazy" className={current === i ? 'on' : undefined} />
        ))}
      </div>
      <div ref={list}>
        {items.map((s) => (
          <article key={s.id} id={s.id} className="entry" aria-labelledby={`${s.id}-title`}>
            <img className="entry-picture" src={s.image} alt="" width="1100" height="1100" loading="lazy" />
            <p className="eyebrow">{s.eyebrow}</p>
            <h2 id={`${s.id}-title`} className="title title--sub">
              {s.name}
            </h2>
            <p className="body">{s.body}</p>
            <div className="entry-list">
              <h3>{includedHeading}</h3>
              <ul>
                {s.included.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
            <div>
              <h3>{bestForHeading}</h3>
              <p className="body best-for">{s.bestFor}</p>
            </div>
            <ArrowLink href={s.ctaHref} label={`${s.cta}: ${s.name}`}>
              {s.cta}
            </ArrowLink>
          </article>
        ))}
      </div>
    </div>
  );
}
