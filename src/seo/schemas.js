import { SITE_URL } from '@/utils/api';

const SITE_NAME = 'Elipse Studio';

// Canonical site-wide entities included once in every page's single JSON-LD @graph.
// Kept to Organization (#organization) + WebSite (#website) so they never collide with
// page-specific Service, WebPage, BreadcrumbList, BlogPosting, CreativeWork, or FAQPage nodes.
export const SITE_SCHEMA = [
  {
    '@type': 'Organization',
    '@id': `${SITE_URL}/#organization`,
    name: SITE_NAME,
    alternateName: 'Ellipse Studio',
    url: SITE_URL,
    logo: {
      '@type': 'ImageObject',
      '@id': `${SITE_URL}/#logo`,
      url: `${SITE_URL}/assets/actuallogo.webp`,
    },
    image: `${SITE_URL}/assets/actuallogo.webp`,
    description:
      'Creatively led technology studio specializing in 3D rendering, walkthrough animation, interactive configurators, and interactive digital experiences for property developers and brands worldwide.',
    foundingDate: '2021',
    email: 'info@elipsestudio.com',
    telephone: '+1-630-297-0428',
    address: {
      '@type': 'PostalAddress',
      streetAddress: '1812 McCormick Ln',
      addressLocality: 'Hanover Park',
      addressRegion: 'IL',
      postalCode: '60133',
      addressCountry: 'US',
    },
    areaServed: [
      { '@type': 'Country', name: 'United Arab Emirates' },
      { '@type': 'Country', name: 'Saudi Arabia' },
      { '@type': 'Country', name: 'United States' },
      { '@type': 'Country', name: 'United Kingdom' },
      { '@type': 'Country', name: 'Canada' },
      { '@type': 'Country', name: 'Australia' },
    ],
    contactPoint: [
      {
        '@type': 'ContactPoint',
        contactType: 'customer service',
        email: 'info@elipsestudio.com',
        availableLanguage: ['English', 'Arabic', 'Urdu'],
      },
      {
        '@type': 'ContactPoint',
        contactType: 'sales',
        url: `${SITE_URL}/contact`,
      },
    ],
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: 'Immersive Technology Services',
      itemListElement: [
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: 'WebGL 3D Product Configurators',
            url: `${SITE_URL}/services/3d-product-configurators`,
          },
        },
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: '3D Animation & CGI Production',
            url: `${SITE_URL}/services/3d-animation`,
          },
        },
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: 'Architectural Visualization',
            url: `${SITE_URL}/services/architectural-visualization`,
          },
        },
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: '3D Product Visualization',
            url: `${SITE_URL}/services/3d-product-visualization`,
          },
        },
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: 'AR Development',
            url: `${SITE_URL}/services/ar-development`,
          },
        },
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: 'VR Development',
            url: `${SITE_URL}/services/vr-development`,
          },
        },
      ],
    },
    sameAs: [
      'https://www.linkedin.com/company/elipse-studioo',
      'https://www.instagram.com/elipse_studio/',
      'https://www.facebook.com/elipsestudio',
      'https://www.youtube.com/@officialelipsestudio',
      'https://www.tiktok.com/@elipse_studio?lang=en',
    ],
  },
  {
    '@type': 'WebSite',
    '@id': `${SITE_URL}/#website`,
    name: SITE_NAME,
    url: `${SITE_URL}/`,
    publisher: { '@id': `${SITE_URL}/#organization` },
  },
];

function toIsoDate(value) {
  if (!value) return undefined;
  const str = String(value).trim();
  if (!str) return undefined;
  if (/^\d{4}-\d{2}-\d{2}(T.*)?$/.test(str)) return str;
  const parsed = new Date(str);
  if (Number.isNaN(parsed.getTime())) return undefined;
  return parsed.toISOString().slice(0, 10);
}

export function buildBreadcrumbSchema(items) {
  if (!Array.isArray(items) || items.length === 0) return null;
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: item.url.startsWith('http') ? item.url : `${SITE_URL}${item.url.startsWith('/') ? item.url : `/${item.url}`}`,
    })),
  };
}

export function buildArticleSchema({ title, description, image, publishedAt, updatedAt, slug, author }) {
  const pubDate = toIsoDate(publishedAt) || '2026-01-01';
  const modDate = toIsoDate(updatedAt) || pubDate;
  const url = `${SITE_URL}/blog/${slug}`;
  return {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    '@id': `${url}#article`,
    headline: title,
    description: description,
    url,
    image: image ? (image.startsWith('http') ? image : `${SITE_URL}${image}`) : `${SITE_URL}/assets/actuallogo.webp`,
    datePublished: pubDate,
    dateModified: modDate,
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': url,
    },
    author: author || {
      '@type': 'Organization',
      '@id': `${SITE_URL}/#organization`,
      name: SITE_NAME,
      url: SITE_URL,
    },
    publisher: {
      '@type': 'Organization',
      '@id': `${SITE_URL}/#organization`,
      name: SITE_NAME,
      logo: {
        '@type': 'ImageObject',
        url: `${SITE_URL}/assets/actuallogo.webp`,
      },
    },
  };
}

export function buildFaqSchema(faqItems) {
  if (!faqItems || !Array.isArray(faqItems) || faqItems.length === 0) return null;
  const entities = faqItems
    .map((item) => {
      const name = String(item?.q || item?.question || '').trim();
      const text = String(item?.a || item?.answer || '').trim();
      if (!name || !text) return null;
      return {
        '@type': 'Question',
        name,
        acceptedAnswer: {
          '@type': 'Answer',
          text,
        },
      };
    })
    .filter(Boolean);
  if (entities.length === 0) return null;
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: entities,
  };
}

export function buildVideoObjectSchema({ name, description, thumbnailUrl, uploadDate, embedUrl }) {
  if (!embedUrl) return null;
  return {
    '@context': 'https://schema.org',
    '@type': 'VideoObject',
    name: name || 'Elipse Studio Video',
    description: description || name || '3D visualization and immersive solutions by Elipse Studio',
    thumbnailUrl: thumbnailUrl || 'https://img.youtube.com/vi/aXGkn51OToA/maxresdefault.jpg',
    uploadDate: toIsoDate(uploadDate) || '2024-01-01',
    embedUrl: embedUrl,
    publisher: {
      '@type': 'Organization',
      '@id': `${SITE_URL}/#organization`,
      name: SITE_NAME,
      logo: {
        '@type': 'ImageObject',
        url: `${SITE_URL}/assets/actuallogo.webp`,
      },
    },
  };
}
