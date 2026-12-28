/**
 * Legal pages: privacy policy, terms of use, cookie policy, accessibility statement (English).
 * French in legal-fr.js, with exactly the same structure (npm run i18n:check compares them).
 *
 * DRAFTS FOR LEGAL REVIEW: written to reflect what the site actually does, but not reviewed by a lawyer.
 * See LEGAL-REVIEW.md for the points to confirm.
 *
 * Body items: a string is a paragraph; { list: [...] } is a bulleted list; { table: { head, rows } } a table.
 * A paragraph or list item can be an array of parts: strings and { href, text } links (internal paths).
 * [[email]], [[phone]] and [[responseTime]] are filled in from the admin portal's settings.
 */

// Date of the current version of all four documents (also recorded with each form consent).
export const LEGAL_VERSION = '2026-12-28';

export default {
  version: LEGAL_VERSION,
  updatedLabel: 'Last updated:',
  updatedDate: 'December 28, 2026',
  footerLabel: 'Legal',
  links: [
    { href: '/privacy', label: 'Privacy' },
    { href: '/terms', label: 'Terms of use' },
    { href: '/cookies', label: 'Cookies' },
    { href: '/accessibility', label: 'Accessibility' },
  ],
  tocLabel: 'On this page',
  // Analytics consent banner (shown only when Google Analytics is switched on in lib/integrations.js).
  consent: {
    title: 'Cookies',
    text: 'With your permission, we use Google Analytics cookies to understand how visitors use this site, so we can improve it. They stay off unless you accept, and you can change your choice at any time.',
    accept: 'Accept',
    refuse: 'Refuse',
    policyLink: 'Cookie Policy',
    settings: 'Cookie settings',
  },

  privacy: {
    meta: {
      title: 'Privacy Policy',
      description: 'What personal information Conseils Verax collects through its website, why, how it is protected, and your rights.',
    },
    title: 'Privacy Policy',
    intro: [
      'Conseils Verax Inc. (“Conseils Verax”, “we”) respects your privacy. This policy explains, in plain language, what personal information we collect through this website, why we collect it, how we protect it and what your rights are.',
      'It is designed to meet Québec’s Act respecting the protection of personal information in the private sector and Canada’s Personal Information Protection and Electronic Documents Act (PIPEDA).',
    ],
    sections: [
      {
        id: 'responsible',
        heading: 'Who is responsible',
        body: [
          'Conseils Verax Inc. is responsible for the personal information it collects. Our person in charge of the protection of personal information is our Founder.',
          'For any question, request or complaint about your personal information, write to [[email]] or call [[phone]].',
        ],
      },
      {
        id: 'collect',
        heading: 'What we collect',
        body: [
          {
            list: [
              'When you send a message: your first and last name, email address and preferred language, and, if you choose to give them, the type of client you are, the service you are interested in and your message.',
              'When you book a consultation: your first and last name, email address, the date and time you choose, whether you prefer a phone or video call, your phone number (for a phone call only) and anything you choose to tell us beforehand.',
              'When you visit the site: like any website, our server receives technical information such as your IP address and the type of browser you use. We use your IP address to choose the language of the site and to protect our forms and our administration login against abuse (for example, limiting how many messages or bookings can be sent from one connection). For that protection, we keep it for at most two days. Our hosting provider may keep server logs for security purposes.',
              {
                requires: 'analytics',
                text: 'If you accept analytics cookies: how you use the site (pages viewed, time spent, approximate location by city, type of device and browser), collected by Google Analytics.',
              },
            ],
          },
          'We ask only for what we need. Please do not send sensitive information through the website, such as your social insurance number, bank account numbers or tax documents. If we work together, we will tell you how to send them securely.',
        ],
      },
      {
        id: 'use',
        heading: 'Why we use it',
        body: [
          {
            list: [
              'To reply to your message.',
              'To schedule your consultation, send you the confirmation, calendar invitation and any change or cancellation notice, and prepare for the meeting.',
              'To protect the website and its forms against spam and abuse.',
              { requires: 'analytics', text: 'With your consent, to measure how the site is used so we can improve it.' },
              'To meet our legal obligations.',
            ],
          },
          'We do not use your information for any other purpose without your consent. We do not sell or rent it, we do not use it for advertising, and we do not send newsletters.',
        ],
      },
      {
        id: 'consent',
        heading: 'Your consent',
        body: [
          'Before you send a message or book a consultation, we ask for your consent to use your information for these purposes. You may withdraw your consent at any time by writing to [[email]]. We will then stop using your information, except where the law requires us to keep it. Withdrawing your consent may mean that we can no longer reply to you or hold the consultation.',
          'This website is not intended for children under 14. We do not knowingly collect their information without the consent of a parent or guardian.',
        ],
      },
      {
        id: 'language-location',
        heading: 'Language and location',
        body: [
          'To show French first to visitors in Québec, our server compares your IP address with a list of Québec internet address ranges (data from DB-IP). This check happens on our own server, gives only an approximate result (whether you appear to be in Québec), is not linked to your identity, and is neither stored nor shared.',
          [
            'As soon as you choose a language with the “Français / English” button, we remember your choice in a cookie and no longer use your IP address for this purpose. See our ',
            { href: '/cookies', text: 'Cookie Policy' },
            '.',
          ],
        ],
      },
      {
        id: 'access',
        heading: 'Who has access to it',
        body: [
          'Only Conseils Verax has access to your information. To run this website, we use service providers: Hostinger, which hosts the website and its database, and Microsoft, which provides our email, our calendar and Microsoft Teams for video consultations. Our service providers may use your information only to provide their services to us.',
          'Some of our service providers’ servers may be located outside Québec. Before your information is stored or handled outside Québec, we assess the privacy risks, as the law requires, and make sure that it receives adequate protection, including through contractual terms.',
          {
            requires: 'analytics',
            p: 'If you accept analytics cookies, Google LLC provides Google Analytics to us and processes the statistics on servers that may be located outside Québec, including in the United States. We have turned off Google’s advertising features (Google signals and ad personalization), and Google Analytics does not give us your name or contact details.',
          },
          'We do not share your information with anyone else, unless the law requires it.',
        ],
      },
      {
        id: 'retention',
        heading: 'How long we keep it',
        body: [
          'We keep your personal information for the longest of the following periods:',
          {
            list: [
              'as long as it is needed for the purpose for which it was collected, such as replying to you, holding your consultation or providing our services;',
              'any retention period required by law or by the professional standards that apply to us;',
              'the period during which a claim, complaint or investigation could arise in connection with our exchanges or our services;',
              'the period set by our internal retention practices, which can vary depending on the type of information.',
            ],
          },
          'When it is no longer needed, we destroy it or anonymize it. Copies kept in our backups are destroyed according to the normal backup cycle.',
        ],
      },
      {
        id: 'security',
        heading: 'How we protect it',
        body: [
          {
            list: [
              'All traffic to and from the website is encrypted (HTTPS).',
              'Access to the database and to the firm’s administration area is restricted and protected by a password, an automatic lockout after repeated failed attempts, and optional two-step verification.',
              'The link to cancel a booking contains a one-time code that we store only as a fingerprint (a hash), never in readable form.',
              'We collect as little information as possible.',
            ],
          },
          'If a confidentiality incident involving your personal information presents a risk of serious injury, we will notify you and the Commission d’accès à l’information du Québec, as the law requires. We keep a register of confidentiality incidents.',
        ],
      },
      {
        id: 'rights',
        heading: 'Your rights',
        body: [
          'You have the right to:',
          {
            list: [
              'ask whether we hold personal information about you and access it;',
              'have it corrected if it is inaccurate, incomplete or ambiguous;',
              'withdraw your consent;',
              'ask us to stop disseminating it or to de-index it where the law allows;',
              'receive the information you provided to us in a structured, commonly used technological format.',
            ],
          },
          'We do not make decisions about you based exclusively on automated processing.',
          'To exercise your rights, write to [[email]]. We will reply within 30 days. We may ask you to confirm your identity before giving you access to personal information.',
          'If you are not satisfied with our answer, you may contact the Commission d’accès à l’information du Québec (cai.gouv.qc.ca) or the Office of the Privacy Commissioner of Canada (priv.gc.ca).',
        ],
      },
      {
        id: 'changes',
        heading: 'Changes to this policy',
        body: ['We may update this policy. The date at the top of this page shows when it last changed.'],
      },
    ],
  },

  terms: {
    meta: {
      title: 'Terms of Use',
      description: 'The terms that apply to your use of the Conseils Verax website.',
    },
    title: 'Terms of Use',
    intro: [
      'These terms apply to your use of conseilsverax.ca (the “site”), operated by Conseils Verax Inc. By using the site, you accept them. If you do not accept them, please do not use the site.',
    ],
    sections: [
      {
        id: 'information',
        heading: 'General information, not advice',
        body: [
          'The content of this site is general information. It is not accounting, tax, legal or financial advice, and it does not take your situation into account. Do not act on it without advice tailored to your situation. Tax rules change often, and the information on the site may not reflect the most recent changes.',
        ],
      },
      {
        id: 'relationship',
        heading: 'No client relationship until agreed in writing',
        body: [
          'Sending a message, booking a consultation or attending a free consultation does not make you a client. A mandate begins only once we have both agreed in writing on its scope, timeline and fees. Please do not send us confidential documents before then.',
        ],
      },
      {
        id: 'booking',
        heading: 'Booking a consultation',
        body: [
          'The first consultation is free, lasts about 30 minutes and is held by phone or video. Bookings depend on availability. You can cancel with the link in your confirmation email. If we need to cancel or move a consultation, we will tell you as soon as possible.',
        ],
      },
      {
        id: 'use',
        heading: 'Acceptable use',
        body: [
          'You agree not to use the site for any unlawful purpose, not to interfere with its operation or security, not to send automated or bulk submissions, and not to impersonate anyone.',
        ],
      },
      {
        id: 'ip',
        heading: 'Intellectual property',
        body: [
          'The content of the site, including its text, the Conseils Verax name, the level logo, the design and the graphics, belongs to Conseils Verax Inc. or is used under licence, and is protected by copyright and other laws. You may view and print pages for your personal use. Any other use requires our written permission.',
        ],
      },
      {
        id: 'links',
        heading: 'Links to other websites',
        body: ['The site may link to other websites. We are not responsible for their content or their privacy practices.'],
      },
      {
        id: 'liability',
        heading: 'Accuracy, availability and liability',
        body: [
          'We do our best to keep the site accurate and available, but we cannot guarantee that it is free of errors or always available.',
          'To the extent permitted by law, Conseils Verax is not liable for damages resulting from the use of the site or of its general information. Nothing in these terms limits your rights under the law, including under Québec’s Consumer Protection Act, or any liability that cannot be excluded by law.',
        ],
      },
      {
        id: 'privacy',
        heading: 'Privacy',
        body: [
          [
            'How we handle personal information is explained in our ',
            { href: '/privacy', text: 'Privacy Policy' },
            ' and our ',
            { href: '/cookies', text: 'Cookie Policy' },
            '.',
          ],
        ],
      },
      {
        id: 'law',
        heading: 'Governing law',
        body: [
          'These terms are governed by the laws of Québec and the federal laws of Canada that apply there. Subject to any rights you have as a consumer, disputes will be submitted to the courts of the judicial district of Montréal.',
          'These terms are available in French and in English. If the two versions differ, the French version prevails.',
        ],
      },
      {
        id: 'changes',
        heading: 'Changes',
        body: ['We may update these terms. The date at the top of this page shows when they last changed.'],
      },
    ],
  },

  cookies: {
    meta: {
      title: 'Cookie Policy',
      description: 'The cookies the Conseils Verax website uses, and how you can control them.',
    },
    title: 'Cookie Policy',
    intro: ['A cookie is a small text file that a website stores in your browser. This site uses as few as possible.'],
    sections: [
      {
        id: 'used',
        heading: 'The cookies we use',
        body: [
          {
            table: {
              head: ['Name', 'What it does', 'Kept for', 'Type'],
              rows: [
                [
                  'lang',
                  'Remembers the language you chose with the “Français / English” button. It is set only when you click that button.',
                  '1 year',
                  'Functional, set by this site',
                ],
                [
                  'verax_admin',
                  'Keeps the firm’s administrator signed in to the administration area. It is never set for visitors.',
                  '8 hours',
                  'Strictly necessary, set by this site',
                ],
              ],
            },
          },
          {
            requires: 'analytics',
            table: {
              head: ['Name', 'What it does', 'Kept for', 'Type'],
              rows: [
                [
                  'consent',
                  'Remembers whether you accepted or refused analytics cookies, so we do not ask again on every page.',
                  '6 months',
                  'Functional, set by this site',
                ],
                ['_ga', 'Distinguishes visitors so that Google Analytics can count visits. Set only if you accept.', '13 months', 'Analytics, set by Google Analytics'],
                ['_ga_<ID>', 'Keeps track of the current visit for Google Analytics. Set only if you accept.', '13 months', 'Analytics, set by Google Analytics'],
              ],
            },
          },
        ],
      },
      {
        id: 'not-used',
        requires: 'no-analytics',
        heading: 'What we do not use',
        body: [
          'We use no advertising, analytics, social media or tracking cookies, and no third-party scripts that place cookies. Our fonts are served from our own website.',
        ],
      },
      {
        id: 'not-used-ga',
        requires: 'analytics',
        heading: 'What we do not use',
        body: [
          'We use no advertising, social media or tracking cookies other than Google Analytics, which stays off unless you accept. Its advertising features (Google signals and ad personalization) are turned off.',
        ],
      },
      {
        id: 'choice',
        requires: 'analytics',
        heading: 'Your choice',
        body: [
          'On your first visit, we ask whether you accept analytics cookies. Until you accept, Google Analytics is not loaded and sets no cookies.',
          'You can change your choice at any time with the “Cookie settings” link at the bottom of every page. If you withdraw your consent, we stop analytics and delete its cookies.',
        ],
      },
      {
        id: 'no-banner',
        requires: 'no-analytics',
        heading: 'Why there is no cookie banner',
        body: [
          'Our only cookies are needed for a feature you ask for (remembering your language) or for the firm’s own sign-in. They do not identify, locate or profile you, so we do not ask for your consent before using them.',
          'If we ever add other cookies, such as analytics, they will stay off until you agree to them.',
        ],
      },
      {
        id: 'manage',
        heading: 'Managing cookies',
        body: [
          'You can delete or block cookies in your browser settings. If you block the language cookie, the site still works; it simply does not remember your choice.',
          [
            'For the other information our server receives, see our ',
            { href: '/privacy', text: 'Privacy Policy' },
            '.',
          ],
        ],
      },
    ],
  },

  accessibility: {
    meta: {
      title: 'Accessibility',
      description: 'How the Conseils Verax website is made accessible, and how to tell us about a problem.',
    },
    title: 'Accessibility',
    intro: [
      'We want everyone to be able to use this site, including people who use a screen reader, a keyboard, magnification or voice control.',
    ],
    sections: [
      {
        id: 'standard',
        heading: 'Our standard',
        body: ['We aim to meet the Web Content Accessibility Guidelines (WCAG) 2.2, level AA.'],
      },
      {
        id: 'measures',
        heading: 'What we do',
        body: [
          {
            list: [
              'Text and controls have sufficient colour contrast.',
              'Everything can be used with a keyboard alone, with a visible focus indicator.',
              'Form fields have labels, and error messages are linked to the field they concern.',
              'Pages are organized with headings and landmarks, and a link lets you skip straight to the main content.',
              'The site works when zoomed to 400% and on small screens, without horizontal scrolling.',
              'Animations stop when your device asks for reduced motion.',
              'Each page declares its language, so screen readers pronounce French and English correctly.',
            ],
          },
        ],
      },
      {
        id: 'testing',
        heading: 'How we check',
        body: [
          'We test every page with automated accessibility checks (axe) on desktop, tablet and phone screen sizes, and we check keyboard use by hand. The site has not yet been tested by an independent accessibility auditor or by people with disabilities.',
        ],
      },
      {
        id: 'feedback',
        heading: 'Tell us about a problem',
        body: [
          'If something on the site is hard to use, please tell us at [[email]] or [[phone]]. We will reply within [[responseTime]] and, in the meantime, give you the information or service in another way.',
        ],
      },
    ],
  },
};
