import LogoIcon from '@/components/icons/LogoIcon';
import { Candle, Moon, Pomegranate, Stars, TERMEH_BAND, Watermelon } from './YaldaArt';

const SEEDS = Array.from({ length: 10 }, (_, i) => i);

/** Page-transition loader during Yalda: night sky, the logo on a gold-ringed tile, pomegranate seeds orbiting it. */
export default function YaldaLoader() {
    return (
        <div
            className='relative flex h-full w-full flex-col items-center justify-center overflow-hidden text-white'
            style={{ background: 'radial-gradient(circle at 50% 42%, #3a2a7a 0%, #2d2566 30%, #1d1546 62%, #3d0b22 100%)' }}
            role='status'
            aria-label='در حال بارگذاری'
        >
            <Stars className='pointer-events-none absolute inset-0 h-full w-full' count={70} seed={21} />
            <span aria-hidden='true' className='absolute inset-x-0 top-0 h-3 opacity-80' style={{ backgroundImage: TERMEH_BAND, backgroundSize: '26px 9px' }} />
            <span aria-hidden='true' className='absolute inset-x-0 bottom-0 h-3 rotate-180 opacity-80' style={{ backgroundImage: TERMEH_BAND, backgroundSize: '26px 9px' }} />
            <Moon className='absolute top-[8%] left-[8%] w-20 md:w-28' />

            <div className='relative grid size-60 place-items-center md:size-72'>
                <span aria-hidden='true' className='yalda-loader-spin absolute inset-0 rounded-full border-2 border-dashed border-[#f5c46b]/45' />
                <span aria-hidden='true' className='yalda-loader-spin-rev absolute inset-6 rounded-full border border-[#f5c46b]/25' />
                <span aria-hidden='true' className='yalda-loader-spin absolute inset-0'>
                    {SEEDS.map((i) => (
                        <span
                            key={i}
                            className='absolute top-1/2 left-1/2 block h-3.5 w-2.5 rounded-full bg-[#e01e47] shadow-[0_0_10px_rgba(224,30,71,0.8)]'
                            style={{ transform: `rotate(${i * 36}deg) translateY(-7.4rem) rotate(${-i * 36}deg)`, opacity: 0.45 + (i % 5) * 0.12 }}
                        />
                    ))}
                </span>
                <span aria-hidden='true' className='absolute size-40 rounded-full bg-[#f5c46b]/20 blur-2xl' />
                <div className='yalda-loader-float relative rounded-2xl bg-white px-4 py-3 shadow-[0_0_0_2px_#f5c46b,0_0_40px_rgba(245,196,107,0.45)]'>
                    <LogoIcon className='h-12 w-auto md:h-14' />
                </div>
            </div>

            <div aria-hidden='true' className='relative -mt-6 flex items-end gap-3'>
                <Candle className='h-14' />
                <Pomegranate className='size-10' />
                <Watermelon className='w-16' />
                <Pomegranate className='size-8' />
                <Candle className='h-11' />
            </div>

            <p className='relative mt-6 text-base font-bold md:text-lg'>
                شب یلدا<span className='text-[#f5c46b]'> مبارک</span>
            </p>
            <p className='relative mt-1 text-sm text-white/70'>
                بلندترین شب سال رو با استیو بگذرون
                <span className='yalda-loader-dots' aria-hidden='true' />
            </p>
        </div>
    );
}
