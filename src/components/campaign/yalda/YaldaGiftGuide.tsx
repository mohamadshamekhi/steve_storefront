'use client';
import { YALDA_BUDGETS } from '@/config/campaign';
import ROUTES from '@/constants/routes/routes.constant';
import Link from 'next/link';
import { GiftIcon, NIGHT_STYLE, Stars, TERMEH_BAND, YaldaScene } from './YaldaArt';
import { useYaldaCountdown } from './useYaldaCountdown';

const GOLD = 'text-[#f5c46b]';

function Termeh({ className }: { className: string }) {
    return <span aria-hidden='true' className={`absolute inset-x-0 h-3.5 ${className}`} style={{ backgroundImage: TERMEH_BAND }} />;
}

/** Home page: «یلدای استیو» — the Yalda table, a countdown, and budget shortcuts into the product list. */
export default function YaldaGiftGuide() {
    const { parts, arrived } = useYaldaCountdown();
    const boxes: [string, string | undefined][] = [
        ['روز', parts?.days],
        ['ساعت', parts?.hours],
        ['دقیقه', parts?.minutes]
    ];
    return (
        <section
            id='yalda-gifts'
            aria-labelledby='yalda-gifts-title'
            className='relative scroll-mt-24 overflow-hidden rounded-3xl px-5 pt-12 pb-10 text-white shadow-[0_24px_60px_-20px_rgba(45,37,102,0.7)] sm:px-8 lg:px-12 lg:pt-14 lg:pb-12'
            style={NIGHT_STYLE}
        >
            <Stars className='pointer-events-none absolute inset-0 h-full w-full' count={60} seed={11} />
            <span aria-hidden='true' className='pointer-events-none absolute -top-24 left-1/4 size-80 rounded-full bg-[#f5c46b]/10 blur-3xl' />
            <Termeh className='top-2 opacity-80' />
            <Termeh className='bottom-2 rotate-180 opacity-80' />

            <div className='relative grid items-center gap-6 lg:grid-cols-12 lg:gap-8'>
                <div className='space-y-4 text-center lg:col-span-6 lg:text-right'>
                    <p className={`text-sm leading-7 ${GOLD} opacity-90`}>
                        «صبح امید که بُد معتکف پرده‌ی غیب
                        <br />
                        گو برون آی که کار شب تار آخر شد» <span className='text-white/60'>— حافظ</span>
                    </p>
                    <h2 id='yalda-gifts-title' className='text-3xl leading-tight font-black sm:text-4xl lg:text-5xl'>
                        یلدای <span className={GOLD}>استیو</span>
                    </h2>
                    <p className='mx-auto max-w-md text-base leading-7 text-white/85 lg:mx-0'>
                        بلندترین شب سال، بهترین بهونه برای غافلگیر کردن عزیزاته. هدیه‌ش رو از استیو انتخاب کن.
                    </p>

                    {!arrived && (
                        <div className='flex justify-center gap-2 lg:justify-start' aria-label='زمان باقی‌مانده تا شب یلدا'>
                            {boxes.map(([label, v]) => (
                                <div key={label} className='flex w-17 min-w-17 shrink-0 flex-col items-center rounded-2xl bg-white/10 py-2 ring-1 ring-[#f5c46b]/30 backdrop-blur-sm'>
                                    <span className={`text-2xl leading-8 font-black tabular-nums ${GOLD}`}>{v ?? '–'}</span>
                                    <span className='text-[11px] whitespace-nowrap text-white/70'>{label}</span>
                                </div>
                            ))}
                            <span className='self-center pr-1 text-xs whitespace-nowrap text-white/70'>تا شب یلدا</span>
                        </div>
                    )}

                    <Link
                        href={`${ROUTES.Products}?order_by=most_sold`}
                        className='text-secondary-800 inline-flex min-h-11 shrink-0 items-center gap-2 rounded-full whitespace-nowrap bg-[#f5c46b] px-6 text-sm font-bold shadow-[0_0_28px_rgba(245,196,107,0.45)] transition-transform focus-visible:ring-2 focus-visible:ring-white focus-visible:outline-none lg:hover:-translate-y-0.5'
                    >
                        <GiftIcon className='size-5' />
                        انتخاب هدیه‌ی یلدا
                    </Link>
                </div>

                <div className='lg:col-span-6'>
                    <YaldaScene className='mx-auto w-full max-w-sm drop-shadow-[0_18px_30px_rgba(0,0,0,0.35)] lg:max-w-lg' />
                </div>
            </div>

            <ul className='relative mt-7 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4'>
                {YALDA_BUDGETS.map((b) => (
                    <li key={b.query}>
                        <Link
                            href={`${ROUTES.Products}?${b.query}&order_by=most_sold`}
                            className='group flex h-full min-h-28 flex-col gap-1.5 rounded-2xl bg-white/[0.07] p-3.5 ring-1 ring-white/15 backdrop-blur-sm transition-colors hover:bg-white/[0.13] focus-visible:ring-2 focus-visible:ring-[#f5c46b] focus-visible:outline-none sm:p-4'
                        >
                            <GiftIcon className='size-7' />
                            <span className='text-sm font-bold sm:text-base'>{b.label}</span>
                            <span className='text-xs leading-5 text-white/70'>{b.hint}</span>
                            <span className={`mt-auto text-xs font-semibold ${GOLD}`}>
                                دیدن هدیه‌ها
                                <span aria-hidden='true' className='inline-block transition-transform lg:group-hover:-translate-x-1'> ←</span>
                            </span>
                        </Link>
                    </li>
                ))}
            </ul>
        </section>
    );
}
