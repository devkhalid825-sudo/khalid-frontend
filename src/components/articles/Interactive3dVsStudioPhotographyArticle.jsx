'use client';

import React from 'react';
import Link from 'next/link';
import ArticleShell from './ArticleShell';
import { Ext, Frame, Delivers, H4, P, UL, EntryHead, DataTable, Split, Section, RelatedLinks, FaqBlock } from './articleKit';
import { getImgSrc } from '../../utils/api';
import { STUDIO_PHOTO_FAQ } from '../../data/studioPhotographyFaq';

import _heroImg from '../../assets/About-page/towel.webp';
import _viewerImg from '../../assets/About-page/towel-2.webp';
import _variantImg from '../../assets/About-page/cap-1.webp';
import _decisionImg from '../../assets/web-app-ui/cloth.webp';

const heroImg = getImgSrc(_heroImg);
const viewerImg = getImgSrc(_viewerImg);
const variantImg = getImgSrc(_variantImg);
const decisionImg = getImgSrc(_decisionImg);

const LINKS = {
  shopifyPhoto: 'https://www.shopify.com/blog/product-photography-pricing',
  mccurdy: 'https://www.donmccurdy.com/2024/02/11/web-texture-formats/',
  gltf: 'https://registry.khronos.org/glTF/specs/2.0/glTF-2.0.html',
};

const rateRows = [
  { el: 'Photographer day rate', a: '$500/day', b: '$1,500/day', c: '$3,000+/day' },
  { el: 'SKUs shot per day', a: '10 to 20', b: '5 to 15', c: '3 to 8' },
  { el: 'Cost per final image', a: '$50', b: '$150 to $200', c: '$350+' },
  { el: 'Product stylist', a: '$200/day', b: '$800/day', c: '$2,000/day' },
  { el: 'Studio rental', a: '$300/day', b: '$800/day', c: '$2,000+/day' },
  { el: 'Rush fee (if needed)', a: '+25%', b: '+75%', c: '+200%' },
];

const variantRows = [
  { sc: 'Small boutique', sku: '20', v: '3 colors x 4 angles', img: '240', cost: '$12,000 to $36,000' },
  { sc: 'Mid-size apparel', sku: '100', v: '8 colors x 6 angles', img: '4,800', cost: '$240,000 to $480,000' },
  { sc: 'Furniture retailer', sku: '50', v: '6 fabrics x 3 finishes x 4 angles', img: '3,600', cost: '$180,000 to $360,000' },
  { sc: 'Consumer electronics', sku: '30', v: '5 colors x 8 angles + detail', img: '1,200', cost: '$60,000 to $120,000' },
];

const assetRows = [
  { c: '3D modeling (simple geometry)', cost: '$200 to $800/SKU', n: 'Earrings, bottles, boxes' },
  { c: '3D modeling (complex geometry)', cost: '$800 to $3,000/SKU', n: 'Furniture, apparel, machinery' },
  { c: 'PBR material texturing', cost: '$100 to $400/material', n: 'Roughness, normal, metallic maps' },
  { c: 'WebGL viewer integration', cost: '$2,000 to $8,000 (one-time)', n: 'Three.js setup, product page embed' },
  { c: 'Variant configuration system', cost: '$500 to $2,000 (one-time)', n: 'Color/material swap logic' },
  { c: 'Draco + Basis compression', cost: '$50 to $150/model', n: 'Mobile optimization, often bundled' },
];

const compareRows = [
  { sc: '20 SKUs, 3 variants each', studio: '$12,000 to $36,000', three: '$28,000 to $60,000', be: 'About 45 SKUs' },
  { sc: '50 SKUs, 6 variants each', studio: '$90,000 to $180,000', three: '$55,000 to $120,000', be: 'Already cheaper' },
  { sc: '100 SKUs, 8 variants each', studio: '$240,000 to $480,000', three: '$90,000 to $180,000', be: 'Far cheaper' },
  { sc: 'Seasonal refresh (20 SKUs)', studio: '$12,000 to $36,000/season', three: '$0 to $2,000 (updates only)', be: 'Immediate year 2' },
];

const convRows = [
  { m: 'A/B test: 3D spin vs standard images (220,000 PDP views)', r: '+35% conversion lift for 3D users', n: 'Baseline: standard images' },
  { m: 'Furniture sectional configurator (single brand)', r: '+8.6% revenue per session', n: 'Baseline: photography only' },
  { m: 'Modular furniture configurators (index average)', r: '13.9% add-to-cart', n: 'Industry average: about 8%' },
];

const returnRows = [
  { t: '3D room planners (average)', ch: '25% return reduction', s: '3D Cloud Index, furniture category' },
  { t: '360-degree product spins', ch: '15% to 20% typical', s: 'Furniture and apparel reports (varies)' },
  { t: 'Static images only', ch: 'Baseline (no change)', s: 'Control group' },
];

const stackRows = [
  { l: 'glTF model', w: 'Open 3D format, industry standard', m: 'Compatible with Three.js, Babylon.js, model-viewer' },
  { l: 'PBR materials', w: 'Roughness, metallic, normal maps', m: 'Accurate matte, gloss, foil and fabric rendering in-browser' },
  { l: 'Draco mesh compression', w: 'Geometry compression', m: 'Reduces mesh file size 50 to 90% with minimal visual loss' },
  { l: 'Basis Universal / KTX2', w: 'GPU texture compression', m: 'Reduces texture memory 4 to 8x; loads compressed on the device GPU' },
  { l: 'WebGL renderer', w: 'Three.js, PlayCanvas, Babylon.js', m: 'Runs in any modern browser; no plugin required' },
  { l: 'Variant system', w: 'Material and color swap logic', m: 'Real-time switching without a page reload or new asset load' },
];

const compressRows = [
  { l: 'No compression (baseline)', f: '100% (reference)', m: 'Baseline GPU memory', b: 'Universal' },
  { l: 'Draco mesh only', f: '10 to 50% of baseline geometry', m: 'Same GPU memory', b: 'Universal via WASM decoder' },
  { l: 'Basis Universal ETC1S', f: 'Comparable to JPEG', m: '4 to 8x less GPU memory', b: 'Any modern device via transcoder' },
  { l: 'Basis Universal UASTC', f: '1 to 2x JPEG size (higher quality)', m: '4x less GPU memory', b: 'Any modern device via transcoder' },
  { l: 'Full Draco + Basis pipeline', f: 'Typically 70 to 90% size reduction', m: '4 to 8x memory reduction', b: 'Universal; Three.js GLTFLoader native' },
];

const budgetRows = [
  { s: 'Under 20 SKUs, simple variants', a: 'Studio photography only', b: '$10K to $30K', o: 'Fast, complete, cost-effective' },
  { s: '20 to 50 SKUs, 4+ variants', a: 'Hybrid (3D + lifestyle hero)', b: '$30K to $70K', o: 'Lower per-SKU variant cost' },
  { s: '50 to 150 SKUs, 5+ variants', a: '3D primary + hero photography', b: '$55K to $180K year 1, then about 20% annual update', o: 'Best variant coverage' },
  { s: '150+ SKUs or B2B catalog', a: '3D-first with configurator', b: '$100K to $250K year 1, then 10 to 15% annual', o: 'Full variant scale, configurator ROI' },
];

// Illustrative one-product model: photography = 800 + 450 x variants, 3D = 3,500 + 120 x variants.
const perVariantRows = [
  { v: '1', photo: '$1,250', three: '$3,620', win: 'Photography' },
  { v: '3', photo: '$2,150', three: '$3,860', win: 'Photography' },
  { v: '5', photo: '$3,050', three: '$4,100', win: 'Photography' },
  { v: '9', photo: '$4,850', three: '$4,580', win: '3D' },
  { v: '12', photo: '$6,200', three: '$4,940', win: '3D' },
  { v: '25', photo: '$12,050', three: '$6,500', win: '3D' },
  { v: '40', photo: '$18,800', three: '$8,300', win: '3D' },
];

const speedRows = [
  { f: 'Turnaround for a new variant', a: 'Typically 2 to 4 weeks, with sample logistics and scheduling', b: 'Typically 1 to 3 business days once the master 3D asset is approved' },
  { f: 'Before the product exists', a: 'Not possible without a prototype', b: 'Possible from CAD data or drawings' },
  { f: 'Lighting consistency', a: 'Varies between shoots, studios, and photographers', b: 'Identical lighting setup across every image and season' },
  { f: 'Exploded views and cutaways', a: 'Hard or impossible without disassembly', b: 'Built into the model' },
];

const assetOutputRows = [
  { o: 'E-commerce stills', w: 'High resolution stills for product pages and marketplaces, up to 8K on request' },
  { o: '360 spins', w: 'Interactive turntables built from the same scene and materials' },
  { o: 'Launch film', w: 'Animated product videos, exploded views, and mechanism animation' },
  { o: 'Interactive configurator', w: 'A real-time WebGL configurator where buyers change colors and options and see the result live' },
];

const RELATED = [
  { href: '/blog/why-product-photography-budget-3d-rendering-2026', label: 'Why Product Photography Budgets Are Moving to 3D Rendering' },
  { href: '/blog/3d-product-configurator-pricing-webgl-vs-unreal-engine-5-2027', label: '3D Configurator Pricing: WebGL vs Unreal Engine 5' },
  { href: '/services/3d-product-configurators', label: '3D Product Configurators' },
  { href: '/services/3d-product-visualization', label: '3D Product Visualization' },
  { href: '/blog/cad-to-webgl-optimization-2027', label: 'CAD to WebGL Optimization in 2027' },
  { href: '/portfolio', label: 'Browse Our Portfolio' },
  { href: '/contact', label: 'Contact Elipse Studio' },
];

const Interactive3dVsStudioPhotographyArticle = () => (
  <ArticleShell
    trackId="studio-photo"
    titleAccent="Interactive 3D Product Visuals vs Traditional Studio Shoots:"
    titleRest="Cost, Variant Scale and WebGL ROI"
    subtitle="The 2027 Buyer's Guide"
    byline="By Bilal Lania · Elipse Studio · December 10, 2026 · Updated December 21, 2026"
    meta="Reading time: 10 minutes · Category: 3D Ecommerce, WebGL, Product Photography"
    heroImg={heroImg}
    heroAlt="Interactive 3D towel showroom with color swatches, built by Elipse Studio"
    marquee={['INTERACTIVE 3D PRODUCT VISUALS', '✦', 'STUDIO PHOTOGRAPHY COSTS', '✦', 'VARIANT SCALE', '✦', 'WEBGL ROI', '✦', 'THREE.JS VIEWERS', '✦']}
    tldrLabel="Key takeaway"
    tldr="For catalogs under about 20 SKUs with simple geometry and few variants, traditional photography is cheaper and faster. For product lines with 50+ SKUs, complex geometry, or variant matrices above 3x5, the math flips toward 3D. The break-even point is specific to your catalog; this guide gives you the numbers to calculate it."
    tldrExtra={
      <>
        <P className="mb-3">
          Every SKU you sell needs photography. The question is what kind, and what it costs when your catalog has 50 or 500 products with ten color variants each. Traditional studio photography built ecommerce, but it was designed for small catalogs and manageable variant counts.
        </P>
        <P>
          Interactive 3D product visuals work differently: build the asset once, render any angle, swap colors without reshoot costs, and serve a WebGL viewer on the product page. This guide compares both approaches with cost figures, conversion data and a framework for choosing.
        </P>
      </>
    }
    snapshotLabel="At a Glance · Photography vs 3D"
    stats={[
      { v: '<20 SKUs', l: 'Photography Wins', s: 'Simple geometry, few variants' },
      { v: '50+ SKUs', l: '3D Wins', s: 'Or variant matrix above 3x5' },
      { v: '$2k–8k', l: 'Viewer Setup', s: 'One-time WebGL integration' },
      { v: '70–90%', l: 'Smaller Files', s: 'Draco + Basis pipeline' },
    ]}
    ctaTitle="Scoping Interactive 3D for Your Catalog"
    ctaBody="If you are evaluating 3D product visualization for your catalog, we scope projects with a technical brief and cost-benefit analysis based on your specific SKU count and variant structure."
    ctaBody2="Elipse Studio builds interactive 3D product experiences and real-time configurators for ecommerce brands using Unreal Engine 5, Three.js, and PlayCanvas, from asset modeling and PBR material authoring to Draco and Basis Universal compression and WebGL viewer integration on Shopify Plus and custom platforms."
    footerLine="elipsestudio.com · Interactive 3D Product Visuals, WebGL Viewers & Configurators"
  >
    {/* 01 */}
    <Section>
      <Split
        n="01"
        pill="Photography Costs"
        title="The Real Cost of Traditional Product Photography"
        intro="Studio pricing is straightforward: you pay for time. The photographer's day rate, the stylist, the studio booking and post-processing. At scale, that time compounds quickly."
        frame={<Frame src={variantImg} cap="One cap, many embroidery and color options: each combination would be another photo in a studio" alt="3D cap configurator with embroidery and color options" />}
      >
        <H4>The variant problem</H4>
        <P className="mb-3 max-w-4xl">
          A simple jacket SKU with 8 color variants and 4 angle shots requires 32 final images per size, not 4. A furniture piece with 6 fabric options, 3 leg finishes, and 2 configuration sizes can require 100+ shoot setups before you have complete coverage. Studio photography cost scales linearly with every variant you add.
        </P>
        <P className="max-w-4xl">
          Time is the other issue. A shoot day typically covers 10 to 20 simple SKUs, so a 100-SKU refresh can take 2 to 3 weeks of shooting plus 2 to 4 weeks of post-processing. Seasonal refreshes repeat the whole cycle.
        </P>
      </Split>

      <H4>Standard rate ranges (2026 US market)</H4>
      <DataTable
        title="Photography rate ranges"
        cols={[
          { key: 'el', label: 'Cost element', span: 3 },
          { key: 'a', label: 'Entry level', span: 3 },
          { key: 'b', label: 'Mid range', span: 3, strong: true },
          { key: 'c', label: 'High end', span: 3 },
        ]}
        rows={rateRows}
      />
      <P className="mb-6 text-xs">Source: <Ext href={LINKS.shopifyPhoto}>Shopify Product Photography Pricing Guide</Ext>, 2026. Per-shoot figures; the missing variable in most cost discussions is variant multiplication.</P>

      <DataTable
        title="Cost by catalog scenario"
        cols={[
          { key: 'sc', label: 'Scenario', span: 3 },
          { key: 'sku', label: 'SKUs', span: 1 },
          { key: 'v', label: 'Variants per SKU', span: 3 },
          { key: 'img', label: 'Total images', span: 2 },
          { key: 'cost', label: 'Estimated cost', span: 3, strong: true },
        ]}
        rows={variantRows}
      />
      <P className="mb-2 text-xs">Estimates use $50 to $100 per final image. Actual costs vary with market, complexity, and production scale.</P>

      <Delivers label="What Studio Photography Does Well">
        Lifestyle context is genuinely difficult for 3D at standard budgets. When your product story depends on an aspirational setting with real human interaction, studio production still delivers better results at comparable investment unless the 3D brief is very detailed. This comparison is for standard product imagery, not lifestyle editorial.
      </Delivers>
    </Section>

    {/* 02 */}
    <Section>
      <Split
        n="02"
        pill="3D Economics"
        title="Interactive 3D Product Visuals: What You Are Actually Buying"
        intro="Interactive 3D product visuals are WebGL-served 3D models that run in the browser, let customers rotate the product to any angle, and swap variants (color, material, configuration) in real time without loading a new image."
        frame={<Frame src={viewerImg} cap="One 3D asset, many variants: colors and materials swap in real time on the product page" alt="Interactive 3D towel viewer with color, size and lighting options" />}
      >
        <P className="max-w-4xl">
          The underlying technology is a compressed glTF asset served through a Three.js or similar WebGL viewer, embedded on the product page. You produce the asset once, and every angle, every variant, every future configuration derives from it.
        </P>
      </Split>

      <H4>3D asset production cost breakdown</H4>
      <DataTable
        title="3D production costs"
        cols={[
          { key: 'c', label: 'Component', span: 4 },
          { key: 'cost', label: 'Cost range', span: 4, strong: true },
          { key: 'n', label: 'Notes', span: 4 },
        ]}
        rows={assetRows}
      />
      <P className="mb-6 text-xs">Source: industry production estimates and Elipse Studio project benchmarks, 2024 to 2026.</P>

      <P className="mb-3 max-w-4xl">
        The cost structure is different: a higher upfront per-SKU investment (often 2 to 4 times the photography cost) that largely removes reshoots and variant multiplication costs.
      </P>
      <H4>The variant multiplication effect in reverse</H4>
      <P className="mb-4 max-w-4xl">
        In photography, adding a color variant means another studio session. In 3D, it means updating a material parameter on the existing model. The marginal cost of a 3D variant is typically $100 to $400 (texturing only), versus $500 to $2,000 for a studio reshoot.
      </P>
      <DataTable
        title="Photography vs 3D"
        cols={[
          { key: 'sc', label: 'Scenario', span: 3 },
          { key: 'studio', label: 'Studio photography', span: 3 },
          { key: 'three', label: '3D interactive visuals', span: 3, strong: true },
          { key: 'be', label: 'Break-even at', span: 3 },
        ]}
        rows={compareRows}
      />
      <P className="mb-2 text-xs">3D costs include viewer infrastructure as one-time costs. Photography costs exclude ongoing reshoots for seasonal refreshes. Break-even assumes 2 studio shoots a year versus 1 annual 3D update cycle. These are our estimates, so run your own SKU and variant counts.</P>

      <Delivers label="The Compounding Advantage">
        Year 2 is where 3D pulls ahead. Photography catalogs need full or partial reshoots for seasonal refreshes, new colorways and product updates, while 3D catalogs update with material swaps and model patches at a fraction of the original production cost. For mid-to-large catalogs we expect cumulative 3D spend to fall well below equivalent photography spend by year 3; model it with your own refresh cadence rather than relying on a single percentage.
      </Delivers>
    </Section>

    {/* 03 */}
    <Section>
      <EntryHead n="03" pill="Conversion & Returns" title="What Interactive 3D Visuals Actually Do to Conversion">
        <P className="max-w-4xl">
          The cost comparison only matters if 3D viewers drive better commercial outcomes. The published data is encouraging, but most of it comes from vendors with a commercial interest, so we treat it as directional rather than as universal benchmarks.
        </P>
      </EntryHead>

      <H4>Conversion impact</H4>
      <DataTable
        title="Conversion benchmarks"
        cols={[
          { key: 'm', label: 'Measure', span: 5 },
          { key: 'r', label: 'Result', span: 4, strong: true },
          { key: 'n', label: 'Comparison', span: 3 },
        ]}
        rows={convRows}
      />
      <P className="mb-6 text-xs">Source: 3D Cloud Commerce Index, 2025 (a vendor report).</P>

      <H4>Return rate reduction</H4>
      <P className="mb-4 max-w-4xl">
        Returns cost ecommerce retailers an average of 15 to 30% of purchase value in reverse logistics, restocking and lost resale margin. Interactive 3D visuals can reduce returns by giving customers a clearer sense of the product before purchase.
      </P>
      <DataTable
        title="Return rate change"
        cols={[
          { key: 't', label: 'Implementation type', span: 4 },
          { key: 'ch', label: 'Return rate change', span: 4, strong: true },
          { key: 's', label: 'Source / context', span: 4 },
        ]}
        rows={returnRows}
      />
      <P className="mt-4 max-w-4xl">
        A 25% reduction in returns on a category with a 20% return rate removes 5 percentage points of returned orders. On a $5M revenue line that is about $250,000 of returned sales a year. Your actual saving is the part of that lost to shipping, restocking and markdowns, which is why it is worth modelling with your own return costs.
      </P>

      <Delivers label="What the Numbers Mean for a Real Catalog">
        If your PDP receives 100,000 visits a month and 6.2% engage with the 3D viewer, that is 6,200 engaged sessions. At a 2% base conversion that is about 124 orders; a 35% lift on those sessions adds roughly 43 orders. Shoppers who choose to spin a product are already more motivated, so the real lift will be smaller than the headline figure. Test it on your own traffic.
      </Delivers>
    </Section>

    {/* 04 */}
    <Section>
      <EntryHead n="04" pill="Technology" title="How 3D Product Viewers Actually Work (What You're Commissioning)">
        <P className="max-w-4xl">
          When you commission interactive 3D product visuals, the deliverable is a <Ext href={LINKS.gltf}>glTF</Ext> model served through a WebGL renderer on your product page.
        </P>
      </EntryHead>

      <H4>The asset stack</H4>
      <DataTable
        title="Asset stack"
        cols={[
          { key: 'l', label: 'Layer', span: 3 },
          { key: 'w', label: 'What it is', span: 4 },
          { key: 'm', label: 'Why it matters', span: 5 },
        ]}
        rows={stackRows}
      />

      <H4 className="mt-8">Mobile performance reality</H4>
      <P className="mb-3 max-w-4xl">
        Mobile performance was a legitimate objection in 2020. The Draco plus Basis Universal compression pipeline changed the picture. Draco reduces geometry data by 50 to 90% without perceptible visual degradation, and Basis Universal textures load in a GPU-native compressed format, cutting memory use 4 to 8 times compared with PNG and JPEG. A furniture model that was 8 MB as an uncompressed glTF can now ship at 800 KB to 1.2 MB on mobile, with load times under 3 seconds on 4G.
      </P>
      <DataTable
        title="Compression layers"
        cols={[
          { key: 'l', label: 'Compression layer', span: 3 },
          { key: 'f', label: 'File size impact', span: 3 },
          { key: 'm', label: 'Memory impact', span: 3 },
          { key: 'b', label: 'Browser support', span: 3 },
        ]}
        rows={compressRows}
      />
      <P className="mb-4 text-xs">Source: <Ext href={LINKS.mccurdy}>Don McCurdy, Web Texture Formats</Ext> (2024); Three.js GLTFLoader documentation.</P>
      <P className="max-w-4xl">
        A well-compressed 3D viewer ends up in the same order of magnitude as a multi-image photography carousel on mobile, while giving the buyer far more information. WebGL viewers embed on any web platform with standard JavaScript: on Shopify as a custom section or app block, and on custom platforms via iframe or native component.
      </P>

      <Delivers label="What to Ask Your 3D Vendor">
        (1) Are assets delivered as glTF with Draco and KTX2 compression? (2) What is the target file size budget per model on mobile? (3) Is the WebGL renderer Three.js-based or proprietary? (4) Can materials be hot-swapped client-side for variant configuration? A studio that cannot answer these clearly is not production-ready for ecommerce.
      </Delivers>
    </Section>

    {/* 05 */}
    <Section>
      <Split
        n="05"
        pill="Decision Framework"
        title="How to Decide: A Practical Framework for 2027"
        intro="The right choice depends on your catalog. This is the decision framework we use at Elipse Studio when scoping ecommerce visual strategy for new clients."
        frame={<Frame src={decisionImg} cap="When one product comes in many colors, sizes and designs, a single 3D model covers them all without a reshoot" alt="3D t-shirt configurator showing color and size options next to a pink t-shirt" />}
      >
        <H4>Use traditional studio photography when</H4>
        <UL items={[
          'Your catalog has fewer than 20 to 30 SKUs with minimal variant complexity.',
          'Your product story is lifestyle-driven (fashion editorial, food, home decor context shots).',
          'You need images in production within 2 to 3 weeks and have no existing 3D pipeline.',
          'Your average order value is under $50 and return rate is not a significant cost driver.',
          'Your category does not benefit from spatial understanding (flat graphics, 2D art, printed items).',
        ]} />
      </Split>

      <H4>Use interactive 3D visuals when</H4>
      <UL items={[
        'Your catalog has 50+ SKUs or is growing toward that threshold.',
        'Any SKU has more than 5 color or material variants.',
        'Product geometry is non-trivial: furniture, footwear, bags, jewelry, consumer electronics, B2B equipment.',
        'Return rates above 15% are eroding margin in a spatially complex category.',
        'You sell through Shopify Plus, BigCommerce, or a custom platform where custom JavaScript deploys cleanly.',
        'You plan seasonal refreshes (3D update costs are typically 5 to 15% of original production, versus full reshoots).',
      ]} />

      <H4 className="mt-8">The hybrid approach (recommended for most established brands)</H4>
      <P className="mb-4 max-w-4xl">
        Most brands above 50 SKUs benefit from a hybrid model: 3D viewers for the standard product page, supplemented with 2 to 4 curated lifestyle photographs for the hero banner and social. This removes the variant multiplication cost, the biggest driver of photography expense at scale, while keeping the lifestyle context that 3D at standard budgets cannot fully replace. Editorial photography spend drops 70 to 80% because it covers only hero imagery.
      </P>
      <DataTable
        title="Recommended approach by catalog scale"
        cols={[
          { key: 's', label: 'Catalog scale', span: 3 },
          { key: 'a', label: 'Recommended approach', span: 3 },
          { key: 'b', label: 'Expected visual budget', span: 3, strong: true },
          { key: 'o', label: 'Expected outcome', span: 3 },
        ]}
        rows={budgetRows}
      />
      <P className="mb-2 text-xs">Year-1 3D investment is higher than photography for most catalog sizes. From year 2 the cumulative math favors 3D at scale. Budgets are directional and vary with product complexity and quality tier.</P>

      <Delivers label="The 2027 Market Context">
        A growing share of shoppers in furniture, footwear, bags and consumer electronics now expect 360-degree product exploration. The question for 2027 is not whether 3D product visualization is viable, but at what catalog scale and variant complexity the investment pays back for your business.
      </Delivers>
    </Section>

    {/* 06 */}
    <Section>
      <EntryHead n="06" pill="Per-Product Math" title="Cost Per Variant: When One Product Crosses Over to 3D">
        <P className="max-w-4xl mb-3">
          The catalog scenarios above work at SKU level. This section looks at a single product, because the question most teams really ask is how many variants of one item it takes before another photoshoot stops making sense.
        </P>
        <P className="max-w-4xl mb-3">
          The numbers below are assumptions to show the shape of the math, not a quote from Elipse Studio or any photographer. Replace them with your own. We assume photography costs $800 per shoot for samples and setup, plus $450 per variant for a set of six images. We assume 3D costs $3,500 once to build the model from CAD, plus $120 per variant for a set of six images.
        </P>
      </EntryHead>
      <DataTable
        title="Illustrative cost model: one product"
        cols={[
          { key: 'v', label: 'Variants of one product', span: 3 },
          { key: 'photo', label: 'Photography', span: 3 },
          { key: 'three', label: '3D visualization', span: 3 },
          { key: 'win', label: 'Cheaper option', span: 3, strong: true },
        ]}
        rows={perVariantRows}
      />
      <P className="mb-4 max-w-4xl">
        Under these assumptions, 3D becomes cheaper from 9 variants. By 40 variants the gap is $10,500. You can run the same formula on your own catalog:
      </P>
      <div className="border border-zinc-300 bg-white px-5 py-4 font-mono text-xs sm:text-sm text-zinc-700 leading-relaxed mb-4 overflow-x-auto">
        <div>Photography = shoot fixed cost + cost per variant x variants</div>
        <div>3D = model build cost + cost per variant x variants</div>
        <div>Break even = (build cost - shoot fixed cost) / (photo per variant - 3D per variant)</div>
      </div>
      <P className="mb-2 max-w-4xl text-xs">
        This model ignores two things that favor 3D: photography repeats its fixed cost every campaign while the 3D model is reused, and 3D removes the cost of sample shipping and delay. We leave them out so the comparison stays conservative. The 9-variant break-even is for one product; the SKU-level break-evens above are a different calculation.
      </P>

      <H4 className="mt-8">Speed and flexibility</H4>
      <DataTable
        title="Turnaround and flexibility"
        cols={[
          { key: 'f', label: 'Factor', span: 3 },
          { key: 'a', label: 'Studio photography', span: 4 },
          { key: 'b', label: '3D product visualization', span: 5, strong: true },
        ]}
        rows={speedRows}
      />
      <P className="mb-2 text-xs">Turnaround figures are typical ranges from our projects, not guarantees. They depend on how complex the product is and how fast you approve each round.</P>
    </Section>

    {/* 07 */}
    <Section>
      <EntryHead n="07" pill="Single Asset" title="One CAD-Accurate Model, Every Channel">
        <P className="max-w-4xl mb-3">
          The strongest reason to choose 3D is not one image. It is that one CAD-accurate model can feed every channel you sell through.
        </P>
      </EntryHead>
      <DataTable
        title="What one model produces"
        cols={[
          { key: 'o', label: 'Output', span: 4 },
          { key: 'w', label: 'What you get from the same model', span: 8, strong: true },
        ]}
        rows={assetOutputRows}
      />
      <P className="mb-3 max-w-4xl">
        We see this in our own work. The <Link href="/project/kia-configurator" className="underline text-[#3558D4]">Kia Sportage 3D configurator</Link> lets buyers switch between day and night environments, try custom rims and metallic paints, and inspect the cockpit. The <Link href="/project/bean-trailer-3d-builder" className="underline text-[#3558D4]">Bean Trailer 3D builder</Link> covers six trailer models with option logic that blocks incompatible components, and sends configuration, pricing, and contact data to the client&apos;s sales system. In both, the renders and the configurator come from the same assets.
      </P>
      <P className="mb-3 max-w-4xl">
        Plan for the configurator at the start. A model built only for stills is often too heavy for the browser, while building it with a lean version in mind costs little extra and saves rework. We explain the optimization steps in our guide to <Link href="/blog/cad-to-webgl-optimization-2027" className="underline text-[#3558D4]">CAD to WebGL optimization in 2027</Link>, and what a configurator costs in our <Link href="/blog/3d-product-configurator-pricing-webgl-vs-unreal-engine-5-2027" className="underline text-[#3558D4]">3D configurator pricing guide</Link>.
      </P>
      <P className="max-w-4xl">
        From the same model you can also move into <Link href="/services/3d-animation" className="underline text-[#3558D4]">3D product animation</Link> for launch films and into a <Link href="/services/3d-product-configurators" className="underline text-[#3558D4]">3D product configurator</Link> when you are ready, without remodeling. To see what your product looks like as a CAD-accurate render, send us your files through our <Link href="/services/3d-product-visualization" className="underline text-[#3558D4]">3D product visualization</Link> service page.
      </P>
    </Section>

    {/* Conclusion */}
    <Section>
      <div className="max-w-4xl mx-auto text-center">
        <EntryHead pill="Conclusion" title="Which Route Fits Your Catalog?">
          <P className="mb-3">
            Traditional photography is faster, cheaper and better for small catalogs with lifestyle storytelling needs. 3D works better for mid-to-large catalogs where variant multiplication makes photography economics unsustainable, where spatial understanding drives purchase confidence, and where seasonal refreshes widen the cost gap every year.
          </P>
          <P className="mb-3">
            The conversion and return data points the same way, but it is vendor-reported, so validate it with your own A/B test before you build the business case on it. The mobile performance objection has largely been solved by Draco and Basis Universal compression.
          </P>
          <P>
            For catalogs below the break-even threshold, building the 3D pipeline early means variant expansion costs little later. For catalogs already past it, the compounding cost of avoided reshoots makes the case.
          </P>
        </EntryHead>
      </div>
    </Section>

    <FaqBlock items={STUDIO_PHOTO_FAQ} />
    <RelatedLinks links={RELATED} />
  </ArticleShell>
);

export default Interactive3dVsStudioPhotographyArticle;
