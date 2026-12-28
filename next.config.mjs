import { FR_PATHS } from './lib/routes.js';
import { GA_MEASUREMENT_ID } from './lib/integrations.js';

// Content Security Policy: what browsers may load and run on this site. Scripts and styles come from the
// site itself ('unsafe-inline' covers the small scripts Next.js writes into each page; a nonce would
// require rebuilding every page on each visit). Google Analytics is allowed only when it is switched on.
const ga = GA_MEASUREMENT_ID
  ? { script: ' https://www.googletagmanager.com', connect: ' https://*.google-analytics.com https://*.analytics.google.com https://*.googletagmanager.com', img: ' https://*.google-analytics.com https://*.googletagmanager.com' }
  : { script: '', connect: '', img: '' };
const CSP = [
  "default-src 'self'",
  `script-src 'self' 'unsafe-inline'${ga.script}`,
  "style-src 'self' 'unsafe-inline'",
  `img-src 'self' data:${ga.img}`,
  "font-src 'self'",
  `connect-src 'self'${ga.connect}`,
  "frame-ancestors 'none'",
  "form-action 'self'",
  "base-uri 'self'",
  "object-src 'none'",
  'upgrade-insecure-requests',
].join('; ');

const frPaths = Object.entries(FR_PATHS); // [internal English path, French address]

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  async redirects() {
    return [
      // French pages have French addresses: /fr/about → /fr/a-propos (query strings, e.g. cancel tokens, are kept).
      ...frPaths.map(([internal, fr]) => ({ source: `/fr${internal}`, destination: `/fr${fr}`, permanent: true })),
      // A French address with the English prefix: /en/a-propos → /en/about.
      ...frPaths.map(([internal, fr]) => ({ source: `/en${fr}`, destination: `/en${internal}`, permanent: true })),
      // "Our approach" is now part of the About page.
      { source: '/en/approach', destination: '/en/about', permanent: true },
      { source: '/fr/approach', destination: `/fr${FR_PATHS['/about']}`, permanent: true },
      { source: '/approach', destination: '/about', permanent: true },
    ];
  },
  async rewrites() {
    return {
      // Serve each French address from its page (which lives at the English path).
      beforeFiles: frPaths.map(([internal, fr]) => ({ source: `/fr${fr}`, destination: `/fr${internal}` })),
    };
  },
  async headers() {
    return [
      {
        source: '/:path*',
        headers: [
          { key: 'X-Content-Type-Options', value: 'nosniff' },
          { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
          { key: 'X-Frame-Options', value: 'DENY' },
          { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=()' },
          // Browsers always use HTTPS for this domain for a year (subdomains not included).
          { key: 'Strict-Transport-Security', value: 'max-age=31536000' },
          { key: 'Content-Security-Policy', value: CSP },
        ],
      },
    ];
  },
};

export default nextConfig;
