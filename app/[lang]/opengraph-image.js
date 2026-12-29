import { readFile } from 'node:fs/promises';
import { join } from 'node:path';
import { ImageResponse } from 'next/og';
import { getDictionary, hasLocale } from '@/lib/i18n';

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
          <svg width="196" height="36" viewBox="-1 -1 556.4 102">
            <path
              d="M2.2 2.2L42.2 97.8L82.2 2.2M184.2 2.2H134.2V97.8H184.2M134.2 50H176.2M240.2 97.8V2.2H266.4A25.8 25.8 0 0 1 266.4 53.8H240.2M267.2 53.8L292.2 97.8M342.2 97.8L382.2 2.2L422.2 97.8M476.2 2.2L552.2 97.8M552.2 2.2L476.2 97.8"
              fill="none"
              stroke={INK}
              strokeWidth="6.4"
              strokeLinecap="square"
              strokeMiterlimit="12"
            />
            <circle cx="382.2" cy="69" r="8.6" fill={GOLD} />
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
