/**
 * The Conseils Verax marks (Ledger design).
 * - Wordmark: a small "CONSEILS" above "VERAX", the A's crossbar replaced by a gold dot.
 * - LogoMark: the V of the wordmark with its gold dot, for small places (icon, confirmations, admin).
 *
 * Pass `label` when the mark carries meaning on its own; otherwise it is decorative.
 */
export function Wordmark({ width = 130.9, height = 24 }) {
  return (
    <svg width={width} height={height} viewBox="-1 -1 556.4 102" aria-hidden="true">
      <path
        d="M2.2 2.2L42.2 97.8L82.2 2.2M184.2 2.2H134.2V97.8H184.2M134.2 50H176.2M240.2 97.8V2.2H266.4A25.8 25.8 0 0 1 266.4 53.8H240.2M267.2 53.8L292.2 97.8M342.2 97.8L382.2 2.2L422.2 97.8M476.2 2.2L552.2 97.8M552.2 2.2L476.2 97.8"
        fill="none"
        stroke="currentColor"
        strokeWidth="6.4"
        strokeLinecap="square"
        strokeMiterlimit="12"
      />
      <circle cx="382.2" cy="69" r="8.6" fill="var(--accent, #d3ac6c)" />
    </svg>
  );
}

export function LogoMark({ frame = 'currentColor', bubble = '#d3ac6c', width = 34, height = 34, label, className }) {
  const a11y = label ? { role: 'img', 'aria-label': label } : { 'aria-hidden': 'true' };
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 90 100" width={width} height={height} className={className} {...a11y}>
      <path d="M3.3 96.7L43.3 3.3L83.3 96.7" fill="none" stroke={frame} strokeWidth="6.6" strokeLinecap="square" strokeMiterlimit="12" />
      <circle cx="43.3" cy="69" r="8.8" fill={bubble} />
    </svg>
  );
}
