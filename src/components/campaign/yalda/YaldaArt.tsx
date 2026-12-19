/** Decorative Yalda illustrations (inline SVG, no image requests). All are aria-hidden. */

type Props = { className?: string };

export function Pomegranate({ className }: Props) {
    return (
        <svg viewBox='0 0 64 64' className={className} aria-hidden='true' focusable='false'>
            <path d='M27 9l2 6h6l2-6-4 3-1-5-1 5z' fill='#7a1b2b' />
            <circle cx='32' cy='37' r='22' fill='#c71c3c' />
            <circle cx='32' cy='37' r='22' fill='url(#pg-shine)' />
            <path d='M24 16c3-2 13-2 16 0l-2 5H26z' fill='#a41732' />
            <ellipse cx='23' cy='29' rx='5' ry='3' fill='#fff' opacity='.25' transform='rotate(-30 23 29)' />
            <defs>
                <radialGradient id='pg-shine' cx='.35' cy='.3' r='.8'>
                    <stop offset='0' stopColor='#f24c6d' />
                    <stop offset='1' stopColor='#801026' stopOpacity='.2' />
                </radialGradient>
            </defs>
        </svg>
    );
}

export function PomegranateHalf({ className }: Props) {
    const seeds = [
        [20, 30], [28, 26], [36, 26], [44, 30], [16, 38], [24, 36], [32, 34], [40, 36], [48, 38],
        [20, 44], [28, 43], [36, 43], [44, 44], [26, 50], [34, 50], [42, 49]
    ];
    return (
        <svg viewBox='0 0 64 64' className={className} aria-hidden='true' focusable='false'>
            <circle cx='32' cy='38' r='24' fill='#a41732' />
            <circle cx='32' cy='38' r='20' fill='#fde2e7' />
            <path d='M32 18v40M12 38h40' stroke='#f7c6cf' strokeWidth='2' />
            {seeds.map(([x, y]) => (
                <ellipse key={`${x}-${y}`} cx={x} cy={y} rx='3.2' ry='3.8' fill='#ed1944' />
            ))}
        </svg>
    );
}

export function Watermelon({ className }: Props) {
    return (
        <svg viewBox='0 0 80 48' className={className} aria-hidden='true' focusable='false'>
            <path d='M4 8a36 36 0 0072 0z' fill='#2f7d4f' />
            <path d='M9 8a31 31 0 0062 0z' fill='#e9f7ec' />
            <path d='M12 8a28 28 0 0056 0z' fill='#ed1944' />
            {[[22, 16], [32, 22], [40, 26], [48, 22], [58, 16], [36, 14], [46, 14]].map(([x, y]) => (
                <ellipse key={`${x}-${y}`} cx={x} cy={y} rx='1.6' ry='2.6' fill='#1f2937' />
            ))}
        </svg>
    );
}

export function Candle({ className }: Props) {
    return (
        <svg viewBox='0 0 32 64' className={className} aria-hidden='true' focusable='false'>
            <ellipse cx='16' cy='14' rx='9' ry='12' fill='#f5c46b' opacity='.25' className='yalda-glow' />
            <path d='M16 4c4 5 4 9 0 13-4-4-4-8 0-13z' fill='#f5c46b' />
            <path d='M16 9c2 3 2 5 0 7-2-2-2-4 0-7z' fill='#fff7e0' />
            <rect x='15.3' y='16' width='1.4' height='4' fill='#3b2a1a' />
            <rect x='9' y='20' width='14' height='38' rx='3' fill='#fff4e6' />
            <rect x='5' y='56' width='22' height='4' rx='2' fill='#c99a3c' />
        </svg>
    );
}

/** Repeating background of small pomegranate seeds. Use as `style={{ backgroundImage: SEED_PATTERN }}`. */
export const SEED_PATTERN =
    "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='48' height='48'%3E%3Cg fill='%23ffffff' fill-opacity='.07'%3E%3Cellipse cx='8' cy='10' rx='2.2' ry='3' transform='rotate(-20 8 10)'/%3E%3Cellipse cx='32' cy='8' rx='2' ry='2.8' transform='rotate(25 32 8)'/%3E%3Cellipse cx='22' cy='30' rx='2.4' ry='3.2'/%3E%3Cellipse cx='42' cy='38' rx='2' ry='2.8' transform='rotate(-35 42 38)'/%3E%3Ccircle cx='6' cy='40' r='1.2'/%3E%3C/g%3E%3C/svg%3E\")";

/** The night-sky gradient shared by every Yalda surface: deep night → brand primary-900 → secondary-900 (pomegranate). */
export const NIGHT_STYLE = { backgroundColor: '#2d2566', backgroundImage: 'linear-gradient(to left, #1d1546, #2d2566 55%, #5a0a1d)' } as const;

/** Gold termeh (paisley) band, for borders. Use as `style={{ backgroundImage: TERMEH_BAND }}` on a short element. */
export const TERMEH_BAND =
    "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='44' height='14'%3E%3Cg fill='none' stroke='%23f5c46b' stroke-opacity='.75' stroke-width='1.2'%3E%3Cpath d='M8 11c-4 0-5-4-3-6s6-2 7 1-1 5-4 5c4 0 6-3 5-6'/%3E%3Cpath d='M30 3c4 0 5 4 3 6s-6 2-7-1 1-5 4-5c-4 0-6 3-5 6'/%3E%3Ccircle cx='22' cy='7' r='1.3' fill='%23f5c46b' stroke='none'/%3E%3C/g%3E%3C/svg%3E\")";

/** Twinkling stars. Fills its (positioned) parent. */
export function Stars({ className, count = 46, seed = 7 }: Props & { count?: number; seed?: number }) {
    let s = seed;
    const rnd = () => ((s = (s * 9301 + 49297) % 233280) / 233280);
    const stars = Array.from({ length: count }, (_, i) => ({ x: rnd() * 1440, y: rnd() * 420, r: rnd() * 1.4 + 0.5, d: (i % 5) * 0.6 }));
    return (
        <svg className={className} viewBox='0 0 1440 420' preserveAspectRatio='xMidYMin slice' aria-hidden='true' focusable='false'>
            {stars.map((st, i) => (
                <circle key={i} cx={st.x} cy={st.y} r={st.r} fill='#fff' className={i % 3 === 0 ? 'yalda-twinkle' : undefined} style={{ animationDelay: `${st.d}s` }} opacity={i % 3 === 0 ? undefined : 0.55} />
            ))}
            {[[180, 70], [1180, 120], [760, 40]].map(([x, y]) => (
                <path key={`${x}`} d={`M${x} ${y - 7}l1.6 5.4 5.4 1.6-5.4 1.6-1.6 5.4-1.6-5.4-5.4-1.6 5.4-1.6z`} fill='#f5c46b' className='yalda-twinkle' />
            ))}
        </svg>
    );
}

export function Moon({ className }: Props) {
    return (
        <svg viewBox='0 0 120 120' className={className} aria-hidden='true' focusable='false'>
            <circle cx='60' cy='60' r='46' fill='#f5c46b' opacity='.12' />
            <circle cx='60' cy='60' r='34' fill='#f5c46b' opacity='.12' />
            <path d='M70 32a28 28 0 1 0 0 56 34 34 0 0 1 0-56z' fill='#fde9b8' />
        </svg>
    );
}

/** A string sagging across the top with pomegranates and gold stars hanging from it. */
export function Garland({ className }: Props) {
    const drops = [90, 250, 410, 570, 730, 890, 1050, 1210, 1370];
    const sag = (x: number) => 14 + 26 * Math.sin((Math.PI * ((x % 480) + 0)) / 480);
    return (
        <svg viewBox='0 0 1440 120' preserveAspectRatio='xMidYMin slice' className={className} aria-hidden='true' focusable='false'>
            <path d='M0 14 Q240 66 480 14 T960 14 T1440 14' fill='none' stroke='#f5c46b' strokeOpacity='.55' strokeWidth='1.5' />
            {drops.map((x, i) => {
                const y = sag(x);
                const len = 18 + (i % 3) * 14;
                return (
                    <g key={x} className='yalda-sway' style={{ transformOrigin: `${x}px ${y}px`, animationDelay: `${(i % 4) * 0.4}s` }}>
                        <line x1={x} y1={y} x2={x} y2={y + len} stroke='#f5c46b' strokeOpacity='.5' />
                        {i % 2 === 0 ? (
                            <g transform={`translate(${x - 12} ${y + len - 2}) scale(.38)`}>
                                <path d='M27 9l2 6h6l2-6-4 3-1-5-1 5z' fill='#7a1b2b' />
                                <circle cx='32' cy='37' r='22' fill='#c71c3c' />
                                <ellipse cx='23' cy='29' rx='5' ry='3' fill='#fff' opacity='.3' transform='rotate(-30 23 29)' />
                            </g>
                        ) : (
                            <path d={`M${x} ${y + len}l2.4 6.6 7 .4-5.4 4.4 1.8 6.8-5.8-3.8-5.8 3.8 1.8-6.8-5.4-4.4 7-.4z`} fill='#f5c46b' />
                        )}
                    </g>
                );
            })}
        </svg>
    );
}

export function GiftIcon({ className }: Props) {
    return (
        <svg viewBox='0 0 32 32' className={className} aria-hidden='true' focusable='false'>
            <rect x='5' y='13' width='22' height='15' rx='2' fill='#c71c3c' />
            <rect x='3' y='9' width='26' height='6' rx='1.5' fill='#ed1944' />
            <rect x='14' y='9' width='4' height='19' fill='#f5c46b' />
            <path d='M16 9c-2-5-8-6-8-2s6 2 8 2zM16 9c2-5 8-6 8-2s-6 2-8 2z' fill='none' stroke='#f5c46b' strokeWidth='2' />
        </svg>
    );
}

/** The Yalda table (korsi): termeh cloth, watermelon, pomegranates, candles, a Hafez divan and a dish of nuts. */
export function YaldaScene({ className }: Props) {
    const seeds = [[118, 156], [126, 150], [134, 156], [122, 164], [130, 164], [138, 162], [126, 172], [134, 172], [116, 168]];
    const nuts = [[300, 178, '#c9a227'], [308, 174, '#8bb34a'], [316, 179, '#a0522d'], [304, 182, '#e8d3a8'], [312, 183, '#8bb34a'], [320, 175, '#e8d3a8'], [296, 181, '#a0522d']];
    return (
        <svg viewBox='0 0 360 250' className={className} aria-hidden='true' focusable='false'>
            <defs>
                <radialGradient id='ys-glow' cx='.5' cy='.5' r='.5'>
                    <stop offset='0' stopColor='#f5c46b' stopOpacity='.55' />
                    <stop offset='1' stopColor='#f5c46b' stopOpacity='0' />
                </radialGradient>
                <linearGradient id='ys-cloth' x1='0' y1='0' x2='0' y2='1'>
                    <stop offset='0' stopColor='#a41732' />
                    <stop offset='1' stopColor='#6e0f24' />
                </linearGradient>
                <linearGradient id='ys-bowl' x1='0' y1='0' x2='0' y2='1'>
                    <stop offset='0' stopColor='#e3a45a' />
                    <stop offset='1' stopColor='#9a5b22' />
                </linearGradient>
            </defs>
            {/* candle glow */}
            <circle cx='62' cy='70' r='60' fill='url(#ys-glow)' className='yalda-glow' />
            <circle cx='300' cy='78' r='52' fill='url(#ys-glow)' className='yalda-glow' style={{ animationDelay: '.8s' }} />
            {/* cloth */}
            <path d='M14 150 Q180 128 346 150 L360 236 Q180 250 0 236 Z' fill='url(#ys-cloth)' />
            <path d='M6 214 Q180 230 354 214 L356 226 Q180 242 4 226 Z' fill='#f5c46b' opacity='.85' />
            {Array.from({ length: 16 }, (_, i) => (
                <path key={i} d={`M${18 + i * 21} 219c-4 0-5-4-3-6s6-2 7 1-1 5-4 5`} fill='none' stroke='#801026' strokeWidth='1.3' />
            ))}
            {Array.from({ length: 36 }, (_, i) => (
                <line key={i} x1={6 + i * 10} y1={233} x2={6 + i * 10} y2={241} stroke='#f5c46b' strokeOpacity='.7' />
            ))}
            {/* candles */}
            {[[52, 72], [72, 84], [292, 82]].map(([x, y]) => (
                <g key={x}>
                    <rect x={x - 6} y={y + 12} width='12' height={150 - y - 6} rx='3' fill='#fff4e6' />
                    <path d={`M${x} ${y - 6}c4 5 4 9 0 13-4-4-4-8 0-13z`} fill='#f5c46b' />
                    <path d={`M${x} ${y - 1}c2 3 2 5 0 7-2-2-2-4 0-7z`} fill='#fff7e0' />
                    <ellipse cx={x} cy={150} rx='10' ry='3' fill='#c99a3c' />
                </g>
            ))}
            {/* hafez divan */}
            <g transform='translate(16 166) rotate(-7)'>
                <rect width='62' height='36' rx='3' fill='#5a0a1d' />
                <rect x='3' y='3' width='56' height='30' rx='2' fill='none' stroke='#f5c46b' strokeOpacity='.8' />
                <ellipse cx='31' cy='18' rx='12' ry='9' fill='none' stroke='#f5c46b' />
                <text x='31' y='22' textAnchor='middle' fontSize='10' fontWeight='700' fill='#f5c46b' fontFamily='inherit'>حافظ</text>
                <rect y='34' width='62' height='5' rx='1' fill='#f3e6cc' />
            </g>
            {/* watermelon */}
            <g transform='translate(150 92)'>
                <path d='M0 40a54 40 0 0 0 108 0z' fill='#2f7d4f' />
                <path d='M5 40a49 35 0 0 0 98 0z' fill='#e9f7ec' />
                <ellipse cx='54' cy='40' rx='50' ry='14' fill='#ed1944' />
                <ellipse cx='54' cy='40' rx='50' ry='14' fill='none' stroke='#2f7d4f' strokeWidth='3' />
                {[[30, 38], [44, 44], [58, 36], [72, 43], [86, 39], [52, 47]].map(([x, y]) => (
                    <ellipse key={`${x}`} cx={x} cy={y} rx='1.6' ry='2.6' fill='#1f2937' />
                ))}
            </g>
            {/* bowl of pomegranates */}
            <g>
                <circle cx='106' cy='138' r='17' fill='#c71c3c' />
                <circle cx='138' cy='132' r='19' fill='#a41732' />
                <path d='M134 112l2 6h5l2-6-4 3-1-5-1 5z' fill='#7a1b2b' />
                <ellipse cx='99' cy='131' rx='4' ry='2.5' fill='#fff' opacity='.3' />
                <path d='M86 146h76c0 22-17 32-38 32s-38-10-38-32z' fill='url(#ys-bowl)' />
                <ellipse cx='124' cy='146' rx='38' ry='6' fill='#f0c27a' />
                <circle cx='127' cy='163' r='15' fill='#a41732' />
                <circle cx='127' cy='163' r='12' fill='#fde2e7' />
                {seeds.map(([x, y]) => (
                    <ellipse key={`${x}-${y}`} cx={x} cy={y} rx='2.1' ry='2.6' fill='#ed1944' />
                ))}
            </g>
            {/* nuts dish */}
            <ellipse cx='308' cy='186' rx='30' ry='9' fill='#f3e6cc' />
            <path d='M278 184c4 10 56 10 60 0' fill='#d8c39b' />
            {nuts.map(([x, y, c]) => (
                <ellipse key={`${x}-${y}`} cx={x as number} cy={y as number} rx='4' ry='2.6' fill={c as string} />
            ))}
        </svg>
    );
}
