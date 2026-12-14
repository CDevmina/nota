import { z } from 'zod';

/**
 * One schema, used by the browser form and the server route.
 *
 * `smartToken` is a honeypot: a field real people never see, so anything in
 * it came from a bot.
 */
export const subscribeSchema = z.object({
  email: z.string().min(1).email(),
  smartToken: z.string().max(0).optional(),
});

export type SubscribeInput = z.infer<typeof subscribeSchema>;
