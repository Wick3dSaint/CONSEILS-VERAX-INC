# Third-party notices and image rights

Checked on 2026-12-29. Re-check whenever an image, font, data source or package is added.

## Images

| Asset | Where | Rights |
| --- | --- | --- |
| Logo: wordmark and V mark (`components/Logo.js`, `app/icon.svg`) | Header, footer, favicon, share image, admin | From the firm's Ledger design files (SVG code). |
| Pictures and landing film (`public/media/`: `cabinet-comptable-fiscalite-conseils-verax` (landing book), `a-propos-conseils-verax-comptable-quebec-ontario` (stairs)) | Home, About | Computer-rendered for the firm's Ledger design. The design notes say the films were "modelled and rendered for Conseils Verax"; the firm's owner confirmed on 2026-12-29 that the pictures and film were made for the firm. |
| Service pictures and loops: tax forms (English and French), tax-planning calendar, controller's calculator keys, advisory coin columns | Home, Services | Computer-rendered in the firm's design session. The firm's owner confirmed on 2026-12-30 that these clips were made for Conseils Verax with no third-party footage. The tax forms are samples ("for illustration") with invented figures. |
| Financial Reporting picture and loop (English and French), Bookkeeping picture and loop (English and French) | Home, Services | Drawn in code for Conseils Verax (`scripts/art/reporting-film.html` with `render-film.cjs`; `scripts/art/ledger-film.html` with `ledger-pages.js` and `render-ledger.cjs`, which use three.js (MIT) and the Caveat font (SIL Open Font License) to draw; neither is shipped with the site). Original work; the figures are invented. |
| Service and interface icons (`components/Icon.js`) | Clients page (switched off) | Drawn for this site (original SVG code). |
| Share image (`app/[lang]/opengraph-image.js`) | Link previews | Generated from the site's own text and logo. |

There are **no stock photos or third-party illustrations** on the site. Before adding any (including a
portrait), keep proof of the right to use it: the photographer's licence or written permission, and the
consent of any person shown.

## Code adapted from others

| Code | Licence |
| --- | --- |
| Scroll reveal, picture panels and title animation (`components/RevealText.js`, `Panels.js`, home page title), adapted from React Bits by David Haz | MIT + Commons Clause: may be used as part of a website; the components themselves may not be sold or redistributed. |

## Fonts

| Font | Use | Licence |
| --- | --- | --- |
| Cormorant and Hanken Grotesk (`next/font/google`, served from this site; `assets/fonts/Cormorant-300.ttf`) | Public pages; share image | SIL Open Font License 1.1 — copy in `assets/fonts/OFL-Cormorant.txt`. Commercial use allowed. |
| Inter (`next/font/google`, served from this site; `assets/fonts/Inter-400.woff`, `Inter-600.woff`) | Admin portal; share image | SIL Open Font License 1.1 — copy in `assets/fonts/OFL-LICENSE.txt`. Commercial use allowed. |

## Data

| Data | Use | Licence |
| --- | --- | --- |
| DB-IP *IP to City Lite* (Québec ranges only, `lib/geo/quebec-ranges.json`) | Showing French first to visitors in Québec | Creative Commons Attribution 4.0. The footer link “IP data: DB-IP” is the required attribution — keep it. |

## Software packages (shipped with the site)

All production dependencies use licences that allow commercial use:

- **Direct:** next (MIT), react and react-dom (MIT), nodemailer (MIT-0), mysql2 (MIT), uqr (MIT).
- **Indirect:** mostly MIT, Apache-2.0, ISC, BSD-3-Clause and 0BSD; `caniuse-lite` (CC-BY-4.0, build data).
- `sharp`'s `libvips` binaries (LGPL-3.0-or-later) are used by Next.js on the server, unmodified — permitted.

To list them again: `npm ls --omit=dev --all`.
