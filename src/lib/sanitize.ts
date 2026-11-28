/**
 * Lightweight server-side HTML sanitizer and slug/FAQ helpers.
 * Strips dangerous tags/attributes from rich-text HTML before saving or rendering.
 */

const STRIP_TAGS_RE = /<(script|style|iframe|object|embed|form|input|textarea|button|meta|link|base)[^>]*>[\s\S]*?<\/\1>/gi;
const SELF_CLOSING_STRIP_RE = /<(script|style|iframe|object|embed|input|meta|link|base)[^>]*\/?>/gi;
const EVENT_HANDLER_RE = /\s+on[a-z]+\s*=\s*(?:"[^"]*"|'[^']*'|[^\s>]+)/gi;
const JS_URI_RE = /(href|src)\s*=\s*(?:"\s*javascript:[^"]*"|'\s*javascript:[^']*')/gi;
const TABLE_ATTR_STRIP_RE = /<(table|thead|tbody|tfoot|tr|th|td|colgroup|col|caption|p|span|div)([^>]*)>/gi;

function cleanTableElementAttrs(_match: string, tag: string, attrs: string): string {
    const lowerTag = tag.toLowerCase();
    if (lowerTag === "th" || lowerTag === "td") {
        const kept: string[] = [];
        const colspanMatch = attrs.match(/\bcolspan\s*=\s*(?:"(\d+)"|'(\d+)'|(\d+))/i);
        const rowspanMatch = attrs.match(/\browspan\s*=\s*(?:"(\d+)"|'(\d+)'|(\d+))/i);
        const scopeMatch = attrs.match(/\bscope\s*=\s*(?:"(col|row|colgroup|rowgroup)"|'(col|row|colgroup|rowgroup)')/i);
        if (colspanMatch) kept.push(`colspan="${colspanMatch[1] || colspanMatch[2] || colspanMatch[3]}"`);
        if (rowspanMatch) kept.push(`rowspan="${rowspanMatch[1] || rowspanMatch[2] || rowspanMatch[3]}"`);
        if (scopeMatch) kept.push(`scope="${scopeMatch[1] || scopeMatch[2]}"`);
        return kept.length > 0 ? `<${lowerTag} ${kept.join(" ")}>` : `<${lowerTag}>`;
    }
    if (lowerTag === "col") {
        const spanMatch = attrs.match(/\bspan\s*=\s*(?:"(\d+)"|'(\d+)'|(\d+))/i);
        return spanMatch ? `<col span="${spanMatch[1] || spanMatch[2] || spanMatch[3]}">` : "<col>";
    }
    if (lowerTag === "table" || lowerTag === "thead" || lowerTag === "tbody" || lowerTag === "tfoot" || lowerTag === "tr" || lowerTag === "colgroup" || lowerTag === "caption") {
        return `<${lowerTag}>`;
    }
    // Strip inline style/class from pasted p/span/div while keeping safe id if any
    const cleaned = attrs
        .replace(/\s+(?:style|class|bgcolor|width|height|border|cellpadding|cellspacing|align|valign)\s*=\s*(?:"[^"]*"|'[^']*'|[^\s>]+)/gi, "");
    return `<${tag}${cleaned}>`;
}

export function sanitizeHtml(html: string): string {
    if (!html) return "";
    return html
        .replace(STRIP_TAGS_RE, "")
        .replace(SELF_CLOSING_STRIP_RE, "")
        .replace(EVENT_HANDLER_RE, "")
        .replace(JS_URI_RE, '$1="#"')
        .replace(TABLE_ATTR_STRIP_RE, cleanTableElementAttrs)
        .trim();
}

/** Wrap <table> elements in a scrollable container for mobile rendering without mutating stored HTML */
export function wrapTablesForScroll(html: string, wrapperClass: string): string {
    if (!html) return "";
    return html.replace(/<table\b[^>]*>[\s\S]*?<\/table>/gi, (tableHtml) => {
        return `<div class="${wrapperClass}">${tableHtml}</div>`;
    });
}

export function slugify(input: string): string {
    return input
        .toLowerCase()
        .trim()
        .replace(/[^a-z0-9\s-]/g, "")
        .replace(/\s+/g, "-")
        .replace(/-+/g, "-")
        .replace(/^-|-$/g, "");
}

export interface FaqItem {
    question: string;
    answer: string;
}

export function parseFaqs(raw: string | null | undefined): FaqItem[] {
    if (!raw) return [];
    try {
        const parsed = JSON.parse(raw);
        if (!Array.isArray(parsed)) return [];
        return parsed
            .filter(
                (item): item is FaqItem =>
                    item &&
                    typeof item.question === "string" &&
                    typeof item.answer === "string" &&
                    item.question.trim().length > 0 &&
                    item.answer.trim().length > 0
            )
            .map((item) => ({
                question: item.question.trim(),
                answer: item.answer.trim(),
            }));
    } catch {
        return [];
    }
}

export function parseTags(raw: string | null | undefined): string[] {
    if (!raw) return [];
    return raw
        .split(",")
        .map((t) => t.trim())
        .filter(Boolean);
}

/** Extract H2/H3 headings from HTML and inject deterministic id attributes for Table of Contents */
export interface TocHeading {
    id: string;
    text: string;
    level: 2 | 3;
}

export function extractTocAndAddIds(html: string): { html: string; headings: TocHeading[] } {
    if (!html) return { html: "", headings: [] };
    const headings: TocHeading[] = [];
    const seen = new Map<string, number>();

    const updatedHtml = html.replace(/<(h[23])([^>]*)>([\s\S]*?)<\/\1>/gi, (match, tag, attrs, inner) => {
        const level = tag.toLowerCase() === "h2" ? 2 : 3;
        const plainText = inner.replace(/<[^>]+>/g, "").trim();
        if (!plainText) return match;

        let baseId = slugify(plainText) || `section-${headings.length + 1}`;
        const count = seen.get(baseId) ?? 0;
        seen.set(baseId, count + 1);
        const id = count > 0 ? `${baseId}-${count}` : baseId;

        headings.push({ id, text: plainText, level });

        // Remove existing id attr if any, then add clean id
        const cleanAttrs = attrs.replace(/\s+id\s*=\s*(?:"[^"]*"|'[^']*'|[^\s>]+)/gi, "");
        return `<${tag}${cleanAttrs} id="${id}">${inner}</${tag}>`;
    });

    return { html: updatedHtml, headings };
}
