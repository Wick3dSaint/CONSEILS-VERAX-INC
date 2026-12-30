/** Round pause / play button for a looping film. labels: { pause, play } */
export default function FilmToggle({ paused, onToggle, labels, className = 'film-toggle' }) {
  return (
    <button type="button" className={className} onClick={onToggle} aria-label={paused ? labels.play : labels.pause}>
      <svg width="12" height="12" viewBox="0 0 14 14" fill="currentColor" aria-hidden="true">
        {paused ? (
          <path d="M3.5 2v10l8-5z" />
        ) : (
          <path d="M3.5 2h1a1 1 0 0 1 1 1v8a1 1 0 0 1-1 1h-1a1 1 0 0 1-1-1V3a1 1 0 0 1 1-1zM9.5 2h1a1 1 0 0 1 1 1v8a1 1 0 0 1-1 1h-1a1 1 0 0 1-1-1V3a1 1 0 0 1 1-1z" />
        )}
      </svg>
    </button>
  );
}
