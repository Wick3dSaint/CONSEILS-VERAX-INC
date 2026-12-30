# Conseils Verax Inc. — website

Marketing website for **Conseils Verax Inc.**, an accounting, tax and advisory firm serving Ontario and Québec.
*Verax* is Latin for *truthful*. The public pages use the "Ledger" design (dark navy, cream and gold); the logo is
"Conseils" above "VERAX", the A marked with a gold dot.

Built with **Next.js 16 (App Router)**, **React 19** and JavaScript, styled with plain CSS
(`app/[lang]/site.css` for the public pages, `app/globals.css` for the admin portal), in French and English. It has no Tailwind and no UI libraries. Its extra dependencies are `nodemailer` (sends email through your own mailbox), `mysql2` (stores bookings and settings in your Hostinger database) and `uqr` (draws the two-step verification QR code).

## Running the site

Requires **Node.js 20.9 or later**.

```bash
npm install
```

```bash
npm run dev
```

The development server runs at http://localhost:3000.

To build and serve a production version:

```bash
npm run build
```

```bash
npm start
```

The fonts (Cormorant and Hanken Grotesk on the public pages, Inter in the admin portal) are downloaded from Google Fonts **at build time** by `next/font` and then self-hosted, so
visitors' browsers never contact Google. The build machine needs internet access.

## Where things live

| What | Where |
| --- | --- |
| **English copy** (all text, services, navigation, form messages) | `lib/content/en.js` |
| **French copy** (same structure) | `lib/content/fr.js` |
| French items awaiting the firm's translation | `TRANSLATIONS.md` (generated) |
| Language helpers (URLs, metadata, dictionaries) | `lib/i18n.js` |
| Language choice for visitors (cookie → Québec IP → browser → English) | `proxy.js` |
| Québec IP ranges and lookup | `lib/geo/quebec-ranges.json`, `lib/geo/quebec.js` |
| Public pages: styles and design tokens (colours, type, spacing) | `app/[lang]/site.css` (tokens at the top) |
| Admin portal styles | `app/globals.css` |
| Pages (one file serves both languages) | `app/[lang]/page.js` (home), `app/[lang]/services`, `…/about` (About us, including our approach; `/approach` redirects there), `…/clients` (switched off for now: set `SHOW_CLIENTS` in `lib/i18n.js` to `true` to bring back the page, the home page's “Who we serve” section and their links; `/clients` redirects to Services meanwhile), `…/contact` |
| Contact form (browser side) | `components/ContactForm.js` |
| Contact form endpoint | `app/api/contact/route.js` (email sending: `lib/mailer.js`) |
| Form validation, shared by the form and the endpoint | `lib/validation.js` |
| Logo (wordmark and V mark) | `components/Logo.js` |
| Landing film, picture panels, services list with its changing picture, statement that lights up on scroll | `components/HeroFilm.js`, `Panels.js`, `ServiceEntries.js`, `ServiceClip.js`, `RevealText.js` |
| Pictures and film | `public/media/` (which picture goes with which service: `lib/service-pictures.js`; each has a still `.jpg` and a silent loop `.mp4` that starts on that still; the tax forms, the financial statement and the bookkeeping journal have an English and a French version; browsers keep these files for a week, so give a changed picture a new name. The Financial Reporting and Bookkeeping loops are drawn in code in `scripts/art/`; re-render the first with `node scripts/art/render-film.cjs en` and `fr`) |
| Email signature logos | `public/email/` (`conseils-verax-logo.png` on navy, `conseils-verax-logo-clair.png` on white), loaded by every email sent with the Outlook signature: keep these files and their names |
| Language switcher | `components/LanguageSwitcher.js` |
| Online booking (rules, holidays, storage, emails) | `lib/booking/`, page `app/[lang]/book`, widget `components/BookingWidget.js` |
| Admin portal (settings, bookings, security) | `app/admin`, `components/admin/`, `app/api/admin/`, `lib/admin/auth.js`, `lib/settings.js` |
| Icons | `components/Icon.js` |
| Favicon | `app/icon.svg` |

To change any wording, edit `lib/content/en.js` (English) or `lib/content/fr.js` (French); you don't need to
touch the page files. Headlines with a grey second half are written as `{ lead, rest }`. The email and
phone are set once in `en.js` and reused by both languages.

Run `npm run i18n:check` after editing either file: it confirms the French file still matches the English
structure (so no text can go missing) and refreshes `TRANSLATIONS.md`.

## Languages

- Every page exists at `/fr/…` and `/en/…`. The **English**/**Français** button in the header switches to
  the same page in the other language and remembers the choice (a `lang` cookie, one year).
- Addresses without a language (`/`, `/services`, old links) are redirected by `proxy.js`:
  1. the visitor's saved choice, if any;
  2. **French for visitors in Québec**, located by IP address;
  3. otherwise their browser's preferred language, then English.
- Québec detection uses DB-IP's free *IP to City Lite* database (CC BY 4.0). Only the Québec ranges are
  kept, in `lib/geo/quebec-ranges.json`; visitor addresses are checked on our own server and never sent
  anywhere. It is approximate: VPNs and some mobile networks can be placed in the wrong province. The license
  requires the "IP Geolocation by DB-IP" link in the footer, so keep it.
- **Refresh the Québec ranges about once a month** (DB-IP releases monthly), then commit and push:

  ```bash
  npm run geo:update
  ```

- **French pages have French addresses**: `/fr/a-propos`, `/fr/reserver`, `/fr/reserver/annuler`
  (`/fr/services` and `/fr/contact` are already French). The map is `FR_PATHS` in
  `lib/routes.js`; pages stay in `app/[lang]/<english-name>`, `next.config.mjs` serves each French address from
  its page and redirects the English one, and every link (menu, language switcher, emails) goes through
  `localePath()`. To add one, add a line to `FR_PATHS`.
- French text the firm hasn't approved yet is wrapped in `pending('English', 'suggestion')` in
  `lib/content/fr.js`. The English shows on the French pages until then. The suggestions are never shown.

## Admin portal

Private settings page at **https://conseilsverax.ca/admin** (not linked from the site, hidden from search
engines, English only).

**First-time setup:** in hPanel, open **Websites → conseilsverax.ca → Node.js → Environment variables** and add
`ADMIN_PASSWORD` with a password of at least 12 characters. Then sign in at `/admin`.

| Tab | What you can do |
| --- | --- |
| Services | Switch each service on or off. A switched-off service disappears everywhere (home page, Services page, footer, contact form, “Often paired with”) in both languages, and its text is kept for later. Sentences that count or list services reword themselves (“Five ways…” → “Four ways…”, « Cinq façons… » → « Quatre façons… », and the search-engine descriptions). At least one service stays on. |
| Bookings | See upcoming consultations (and the past 30 days) and cancel one; the client and you are emailed. |
| Availability | Bookable days, start times, minimum notice, how far ahead people can book, and closed days or date ranges (vacations). Québec holidays stay closed automatically. Existing bookings are never changed: the portal lists any that fall outside new hours. |
| Contact details | Email, phone, office hours and reply time (hours and reply time in English and French) — used across the site and in booking emails. |
| Security | Turn two-step verification on or off (codes from an authenticator app). |

- Changes appear on the website within a few seconds.
- Security: 5 wrong sign-ins from one address (or 30 overall) lock sign-in for 15 minutes; sessions last 8
  hours; changing `ADMIN_PASSWORD` or two-step verification signs every session out.
- Settings are stored in the `site_settings` table; until something is saved, the defaults from
  `lib/content/` and `lib/booking/config.js` apply, and the site keeps working if the database is unreachable.
- How rewording works: in the content files, `[[email]]`, `[[phone]]`, `[[hours]]`, `[[responseTime]]`,
  `[[ServiceList]]` and `[[Count]]` are filled in from the settings, and `{ one: …, other: … }` picks the
  singular or plural sentence (`buildContent` in `lib/i18n.js`).

## Services menu

“Services” in the menu opens a dropdown of the services in three groups — Accounting, Taxation, Advisory
(Comptabilité, Fiscalité, Conseil) — with “All services” at the foot. The groups and which services sit in each
are `serviceGroups` in `lib/content/en.js` (French group names in `fr.js`). A service switched off in the admin
portal drops out of the menu, and a group with nothing left is hidden. A new service must be added to a group to
appear in the menu.

## About page

`/fr/about` and `/en/about` — About us and our approach on one page: the meaning of *verax* and a note from Jeff, who
you'll work with, the six commitments, how we work and the pledge. Content: `aboutPage` (title, note, team) and
`approach` (everything else) in `lib/content/en.js` and `fr.js`. The old `/approach` address redirects here
permanently. Still to supply: a professional designation, if any ([CONFIRM] — `credentials`, shown after the
title when filled in) and a photo (the logo stands in for now). Setting `aboutPage.draft` to `true` keeps the
page out of search engines.

## Online booking

Visitors book a free 30-minute first consultation at `/fr/book` or `/en/book`, or directly on the Contact
page (same calendar). Every "Book a consultation" button points to the booking page.

- **Availability** is edited in the admin portal (Availability tab): start times, days, notice, how far ahead,
  closed days. Defaults (10:00, 10:30, 11:00, 15:00, 16:00, 16:30, Monday to Friday, from tomorrow, 4 weeks) are in
  `lib/booking/config.js`. All times are Eastern Time (Montréal), with daylight saving handled automatically.
  One-time changes to settings already saved in the portal go in `MIGRATIONS` in `lib/settings.js`; each runs
  once (recorded in the `migrations` settings row), so later edits in the portal are never overridden.
- **Québec public holidays** are closed automatically every year (`lib/booking/holidays.js`): New Year's
  Day, Good Friday, Easter Monday, National Patriots' Day, Fête nationale, Canada Day, Labour Day,
  Thanksgiving and Christmas.
- **No double bookings:** the database allows only one active booking per slot, even if two people confirm
  at the same instant. One upcoming booking per email address.
- **Emails** (sent from the mailbox in `SMTP_USER`):
  - the client gets a confirmation in their language, with a calendar invitation and a cancellation link;
  - you get a notification with a calendar entry;
  - on cancellation, both of you are notified and the calendar entry is withdrawn.
- **Video calls:** the site doesn't create video links. Send the client the link yourself before the
  meeting; the confirmation email tells them to expect it.
- **Storage:** the MySQL database on Hostinger, read from the `DB_HOST`, `DB_PORT`, `DB_NAME`, `DB_USER` and
  `DB_PASSWORD` environment variables (Hostinger sets these when the database is created). The
  `bookings` table is created automatically. To see bookings, open the database in hPanel's phpMyAdmin.
  Cancelled bookings keep their row with `active` empty.
- If the database is unreachable, the page tells visitors to email or call instead.

## Speed (page caching)

Public pages are pre-built and served from a cache; each is rebuilt in the background at most once a minute
(`export const revalidate = 60`). **Saving in the admin portal rebuilds every page at once**
(`revalidatePath` in `app/api/admin/settings/route.js`), so changes still show immediately. Booking times are
always live (fetched from `/api/booking/slots`). The cancel page stays fully dynamic.

## Questions (FAQ)

- The Contact page ends with **Questions** (`contactPage.faq` in `lib/content/en.js` / `fr.js`). An answer
  with a `serviceId` is shown only while that service is switched on.


## Legal pages, consent and accessibility

- **Pages** (footer of every page): privacy policy, terms of use, cookie policy and accessibility statement, in
  both languages. Text in `lib/content/legal-en.js` and `legal-fr.js` (same structure; `npm run i18n:check`
  compares them); layout in `components/LegalPage.js`. **Drafts — have them reviewed by a lawyer**: see
  `LEGAL-REVIEW.md`. When a document changes, update `LEGAL_VERSION` and the dates at the top of both files.
- **Consent**: both forms require a ticked consent box linked to the privacy policy; the server refuses a
  submission without it, and the firm's notification email records the consent and the policy version.
- **No cookie banner**: the site only uses a functional language cookie and the owner's sign-in cookie. If an
  analytics or marketing tool is ever added, add a consent banner first (everything off by default).
- **Accessibility**: target WCAG 2.2 AA. Before publishing changes, check every page with axe (desktop, tablet,
  phone, 320 px), tab through with the keyboard, and keep text contrast at 4.5:1 or more.
- **Images and licences**: `THIRD-PARTY-NOTICES.md`. Only add images you have written rights to.

## Google services (Analytics, Search Console, Business Profile)

All three are switched on by filling in a value in `lib/integrations.js` (none of them is a secret), then
committing and pushing:

- **Google Analytics 4** — `GA_MEASUREMENT_ID` (e.g. `G-ABC123XYZ`). When set, a bilingual consent banner
  appears (Accept / Refuse, equal weight); Google's code is loaded **only after Accept**, with Google signals
  and ad personalization off and cookies kept 13 months. The choice is kept 6 months in a `consent` cookie;
  “Cookie settings” in the footer reopens the banner, and refusing deletes the `_ga` cookies. The privacy and
  cookie policies switch to their Analytics wording automatically (passages marked `requires: 'analytics'` in
  `lib/content/legal-*.js`). When switching it on, also update `LEGAL_VERSION` and the policy dates.
- **Search Console** — `GOOGLE_SITE_VERIFICATION`: the `content` value of the HTML tag Google shows for a
  *URL prefix* property (`https://conseilsverax.ca/`). Then click *Verify* and submit
  `https://conseilsverax.ca/sitemap.xml`. If Google can't see the tag (the bare domain redirects to `/fr` or
  `/en`), use the *HTML file* method instead: put the file Google gives in `public/`.
- **Search Console is verified with the HTML file method**: `public/google4dab660d50443a50.html` (served at
  `https://conseilsverax.ca/google4dab660d50443a50.html`). Keep this file: deleting it un-verifies the site.
- **Google Business Profile** — `GOOGLE_BUSINESS_PROFILE_URL`: the profile's public link. The footer then shows
  “Find us on Google” and the site's business data for Google points to the profile. No reviews are copied
  onto the site.

## Microsoft 365: Outlook calendar, Teams and email

When connected, every website booking is created in the firm's Outlook calendar and the client receives the
Outlook invitation (it replaces the website's own confirmation email). **Video calls get a Microsoft Teams
link automatically.** Cancelling (by the client's link or in the admin portal) cancels the event, and Outlook
tells the client. All the website's emails (contact form, booking notices) are sent from the Microsoft mailbox.
If Microsoft can't be reached, the booking still goes through, the client gets the usual email confirmation, and
the firm's notification says to add it to the calendar by hand. Code: `lib/microsoft.js`, `lib/booking/notify.js`.

**One-time setup (about 10 minutes, as a Microsoft 365 administrator):**

1. Go to entra.microsoft.com → **App registrations** → **New registration**. Name: `Conseils Verax website`.
   Supported account types: *this organizational directory only*. No redirect URI. **Register**.
2. On the app's **Overview**, copy the **Application (client) ID** and the **Directory (tenant) ID**.
3. **Certificates & secrets** → **New client secret** → description `website`, expiry 24 months → **Add**.
   Copy the **Value** right away (it is shown once). It is a password: put it only in hPanel.
4. **API permissions** → **Add a permission** → **Microsoft Graph** → **Application permissions** → tick
   `Calendars.ReadWrite` and `Mail.Send` → **Add permissions** → **Grant admin consent** (status turns green).
5. In hPanel (Websites → conseilsverax.ca → Node.js → Environment variables) add `MS_TENANT_ID`, `MS_CLIENT_ID`,
   `MS_CLIENT_SECRET` (the Value) and `MS_MAILBOX` (`jli@conseilsverax.ca`), then redeploy.
6. In the admin portal → **Security** → **Check Microsoft 365 connection**. Then make a test booking.

- **Renew the secret before it expires** (step 3; put a reminder in your calendar 23 months out), then update
  `MS_CLIENT_SECRET` in hPanel. When it expires, bookings fall back to email confirmations.
- These application permissions reach every mailbox in the Microsoft 365 organization. With one mailbox that is
  only yours; if staff join later, limit the app to the firm mailbox (Exchange Online “RBAC for Applications”).
- Once Microsoft is connected, the `SMTP_*` variables are no longer used and can be removed.

## Security

Protections in place (security assessment of December 2026; see `scripts/security-check.mjs`):

- **Forms** (contact, booking, cancellation, admin login) accept only JSON sent from this site's own pages
  (`lib/request-guard.js`), read at most a few KB, and drop submissions sent within 3 seconds (bots).
- **Limits** (`lib/rate-limit.js`, stored in the `rate_events` table, IP addresses kept two days at most):
  contact form 5 messages an hour per connection and 40 a day in all; bookings 3 a day per connection and
  10 a day in all. Change the numbers in `app/api/contact/route.js` and `app/api/booking/route.js`.
- **Two consultations per email at most.** A third request gets the same answer as a new booking (so the
  form never reveals who is a client); that address is emailed which consultations it has, and nothing is booked.
- **Reminder to cancel one of two:** when an email holds two consultations on different days, the client is
  emailed (with a cancel link for each) 24 hours after the second booking, or 12 hours before the earlier one
  if that's sooner. Not sent if both are on the same day, or if one is cancelled first. Checked every 5 minutes
  while the site runs (`lib/booking/reminders.js`, started by `instrumentation.js`) and on visits to the booking
  page; if Hostinger pauses the site, a reminder goes out at the next check.
- **Admin portal:** 3 wrong passwords lock one connection for an hour; past 30 failures overall, attempts
  are slowed (never a full lockout). After 15 minutes without activity the portal signs out (a warning shows
  during the last minute); a session never lasts more than 8 hours. "Sign out" ends every session. Each
  two-step code works once.
- **Headers** (`next.config.mjs`): HSTS (1 year, this domain only) and a Content Security Policy that allows
  scripts only from this site (and Google Analytics when switched on).
- **Settings only the firm can change:** turn on two-step verification in the admin portal (Security tab);
  keep multi-factor sign-in on for the Microsoft 365 account.

Test after any change to forms, the admin portal or headers, against a local copy (never the live site):

```bash
EXTRA_ALLOWED_ORIGINS=http://127.0.0.1:3100 ADMIN_PASSWORD=<test password> DB_HOST=… DB_USER=… DB_PASSWORD=… DB_NAME=<test db> PORT=3100 npm start
BASE=http://127.0.0.1:3100 ADMIN_PASSWORD=<test password> DB_HOST=… DB_USER=… DB_PASSWORD=… DB_NAME=<test db> npm run security:check
```

`EXTRA_ALLOWED_ORIGINS` is for local testing only: never set it in hPanel.

## Images: names and descriptions

The design's pictures and film are in `public/media/` (see `THIRD-PARTY-NOTICES.md`). For every image added later:

- **File name**: lowercase words joined by hyphens that describe the picture and the service, e.g.
  `jeff-fondateur-conseils-verax-comptable.jpg` or `bureau-conseils-verax-montreal.jpg` — no `IMG_1234.jpg`.
  One language per file name is enough (French is a good default for a Québec firm).
- **Alt text** in both languages (in `lib/content/en.js` / `fr.js`), describing what the image shows, e.g.
  “Jeff, founder of Conseils Verax” / « Jeff, fondateur de Conseils Verax ». Purely decorative images get an
  empty alt (`alt=""`).
- Size it for the web (a portrait: about 1200 px wide, WebP or JPEG) and record its source and rights in
  `THIRD-PARTY-NOTICES.md` (photographer's permission, consent of the person shown).

## To do (firm)

- [ ] **Legal review**: give `LEGAL-REVIEW.md` and the four legal pages to a lawyer; act on the points it
      marks *Firm* (hosting location / privacy impact assessment, internal retention schedule, governance policy and incident
      register, two-step sign-in, trademark search, professional-order check).
- [ ] **Photo of Jeff** for the About page (the logo stands in until then); it could also go in the home
      page's "Book a consultation" card.
- [ ] **Google Search Console**: add a *Domain* property for `conseilsverax.ca` with a Google account; Google
      gives a TXT record (`google-site-verification=…`) to add to the domain's DNS on Hostinger. Once verified,
      submit `https://conseilsverax.ca/sitemap.xml`.
- [ ] **Google Business Profile** (business.google.com): name, category (e.g. Accountant), phone, website,
      hours; a service-area business can keep its address hidden. Google verifies the owner (method varies).
      Check the professional order's rules before asking clients for reviews.

## Pre-launch checklist

### 1. Replace placeholders ✅ done

All four are in the `site` object at the top of `lib/content/en.js`:

- [x] `[YOUR EMAIL]`: footer, home page, contact sidebar, and the contact form's error message
- [x] `[YOUR PHONE]`: footer, home page, contact sidebar
- [x] `[YOUR HOURS]`: contact sidebar ("Office hours")
- [x] `[YOUR RESPONSE TIME]`: the contact form's success message and the "What happens next" card

To confirm nothing is left, run this; it should print nothing:

```bash
grep -rn "\[YOUR" app components lib
```

### 2. Verify the [CONFIRM] items ✅ done (all three kept)

These services are listed on the site but need the firm's confirmation. Delete the ` [CONFIRM]` marker
once each one is verified, or remove the item if you don't offer it.

- [x] Tax Preparation: "Support with tax authority notices"
- [x] Tax Planning: "Owner remuneration planning"
- [x] Fractional Controller: "A regular review meeting with you"

To check for any that remain:

```bash
grep -rn "CONFIRM" lib/content
```

Also have someone at the firm read **every** service description and "What's included" list, so the site
promises only what the firm delivers. The brand promise depends on it.

### 3. Turn on contact-form email

The form emails each enquiry to your mailbox through Hostinger's mail server (`lib/mailer.js`). Email
stays **off** until the mailbox credentials are set; until then enquiries are only written to the server
log and nobody is notified.

- [ ] In hPanel, open **Websites → conseilsverax.ca → Node.js → Environment variables** and add:

  | Key | Value |
  | --- | --- |
  | `SMTP_USER` | the sending mailbox, e.g. `jli@conseilsverax.ca` |
  | `SMTP_PASS` | that mailbox's password |
  | `CONTACT_TO_EMAIL` | *optional*: deliver to a different address (default: `SMTP_USER`) |

  `SMTP_HOST` (default `smtp.hostinger.com`) and `SMTP_PORT` (default `465`, SSL; use `587` for
  STARTTLS) only need setting if you use another mail provider. Never commit real values to Git.
- [ ] Submit a test enquiry on the live site and confirm the email arrives. Pressing **Reply** answers
      the visitor directly.
- [ ] If the visitor sees "The message didn't go through", check the app's runtime logs in hPanel for
      `[contact] Email delivery failed` (usually a wrong password).
- [ ] Consider rate limiting the endpoint. A hidden "honeypot" field already filters out simple bots.
- [ ] Enquiries contain personal information. Once email works, the server log keeps only a timestamp.
      Check how long your mailbox keeps enquiries, and who can read them, against your privacy
      obligations. *Québec's privacy law (often called Law 25) may apply. Please confirm with a qualified
      adviser.*

### 4. French version ✅ done

- [x] French pages at `/fr/…`, language switcher, Québec visitors see French first.
- [x] All French items approved by the firm (`TRANSLATIONS.md` lists none pending). For new text, use
      `pending('English', 'suggestion')` in `lib/content/fr.js` until it is approved.
- [ ] Have a professional translator review the French copy. *A French version is very likely required for a
      Québec business under the Charter of the French language; please confirm the exact requirements with a
      qualified adviser.*
- [x] French web addresses (`/fr/a-propos`, `/fr/reserver`, …) — see Languages.

### 5. Before going live

- [x] Search engines: each page lists its French and English versions; `/sitemap.xml` (`app/sitemap.js`) and
      `/robots.txt` (`app/robots.js`); the firm's details in schema.org form (`AccountingService`, in
      `app/[lang]/layout.js`; facts from the site only, no street address).
- [x] Social-share image, generated per language (`app/[lang]/opengraph-image.js`, Cormorant and
      Inter from `assets/fonts`, SIL Open Font License).
- [ ] Google Search Console and Business Profile — see **To do (firm)** above.
- [ ] Check the site on a real phone, and with a screen reader if possible.
- [x] The © year in the footer updates by itself (pages are refreshed every minute).
- [ ] Refresh the Québec IP ranges monthly: `npm run geo:update`, then commit and push.

## Design notes

- **Design:** "Ledger" (from the firm's own design files). Tokens at the top of `app/[lang]/site.css`: background
  `#0c1322`, ink `#efe9dd`, muted `#abb1c0`, lines `#2b3550`, gold `#d3ac6c`, cards `#d9d2c3`; Cormorant for
  headings, Hanken Grotesk for text. The site's older form, calendar, FAQ and legal-page styles are kept in the
  same file, with their old colour names mapped onto this palette.
- **Motion:** the landing film loops and pauses off screen (pause button in its corner); the title comes into
  focus word by word; picture panels widen on hover or tap; the promise statement lights up as you scroll; the
  services picture changes with the service being read. Each service's picture is a short loop that downloads and
  plays only while it is the one shown on screen, with a pause button. With reduced motion or data saving requested,
  no film is downloaded (a still picture shows instead) and nothing moves. The scroll effect, panels and title
  animation are adapted from React Bits (MIT + Commons Clause, credited in the code).
- **Accessibility:** a skip link, semantic landmarks, `aria-current` on the active navigation link, visible
  focus rings, labelled SVGs, form errors linked to their fields with `aria-describedby`, and focus moved
  to the first invalid field. Text meets 4.5:1 contrast.
- **Service links:** each service's call-to-action button opens the contact form with that service already
  selected (for example `/contact?service=tax-prep`).
