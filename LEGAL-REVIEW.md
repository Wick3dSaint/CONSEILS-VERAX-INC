# Legal review brief — conseilsverax.ca

Prepared 2026-12-13 (retention wording revised 2026-12-20) for review by a lawyer. **This is not legal advice.** It records what the website does, what
was put in place, and the points a lawyer (and, where noted, the firm's professional order) should confirm.

## 1. What the site collects and where it goes

| Data | Collected by | Stored / sent to | Notes |
| --- | --- | --- | --- |
| Name, email, preferred language, client type, service, message | Contact form | Emailed to the firm's mailbox (Hostinger email). Not stored in the database. | Consent checkbox required (browser and server). The email records “Consent: given (privacy policy of <version date>)”. |
| Name, email, slot, phone/video, phone number, message, page language | Booking form | MySQL database (Hostinger) + emails to the client and the firm | Same consent checkbox and record. Cancel tokens stored as SHA-256 hashes. |
| IP address | Every request | Used in memory for language selection (Québec IP ranges, local lookup) and rate limiting; stored in `admin_attempts` only for failed admin sign-ins; Hostinger server logs | No analytics, ads, trackers or third-party scripts. |
| `lang` cookie | Language button | Browser, 1 year | Functional. |
| `verax_admin` cookie | Admin sign-in | Browser, 8 hours | Owner only. |

## 2. What was put in place

- Privacy policy, terms of use, cookie policy and accessibility statement, in French and English, linked from every
  page footer (`/fr/confidentialite`, `/fr/conditions-utilisation`, `/fr/temoins`, `/fr/accessibilite`;
  `/en/privacy`, `/en/terms`, `/en/cookies`, `/en/accessibility`). Text: `lib/content/legal-en.js` / `legal-fr.js`.
- The privacy policy names the person in charge of the protection of personal information by title (Founder) with
  contact details, as Law 25 requires.
- Required consent checkbox on both forms; the server refuses a submission without it.
- A note on both forms not to send sensitive information (SIN, account numbers).
- “We never share your information” (inaccurate: a hosting provider stores it) replaced by “We never sell your
  information or use it for marketing.”
- The contact form no longer writes visitors' messages to the server log if email delivery is unavailable.
- Accessibility: automated WCAG 2.0/2.1/2.2 A and AA checks (axe) on every page in both languages at desktop,
  tablet, phone and 320 px (400% zoom) widths, a keyboard tab-through of every page, text-spacing and
  header-contrast checks — no remaining issues. Two real issues were fixed (menu contrast over dark sections;
  cookie table scrolling sideways on phones).
- Image and licence check: see `THIRD-PARTY-NOTICES.md` (all images original; fonts, data and packages licensed).

## 3. Cookie consent — conclusion to confirm

No cookie banner was added. The only cookies are a functional language-preference cookie set when the visitor
clicks the language button, and the owner's sign-in cookie. Neither identifies, locates or profiles visitors.
Commentary on Law 25 generally treats strictly necessary/functional cookies as outside the opt-in requirement
(s. 9.1 excludes cookie parameters from privacy-by-default), but the CAI guidance should be checked. **If any
analytics or marketing tool is ever added, a consent banner with everything off by default will be needed.**

## 4. Points for the lawyer to confirm

| # | Topic | Law | Why it matters | Status / proposed action |
| --- | --- | --- | --- | --- |
| 1 | **Hosting outside Québec** | Law 25, s. 17 (privacy impact assessment before communicating information outside Québec, incl. to a service provider) | The database is with Hostinger; email, calendar and Teams are with Microsoft 365 (since December 2026). Data locations have not been confirmed. | **Firm:** check Hostinger's data-centre location in hPanel and the Microsoft 365 data location (Microsoft 365 admin center → Settings → Org settings → Organization profile → Data location); for any outside Québec, complete a PIA and keep the provider's data processing terms. The policy already commits to this. |
| 2 | **IP-based language selection** | Law 25, s. 8.1 (technology that can identify, locate or profile) | The site infers “in Québec or not” from the IP address. One industry reading (IAB Canada) says inferring a region from an IP is not “locating”; not settled. | Disclosed in the privacy policy (“Language and location”). Alternative if the lawyer prefers: drop IP detection and default to French (also favoured by the Charter of the French language). |
| 3 | **Retention** | Law 25, s. 23 (destroy or anonymize once the purpose is achieved) | By the firm's choice, the policy sets no fixed period: information is kept for the longest of the time needed for its purpose, legal or professional requirements, the period in which a claim could arise, and internal practice (a structure similar to large firms' policies). Bookings stay in the database and enquiries in the mailbox until deleted. | Confirm the wording meets s. 23. **Firm:** keep a short internal retention schedule (part of the governance policy, item 4) and delete information once it is no longer needed. |
| 4 | **Governance policy and incident register** | Law 25, ss. 3.1, 3.2, 3.8 | Law 25 also requires internal governance policies (roles, retention and destruction, complaints) and a register of confidentiality incidents. | **Firm:** adopt a short internal policy and an incident register (can be drafted on request). |
| 5 | **Anti-spam (CASL)** | CASL s. 6 | Booking confirmations/cancellations (and any future reminders) are emails. Replies to a request are generally excluded; transactional messages are exempt from consent but may still need sender identification (incl. a mailing address) and an unsubscribe mechanism. | Confirm the booking emails qualify as responses to a request. **Never add a newsletter without express consent.** |
| 6 | **French language** | Charter of the French language (ss. 50.2, 52; s. 55 for adhesion contracts) | The site is fully available in French and Québec visitors see French first. The terms of use state the French version prevails. | Confirm; have the French legal texts reviewed by a professional translator. Engagement letters with Québec clients must be offered in French first. |
| 7 | **Professional rules** | Code of ethics of CPAs (C-48.1, r. 6.1) and CPA Act; Professional Code (reserved titles and acts) | No designation is shown yet. Advertising must not be false or misleading. Public accountancy (audit, review) is reserved to permit holders; whether compilation-type “Financial Reporting” for third parties is restricted should be confirmed. | **Firm:** confirm with CPA Québec (if a member) that the site's advertising and the Financial Reporting description comply. |
| 8 | **Consumer protection** | Québec Consumer Protection Act | Absolute statements can be read as guarantees: “We reply within two business days — that's a promise, not an estimate.” | Consider softening (“we aim to reply within…”). The terms of use preserve consumer rights. |
| 9 | **Terms of use: forum** | — | The terms choose the courts of the judicial district of Montréal. | Confirm the district matches the firm's address. |
| 10 | **Accessibility law** | AODA (Ontario), Accessible Canada Act; no Québec private-sector web standard | AODA's website standard applies to organizations with 50+ employees; the ACA to federally regulated organizations. Low legal exposure for this firm, but the site targets WCAG 2.2 AA anyway. | Automated tools cannot catch everything; consider a manual audit or user testing before relying on the statement. |
| 11 | **Trademark** | Trademarks Act | “Verax” / “Conseils Verax” and the level logo have not been searched. | Search the CIPO database; consider registering. |
| 12 | **Security** | Law 25, s. 10 (reasonable security measures) | Admin two-step verification is optional and may not be on; no Content-Security-Policy header yet. | **Firm:** turn on two-step sign-in (Security tab) and two-factor on the Hostinger and email accounts. CSP can be added later. |
| 13 | **Insurance** | — | — | Check professional liability and cyber/privacy coverage. |
| 14 | **Google Analytics (built, off until a Measurement ID is set)** | Law 25, ss. 8.1, 9.1 and 17; CAI consent guidance | Analytics cookies can profile visitors, so the site asks first: Google's code loads only after “Accept”, Accept and Refuse are equally prominent, the choice can be changed from every page, and refusing deletes the cookies. Google LLC processes the data outside Québec (United States). | When switching it on: complete the privacy impact assessment for Google (item 1), accept Google's data processing terms in the Analytics account, keep data retention at the minimum useful setting, and confirm the banner wording. |

## 5. Sources consulted (secondary — verify against official texts)

- Act respecting the protection of personal information in the private sector (P-39.1):
  https://www.legisquebec.gouv.qc.ca/en/document/cs/p-39.1
- McCarthy Tétrault, “Quebec's Law 25 and cookies: not so cookie cutter”:
  https://www.mccarthy.ca/en/insights/blogs/techlex/quebecs-law-25-and-cookies-not-so-cookie-cutter
- IAB Canada, Québec profiling transparency guidance (June 2022):
  https://iabcanada.com/wp-content/uploads/2022/06/IAB-Canada_BPG-Que-Profiling-Transparency-Guidance_June-2022.pdf
- McCarthy Tétrault on privacy impact assessments:
  https://www.mccarthy.ca/en/insights/blogs/techlex/quebec-privacy-regulators-guide-law-25-compliant-privacy-impact-assessments
- Ontario, “How to make websites accessible”: https://www.ontario.ca/page/how-make-websites-accessible
- Fasken, Bill 96 FAQ: https://www.fasken.com/en/knowledge/projet-de-loi-96/faq-pl96-comment-faire-affaire-au-quebec
- CRTC, CASL FAQ: https://crtc.gc.ca/eng/com500/faq500.htm
- Code of ethics of CPAs (C-48.1, r. 6.1): https://www.legisquebec.gouv.qc.ca/en/document/cr/C-48.1, r. 6.1
