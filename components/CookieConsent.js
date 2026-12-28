'use client';

import Link from 'next/link';
import { useEffect, useId, useState } from 'react';

/**
 * Consent for Google Analytics (Québec Law 25: tracking off by default, on only after the visitor agrees).
 * - Nothing from Google is loaded, and no analytics cookie is set, until "Accept".
 * - "Accept" and "Refuse" are equally prominent; the choice is kept in a `consent` cookie for 6 months.
 * - "Cookie settings" in the footer reopens the banner; refusing after accepting stops analytics and
 *   deletes its cookies.
 * Rendered only when a Measurement ID is set (lib/integrations.js).
 */

const COOKIE = 'consent';
const MAX_AGE = 60 * 60 * 24 * 182; // about 6 months
export const OPEN_EVENT = 'verax:cookie-settings';

function readChoice() {
  const m = document.cookie.match(/(?:^|;\s*)consent=(analytics|none)/);
  return m ? m[1] : null;
}

function saveChoice(value) {
  const secure = window.location.protocol === 'https:' ? '; secure' : '';
  document.cookie = `${COOKIE}=${value}; path=/; max-age=${MAX_AGE}; samesite=lax${secure}`;
}

function loadAnalytics(id) {
  if (window.__veraxAnalytics) return;
  window.__veraxAnalytics = true;
  window[`ga-disable-${id}`] = false;
  window.dataLayer = window.dataLayer || [];
  window.gtag = function gtag() {
    // eslint-disable-next-line prefer-rest-params
    window.dataLayer.push(arguments);
  };
  window.gtag('js', new Date());
  window.gtag('config', id, {
    // Statistics only: no Google signals, no ad personalization; cookies kept 13 months at most.
    allow_google_signals: false,
    allow_ad_personalization_signals: false,
    // Page address without its query string (never send codes such as cancellation links).
    page_location: window.location.origin + window.location.pathname,
    cookie_expires: 60 * 60 * 24 * 395,
  });
  const s = document.createElement('script');
  s.async = true;
  s.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(id)}`;
  document.head.appendChild(s);
}

function stopAnalytics(id) {
  window[`ga-disable-${id}`] = true;
  const host = window.location.hostname;
  const domains = ['', host, `.${host}`, `.${host.split('.').slice(-2).join('.')}`];
  for (const name of document.cookie.split(';').map((c) => c.split('=')[0].trim())) {
    if (!name.startsWith('_ga')) continue;
    for (const d of domains) {
      document.cookie = `${name}=; path=/; max-age=0${d ? `; domain=${d}` : ''}`;
    }
  }
}

export default function CookieConsent({ id, copy, policyHref }) {
  const [open, setOpen] = useState(false);
  const titleId = useId();

  useEffect(() => {
    const choice = readChoice();
    if (choice === 'analytics') loadAnalytics(id);
    else if (!choice) setOpen(true);
    const reopen = () => setOpen(true);
    window.addEventListener(OPEN_EVENT, reopen);
    return () => window.removeEventListener(OPEN_EVENT, reopen);
  }, [id]);

  if (!open) return null;

  const choose = (value) => {
    const before = readChoice();
    saveChoice(value);
    if (value === 'analytics') loadAnalytics(id);
    else if (before === 'analytics' || window.__veraxAnalytics) stopAnalytics(id);
    setOpen(false);
  };

  return (
    <section className="consent-banner" role="region" aria-labelledby={titleId}>
      <div className="consent-banner__inner">
        <div className="consent-banner__text">
          <h2 id={titleId} className="consent-banner__title">
            {copy.title}
          </h2>
          <p>
            {copy.text}{' '}
            <Link href={policyHref}>{copy.policyLink}</Link>
          </p>
        </div>
        <div className="consent-banner__actions">
          <button type="button" className="pill pill--black" onClick={() => choose('none')}>
            {copy.refuse}
          </button>
          <button type="button" className="pill pill--black" onClick={() => choose('analytics')}>
            {copy.accept}
          </button>
        </div>
      </div>
    </section>
  );
}

/** Footer link that reopens the banner. */
export function CookieSettingsButton({ label }) {
  return (
    <button type="button" className="footer-settings button-reset" onClick={() => window.dispatchEvent(new Event(OPEN_EVENT))}>
      {label}
    </button>
  );
}
