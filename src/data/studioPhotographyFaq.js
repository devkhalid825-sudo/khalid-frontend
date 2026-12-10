// FAQ for the interactive 3D vs studio photography guide. Shared by the article
// component and the FAQPage JSON-LD in app/blog/[...slug]/page.jsx.
export const STUDIO_PHOTO_FAQ = [
  {
    q: 'Is 3D product photography better than traditional studio photography for ecommerce?',
    a: 'It depends on catalog scale and variant complexity. For catalogs under 20 to 30 SKUs with simple geometry, traditional photography is cheaper and faster to execute. For catalogs with 50+ SKUs or any product with more than 5 color or material variants, 3D interactive visuals typically deliver a lower total cost of ownership, particularly in year 2 and beyond when photography catalogs require reshoots for seasonal refreshes.',
  },
  {
    q: 'How much does a Three.js 3D product viewer cost for an ecommerce site?',
    a: 'WebGL viewer integration typically runs $2,000 to $8,000 as a one-time setup cost, covering the Three.js renderer, product page embed, and variant configuration system. Per-model costs depend on geometry complexity: $200 to $800 for simple shapes, $800 to $3,000 for furniture, footwear, or complex equipment. PBR material texturing adds $100 to $400 per material variant. Draco and Basis Universal compression, which brings mobile load times under 3 seconds on 4G, is usually bundled into the per-model cost.',
  },
  {
    q: 'What is the ROI of interactive 3D product visuals for ecommerce?',
    a: 'Published benchmark data from the 3D Cloud Commerce Index (2025), a vendor report, shows a 35% conversion lift for 3D viewer users versus standard image viewers in A/B tests across 220,000 PDP views, an 8.6% improvement in revenue per session for furniture configurators, and a 25% reduction in return rates for 3D room planner implementations in the furniture category. Treat these as directional, not guaranteed. Return reduction is often the largest lever: a 25% cut on a category with a 20% return rate removes 5 percentage points of returned orders, which on $5M of revenue is about $250,000 of returned sales a year. Your saving is the share of that lost to shipping, restocking and markdowns, not the full amount.',
  },
  {
    q: 'Can you replace product photography with 3D for all product categories?',
    a: 'We would not recommend a full replacement across every category. 3D excels where spatial understanding drives purchase confidence: furniture, footwear, bags, jewelry, consumer electronics, and B2B equipment. It is not the right primary format for lifestyle editorial (a jacket on a model in context), food photography, flat graphic items, or categories where the tactile or aspirational story requires real photography. The hybrid approach works well for most established brands: 3D for the product detail page viewer and variant coverage, 2 to 4 curated lifestyle photographs for hero banner and social. The variant matrix cost disappears entirely; the editorial photography budget drops 70 to 80%.',
  },
];
