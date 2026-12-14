import type { CollectionConfig } from 'payload';

/** People who can sign in to /admin. Only a signed-in user can add another. */
export const Users: CollectionConfig = {
  slug: 'users',
  auth: true,
  admin: { useAsTitle: 'email' },
  fields: [],
};
