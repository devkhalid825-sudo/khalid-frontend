// Single source of truth for project categories used by the admin dashboard
// and the service pages.
//
// A project's `category` column is a comma-separated string, e.g.
//   "Architecture, VR, 360° Virtual Tour"
// The first group are MAIN categories (homepage / work page pillars); the rest
// are SUB-categories that map to the filter tabs on the service pages.
// No DB migration is needed - sub-categories live in the same string.

export const MAIN_CATEGORIES = ['Configurator', 'Architecture', 'Animation'];

// Bucket for projects that belong to none of the three pillars. Admin-only label:
// it is never shown on public cards.
export const EXTRA_CATEGORY = 'Extra';

/** The three pillars, as named on the public site. */
export const PILLARS = [
  { key: 'Configurator', label: '3D Configurators' },
  { key: 'Architecture', label: 'ArchViz & VR' },
  { key: 'Animation', label: 'CGI & Animation' },
];

export const SUBCATEGORIES = {
  Architecture: [
    'Cinematics & Flythrough',
    'Interactive Virtual Tour',
    'VR',
    '360° Virtual Tour',
    '3D Visualization',
  ],
  Configurator: ['Automotive', 'Car', 'Yacht', 'Golf Cart', 'Apparel', 'Bike', 'Seat', 'Other'],
  Animation: [
    'Product Animation',
    'Anamorphic Animation',
    'Character Animation',
    'Motion Graphics',
    'Explainer Video',
    'VFX',
    'AI',
  ],
};

// Legacy values that already exist in the DB as main categories and must keep
// being treated as main (even though "VR" is also an Architecture sub-tab).
const LEGACY_MAIN = ['VR', 'AR', 'Web', 'Tour 360'];

const SUB_ONLY = new Set(
  Object.values(SUBCATEGORIES).flat().filter((s) => !LEGACY_MAIN.includes(s))
);

export const parseCategories = (category = '') =>
  String(category || '')
    .split(',')
    .map((c) => c.trim())
    .filter(Boolean);

/** Categories to show publicly on cards (sub-categories stripped). */
export const getMainCategories = (category = '') =>
  parseCategories(category).filter((c) => c !== EXTRA_CATEGORY && !SUB_ONLY.has(c));

/** Case-insensitive check: does the category string include this value? */
export const hasCategory = (category = '', value = '') =>
  parseCategories(category).some((c) => c.toLowerCase() === String(value).toLowerCase());

/** Pillar keys a project belongs to, or ['Extra'] when it fits none. */
export const getPillars = (category = '') => {
  const found = MAIN_CATEGORIES.filter((m) => hasCategory(category, m));
  return found.length ? found : [EXTRA_CATEGORY];
};
