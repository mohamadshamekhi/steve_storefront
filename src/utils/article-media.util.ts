import { createHash } from 'crypto';

/**
 * Some article bodies carry pasted images as base64 `data:` URIs, which end up in the page twice
 * (HTML + RSC payload) and make it several hundred KB. They are swapped here for
 * `/blog-media/<slug>/<hash>` URLs, answered by `src/app/blog-media/[slug]/[hash]/route.ts`.
 */
const IMG_TAG = /<img\b[^>]*?\bsrc=(["'])data:(image\/(?:png|jpe?g|webp|gif|avif));base64,([A-Za-z0-9+/=\s]+)\1[^>]*>/gi;
// anything smaller is cheaper inline than as a separate request
const MIN_BASE64_LENGTH = 1024;

const hashOf = (base64: string) => createHash('sha256').update(base64).digest('hex').slice(0, 20);

/** Pixel size read from the file header, so the browser can reserve the space before the image loads. */
export const imageSize = (b: Buffer): { width: number; height: number } | null => {
    if (b.length < 30) return null;
    if (b.readUInt32BE(0) === 0x89504e47) return { width: b.readUInt32BE(16), height: b.readUInt32BE(20) };
    if (b.toString('latin1', 0, 4) === 'RIFF' && b.toString('latin1', 8, 12) === 'WEBP') {
        const kind = b.toString('latin1', 12, 16);
        if (kind === 'VP8X') return { width: b.readUIntLE(24, 3) + 1, height: b.readUIntLE(27, 3) + 1 };
        if (kind === 'VP8 ') return { width: b.readUInt16LE(26) & 0x3fff, height: b.readUInt16LE(28) & 0x3fff };
        if (kind === 'VP8L') {
            const bits = b.readUInt32LE(21);
            return { width: (bits & 0x3fff) + 1, height: ((bits >>> 14) & 0x3fff) + 1 };
        }
        return null;
    }
    if (b.readUInt16BE(0) !== 0xffd8) return null;
    let at = 2;
    while (at + 9 < b.length && b[at] === 0xff) {
        const marker = b[at + 1];
        // SOF0–SOF15 hold the frame size; C4, C8 and CC are other segments
        if (marker >= 0xc0 && marker <= 0xcf && ![0xc4, 0xc8, 0xcc].includes(marker)) {
            return { width: b.readUInt16BE(at + 7), height: b.readUInt16BE(at + 5) };
        }
        at += 2 + b.readUInt16BE(at + 2);
    }
    return null;
};

export const externalizeArticleImages = (body: string | undefined | null, slug: string): string =>
    (body ?? '').replace(IMG_TAG, (tag, quote: string, mime: string, base64: string) => {
        if (base64.length < MIN_BASE64_LENGTH) return tag;
        const dataUri = `data:${mime};base64,${base64}`;
        const src = `/blog-media/${encodeURIComponent(slug)}/${hashOf(base64)}`;
        const rest = tag.replace(`src=${quote}${dataUri}${quote}`, '');
        // an exotic tag we could not take apart cleanly is left as it was
        if (rest.length > tag.length - dataUri.length) return tag;
        const size = /\s(?:width|height)=/i.test(rest) ? null : imageSize(Buffer.from(base64, 'base64'));
        const attrs = [
            `src="${src}"`,
            size && `width="${size.width}" height="${size.height}"`,
            !/\sloading=/i.test(rest) && 'loading="lazy"',
            !/\sdecoding=/i.test(rest) && 'decoding="async"'
        ].filter(Boolean);
        return rest.replace(/^<img\b/i, `<img ${attrs.join(' ')}`);
    });

export const findArticleImage = (body: string | undefined | null, hash: string): { mime: string; data: Buffer } | null => {
    for (const [, , mime, base64] of (body ?? '').matchAll(IMG_TAG)) {
        if (hashOf(base64) === hash) return { mime: mime.toLowerCase().replace('jpg', 'jpeg'), data: Buffer.from(base64, 'base64') };
    }
    return null;
};
