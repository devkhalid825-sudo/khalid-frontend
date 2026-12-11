import redirects from './caseStudyRedirects.json';

// /case-study/<slug> pages that duplicate a /project/<slug> page. They 301 to the
// project URL (see next.config.ts), so links and sitemaps must use the project URL.
// Case studies not listed here (kumar-residence, costa-cart) have no project page
// and stay on /case-study/<slug>.
export const CASE_STUDY_TO_PROJECT = redirects;

export const isCaseStudyRedirected = (slug) => Object.prototype.hasOwnProperty.call(redirects, slug);

export const caseStudyPath = (slug) =>
  isCaseStudyRedirected(slug) ? `/project/${redirects[slug]}` : `/case-study/${encodeURIComponent(slug)}`;
