import ROUTES from '@/constants/routes/routes.constant';
import Link from 'next/link';
import ManualBreadcrumb from '../ui/molecules/Breadcrumbs/ManualBreadcrumb';
import StoreContentSection from '../ui/molecules/StoreContentSection/StoreContentSection';
import Container from '../ui/organisms/Container/Container';
import { ProductProps } from '../ui/organisms/ProductsOrganisms/product.types';
import ProductCardOrganisms from '../ui/organisms/ProductsOrganisms/ProductCardOrganisms';

interface ModelLandingPageProps {
    heading: string;
    intro: string;
    body: string;
    current: string;
    models: { slug: string; label: string }[];
    data: ProductProps[];
}

/** /product/model/[modelSlug]: every product made for one phone model, with links to the other models. */
const ModelLandingPage = ({ heading, intro, body, current, models, data }: ModelLandingPageProps) => (
    <Container>
        <div className='space-y-4 pb-6 lg:space-y-6'>
            <ManualBreadcrumb
                items={[
                    { label: 'خانه', href: ROUTES.Landing },
                    { label: 'لیست محصولات', href: ROUTES.Products },
                    { label: heading, isCurrent: true as const }
                ]}
            />

            <header className='rounded-2xl bg-white p-4 shadow-[0_1px_3px_rgba(16,24,40,0.06)] lg:p-6'>
                <h1 className='text-subtitle1-bold lg:text-h4-bold text-gray-900'>{heading}</h1>
                <p className='text-body2-regular mt-2 text-gray-600'>{intro}</p>
            </header>

            <nav aria-label='مدل‌های دیگر' className='no-scrollbar -mx-1 flex gap-2 overflow-x-auto px-1 pb-1'>
                {models.map((m) => (
                    <Link
                        key={m.slug}
                        href={`${ROUTES.Products}/model/${m.slug}`}
                        aria-current={m.slug === current ? 'page' : undefined}
                        className={
                            m.slug === current
                                ? 'bg-primary-600 text-caption1-medium inline-flex min-h-11 shrink-0 items-center rounded-full px-4 whitespace-nowrap text-white'
                                : 'text-caption1-medium hover:border-primary-300 inline-flex min-h-11 shrink-0 items-center rounded-full border border-gray-200 bg-white px-4 whitespace-nowrap text-gray-700 transition-colors'
                        }
                    >
                        {m.label}
                    </Link>
                ))}
            </nav>

            <ul className='grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 xl:grid-cols-4'>
                {data.map((product) => (
                    <ProductCardOrganisms product={product} key={product.slug ?? product.name} />
                ))}
            </ul>

            <StoreContentSection title={`راهنمای خرید ${heading}`} body={body} />
        </div>
    </Container>
);

export default ModelLandingPage;
