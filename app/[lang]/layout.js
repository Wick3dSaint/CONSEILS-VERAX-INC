import { Cormorant, Hanken_Grotesk } from 'next/font/google';
import { notFound } from 'next/navigation';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import CookieConsent from '@/components/CookieConsent';
import { ANALYTICS_ENABLED, GA_MEASUREMENT_ID, GOOGLE_BUSINESS_PROFILE_URL, GOOGLE_SITE_VERIFICATION } from '@/lib/integrations';
import { SITE_URL, getContent, hasLocale, localePath, locales } from '@/lib/i18n';
import './site.css';

// The Ledger design's type: Cormorant for headings, Hanken Grotesk for text (both free, from Google Fonts,
// downloaded at build time and served from this site).
const cormorant = Cormorant({ subsets: ['latin'], weight: ['300', '400', '500'], display: 'swap', variable: '--font-cormorant' });
const hanken = Hanken_Grotesk({ subsets: ['latin'], weight: ['400', '500', '600'], display: 'swap', variable: '--font-hanken' });

// Pre-built and refreshed in the background at most once a minute; saving in the admin portal refreshes it at once.
export const revalidate = 60;

/** Both languages are pre-built. */
export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

export async function generateMetadata({ params }) {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  const { site } = await getContent(lang);
  return {
    metadataBase: new URL(SITE_URL),
    title: { default: site.name, template: `%s · ${site.name}` },
    description: site.description,
    applicationName: site.name,
    openGraph: {
      type: 'website',
      siteName: site.name,
      locale: lang === 'fr' ? 'fr_CA' : 'en_CA',
      description: site.description,
    },
    twitter: { card: 'summary_large_image' },
    // Google Search Console ownership check (lib/integrations.js).
    ...(GOOGLE_SITE_VERIFICATION ? { verification: { google: GOOGLE_SITE_VERIFICATION } } : {}),
  };
}

/**
 * Who the firm is, in the structured form search engines read (schema.org).
 * Only facts shown on the site; no street address, since none is published.
 */
function firmData(dict, lang) {
  const { site, services } = dict;
  return {
    '@context': 'https://schema.org',
    '@type': 'AccountingService',
    '@id': `${SITE_URL}/#firm`,
    name: site.name,
    legalName: site.legalName,
    url: `${SITE_URL}${localePath(lang, '/')}`,
    image: `${SITE_URL}${localePath(lang, '/opengraph-image')}`,
    description: site.description,
    email: site.email,
    telephone: `+1-${site.phone}`,
    areaServed: [
      { '@type': 'State', name: 'Ontario' },
      { '@type': 'State', name: 'Québec' },
    ],
    openingHoursSpecification: {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
      opens: '09:00',
      closes: '17:00',
    },
    ...(GOOGLE_BUSINESS_PROFILE_URL ? { sameAs: [GOOGLE_BUSINESS_PROFILE_URL] } : {}),
    knowsLanguage: ['fr', 'en'],
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: dict.navigation.allServices.label,
      itemListElement: services.map((s) => ({
        '@type': 'Offer',
        itemOffered: { '@type': 'Service', name: s.title, url: `${SITE_URL}${localePath(lang, `/services#${s.id}`)}` },
      })),
    },
  };
}

export const viewport = {
  themeColor: '#0c1322',
};

export default async function RootLayout({ children, params }) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const dict = await getContent(lang);

  return (
    <html lang={dict.site.locale} className={`${cormorant.variable} ${hanken.variable}`}>
      <body>
        <a className="skip-link" href="#main">
          {dict.ui.skipLink}
        </a>
        {/* Analytics consent comes early in the reading order, though it shows at the bottom of the screen. */}
        {ANALYTICS_ENABLED && (
          <CookieConsent id={GA_MEASUREMENT_ID} copy={dict.legal.consent} policyHref={localePath(lang, '/cookies')} />
        )}
        <Header dict={dict} lang={lang} />
        <main id="main" tabIndex={-1}>
          {children}
        </main>
        <Footer dict={dict} lang={lang} />
        <script
          type="application/ld+json"
          // JSON with "<" escaped, so it can't close the script tag.
          dangerouslySetInnerHTML={{ __html: JSON.stringify(firmData(dict, lang)).replace(/</g, '\\u003c') }}
        />
      </body>
    </html>
  );
}
