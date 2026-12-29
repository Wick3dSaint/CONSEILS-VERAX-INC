import Link from 'next/link';

/** A link with an arrow that slides on hover. `label` gives screen readers the full context. */
export default function ArrowLink({ href, label, children }) {
  return (
    <Link className="arrowlink" href={href} aria-label={label}>
      {children}
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M5 12h14M13 6l6 6-6 6" />
      </svg>
    </Link>
  );
}
