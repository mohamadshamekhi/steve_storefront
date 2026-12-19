'use client';
import { YALDA_BUDGETS } from '@/config/campaign';
import ROUTES from '@/constants/routes/routes.constant';
import Link from 'next/link';
import { Garland, Moon, NIGHT_STYLE, PomegranateHalf, Stars, TERMEH_BAND, Watermelon } from './YaldaArt';

/** Product list: a Yalda night band with budget chips. */
export default function YaldaListingBand() {
    return (
        <section aria-label='هدیه‌های شب یلدا' className='relative mb-4 overflow-hidden rounded-3xl px-4 pt-10 pb-6 text-white sm:px-7' style={NIGHT_STYLE}>
            <Stars className='pointer-events-none absolute inset-0 h-full w-full' count={40} seed={5} />
            <Garland className='pointer-events-none absolute inset-x-0 top-0 h-12 w-full' />
            <Moon className='absolute top-3 left-4 hidden w-16 md:block' />
            <span aria-hidden='true' className='absolute inset-x-0 bottom-1.5 h-3 opacity-70' style={{ backgroundImage: TERMEH_BAND }} />
            <div className='relative flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between lg:pl-24'>
                <div className='flex items-center gap-3'>
                    <PomegranateHalf className='size-12 shrink-0 sm:size-14' />
                    <div>
                        <p className='text-base font-black sm:text-xl'>
                            هدیه‌ی <span className='text-[#f5c46b]'>یلدا</span> رو همین‌جا پیدا کن
                        </p>
                        <p className='text-xs text-white/75 sm:text-sm'>برای بلندترین شب سال، بر اساس بودجه‌ات انتخاب کن</p>
                    </div>
                </div>
                <ul className='no-scrollbar -mx-4 flex gap-2 overflow-x-auto px-4 pb-1 lg:mx-0 lg:px-0'>
                    {YALDA_BUDGETS.map((b) => (
                        <li key={b.query} className='shrink-0'>
                            <Link
                                href={`${ROUTES.Products}?${b.query}`}
                                className='inline-flex min-h-10 items-center rounded-full bg-white/10 px-4 text-xs font-semibold ring-1 ring-[#f5c46b]/35 transition-colors hover:bg-white/20 focus-visible:ring-2 focus-visible:ring-[#f5c46b] focus-visible:outline-none sm:text-sm'
                            >
                                {b.label}
                            </Link>
                        </li>
                    ))}
                </ul>
            </div>
            <Watermelon className='absolute -bottom-2 left-6 hidden w-24 lg:block' />
        </section>
    );
}
