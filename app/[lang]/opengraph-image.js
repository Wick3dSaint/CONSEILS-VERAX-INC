import { readFile } from 'node:fs/promises';
import { join } from 'node:path';
import { ImageResponse } from 'next/og';
import { getDictionary, hasLocale } from '@/lib/i18n';
import { WORDMARK_CLIP, WORDMARK_DOT, WORDMARK_PATHS, WORDMARK_VIEWBOX } from '@/components/Logo';

// The picture shown when a link to the site is shared (messages, LinkedIn, Facebook…).
export const alt = 'Conseils Verax';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

const INK = '#efe9dd';
const GOLD = '#d3ac6c';

export default async function Image({ params }) {
  const { lang } = await params;
  const dict = getDictionary(hasLocale(lang) ? lang : 'en');
  const title = dict.home.hero.title.map((line) => line.join(' '));
  const groups = dict.serviceGroups.map((g) => g.title).join('  ·  ');
  // Cormorant and Inter (both SIL Open Font License, see assets/fonts).
  const file = (name) => readFile(join(process.cwd(), 'assets/fonts', name));
  // If the font files are ever missing, fall back to the default font rather than failing.
  const fonts = await Promise.all([file('Cormorant-300.ttf'), file('Inter-400.woff'), file('Inter-600.woff')])
    .then(([serif, regular, semibold]) => [
      { name: 'Cormorant', data: serif, weight: 300, style: 'normal' },
      { name: 'Inter', data: regular, weight: 400, style: 'normal' },
      { name: 'Inter', data: semibold, weight: 600, style: 'normal' },
    ])
    .catch(() => undefined);

  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          padding: '68px 80px',
          background: '#0c1322',
          color: INK,
          fontFamily: 'Inter',
        }}
      >
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          <span style={{ fontSize: 18, fontWeight: 600, letterSpacing: '0.32em' }}>CONSEILS</span>
          <svg width="199.3" height="36" viewBox={WORDMARK_VIEWBOX}>
            <defs>
              <clipPath id="verax-cap">
                <rect {...WORDMARK_CLIP} />
              </clipPath>
            </defs>
            <g clipPath="url(#verax-cap)" fill="none" stroke={INK} strokeWidth="6.4" strokeLinecap="butt" strokeLinejoin="miter" strokeMiterlimit="12">
              {WORDMARK_PATHS.map((d) => (
                <path key={d} d={d} />
              ))}
            </g>
            <circle {...WORDMARK_DOT} fill={GOLD} />
          </svg>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', fontFamily: 'Cormorant', fontSize: 150, fontWeight: 300, lineHeight: 0.9, letterSpacing: '-0.025em' }}>
          {title.map((line) => (
            <span key={line}>{line}</span>
          ))}
        </div>
        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 26, color: '#abb1c0', borderTop: `1px solid ${GOLD}`, paddingTop: 22 }}>
          <span>{groups}</span>
          <span style={{ color: GOLD }}>conseilsverax.ca</span>
        </div>
      </div>
    ),
    {
      ...size,
      fonts,
    },
  );
}
