/**
 * Seasonal campaign switch (Yalda 1405).
 * Everything Yalda lives in `src/components/campaign/yalda/` and is shown only inside this window.
 * To remove the campaign: delete that folder, this file, and the few `isYaldaActive()` call sites.
 *
 * NEXT_PUBLIC_CAMPAIGN=yalda forces it on (preview), NEXT_PUBLIC_CAMPAIGN=off forces it off.
 */
export const YALDA = {
    /** Campaign is visible from here… */
    start: '2026-12-15T00:00:00+03:30',
    /** …until here (end of 1 Dey 1405). */
    end: '2026-12-23T00:00:00+03:30',
    /** Sunset of 30 Azar 1405 in Tehran — the countdown target. */
    night: '2026-12-21T17:00:00+03:30'
} as const;

export function isYaldaActive(now: Date = new Date()): boolean {
    const flag = process.env.NEXT_PUBLIC_CAMPAIGN;
    if (flag === 'off') return false;
    if (flag === 'yalda') return true;
    const t = now.getTime();
    return t >= new Date(YALDA.start).getTime() && t < new Date(YALDA.end).getTime();
}

/** Budget shortcuts for gift shopping (prices are in toman, same as `min_price` / `max_price`). */
export const YALDA_BUDGETS = [
    { label: 'هدیه‌ی زیر ۱ میلیون', hint: 'کابل، قاب، پایه و گجت‌های کوچک', query: 'max_price=1000000' },
    { label: '۱ تا ۳ میلیون', hint: 'هندزفری، پاوربانک، شارژر', query: 'min_price=1000000&max_price=3000000' },
    { label: '۳ تا ۱۰ میلیون', hint: 'ساعت هوشمند، اسپیکر، هدفون', query: 'min_price=3000000&max_price=10000000' },
    { label: 'هدیه‌ی خاص', hint: 'گوشی و گجت‌های پرچمدار', query: 'min_price=10000000' }
] as const;
