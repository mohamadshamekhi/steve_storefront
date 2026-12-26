import { SingleProductItem } from '@/models/product.model';
import { discountedPrice, variantDiscount } from './price.util';
import { isVariantInStock } from './stock.util';

type Variant = SingleProductItem['variants'][number];

/**
 * The variant a product is offered with before the visitor picks one: the cheapest that can be bought now, or the
 * cheapest of all when none can. Equal prices keep the admin's order. The Torob feed and the product page both use it,
 * so someone who comes from Torob lands on the price and stock Torob showed.
 */
export const defaultVariant = (product: Pick<SingleProductItem, 'variants' | 'discount'>): Variant => {
    const variants = product.variants ?? [];
    const priced = variants.filter((v) => v.price > 0);
    const buyable = priced.filter((v) => isVariantInStock(v));
    const price = (v: Variant) => discountedPrice(v.price, variantDiscount(v.id, product.discount));
    const pool = buyable.length ? buyable : priced.length ? priced : variants;
    return pool.reduce((best, v) => (price(v) < price(best) ? v : best), pool[0]);
};
