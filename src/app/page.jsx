import Home from '@/components/features/Home';
import { buildMetadata } from '@/seo/metadata';
import { SITE_URL } from '@/utils/api';
import { getProjects } from '@/services/projectService';
import { getReviews } from '@/services/reviewService';
import { getBlogs } from '@/services/blogService';
import { getSocialMedia } from '@/services/socialMediaService';
import { MultiJsonLd } from '@/components/seo/JsonLd';
import { buildFaqSchema } from '@/lib/seo';
import { HOMEPAGE_FAQS } from '@/seo/serviceFaqs';

export const revalidate = 0; // No cache — always fetch fresh data from backend

const homepageFaqSchema = buildFaqSchema(HOMEPAGE_FAQS);

const schema = {
  '@context': 'https://schema.org',
  '@type': 'WebPage',
  name: '3D Product Configurators, ArchViz & CGI | Elipse Studio',
  description:
    'Elipse Studio builds custom WebGL and Unreal Engine 5 3D configurators, real-time ArchViz, and cinematic CGI for global brands. Scope your project.',
  url: SITE_URL,
  publisher: {
    '@type': 'Organization',
    '@id': `${SITE_URL}/#organization`,
    name: 'Elipse Studio',
    logo: {
      '@type': 'ImageObject',
      url: `${SITE_URL}/assets/actuallogo.webp`,
    },
  },
  isPartOf: { '@type': 'WebSite', '@id': `${SITE_URL}/#website`, name: 'Elipse Studio', url: SITE_URL },
};

const breadcrumb = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [{ '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}/` }],
};

const HOME_TITLE = '3D Product Configurators, ArchViz & CGI | Elipse Studio';

export function generateMetadata() {
  const base = buildMetadata({
    title: '3D Product Configurators, ArchViz & CGI',
    description:
      'Elipse Studio builds custom WebGL and Unreal Engine 5 3D configurators, real-time ArchViz, and cinematic CGI for global brands. Scope your project.',
    canonical: `${SITE_URL}/`,
    ogImage: `${SITE_URL}/assets/actuallogo.webp`,
    ogImageAlt: 'Elipse Studio — 3D Product Configurators, ArchViz & CGI',
  });
  return {
    ...base,
    title: { absolute: HOME_TITLE },
    openGraph: {
      ...base.openGraph,
      title: HOME_TITLE,
    },
    twitter: {
      ...base.twitter,
      title: HOME_TITLE,
    },
    verification: {
      google: 'bst4UQzqUCEMHZxGlv85mbsWv9EfHKGFPdhJpmZiXCU',
    },
  };
}

// Everything passed to <Home> (a client component) is serialised into the HTML,
// so send only the fields the cards render — not full article / case-study bodies.
const pick = (item, keys) => Object.fromEntries(keys.map((k) => [k, item[k]]));

const PROJECT_CARD_FIELDS = ['id', 'title', 'category', 'image', 'path', 'description', 'metaDescription', 'video', 'heroVideo', 'previewVideo'];
const BLOG_CARD_FIELDS = ['id', 'title', 'image', 'date', 'createdAt', 'category', 'slug'];

const toBlogCard = (blog) => {
  const words = (blog.content || '').replace(/<[^>]*>/g, '').split(/\s+/).filter(Boolean).length;
  return { ...pick(blog, BLOG_CARD_FIELDS), readTime: `${Math.max(1, Math.ceil(words / 200))} min read` };
};

export default async function Page() {
  const [projects, reviews, blogs, socialMedia] = await Promise.all([
    getProjects(),
    getReviews(),
    getBlogs(),
    getSocialMedia(),
  ]);

  return (
    <>
      <MultiJsonLd schemas={[schema, breadcrumb, homepageFaqSchema].filter(Boolean)} />
      <Home
        initialProjects={projects?.map((p) => pick(p, PROJECT_CARD_FIELDS))}
        initialReviews={reviews}
        initialBlogs={blogs?.map(toBlogCard)}
        initialSocialMedia={socialMedia}
      />
    </>
  );
}
