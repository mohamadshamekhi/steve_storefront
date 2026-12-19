import { Pomegranate } from './YaldaArt';

/** Product page, under the price box: a short gift nudge for Yalda. */
export default function YaldaGiftNote() {
    return (
        <div className='bg-secondary-50 ring-secondary-100 mt-5 flex items-start gap-3 rounded-xl p-3 ring-1'>
            <Pomegranate className='size-9 shrink-0' />
            <div className='space-y-0.5'>
                <p className='text-secondary-700 text-sm font-bold'>یه هدیه‌ی یلدایی</p>
                <p className='text-xs leading-5 text-gray-600'>
                    بلندترین شب سال رو با یه هدیه برای عزیزانت به‌یادماندنی کن.
                </p>
            </div>
        </div>
    );
}
