import {
    MIN_MODEL_PRODUCTS,
    modelBody,
    modelDescription,
    modelTitle,
    phoneModels,
    productMatchesModel
} from '@/config/data/phone-models.data';
import { pageSeoGenerator, PageSeoModel, SITE_URL } from '@/seo';
import { fetchAllProducts } from '@/utils/all-products.util';
import { slimListingProducts } from '@/utils/listing-payload.util';
import { Metadata } from 'next/types';
import { notFound } from 'next/navigation';
import ClientPage from './client-page';

export const revalidate = 3600;
// without this a dynamic segment is never cached, even with `revalidate`
export const generateStaticParams = () => [];

interface Props {
    params: Promise<{ modelSlug: string }>;
}

const load = async (slug: string) => {
    const entry = phoneModels.find((m) => m.slug === slug);
    if (!entry) return null;
    const all = await fetchAllProducts();
    const products = all.filter((p) => productMatchesModel(entry, p));
    // only link models that have their own page (enough products)
    const models = phoneModels
        .filter((m) => all.filter((p) => productMatchesModel(m, p)).length >= MIN_MODEL_PRODUCTS)
        .map(({ slug, label }) => ({ slug, label }))
        // current model first, so it's visible without scrolling the chip row on mobile
        .sort((a, b) => Number(b.slug === slug) - Number(a.slug === slug));
    return { entry, products, models };
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
    const { modelSlug } = await params;
    const d = await load(modelSlug);
    if (!d || d.products.length < MIN_MODEL_PRODUCTS) return {};
    const title = modelTitle(d.entry);
    const description = modelDescription(d.entry, d.products.length);
    const url = `${SITE_URL}/product/model/${modelSlug}`;
    const data: PageSeoModel = {
        title,
        description,
        tags: `${title}, قاب ${d.entry.label}, گلس ${d.entry.label}, محافظ لنز ${d.entry.label}, استیو موبایل`,
        canonical: url,
        og_title: `${title} | استیو موبایل`,
        og_url: url,
        og_description: description,
        og_sitename: 'استیو موبایل',
        noindex: false,
        nofollow: false
    };
    return pageSeoGenerator(data, title);
}

const ModelLanding = async ({ params }: Props) => {
    const { modelSlug } = await params;
    const d = await load(modelSlug);
    if (!d || d.products.length < MIN_MODEL_PRODUCTS) notFound();
    const title = modelTitle(d.entry);
    const url = `${SITE_URL}/product/model/${modelSlug}`;

    const jsonLd = [
        {
            '@context': 'https://schema.org',
            '@type': 'BreadcrumbList',
            itemListElement: [
                { '@type': 'ListItem', position: 1, name: 'خانه', item: SITE_URL },
                { '@type': 'ListItem', position: 2, name: 'لیست محصولات', item: `${SITE_URL}/product` },
                { '@type': 'ListItem', position: 3, name: title, item: url }
            ]
        },
        {
            '@context': 'https://schema.org',
            '@type': 'ItemList',
            name: title,
            itemListElement: d.products.slice(0, 50).map((p, i) => ({
                '@type': 'ListItem',
                position: i + 1,
                url: `${SITE_URL}/product/${p.slug}`,
                name: p.name
            }))
        }
    ];

    return (
        <>
            <script type='application/ld+json' dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
            <ClientPage
                heading={title}
                intro={modelDescription(d.entry, d.products.length)}
                body={modelBody(d.entry)}
                current={modelSlug}
                models={d.models}
                data={slimListingProducts(d.products)}
            />
        </>
    );
};

export default ModelLanding;
