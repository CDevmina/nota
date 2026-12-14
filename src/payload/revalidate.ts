import { revalidatePath } from 'next/cache';
import type { GlobalAfterChangeHook } from 'payload';

/**
 * Saving in the admin regenerates the page on its next request, so a change
 * is live within a second and nothing needs a redeploy.
 *
 * Outside a Next.js request (the first-run seed, a script) there is no page
 * cache to clear and revalidatePath throws, which is fine to skip.
 */
export const revalidateHome: GlobalAfterChangeHook = ({ doc, req }) => {
  try {
    revalidatePath('/');
  } catch {
    req.payload.logger.debug('revalidatePath skipped outside a request');
  }
  return doc;
};
