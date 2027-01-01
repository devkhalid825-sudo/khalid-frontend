import { apiCall, SITE_URL } from '@/utils/api';

export const dynamic = 'force-dynamic';

const staticBlogSlugs = [
  '3d-configurator-cpq-erp-integration',
  '3d-configurator-dealerships-trade-shows-web-vs-kiosk',
  '3d-product-configurator-roi-manufacturers-2027',
  'cad-to-3d-configurator-prep-guide',
  '3d-configurator-payback-period-calculator',
  'cad-to-webgl-optimization-2027',
  'interactive-3d-product-visuals-vs-traditional-studio-photography-2027',
  '3d-product-configurator-pricing-webgl-vs-unreal-engine-5-2027',
  '3d-configurator-lead-generation-progressive-scoping-funnels-2027',
  '3d-trade-show-kiosk-manufacturing-aerospace-offline-builds-vs-cloud-streaming-2027',
  'gaussian-splatting-vs-3d-modeling-real-estate-construction-site-twins-2027',
  'ue5-webgl-automotive-configurators-dealerships-restomod-2027',
  'custom-door-millwork-window-3d-configurator-2026',
  'unreal-engine-virtual-tour-vs-matterport-off-plan-real-estate-2026',
  'custom-headwear-teamwear-3d-configurator-playcanvas-2026',
  'cross-platform-vr-architecture-runtime-pak-streaming-quest-3-2026',
  'mixed-reality-passthrough-multi-user-vr-training-trade-energy-2026',
  'industrial-equipment-hardware-3d-configurator-2026',
  'boat-yacht-3d-configurator-marine-2026',
  'enterprise-3d-configurator-usa-uk-australia-2026',
  'campervan-3d-configurator',
  'unreal-engine-pixel-streaming-vs-standalone-build',
  '3d-configurator-ip-ownership-saas-tco',
  'golf-cart-3d-configurator-lsv',
  'interactive-3d-virtual-tours-vs-360-video-luxury-real-estate-2026',
  '3d-anamorphic-billboard-production',
  'custom-3d-configurator-vs-saas-platform-enterprise-2026',
  'unreal-engine-5-cloud-pixel-streaming-automotive-configurators-2026',
  'enterprise-3d-configurator-development-webgl-threejs-playcanvas-vs-pixel-streaming-2026',
  '3d-anamorphic-billboards-forced-perspective-production-pipeline-2026',
  'real-time-archviz-vr-luxury-real-estate-presales-2026',
  '3d-product-configurator-australia-2026',
  'cad-to-webgl-enterprise-3d-optimization-pipeline-2026',
  'automotive-3d-configurator-dealership-conversion-2026',
  '3d-architectural-visualisation-uk-property-developers-guide',
  'ar-product-visualization-ecommerce-brands-2026-guide',
  'interactive-3d-vs-cgi-production-pipeline-2026',
  'why-product-photography-budget-3d-rendering-2026',
  'virtual-showrooms-vs-physical-retail-2026-roi-guide',
  'leap-2026-wrap-up',
  'unreal-engine-5-pixel-streaming-vs-webgl-2026',
  'webgl-vs-unreal-engine-3d-configurator',
  'web-based-configurator',
  'immersive-ar-marketing',
  'industrial-animation',
  'automotive-configurator',
  'vr-reshaping-world',
  'immersive-experience-design',
  'immersive-tech-2026',
  'animated-videos-engagement',
  'furniture-configurator-2026',
  'educational-animation-2026',
  'vr-custom-development-2026',
  '3d-real-time-configurators-real-estate-dubai',
  'architectural-visualization-guide',
  'apparel-configurator-fashion-brands-2026',
  '3d-animation-services-uk-2026',
  'interactive-web-experiences-au-2026',
  'vfx-services-us-2026',
];

export async function GET() {
  const { data } = await apiCall('/blogs', 'GET', null, null, false, { next: { revalidate: 300 } });
  const blogs = Array.isArray(data) ? data : [];
  const now = new Date().toISOString().split('T')[0];

  const seenSlugs = new Set();
  const urlEntries = [];

  // Add dynamic blogs from API
  blogs.forEach((b) => {
    if (b.slug) {
      seenSlugs.add(b.slug);
      const lastmod = (b.updatedAt || b.createdAt || '').split('T')[0] || now;
      urlEntries.push(`  <url>
    <loc>${SITE_URL}/blog/${encodeURIComponent(b.slug)}</loc>
    <lastmod>${lastmod}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.7</priority>
  </url>`);
    }
  });

  // Add static article slugs if not already provided by API
  staticBlogSlugs.forEach((slug) => {
    if (!seenSlugs.has(slug)) {
      urlEntries.push(`  <url>
    <loc>${SITE_URL}/blog/${slug}</loc>
    <lastmod>${now}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.8</priority>
  </url>`);
    }
  });

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urlEntries.join('\n')}
</urlset>`;

  return new Response(xml, {
    headers: {
      'Content-Type': 'application/xml; charset=utf-8',
      'Cache-Control': 'public, max-age=3600, s-maxage=3600',
    },
  });
}

