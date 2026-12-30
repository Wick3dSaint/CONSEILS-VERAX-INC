'use client';

import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import FilmToggle from './FilmToggle';
import useFilmAllowed from './useFilmAllowed';

// The still is always there. The film is only fetched when the visitor hasn't
// asked for reduced motion or reduced data, and it pauses off screen.
export default function HeroFilm({ t, labels, bookHref, children }) {
  const ref = useRef(null);
  const allowed = useFilmAllowed();
  const [failed, setFailed] = useState(false);
  const on = allowed && !failed;
  const [paused, setPaused] = useState(false);
  const [visible, setVisible] = useState(true);
  const [showing, setShowing] = useState(false);

  useEffect(() => {
    const film = ref.current;
    if (!film) return undefined;
    const observer = new IntersectionObserver((entries) => setVisible(entries.at(-1).isIntersecting));
    observer.observe(film);
    return () => observer.disconnect();
  }, [on]);

  useEffect(() => {
    const film = ref.current;
    if (!film) return;
    if (visible && !paused) film.play().catch(() => {});
    else film.pause();
  }, [on, visible, paused]);

  return (
    <>
      <div className="hero-media">
        <img src="/media/cabinet-comptable-fiscalite-conseils-verax.jpg" alt={t.imageAlt} width="1760" height="1100" fetchPriority="high" />
        {on && (
          <video
            ref={ref}
            src="/media/cabinet-comptable-fiscalite-conseils-verax.mp4"
            className={showing ? 'is-playing' : undefined}
            muted
            loop
            playsInline
            preload="auto"
            aria-hidden="true"
            tabIndex={-1}
            onPlaying={() => setShowing(true)}
            onError={() => setFailed(true)}
          />
        )}
      </div>
      <div className="hero-shade" />
      <div className="hero-inner wrap">
        {children}
        <div className="hero-foot">
          <p className="lede">{t.lede}</p>
          <div className="hero-actions">
            <Link className="btn" href={bookHref}>
              {t.book.label}
            </Link>
            <a className="btn btn--line" href="#services">
              {t.services}
            </a>
          </div>
        </div>
      </div>
      {on && (
        <FilmToggle paused={paused} onToggle={() => setPaused(!paused)} labels={labels} />
      )}
    </>
  );
}
