/**
 * The Conseils Verax marks (Ledger design).
 * - Wordmark: a small "CONSEILS" above "VERAX", the A's crossbar replaced by a gold dot.
 * - LogoMark: the V of the wordmark with its gold dot, for small places (icon, confirmations, admin).
 *
 * Pass `label` when the mark carries meaning on its own; otherwise it is decorative.
 */
import { useId } from 'react';

/*
 * Every stroke ends flat on the cap line or the baseline, like a typeface: the slanted strokes run
 * past those lines and a clip cuts them off level (square caps at an angle looked chipped up close).
 * Shared by the share image (app/[lang]/opengraph-image.js) and the browser icon (app/icon.svg).
 */
export const WORDMARK_VIEWBOX = '-4 -1 564.8 102';
export const WORDMARK_CLIP = { x: -10, y: -1, width: 590, height: 102 };
export const WORDMARK_PATHS = [
  'M-2.07 -8L42.2 97.8L86.47 -8', // V
  'M184.2 2.2H134.2V97.8H184.2M134.2 50H176.2', // E
  'M240.2 101V2.2H266.4A25.8 25.8 0 0 1 266.4 53.8H240.2M262 53.8L299.2 108', // R
  'M337.93 108L382.2 2.2L426.47 108', // A
  'M468.1 -8L560.3 108M560.3 -8L468.1 108', // X
];
export const WORDMARK_DOT = { cx: 382.2, cy: 69, r: 8.6 };

export const MARK_VIEWBOX = '-2 0 92 100';
export const MARK_PATH = 'M-1.54 108L43.3 3.3L88.14 108';
export const MARK_DOT = { cx: 43.3, cy: 69, r: 8.8 };

export function Wordmark({ width = 132.9, height = 24 }) {
  const clip = useId();
  return (
    <svg width={width} height={height} viewBox={WORDMARK_VIEWBOX} aria-hidden="true">
      <defs>
        <clipPath id={clip}>
          <rect {...WORDMARK_CLIP} />
        </clipPath>
      </defs>
      <g clipPath={`url(#${clip})`} fill="none" stroke="currentColor" strokeWidth="6.4" strokeLinecap="butt" strokeLinejoin="miter" strokeMiterlimit="12">
        {WORDMARK_PATHS.map((d) => (
          <path key={d} d={d} />
        ))}
      </g>
      <circle {...WORDMARK_DOT} fill="var(--accent, #d3ac6c)" />
    </svg>
  );
}

export function LogoMark({ frame = 'currentColor', bubble = '#d3ac6c', width = 34, height = 34, label, className }) {
  const clip = useId();
  const a11y = label ? { role: 'img', 'aria-label': label } : { 'aria-hidden': 'true' };
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox={MARK_VIEWBOX} width={width} height={height} className={className} {...a11y}>
      <defs>
        <clipPath id={clip}>
          <rect x="-10" y="0" width="110" height="100" />
        </clipPath>
      </defs>
      <path d={MARK_PATH} clipPath={`url(#${clip})`} fill="none" stroke={frame} strokeWidth="6.6" strokeLinecap="butt" strokeLinejoin="miter" strokeMiterlimit="12" />
      <circle {...MARK_DOT} fill={bubble} />
    </svg>
  );
}
