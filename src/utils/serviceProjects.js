import { BACKEND_ORIGIN } from './api';
import { isProjectHidden } from './projectVisibility';
import { hasCategory, parseCategories, SUBCATEGORIES } from '../constants/projectCategories';

const slugOf = (value = '') =>
  String(value)
    .toLowerCase()
    .replace(/^https?:\/\/[^/]+/i, '')
    .replace(/\/+$/g, '')
    .split('/')
    .pop();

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
    if (b.projectPath) knownSlugs.add(slugOf(b.projectPath));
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
      return {
        title: stripHtml(p.title),
        category: subs[0] || mainCategory,
        desc: stripHtml(p.description || p.metaDescription || '').slice(0, 160),
        image: resolveImage(p.image || p.heroImage),
        tech: subs.join(' · ') || mainCategory,
        projectPath: p.path || (p.slug ? `/project/${p.slug}` : ''),
        tags: subs.map((s) => tagMap[s] || s),
      };
    });
}

/**
 * Full card list for a service page: dashboard projects first, then the page's
 * hardcoded builds. Hardcoded cards stay as they are; if the same project exists
 * in the dashboard, its sub-categories are added to the card's filter tags.
 */
export function mergeServiceBuilds(dbProjects, mainCategory, existing = [], tagMap = {}) {
  const projects = Array.isArray(dbProjects) ? dbProjects : [];
  const validSubs = new Set(SUBCATEGORIES[mainCategory] || []);

  const hardcoded = existing.map((build) => {
    const slug = slugOf(build.projectPath || '');
    const title = stripHtml(build.title || '').toLowerCase();
    const extra = projects
      .filter((p) => p && hasCategory(p.category, mainCategory)
        && ((slug && slugOf(p.path || p.slug || '') === slug) || stripHtml(p.title).toLowerCase() === title))
      .flatMap((p) => parseCategories(p.category).filter((c) => validSubs.has(c)).map((c) => tagMap[c] || c));
    return extra.length ? { ...build, tags: [...new Set([...(build.tags || []), ...extra])] } : build;
  });

  return [...getDashboardBuilds(projects, mainCategory, existing, tagMap), ...hardcoded];
}
