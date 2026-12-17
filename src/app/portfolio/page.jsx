import PortfolioPage from '@/components/PortfolioPage';
import { buildMetadata } from '@/lib/seo';
import { SITE_URL } from '@/utils/api';
import { MultiJsonLd } from '@/components/seo/JsonLd';
import { getProjects } from '@/services/projectService';
import { getReviews } from '@/services/reviewService';

export const dynamic = 'force-dynamic';

const schema = {
  '@context': 'https://schema.org',
  '@type': 'CollectionPage',
  name: 'Elipse Studio Portfolio',
  description:
    '3D configurators, real-time architectural walkthroughs and CGI campaigns by Elipse Studio. See projects for automotive, property and product brands.',
  url: `${SITE_URL}/portfolio`,
  isPartOf: {
    '@type': 'WebSite',
    '@id': `${SITE_URL}/#website`,
    name: 'Elipse Studio',
    url: SITE_URL,
  },
};

const breadcrumb = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}/` },
    { '@type': 'ListItem', position: 2, name: 'Portfolio', item: `${SITE_URL}/portfolio` },
  ],
};

export function generateMetadata() {
  return buildMetadata({
    title: 'Interactive 3D, ArchViz & CGI Portfolio | Elipse Studio',
    description:
      '3D configurators, real-time architectural walkthroughs and CGI campaigns by Elipse Studio. See projects for automotive, property and product brands.',
    canonical: `${SITE_URL}/portfolio`,
  });
}

export default async function Page() {
  // Server-rendered projects & reviews: tab counts, cards, and testimonials are in the HTML
  // (no "(0)" or loading flash). An empty result falls back to the client-side fetch.
  const [projects, reviews] = await Promise.all([getProjects(), getReviews()]);
  return (
    <>
      <MultiJsonLd schemas={[schema, breadcrumb]} />
      <PortfolioPage
        initialProjects={projects.length ? projects : null}
        initialReviews={Array.isArray(reviews) && reviews.length ? reviews : null}
      />
    </>
  );
}
