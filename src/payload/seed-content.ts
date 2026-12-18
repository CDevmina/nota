import type { Page as Homepage, Site as SiteSetting } from '@/payload-types';

/**
 * The page's starting content. The first time the site starts against an
 * empty database it loads this, so a fresh deploy shows a full page with no
 * manual step. After that, everything is edited in /admin and nothing reads
 * this file again.
 */

type SiteSettingsInput = Omit<SiteSetting, 'id' | 'updatedAt' | 'createdAt'>;
type HomepageInput = Omit<Homepage, 'id' | 'updatedAt' | 'createdAt'>;

const nav = [
  { label: 'How it works', href: '#how-it-works', isExternal: false },
  { label: 'Listen', href: '#listen', isExternal: false },
  { label: 'Specs', href: '#specs', isExternal: false },
];

export const siteSettings: SiteSettingsInput = {
  brandName: 'Stint',
  headerLinks: nav,
  ctaLabel: 'Join the waitlist',
  waitlist: {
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
    'Stint is a concept product. The page is real: every word on it is edited in a CMS, and the footage is free stock from Pexels. The sound is made in your browser.',
  footerNavTitle: 'On this page',
  footerLinks: nav,
  copyright: '© 2026 Chamath Devmina',
  credits: [
    { label: 'Designed and built by Chamath Devmina', href: 'https://chamath-devmina.vercel.app' },
    { label: 'Footage credits', href: 'https://github.com/CDevmina/stint/blob/main/CREDITS.md' },
    { label: 'Source on GitHub', href: 'https://github.com/CDevmina/stint' },
  ],
};

export const homepage: HomepageInput = {
  seo: {
    metaTitle: 'Stint: headphones that keep the room out',
    metaDescription:
      'Over-ear headphones with one dial. Twist it and the room goes quiet until the time is up. A concept product by Chamath Devmina.',
    ogImage: '/stint-og.jpg',
    noindex: false,
  },

  sections: [
    {
      blockType: 'hero',
      anchorId: 'top',
      heading: 'Put them on.\nThe room goes quiet.',
      intro:
        'Over-ear headphones with one dial. Twist it for a stint of work and the room stays out until the time is up.',
      countTo: 35,
      countUnit: 'dB of noise gone',
      scrollHint: 'Scroll. Turn the sound on if you can.',
    },
    {
      blockType: 'statement',
      text: "The café, the open office, the flat upstairs. You can't change the room you work in. You can change how much of it reaches you.",
    },
    {
      blockType: 'steps',
      anchorId: 'how-it-works',
      heading: 'How it works',
      steps: [
        {
          title: 'Put them on',
          body: 'Light enough to forget about. The cushions seal around your ears without squeezing.',
          pose: 'put-on',
        },
        {
          title: 'Twist the dial',
          body: 'Each click on the right cup is five minutes. The room fades out as you turn, and a ring on each cup glows amber so people know.',
          pose: 'close-off',
        },
        {
          title: 'Stay there',
          body: "When the time's up the room fades back in over ten seconds. No alarm, no notification.",
          pose: 'stay',
        },
      ],
    },
    {
      blockType: 'listen',
      anchorId: 'listen',
      heading: 'Choose how much gets in',
      intro: "Turn the sound on and try each one. It's roughly what you'd hear.",
      modes: [
        { name: 'Quiet', note: 'Cancelling at full. The room is gone.', level: 'quiet' },
        {
          name: 'Aware',
          note: 'The rumble goes, voices come through. For when someone might need you.',
          level: 'aware',
        },
        { name: 'Open', note: 'Everything comes through, as if you took them off.', level: 'open' },
      ],
    },
    {
      blockType: 'specs',
      anchorId: 'specs',
      heading: 'Specs',
      groups: [
        {
          title: 'Sound',
          items: [
            { label: '40 mm drivers' },
            { label: 'Noise cancelling, up to 35 dB' },
            { label: 'Aware mode lets voices through' },
          ],
        },
        {
          title: 'Dial',
          items: [
            { label: 'Five-minute clicks, up to 90 minutes' },
            { label: 'Amber ring on each cup while it runs' },
            { label: 'Press it to pause' },
          ],
        },
        {
          title: 'Battery',
          items: [
            { label: '40 hours with cancelling on' },
            { label: '10 minutes of charge for 5 hours' },
            { label: 'USB-C' },
          ],
        },
        {
          title: 'Build',
          items: [{ label: '255 g' }, { label: 'Folds flat' }, { label: 'Cushions you can replace' }],
        },
      ],
    },
    {
      blockType: 'closing',
      anchorId: 'waitlist',
      heading: 'Quiet, for as long as you need it.',
      body: "Stint is a concept. Join the list and you'll hear about it once, if it gets made.",
      buttonLabel: 'Join the waitlist',
    },
  ],
};
