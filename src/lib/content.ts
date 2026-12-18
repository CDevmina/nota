import config from '@payload-config';
import { getPayload } from 'payload';

/**
 * Reads the page's content through Payload's local API: a direct database
 * query on the server, with no HTTP hop and no token to leak. Saving in the
 * admin clears the page cache (see payload/revalidate.ts).
 */
export async function getContent() {
  const payload = await getPayload({ config });
  const [homepage, settings] = await Promise.all([
    payload.findGlobal({ slug: 'keyboard', depth: 0 }),
    payload.findGlobal({ slug: 'keyboard-site', depth: 0 }),
  ]);
  return { homepage, settings };
}
