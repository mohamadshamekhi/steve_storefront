import { ProductProps } from '@/components/ui/organisms/ProductsOrganisms/product.types';
import { ProductDiscount } from '@/models/product.model';
import { SITE_URL } from '@/seo';
import { discountedPrice, variantDiscount } from './price.util';
import { isVariantInStock } from './stock.util';

// API prices are in Toman; schema.org needs an ISO currency, so they are sent as Rial.
const TOMAN_TO_RIAL = 10;

/** CollectionPage + ItemList of the products shown on a listing page, with the prices the buyer sees. */
export const productListSchema = (products: ProductProps[], page: { name: string; url: string }) => ({
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: page.name,
    url: page.url,
    inLanguage: 'fa-IR',
    mainEntity: {
        '@type': 'ItemList',
        numberOfItems: products.length,
        itemListElement: products
            .filter((p) => p.slug && p.name)
            .map((product, index) => {
                const url = `${SITE_URL}/product/${encodeURIComponent(product.slug!)}`;
                const image = product.gallery?.find((g) => g.is_primary)?.url ?? product.gallery?.[0]?.url;
                const discounts = (Array.isArray(product.discount) ? product.discount : []) as ProductDiscount[];
                const prices = (product.variant ?? [])
                    .map((v) => discountedPrice(Number(v.price), variantDiscount(v.id ?? '', discounts)))
                    .filter((price) => price > 0);
                return {
                    '@type': 'ListItem',
                    position: index + 1,
                    item: {
                        '@type': 'Product',
                        name: product.name!.trim(),
                        url,
                        ...(image && { image }),
                        ...(prices.length > 0 && {
                            offers: {
                                '@type': 'AggregateOffer',
                                priceCurrency: 'IRR',
                                lowPrice: Math.min(...prices) * TOMAN_TO_RIAL,
                                highPrice: Math.max(...prices) * TOMAN_TO_RIAL,
                                offerCount: prices.length,
                                availability: product.variant.some((v) => isVariantInStock(v))
                                    ? 'https://schema.org/InStock'
                                    : 'https://schema.org/OutOfStock'
                            }
                        })
                    }
                };
            })
    }
});
