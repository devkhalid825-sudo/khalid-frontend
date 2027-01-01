import { buildMetadata, buildBreadcrumbSchema, buildFaqSchema } from '@/lib/seo';
import { SITE_URL } from '@/utils/api';
import { MultiJsonLd } from '@/components/seo/JsonLd';
import { getServiceOgImage } from '@/seo/serviceOgImages';
import { getRegionalSeoOptions } from '@/seo/hreflang';
import AuVirtualShowroomsPage from '@/components/au/AuVirtualShowroomsPage';

const meta = {
  title: 'Virtual Showroom & Digital Twin Services in Australia',
  seoTitle: 'Virtual Showrooms & Digital Twins Australia',
  description: 'Interactive 3D virtual showrooms and digital twins for Australian manufacturers, developers, and retailers. Browser accessible and open 24/7.',
  keywords: 'virtual showroom australia, digital twin australia, 3d virtual showroom sydney, online showroom development australia, digital twin development australia',
  ogImage: getServiceOgImage('virtual-showrooms-digital-twins'),
  schemaType: 'Service',
};

const faqs = [
  { q: 'Do visitors need to install anything?', a: 'No — the showroom runs in a standard web browser, accessible via a shared link.' },
  { q: 'Can the showroom reflect our real facility?', a: 'Yes — for digital twins we build from BIM data or site surveys for an accurate 1:1 replica.' },
  { q: 'How often can the product range be updated?', a: 'Content updates are scoped separately and can be scheduled as your catalogue changes.' },
  { q: 'How long does a virtual showroom take to build?', a: 'Typically 8-12 weeks depending on catalogue size and environment complexity.' },
];

function buildSchemas() {
  const serviceSchema = {
    '@context': 'https://schema.org',
    '@type': meta.schemaType,
    name: meta.title,
    description: meta.description,
    url: `${SITE_URL}/au/services/virtual-showrooms`,
    provider: { '@type': 'Organization', name: 'Elipse Studio', url: SITE_URL },
  };
  const breadcrumb = buildBreadcrumbSchema([
    { name: 'Home', url: '/' },
    { name: 'Services', url: '/au/services' },
    { name: 'Virtual Showrooms', url: '/au/services/virtual-showrooms' },
  ]);
  const faq = buildFaqSchema(faqs);
  return [serviceSchema, breadcrumb, faq].filter(Boolean);
}

export function generateMetadata() {
  return buildMetadata({
    title: meta.seoTitle || meta.title,
    description: meta.description,
    canonical: `${SITE_URL}/au/services/virtual-showrooms`,
    keywords: meta.keywords,
    ogImage: meta.ogImage,
    ...getRegionalSeoOptions('au', 'virtual-showrooms-digital-twins'),
  });
}

export default function Page() {
  return (
    <>
      <MultiJsonLd schemas={buildSchemas()} />
      <AuVirtualShowroomsPage />
    </>
  );
}
