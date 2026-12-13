/**
 * Reads the «پرسش‌های متداول» section of an article body (written by the growth panel as
 * `<h2>پرسش‌های متداول</h2>` followed by `<h3>question</h3><p>answer</p>` pairs) so the
 * blog page can emit FAQPage JSON-LD for it. Returns [] when the article has no such section.
 */
const strip = (html: string) =>
    html
        .replace(/<[^>]+>/g, ' ')
        .replace(/&nbsp;/g, ' ')
        .replace(/&amp;/g, '&')
        .replace(/&quot;/g, '"')
        .replace(/&#39;/g, "'")
        .replace(/&lt;/g, '<')
        .replace(/&gt;/g, '>')
        .replace(/\s+/g, ' ')
        .trim();

export function articleFaq(body: string | undefined | null): { question: string; answer: string }[] {
    if (!body) return [];
    const head = /<h2[^>]*>([\s\S]*?)<\/h2>/gi;
    let start = -1;
    for (let m = head.exec(body); m; m = head.exec(body)) {
        if (/(پرسش|سوال|سؤال)[‌\s]*(ها|‌های|های)?[‌\s]*(متداول|رایج)/.test(strip(m[1]))) {
            start = m.index + m[0].length;
            break;
        }
    }
    if (start < 0) return [];
    const rest = body.slice(start);
    const end = rest.search(/<h2[\s>]/i);
    const section = end >= 0 ? rest.slice(0, end) : rest;
    const out: { question: string; answer: string }[] = [];
    const parts = section.split(/<h3[^>]*>/i).slice(1);
    for (const part of parts) {
        const close = part.search(/<\/h3>/i);
        if (close < 0) continue;
        const question = strip(part.slice(0, close));
        const answer = strip(part.slice(close + 5));
        if (question.length >= 5 && answer.length >= 2) out.push({ question, answer: answer.slice(0, 1000) });
    }
    return out.slice(0, 20);
}
