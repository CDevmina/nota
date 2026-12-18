import type { Keyboard as Homepage, KeyboardSite as SiteSetting } from '@/payload-types';

/**
 * The page's starting content. The first time the site starts against an
 * empty database it loads this, so a fresh deploy shows a full page with no
 * manual step. After that, everything is edited in /admin and nothing reads
 * this file again.
 */

type SiteSettingsInput = Omit<SiteSetting, 'id' | 'updatedAt' | 'createdAt'>;
type HomepageInput = Omit<Homepage, 'id' | 'updatedAt' | 'createdAt'>;

const nav = [
  { label: 'Inside', href: '#inside', isExternal: false },
  { label: 'Try it', href: '#try', isExternal: false },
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
    'Stint is a concept product. The page is real: every word on it is edited in a CMS, the footage is free stock from Pexels, and the key sounds are made in your browser.',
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
    metaTitle: 'Stint 75: a keyboard for the long stretch',
    metaDescription:
      'A 75% mechanical keyboard for long days of work. Gasket-mounted, hot-swap, and quiet enough to share a room with. A concept product by Chamath Devmina.',
    ogImage: '/stint-og.jpg',
    noindex: false,
  },

  sections: [
    {
      blockType: 'intro',
      anchorId: 'top',
      eyebrow: 'Stint 75 · mechanical keyboard',
      heading: 'Made for\nthe eighth hour.',
      intro:
        'A 75% board that sounds the same at six in the evening as it did at nine. Gasket-mounted, hot-swap, and quiet enough to share a room with.',
      scrollHint: 'Scroll',
    },
    {
      blockType: 'statement',
      text: "Most keyboards are built to be photographed. This one is built for the part of the day nobody films, when your hands are tired, the room's gone quiet and there's still one more thing to finish.",
    },
    {
      blockType: 'layers',
      anchorId: 'inside',
      heading: 'Six layers, one sound.',
      intro:
        'Take it apart and every layer is there for the same reason: to keep each press soft, even and low.',
      layers: [
        {
          name: 'Keycaps',
          note: "Double-shot PBT. The letters are moulded in, so they don't wear off and the caps don't go shiny.",
          part: 'keycaps',
        },
        {
          name: 'Switches',
          note: 'Hot-swap sockets take any 3 or 5 pin switch. Pull one out with the tool in the box, no soldering.',
          part: 'switches',
        },
        {
          name: 'Plate',
          note: 'Polycarbonate. It gives a little under each press, which takes the sharp edge off the sound.',
          part: 'plate',
        },
        {
          name: 'Gasket',
          note: 'Poron strips hold the plate away from the case, so nothing rattles against metal.',
          part: 'foam',
        },
        {
          name: 'Board',
          note: 'Wired, 2.4 GHz or Bluetooth to three devices, and one key to switch between them.',
          part: 'pcb',
        },
        {
          name: 'Case',
          note: "Machined aluminium, 1.9 kg, with foam in every gap. It doesn't slide and it doesn't ring.",
          part: 'case',
        },
      ],
    },
    {
      blockType: 'typetest',
      anchorId: 'try',
      heading: 'Try it with your hands.',
      intro: 'Click the pad and type the line. Pick a switch, and turn the sound on to hear it.',
      sample: 'the quick brown fox jumps over the lazy dog before the meeting starts',
      prompt: 'Click here and start typing',
      switches: [
        { name: 'Linear', note: 'Smooth all the way down, with a low thock at the bottom.', feel: 'linear' },
        { name: 'Tactile', note: 'A small bump halfway, so you know the key went in.', feel: 'tactile' },
        { name: 'Clicky', note: 'Loud. Your housemates will have opinions.', feel: 'clicky' },
      ],
    },
    {
      blockType: 'numbers',
      heading: 'By the numbers',
      stats: [
        {
          value: 75,
          unit: '%',
          label: 'Layout',
          note: 'Function row and arrows kept, number pad gone. 84 keys in all.',
        },
        {
          value: 8000,
          unit: 'Hz',
          label: 'Polling, wired',
          note: 'It tells your computer about every press eight times a millisecond.',
        },
        {
          value: 4000,
          unit: 'mAh',
          label: 'Battery',
          note: 'Around five weeks of work days with the backlight off.',
        },
        {
          value: 1.9,
          unit: 'kg',
          label: 'Weight',
          note: 'Heavy on purpose. It stays where you put it.',
        },
      ],
    },
    {
      blockType: 'day',
      heading: 'Through the day',
      moments: [
        {
          time: '09:12',
          title: 'First coffee, first emails.',
          body: 'Keys land light and low. Nobody on the call can hear you typing.',
          shot: 'hands',
        },
        {
          time: '14:40',
          title: 'Deep in it.',
          body: 'Every key feels like the one before it, so after a while you stop noticing the board at all.',
          shot: 'keys',
        },
        {
          time: '23:05',
          title: 'One more thing.',
          body: 'Backlight down to a glow: enough to find the keys, not enough to keep you up.',
          shot: 'late',
        },
      ],
    },
    {
      blockType: 'specs',
      anchorId: 'specs',
      heading: 'Specifications',
      groups: [
        {
          title: 'Board',
          rows: [
            { label: 'Layout', value: '75%, 84 keys' },
            { label: 'Mount', value: 'Gasket' },
            { label: 'Plate', value: 'Polycarbonate' },
            { label: 'Case', value: 'Machined aluminium' },
            { label: 'Weight', value: '1.9 kg' },
          ],
        },
        {
          title: 'Typing',
          rows: [
            { label: 'Switches', value: 'Linear, tactile or clicky' },
            { label: 'Sockets', value: 'Hot-swap, 3 and 5 pin' },
            { label: 'Keycaps', value: 'Double-shot PBT' },
            { label: 'Stabilisers', value: 'Screw-in, lubed' },
          ],
        },
        {
          title: 'Connection',
          rows: [
            { label: 'Wired', value: 'USB-C, 8,000 Hz' },
            { label: 'Wireless', value: '2.4 GHz and Bluetooth 5.3' },
            { label: 'Devices', value: 'Up to 3' },
            { label: 'Battery', value: '4,000 mAh' },
          ],
        },
        {
          title: 'In the box',
          rows: [
            { label: 'Board', value: 'Stint 75' },
            { label: 'Cable', value: 'Braided USB-C' },
            { label: 'Receiver', value: '2.4 GHz dongle' },
            { label: 'Tools', value: 'Switch and keycap puller' },
          ],
        },
      ],
    },
    {
      blockType: 'closing',
      ticker: 'Stint 75 · built for the long stint',
      heading: 'The last keyboard you notice.',
      body: "Stint is a concept for now. Join the waitlist and you'll hear once if it's ever made.",
      buttonLabel: 'Join the waitlist',
    },
  ],
};
