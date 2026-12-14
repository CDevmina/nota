import type { CollectionConfig } from 'payload';

/**
 * Waitlist signups. Nobody can read or write these over the public API:
 * signups arrive through /api/subscribe, which validates them and writes with
 * the server's own access, and only signed-in admins can see the list.
 */
export const Subscribers: CollectionConfig = {
  slug: 'subscribers',
  admin: {
    useAsTitle: 'email',
    defaultColumns: ['email', 'createdAt'],
    description: 'People who joined the waitlist.',
  },
  access: {
    read: ({ req }) => Boolean(req.user),
    create: () => false,
    update: ({ req }) => Boolean(req.user),
    delete: ({ req }) => Boolean(req.user),
  },
  fields: [
    { name: 'email', type: 'email', required: true, unique: true, index: true },
    { name: 'source', type: 'text', defaultValue: 'waitlist' },
    { name: 'userAgent', type: 'text' },
  ],
};
