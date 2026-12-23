import { fetcher } from '@/api';
import ApiKeys from '@/api/keys';
import { ProductProps } from '@/components/ui/organisms/ProductsOrganisms/product.types';
import { pageSeoGenerator, PageSeoModel } from '@/seo';
import { paginatedCanonical } from '@/seo/utilities/paginated-canonical';
import { slimBrands, slimListingProducts } from '@/utils/listing-payload.util';
import { productListSchema } from '@/utils/product-list-schema.util';
import { Metadata } from 'next/types';
import ClientPage from './client-page';

interface Props {
    searchParams?: Promise<Record<string, string | string[] | undefined>>;
}

export async function generateMetadata({ searchParams }: Props): Promise<Metadata> {
    const pageNumber = (await searchParams)?.page_number;
    const data: PageSeoModel = {
        title: 'محصولات',
        description: 'مشاهده و خرید آنلاین انواع گوشی موبایل، لوازم جانبی و کالای دیجیتال با بهترین قیمت از استیو موبایل.',
        tags: 'محصولات, گوشی موبایل, لوازم جانبی, کالای دیجیتال, خرید آنلاین, استیو موبایل',
        canonical: paginatedCanonical('https://stevemobile.com/product', pageNumber),
        og_title: 'محصولات استیو موبایل',
        og_url: 'https://stevemobile.com/product',
        og_description:
            'مشاهده و خرید آنلاین انواع گوشی موبایل، لوازم جانبی و کالای دیجیتال با بهترین قیمت از استیو موبایل.',
        og_sitename: 'استیو موبایل',
        noindex: false,
        nofollow: false
    };
    return pageSeoGenerator(data, 'خرید موبایل و لوازم جانبی');
}

const fetchProductsPosts = async (
    searchParams?: Record<string, string | string[] | undefined>
): Promise<{
    data: {
        products: ProductProps[];
    };
}> => {
    const params: Record<string, string | string[]> = {};

    if (searchParams) {
        Object.entries(searchParams).forEach(([key, value]) => {
            if (value !== undefined) {
                params[key] = value;
            }
        });
    }

    const res = await fetcher(ApiKeys.GET_Products, 'web', 'GET', {
        params
    });
    return res;
};

const Products = async ({ searchParams }: Props) => {
    const resolvedParams = searchParams ? await searchParams : {};
    const [productsResponse, brandsResponse, categoriesResponse] = await Promise.all([
        fetchProductsPosts(resolvedParams),
        fetcher(ApiKeys.GET_ALL_BRAND, 'web', 'GET', { next: { revalidate: 300 } }),
        fetcher(ApiKeys.GET_ALL_CATEGORY, 'web', 'GET', { next: { revalidate: 300 } })
    ]);

    const products = slimListingProducts(productsResponse.data?.products);
    const jsonLd = [
        productListSchema(products, {
            name: 'محصولات استیو موبایل',
            url: paginatedCanonical('https://stevemobile.com/product', resolvedParams.page_number)
        }),
        {
            '@context': 'https://schema.org',
            '@type': 'BreadcrumbList',
            itemListElement: [
                { '@type': 'ListItem', position: 1, name: 'خانه', item: 'https://stevemobile.com' },
                { '@type': 'ListItem', position: 2, name: 'لیست محصولات', item: 'https://stevemobile.com/product' }
            ]
        }
    ];

    return (
        <>
            {/* "<" is escaped so admin-entered text can't close the tag early */}
            <script
                type='application/ld+json'
                dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, '\\u003c') }}
            />
            <ClientPage
                data={products}
                brands={slimBrands(brandsResponse.data?.brands)}
                categories={categoriesResponse.data?.categories?.length ? categoriesResponse.data.categories : []}
            />
        </>
    );
};

export default Products;
