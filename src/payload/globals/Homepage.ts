import type { GlobalConfig } from 'payload';
import { sectionBlocks } from '../blocks';
import { revalidateHome } from '../revalidate';

/**
 * The keyboard page lives under its own slug. The pages it replaced are still
 * stored, untouched (the timer under `homepage`, the headphones under `page`),
 * so going back to either is a revert away.
 */
export const Homepage: GlobalConfig = {
  slug: 'keyboard',
  label: 'Page',
  admin: {
    description: 'The whole page, top to bottom. Drag sections to reorder them.',
  },
  access: { read: () => true },
  hooks: { afterChange: [revalidateHome] },
  fields: [
    {
      name: 'seo',
      label: 'Search and sharing',
      type: 'group',
      fields: [
        { name: 'metaTitle', label: 'Page title', type: 'text', required: true },
        { name: 'metaDescription', label: 'Description', type: 'textarea', required: true },
        {
          name: 'ogImage',
          label: 'Share image path',
          type: 'text',
          admin: { description: 'Picture shown when the link is shared, e.g. /stint-og.jpg.' },
        },
        { name: 'noindex', label: 'Hide from search engines', type: 'checkbox' },
      ],
    },
    {
      name: 'sections',
      type: 'blocks',
      blocks: sectionBlocks,
      required: true,
    },
  ],
};
