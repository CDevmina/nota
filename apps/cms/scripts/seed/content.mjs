/**
 * The page's starting content, as data.
 *
 * Keeping it here rather than typing it into the admin panel means the content
 * is version-controlled, reviewable as a diff, and reproducible against any
 * Strapi instance: a database wipe costs one command instead of an evening.
 *
 * This seeds the *initial* state only. Once loaded, everything here is editable
 * in the admin panel like any other content; nothing reads this file at runtime.
 *
 * Media values are filenames, resolved to uploaded Strapi media ids by
 * index.mjs. The only image is the social preview; the product itself is drawn
 * in 3D in the browser, with its colours coming from the finishes below.
 */

const nav = [
  { label: 'How it works', href: '#how-it-works', isExternal: false },
  { label: 'Details', href: '#details', isExternal: false },
  { label: 'Specs', href: '#specs', isExternal: false },
  { label: 'Finishes', href: '#finishes', isExternal: false },
];

export const siteSettings = {
  brandName: 'Stint',
  headerLinks: nav,
  cta: {
    label: 'Join the waitlist',
    productName: null,
    price: null,
    currency: null,
  },
  orderModal: {
    title: 'Join the waitlist',
    description:
      "Stint is a concept for now. Leave your email and you'll get one message if it goes into production, and nothing else.",
    emailPlaceholder: 'you@example.com',
    submitLabel: 'Join the waitlist',
    closeLabel: 'Close',
    successMessage: "You're on the list. That's the only email you'll get until there's news.",
    errorMessage: "That didn't go through. Try again in a minute.",
    requiredMessage: 'Enter an email address so we can reach you.',
  },
  footerTagline:
    'Stint is a concept product. The page is real: every word on it is edited in a CMS and goes live the moment it is published.',
  footerNavTitle: 'On this page',
  footerLinks: nav,
  copyright: '© 2026 Chamath Devmina',
  credits: [
    { label: 'Designed and built by Chamath Devmina', href: 'https://chamath-devmina.vercel.app' },
    { label: 'Source on GitHub', href: 'https://github.com/CDevmina/nota' },
  ],
};

export const homepage = {
  seo: {
    metaTitle: 'Stint: a desk timer you twist',
    metaDescription:
      'A palm-sized aluminium timer with one dial and a ring of light. No app, no account. A concept product by Chamath Devmina.',
    ogImage: 'stint-og.jpg',
    canonicalUrl: null,
    noindex: false,
  },

  sections: [
    {
      __component: 'sections.hero',
      anchorId: 'top',
      heading: 'Twist it.\nThen get to work.',
      intro:
        'Stint is a desk timer with one dial and no app. Turn it to the minutes you want and a ring of light counts them down.',
      dialMinutes: 25,
      dialUnit: 'minutes',
      scrollHint: 'Scroll to set the timer',
    },

    {
      __component: 'sections.statement',
      anchorId: null,
      text: 'Your phone makes a bad timer. You pick it up to start a 25 minute session and put it down 20 minutes later with nothing done. Stint stays on the desk, so the phone can stay in a drawer.',
    },

    {
      __component: 'sections.steps',
      anchorId: 'how-it-works',
      heading: 'How it works',
      steps: [
        {
          title: 'Turn the dial',
          body: 'Every click is one minute, up to 90. You can feel the clicks, so you can set it without looking.',
          pose: 'twist',
        },
        {
          title: 'Work while the ring drains',
          body: 'Sixty lights go out one at a time. A glance tells you roughly how long is left, without a number pulling at you.',
          pose: 'run',
        },
        {
          title: 'Flip it to pause',
          body: 'Put it face down and the timer stops. Turn it back over and it carries on where it left off.',
          pose: 'flip',
        },
      ],
    },

    {
      __component: 'sections.details',
      anchorId: 'details',
      heading: 'Made to sit on a desk for years',
      details: [
        {
          title: 'A steel dial with 90 clicks',
          body: 'Knurled stainless steel, so it grips even with dry fingers. Turn it back to zero to cancel.',
          focus: 'dial',
        },
        {
          title: 'Sixty lights, no screen',
          body: 'Warm white behind frosted glass, so it never glares. Brightness follows the light in the room.',
          focus: 'ring',
        },
        {
          title: 'A foot that stays put',
          body: "Soft silicone underneath. It won't slide when you twist the dial, and it hides the sensor that knows when you flip it.",
          focus: 'base',
        },
        {
          title: 'One port at the back',
          body: 'USB-C. A full charge lasts about three weeks at four sessions a day.',
          focus: 'port',
        },
      ],
    },

    {
      __component: 'sections.specs',
      anchorId: 'specs',
      heading: 'Specifications',
      groups: [
        {
          title: 'Size and weight',
          items: [{ label: '62 mm across' }, { label: '24 mm tall' }, { label: '118 g' }],
        },
        {
          title: 'Materials',
          items: [
            { label: 'Anodised 6063 aluminium body' },
            { label: 'Stainless steel dial' },
            { label: 'Frosted glass light guide' },
            { label: 'Silicone base' },
          ],
        },
        {
          title: 'Timer',
          items: [
            { label: '1 to 90 minutes, one click per minute' },
            { label: '60-light progress ring' },
            { label: 'Flip to pause' },
            { label: 'Optional chime, off by default' },
          ],
        },
        {
          title: 'Power',
          items: [
            { label: 'USB-C charging' },
            { label: 'About 3 weeks at 4 sessions a day' },
            { label: 'No app, no account, no Bluetooth' },
          ],
        },
      ],
    },

    {
      __component: 'sections.finishes',
      anchorId: 'finishes',
      heading: 'Three finishes',
      intro: "Bead-blasted and anodised, so fingerprints don't show.",
      finishes: [
        {
          name: 'Graphite',
          note: 'Dark grey body, black dial',
          bodyColor: '#3a3e44',
          dialColor: '#1d1f23',
          ringColor: '#ffb04a',
        },
        {
          name: 'Silver',
          note: 'Plain aluminium, steel dial',
          bodyColor: '#c4c8cc',
          dialColor: '#8b9096',
          ringColor: '#ffb04a',
        },
        {
          name: 'Sage',
          note: 'Muted green with a pale dial',
          bodyColor: '#7f9184',
          dialColor: '#d6dad3',
          ringColor: '#ffcf8a',
        },
      ],
    },

    {
      __component: 'sections.closing',
      anchorId: 'waitlist',
      heading: 'Stint is a concept for now',
      body: "If enough people want one, it gets made. Join the waitlist and you'll hear about it first.",
      buttonLabel: 'Join the waitlist',
    },
  ],
};
