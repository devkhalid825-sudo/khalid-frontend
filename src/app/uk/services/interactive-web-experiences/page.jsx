import { buildMetadata, buildBreadcrumbSchema, buildFaqSchema } from '@/lib/seo';
import { SITE_URL } from '@/utils/api';
import { MultiJsonLd } from '@/components/seo/JsonLd';
import { getServiceOgImage } from '@/seo/serviceOgImages';
import { getRegionalSeoOptions } from '@/seo/hreflang';
import UkInteractiveWebExperiencesPage from '@/components/uk/UkInteractiveWebExperiencesPage';

const meta = {
  title: 'Interactive Web Experiences Services in the UK',
  seoTitle: 'Interactive Web Experiences in the UK',
  description: 'WebGL interactive experiences, 3D landing pages, and brand microsites for UK campaigns. GSAP, Three.js, and Unreal Pixel Streaming from Elipse Studio.',
  keywords: 'interactive web experiences uk, webgl development uk, 3d website uk, immersive microsite uk, three.js developer uk, pixel streaming uk',
  ogImage: getServiceOgImage('interactive-web-experiences'),
  schemaType: 'Service',
};

const faqs = [
  { q: 'Does it work on mobile?', a: 'Yes — every build is tested and optimised for mobile browsers and UK mobile network conditions before launch.' },
  { q: 'Do visitors need to download anything?', a: 'No — everything runs natively in the browser, including Unreal Pixel Streaming builds.' },
  { q: 'How long does an interactive campaign build take?', a: 'Typically 4-8 weeks depending on scene complexity and interaction depth.' },
  { q: 'Can it integrate with our existing website?', a: 'Yes — delivered as an embeddable build or a standalone microsite linked from your main site.' },
];

function buildSchemas() {
  const serviceSchema = {
    '@context': 'https://schema.org',
    '@type': meta.schemaType,
    name: meta.title,
    description: meta.description,
    url: `${SITE_URL}/uk/services/interactive-web-experiences`,
    provider: {
      '@type': 'Organization',
      name: 'Elipse Studio',
      url: SITE_URL,
    },
  };
  const breadcrumb = buildBreadcrumbSchema([
    { name: 'Home', url: '/' },
    { name: 'Services', url: '/uk/services' },
    { name: 'Interactive Web Experiences', url: '/uk/services/interactive-web-experiences' },
  ]);
  const faq = buildFaqSchema(faqs);
  return [serviceSchema, breadcrumb, faq].filter(Boolean);
}

export function generateMetadata() {
  return buildMetadata({
    title: meta.seoTitle || meta.title,
    description: meta.description,
    canonical: `${SITE_URL}/uk/services/interactive-web-experiences`,
    keywords: meta.keywords,
    ogImage: meta.ogImage,
    ...getRegionalSeoOptions('uk', 'interactive-web-experiences'),
  });
}

export default function Page() {
  return (
    <>
      <MultiJsonLd schemas={buildSchemas()} />
      <UkInteractiveWebExperiencesPage />
    </>
  );
}
