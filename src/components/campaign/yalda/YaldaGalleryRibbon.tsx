import { NIGHT_STYLE, Pomegranate } from './YaldaArt';

/** Product page: a small «هدیه‌ی یلدایی» ribbon on the main gallery image. */
export default function YaldaGalleryRibbon() {
    return (
        <span
            className='pointer-events-none absolute top-3 right-3 z-10 flex items-center gap-1.5 rounded-full py-1 pr-1 pl-3 text-xs font-bold text-white shadow-md'
            style={NIGHT_STYLE}
        >
            <Pomegranate className='size-6' />
            هدیه‌ی یلدایی
        </span>
    );
}
