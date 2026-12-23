import { fetcher } from '@/api';
import ApiKeys from '@/api/keys';
import type Blog from '@/config/types/blog.types';
import { pageSeoGenerator, PageSeoModel } from '@/seo';
import { connection } from 'next/server';
import { Metadata } from 'next/types';
import ClientPage from './client-page';

export async function generateMetadata(): Promise<Metadata> {
    const data: PageSeoModel = {
        title: 'وبلاگ',
        description: 'آخرین اخبار تکنولوژی، راهنمای خرید و مقالات تخصصی موبایل و لوازم جانبی را در وبلاگ استیو موبایل بخوانید و انتخاب بهتری داشته باشید.',
        tags: 'وبلاگ, مقالات, اخبار تکنولوژی, استیو موبایل',
        canonical: 'https://stevemobile.com/blog',
        og_title: 'وبلاگ استیو موبایل',
        og_url: 'https://stevemobile.com/blog',
        og_description: 'آخرین اخبار تکنولوژی، راهنمای خرید و مقالات تخصصی موبایل و لوازم جانبی را در وبلاگ استیو موبایل بخوانید و انتخاب بهتری داشته باشید.',
        og_sitename: 'استیو موبایل',
        noindex: false,
        nofollow: false
    };
    return pageSeoGenerator(data, 'وبلاگ موبایل و تکنولوژی');
}

// Always the unfiltered list: ClientPage only uses it as the first paint of the unfiltered
// view and fetches `?title=` results itself, so the query must not split this cache.
// The page itself stays dynamic: prerendering would drop the articles from the HTML,
// because ClientPage reads the query (nuqs) and would bail out to client rendering.
const fetchBlogPosts = async (): Promise<{ data: { articles: Blog[] } }> =>
    fetcher(ApiKeys.GET_BLOG_POSTS, 'web', 'GET', { next: { revalidate: 120 } });

const Blog = async () => {
    // not `force-dynamic`: that would also turn off the fetch cache above
    await connection();
    const res = await fetchBlogPosts();
    const articles = res?.data?.articles;
    return <ClientPage data={articles?.length ? articles : []} />;
};

export default Blog;
