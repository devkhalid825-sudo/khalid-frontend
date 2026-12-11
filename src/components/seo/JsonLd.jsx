import React from 'react';

/**
 * Renders structured data as <script type="application/ld+json">
 */
export function JsonLd({ schema }) {
  if (!schema) return null;
  const jsonString = typeof schema === 'string' ? schema : JSON.stringify(schema);
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: jsonString }}
    />
  );
}

// A page should carry one node per type. These are the types that were being emitted
// twice (template + CMS custom schema); Article / BlogPosting / NewsArticle count as one.
const SINGLE_NODE_FAMILIES = {
  FAQPage: 'FAQPage',
  BreadcrumbList: 'BreadcrumbList',
  Article: 'Article',
  BlogPosting: 'Article',
  NewsArticle: 'Article',
};

const familiesOf = (node) =>
  [].concat((node && node['@type']) || []).map((t) => SINGLE_NODE_FAMILIES[t]).filter(Boolean);

// Keeps the first node of each family across the whole list; later ones are dropped.
export function dedupeSchemas(schemas) {
  const seen = new Set();
  const keep = (node) => {
    const fams = familiesOf(node);
    if (fams.length === 0) return true;
    if (fams.some((f) => seen.has(f))) return false;
    fams.forEach((f) => seen.add(f));
    return true;
  };

  return schemas
    .map((sch) => {
      let obj = sch;
      if (typeof sch === 'string') {
        try { obj = JSON.parse(sch); } catch { return sch; }
      }
      if (Array.isArray(obj)) {
        const nodes = obj.filter(keep);
        return nodes.length ? nodes : null;
      }
      if (obj && Array.isArray(obj['@graph'])) {
        const graph = obj['@graph'].filter(keep);
        return graph.length ? { ...obj, '@graph': graph } : null;
      }
      return keep(obj) ? obj : null;
    })
    .filter(Boolean);
}

export function MultiJsonLd({ schemas = [] }) {
  const validSchemas = dedupeSchemas(schemas.filter(Boolean));
  if (validSchemas.length === 0) return null;
  return (
    <>
      {validSchemas.map((sch, i) => (
        <script
          key={i}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: typeof sch === 'string' ? sch : JSON.stringify(sch) }}
        />
      ))}
    </>
  );
}

export default JsonLd;
