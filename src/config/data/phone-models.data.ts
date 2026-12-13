// Backs the phone-model landing pages at /product/model/[modelSlug] ("لوازم جانبی آیفون 17 پرو مکس").
// People search by their phone model, not by category; these pages gather every product made
// for one model. Matching is done on our side (product name / en_title), because the API's
// name filter doesn't return results for the storefront list.
// A page with fewer than MIN_MODEL_PRODUCTS matches returns 404 instead of thin content.
export const MIN_MODEL_PRODUCTS = 3;

export interface PhoneModelEntry {
    slug: string;
    /** shown name, e.g. «آیفون 17 پرو مکس» */
    label: string;
    /** tested against the normalized product name + en_title (lowercase, latin digits, single spaces) */
    match: RegExp;
}

const PRO = '(?! ?(pro|plus|air|max|e\\b|mini))';

export const phoneModels: PhoneModelEntry[] = [
    { slug: 'iphone-18-pro-max', label: 'آیفون 18 پرو مکس', match: /iphone ?18 ?pro ?max/ },
    { slug: 'iphone-18-pro', label: 'آیفون 18 پرو', match: /iphone ?18 ?pro(?! ?max)/ },
    { slug: 'iphone-17-pro-max', label: 'آیفون 17 پرو مکس', match: /iphone ?17 ?pro ?max/ },
    { slug: 'iphone-17-pro', label: 'آیفون 17 پرو', match: /iphone ?17 ?pro(?! ?max)/ },
    { slug: 'iphone-17', label: 'آیفون 17', match: new RegExp(`iphone ?17${PRO}`) },
    { slug: 'iphone-16-pro-max', label: 'آیفون 16 پرو مکس', match: /iphone ?16 ?pro ?max/ },
    { slug: 'iphone-16-pro', label: 'آیفون 16 پرو', match: /iphone ?16 ?pro(?! ?max)/ },
    { slug: 'iphone-16', label: 'آیفون 16', match: new RegExp(`iphone ?16${PRO}`) },
    { slug: 'iphone-15-pro-max', label: 'آیفون 15 پرو مکس', match: /iphone ?15 ?pro ?max/ },
    { slug: 'iphone-15-pro', label: 'آیفون 15 پرو', match: /iphone ?15 ?pro(?! ?max)/ },
    { slug: 'iphone-15', label: 'آیفون 15', match: new RegExp(`iphone ?15${PRO}`) },
    { slug: 'iphone-14', label: 'آیفون 14', match: new RegExp(`iphone ?14${PRO}`) },
    { slug: 'iphone-13', label: 'آیفون 13', match: new RegExp(`iphone ?13${PRO}`) },
    { slug: 'galaxy-s24', label: 'گلکسی S24', match: /galaxy ?s24(?! ?(ultra|\+|plus|fe))/ },
    { slug: 'galaxy-s24-ultra', label: 'گلکسی S24 اولترا', match: /galaxy ?s24 ?ultra/ },
    { slug: 'redmi-note-14', label: 'ردمی نوت 14', match: /redmi ?note ?14/ }
];

const FA_DIGITS = '۰۱۲۳۴۵۶۷۸۹';
export const normalizeModelText = (s: string): string =>
    s
        .replace(/[۰-۹]/g, (d) => String(FA_DIGITS.indexOf(d)))
        .replace(/آیفون/g, 'iphone')
        .replace(/گلکسی|گلگسی/g, 'galaxy')
        .replace(/پرو ?مکس|پرومکس/g, 'pro max')
        .replace(/پرو/g, 'pro')
        .replace(/پلاس/g, 'plus')
        .replace(/اولترا|آلترا/g, 'ultra')
        .replace(/ردمی/g, 'redmi')
        .replace(/نوت/g, 'note')
        .replace(/(\d) ?ایر(?=\s|$)/g, '$1 air')
        .toLowerCase()
        .replace(/\s+/g, ' ');

const OTHER_BRANDS = /galaxy|samsung|سامسونگ|redmi|xiaomi|شیائومی|poco|پوکو|huawei|هواوی|honor|آنر|pixel/;

/** Shop names often skip the brand ("مناسب 18 پرومکس") or list two models ("17/18 pro max"). */
export const expandModelText = (raw: string): string => {
    let t = normalizeModelText(raw);
    // "17/18 pro max" -> "iphone 17 pro max iphone 18 pro max"
    t = t.replace(/(?:iphone ?)?(1[1-9]) ?\/ ?(1[1-9])( ?pro ?max| ?pro| ?plus)?/g, (_m, a, b, v = '') => `iphone ${a}${v} iphone ${b}${v}`);
    if (!OTHER_BRANDS.test(t)) t = t.replace(/(مناسب|برای|for|سازگار با) (1[1-9])(?!\d)/g, '$1 iphone $2');
    return t;
};

export const productMatchesModel = (entry: PhoneModelEntry, p: { name?: string; en_title?: string }): boolean =>
    entry.match.test(expandModelText(`${p.name ?? ''} ${p.en_title ?? ''}`));

export const modelTitle = (e: PhoneModelEntry) => `لوازم جانبی ${e.label}`;
export const modelDescription = (e: PhoneModelEntry, count: number) =>
    `${count} محصول مخصوص ${e.label}: قاب، گلس، محافظ لنز، شارژر و سایر لوازم جانبی با ضمانت اصالت از استیو موبایل.`;
export const modelBody = (e: PhoneModelEntry) =>
    `همه محصولاتی که استیو موبایل برای ${e.label} دارد یک‌جا در این صفحه آمده است؛ از قاب و گلس محافظ صفحه تا محافظ لنز دوربین و شارژر. هنگام خرید لوازم جانبی دقت کنید مدل دقیق گوشی (معمولی، پرو یا پرو مکس) با محصول یکی باشد، چون ابعاد بدنه و چیدمان دوربین در هر مدل فرق دارد. اگر درباره سازگاری محصولی سؤال دارید، با پشتیبانی استیو موبایل تماس بگیرید.`;
