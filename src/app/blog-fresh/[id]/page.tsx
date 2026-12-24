/**
 * The article page, built for this one request. Middleware sends `/blog/<slug>?_seo_verify=…` here: the SEO platform
 * reads a page right after changing it, and `/blog/[id]` may still be the copy cached up to 120s ago.
 */
export { default, generateMetadata } from '../../blog/[id]/page';

export const dynamic = 'force-dynamic';
