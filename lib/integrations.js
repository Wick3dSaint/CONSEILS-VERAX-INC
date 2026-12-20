/**
 * Google services. None of these values is a secret: each ends up in the public page.
 * Leave a value empty to keep that feature switched off.
 */

// Google Analytics 4 Measurement ID, e.g. 'G-ABC123XYZ'. While empty, no analytics code, no consent banner,
// and the privacy and cookie policies say there are no analytics cookies. Once set, all three switch on together.
export const GA_MEASUREMENT_ID = '';

// Google Search Console "HTML tag" verification code: only the content="…" value of the tag Google shows.
export const GOOGLE_SITE_VERIFICATION = '';

// The Google Business Profile's public link (e.g. a https://g.page/… or https://maps.app.goo.gl/… address).
// Once set, the footer links to it and Google's business data on the site points to it.
export const GOOGLE_BUSINESS_PROFILE_URL = '';

export const ANALYTICS_ENABLED = /^G-[A-Z0-9]+$/.test(GA_MEASUREMENT_ID);

/** Content blocks marked `requires: 'analytics'` or `requires: 'no-analytics'` follow this switch. */
export const CONTENT_FLAGS = { analytics: ANALYTICS_ENABLED, 'no-analytics': !ANALYTICS_ENABLED };

/** Removes, at any depth, list entries whose `requires` flag is off. */
export function pruneByFlags(value, flags = CONTENT_FLAGS) {
  if (Array.isArray(value)) {
    return value
      .filter((v) => !(v && typeof v === 'object' && !Array.isArray(v) && 'requires' in v && !flags[v.requires]))
      .map((v) => pruneByFlags(v, flags));
  }
  if (value && typeof value === 'object') {
    return Object.fromEntries(Object.entries(value).map(([k, v]) => [k, pruneByFlags(v, flags)]));
  }
  return value;
}
