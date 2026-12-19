import { Garland, Moon, Stars } from './YaldaArt';

/**
 * Full-width night sky behind the top of a page: deep night → pomegranate, fading into the page background,
 * with stars, a crescent moon and a hanging garland. The parent must be `relative isolate`.
 */
export default function YaldaSky({ className = 'h-[420px] md:h-[600px]' }: { className?: string }) {
    return (
        <div aria-hidden='true' className={`pointer-events-none absolute inset-x-0 top-0 -z-10 overflow-hidden ${className}`}>
            <div
                className='absolute inset-0'
                style={{ backgroundImage: 'linear-gradient(180deg, #120d2e 0%, #251b5a 38%, #4b1238 68%, rgba(249,250,251,0) 100%)' }}
            />
            <Stars className='absolute inset-0 h-full w-full' />
            <Moon className='absolute top-6 left-[6%] w-20 md:top-10 md:w-28' />
            <Garland className='absolute inset-x-0 top-0 h-16 w-full md:h-24' />
        </div>
    );
}
