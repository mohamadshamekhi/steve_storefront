import { fetcher } from '@/api';
import ApiKeys from '@/api/keys';
import { ProductProps } from '@/components/ui/organisms/ProductsOrganisms/product.types';

const PAGE_SIZE = 200;
const MAX_PAGES = 20;

/** Every storefront product, paged by `pagination.total` (the API caps page_size). Cached for an hour. */
export const fetchAllProducts = async (): Promise<ProductProps[]> => {
    const page = (n: number) =>
        fetcher(ApiKeys.GET_Products, 'web', 'GET', {
            params: { page_number: String(n), page_size: String(PAGE_SIZE) },
            next: { revalidate: 3600 }
        });
    const first = await page(1);
    const items: ProductProps[] = [...(first?.data?.products ?? [])];
    const total: number = first?.data?.pagination?.total ?? items.length;
    const pages = Math.min(Math.ceil(total / PAGE_SIZE), MAX_PAGES);
    if (pages > 1) {
        const rest = await Promise.all(Array.from({ length: pages - 1 }, (_, i) => page(i + 2)));
        rest.forEach((r) => items.push(...(r?.data?.products ?? [])));
    }
    return items;
};
