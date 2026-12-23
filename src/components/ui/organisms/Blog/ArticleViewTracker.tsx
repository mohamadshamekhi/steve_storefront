'use client';

import { useEffect, useRef } from 'react';

/** Counts the view of an article once it is opened (see /api/article-view). */
const ArticleViewTracker = ({ slug }: { slug: string }) => {
    const sent = useRef<string | null>(null);

    useEffect(() => {
        if (sent.current === slug) return;
        sent.current = slug;
        fetch('/api/article-view', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ slug }),
            keepalive: true
        }).catch(() => {});
    }, [slug]);

    return null;
};

export default ArticleViewTracker;
