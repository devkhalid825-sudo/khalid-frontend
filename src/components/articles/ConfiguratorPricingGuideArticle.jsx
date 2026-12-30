'use client';

import React from 'react';
import ArticleShell from './ArticleShell';
import { Ext, Int, Frame, Delivers, H4, P, UL, EntryHead, DataTable, Split, Section, RelatedLinks, FaqBlock } from './articleKit';
import { getImgSrc } from '../../utils/api';
import { PRICING_GUIDE_FAQ } from '../../data/pricingGuideFaq';

import _heroImg from '../../assets/About-page/volvo-s90-ue5-hero.webp';
import _webglImg from '../../assets/About-page/newkia.webp';
import _ue5Img from '../../assets/About-page/volvo-s90-ue5-paint.webp';
import _tcoImg from '../../assets/About-page/configurator-blogs.webp';
import _pilotImg from '../../assets/About-page/bean-5.webp';

const heroImg = getImgSrc(_heroImg);
const webglImg = getImgSrc(_webglImg);
const ue5Img = getImgSrc(_ue5Img);
const tcoImg = getImgSrc(_tcoImg);
const pilotImg = getImgSrc(_pilotImg);

const LINKS = {
  threejs: 'https://github.com/mrdoob/three.js/',
  playcanvas: 'https://playcanvas.com/plans',
  cloudfront: 'https://aws.amazon.com/blogs/aws/aws-free-tier-data-transfer-expansion-100-gb-from-regions-and-1-tb-from-amazon-cloudfront-per-month',
  epicHosting: 'https://dev.epicgames.com/documentation/unreal-engine/hosting-and-networking-guide-for-pixel-streaming-in-unreal-engine',
  g5: 'https://aws.amazon.com/ec2/instance-types/g5',
  ec2Pricing: 'https://aws.amazon.com/ec2/pricing/on-demand/',
  streampixel: 'https://www.streampixel.io/pricing',
  eagle: 'https://eagle3dstreaming.com/pricing',
  shopify: 'https://www.shopify.com/blog/3d-ecommerce',
};

const costDriverRows = [
  { driver: 'SKU variant count', why: 'Every option needs a material rule, a geometry rule, and a test pass. Fifty simple swaps are a different job than five hundred rule-bound combinations.', bring: 'Option matrix and the rules that block invalid combinations' },
  { driver: 'CAD or scan cleanup vs scratch modeling', why: 'Engineering CAD arrives heavy and unoptimized. It needs reduction, UV work, and PBR materials. Scratch modeling is priced per hero asset and is slower, but gives cleaner results.', bring: 'STEP or CAD files, scans, and reference photos for every hero product' },
  { driver: 'Physics and animation', why: 'Opening doors, sliding drawers, folding frames, and collision checks add engineering that static swaps do not need.', bring: 'A list of every moving part and how it should behave' },
  { driver: 'Integrations', why: 'CPQ, ERP, and Shopify connections carry testing and edge cases that the visual build does not.', bring: 'Which systems must receive the finished configuration' },
];

const billingRows = [
  { model: 'AWS g5.xlarge, self-managed', how: '667 GPU hours at $1.006 per hour if capacity is perfectly packed; a warm pool for instant start roughly doubles it', cost: '$670 at perfect utilization, about $1,340 with a warm pool, plus data transfer. Five GPUs running 24/7 would be about $3,670' },
  { model: 'Streampixel, flat concurrency', how: 'EUR 99 for 2 users plus 3 extra users at EUR 45', cost: 'EUR 234 (99 + 3 x 45)' },
  { model: 'Eagle 3D Core, per minute', how: '$29 base plus 39,700 extra minutes at $0.10', cost: '$3,999 ($29 + 39,700 x $0.10)' },
];

const tcoRows = [
  { approach: 'WebGL (Three.js or PlayCanvas)', build: '$45,000 to $90,000', run: '$300 to $1,320', total: '$51,060 to $99,960' },
  { approach: 'UE5 on Streampixel, flat concurrency', build: '$85,000 to $180,000', run: 'about $3,000 (EUR 2,808)', total: '$93,760 to $191,640' },
  { approach: 'UE5 on self-managed AWS', build: '$85,000 to $180,000', run: '$12,900 to $21,000 including data transfer', total: '$103,660 to $209,640' },
  { approach: 'UE5 on a per minute plan', build: '$85,000 to $180,000', run: 'about $47,988', total: '$138,748 to $236,628' },
];

const paybackRows = [
  { approach: 'WebGL', mid: '$75,510', orders: '13' },
  { approach: 'UE5 on Streampixel', mid: '$142,700', orders: '24' },
  { approach: 'UE5 on self-managed AWS', mid: '$156,650', orders: '27' },
  { approach: 'UE5 on a per minute plan', mid: '$187,688', orders: '32' },
];

const pilotRows = [
  { milestone: '1. Scope and asset audit', timing: 'Weeks 1 to 2', deliverable: 'Option matrix, asset review, platform recommendation, fixed price for the pilot', gate: 'You approve scope and platform' },
  { milestone: '2. Vertical slice', timing: 'Weeks 3 to 5', deliverable: 'One product with live configuration rules on a staging link', gate: 'Meets agreed load time, frame rate, and visual quality' },
  { milestone: '3. Pilot release', timing: 'Weeks 6 to 8', deliverable: '10 to 20 variants, analytics events, integration test', gate: 'Real users complete configurations and the data flows' },
  { milestone: '4. Full build quote', timing: 'Week 8', deliverable: 'Fixed price and schedule for the remaining catalog', gate: 'Your go or no go decision' },
];

const RELATED = [
  { href: '/services/3d-product-configurators', label: '3D Product Configurators' },
  { href: '/blog/unreal-engine-pixel-streaming-vs-standalone-build', label: 'UE5 Pixel Streaming vs Standalone Builds' },
  { href: '/blog/webgl-vs-unreal-engine-3d-configurator', label: 'WebGL vs Unreal Engine for 3D Configurators' },
  { href: '/project/kia-configurator', label: 'KIA Sportage 3D Configurator' },
  { href: '/project/volvo-configurator', label: 'Volvo S90 Pixel Streaming Demo' },
  { href: '/contact', label: 'Contact Elipse Studio' },
];

const ConfiguratorPricingGuideArticle = () => (
  <ArticleShell
    trackId="pricing"
    titleAccent="3D Product Configurator Pricing in 2027:"
    titleRest="WebGL vs Unreal Engine 5 Cost, Hosting & ROI Breakdown"
    subtitle="A buyer guide for VPs of E-Commerce, product directors, and automotive, RV, and hardware founders in the US, UK, and Australia"
    byline="By Bilal Lania · Elipse Studio · December 9, 2026"
    meta="Reading time: 9 minutes · Website: elipsestudio.com · Markets: US, UK, Australia"
    heroImg={heroImg}
    heroAlt="Volvo S90 real-time 3D configurator streamed from Unreal Engine 5, used to compare WebGL and Pixel Streaming costs"
    marquee={['3D CONFIGURATOR PRICING', '✦', 'WEBGL VS UNREAL ENGINE 5', '✦', 'PIXEL STREAMING COSTS', '✦', '12 MONTH TCO', '✦', 'FIXED-MILESTONE PILOT', '✦']}
    tldrLabel="Short answer"
    tldr="A WebGL configurator is the lower cost choice for most catalogs and has almost no per session cost. Unreal Engine 5 Pixel Streaming earns its price only when photorealism changes the buying decision, because you pay for GPU capacity every month you run it."
    tldrExtra={
      <>
        <P className="mb-3">
          Most 3D configurator pricing pages give you a number with nothing behind it. A vendor quotes $2,000 a month, a studio quotes $80,000, and you have no way to tell which one fits your catalog. This guide shows what actually moves the price, compares a WebGL build against Unreal Engine 5 Pixel Streaming on the same 10,000 session month, and helps you walk into a scoping call knowing which questions to ask.
        </P>
        <P>
          We build both kinds of configurators, so we have no reason to push you toward the more expensive one. Where the numbers come from a published source, you will find the link right next to the claim. Where they come from our own scoping work, we say so.
        </P>
      </>
    }
    snapshotLabel="Pricing Snapshot · 10,000 Sessions a Month"
    stats={[
      { v: '$45k–90k', l: 'WebGL Build', s: 'Our scoping range' },
      { v: '$85k–180k', l: 'UE5 Streaming Build', s: 'Our scoping range' },
      { v: '$300–1.3k', l: 'WebGL Hosting / Year', s: 'CDN, storage, monitoring' },
      { v: '€234–$4,000', l: 'Streaming / Month', s: 'Depends on billing model' },
    ]}
    ctaTitle="The Setup That Prices Honestly"
    ctaBody="The right platform is the one your buyers cannot tell apart from the more expensive option. Start with the cost drivers, run your own session numbers through the three billing models, and use a fixed-milestone pilot so the first decision costs weeks, not a year of budget."
    ctaBody2="We build WebGL and Unreal Engine 5 Pixel Streaming configurators for manufacturers, vehicle builders, and product teams across the US, UK, and Australia. Bring your option matrix and a rough monthly session count, and we will price your project on both platforms. Book a 15 minute technical scoping call and we will tell you which platform we would choose and why. No pitch."
    footerLine="elipsestudio.com · 3D Product Configurators: WebGL & Unreal Engine 5 Pixel Streaming"
  >
    {/* 01 */}
    <Section>
      <EntryHead n="01" pill="Cost Drivers" title="Why Most 3D Configurator Pricing Estimates Miss the Real Cost Drivers">
        <P className="max-w-4xl">
          A quote based on &quot;number of products&quot; is almost always wrong. Three drivers explain most of the gap between a $45,000 build and a $180,000 one, and a rate card hides all of them.
        </P>
      </EntryHead>
      <DataTable
        title="Cost drivers"
        cols={[
          { key: 'driver', label: 'Cost driver', span: 3 },
          { key: 'why', label: 'Why it moves the price', span: 5 },
          { key: 'bring', label: 'What to bring to scoping', span: 4 },
        ]}
        rows={costDriverRows}
      />
      <Delivers label="Why Variant Count Comes First">
        Variant count multiplies everything else. Teams that arrive at a scoping call with an option matrix get a tighter quote and fewer change orders later.
      </Delivers>
    </Section>

    {/* 02 */}
    <Section>
      <Split
        n="02"
        pill="WebGL"
        title="Three.js and PlayCanvas WebGL Builds: Zero Per Minute Hosting Fees"
        intro="WebGL runs in the buyer's browser, so your server does not render anything."
        frame={<Frame src={webglImg} cap="Our KIA Sportage interactive 3D configurator" alt="KIA Sportage in the Elipse Studio interactive 3D configurator" />}
      >
        <P className="mb-3 max-w-4xl">
          Three.js, the library most custom WebGL configurators are built on, is released under the <Ext href={LINKS.threejs}>MIT license</Ext>, which means no license fee. If your team prefers a hosted editor workflow, <Ext href={LINKS.playcanvas}>PlayCanvas lists plans at $15 per month for individuals and $50 per seat per month for organizations</Ext>. Neither charges you per session or per minute.
        </P>
        <P className="mb-3 max-w-4xl">
          Hosting is static files on a CDN. We budget a 30 MB first load per session, using progressive loading so the full asset library can be larger. At 10,000 sessions a month that is roughly 300 GB of transfer, which fits inside the <Ext href={LINKS.cloudfront}>1 TB of monthly CloudFront data transfer that AWS includes free</Ext>. Check current AWS terms before you rely on that figure, because that announcement dates from 2021. In our client stacks, CDN, storage, and monitoring together land between $25 and $110 a month.
        </P>
        <P className="max-w-4xl">
          For a live example, see our <Int href="/project/kia-configurator">KIA Sportage 3D configurator</Int>.
        </P>
      </Split>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-10 mt-4">
        <div>
          <H4>Where WebGL fits best</H4>
          <UL items={[
            'E-commerce and furniture catalogs where buyers care about shape, finish, and fit more than reflections.',
            'Packaging and modular hardware where the configuration logic matters more than lighting.',
            'Any build where total compressed assets stay under roughly 200 MB. That is our rule of thumb, not a hard limit.',
          ]} />
        </div>
        <div>
          <H4>Where WebGL struggles</H4>
          <P>
            Deep reflections, car paint, glass, and complex interior lighting are hard to match on a phone GPU. Device variance is the other cost: you test on a spread of real phones and tablets, and that testing time belongs in the quote.
          </P>
        </div>
      </div>
    </Section>

    {/* 03 */}
    <Section>
      <Split
        n="03"
        pill="Unreal Engine 5"
        title="Unreal Engine 5 Pixel Streaming: Photorealism and Cloud GPU Tradeoffs"
        intro="Pixel Streaming runs your Unreal Engine 5 application on a cloud GPU and sends the video to the buyer's browser. The buyer needs no powerful device, and you get the full renderer."
        frame={<Frame src={ue5Img} cap="Photoreal paint and reflections are what streaming is for. Our internal Volvo S90 demo runs on Unreal Engine 5 cloud Pixel Streaming" alt="Volvo S90 paint and reflections rendered in Unreal Engine 5 for a Pixel Streaming configurator" />}
      >
        <P className="mb-3 max-w-4xl">
          The tradeoff is that you now pay for GPU capacity, and that capacity scales with how many people use the configurator at the same time, not with how many sessions you get in a month.
        </P>
        <P className="max-w-4xl">
          Density is limited too. Epic&apos;s own <Ext href={LINKS.epicHosting}>hosting guide for Pixel Streaming</Ext> notes that NVIDIA GPUs often cap hardware encoding at eight sessions, so you cannot pack unlimited users onto one card. For quality work we plan around one session per GPU.
        </P>
      </Split>

      <H4>Three ways providers charge for the same traffic</H4>
      <ul className="list-disc pl-5 space-y-2 text-zinc-600 font-sans text-xs sm:text-sm md:text-base leading-relaxed mb-6">
        <li><strong>Self-managed on AWS:</strong> a <Ext href={LINKS.g5}>g5.xlarge instance carries one NVIDIA A10G GPU with 24 GB of GPU memory, 4 vCPUs, and 16 GiB of RAM</Ext>. On-demand pricing in US East (N. Virginia) was <Ext href={LINKS.ec2Pricing}>$1.006 per hour</Ext> when we checked. You pay by the GPU hour.</li>
        <li><strong>Flat concurrency:</strong> <Ext href={LINKS.streampixel}>Streampixel lists EUR 99 a month with 2 concurrent users included and EUR 45 a month for each extra concurrent user</Ext>, with unlimited streaming minutes.</li>
        <li><strong>Per minute:</strong> <Ext href={LINKS.eagle}>Eagle 3D Streaming lists a Core plan at $29 a month with 300 minutes included, then $0.10 per minute</Ext>, and a cap of 10 concurrent streams.</li>
      </ul>

      <P className="mb-5 max-w-4xl">
        To compare them fairly we used one scenario: 10,000 sessions a month, 4 minutes per session (40,000 minutes in total), and 5 peak concurrent users. Those are our assumptions, so replace them with your own analytics before you decide.
      </P>

      <DataTable
        title="Billing models, same 40,000 minutes"
        cols={[
          { key: 'model', label: 'Billing model', span: 3 },
          { key: 'how', label: 'How the 40,000 minutes are priced', span: 5 },
          { key: 'cost', label: 'Monthly cost in this scenario', span: 4, strong: true },
        ]}
        rows={billingRows}
      />

      <P className="mt-6 mb-3 max-w-4xl">
        The same traffic costs anywhere from about EUR 234 to about $4,000 a month depending on how the vendor bills. Per minute plans punish long sessions, and dealer or B2B configurators often run longer than 4 minutes. Concurrency plans punish spiky traffic, because a campaign launch can push you past your included users. The $670 AWS figure assumes GPUs are switched on only while someone is using them; keep five running around the clock and the same hardware costs about $3,670 a month.
      </P>
      <P className="mb-3 max-w-4xl">
        Data transfer is the line people forget on self-managed setups. At 15 Mbps, a 4 minute session sends about 450 MB. Across 10,000 sessions that is about 4.5 TB, and at an assumed $0.09 per GB it adds roughly $405 a month. Verify that rate against your own AWS agreement.
      </P>

      <Delivers label="When You Genuinely Need Unreal Engine 5">
        Automotive, RV, and architectural buyers often judge a product by how paint flake, glass, and interior light behave. If your buyers decide on that, streaming earns its cost. If they decide on dimensions, finish, and price, it does not. Our test is simple: render one hero configuration both ways, show them to ten real buyers, and see whether anyone can tell which is which in a way that changes their answer. For the deployment side, see <Int href="/blog/unreal-engine-pixel-streaming-vs-standalone-build">Pixel Streaming vs standalone builds</Int>.
      </Delivers>
    </Section>

    {/* 04 */}
    <Section>
      <Split
        n="04"
        pill="12 Month TCO"
        title="Upfront Build vs 12 Month Total Cost of Ownership"
        intro="Build ranges below are Elipse Studio scoping ranges from our own projects, not market averages. Running costs use the scenario and published rates above."
        frame={<Frame src={tcoImg} cap="Browser-native or cloud-streamed: the architecture sets your running costs" alt="Comparison of browser-native WebGL rendering and Unreal Engine 5 cloud streaming" />}
      >
        <P className="max-w-4xl">Maintenance uses 12 to 18 hours a quarter at $120 an hour, which is $5,760 to $8,640 a year.</P>
      </Split>

      <DataTable
        title="Year one total cost"
        cols={[
          { key: 'approach', label: 'Approach', span: 3 },
          { key: 'build', label: 'Build range', span: 3 },
          { key: 'run', label: '12 month hosting or platform', span: 3 },
          { key: 'total', label: 'Year one total', span: 3, strong: true },
        ]}
        rows={tcoRows}
      />

      <P className="mt-6 mb-8 max-w-4xl">
        Year two is where the gap widens. Running cost plus maintenance is roughly $6,060 to $9,960 for WebGL, $8,760 to $11,640 for UE5 on a flat concurrency plan, $18,660 to $29,640 for self-managed AWS, and $53,748 to $56,628 on a per minute plan.
      </P>

      <H4>A payback formula you can use on your own numbers</H4>
      <P className="mb-5 max-w-4xl">
        Divide the year one midpoint by the gross margin on one incremental order. The answer is how many extra orders the configurator must influence to pay for itself. With an illustrative $6,000 margin per order, the midpoints work out as follows. To add quote, error and photography savings to this math, see our <Int href="/blog/3d-product-configurator-roi-manufacturers-2027">3D product configurator ROI guide</Int>.
      </P>
      <DataTable
        title="Break-even orders"
        cols={[
          { key: 'approach', label: 'Approach', span: 5 },
          { key: 'mid', label: 'Year one midpoint', span: 4 },
          { key: 'orders', label: 'Orders to break even', span: 3, strong: true },
        ]}
        rows={paybackRows}
      />
      <P className="mt-6 max-w-4xl">
        For context on the upside, <Ext href={LINKS.shopify}>Shopify reports that shoppers who viewed a product as a 3D model were 44% more likely to add it to cart in a Rebecca Minkoff case study</Ext>. That figure is vendor reported and its method is not published, so we treat it as a ceiling, not a forecast. Your own A/B test will tell you more than any case study.
      </P>
      <Delivers label="The Rule We Use With Clients">
        If WebGL can reach your quality bar, it wins on total cost almost every time. If it cannot, price the streaming plan by your real peak concurrency and session length, not by a headline monthly fee.
      </Delivers>
    </Section>

    {/* 05 */}
    <Section>
      <Split
        n="05"
        pill="Pilot"
        title="How to Scope a Fixed-Milestone Pilot Before You Commit"
        intro="A pilot turns a large, uncertain quote into a short, gated one. You pay for a defined slice, you check it against agreed numbers, and you decide whether to continue."
        frame={<Frame src={pilotImg} cap="A pilot covers one product family and 10 to 20 variants before the full catalog is quoted" alt="Bean Trailer 3D configurator showing option tiles and a live total cost" />}
      >
        <P className="max-w-4xl">
          For the pilot we recommend one product family and 10 to 20 variants. Full builds we scope at 10 to 26 weeks for WebGL and 20 to 36 weeks for Unreal Engine 5 streaming.
        </P>
      </Split>
      <DataTable
        title="Pilot milestones"
        cols={[
          { key: 'milestone', label: 'Milestone', span: 3 },
          { key: 'timing', label: 'Timing', span: 2 },
          { key: 'deliverable', label: 'Deliverable', span: 4 },
          { key: 'gate', label: 'Gate to continue', span: 3, strong: true },
        ]}
        rows={pilotRows}
      />
      <div className="mt-8">
        <H4>What to write into the agreement</H4>
        <UL items={[
          'Numeric acceptance targets agreed before work starts, for example load time, frame rate on named devices, and stream latency for streaming builds.',
          'Payment released at each gate, so an early exit costs only the milestones you completed.',
          'Source code, 3D assets, and hosting accounts in your name from day one, so you can take the work to another team after any milestone.',
          'A written comparison at milestone 2 of what the same slice would cost to run on WebGL and on streaming.',
        ]} />
      </div>
    </Section>

    <FaqBlock items={PRICING_GUIDE_FAQ} />
    <RelatedLinks links={RELATED} />
  </ArticleShell>
);

export default ConfiguratorPricingGuideArticle;
