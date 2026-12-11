// Clean-up for HTML written in the CMS editor before it is rendered inside a page.
// The page already provides its own <h1> and its own Article / BreadcrumbList
// structured data, so copies pasted into the body would duplicate them.

// Types the page template already emits itself.
const PAGE_LEVEL_TYPES = new Set(['Article', 'BlogPosting', 'NewsArticle', 'BreadcrumbList', 'WebPage']);

const typesOf = (node) => (node && typeof node === 'object' ? [].concat(node['@type'] || []) : []);
const isPageLevel = (node) => typesOf(node).some((t) => PAGE_LEVEL_TYPES.has(t));

// A page has exactly one <h1> (the layout's title), so editor <h1> becomes <h2>.
export function demoteH1(html) {
  if (!html || typeof html !== 'string') return html;
  return html.replace(/<h1(?=[\s>])/gi, '<h2').replace(/<\/h1>/gi, '</h2>');
}

// Drops page-level nodes (Article, BreadcrumbList...) from JSON-LD blocks embedded
// in the body, keeping anything else (e.g. a FAQPage). Unparseable blocks are left alone.
export function stripEmbeddedPageSchema(html) {
  if (!html || typeof html !== 'string') return html;
  return html.replace(
    /<script\b[^>]*type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi,
    (match, body) => {
      let data;
      try {
        data = JSON.parse(body.trim());
      } catch {
        return match;
      }
      let kept;
      if (Array.isArray(data)) {
        kept = data.filter((n) => !isPageLevel(n));
        if (kept.length === data.length) return match;
        if (kept.length === 0) return '';
      } else if (data && Array.isArray(data['@graph'])) {
        const graph = data['@graph'].filter((n) => !isPageLevel(n));
        if (graph.length === data['@graph'].length) return match;
        if (graph.length === 0) return '';
        kept = { ...data, '@graph': graph };
      } else if (isPageLevel(data)) {
        return '';
      } else {
        return match;
      }
      return `<script type="application/ld+json">${JSON.stringify(kept).replace(/</g, '\\u003c')}</script>`;
    }
  );
}

export const cleanCmsHtml = (html) => demoteH1(stripEmbeddedPageSchema(html));
