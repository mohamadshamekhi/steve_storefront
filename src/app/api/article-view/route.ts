import ApiKeys from '@/api/keys';
import { VISITOR_COOKIE } from '@/constants/visitor.constant';
import { NextRequest } from 'next/server';

/**
 * Counts one article view for the current browser. The article page itself is cached (ISR), so the
 * page calls this after it opens. It goes through our own origin because the API's CORS setup does
 * not allow cookies, and the API dedupes viewers by the `steve_visitor_id` cookie it issues.
 */
export async function POST(request: NextRequest) {
    const { slug } = await request.json().catch(() => ({}));
    if (typeof slug !== 'string' || !slug || slug.length > 300) return new Response(null, { status: 400 });

    const visitor = request.cookies.get(VISITOR_COOKIE)?.value;
    const headers = new Headers({ 'Cache-Control': 'no-store' });
    try {
        const upstream = await fetch(
            `${process.env.NEXT_PUBLIC_API_URL}${ApiKeys.GET_BLOG_SINGLE(encodeURIComponent(slug))}`,
            {
                headers: {
                    Accept: 'application/json',
                    ...(visitor && { Cookie: `${VISITOR_COOKIE}=${encodeURIComponent(visitor)}` })
                },
                cache: 'no-store',
                signal: AbortSignal.timeout(5000)
            }
        );
        const setCookie = upstream.headers.get('set-cookie');
        if (setCookie) headers.append('set-cookie', setCookie);
    } catch {
        // best effort: a missed view must never surface to the reader
    }
    return new Response(null, { status: 204, headers });
}
