import { BACKEND_ORIGIN } from './api';
import { isProjectHidden } from './projectVisibility';
import { hasCategory, parseCategories, SUBCATEGORIES } from '../constants/projectCategories';

const slugOf = (value = '') =>
  String(value)
    .toLowerCase()
    .replace(/^https?:\/\//i, '')
    .replace(/\/(index\.html?)?$/g, '')
    .split('/')
    .pop();

// A hardcoded card can be listed in the dashboard by its page or by its live link.
const buildSlugs = (b) => [b.projectPath, b.liveLink].filter(Boolean).map(slugOf).filter(Boolean);

const stripHtml = (value = '') => String(value).replace(/<[^>]*>/g, '').trim();

const resolveImage = (img) => {
  if (!img) return '';
  return img.startsWith('http') ? img : `${BACKEND_ORIGIN}${img.startsWith('/') ? '' : '/'}${img}`;
};

/**
 * Turns dashboard projects (from /projects) of a main category into card objects
 * for a service page, skipping ones the page already lists by hand.
 *
 * @param dbProjects   array from the /projects API
 * @param mainCategory 'Architecture' | 'Configurator' | 'Animation'
 * @param existing     the page's hardcoded builds (used to avoid duplicates)
 * @param tagMap       optional {subCategoryLabel: tagUsedByPageFilter}
 */
export function getDashboardBuilds(dbProjects, mainCategory, existing = [], tagMap = {}) {
  if (!Array.isArray(dbProjects) || dbProjects.length === 0) return [];

  const knownSlugs = new Set();
  const knownTitles = new Set();
  existing.forEach((b) => {
    buildSlugs(b).forEach((slug) => knownSlugs.add(slug));
    if (b.title) knownTitles.add(stripHtml(b.title).toLowerCase());
  });

  const validSubs = new Set(SUBCATEGORIES[mainCategory] || []);

  return dbProjects
    .filter((p) => p && !isProjectHidden(p) && hasCategory(p.category, mainCategory))
    .filter((p) => {
      const title = stripHtml(p.title).toLowerCase();
      const slug = slugOf(p.path || p.slug || '');
      return !(slug && knownSlugs.has(slug)) && !knownTitles.has(title);
    })
    .map((p) => {
      const subs = parseCategories(p.category).filter((c) => validSubs.has(c));
      // 360° tours saved with an external URL open the tour itself; they have no case study page.
      const isTour = /^https?:/i.test(p.path || '') && hasCategory(p.category, '360° Virtual Tour');
      return {
        title: stripHtml(p.title),
        category: subs[0] || mainCategory,
        desc: stripHtml(p.description || p.metaDescription || '').slice(0, 160),
        image: resolveImage(p.image || p.heroImage),
        tech: subs.join(' · ') || mainCategory,
        ...(isTour
          ? { liveLink: p.path }
          : { projectPath: p.path || (p.slug ? `/project/${p.slug}` : '') }),
        tags: subs.map((s) => tagMap[s] || s),
      };
    });
}

/**
 * Full card list for a service page, in the dashboard's project order (the order
 * /projects returns). Hardcoded cards keep their own content, pick up the
 * sub-categories of the matching dashboard project and take its place in the
 * order; those with no matching project come last.
 */
export function mergeServiceBuilds(dbProjects, mainCategory, existing = [], tagMap = {}) {
  const projects = Array.isArray(dbProjects) ? dbProjects.filter(Boolean) : [];
  const validSubs = new Set(SUBCATEGORIES[mainCategory] || []);

  const findIndexes = (build) => {
    const slugs = buildSlugs(build);
    const title = stripHtml(build.title || '').toLowerCase();
    return projects.flatMap((p, i) =>
      slugs.includes(slugOf(p.path || p.slug || '')) || stripHtml(p.title).toLowerCase() === title ? [i] : []);
  };

  const hardcoded = existing.map((build) => {
    const matches = findIndexes(build);
    const extra = matches
      .filter((i) => hasCategory(projects[i].category, mainCategory))
      .flatMap((i) => parseCategories(projects[i].category).filter((c) => validSubs.has(c)).map((c) => tagMap[c] || c));
    return {
      order: matches.length ? matches[0] : Infinity,
      card: extra.length ? { ...build, tags: [...new Set([...(build.tags || []), ...extra])] } : build,
    };
  });

  const dynamic = getDashboardBuilds(projects, mainCategory, existing, tagMap).map((card) => ({
    order: findIndexes(card)[0] ?? Infinity,
    card,
  }));

  return [...hardcoded, ...dynamic]
    .sort((a, b) => (a.order === b.order ? 0 : a.order - b.order))
    .map((x) => x.card);
}
