import React from 'react';
import { SITE_SCHEMA } from '@/seo/schemas';

// Map related Schema.org subtypes to a single canonical family so each page outputs
// at most one node per @type family inside its unified @graph.
const SINGLE_NODE_FAMILIES = {
  Organization: 'Organization',
  LocalBusiness: 'Organization',
  ProfessionalService: 'Organization',
  WebSite: 'WebSite',
  WebPage: 'WebPage',
  AboutPage: 'WebPage',
  CollectionPage: 'WebPage',
  ContactPage: 'WebPage',
  BreadcrumbList: 'BreadcrumbList',
  FAQPage: 'FAQPage',
  Article: 'Article',
  BlogPosting: 'Article',
  NewsArticle: 'Article',
  CreativeWork: 'CreativeWork',
  Service: 'Service',
  SoftwareApplication: 'SoftwareApplication',
  Product: 'Product',
};

const ARTICLE_TYPES = new Set(['Article', 'BlogPosting', 'NewsArticle']);

const getTypes = (node) =>
  node && typeof node === 'object' ? [].concat(node['@type'] || []).filter(Boolean) : [];

const familiesOf = (node) =>
  [...new Set(getTypes(node).map((t) => SINGLE_NODE_FAMILIES[t]).filter(Boolean))];

function stripContext(node) {
  if (!node || typeof node !== 'object' || Array.isArray(node)) return node;
  const copy = { ...node };
  delete copy['@context'];
  return copy;
}

// Fixes known Schema.org validation issues found in CMS-entered customSchema JSON.
function sanitizeNode(node, { articleType } = {}) {
  if (!node || typeof node !== 'object' || Array.isArray(node)) return null;
  const out = stripContext(node);
  const types = getTypes(out);
  if (types.length === 0) return null;

  // Enforce consistent BlogPosting on blog routes (never mix Article and BlogPosting).
  if (articleType === 'BlogPosting' && types.some((t) => ARTICLE_TYPES.has(t))) {
    out['@type'] = 'BlogPosting';
  }

  // CreativeWork does not define `customer` in Schema.org — map to valid `sponsor`.
  if (types.includes('CreativeWork') && out.customer) {
    if (!out.sponsor) out.sponsor = out.customer;
    delete out.customer;
  }

  // `roleName` is only valid on Schema.org Role/OrganizationRole, not Organization.
  if (out.contributor) {
    const fixContributor = (c) => {
      if (!c || typeof c !== 'object') return c;
      if (c['@type'] === 'Organization' && c.roleName) {
        const next = { ...c };
        if (!next.description) next.description = next.roleName;
        delete next.roleName;
        return next;
      }
      return c;
    };
    out.contributor = Array.isArray(out.contributor)
      ? out.contributor.map(fixContributor)
      : fixContributor(out.contributor);
  }

  return out;
}

function flattenInput(item, acc) {
  if (!item) return;
  let obj = item;
  if (typeof obj === 'string') {
    const cleaned = obj.replace(/<\/?script[^>]*>/gi, '').trim();
    if (!cleaned) return;
    try {
      obj = JSON.parse(cleaned);
    } catch {
      return;
    }
  }
  if (Array.isArray(obj)) {
    obj.forEach((child) => flattenInput(child, acc));
    return;
  }
  if (obj && typeof obj === 'object') {
    if (Array.isArray(obj['@graph'])) {
      obj['@graph'].forEach((child) => flattenInput(child, acc));
      return;
    }
    acc.push(obj);
  }
}

function normalizeQuestionKey(q) {
  return String(q?.name || '')
    .trim()
    .toLowerCase()
    .replace(/\s+/g, ' ');
}

function mergeFaqNodes(existing, incoming) {
  const seen = new Set();
  const merged = [];
  const addItems = (list) => {
    if (!Array.isArray(list)) return;
    for (const q of list) {
      if (!q || typeof q !== 'object') continue;
      const name = String(q.name || '').trim();
      const text = String(q.acceptedAnswer?.text || '').trim();
      if (!name || !text) continue;
      const key = normalizeQuestionKey(q);
      if (seen.has(key)) continue;
      seen.add(key);
      merged.push({
        '@type': 'Question',
        name,
        acceptedAnswer: {
          '@type': 'Answer',
          text,
        },
      });
    }
  };
  addItems(existing.mainEntity);
  addItems(incoming.mainEntity);
  return {
    ...existing,
    '@type': 'FAQPage',
    mainEntity: merged,
  };
}

function mergeSameIdNodes(existing, incoming) {
  const merged = { ...existing, ...incoming };
  // Preserve primary @type from canonical base node unless incoming is more specific.
  if (existing['@type']) merged['@type'] = existing['@type'];
  return merged;
}

/**
 * Compiles any number of schema objects, arrays, JSON strings, or @graph wrappers
 * into ONE unified Schema.org @graph with at most one node per @type family.
 */
export function buildSchemaGraph(schemas = [], options = {}) {
  const { includeSite = true, articleType } = options;
  const rawNodes = [];
  const inputs = includeSite ? [...SITE_SCHEMA, ...schemas] : [...schemas];
  inputs.forEach((item) => flattenInput(item, rawNodes));

  const graph = [];
  const byFamily = new Map();
  const byId = new Map();
  const seenPersons = new Set();
  const seenVideos = new Set();

  for (const raw of rawNodes) {
    const node = sanitizeNode(raw, { articleType });
    if (!node) continue;

    // 1. Merge nodes sharing an explicit @id (e.g. SITE_SCHEMA #organization + AboutPage #organization).
    if (node['@id'] && byId.has(node['@id'])) {
      const idx = byId.get(node['@id']);
      if (getTypes(node).includes('FAQPage') && getTypes(graph[idx]).includes('FAQPage')) {
        graph[idx] = mergeFaqNodes(graph[idx], node);
      } else {
        graph[idx] = mergeSameIdNodes(graph[idx], node);
      }
      continue;
    }

    const fams = familiesOf(node);

    // 2. Merge multiple FAQPage blocks into a single deduplicated FAQPage node.
    if (fams.includes('FAQPage')) {
      const normalizedFaq = mergeFaqNodes({ '@type': 'FAQPage', mainEntity: [] }, node);
      if (!normalizedFaq.mainEntity.length) continue;
      if (byFamily.has('FAQPage')) {
        const idx = byFamily.get('FAQPage');
        graph[idx] = mergeFaqNodes(graph[idx], normalizedFaq);
      } else {
        const idx = graph.length;
        graph.push({ ...node, mainEntity: normalizedFaq.mainEntity });
        byFamily.set('FAQPage', idx);
        if (node['@id']) byId.set(node['@id'], idx);
      }
      continue;
    }

    // 3. Deduplicate Person nodes by @id or normalized name.
    if (getTypes(node).includes('Person')) {
      const pKey = String(node['@id'] || node.name || '').trim().toLowerCase();
      if (pKey && seenPersons.has(pKey)) continue;
      if (pKey) seenPersons.add(pKey);
    }

    // 4. Deduplicate VideoObject nodes by embedUrl / contentUrl / name.
    if (getTypes(node).includes('VideoObject')) {
      const vKey = String(node.embedUrl || node.contentUrl || node.name || '').trim().toLowerCase();
      if (vKey && seenVideos.has(vKey)) continue;
      if (vKey) seenVideos.add(vKey);
    }

    // 5. Keep a single node per canonical @type family.
    if (fams.length > 0 && fams.some((f) => byFamily.has(f))) {
      // If an Organization/WebPage node carries extra fields without matching @id,
      // skip duplicating it (Organization enrichment should share #organization).
      continue;
    }

    const idx = graph.length;
    graph.push(node);
    fams.forEach((f) => byFamily.set(f, idx));
    if (node['@id']) byId.set(node['@id'], idx);
  }

  if (graph.length === 0) return null;
  return {
    '@context': 'https://schema.org',
    '@graph': graph,
  };
}

// Kept exported for backwards compatibility with any callers/tests.
export function dedupeSchemas(schemas = [], options = {}) {
  const unified = buildSchemaGraph(schemas, { includeSite: false, ...options });
  return unified ? [unified] : [];
}

function serializeJsonLd(obj) {
  return JSON.stringify(obj).replace(/</g, '\\u003c');
}

/**
 * Renders structured data as a single <script type="application/ld+json"> @graph.
 */
export function JsonLd({ schema, includeSite = true, articleType }) {
  if (!schema) return null;
  const graph = buildSchemaGraph([schema], { includeSite, articleType });
  if (!graph) return null;
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: serializeJsonLd(graph) }}
    />
  );
}

/**
 * Combines site-wide + page-specific structured data into ONE <script type="application/ld+json"> @graph.
 */
export function MultiJsonLd({ schemas = [], includeSite = true, articleType }) {
  const graph = buildSchemaGraph(schemas.filter(Boolean), { includeSite, articleType });
  if (!graph) return null;
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: serializeJsonLd(graph) }}
    />
  );
}

export default JsonLd;
