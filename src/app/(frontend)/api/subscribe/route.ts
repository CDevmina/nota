import config from '@payload-config';
import { NextResponse } from 'next/server';
import { getPayload } from 'payload';
import { subscribeSchema } from '@/lib/subscribe-schema';

/**
 * Adds a waitlist signup. The public API can't create subscribers at all;
 * this route validates the email and writes with the server's own access,
 * so validation and the honeypot can't be skipped by calling Payload directly.
 */
export async function POST(request: Request) {
  const parsed = subscribeSchema.safeParse(await request.json().catch(() => null));
  if (!parsed.success) {
    return NextResponse.json({ ok: false, reason: 'invalid' }, { status: 400 });
  }

  // Honeypot filled means a bot. Report success so it learns nothing.
  if (parsed.data.smartToken) return NextResponse.json({ ok: true });

  const payload = await getPayload({ config });
  const email = parsed.data.email.trim().toLowerCase();

  // Already on the list counts as success: telling someone it failed would
  // only make them try again.
  const existing = await payload.count({ collection: 'subscribers', where: { email: { equals: email } } });
  if (existing.totalDocs > 0) return NextResponse.json({ ok: true, alreadySubscribed: true });

  try {
    await payload.create({
      collection: 'subscribers',
      data: {
        email,
        source: 'waitlist',
        userAgent: request.headers.get('user-agent')?.slice(0, 255) ?? null,
      },
    });
    return NextResponse.json({ ok: true });
  } catch (error) {
    payload.logger.error({ err: error }, 'waitlist signup failed');
    return NextResponse.json({ ok: false, reason: 'server' }, { status: 500 });
  }
}
