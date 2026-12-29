'use client';

import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';

// The still is always there. The film is only fetched when the visitor hasn't
// asked for reduced motion or reduced data, and it pauses off screen.
export default function HeroFilm({ t, labels, bookHref, children }) {
  const ref = useRef(null);
  const [allowed, setAllowed] = useState(false);
  const [paused, setPaused] = useState(false);
  const [visible, setVisible] = useState(true);
  const [showing, setShowing] = useState(false);

  useEffect(() => {
    const query = matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => setAllowed(!query.matches && !navigator.connection?.saveData);
    update();
    query.addEventListener('change', update);
    return () => query.removeEventListener('change', update);
  }, []);

  useEffect(() => {
    const film = ref.current;
    if (!film) return undefined;
    const observer = new IntersectionObserver((entries) => setVisible(entries.at(-1).isIntersecting));
    observer.observe(film);
    return () => observer.disconnect();
  }, [allowed]);

  useEffect(() => {
    const film = ref.current;
    if (!film) return;
    if (visible && !paused) film.play().catch(() => {});
    else film.pause();
  }, [allowed, visible, paused]);

  return (
    <>
      <div className="hero-media">
        <img src="/media/ledger.jpg" alt={t.imageAlt} width="1760" height="1100" fetchPriority="high" />
        {allowed && (
          <video
            ref={ref}
            src="/media/ledger.mp4"
            className={showing ? 'is-playing' : undefined}
            muted
            loop
            playsInline
            preload="auto"
            aria-hidden="true"
            tabIndex={-1}
            onPlaying={() => setShowing(true)}
            onError={() => setAllowed(false)}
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
      {allowed && (
        <button type="button" className="hero-toggle" onClick={() => setPaused(!paused)} aria-label={paused ? labels.play : labels.pause}>
          <svg width="12" height="12" viewBox="0 0 14 14" fill="currentColor" aria-hidden="true">
            {paused ? (
              <path d="M3.5 2v10l8-5z" />
            ) : (
              <path d="M3.5 2h1a1 1 0 0 1 1 1v8a1 1 0 0 1-1 1h-1a1 1 0 0 1-1-1V3a1 1 0 0 1 1-1zM9.5 2h1a1 1 0 0 1 1 1v8a1 1 0 0 1-1 1h-1a1 1 0 0 1-1-1V3a1 1 0 0 1 1-1z" />
            )}
          </svg>
        </button>
      )}
    </>
  );
}
