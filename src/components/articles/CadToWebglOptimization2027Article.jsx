'use client';

import React from 'react';
import ArticleShell from './ArticleShell';
import { Ext, Int, Frame, Delivers, H4, P, UL, EntryHead, DataTable, Split, Section, RelatedLinks, FaqBlock } from './articleKit';
import { getImgSrc } from '../../utils/api';
import { CAD_WEBGL_2027_FAQ } from '../../data/cadToWebgl2027Faq';

import _heroImg from '../../assets/About-page/golf-2.webp';
import _pipelineImg from '../../assets/About-page/bean-5.webp';
import _compressImg from '../../assets/About-page/shark.webp';
import _rawCadImg from '../../assets/About-page/newkia.webp';
import _streamImg from '../../assets/About-page/marine.webp';
import _ue5Img from '../../assets/About-page/volvo-s90-ue5-paint.webp';

const heroImg = getImgSrc(_heroImg);
const pipelineImg = getImgSrc(_pipelineImg);
const compressImg = getImgSrc(_compressImg);
const streamImg = getImgSrc(_streamImg);
const ue5Img = getImgSrc(_ue5Img);

const failRows = [
  { h: 'Exact NURBS surfaces', n: 'A triangle mesh at a sensible tolerance', w: 'Tens of millions of triangles and a model that crashes mobile browsers' },
  { h: 'Thousands of separate bodies', n: 'A small number of merged meshes', w: 'Thousands of draw calls and a low frame rate' },
  { h: 'Every internal part: engine, wiring, brackets', n: 'Only what a buyer can see or open', w: 'Hundreds of MB spent on geometry nobody sees' },
  { h: 'Per-face colors and annotations', n: 'PBR materials with shared textures', w: 'Hundreds of materials and long shader compile stalls' },
  { h: 'Double precision coordinates', n: 'Quantized coordinates', w: 'Larger files and slower uploads' },
];

const stageRows = [
  { s: 'Source STEP assembly', t: 'Exact surfaces', z: '500 MB' },
  { s: 'Raw tessellation (tight tolerance)', t: 'About 30 million', z: 'About 700 MB as glTF' },
  { s: 'After hidden part removal', t: 'About 8 million', z: 'About 190 MB' },
  { s: 'After decimation and hero retopology', t: 'About 600,000', z: 'About 45 MB' },
  { s: 'After baking detail into maps', t: 'About 400,000', z: 'About 28 MB' },
  { s: 'After Meshopt and KTX2', t: 'About 400,000', z: 'About 9 MB' },
  { s: 'First visible shell (streamed first)', t: 'About 120,000', z: 'About 2.8 MB' },
];

const geometryRows = [
  { k: 'What it is', d: 'glTF extension for geometry compression', m: 'glTF extension for geometry compression with GPU-friendly vertex data' },
  { k: 'File size', d: 'Often slightly smaller on static meshes', m: 'Slightly larger, and it compresses well again under Brotli or gzip' },
  { k: 'Decode speed', d: 'Slower, CPU-bound, best run in a worker', m: 'Much faster, low overhead on phones' },
  { k: 'Decoder payload', d: 'Larger decoder download', m: 'Very small decoder' },
  { k: 'Animation and morph data', d: 'Not supported', m: 'Supported' },
  { k: 'Our default', d: 'Test it for single large static models on slow networks', m: 'Default for configurators with many parts and variants' },
];

const textureRows = [
  { m: 'ETC1S', b: 'Base color and roughness maps', t: 'Smallest files, lossy, can show banding on smooth gradients' },
  { m: 'UASTC', b: 'Normal maps and detail-critical textures', t: 'Higher quality, larger files, slower transcode' },
];

const tierRows = [
  { t: 'Tier 0', w: 'Poster image of the default configuration', g: 'Instant paint and a stable largest element for LCP' },
  { t: 'Tier 1', w: 'Hero shell, about 3 MB', g: 'First interactive frame' },
  { t: 'Tier 2', w: 'Default trims, wheels, and standard options', g: 'Complete default product' },
  { t: 'Tier 3', w: 'Interior, accessories, and alternate variants, on demand', g: 'Pay the download cost only when a buyer asks' },
  { t: 'Tier 4', w: 'Higher resolution textures, when the browser is idle', g: 'Close-up quality without blocking the first view' },
];

const budgetRows = [
  { k: 'First shell payload', m: 'About 3 MB or less', d: 'About 5 MB or less' },
  { k: 'Total streamed model', m: 'About 25 MB or less', d: 'About 40 MB or less' },
  { k: 'Visible triangles', m: '150,000 to 400,000', d: '500,000 to 1.5 million' },
  { k: 'Draw calls per frame', m: '100 or fewer', d: '300 or fewer' },
  { k: 'Texture memory on GPU', m: 'About 128 MB or less', d: 'About 512 MB or less' },
  { k: 'First Contentful Paint', m: '1.8 s or less on throttled 4G', d: '1.0 s or less' },
  { k: 'Largest Contentful Paint', m: '2.5 s or less on throttled 4G', d: '1.5 s or less' },
  { k: 'Frame rate', m: '30 fps floor, 60 fps goal', d: '60 fps' },
  { k: 'Option swap time', m: '500 ms or less', d: '250 ms or less' },
];

const gltfCommands = `gltf-transform dedup model.glb step1.glb
gltf-transform instance step1.glb step2.glb
gltf-transform etc1s step2.glb step3.glb
gltf-transform meshopt step3.glb model.web.glb`;

const loaderCode = `const loader = new GLTFLoader();
loader.setMeshoptDecoder(MeshoptDecoder);

const ktx2 = new KTX2Loader()
  .setTranscoderPath("/basis/")
  .detectSupport(renderer);
loader.setKTX2Loader(ktx2);`;

const Code = ({ children }) => (
  <pre className="w-full overflow-x-auto bg-[#0B0D14] text-zinc-100 text-[11px] sm:text-sm leading-relaxed p-4 sm:p-5 my-4">
    <code className="font-mono" style={{ color: '#E2E8F0', background: 'transparent' }}>{children}</code>
  </pre>
);

const DOCS = [
  { href: 'https://www.khronos.org/gltf/', label: 'Khronos glTF 2.0 overview and specification' },
  { href: 'https://github.com/KhronosGroup/glTF/tree/main/extensions/2.0/Vendor/EXT_meshopt_compression', label: 'EXT_meshopt_compression extension' },
  { href: 'https://github.com/KhronosGroup/glTF/tree/main/extensions/2.0/Khronos/KHR_draco_mesh_compression', label: 'KHR_draco_mesh_compression extension' },
  { href: 'https://github.com/zeux/meshoptimizer', label: 'meshoptimizer project' },
  { href: 'https://github.khronos.org/KTX-Specification/', label: 'KTX 2.0 specification' },
  { href: 'https://gltf-transform.dev/', label: 'glTF Transform documentation' },
];

const RELATED = [
  { href: '/blog/cad-to-webgl-enterprise-3d-optimization-pipeline-2026', label: 'CAD to WebGL Conversion for Enterprise Brands (2026 Overview)' },
  { href: '/blog/3d-product-configurator-pricing-webgl-vs-unreal-engine-5-2027', label: '3D Configurator Pricing: WebGL vs Unreal Engine 5' },
  { href: '/us/services/3d-product-configurators', label: '3D Product Configurators' },
  { href: '/portfolio', label: 'Browse Our Portfolio' },
  { href: '/contact', label: 'Contact Elipse Studio' },
];

const CadToWebglOptimization2027Article = () => (
  <ArticleShell
    trackId="cad-webgl-2027"
    titleAccent="CAD to WebGL Optimization in 2027:"
    titleRest="How We Shrink 500MB Industrial Files for Fast Browser Configurators"
    subtitle="Tessellation, retopology, compression, streaming and performance budgets"
    byline="By Bilal Lania · Elipse Studio · December 16, 2026"
    meta="Reading time: 7 minutes · Category: WebGL Engineering, 3D Configurators"
    heroImg={heroImg}
    heroAlt="Browser-based 3D golf cart configurator with exterior paint options, built by Elipse Studio"
    marquee={['CAD TO WEBGL', '✦', 'RETOPOLOGY AND BAKING', '✦', 'DRACO VS MESHOPT', '✦', 'KTX2 TEXTURES', '✦', 'LOD STREAMING', '✦']}
    tldrLabel="TL;DR"
    tldr="A raw 500MB STEP assembly cannot run in a browser. It is exact NURBS geometry in thousands of separate bodies, and a phone needs a few hundred thousand triangles and a few hundred draw calls at most."
    tldrExtra={
      <UL items={[
        'Heal and tessellate the CAD, remove hidden parts, simplify, bake detail into maps, then compress.',
        'We default to Meshopt and KTX2, and stream the hero shell first.',
        'Beyond about 2 million visible triangles, or for ray tracing, we move to UE5 Pixel Streaming.',
      ]} />
    }
    snapshotLabel="At a Glance · Mobile Starting Budgets"
    stats={[
      { v: '≤3 MB', l: 'First Shell', s: 'Streamed before options' },
      { v: '≤25 MB', l: 'Total Streamed', s: 'Full configurator' },
      { v: '150–400k', l: 'Visible Triangles', s: 'On mobile' },
      { v: '≤100', l: 'Draw Calls', s: 'Per frame' },
    ]}
    ctaTitle="Request a CAD Feasibility Audit"
    ctaBody="Send us a representative STEP, IGES, or SolidWorks assembly."
    ctaBody2="We tell you what is realistic, which path fits (WebGL or UE5 Pixel Streaming), and what the budget and timeline look like."
    footerLine="elipsestudio.com · CAD to WebGL Optimization & 3D Product Configurators"
  >
    {/* 01 */}
    <Section>
      <Split
        n="01"
        pill="Raw CAD"
        title="Why Raw CAD Fails on the Web"
        intro={<>Manufacturers often send us a 300 to 600 MB SolidWorks or STEP assembly and ask, &quot;Can this go on our website?&quot; Yes, but not as it arrived. Here is how we get it there.</>}
        frame={<Frame src={getImgSrc(_rawCadImg)} cap="The goal: a product a buyer can open and configure in the browser" alt="Kia Sportage interactive 3D configurator running in a web browser" />}
      >
        <P className="mb-4">
          CAD files store exact NURBS surfaces, but GPUs draw triangles. Engineering exports use tight tolerances, so one assembly can turn into millions of triangles that a product page never needs.
        </P>
        <P>
          Draw calls matter too: 8,000 bodies can mean 8,000 draw calls per frame, which a mid-range phone cannot absorb. A slow first load loses buyers before they change a single option.
        </P>
      </Split>
      <DataTable
        title="CAD file vs browser"
        cols={[
          { key: 'h', label: 'What the CAD file holds', span: 4 },
          { key: 'n', label: 'What the browser needs', span: 3, strong: true },
          { key: 'w', label: 'What goes wrong if you skip the work', span: 5 },
        ]}
        rows={failRows}
      />
    </Section>

    {/* 02 */}
    <Section>
      <Split
        n="02"
        pill="Pipeline"
        title="Our Retopology and Bake Pipeline"
        intro="The order matters: the earliest steps remove the most weight for the least visual cost."
        frame={<Frame src={pipelineImg} cap="The visible shell is what the buyer judges: a trailer configurator in the browser" alt="3D camper trailer model in a browser configurator" />}
      >
        <UL items={[
          'Import and heal the STEP, IGES or SolidWorks files.',
          'Remove internal and fully enclosed parts, often more than half the geometry.',
          'Tessellate with a different tolerance for each part class.',
          'Decimate fasteners, brackets and underside parts automatically.',
          'Retopologize visible hero parts by hand.',
          'Bake normal and ambient occlusion maps.',
          'Check silhouettes and dimensions against the CAD.',
        ]} />
      </Split>

      <Delivers label="The Rule That Keeps Mechanical Parts Crisp">
        A normal map can fake surface detail, but it cannot fake a silhouette. So we spend triangles on outlines, holes, and edges that define the shape, and we bake everything else into textures.
      </Delivers>

      <H4 className="mt-8">A representative example</H4>
      <P className="max-w-4xl">
        Illustrative figures for a heavy equipment assembly; every project differs.
      </P>
      <DataTable
        title="Weight by stage (illustrative)"
        cols={[
          { key: 's', label: 'Stage', span: 6 },
          { key: 't', label: 'Triangles', span: 3 },
          { key: 'z', label: 'Approx. size', span: 3, strong: true },
        ]}
        rows={stageRows}
      />
    </Section>

    {/* 03 */}
    <Section>
      <Split
        n="03"
        pill="Compression"
        title="Compression Standards: Draco vs Meshopt and KTX2"
        intro="Compression affects three things: download time, GPU upload time, and how hard the phone works to decode the data."
        frame={<Frame src={compressImg} cap="A BYD Shark 6 configurator: colour, accessory and price options in a side panel" alt="BYD Shark 6 3D vehicle configurator with colour and accessory options" />}
      >
        <P>
          Our default for a typical manufacturing configurator is Meshopt for geometry, ETC1S for color maps, and UASTC for normal maps. We switch to Draco when a single large static model has to travel over slow connections, and we always run the comparison on real files before we decide.
        </P>
      </Split>

      <H4>Geometry: Draco vs Meshopt</H4>
      <DataTable
        title="Draco vs Meshopt"
        cols={[
          { key: 'k', label: 'Factor', span: 2 },
          { key: 'd', label: 'Draco', span: 5 },
          { key: 'm', label: 'Meshopt', span: 5 },
        ]}
        rows={geometryRows}
      />

      <H4 className="mt-8">Textures: KTX2 with Basis Universal</H4>
      <P className="max-w-4xl">
        PNG and JPEG are small to download but expand into full uncompressed pixels in GPU memory. KTX2 with Basis Universal stays compressed on the GPU after a quick transcode to the format the device supports, such as BC7, ASTC, or ETC2. That typically cuts texture memory by about 4 to 8 times.
      </P>
      <DataTable
        title="KTX2 modes"
        cols={[
          { key: 'm', label: 'Mode', span: 2 },
          { key: 'b', label: 'Best for', span: 4 },
          { key: 't', label: 'Trade-off', span: 6 },
        ]}
        rows={textureRows}
      />

      <P className="mt-6 max-w-4xl">
        A starting point with glTF Transform and Three.js; test it on your own assets.
      </P>
      <Code>{gltfCommands}</Code>
      <Code>{loaderCode}</Code>

      <H4>Official documentation</H4>
      <UL items={DOCS.map((d) => <Ext key={d.href} href={d.href}>{d.label}</Ext>)} />
    </Section>

    {/* 04 */}
    <Section>
      <Split
        n="04"
        pill="Streaming"
        title="LOD Streaming and Material Instancing"
        intro="The buyer should see the product first. Everything else can arrive while they look at it."
        frame={<Frame src={streamImg} cap="The entry screen of a boat configurator: show the product first, load the 3D options on demand" alt="Pursuit 288 boat on the water with a View Configurator button" />}
      >
        <P className="mb-4">
          A poster image carries LCP, because a WebGL canvas generally does not count. We swap it out after the first real frame.
        </P>
        <UL items={[
          'Two or three LOD steps for hero parts, switched by screen size.',
          'GPU instancing for repeated parts such as bolts, wheels and vents.',
          'One PBR material per finish, with shared textures.',
          'Content-hashed files with long cache headers and Brotli.',
        ]} />
      </Split>
      <DataTable
        title="Streaming tiers"
        cols={[
          { key: 't', label: 'Tier', span: 2 },
          { key: 'w', label: 'What loads', span: 5 },
          { key: 'g', label: 'Goal', span: 5, strong: true },
        ]}
        rows={tierRows}
      />
    </Section>

    {/* 05 */}
    <Section>
      <EntryHead n="05" pill="Budgets & QA" title="Benchmarks, QA Checklist, and When to Switch to UE5">
        <P className="max-w-4xl">
          Starting points, not guarantees. We measure on real mid-range phones.
        </P>
      </EntryHead>
      <H4>Starting budgets we hold projects to</H4>
      <DataTable
        title="Performance budgets"
        cols={[
          { key: 'k', label: 'Metric', span: 4 },
          { key: 'm', label: 'Mobile target', span: 4, strong: true },
          { key: 'd', label: 'Desktop target', span: 4 },
        ]}
        rows={budgetRows}
      />
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-10 items-start mt-8">
        <div>
      <H4>QA checklist before launch</H4>
      <UL items={[
        'Compare silhouettes with the CAD at key camera angles.',
        'Test a mid-range Android and a recent iPhone on throttled 4G.',
        'Check every variant for missing parts, z-fighting and shading seams.',
        'Check draw calls, memory leaks, LCP and cache headers.',
      ]} />

      <H4 className="mt-8">When we recommend switching to UE5 Pixel Streaming</H4>
          <P className="mb-3">
            WebGL suits most configurators and costs less to run. We move to UE5 Pixel Streaming when, after full optimization:
          </P>
          <UL items={[
            'The model still needs well over 2 million visible triangles.',
            'The brand needs real-time ray tracing or Nanite-class detail.',
            'Physics or simulation is too heavy for a browser.',
            'Target devices cannot hold the mobile budget.',
          ]} />
          <P className="mt-3">
            The trade-off is cloud GPU cost per concurrent session and some network latency.
          </P>
        </div>
        <Frame src={ue5Img} cap="Volvo S90 internal UE5 benchmark, an example of the fidelity Pixel Streaming serves" alt="Volvo S90 configurator rendered in Unreal Engine 5 with wheel options" />
      </div>
    </Section>

    <Section>
      <P className="max-w-4xl">
        Explore our <Int href="/us/services/3d-product-configurators">3D product configurator service and request a CAD feasibility audit</Int>. For the broader view, read our <Int href="/blog/cad-to-webgl-enterprise-3d-optimization-pipeline-2026">2026 guide to CAD to WebGL conversion</Int>. Before you send files or issue an RFP, work through our <Int href="/blog/cad-to-3d-configurator-prep-guide">CAD to configurator prep guide</Int>.
      </P>
    </Section>

    <FaqBlock items={CAD_WEBGL_2027_FAQ} />
    <RelatedLinks links={RELATED} />
  </ArticleShell>
);

export default CadToWebglOptimization2027Article;
