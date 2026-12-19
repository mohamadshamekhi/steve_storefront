'use client';
import Link from 'next/link';
import { Candle, NIGHT_STYLE, Pomegranate, Stars, TERMEH_BAND, Watermelon } from './YaldaArt';
import { useYaldaCountdown } from './useYaldaCountdown';

/** Site-wide top strip during Yalda (replaces the advertise image). Fixed height, so no layout shift. */
export default function YaldaStrip() {
    const { text } = useYaldaCountdown();
    return (
        <Link
            href='/#yalda-gifts'
            className='relative flex h-12 items-center justify-center gap-3 overflow-hidden px-4 text-white md:h-13'
            style={NIGHT_STYLE}
            aria-label='هدیه‌های شب یلدا در استیو موبایل'
        >
            <Stars className='pointer-events-none absolute inset-0 h-full w-full' count={30} seed={3} />
            <span aria-hidden='true' className='absolute inset-x-0 bottom-0 h-1.5 opacity-70' style={{ backgroundImage: TERMEH_BAND, backgroundSize: '22px 7px' }} />
            <Watermelon className='absolute top-1/2 left-6 hidden w-12 -translate-y-1/2 sm:block' />
            <Candle className='absolute top-1/2 right-6 hidden h-9 -translate-y-1/2 lg:block' />
            <Pomegranate className='relative size-7 shrink-0 md:size-8' />
            <span className='text-caption1-bold md:text-body2-bold relative truncate'>
                شب یلدا، بلندترین شب سال
                <span className='hidden font-normal text-white/80 sm:inline'> — هدیه‌اش با استیو</span>
            </span>
            <span className='relative hidden min-w-40 rounded-full bg-white/10 px-3 py-1 text-center text-xs text-[#f5c46b] ring-1 ring-white/15 md:inline-block'>
                {text || '\u00a0'}
            </span>
            <span className='text-secondary-700 relative shrink-0 rounded-full bg-[#f5c46b] px-3 py-1 text-xs font-bold shadow-[0_0_16px_rgba(245,196,107,0.55)]'>
                هدیه‌های یلدا
            </span>
        </Link>
    );
}
