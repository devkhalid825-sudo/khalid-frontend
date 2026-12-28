// Clean-up for HTML written in the CMS editor before it is rendered inside a page.
// The page already provides its own <h1> and its own single JSON-LD @graph, so copies
// pasted into the CMS body would duplicate them or emit multiple JSON-LD script blocks.

// Page-level types the route template already generates cleanly.
const PAGE_LEVEL_TYPES = new Set([
  'Article',
  'BlogPosting',
  'NewsArticle',
  'BreadcrumbList',
  'WebPage',
  'WebSite',
  'Organization',
  'LocalBusiness',
  'ProfessionalService',
]);

const JSON_LD_SCRIPT_RE = /<script\b[^>]*type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi;

const typesOf = (node) => (node && typeof node === 'object' ? [].concat(node['@type'] || []) : []);
const isPageLevel = (node) => typesOf(node).some((t) => PAGE_LEVEL_TYPES.has(t));

// Elipse Studio was founded in 2021; legacy CMS posts occasionally contain "since 2014".
export function normalizeFoundingYear(text) {
  if (!text || typeof text !== 'string') return text;
  return text.replace(/\b(since\s+)2014\b/gi, '$12021');
}

// A page has exactly one <h1> (the layout's title), so editor <h1> becomes <h2>.
export function demoteH1(html) {
  if (!html || typeof html !== 'string') return html;
  return html.replace(/<h1(?=[\s>])/gi, '<h2').replace(/<\/h1>/gi, '</h2>');
}

// Extracts non-page-level structured data nodes (e.g. FAQPage, VideoObject) from CMS HTML
// so the server route can merge them into the page's single JSON-LD @graph.
export function extractEmbeddedJsonLd(html) {
  if (!html || typeof html !== 'string') return [];
  const extracted = [];
  const collect = (node) => {
    if (!node || typeof node !== 'object') return;
    if (Array.isArray(node)) {
      node.forEach(collect);
      return;
    }
    if (Array.isArray(node['@graph'])) {
      node['@graph'].forEach(collect);
      return;
    }
    if (!isPageLevel(node) && typesOf(node).length > 0) {
      extracted.push(node);
    }
  };

  for (const match of html.matchAll(JSON_LD_SCRIPT_RE)) {
    try {
      const parsed = JSON.parse(normalizeFoundingYear(match[1].trim()));
      collect(parsed);
    } catch {
      // Ignore malformed JSON-LD pasted in CMS body
    }
  }
  return extracted;
}

// Removes all embedded JSON-LD script blocks from rendered CMS HTML so the page never
// outputs duplicate or stray <script type="application/ld+json"> tags in the body.
// Valid FAQ/extra nodes are extracted server-side via extractEmbeddedJsonLd() instead.
export function stripEmbeddedPageSchema(html) {
  if (!html || typeof html !== 'string') return html;
  return html.replace(JSON_LD_SCRIPT_RE, '');
}

export const cleanCmsHtml = (html) => normalizeFoundingYear(demoteH1(stripEmbeddedPageSchema(html)));
