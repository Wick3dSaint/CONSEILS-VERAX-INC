'use client';

import { useEffect, useRef, useState } from 'react';
import ArrowLink from './ArrowLink';
import FilmToggle from './FilmToggle';
import ServiceClip from './ServiceClip';
import useFilmAllowed from './useFilmAllowed';

// On wide screens one picture stays in view and changes with the entry being
// read. On narrow screens each entry carries its own picture.
export default function ServiceEntries({ items, includedHeading, bestForHeading, filmLabels }) {
  const list = useRef(null);
  const [current, setCurrent] = useState(0);
  const [paused, setPaused] = useState(false);
  const allowed = useFilmAllowed();
  const toggle = allowed && <FilmToggle paused={paused} onToggle={() => setPaused(!paused)} labels={filmLabels} />;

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
      <div className="beside-picture">
        {items.map((s, i) => (
          <ServiceClip key={s.id} src={s.image} alt={current === i ? s.imageAlt : ''} className={current === i ? 'on' : ''} active={current === i} allowed={allowed} paused={paused} />
        ))}
        {toggle}
      </div>
      <div ref={list}>
        {items.map((s) => (
          <article key={s.id} id={s.id} className="entry" aria-labelledby={`${s.id}-title`}>
            <div className="entry-picture">
              <ServiceClip src={s.image} alt={s.imageAlt} active allowed={allowed} paused={paused} />
              {toggle}
            </div>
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
