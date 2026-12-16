import { useEffect, useRef } from 'react';

// A browser back/forward navigation fires `popstate` before the page remounts; only then
// do we restore the saved scroll, so a fresh visit through a link still starts at the top.
let lastPop = 0;
if (typeof window !== 'undefined') {
    window.addEventListener('popstate', () => {
        lastPop = Date.now();
    });
}

/**
 * Remembers the scroll position of a long list under `key` and, when the user comes
 * back to it (browser back), scrolls to the same spot once `ready` (data rendered).
 */
export default function useScrollRestore(key: string, ready: boolean) {
    const storageKey = `scroll:${key}`;
    const restored = useRef(false);

    useEffect(() => {
        let raf = 0;
        const save = () => {
            cancelAnimationFrame(raf);
            raf = requestAnimationFrame(() => {
                try {
                    sessionStorage.setItem(storageKey, String(window.scrollY));
                } catch {}
            });
        };
        window.addEventListener('scroll', save, { passive: true });
        return () => {
            cancelAnimationFrame(raf);
            window.removeEventListener('scroll', save);
        };
    }, [storageKey]);

    useEffect(() => {
        if (!ready || restored.current) return;
        restored.current = true;
        if (Date.now() - lastPop > 3000) return;
        let saved = 0;
        try {
            saved = Number(sessionStorage.getItem(storageKey)) || 0;
        } catch {}
        if (saved <= 0) return;
        let tries = 0;
        const go = () => {
            window.scrollTo(0, saved);
            if (Math.abs(window.scrollY - saved) > 4 && tries++ < 20) setTimeout(go, 50);
        };
        go();
    }, [ready, storageKey]);
}
