import { fetcher } from '@/api';
import ApiKeys from '@/api/keys';
import { SITE_URL } from '@/seo';
import { MIN_MODEL_PRODUCTS, modelTitle, phoneModels, productMatchesModel } from '@/config/data/phone-models.data';
import { fetchAllProducts } from '@/utils/all-products.util';

/**
 * /llms.txt (https://llmstxt.org): a plain Markdown map of the site for AI assistants
 * (ChatGPT, Claude, Perplexity, Gemini), so they can find the store's real pages.
 * Built only from live catalog data - no prices or claims - and cached like the sitemap.
 */
export const revalidate = 3600;

const LIMIT = 40;

type Named = { slug?: string; name?: string; title?: string };

const list = async (apiKey: string, field: string, params?: Record<string, string>): Promise<Named[]> => {
    try {
        const res = await fetcher(apiKey, 'web', 'GET', params ? { params } : undefined);
        return (res?.data?.[field] ?? []).filter((x: Named) => x?.slug);
    } catch {
        return [];
    }
};

export async function GET() {
    const page = { page_number: '1', page_size: String(LIMIT) };
    const [categories, products, articles] = await Promise.all([
        list(ApiKeys.GET_ALL_CATEGORY, 'categories'),
        list(ApiKeys.GET_Products, 'products', page),
        list(ApiKeys.GET_BLOG_POSTS, 'articles', page)
    ]);

    const lines = [
        '# استیو موبایل',
        '',
        '> استیو موبایل (stevemobile.com) فروشگاه اینترنتی گوشی موبایل، لوازم جانبی، گوشی کارکرده و خدمات تعمیر موبایل است. این فایل فهرست صفحه‌های اصلی سایت برای دستیارهای هوش مصنوعی است.',
        '',
        '## اطلاعات فروشگاه',
        `- [صفحه اصلی](${SITE_URL}/)`,
        `- [همه محصولات](${SITE_URL}/product)`,
        `- [تعمیر موبایل](${SITE_URL}/phone-repair)`,
        `- [فروش گوشی](${SITE_URL}/phone-sales)`,
        `- [درباره ما](${SITE_URL}/about-us)`,
        `- [تماس با ما](${SITE_URL}/contact-us)`,
        `- [سؤالات متداول](${SITE_URL}/faq)`,
        `- [مجله و راهنمای خرید](${SITE_URL}/blog)`,
        ''
    ];
    const section = (title: string, items: Named[], path: string) => {
        if (!items.length) return;
        lines.push(`## ${title}`);
        for (const x of items.slice(0, LIMIT)) lines.push(`- [${(x.name || x.title || x.slug)!.replace(/[[\]]/g, '')}](${SITE_URL}/${path}/${x.slug})`);
        lines.push('');
    };
    section('دسته‌های محصول', categories, 'product/category');
    const all = await fetchAllProducts().catch(() => []);
    section(
        'لوازم جانبی بر اساس مدل گوشی',
        phoneModels
            .filter((m) => all.filter((p) => productMatchesModel(m, p)).length >= MIN_MODEL_PRODUCTS)
            .map((m) => ({ slug: m.slug, name: modelTitle(m) })),
        'product/model'
    );
    section('محصولات', products, 'product');
    section('راهنماهای خرید و مقاله‌ها', articles, 'blog');

    return new Response(lines.join('\n'), {
        headers: { 'Content-Type': 'text/plain; charset=utf-8', 'Cache-Control': 'public, max-age=3600' }
    });
}
