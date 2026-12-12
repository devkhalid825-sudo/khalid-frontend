import { notFound } from 'next/navigation';
import { cache } from 'react';
import { apiCall, SITE_URL } from '@/utils/api';
import { buildMetadata } from '@/lib/seo';
import ProjectPage from '@/components/ProjectPage';
import { MultiJsonLd } from '@/components/seo/JsonLd';
import { getProjectValueProposition } from '@/constants/projectValueProps';
import { projectMetaTitle, projectMetaDescription } from '@/seo/projectMeta';

export const revalidate = 10; // 10s fast cache for fresh updates

const getCaseStudy = cache(async (slug) => {
  const { data, status } = await apiCall(`/case-studies/by-slug?slug=${slug}`, 'GET', null, null, false, { next: { revalidate: 10 } });
  return { data, status };
});

import { buildFaqSchema } from '@/seo/schemas';
import { stripHtml } from '@/utils/formatTitle';

function caseStudySchemas(slug, data) {
  const uniqueValueProp = getProjectValueProposition({ ...data, slug });
  const description = data.metaDescription || uniqueValueProp || (data.description || data.content || '').replace(/<[^>]*>/g, '').slice(0, 160);
  const cleanTitle = stripHtml(data.metaTitle || data.title);
  
  let targetKeywords = data.targetKeywords || data.metaKeywords || '';
  let metaSec = {};
  if (data.sections) {
    try {
      const parsed = typeof data.sections === 'string' ? JSON.parse(data.sections) : data.sections;
      if (Array.isArray(parsed) && parsed[0]) {
        metaSec = parsed[0];
        if (!targetKeywords && metaSec.targetKeywords) {
          targetKeywords = metaSec.targetKeywords;
        }
      }
    } catch {}
  }

  let caseStudyImg = data.ogImage || data.heroImage || data.largeBanner || data.image;
  if (!caseStudyImg && data.sections) {
    try {
      const parsed = typeof data.sections === 'string' ? JSON.parse(data.sections) : data.sections;
      if (Array.isArray(parsed) && parsed[0]?.image) {
        caseStudyImg = parsed[0].image;
      }
    } catch {}
  }

  const url = `${SITE_URL}/case-study/${slug}`;
  const defaultSchema = {
    '@context': 'https://schema.org',
    '@type': 'CreativeWork',
    '@id': `${url}#project`,
    name: cleanTitle,
    headline: cleanTitle,
    description,
    url,
    ...(caseStudyImg ? { image: caseStudyImg } : {}),
    ...(targetKeywords ? { keywords: targetKeywords } : {}),
    creator: {
      '@id': `${SITE_URL}/#organization`,
    },
  };

  const breadcrumb = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}/` },
      { '@type': 'ListItem', position: 2, name: 'Portfolio', item: `${SITE_URL}/portfolio` },
      { '@type': 'ListItem', position: 3, name: cleanTitle, item: `${SITE_URL}/case-study/${slug}` },
    ],
  };

  const schemas = [breadcrumb];

  // Custom Schema support
  let customParsed = null;
  const rawCustom = data.customSchema || metaSec.customSchema;
  if (rawCustom && typeof rawCustom === 'string' && rawCustom.trim().length > 0) {
    try {
      const cleaned = rawCustom.replace(/<\/?script[^>]*>/gi, '').trim();
      customParsed = JSON.parse(cleaned);
    } catch (e) {
      console.error('Error parsing customSchema JSON-LD in case-study page:', e);
    }
  }

  const hasPrimaryWork = (node) => {
    if (!node || typeof node !== 'object') return false;
    if (Array.isArray(node)) return node.some(hasPrimaryWork);
    if (Array.isArray(node['@graph'])) return node['@graph'].some(hasPrimaryWork);
    const types = [].concat(node['@type'] || []);
    return types.includes('CreativeWork') || types.includes('Article');
  };

  if (customParsed) {
    schemas.push(customParsed);
    if (!hasPrimaryWork(customParsed)) {
      schemas.push(defaultSchema);
    }
  } else {
    schemas.push(defaultSchema);
  }

  // Auto FAQ schema
  const faqItems = metaSec.faqItems || data.faqItems;
  if (Array.isArray(faqItems) && faqItems.length > 0) {
    const faqSchema = buildFaqSchema(faqItems);
    if (faqSchema) schemas.push(faqSchema);
  }

  return { description, targetKeywords, image: caseStudyImg, schemas };
}

import { projectList, caseStudyEntries } from '@/components/projects/projectData';

const allProjects = [...projectList, ...caseStudyEntries];
const projectMap = Object.fromEntries(allProjects.map(p => [p.slug, p]));

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const safeSlug = String(slug || '').trim();

  const { data } = await getCaseStudy(safeSlug);
  if (!data || !data.title) {
    return buildMetadata({
      title: 'Case Study Not Found',
      description: 'The requested case study could not be found.',
      canonical: `${SITE_URL}/case-study/${safeSlug}`,
      noIndex: true,
    });
  }
  const { targetKeywords, image } = caseStudySchemas(safeSlug, data);
  const cleanTitle = projectMetaTitle(data, safeSlug);
  return buildMetadata({
    title: cleanTitle,
    description: projectMetaDescription(data, safeSlug, cleanTitle),
    keywords: targetKeywords || undefined,
    canonical: `${SITE_URL}/case-study/${safeSlug}`,
    ogImage: image || undefined,
    ogImageAlt: `${cleanTitle} | Elipse Studio`,
  });
}

export default async function Page({ params }) {
  const { slug } = await params;
  const safeSlug = String(slug || '').trim();

  if (!safeSlug) notFound();

  const { data, status } = await getCaseStudy(safeSlug);
  if (status === 200 && data && data.title) {
    const { schemas } = caseStudySchemas(safeSlug, data);
    return (
      <>
        <MultiJsonLd schemas={schemas} />
        <ProjectPage slug={safeSlug} initialData={data} type="case-study" />
      </>
    );
  }
  // Fallback only for content that will never live in the dashboard.
  if (projectMap[safeSlug]) {
    return <ProjectPage slug={safeSlug} />;
  }
  notFound();
}
