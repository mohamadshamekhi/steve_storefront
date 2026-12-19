import { Pomegranate } from './YaldaArt';

/** Small «یلدا» mark under the discount badge of a product card (only on discounted cards). */
export default function YaldaCardMark() {
    return (
        <span className='text-secondary-700 absolute top-8.5 right-2 z-10 flex items-center gap-0.5 rounded-md bg-white/90 px-1 py-0.5 text-[10px] font-bold shadow-sm backdrop-blur-sm'>
            <Pomegranate className='size-3.5' />
            یلدا
        </span>
    );
}
