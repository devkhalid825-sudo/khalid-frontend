import type { NextConfig } from "next";
import path from "path";
let withAnalyzer = (config: NextConfig): NextConfig => config;
if (process.env.ANALYZE === "true") {
  try {
    // eslint-disable-next-line @typescript-eslint/no-require-imports
    const bundleAnalyzer = require("@next/bundle-analyzer");
    withAnalyzer = bundleAnalyzer({ enabled: true });
  } catch {
    console.warn("@next/bundle-analyzer not found, skipping analysis.");
  }
}

// Resolve the compat shim absolute path once
const routerCompatPath = path.resolve(__dirname, "src/lib/router-compat.js");

// Case studies that duplicate a /project/<slug> page: 301 them to the project URL.
// eslint-disable-next-line @typescript-eslint/no-require-imports
const caseStudyToProject: Record<string, string> = require("./src/constants/caseStudyRedirects.json");

const serviceRedirects = [
  ["/services/web-configurators", "/services/3d-product-configurators"],
  ["/services/web-configurator-development", "/services/3d-product-configurators"],
  ["/services/vr", "/services/vr-development"],
  ["/services/ar", "/services/ar-development"],
  ["/services/app-development", "/services/custom-software-development"],
  ["/services/animation", "/services/3d-animation"],
  ["/services/walkthrough-animation", "/services/3d-animation"],
  ["/services/3d-rendering-dubai", "/services/3d-product-visualization"],
  ["/services/interactive-configurators", "/services/3d-product-configurators"],
  ["/services/interactive-3d-web-product-configurators", "/services/3d-product-configurators"],
  ["/services/vr-ar-experiences", "/services/vr-development"],
  ["/services/architectural-visualization-uae", "/services/architectural-visualization"],
  ["/services/vfx-studio-cgi-effects", "/services/vfx-virtual-production"],
  ["/services/animation-studio-services", "/services/3d-animation"],
  ["/services/product-animation", "/services/3d-product-visualization"],
];

const redirects = [
  // Industries consolidation (Bilal Lania Directive: 3 permanent 301 redirects + fix broken e-commerce 404)
  ["/industries/healthcare", "/industries"],
  ["/industries/healthcare/", "/industries"],
  ["/industries/energy-utilities", "/industries/manufacturing"],
  ["/industries/energy-utilities/", "/industries/manufacturing"],
  ["/industries/construction", "/industries/architecture"],
  ["/industries/construction/", "/industries/architecture"],
  ["/industries/ecommerce", "/industries/e-commerce"],
  ["/industries/ecommerce/", "/industries/e-commerce"],

  ["/case-study", "/portfolio"],
  ["/case-studies", "/portfolio"],
  ["/case-study-one", "/project/gabani-emerald"],
  ["/case-study-two", "/project/villa-luxury"],
  ["/case-study-three", "/project/volvo-configurator"],
  ["/volvo-configurator", "/project/volvo-configurator"],
  ["/volvo-configurator/", "/project/volvo-configurator"],
  ["/case-study-peek-freans", "/project/peek-freans"],
  ["/project", "/portfolio"],
  ["/blogs", "/blog"],
  ["/blogs/", "/blog"],

  ["/blog/3d-configurators-increase-ecommerce-sales-qualified-leads", "/blog/how-3d-configurators-increase-ecommerce-sales-qualified-leads"],
  ["/blog/does-animation-pricing-usually-include-scriptwriting", "/blog"],
  ["/blog/How Browser-Based AR Turns Product Pages Into Try-Before-You-Buy Experiences", "/blog/how-browser-based-arturns-product-pages-into-try-before-you-buy-experiences"],
  ["/blog/How%20Browser-Based%20AR%20Turns%20Product%20Pages%20Into%20Try-Before-You-Buy%20Experiences", "/blog/how-browser-based-arturns-product-pages-into-try-before-you-buy-experiences"],
  ["/top-5-3d-animation-software-2025", "/blog"],
  ["/top-5-3d-animation-software-2025/", "/blog"],
  // projects_sitemap.xml previously listed slugs that don't match the CMS
  // (typos in the real slugs / a since-renamed slug) — Google indexed the
  // wrong URLs and got a noindex 404 fallback. Point them at the real pages.
  // the-acadmey was the actual CMS slug (typo); it has now been corrected to
  // the-academy in the database, so old links/crawled URLs must redirect forward.
  ["/project/ahmed-food", "/project/ahmed-foods"],
  ["/project/ahmed-food/", "/project/ahmed-foods"],
  // Project 97 was renamed in the CMS; keep the old shared links working.
  ["/project/contact-vr-training-simulation", "/project/french-bee-vr-training"],
  ["/project/contact-vr-training-simulation/", "/project/french-bee-vr-training"],
  ["/case-study/ahmed-food", "/project/ahmed-foods"],
  ["/case-study/ahmed-food/", "/project/ahmed-foods"],
  ["/case-study/ahmed-foods", "/project/ahmed-foods"],
  ["/case-study/ahmed-foods/", "/project/ahmed-foods"],
  ["/project/the-acadmey", "/project/the-academy"],
  ["/project/space-explorer-vr-experience", "/project/space-explorer-vr"],
  ["/project/seat-configrator", "/project/seat-configurator"],
  ["/project/seat-configrator/", "/project/seat-configurator"],
  ["/project/seats-configurator", "/project/seat-configurator"],
  ["/project/seats-configurator/", "/project/seat-configurator"],
  ["/case-study/seat-configurator", "/project/seat-configurator"],
  ["/case-study/seat-configurator/", "/project/seat-configurator"],
  ["/case-study/seat-configrator", "/project/seat-configurator"],
  ["/case-study/seat-configrator/", "/project/seat-configurator"],
  ["/project/malka-foodsssss", "/project/malka-foods"],
  ["/project/malka-foodsssss/", "/project/malka-foods"],
  ["/project/malka-food", "/project/malka-foods"],
  ["/project/malka-food/", "/project/malka-foods"],
  ["/case-study/malka-foods", "/project/malka-foods"],
  ["/case-study/malka-foods/", "/project/malka-foods"],
  ["/case-study/malka-food", "/project/malka-foods"],
  ["/case-study/malka-food/", "/project/malka-foods"],
  ["/project/towels-configurator", "/project/towel-configurator"],
  ["/services/web-configurator-developmented-leads", "/services/3d-product-configurators"],
  // 404 URL Audit Remediation (Sami's Audit & Directives)
  ["/project-not-found", "/portfolio"],
  ["/project-not-found/", "/portfolio"],
  ["/blog-post-not-found", "/blog"],
  ["/blog-post-not-found/", "/blog"],
  ["/web-configurators", "/services/3d-product-configurators"],
  ["/web-configurators/", "/services/3d-product-configurators"],
  ["/3d-product-configurators", "/services/3d-product-configurators"],
  ["/3d-product-configurators/", "/services/3d-product-configurators"],
  ["/architectural-visualisation", "/services/architectural-visualization"],
  ["/architectural-visualisation/", "/services/architectural-visualization"],
  ["/architectural-visualization", "/services/architectural-visualization"],
  ["/architectural-visualization/", "/services/architectural-visualization"],
  ["/contacts", "/contact"],
  ["/contacts/", "/contact"],
  // /vr-training/french-bee — URL never existed as a Next.js route; redirect to the actual project page
  ["/vr-training/french-bee", "/project/french-bee-vr-training"],
  ["/vr-training/french-bee/", "/project/french-bee-vr-training"],
  // /project/bean-trailer — slug missing from CMS & static data; redirect to correct slug
  ["/project/bean-trailer", "/project/bean-trailer-3d-builder"],
  ["/project/bean-trailer/", "/project/bean-trailer-3d-builder"],
];

const wildcardRedirects = [
  { source: "/blogs/:slug*", destination: "/blog/:slug*", permanent: true },
];

// Explicit HTTP 301 permanent redirects for legacy / missing service & blog URLs.
const permanent301Redirects: Array<[string, string]> = [
  ["/services/unreal-engine-development", "/services/3d-product-configurators"],
  [
    "/blog/automotive-configurator-how-interactive-3d-car-experiences-improve-the-buying-journey",
    "/blog/automotive-configurator-interactive-3d-car-buying-journey",
  ],
  [
    "/blog/web-ar-for-ecommerce-how-browser-based-ar-turns-product-pages-into-try-before-you-buy-experiences",
    "/blog/how-browser-based-arturns-product-pages-into-try-before-you-buy-experiences",
  ],
  [
    "/blog/virtual-showroom-guide-uk",
    "/blog/what-is-a-virtual-showroom-a-simple-guide-for-uk-businesses",
  ],
  [
    "/blog/product-configurator-examples-2026",
    "/blog/3d-product-configurators-complete-guide-2026",
  ],
  // Legacy static 360° tours & WebGL demos hosted on legacy.elipsestudio.com
  ["/Hyperstar-360-tour", "https://legacy.elipsestudio.com/Hyperstar-360-tour/"],
  [
    "/ChristmasMarket_360_Virtual_Tour",
    "https://legacy.elipsestudio.com/ChristmasMarket_360_Virtual_Tour/",
  ],
  [
    "/ChristmasMarket_360_Virtual_Tour/index.htm",
    "https://legacy.elipsestudio.com/ChristmasMarket_360_Virtual_Tour/",
  ],
  ["/office-tour", "https://legacy.elipsestudio.com/office-tour/"],
  ["/apartment-tour", "https://legacy.elipsestudio.com/apartment-tour/"],
  [
    "/kumar-residence-360-vitrual-tour",
    "https://legacy.elipsestudio.com/kumar-residence-360-vitrual-tour/",
  ],
  ["/Steering_Configurator", "https://legacy.elipsestudio.com/Steering_Configurator/"],
  ["/Metatour", "https://legacy.elipsestudio.com/Metatour/"],
];

const oldWordPressRedirects = [
  ["/services/webdevelopment", "/services/website-development"],
  ["/services/webdevelopment/", "/services/website-development"],
  ["/services/character-animation", "/services/3d-animation"],
  ["/services/character-animation/", "/services/3d-animation"],
  ["/animation", "/services/3d-animation"],
  ["/animation/", "/services/3d-animation"],
  ["/portfolio/giordano-vfx", "/portfolio"],
  ["/portfolio/giordano-vfx/", "/portfolio"],
  ["/portfolio/warrior-girl", "/portfolio"],
  ["/portfolio/warrior-girl/", "/portfolio"],
  ["/elipse-studio-viz-roi", "/blog/elipse-studio-viz-roi"],
  ["/elipse-studio-viz-roi/", "/blog/elipse-studio-viz-roi"],
  ["/rt-portfolios/boat-configurator", "/portfolio/boat-configurator"],
  ["/rt-portfolios/boat-configurator/", "/portfolio/boat-configurator"],
  ["/vr-development-guide-for-beginners", "/blog/vr-custom-development-2026"],
  ["/vr-development-guide-for-beginners/", "/blog/vr-custom-development-2026"],
  ["/rt-portfolios", "/portfolio"],
  ["/rt-portfolios/", "/portfolio"],
  ["/rt-portfolios/:slug*", "/portfolio/:slug*"],
];


const backendUrl = (process.env.NEXT_PUBLIC_BACKEND_URL || process.env.BACKEND_URL || "https://api.elipsestudio.com").replace(/\/+$/, "");
const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL || process.env.SITE_URL || process.env.FRONTEND_URL || "https://elipsestudio.com").replace(/\/+$/, "");

const securityHeaders = [
  {
    key: "X-Content-Type-Options",
    value: "nosniff",
  },
  {
    key: "X-Frame-Options",
    value: "SAMEORIGIN",
  },
  {
    key: "X-XSS-Protection",
    value: "1; mode=block",
  },
  {
    key: "Referrer-Policy",
    value: "strict-origin-when-cross-origin",
  },
  {
    key: "Strict-Transport-Security",
    value: "max-age=63072000; includeSubDomains; preload",
  },
  {
    key: "Permissions-Policy",
    value: "camera=(), microphone=(), geolocation=()",
  },
  {
    key: "Content-Security-Policy",
    value: "default-src 'self' https: data: blob: 'unsafe-inline' 'unsafe-eval'; script-src 'self' 'unsafe-inline' 'unsafe-eval' https://www.google.com/recaptcha/ https://www.gstatic.com/recaptcha/ https://www.googletagmanager.com https://www.google-analytics.com https://static.cloudflareinsights.com https://www.youtube.com https://s.ytimg.com https://r2.leadsy.ai https://connect.facebook.net https://cdn.jsdelivr.net; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; font-src 'self' https://fonts.gstatic.com data:; img-src 'self' https: data: blob: https://www.facebook.com; media-src 'self' https: blob: data:; frame-src 'self' https://www.google.com/recaptcha/ https://recaptcha.google.com/ https://www.youtube.com https://youtube.com https://www.youtube-nocookie.com https://calendly.com https://playcanv.as https://playcanvas.com https://*.netlify.app https://elipsestudio-adnanresidence.netlify.app; connect-src 'self' https: wss: https://r2.leadsy.ai https://*.facebook.com https://connect.facebook.net;",
  },
];

const nextConfig: NextConfig = {
  poweredByHeader: false,

  async headers() {
    return [
      {
        source: "/:path*",
        headers: securityHeaders,
      },
      {
        // Keep font files out of search results. Font extensions only: the same
        // folder also serves bundled images, which must stay indexable.
        source: "/_next/static/media/:file(.*[.](?:woff|woff2|ttf))",
        headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow" }],
      },
      {
        // /media/<id> proxies raw backend images/videos without a file extension.
        // Prevent crawlers from indexing /media/<id> URLs as standalone pages (E-05).
        source: "/media/:path*",
        headers: [{ key: "X-Robots-Tag", value: "noindex, follow" }],
      },
    ];
  },

  async redirects() {
    return [
      ...permanent301Redirects.flatMap(([source, destination]) => [
        { source, destination, statusCode: 301 },
        { source: `${source}/`, destination, statusCode: 301 },
      ]),
      ...wildcardRedirects,
      ...Object.entries(caseStudyToProject).flatMap(([slug, target]) => [
        { source: `/case-study/${slug}`, destination: `/project/${target}`, statusCode: 301 },
        { source: `/case-study/${slug}/`, destination: `/project/${target}`, statusCode: 301 },
      ]),
      ...redirects.map(([source, destination]) => ({
        source,
        destination,
        permanent: true,
      })),
      ...serviceRedirects.flatMap(([source, destination]) => [
        { source, destination, permanent: true },
        { source: `${source}/`, destination, permanent: true },
      ]),
      ...oldWordPressRedirects.map(([source, destination]) => ({
        source,
        destination,
        permanent: true,
      })),
    ];
  },

  // Rewrites to proxy API & Upload requests directly to the backend host.
  // This eliminates CORS issues and preflight errors on client-side fetch.
  async rewrites() {
    const resolvedBackendUrl = (process.env.NEXT_PUBLIC_BACKEND_URL || process.env.BACKEND_URL || backendUrl).replace(/\/+$/, "");
    return [
      {
        source: `/api/:path*`,
        destination: `${resolvedBackendUrl}/api/:path*`,
      },
      {
        source: `/uploads/:path*`,
        destination: `${resolvedBackendUrl}/uploads/:path*`,
      },
    ];
  },

  // Allow images from the configured backend host & production domain
  images: {
    disableStaticImages: false,
    formats: ["image/avif", "image/webp"],
    minimumCacheTTL: 2592000, // 30 days cache for optimized images
    dangerouslyAllowLocalIP: true, // allow localhost backend during dev
    deviceSizes: [640, 750, 828, 1080, 1200, 1920],
    imageSizes: [16, 32, 48, 64, 96, 128, 256, 384],
    remotePatterns: [
      // Local backend during development
      {
        protocol: "http",
        hostname: "localhost",
        port: "5005",
        pathname: "/**",
      },
      {
        protocol: "https",
        hostname: "elipsestudio.com",
        pathname: "/**",
      },
      // Backend: api.elipsestudio.com (uploads & media)
      {
        protocol: "https",
        hostname: "api.elipsestudio.com",
        pathname: "/**",
      },
      // Cloudinary Global CDN
      {
        protocol: "https",
        hostname: "res.cloudinary.com",
        pathname: "/**",
      },
      // YouTube Video Posters
      {
        protocol: "https",
        hostname: "i.ytimg.com",
        pathname: "/**",
      },
      {
        protocol: "https",
        hostname: "mediumseagreen-crocodile-699024.hostingersite.com",
        pathname: "/**",
      },
    ],
  },

  // Turbopack alias (dev server)
  turbopack: {
    root: path.join(__dirname),
    resolveAlias: {
      "react-router-dom": "./src/lib/router-compat.js",
    },
  },

  // Optimize package imports for large libraries: tree-shake icons and motion libraries
  experimental: {
    cpus: 1,
    memoryBasedWorkersCount: true,
    optimizePackageImports: [
      "react-icons",
      "react-icons/fa",
      "react-icons/fi",
      "react-icons/si",
      "react-icons/hi2",
      "react-icons/lu",
      "react-icons/tb",
      "react-icons/ri",
      "react-icons/pi",
      "react-icons/io5",
      "react-icons/md",
      "framer-motion",
      "gsap",
      "swiper",
      "@dnd-kit/core",
      "@dnd-kit/sortable",
      "@dnd-kit/utilities",
    ],
  },

  typescript: {
    // Avoid running heavy tsc during build on low-RAM servers/VPS to prevent OOM "Killed"
    ignoreBuildErrors: true,
  },

  // Webpack alias (production build)
  webpack(config) {
    config.resolve.alias["react-router-dom"] = routerCompatPath;
    return config;
  },
};

export default withAnalyzer(nextConfig);
