type JsonLd = Record<string, unknown>;

// JSON for a <script> tag: escape "<" so stored text can't close the tag early.
export const toJsonLd = (data: unknown) => JSON.stringify(data).replace(/</g, '\\u003c');

/** schema.org type names of an object and its @graph: "Product", ["Product", "Car"] and "https://schema.org/Product" alike */
const typesOf = (item: JsonLd): string[] => [
    ...[item['@type']]
        .flat()
        .filter((t): t is string => typeof t === 'string')
        .map((t) => t.replace(/^.*[/:#]/, '')),
    ...(Array.isArray(item['@graph']) ? (item['@graph'] as JsonLd[]).flatMap((x) => (x ? typesOf(x) : [])) : [])
];

/**
 * The structured data a page prints: what the page builds itself plus what the SEO platform stored for it (`seo_schema`,
 * one object or an array). A stored object takes the place of the page's own block of the same type, because search
 * engines treat e.g. two FAQPage blocks on one page as an error.
 */
export function pageJsonLd(own: (JsonLd | null | undefined | false)[], stored?: string): JsonLd[] {
    const blocks = own.filter((x): x is JsonLd => Boolean(x));
    if (!stored) return blocks;
    let extra: JsonLd[];
    try {
        extra = [JSON.parse(stored)].flat().filter((x) => x && typeof x === 'object');
    } catch {
        return blocks; // bad stored text must never break the page
    }
    const taken = new Set(extra.flatMap(typesOf));
    return [...blocks.filter((x) => !typesOf(x).some((t) => taken.has(t))), ...extra];
}
