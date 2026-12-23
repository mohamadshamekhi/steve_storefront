import { fetcher } from '@/api';
import ApiKeys from '@/api/keys';
import { SERVER_VISITOR_HEADERS } from '@/constants/visitor.constant';
import { findArticleImage } from '@/utils/article-media.util';

/** Serves an image that is embedded as base64 in an article's body (see article-media.util.ts). */
export async function GET(_request: Request, { params }: { params: Promise<{ slug: string; hash: string }> }) {
    const { slug, hash } = await params;
    if (!/^[0-9a-f]{20}$/.test(hash)) return new Response(null, { status: 404 });

    const load = async (revalidate: number) => {
        const res = await fetcher(ApiKeys.GET_BLOG_SINGLE(encodeURIComponent(slug)), 'web', 'GET', {
            headers: SERVER_VISITOR_HEADERS,
            next: { revalidate }
        });
        return findArticleImage(res?.data?.article?.body, hash);
    };
    // the cached body may predate an edit that added this image
    const image = (await load(3600)) ?? (await load(0));
    if (!image) return new Response(null, { status: 404, headers: { 'Cache-Control': 'no-store' } });

    return new Response(new Uint8Array(image.data), {
        headers: {
            'Content-Type': image.mime,
            // the URL holds the content's hash, so it can never change
            'Cache-Control': 'public, max-age=31536000, immutable',
            'X-Content-Type-Options': 'nosniff'
        }
    });
}
