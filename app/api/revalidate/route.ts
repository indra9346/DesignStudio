import { revalidateTag } from 'next/cache';
import { CONTENT_TAG } from '@/lib/db';

/** Called by the studio panel after a save, so changes show at once. Admins only. */
export async function POST(req: Request) {
  const auth = req.headers.get('authorization') ?? '';
  if (!auth.startsWith('Bearer ')) return new Response(null, { status: 401 });
  const r = await fetch(`${process.env.NEXT_PUBLIC_SUPABASE_URL}/rest/v1/rpc/sqft_is_admin`, {
    method: 'POST', cache: 'no-store', body: '{}',
    headers: { apikey: process.env.NEXT_PUBLIC_SUPABASE_KEY!, Authorization: auth, 'Content-Type': 'application/json' },
  });
  if (!r.ok || (await r.json()) !== true) return new Response(null, { status: 403 });
  revalidateTag(CONTENT_TAG, { expire: 0 });
  return Response.json({ ok: true });
}
