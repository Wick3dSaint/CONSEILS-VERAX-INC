'use client';

import { useEffect, useRef, useState } from 'react';

/**
 * A service's picture that comes alive: the still, then its loop on top. The loop is only downloaded once
 * the picture is both on screen and the one being shown, and it stops whenever either is no longer true.
 */
export default function ServiceClip({ src, alt = '', className = '', active, allowed, paused }) {
  const box = useRef(null);
  const film = useRef(null);
  const [visible, setVisible] = useState(false);
  const [wanted, setWanted] = useState(false);
  const [showing, setShowing] = useState(false);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver((entries) => setVisible(entries.at(-1).isIntersecting));
    observer.observe(box.current);
    return () => observer.disconnect();
  }, []);

  const play = allowed && active && visible && !paused;
  if (play && !wanted) setWanted(true);
  const mounted = wanted && allowed && !failed;

  useEffect(() => {
    if (!film.current) return;
    if (play) film.current.play().catch(() => {});
    else film.current.pause();
  }, [play, mounted]);

  return (
    <div ref={box} className={`clip ${className}`.trim()}>
      <img src={`${src}.jpg`} alt={alt} width="1100" height="1100" loading="lazy" />
      {mounted && (
        <video
          ref={film}
          src={`${src}.mp4`}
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
  );
}
