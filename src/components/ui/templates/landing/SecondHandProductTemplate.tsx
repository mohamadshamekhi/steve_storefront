'use client';

import Link from 'next/link';
import { useRef } from 'react';

import 'swiper/css';
import 'swiper/css/navigation';
import { Navigation } from 'swiper/modules';
import { SwiperSlide } from 'swiper/react';
import SwiperComponent from '../../atoms/Swiper/Swiper';

import Button from '../../atoms/Button/Button';
import ProductOrganisms from '../../organisms/ProductCard/ProductOrganisms';

import ChevronLeft from '@/components/icons/ChevronLeft';
import ChevronRight from '@/components/icons/ChevronRight';

import ROUTES from '@/constants/routes/routes.constant';

import { ProductProps } from '../../organisms/ProductsOrganisms/product.types';

const icon = (
    <svg width='24' height='24' viewBox='0 0 24 24' fill='none' xmlns='http://www.w3.org/2000/svg'>
        <path
            fillRule='evenodd'
            clipRule='evenodd'
            d='M16.7126 20.9736C17.5126 20.9697 17.9004 21.353 17.8761 22.1236C17.8285 22.4072 17.6866 22.6354 17.4504 22.8081C16.2277 23.4569 14.9223 23.8402 13.5343 23.9581C13.0312 23.8014 12.7663 23.4637 12.7397 22.945C12.7859 22.4814 13.0318 22.1619 13.4775 21.9866C14.635 21.8654 15.7134 21.5277 16.7126 20.9736Z'
            fill='#1F2937'
        />
        <path
            fillRule='evenodd'
            clipRule='evenodd'
            d='M21.1963 16.7569C22.2102 16.7943 22.6169 17.2871 22.4166 18.2355C21.8624 19.2819 21.134 20.2037 20.2315 21.0009C19.3046 21.3842 18.756 21.0921 18.5856 20.1248C18.5892 19.9829 18.6176 19.846 18.6707 19.7141C19.0094 19.3324 19.3688 18.9673 19.7491 18.6188C20.1344 18.1372 20.4749 17.626 20.7707 17.0855C20.8906 16.942 21.0325 16.8325 21.1963 16.7569Z'
            fill='#5A4FCF'
        />
        <path
            fillRule='evenodd'
            clipRule='evenodd'
            d='M22.6152 10.8427C23.2347 10.7899 23.6792 11.0272 23.949 11.5546C24.0838 12.9137 23.9514 14.2462 23.5517 15.5522C23.3637 15.9211 23.0515 16.1036 22.6152 16.0998C21.988 15.9966 21.6474 15.6407 21.5936 15.032C21.8892 13.8541 22.0121 12.6585 21.9625 11.4451C22.0994 11.1577 22.317 10.957 22.6152 10.8427Z'
            fill='#5A4FCF'
        />
        <path
            fillRule='evenodd'
            clipRule='evenodd'
            d='M11.8316 5.0928C12.0841 5.07319 12.2828 5.16443 12.4275 5.3666C12.4464 7.24672 12.4654 9.1269 12.4843 11.007C13.4247 11.4244 13.7747 12.118 13.5343 13.0879C14.8194 14.045 16.0964 15.0124 17.3653 15.9903C17.4172 16.3879 17.2374 16.6251 16.8261 16.7022C15.4822 15.7977 14.1769 14.8394 12.9099 13.8272C12.7382 13.8581 12.5679 13.9129 12.3991 13.9915C11.3583 14.1365 10.6867 13.7257 10.3843 12.7594C10.2907 11.9279 10.6407 11.3437 11.4343 11.007C11.4816 9.12717 11.5099 7.247 11.5194 5.3666C11.5962 5.24345 11.7002 5.15216 11.8316 5.0928Z'
            fill='#1F2937'
        />
        <path
            fillRule='evenodd'
            clipRule='evenodd'
            d='M20.5153 5.0928C20.9572 5.07352 21.3261 5.21957 21.622 5.53089C22.3506 6.44359 22.9182 7.44759 23.3247 8.54276C23.4128 9.48 22.9681 9.90894 21.9909 9.82965C21.8349 9.76815 21.693 9.68601 21.5652 9.58322C21.298 8.97603 21.0142 8.37366 20.7139 7.7761C20.4146 7.2867 20.093 6.81214 19.7491 6.35231C19.6261 5.71297 19.8815 5.29317 20.5153 5.0928Z'
            fill='#1F2937'
        />
        <path
            fillRule='evenodd'
            clipRule='evenodd'
            d='M19.6639 4.76423C17.7531 4.83723 15.8424 4.83723 13.9316 4.76423C14.2147 4.29115 14.4984 3.81653 14.7829 3.34044C11.1697 2.36415 7.97245 3.08518 5.19111 5.50351C2.02651 8.6738 1.27926 12.3154 2.94925 16.4284C4.4463 19.4052 6.87734 21.2397 10.2424 21.9319C10.5653 21.9576 10.887 21.9941 11.2073 22.0414C11.9777 22.3546 12.1764 22.8749 11.8032 23.6021C11.5304 23.9181 11.1804 24.0459 10.7532 23.9854C6.34655 23.4168 3.13984 21.2264 1.13305 17.4141C-0.840981 12.872 -0.23562 8.69187 2.94925 4.87375C6.49877 1.26933 10.765 0.137604 15.7477 1.47855C15.8658 1.46838 15.9509 1.41362 16.0032 1.31427C16.268 0.87618 16.5329 0.43809 16.7977 0C17.7661 1.58193 18.7214 3.17 19.6639 4.76423Z'
            fill='#1F2937'
        />
    </svg>
);

function SecondHandTemplate({ secondHandProducts }: { secondHandProducts: ProductProps[] }) {
    const prevRef = useRef<HTMLButtonElement | null>(null);
    const nextRef = useRef<HTMLButtonElement | null>(null);

    return (
        <section>
            <div className='mb-7 flex flex-row-reverse flex-wrap items-center justify-between gap-2 sm:flex-row'>
                <div className='flex gap-2'>
                    <Button ref={prevRef} aria-label='مورد قبلی' variant='light' color='primary' size='sm' className='!rounded-full px-2 py-2'>
                        <ChevronRight className='text-primary-900' />
                    </Button>

                    <Button ref={nextRef} aria-label='مورد بعدی' variant='light' color='primary' size='sm' className='!rounded-full px-2 py-2'>
                        <ChevronLeft className='text-primary-900' />
                    </Button>
                </div>
                <div className='flex items-center gap-1'>
                    {icon}
                    <h2 className='yt-title mr-1 text-base font-bold text-gray-800 md:text-lg lg:text-2xl'>
                        منتخب محصولات دست دوم
                    </h2>
                </div>
                <Link href={ROUTES.Products} className='hidden items-center text-sm font-normal sm:flex sm:text-base'>
                    مشاهده همه
                    <svg
                        className='mr-2'
                        width='6'
                        height='10'
                        viewBox='0 0 6 10'
                        fill='none'
                        xmlns='http://www.w3.org/2000/svg'
                    >
                        <path
                            d='M5 9L1 5L5 1'
                            stroke='#374151'
                            strokeWidth='1.5'
                            strokeLinecap='round'
                            strokeLinejoin='round'
                        />
                    </svg>
                </Link>
            </div>

            <SwiperComponent
                modules={[Navigation]}
                spaceBetween={25}
                slidesPerView={5}
                navigation={{
                    prevEl: prevRef.current,
                    nextEl: nextRef.current
                }}
                breakpoints={{
                    1024: { slidesPerView: 4 },
                    728: { slidesPerView: 3 },
                    0: { slidesPerView: 2 }
                }}
                onInit={(swiper) => {
                    // eslint-disable-next-line @typescript-eslint/ban-ts-comment
                    // @ts-ignore
                    swiper.params.navigation.prevEl = prevRef.current;
                    // eslint-disable-next-line @typescript-eslint/ban-ts-comment
                    // @ts-ignore
                    swiper.params.navigation.nextEl = nextRef.current;
                    swiper.navigation.init();
                    swiper.navigation.update();
                }}
            >
                {secondHandProducts.map((product, idx) => (
                    <SwiperSlide key={idx}>
                        <ProductOrganisms product={product} />
                    </SwiperSlide>
                ))}
            </SwiperComponent>

            <Link
                href={ROUTES.Products}
                className='mt-6 flex items-center justify-center text-sm font-normal sm:hidden sm:text-base'
            >
                مشاهده همه
                <svg
                    className='mr-2'
                    width='6'
                    height='10'
                    viewBox='0 0 6 10'
                    fill='none'
                    xmlns='http://www.w3.org/2000/svg'
                >
                    <path
                        d='M5 9L1 5L5 1'
                        stroke='#374151'
                        strokeWidth='1.5'
                        strokeLinecap='round'
                        strokeLinejoin='round'
                    />
                </svg>
            </Link>
        </section>
    );
}

export default SecondHandTemplate;
