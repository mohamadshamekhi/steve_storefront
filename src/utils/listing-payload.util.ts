import { ProductProps } from '@/components/ui/organisms/ProductsOrganisms/product.types';
import Blog from '@/config/types/blog.types';
import Brand from '@/config/types/brand.types';
import Categories from '@/config/types/categories.types';

// Server props are serialized into the page's HTML, so only keep what the
// listing UI renders: the card shows one image and three specs, and brand
// filters never show the long description.
export const slimListingProducts = (products?: ProductProps[] | null): ProductProps[] =>
    products?.map((product) => ({
        ...product,
        gallery: product.gallery?.slice(0, 1),
        specifications: product.specifications?.slice(0, 3)
    })) ?? [];

/** For pages that only render `ProductCardOrganisms` (no paging or filtering): just the fields the card reads. */
export const slimCardProducts = (products?: ProductProps[] | null): ProductProps[] =>
    slimListingProducts(products).map((p) => ({
        id: p.id,
        name: p.name,
        slug: p.slug,
        time: p.time,
        rating: p.rating || undefined,
        is_second_hand: p.is_second_hand || undefined,
        discount: p.discount ?? undefined,
        gallery: p.gallery?.map(({ url }) => ({ url }) as ProductProps['gallery'][number]),
        variant: p.variant?.map(({ id, price, quantity, in_stock, stock_left, variant_attribute }) => ({
            id,
            price,
            quantity,
            in_stock,
            stock_left,
            variant_attribute: variant_attribute
                ?.filter((attr) => attr.key === 'رنگ')
                .map(({ key, value }) => ({ key, value }) as NonNullable<typeof variant_attribute>[number])
        })),
        specifications: p.specifications?.map(({ key, name, value }) => ({ key, name, value, unit: '' }))
    }));

export const slimBrands = (brands?: Brand[] | null): Brand[] =>
    brands?.map((brand) => ({ ...brand, description: '' })) ?? [];

/** Only what an article card shows. */
export const slimArticles = (articles?: Blog[] | null): Blog[] =>
    articles?.map(
        ({ id, title, slug, media_url, alt, created_at, view_count }) =>
            ({ id, title, slug, media_url, alt, created_at, view_count }) as Blog
    ) ?? [];

/** The structured data stored for each category belongs in that category's own page only, not in every category menu. */
export const slimCategories = (categories?: Categories[] | null): Categories[] =>
    categories?.map((category) => ({ ...category, seo_schema: undefined })) ?? [];
