'use client';

// Picture panels: one opens at a time, on hover with a mouse or by click, tap or keyboard.
// Adapted from React Bits (https://reactbits.dev), AccordionGallery. Copyright (c) 2026 David Haz.
// MIT + Commons Clause: free to use as part of a website; the component itself may not be sold or redistributed.

import Link from 'next/link';
import { useState } from 'react';
import ArrowLink from './ArrowLink';
import FilmToggle from './FilmToggle';
import ServiceClip from './ServiceClip';
import useFilmAllowed from './useFilmAllowed';

/** items: [{ id, name, summary, image, imageAlt, askHref, includedHref }] */
export default function Panels({ items, ask, included, filmLabels }) {
  const [open, setOpen] = useState(0);
  const [paused, setPaused] = useState(false);
  const allowed = useFilmAllowed();
  return (
    <div className="panels">
      {items.map((s, i) => {
        const on = open === i;
        return (
          <article
            key={s.id}
            className={on ? 'panel on' : 'panel'}
            onPointerEnter={(e) => {
              if (e.pointerType === 'mouse') setOpen(i);
            }}
          >
            <ServiceClip src={s.image} alt={s.imageAlt} active={on} allowed={allowed} paused={paused} />
            <button type="button" className="panel-tab" onClick={() => setOpen(i)} aria-expanded={on}>
              <span>{s.name}</span>
            </button>
            <div className="panel-caption">
              <h3>{s.name}</h3>
              <p>{s.summary}</p>
              <div className="panel-links">
                <ArrowLink href={s.askHref} label={`${ask}: ${s.name}`}>
                  {ask}
                </ArrowLink>
                <Link className="textlink" href={s.includedHref} aria-label={`${included}: ${s.name}`}>
                  {included}
                </Link>
              </div>
            </div>
            {allowed && on && <FilmToggle paused={paused} onToggle={() => setPaused(!paused)} labels={filmLabels} />}
          </article>
        );
      })}
    </div>
  );
}
