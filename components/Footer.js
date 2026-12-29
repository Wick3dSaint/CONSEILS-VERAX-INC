import Link from 'next/link';
import { localePath } from '@/lib/i18n';
import { EmailLink, PhoneLink } from './ContactDetails';
import { CookieSettingsButton } from './CookieConsent';
import { ANALYTICS_ENABLED } from '@/lib/integrations';
import { Wordmark } from './Logo';

export default function Footer({ dict, lang }) {
  const { footer, services, site, legal } = dict;
  // Pages are refreshed every minute, so the year changes by itself on January 1.
  const year = new Date().getFullYear();

  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="footer-top">
          <div className="footer-brand">
            <p className="footer-logo" aria-hidden="true">
              <span>Conseils</span>
              <Wordmark width={110.7} height={20} />
            </p>
            <p className="footer-tagline">{site.signoff}</p>
          </div>

          <section aria-labelledby="footer-services">
            <h2 id="footer-services" className="footer-heading">
              {footer.servicesHeading}
            </h2>
            <ul className="footer-list">
              {services.map((s) => (
                <li key={s.id}>
                  <Link className="ul" href={localePath(lang, `/services#${s.id}`)}>
                    {s.shortLabel}
                  </Link>
                </li>
              ))}
            </ul>
          </section>

          <section aria-labelledby="footer-firm">
            <h2 id="footer-firm" className="footer-heading">
              {footer.firmHeading}
            </h2>
            <ul className="footer-list">
              {footer.firmLinks.map((l) => (
                <li key={l.href}>
                  <Link className="ul" href={localePath(lang, l.href)}>
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </section>

          <section aria-labelledby="footer-contact">
            <h2 id="footer-contact" className="footer-heading">
              {footer.contactHeading}
            </h2>
            <ul className="footer-list">
              <li>
                <EmailLink email={site.email} />
              </li>
              <li>
                <PhoneLink phone={site.phone} />
              </li>
              <li>{site.hours}</li>
              <li>{site.area}</li>
              {site.googleProfile && (
                <li>
                  <a href={site.googleProfile} rel="noopener noreferrer">
                    {footer.googleProfile}
                  </a>
                </li>
              )}
            </ul>
          </section>
        </div>

        <div className="footer-bottom">
          <p>
            © {year} {site.legalName} {footer.rights}
          </p>
          <nav aria-label={legal.footerLabel}>
            <ul className="footer-legal">
              {legal.links.map((l) => (
                <li key={l.href}>
                  <Link className="ul" href={localePath(lang, l.href)}>
                    {l.label}
                  </Link>
                </li>
              ))}
              {ANALYTICS_ENABLED && (
                <li>
                  <CookieSettingsButton label={legal.consent.settings} />
                </li>
              )}
            </ul>
          </nav>
          {/* Link back required by the DB-IP Lite license (CC BY 4.0); the data picks French for Québec visitors.
              Kept as small as it can be while staying readable. */}
          <p className="geo-credit">
            <a href="https://db-ip.com">{footer.geoAttribution}</a>
          </p>
        </div>
      </div>
    </footer>
  );
}
