'use client';
import { YALDA } from '@/config/campaign';
import { useEffect, useState } from 'react';

const fa = (n: number) => n.toLocaleString('fa-IR');

export interface YaldaCountdown {
    /** e.g. «۲ روز و ۵ ساعت تا شب یلدا»; empty until mounted (no hydration mismatch). */
    text: string;
    /** Digits for boxed countdowns; null until mounted. */
    parts: { days: string; hours: string; minutes: string } | null;
    arrived: boolean;
}

/** Counts down to sunset of 30 Azar. Callers reserve space, so nothing shifts when it appears. Updates every 30s. */
export function useYaldaCountdown(): YaldaCountdown {
    const [now, setNow] = useState<number | null>(null);
    useEffect(() => {
        setNow(Date.now());
        const id = setInterval(() => setNow(Date.now()), 30_000);
        return () => clearInterval(id);
    }, []);
    if (now === null) return { text: '', parts: null, arrived: false };
    const ms = new Date(YALDA.night).getTime() - now;
    if (ms <= 0) return { text: 'یلداتون مبارک', parts: null, arrived: true };
    const d = Math.floor(ms / 86_400_000);
    const h = Math.floor((ms % 86_400_000) / 3_600_000);
    const m = Math.floor((ms % 3_600_000) / 60_000);
    const words = d > 0 ? [`${fa(d)} روز`, h > 0 ? `${fa(h)} ساعت` : ''] : [h > 0 ? `${fa(h)} ساعت` : '', `${fa(m)} دقیقه`];
    return { text: `${words.filter(Boolean).join(' و ')} تا شب یلدا`, parts: { days: fa(d), hours: fa(h), minutes: fa(m) }, arrived: false };
}
