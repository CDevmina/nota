import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { mongooseAdapter } from '@payloadcms/db-mongodb';
import { buildConfig } from 'payload';
import { Subscribers } from './payload/collections/Subscribers';
import { Users } from './payload/collections/Users';
import { Homepage } from './payload/globals/Homepage';
import { SiteSettings } from './payload/globals/SiteSettings';
import { seedIfEmpty } from './payload/seed';

const dirname = path.dirname(fileURLToPath(import.meta.url));

/** Missing secrets stop the app at start-up rather than half-working. */
function required(name: string) {
  const value = process.env[name];
  if (!value) throw new Error(`${name} is not set. See .env.example.`);
  return value;
}

export default buildConfig({
  admin: {
    user: Users.slug,
    importMap: { baseDir: path.resolve(dirname) },
    meta: { titleSuffix: ' · Stint admin' },
  },
  collections: [Users, Subscribers],
  globals: [Homepage, SiteSettings],
  secret: required('PAYLOAD_SECRET'),
  db: mongooseAdapter({ url: required('MONGODB_URI') }),
  typescript: { outputFile: path.resolve(dirname, 'payload-types.ts') },
  // No GraphQL: the site reads content through the local API on the server.
  graphQL: { disable: true },
  onInit: seedIfEmpty,
});
