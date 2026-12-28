/**
 * ENGLISH copy. Every visible English word on the site lives in this file; the French
 * version is lib/content/fr.js, which must keep exactly the same structure.
 *
 * - Placeholders in [SQUARE BRACKETS] must be replaced before launch. Most are set
 *   once in `site` below and reused everywhere else.
 * - Items marked [CONFIRM] must be verified by the firm before launch.
 * - Headlines with a grey second half are written as { lead, rest }.
 * - Rich text can be an array of strings and { em, lang } parts (rendered as <em>).
 */
import legal from './legal-en.js';

export const site = {
  name: 'Conseils Verax',
  legalName: 'Conseils Verax Inc.',
  locale: 'en-CA',
  // [[ServiceList]] is rebuilt from the services switched on in the admin portal.
  description:
    'Conseils Verax is a Canadian accounting and advisory firm. [[ServiceList]] services — with honest answers and fees in plain sight.',
  email: 'jli@conseilsverax.ca',
  phone: '514-224-7948',
  hours: '10 a.m. to 5 p.m. ET',
  responseTime: 'two business days',
  area: 'Serving clients across Canada',
  signoff: 'True to our word. True to your numbers.',
};

export const ui = {
  skipLink: 'Skip to main content',
  homeLabel: 'Conseils Verax, home',
  mainNavLabel: 'Main',
  learnMore: 'Learn more',
  levelLabel: 'A spirit level whose bubble swings from side to side, then settles exactly in the centre.',
  // Used for [[Count]] in sentences that count the services.
  numberWords: ['Zero', 'One', 'Two', 'Three', 'Four', 'Five', 'Six', 'Seven', 'Eight', 'Nine', 'Ten'],
  // The language switcher links to the *other* language, so its label is written in that language.
  otherLanguage: { code: 'fr', label: 'Français', ariaLabel: 'Voir cette page en français' },
};

export const navigation = {
  links: [
    { href: '/services', label: 'Services' },
    { href: '/clients', label: 'Clients' },
    { href: '/about', label: 'About' },
    { href: '/contact', label: 'Contact' },
  ],
  cta: { href: '/book', label: 'Book a consultation' },
  // The Services item opens a dropdown of the groups below; this link sits at its foot.
  allServices: { href: '/services', label: 'All services' },
};

/** Always in this order. */
export const services = [
  {
    id: 'tax-prep',
    icon: 'document',
    title: 'Tax Preparation',
    shortLabel: 'Tax Preparation',
    listName: 'tax preparation',
    eyebrow: 'Individuals & corporations',
    summary:
      'Accurate, compliant returns — including GST, HST and QST filings — with every lawful deduction and credit applied.',
    body: 'Accurate, compliant returns for individuals and corporations — including GST, HST and QST sales-tax filings — with every lawful deduction and credit applied to minimize what you owe. Nothing more, nothing less.',
    included: [
      'Personal income tax returns, federal and Québec',
      'Corporate income tax returns',
      'GST/HST and QST filings',
      'Review of eligible deductions and credits',
      'Support with tax authority notices',
    ],
    bestFor: 'anyone who wants their return done right the first time — and to understand what was filed.',
    cta: 'Discuss your return',
  },
  {
    id: 'tax-planning',
    icon: 'calendar',
    title: 'Tax Planning',
    shortLabel: 'Tax Planning',
    listName: 'tax planning',
    eyebrow: 'Year-round',
    summary:
      'Proactive strategy — from corporate reorganisations to structuring your affairs so you keep more of what you earn.',
    body: 'Proactive tax strategy, all year — from corporate reorganisations to structuring your affairs so you keep more of what you earn. We’ll also tell you when a strategy isn’t worth its cost.',
    included: [
      'Year-round tax strategy reviews',
      'Corporate reorganisations',
      'Owner remuneration planning',
      'Structuring personal and business affairs',
      'Timing of major decisions around tax impact',
    ],
    bestFor: 'business owners and individuals whose situation is changing — growth, a sale, a new structure.',
    cta: 'Plan ahead with us',
  },
  {
    id: 'controller',
    icon: 'chart',
    title: 'Fractional Controller',
    shortLabel: 'Fractional Controller',
    listName: 'fractional controller',
    eyebrow: 'Without a full-time hire',
    summary:
      'Strategic FP&A, the financial tools behind sharper decisions, and a seasoned ally at the table with your bank — scaled to your business.',
    body: 'Controller-level oversight without a full-time hire: a strategic partner who puts the right numbers in front of you before every big decision — scaled to exactly what your business needs, and nothing it doesn’t.',
    included: [
      'Strategic support for financial planning and analysis (FP&A)',
      'Sharper decisions for owners, founders and CEOs, using financial tools: break-even analysis, project profitability, estimating to optimize pricing, contribution margin analysis and resource optimization',
      'Bank and stakeholder negotiations',
      'Month-end close, budgeting and cash-flow forecasting',
      'A regular review meeting with you',
    ],
    bestFor: 'growing companies that need senior financial oversight before they need a full-time controller.',
    cta: 'Talk about oversight',
  },
  {
    id: 'advisory',
    icon: 'compass',
    title: 'Advisory Services',
    shortLabel: 'Advisory',
    listName: 'advisory',
    eyebrow: 'Strategy',
    summary: 'Financing plans, business valuations, scaling up or navigating a major transaction.',
    body: 'Management consulting and strategic guidance tailored to your goals. Our opinion is independent — we’ll tell you if the plan doesn’t add up, even when it’s yours.',
    included: [
      'Financing plans',
      'Business valuations',
      'Scaling and growth strategy',
      'Support through major transactions',
      'Management consulting',
    ],
    bestFor: 'owners facing a big decision who want an adviser with no stake in the answer.',
    cta: 'Get a straight opinion',
  },
  {
    id: 'bookkeeping',
    icon: 'book',
    title: 'Bookkeeping',
    shortLabel: 'Bookkeeping',
    listName: 'bookkeeping',
    eyebrow: 'A real-time picture',
    summary: 'Clean, current records — so every decision rests on numbers you can trust.',
    body: 'Clean, current records that give you a real-time picture of your finances — so every decision rests on numbers you can trust. Books that balance are books that tell the truth.',
    included: [
      'Recording and categorizing transactions',
      'Bank and credit card reconciliations',
      'Payables and receivables tracking',
      'Regular financial statements',
      'Year-end files ready for tax',
    ],
    bestFor: 'small businesses and self-employed people who’d rather run the business than chase receipts.',
    cta: 'Get your books in order',
  },
  {
    id: 'reporting',
    icon: 'report',
    title: 'Financial Reporting',
    shortLabel: 'Financial Reporting',
    listName: 'financial reporting',
    eyebrow: 'Year-end financial statements',
    summary:
      'Financial statements prepared accurately and on time — ready for your bank, your investors and the tax authorities.',
    body: 'Financial statements prepared from your books — clear, accurate and on time — so your bank, your investors and the tax authorities see the same true picture you do.',
    included: [
      'Annual financial statement preparation',
      'Balance sheet and income statement',
      'Year-end adjusting entries',
      'Statements ready for your bank, investors and tax filings',
      'A walkthrough of the results with you',
    ],
    bestFor: 'corporations that need annual financial statements for tax, their bank or their shareholders.',
    cta: 'Talk about your statements',
  },
];


/**
 * The Services dropdown in the menu: services grouped by kind. `serviceIds` are ids from `services`;
 * a service switched off in the admin portal drops out, and an empty group is hidden.
 */
export const serviceGroups = [
  { id: 'accounting', title: 'Accounting', serviceIds: ['bookkeeping', 'reporting'] },
  { id: 'taxation', title: 'Taxation', serviceIds: ['tax-prep', 'tax-planning'] },
  { id: 'advisory', title: 'Advisory', serviceIds: ['advisory', 'controller'] },
];

/** Used on the home page and on /clients. `pairs` are service ids. */
export const clientSegments = [
  {
    id: 'corporations',
    icon: 'building',
    title: 'Corporations',
    text: 'From owner-managed companies to growing enterprises: compliance handled, controls tested, and a clear view of where the business really stands.',
    pairs: ['controller', 'reporting', 'tax-planning'],
  },
  {
    id: 'self-employed',
    icon: 'briefcase',
    title: 'Self-employed & entrepreneurs',
    text: 'Freelancers, consultants, professionals and sole proprietors: clean books, sales-tax filings on time, a return that captures every deduction you’re entitled to — and honest advice on when to incorporate and how to finance growth.',
    pairs: ['bookkeeping', 'tax-prep', 'advisory'],
  },
  {
    id: 'individuals',
    icon: 'person',
    title: 'Individuals',
    text: 'Personal returns done accurately, explained plainly, and planned ahead — so tax season holds no surprises.',
    pairs: ['tax-prep', 'tax-planning'],
  },
];

/** The three parts of the mark and what each one stands for. */
export const markParts = [
  { part: 'vial', title: 'The vial', text: 'A steady frame — structure and discipline.' },
  { part: 'lines', title: 'The two lines', text: 'What we say and what we do — always the same distance apart.' },
  { part: 'bubble', title: 'The bubble', text: 'The truth — at rest in the centre.' },
];

export const footer = {
  servicesHeading: 'Services',
  firmHeading: 'The firm',
  firmLinks: [
    { href: '/clients', label: 'Who we serve' },
    { href: '/about', label: 'About us' },
    { href: '/contact', label: 'Contact' },
  ],
  contactHeading: 'Contact',
  rights: 'All rights reserved.',
  // Required by the DB-IP database license (CC BY 4.0); keep this exact wording in every language.
  geoAttribution: 'IP data: DB-IP',
  // Shown once GOOGLE_BUSINESS_PROFILE_URL is set in lib/integrations.js.
  googleProfile: 'Find us on Google',
};

/* ------------------------------------------------------------------ */
/* Pages                                                               */
/* ------------------------------------------------------------------ */

export const home = {
  meta: {
    title: 'Conseils Verax · Accounting, tax and advisory in Canada',
    description: site.description,
  },
  hero: {
    title: { lead: 'Verax.', rest: 'The truthful way to run your finances.' },
    rows: [
      {
        icon: 'chat',
        text: 'Prefer a real conversation?',
        link: { href: '/contact#reach-us', label: 'Talk to us directly' },
      },
      {
        icon: 'calendar',
        text: 'No-obligation first meeting.',
        link: { href: '/book', label: 'Book a consultation' },
      },
    ],
  },
  feature: {
    label: 'From the Latin',
    word: 'verax',
    partOfSpeech: 'adj.',
    line: {
      lead: 'Truthful. Speaking the truth.',
      rest: 'We chose the word as our name — and as a promise we can be held to.',
    },
    caption: 'Like a level at rest, our advice shows you exactly where things stand — not where you hoped they would.',
    link: { href: '/about#approach', label: 'Discover our approach' },
  },
  servicesBand: {
    // Counts the services switched on: "one" when there is a single service, "other" otherwise.
    title: { lead: 'Services.', rest: { one: 'One way to see your numbers clearly.', other: '[[Count]] ways to see your numbers clearly.' } },
  },
  promise: {
    title: { lead: 'The Verax promise.', rest: 'Three things you can hold us to.' },
    items: [
      {
        numeral: 'I',
        title: 'We say what we’ll do. Then we do it.',
        text: 'Deadlines, deliverables and fees happen as stated. If anything changes, you hear it from us first — early.',
      },
      {
        numeral: 'II',
        title: 'You hear the truth — even the unwelcome parts.',
        text: 'Honest diagnosis first. Good advice is impossible without it.',
      },
      {
        numeral: 'III',
        title: 'Fees in plain sight. No surprises.',
        text: 'Scope and fees agreed before work begins. You always know what we’re doing and why.',
      },
    ],
    link: { href: '/about#approach', label: 'Read the full approach' },
  },
  serve: {
    title: { lead: 'Who we serve.', rest: 'The same attention, whatever your size.' },
  },
  help: {
    title: { lead: 'Help is here.', rest: 'Straight answers from a real person.' },
    consult: {
      eyebrow: 'No obligation',
      title: 'Book a first consultation.',
      text: 'Tell us where things stand. We’ll tell you honestly what you need — and what you don’t.',
      link: { href: '/book', label: 'Get started' },
    },
    direct: {
      eyebrow: 'Across Canada',
      title: 'Reach us directly.',
      link: { href: '/contact', label: 'All contact options' },
    },
  },
};

export const approach = {
  // Shown on the About page (/about); the old /approach address redirects there.
  dictionary: {
    label: 'Latin · adjective',
    word: 'verax',
    forms: 'verax, veracis',
    senses: ['Truthful; speaking the truth.', 'Of a person: one who does not lie.'],
    etymology: [
      'From ',
      { em: 'verus', lang: 'la' },
      ', “true” — the same root behind ',
      { em: 'verify' },
      ', ',
      { em: 'verity' },
      ' and the French ',
      { em: 'vérité', lang: 'fr' },
      '. A firm that takes this name has to earn it on every file.',
    ],
  },
  level: {
    title: 'On the level.',
    perspectives: [
      { label: 'For a carpenter', text: '“True” means perfectly level. Nothing built on a crooked line stays standing.' },
      { label: 'In plain English', text: 'Someone “on the level” is honest with you. No angle, no spin.' },
      { label: 'For an accountant', text: 'The books balance. Every number sits exactly where it should.' },
      {
        label: 'In tax',
        text: 'A true return reports every dollar and claims every credit you’re entitled to. No more, no less.',
      },
      {
        label: 'In advisory',
        text: 'Level advice has no tilt. You hear what the numbers support, not what you hoped to hear.',
      },
    ],
    markIntro:
      'That’s why our mark is a spirit level at rest. It shows where things stand, not where we’d like them to be. Each part carries a meaning:',
  },
  commitments: {
    title: { lead: 'Six commitments.', rest: 'Written down, so you can hold us to them.' },
    intro:
      'Every engagement starts with listening — because the right advice depends entirely on understanding your circumstances. Then it runs on these.',
    items: [
      {
        numeral: 'I',
        title: 'Dictum, factum.',
        titleLang: 'la',
        subtitle: 'Said, done.',
        text: 'If we commit to a deadline, a deliverable or a fee, it happens as stated. If something changes, you hear it from us first — before it’s late, not after.',
      },
      {
        numeral: 'II',
        title: 'The whole truth, kindly told.',
        text: 'We tell you what your numbers actually say — including the parts you’d rather not hear. Comfortable advice that’s wrong costs more than an honest conversation.',
      },
      {
        numeral: 'III',
        title: 'Fees in plain sight.',
        text: 'Clear fees, clear communication, clear explanations. Scope and price are agreed before work begins. You always know what we’re doing and why.',
      },
      {
        numeral: 'IV',
        title: 'Precision first.',
        text: 'Every file gets meticulous attention to detail. Accuracy isn’t a standard we aim for — it’s the baseline we build from.',
      },
      {
        numeral: 'V',
        title: 'Proactive, all year.',
        text: 'We don’t wait for you to ask. Opportunities, risks and strategies are flagged throughout the year — not just at tax time.',
      },
      {
        numeral: 'VI',
        title: 'A partnership that compounds.',
        text: 'We invest in understanding your business and financial life deeply, so our advice gets sharper — and more valuable — every year.',
      },
    ],
  },
  steps: {
    title: { lead: 'How we work.', rest: 'Five steps, no fine print.' },
    items: [
      {
        title: 'We listen.',
        text: 'A no-obligation first consultation. You explain where things stand; we ask the questions that matter.',
      },
      {
        title: 'We tell you straight.',
        text: 'An honest read of what you need — and what you don’t. Sometimes that answer is “less than you think.”',
      },
      { title: 'We agree, in writing.', text: 'Scope, timeline and fee — set out clearly before any work begins.' },
      {
        title: 'We deliver as promised.',
        text: 'On time, as agreed. If a surprise turns up in your file, you hear about it the day we find it.',
      },
      {
        title: 'We stay level with you.',
        text: 'As your situation changes, we review the plan together and adjust it — never a fixed template.',
      },
    ],
  },
  pledge: {
    eyebrow: 'The Verax pledge',
    text: 'If we say it, we’ll do it. If we can’t, we’ll tell you — early.',
    cta: { href: '/book', label: 'Book a consultation' },
  },
};

export const servicesPage = {
  meta: {
    title: 'Services',
    description:
      '[[ServiceList]] services for individuals and businesses across Canada.',
  },
  hero: {
    eyebrow: 'Services',
    title: { lead: 'Comprehensive expertise.', rest: 'One firm, one honest picture.' },
    lead: 'From tax compliance to long-range strategy, Conseils Verax covers every dimension of your financial life — and tells you plainly which services you actually need.',
  },
  jumpLabel: 'Jump to a service',
  includedHeading: 'What’s included',
  bestForLabel: 'Best for:',
  closing: {
    title: 'Not sure which you need?',
    text: 'Tell us your situation. We’ll recommend only what makes sense, in plain language.',
    cta: { href: '/book', label: 'Book a consultation' },
  },
};

export const clientsPage = {
  meta: {
    title: 'Who we serve',
    description:
      'Corporations, self-employed people and entrepreneurs, and individuals — the same attentive service and the same honest answers, tailored to your situation.',
  },
  hero: {
    eyebrow: 'Who we serve',
    title: { lead: 'Businesses and individuals.', rest: 'Equal dedication, either way.' },
    lead: 'Whether you’re self-employed or running a corporation, you get the same attentive, expert service — and the same honest answers — tailored precisely to your situation.',
  },
  pairedLabel: 'Often paired with',
  personal: {
    eyebrow: 'Personalised, always',
    title: { lead: 'No two clients are alike.', rest: 'Neither is their plan.' },
    text: 'Your income, your goals, your constraints — we shape a plan that fits only you, and reshape it honestly as your situation changes.',
  },
  closing: {
    title: 'Serving clients across Canada.',
    text: 'Wherever you are, the first conversation is free and carries no obligation.',
    cta: { href: '/book', label: 'Book a consultation' },
  },
};

export const contactPage = {
  meta: {
    title: 'Contact',
    description:
      'Book a no-obligation consultation with Conseils Verax. Tell us where things stand — we’ll tell you honestly how we can help, and what it will cost.',
  },
  hero: {
    eyebrow: 'Contact',
    title: 'Let’s start with a straight conversation.',
    lead: 'Schedule a no-obligation consultation. Tell us where things stand — we’ll tell you honestly how we can help, and what it will cost.',
    jump: { book: 'Book a consultation', message: 'Send a message' },
  },
  bookingSection: {
    title: { lead: 'Book a consultation.', rest: 'Thirty minutes, free and without obligation.' },
  },
  messageSection: {
    title: { lead: 'Send a message.', rest: 'We reply within [[responseTime]].' },
  },
  form: {
    label: 'Consultation request',
    fields: {
      firstName: 'First name',
      lastName: 'Last name',
      email: 'Email address',
      preferredLanguage: 'Preferred language',
      clientType: 'I am a…',
      service: 'Service of interest',
      message: 'Message',
      optional: '(optional)',
      honeypot: 'Leave this field empty',
    },
    selectPrompt: 'Choose…',
    // `id`s are sent to the server and must be the same in every language.
    clientTypes: [
      { id: 'individual', label: 'Individual / personal' },
      { id: 'self-employed', label: 'Self-employed' },
      { id: 'sme', label: 'Small business (SME)' },
      { id: 'medium', label: 'Medium enterprise' },
      { id: 'corporation', label: 'Corporation' },
    ],
    notSure: 'Not sure yet',
    // Each language is named in itself, on both versions of the site. `id`s are sent to the server.
    languages: [
      { id: 'fr', label: 'Français' },
      { id: 'en', label: 'English' },
    ],
    submit: 'Send message',
    sending: 'Sending…',
    privacy: 'We never sell your information or use it for marketing.',
    // Required before sending; the link opens the privacy policy in a new tab so the form keeps what was typed.
    consent: {
      before: 'I agree that Conseils Verax may use the information in this form to reply to me, as described in its ',
      link: 'Privacy Policy',
      after: '.',
      newTab: '(opens in a new tab)',
    },
    sensitiveHint: 'Please don’t include sensitive details such as your social insurance number or account numbers.',
    errors: {
      firstName: { required: 'Enter your first name.', tooLong: 'Your first name is too long.' },
      lastName: { required: 'Enter your last name.', tooLong: 'Your last name is too long.' },
      email: {
        required: 'Enter your email address.',
        invalid: 'Enter a valid email address, like name@example.com.',
        tooLong: 'Your email address is too long.',
      },
      preferredLanguage: { required: 'Choose a language.' },
      consent: { required: 'Please check this box so we can use your information to reply to you.' },
      message: { tooLong: 'Your message is too long. Please shorten it.' },
    },
    failure: `The message didn’t go through. Try again, or email us at [[email]].`,
    rateLimited: `Too many messages right now. Please email us directly at [[email]].`,
    success: {
      title: 'Message sent.',
      text: `Thank you. We’ll reply within [[responseTime]] — that’s a promise, not an estimate.`,
      again: 'Send another message',
    },
  },
  // `serviceId`: the answer is shown only while that service is switched on in the admin portal.
  faq: {
    title: { lead: 'Questions.', rest: 'Straight answers.' },
    items: [
      {
        q: 'What happens in the first consultation?',
        a: 'Thirty minutes, by phone or video — your choice. You tell us where things stand; we ask the questions that matter, then tell you honestly what you need, and what you don’t. It’s free and carries no obligation.',
      },
      {
        q: 'What should I prepare?',
        a: 'Nothing is required. If they’re handy, your latest tax return or notice of assessment, or your most recent financial statements, help us give you a more precise answer.',
      },
      {
        q: 'How are your fees set?',
        a: 'Scope, timeline and fee are agreed in writing before any work begins. No surprises: if something changes, you hear it from us first.',
      },
      {
        q: 'Do you work with clients outside Québec?',
        a: 'Yes. We serve clients across Canada, and meetings can take place by phone or video.',
      },
      { q: 'Do you work in French and English?', a: 'Yes — in both, whichever you prefer.' },
      {
        q: 'I received a notice from the CRA or Revenu Québec. Can you help?',
        a: 'Yes. Support with tax authority notices is part of our tax preparation service. Book a consultation and keep the notice at hand.',
        serviceId: 'tax-prep',
      },
      {
        q: 'How quickly will I hear back?',
        a: 'Within [[responseTime]]. Consultations booked online are confirmed right away by email.',
      },
    ],
  },
  sidebar: {
    direct: { title: 'Reach us directly', hoursLabel: 'Office hours:' },
    where: { title: 'Where we work', text: 'Serving clients across Canada.' },
    next: {
      title: 'What happens next',
      text: `We reply within [[responseTime]] to set up a first conversation. No obligation, no sales pitch.`,
      link: { href: '/about#how-we-work', label: 'How we work' },
    },
  },
};

export const notFoundPage = {
  meta: { title: 'Page not found' },
  title: { lead: 'Page not found.', rest: 'This page doesn’t exist, or it has moved.' },
  link: { href: '/', label: 'Back to the home page' },
};

export const bookingPage = {
  meta: {
    title: 'Book a consultation',
    description: 'Pick a 30-minute time for a free, no-obligation first consultation with Conseils Verax, by phone or video.',
  },
  hero: {
    eyebrow: 'Book a consultation',
    title: { lead: 'Pick a time.', rest: 'Thirty minutes, no obligation.' },
    lead: 'Choose a day and a time for a free first consultation by phone or video. Tell us where things stand — we’ll tell you honestly how we can help.',
  },
  timeZoneNote: 'All times are Eastern Time (Montréal).',
  steps: { date: 'Choose a day', time: 'Choose a time', details: 'Your details' },
  calendarCaption: 'Available days',
  prevMonth: 'Previous month',
  nextMonth: 'Next month',
  available: 'available',
  timesFor: 'Available times on {date}',
  loading: 'Loading available times…',
  noSlots: `There are no times available right now. Please email us at [[email]] or call [[phone]].`,
  unavailable: `Online booking is temporarily unavailable. Please email us at [[email]] or call [[phone]].`,
  form: {
    label: 'Booking details',
    selected: 'Your time:',
    change: 'Change',
    firstName: 'First name',
    lastName: 'Last name',
    email: 'Email address',
    meetingType: 'How would you like to meet?',
    phoneCall: 'Phone call',
    videoCall: 'Video call',
    phone: 'Phone number',
    phoneHint: 'We’ll call you at this number.',
    videoHint: 'We’ll email you the video call link before the meeting.',
    // Used instead when the site is connected to Microsoft 365 (Teams links are created automatically).
    videoHintTeams: 'You’ll receive a Microsoft Teams invitation by email right after booking.',
    message: 'Anything we should know beforehand?',
    optional: '(optional)',
    submit: 'Confirm booking',
    sending: 'Booking…',
    privacy: 'We never sell your information or use it for marketing.',
    // Required before sending; the link opens the privacy policy in a new tab so the form keeps what was typed.
    consent: {
      before: 'I agree that Conseils Verax may use the information in this form to schedule and prepare my consultation, as described in its ',
      link: 'Privacy Policy',
      after: '.',
      newTab: '(opens in a new tab)',
    },
    sensitiveHint: 'Please don’t include sensitive details such as your social insurance number or account numbers.',
    errors: {
      firstName: { required: 'Enter your first name.', tooLong: 'Your first name is too long.' },
      lastName: { required: 'Enter your last name.', tooLong: 'Your last name is too long.' },
      email: {
        required: 'Enter your email address.',
        invalid: 'Enter a valid email address, like name@example.com.',
        tooLong: 'Your email address is too long.',
      },
      meetingType: { required: 'Choose a phone call or a video call.' },
      consent: { required: 'Please check this box so we can use your information to book your consultation.' },
      phone: { required: 'Enter the number we should call.', invalid: 'Enter a valid phone number, like 514-555-0123.' },
      message: { tooLong: 'Your message is too long. Please shorten it.' },
    },
  },
  slotTaken: 'Sorry — someone just booked that time. Please choose another one.',
  rateLimited: `We can’t take more online bookings right now. Please call us at [[phone]] or email [[email]] to book.`,
  failure: `The booking didn’t go through. Try again, or email us at [[email]].`,
  success: {
    title: 'You’re booked.',
    when: '{date} at {time} (Eastern Time)',
    phoneNext: 'We’ll call you at {phone}.',
    videoNext: 'We’ll email you the video call link before the meeting.',
    videoNextTeams: 'The Microsoft Teams link is in your invitation.',
    emailNote: 'A confirmation with a calendar invitation is on its way to {email}.',
    home: { href: '/', label: 'Back to the home page' },
  },
  contactAlt: { text: 'Prefer to write first?', link: { href: '/contact', label: 'Send us a message' } },
  cancel: {
    meta: { title: 'Cancel a consultation' },
    title: 'Cancel your consultation?',
    loading: 'Checking your booking…',
    details: '{date} at {time} (Eastern Time)',
    confirm: 'Cancel the consultation',
    keep: { href: '/', label: 'Keep it' },
    cancelling: 'Cancelling…',
    doneTitle: 'Your consultation is cancelled.',
    doneText: 'The time is free again for someone else. You’ll receive a confirmation email.',
    invalid: 'This cancellation link isn’t valid. Please check the link in your confirmation email.',
    alreadyCancelled: 'This consultation has already been cancelled.',
    past: `This consultation has already taken place. To book another one, choose a new time, or contact us at [[email]].`,
    failure: `The cancellation didn’t go through. Try again, or email us at [[email]].`,
    bookAgain: { href: '/book', label: 'Book another time' },
  },
  emails: {
    confirmSubject: 'Your consultation with Conseils Verax — {date}, {time} ET',
    greeting: 'Hello {firstName},',
    confirmed: 'Your free first consultation is confirmed.',
    when: 'When: {date}, {time} Eastern Time (30 minutes)',
    how: 'How: {how}',
    phoneHow: 'phone call — we’ll call you at {phone}',
    videoHow: 'video call — we’ll email you the link before the meeting',
    videoHowTeams: 'video call on Microsoft Teams — the link is in this invitation',
    // 10-minute rule, in the confirmation and the Outlook invitation.
    noShowVideo: 'Please join within 10 minutes of the start time. After that, the consultation is considered a no-show and you’ll need to book another time.',
    noShowPhone: 'If we can’t reach you within 10 minutes of the start time, the consultation is considered a no-show and you’ll need to book another time.',
    cancelLine: 'Can’t make it? Cancel here so someone else can take the time: {url}',
    // The same line where the email or invitation can show a link: the label is the clickable text.
    cancelLink: { before: 'Can’t make it? ', label: 'Cancel your consultation', after: ' so someone else can take the time.' },
    questions: 'Questions? Reply to this email, write to {email} or call {phone}.',
    signoff: 'Conseils Verax',
    calendarTitle: 'Consultation — Conseils Verax',
    cancelledSubject: 'Your consultation on {date} is cancelled',
    cancelledBody: 'Your consultation on {date} at {time} (Eastern Time) has been cancelled. You can book another time here: {url}',
    // Sent when someone books with an email address that already has an upcoming consultation (no new booking is made).
    alreadySubject: 'You already have two consultations with Conseils Verax',
    alreadyBody: 'We received a new booking request for this email address, but you already have two upcoming consultations (the most one person can hold), so no new booking was made:',
    alreadyChange: 'To choose a different time, first cancel one of them with the link in its confirmation, then book again: {url}',
    listItem: '• {date} at {time} (Eastern Time)',
    // Reminder when someone holds two consultations on different days and hasn't cancelled one.
    twoSubject: 'You have two consultations booked with Conseils Verax',
    twoIntro: 'You currently have two consultations booked with us:',
    twoCancel: 'Cancel this one',
    twoAsk: 'If you only meant to keep one, please cancel the other so someone else can take that time.',
    twoKeep: 'If you plan to attend both, there’s nothing to do.',
    alreadyIgnore: 'If you didn’t make this request, you can ignore this email.',
  },
};

export const aboutPage = {
  // true keeps the page out of search engines (use while it has [PLACEHOLDERS]).
  draft: false,
  meta: {
    title: 'About us',
    description: 'Who we are at Conseils Verax: a Canadian accounting and advisory firm built around one word — verax, truthful.',
  },
  hero: {
    eyebrow: 'About us',
    title: { lead: 'Conseils Verax.', rest: 'A firm built on telling you the truth.' },
    lead: 'We are a Canadian accounting and advisory firm serving individuals and businesses across Canada. Our name comes from the Latin verax — truthful — and it is a promise we intend to keep on every file.',
  },
  story: {
    title: { lead: 'Our story.', rest: 'Why Conseils Verax exists.' },
    paragraphs: [
      'Most firms are named after the people who run them. We named ours after a promise. Verax is Latin for truthful — not a word you pick unless you’re ready to be held to it.',
      'The idea came from a spirit level, not a spreadsheet. A level has no agenda. Set it down and the bubble tells you where you stand: level, or not yet. It doesn’t round up, it doesn’t flatter, and it doesn’t wait for you to ask the right question. That is the firm we set out to build — one that tells you exactly where your numbers stand, in plain language, while there is still time to act.',
      'And a level is only useful if it’s within reach. The moments that matter rarely wait for an appointment: tax time, the day a notice arrives, the week a decision can’t wait. Being there when you need us is part of the job, not a favour — every message gets a reply within [[responseTime]].',
    ],
  },
  team: {
    title: { lead: 'Who you’ll work with.', rest: 'A real person, from the first call.' },
    people: [
      {
        name: 'Jeff',
        role: 'Founder',
        // [CONFIRM] Professional designation (e.g. CPA) — only if held; shown after the title when filled in.
        credentials: '',
        bio: 'Jeff works with entrepreneurs who would rather focus on their business than on the headaches of accounting and tax. Before founding Conseils Verax, he worked at public accounting firms in Ontario and Quebec, serving clients in a range of industries — among them construction, healthcare professionals and professional practices. He works in both French and English.',
      },
    ],
  },
};

export default {
  site,
  ui,
  navigation,
  services,
  serviceGroups,
  clientSegments,
  markParts,
  footer,
  home,
  approach,
  servicesPage,
  clientsPage,
  contactPage,
  bookingPage,
  aboutPage,
  legal,
  notFoundPage,
};
