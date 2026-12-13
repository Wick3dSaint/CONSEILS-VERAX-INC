# Third-party notices and image rights

Checked on 2026-12-13. Re-check whenever an image, font, data source or package is added.

## Images

| Asset | Where | Rights |
| --- | --- | --- |
| Level logo (`components/Logo.js`, `app/icon.svg`) | Header, favicon, share image | Drawn for Conseils Verax for this site (original SVG code). |
| Service and interface icons (`components/Icon.js`) | Throughout | Drawn for this site (original SVG code). |
| Spirit-level animation (`components/Level.js`) | Home, About | Drawn for this site (original SVG code). |
| Share image (`app/[lang]/opengraph-image.js`) | Link previews | Generated from the site's own text and logo. |

There are **no photographs, stock images or third-party illustrations** on the site. Before adding any
(including a portrait), keep proof of the right to use it: the photographer's licence or written permission,
and the consent of any person shown.

## Fonts

| Font | Use | Licence |
| --- | --- | --- |
| Inter (`next/font/google`, served from this site; `assets/fonts/Inter-400.woff`, `Inter-600.woff`) | All text; share image | SIL Open Font License 1.1 — copy in `assets/fonts/OFL-LICENSE.txt`. Commercial use allowed. |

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
