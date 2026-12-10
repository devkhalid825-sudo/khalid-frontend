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

const stripHtml = (value) => String(value ?? '').replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ').trim();

const resolveImage = (img) => {
  if (!img) return '';
  return img.startsWith('http') ? img : `${BACKEND_ORIGIN}${img.startsWith('/') ? '' : '/'}${img}`;
};

// Dashboard project -> card. Only fields that are really filled in are returned,
// so a hardcoded card underneath can supply whatever the dashboard leaves empty.
const toCard = (p, mainCategory, tagMap) => {
  const validSubs = new Set(SUBCATEGORIES[mainCategory] || []);
  const subs = parseCategories(p.category).filter((c) => validSubs.has(c));
  const image = resolveImage(p.image || p.heroImage);
  const desc = stripHtml(p.description) || stripHtml(p.metaDescription);
  // 360° tours saved with an external URL open the tour itself; they have no case study page.
  const isTour = /^https?:/i.test(p.path || '') && hasCategory(p.category, '360° Virtual Tour');
  const link = p.path || (p.slug ? `/project/${p.slug}` : '');

  return {
    title: stripHtml(p.title),
    ...(image && { image }),
    ...(p.video && { video: p.video }),
    // Very short SEO notes ("3D visualization") are not card copy.
    ...(desc.length >= 40 && { desc: desc.slice(0, 160) }),
    ...(subs.length && { category: subs[0], tech: subs.join(' · '), tags: subs.map((c) => tagMap[c] || c) }),
    ...(isTour ? { liveLink: link, projectPath: undefined } : link && { projectPath: link }),
  };
};

/**
 * Card list for a service page.
 *
 * - A project in the dashboard under `mainCategory` is shown from the dashboard
 *   (title, image/video, text, category). A hardcoded card for the same project is
 *   dropped and only fills in what the dashboard left empty.
 * - A hardcoded card with no such dashboard project is shown as it is.
 * - Order follows the dashboard; hardcoded cards it doesn't know come last.
 *
 * @param dbProjects   array from the /projects API, in dashboard order
 * @param mainCategory 'Architecture' | 'Configurator' | 'Animation'
 * @param existing     the page's hardcoded builds
 * @param tagMap       optional {subCategoryLabel: tagUsedByPageFilter}
 */
export function mergeServiceBuilds(dbProjects, mainCategory, existing = [], tagMap = {}) {
  const projects = Array.isArray(dbProjects) ? dbProjects.filter(Boolean) : [];

  const isSame = (build, p) => {
    const slug = slugOf(p.path || p.slug || '');
    return (slug && buildSlugs(build).includes(slug))
      || stripHtml(p.title).toLowerCase() === stripHtml(build.title).toLowerCase();
  };

  const replaced = new Set();
  const items = [];

  projects.forEach((p, order) => {
    if (!hasCategory(p.category, mainCategory)) return;
    const matches = existing.filter((build) => isSame(build, p));
    matches.forEach((build) => replaced.add(build));
    if (isProjectHidden(p)) return;
    items.push({
      order,
      card: { category: mainCategory, tech: mainCategory, desc: '', image: '', tags: [], ...matches[0], ...toCard(p, mainCategory, tagMap) },
    });
  });

  existing.filter((build) => !replaced.has(build)).forEach((card) => {
    const order = projects.findIndex((p) => isSame(card, p));
    items.push({ order: order === -1 ? Infinity : order, card });
  });

  return items
    .sort((a, b) => (a.order === b.order ? 0 : a.order - b.order))
    .map((x) => x.card);
}
