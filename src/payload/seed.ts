import type { Payload } from 'payload';
import { homepage, siteSettings } from './seed-content';

/**
 * Loads the starting content into an empty database. Runs on every start but
 * only writes when the page has no sections yet, so it never overwrites edits.
 */
export async function seedIfEmpty(payload: Payload) {
  const current = await payload.findGlobal({ slug: 'keyboard', depth: 0 });
  if (current.sections?.length) return;

  payload.logger.info('Empty database: loading the starting content');
  await payload.updateGlobal({ slug: 'keyboard-site', data: siteSettings });
  await payload.updateGlobal({ slug: 'keyboard', data: homepage });
}
