'use client';

// Picture panels: one opens at a time, on hover with a mouse or by click, tap or keyboard.
// Adapted from React Bits (https://reactbits.dev), AccordionGallery. Copyright (c) 2026 David Haz.
// MIT + Commons Clause: free to use as part of a website; the component itself may not be sold or redistributed.

import Link from 'next/link';
import { useState } from 'react';
import ArrowLink from './ArrowLink';

/** items: [{ id, name, summary, image, askHref, includedHref }] */
export default function Panels({ items, ask, included }) {
  const [open, setOpen] = useState(0);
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
            <img src={s.image} alt="" width="1100" height="1100" loading="lazy" />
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
          </article>
        );
      })}
    </div>
  );
}
