import { isYaldaActive } from '@/config/campaign';
import AmazingSaleProductsOrganisms from '../../organisms/Landing/AmazingSaleOrganisms/AmazingSaleProductsOrganisms';
import AmazingSaleTimerOrganisms from '../../organisms/Landing/AmazingSaleOrganisms/AmazingSaleTimerOrganisms';
import { ProductProps } from '../../organisms/ProductsOrganisms/product.types';

const AmazingSaleTemplate = ({ discountProduct }: { discountProduct: ProductProps[] }) => {
    return (
        <section
            id='amazingSales'
            aria-label='شگفت‌انگیزهای استیو موبایل'
            className="bg-secondary-500 relative rounded-md bg-[url('/images/_general/bg/amazing-sale-banner.png')] bg-size-[400px] bg-repeat"
        >
            <h2 className='sr-only'>شگفت‌انگیزها</h2>
            {isYaldaActive() && discountProduct?.length > 0 && (
                <span className='text-secondary-700 absolute -top-3 right-4 z-10 rounded-full bg-[#f5c46b] px-3 py-1 text-xs font-bold shadow-sm'>
                    شگفت‌انگیزهای یلدایی
                </span>
            )}
            {discountProduct && discountProduct.length > 0 && (
                <div className='grid grid-cols-1 pt-5 lg:grid-cols-10 lg:pt-0'>
                    <AmazingSaleTimerOrganisms />
                    <AmazingSaleProductsOrganisms discountProduct={discountProduct} />
                </div>
            )}
        </section>
    );
};

export default AmazingSaleTemplate;
