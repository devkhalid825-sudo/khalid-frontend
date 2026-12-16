'use client';

import React from 'react';
import ArticleShell from './ArticleShell';
import { Ext, Int, Frame, Delivers, H4, P, UL, EntryHead, DataTable, Split, Section, RelatedLinks, FaqBlock } from './articleKit';
import { getImgSrc } from '../../utils/api';
import { CAD_WEBGL_2027_FAQ } from '../../data/cadToWebgl2027Faq';

import _heroImg from '../../assets/About-page/golf-2.webp';
import _pipelineImg from '../../assets/About-page/bean-5.webp';
import _compressImg from '../../assets/ElipseImages/projects/Streeing-1.webp';
import _streamImg from '../../assets/About-page/golf-3.webp';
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

const retopoRows = [
  { k: 'Best for', a: 'Hidden, secondary, and small repeated parts', m: 'Visible shells, curved panels, logos, wheels' },
  { k: 'Speed', a: 'Minutes per assembly', m: 'Hours per hero part' },
  { k: 'Main risk', a: 'Collapsed edges, broken holes, noisy shading', m: 'Cost if used on parts that do not need it' },
  { k: 'Our rule', a: 'Default for everything that is not a hero part', m: 'Only where a buyer will look closely' },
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
    <code className="font-mono">{children}</code>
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
    meta="Reading time: 10 minutes · Category: WebGL Engineering, 3D Configurators"
    heroImg={heroImg}
    heroAlt="Browser-based 3D golf cart configurator with exterior paint options, built by Elipse Studio"
    marquee={['CAD TO WEBGL', '✦', 'RETOPOLOGY AND BAKING', '✦', 'DRACO VS MESHOPT', '✦', 'KTX2 TEXTURES', '✦', 'LOD STREAMING', '✦']}
    tldrLabel="TL;DR"
    tldr="A raw 500MB STEP assembly cannot run in a browser. It is exact NURBS geometry in thousands of separate bodies, and a phone needs a few hundred thousand triangles and a few hundred draw calls at most."
    tldrExtra={
      <UL items={[
        'Our pipeline: heal and tessellate the CAD, remove hidden internals, decimate secondary parts, retopologize hero parts by hand, bake normal and ambient occlusion maps, then compress.',
        'For most configurators we default to Meshopt for geometry and KTX2 for textures, and we test Draco when download size is the only constraint.',
        'We stream in tiers so the hero shell appears first and options load on demand.',
        'If a fully optimized model still needs well over 2 million visible triangles, or the brand needs ray-traced fidelity, we move the project to Unreal Engine 5 Pixel Streaming.',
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
    <Section>
      <div className="max-w-4xl">
        <P className="mb-3">
          Every few weeks a manufacturer sends us the same thing: a SolidWorks or STEP assembly of 300 to 600 MB with a note that says, &quot;Can this go on our website?&quot; The honest answer is yes, but not as it arrived. The file that engineers use to build a machine and the file a buyer needs to configure it share a name and almost nothing else.
        </P>
        <P>
          This guide shows how we close that gap at Elipse Studio. We cover why raw CAD fails, the retopology and bake pipeline we use, how we choose between Draco, Meshopt and KTX2, how we stream in levels, and the budgets and QA checks we hold every project to.
        </P>
      </div>
    </Section>

    {/* 01 */}
    <Section>
      <EntryHead n="01" pill="Raw CAD" title="Why Raw CAD Fails on the Web">
        <P className="mb-3 max-w-4xl">
          CAD systems store parts as boundary representations built from NURBS surfaces. A NURBS patch is a mathematical description of a curved surface, so it is exact at any zoom. GPUs do not draw NURBS. They draw triangles, so every surface has to be tessellated: converted into a mesh whose triangle count depends on a tolerance setting.
        </P>
        <P className="max-w-4xl">
          Engineering exports use tight tolerances, because the goal was accuracy. Tight tolerance on a threaded fastener, a cast housing, or a hose fitting produces triangle counts that make sense for manufacturing and none for a product page.
        </P>
      </EntryHead>
      <DataTable
        title="CAD file vs browser"
        cols={[
          { key: 'h', label: 'What the CAD file holds', span: 4 },
          { key: 'n', label: 'What the browser needs', span: 3, strong: true },
          { key: 'w', label: 'What goes wrong if you skip the work', span: 5 },
        ]}
        rows={failRows}
      />
      <H4 className="mt-8">Draw call explosion</H4>
      <P className="mb-6 max-w-4xl">
        A draw call is a request from the CPU to the GPU to render one mesh with one material. An assembly with 8,000 bodies can produce 8,000 draw calls per frame. Desktop GPUs absorb some of that, but a mid-range phone spends its entire frame budget on overhead before it shades a single pixel.
      </P>
      <H4>Why this hits conversion</H4>
      <P className="max-w-4xl">
        A configurator is a sales tool. When the first interactive frame takes too long, buyers on mobile leave before they have changed a single option. We have never seen a heavy first load help a configurator, and we treat load time as a conversion metric, not a technical detail.
      </P>
    </Section>

    {/* 02 */}
    <Section>
      <Split
        n="02"
        pill="Pipeline"
        title="Our Retopology and Bake Pipeline"
        intro="This is the sequence we follow on industrial assemblies. The order matters, because the earliest steps remove the most weight for the least visual cost."
        frame={<Frame src={pipelineImg} cap="The visible shell is what the buyer judges: a trailer configurator in the browser" alt="3D camper trailer model in a browser configurator" />}
      >
        <UL items={[
          'Import and heal. We import STEP, IGES or native SolidWorks files into a CAD-aware tool, repair gaps and flipped faces, and group parts by role: hero, secondary, hidden.',
          'Remove what nobody sees. Internal components, interior fasteners, and fully enclosed bodies go. This often removes more than half the geometry before any quality loss.',
          'Tessellate by part class. We use different tolerances for hero surfaces, secondary parts, and small hardware, instead of one global setting.',
          'Decimate automatically where it is safe. Fasteners, brackets, and rear or underside parts go through automated decimation with edge protection.',
          'Retopologize hero parts by hand. Visible shells, curved panels, and branded surfaces get clean quad-based topology that keeps the silhouette and holds shading.',
          'Bake the detail. We project the high-poly detail onto the low-poly model as normal maps, and add ambient occlusion and curvature maps for depth.',
          'Check against the CAD reference. We overlay the optimized model on the source at key views to confirm dimensions and silhouettes.',
        ]} />
      </Split>

      <H4>Automated decimation or manual retopology?</H4>
      <DataTable
        title="Decimation vs retopology"
        cols={[
          { key: 'k', label: 'Factor', span: 2 },
          { key: 'a', label: 'Automated decimation', span: 5 },
          { key: 'm', label: 'Manual hero retopology', span: 5 },
        ]}
        rows={retopoRows}
      />

      <Delivers label="The Rule That Keeps Mechanical Parts Crisp">
        A normal map can fake surface detail, but it cannot fake a silhouette. So we spend triangles on outlines, holes, and edges that define the shape, and we bake everything else into textures. Smoothing groups are split at hard edges so bevels do not turn into soft blobs.
      </Delivers>

      <H4 className="mt-8">A representative example</H4>
      <P className="max-w-4xl">
        The figures below show how the weight drops stage by stage on a typical heavy equipment assembly. They are illustrative, because every assembly is different.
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
        intro="Compression changes three costs, and they are not the same. Download payload decides how long the buyer waits on the network. GPU upload decides how long the model takes to appear after it downloads. CPU decode decides how hard the phone works to unpack the data, which affects battery and frame rate."
        frame={<Frame src={compressImg} cap="A steering wheel configurator: stock and custom options previewed side by side" alt="3D steering wheel configurator comparing a stock and a custom wheel" />}
      />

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
        PNG and JPEG are small to download but expand into full uncompressed pixels in GPU memory. KTX2 with Basis Universal stays compressed on the GPU after a quick transcode to the format the device supports, such as BC7, ASTC, or ETC2. That typically cuts texture memory by about 4 to 8 times, which is what keeps mobile browsers from running out of memory.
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
        Here is the kind of command sequence we run with glTF Transform, followed by the loader setup in Three.js. Your stack may differ, so use this as a starting point and test on your own assets.
      </P>
      <Code>{gltfCommands}</Code>
      <Code>{loaderCode}</Code>
      <P className="mb-6 max-w-4xl">
        Our default for a typical manufacturing configurator is Meshopt for geometry, ETC1S for color maps, and UASTC for normal maps. We switch to Draco when a single large static model has to travel over slow connections, and we always run the comparison on real files before we decide.
      </P>

      <H4>Official documentation</H4>
      <P className="mb-3 max-w-4xl">If your engineers want to verify the details, these are the primary sources:</P>
      <UL items={DOCS.map((d) => <Ext key={d.href} href={d.href}>{d.label}</Ext>)} />
    </Section>

    {/* 04 */}
    <Section>
      <Split
        n="04"
        pill="Streaming"
        title="LOD Streaming and Material Instancing"
        intro="Compression makes files smaller. Streaming changes what the buyer waits for. The goal is simple: the first thing a buyer sees should be the product, and everything else can arrive while they look at it."
        frame={<Frame src={streamImg} cap="Model and option choices in a golf cart configurator, the kind of content that can load on demand" alt="3D golf cart configurator with a model selection panel" />}
      />
      <DataTable
        title="Streaming tiers"
        cols={[
          { key: 't', label: 'Tier', span: 2 },
          { key: 'w', label: 'What loads', span: 5 },
          { key: 'g', label: 'Goal', span: 5, strong: true },
        ]}
        rows={tierRows}
      />
      <P className="mb-6 max-w-4xl">
        A WebGL canvas generally does not count as the largest contentful paint element, so the poster image carries LCP while the canvas boots behind it. We swap the poster out only after the first real frame renders, so the page never shows an empty box.
      </P>
      <H4>Level of detail</H4>
      <P className="mb-6 max-w-4xl">
        We build two or three LOD steps for hero parts and switch them by screen size, not by raw distance, so a large part far away and a small part nearby are treated sensibly. We add hysteresis to the switch so parts do not flicker at the boundary.
      </P>
      <H4>Material and mesh instancing</H4>
      <UL items={[
        'Repeated parts such as bolts, wheels, and vents use GPU instancing, so one mesh draws many times in a single call.',
        'Each finish is one PBR material. Color variants change material parameters or use glTF material variants, instead of duplicating meshes.',
        'Textures are shared and packed where possible, which cuts both memory and draw calls.',
        'We compile shaders for likely options while the browser is idle, so the first option click does not stall.',
        'Files use content-hashed names with long cache headers and Brotli transport, so repeat visits cost almost nothing.',
      ]} />
    </Section>

    {/* 05 */}
    <Section>
      <EntryHead n="05" pill="Budgets & QA" title="Benchmarks, QA Checklist, and When to Switch to UE5">
        <P className="max-w-4xl">
          These are starting points, not guarantees. We tune them per product, per audience, and per device mix, and we measure on real mid-range phones, not only on desktop.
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
      <H4 className="mt-8">QA checklist before launch</H4>
      <UL items={[
        'Compare optimized silhouettes against the CAD reference at six key camera angles.',
        'Test on at least one older mid-range Android phone and one recent iPhone, on throttled 4G.',
        'Check every variant for missing parts, z-fighting, and shading seams at hard edges.',
        'Confirm draw calls and triangle counts in the renderer stats for every option combination.',
        'Run Lighthouse on the page and confirm the poster is the LCP element.',
        'Check memory after switching through all options ten times, to catch leaks.',
        'Verify cache headers and Brotli on all model and texture files.',
      ]} />

      <H4 className="mt-8">When we recommend switching to UE5 Pixel Streaming</H4>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-10 items-start">
        <div>
          <P className="mb-3">
            WebGL is the right answer for most configurators, and it costs less to run. We recommend moving to Unreal Engine 5 Pixel Streaming when one or more of these is true after full optimization:
          </P>
          <UL items={[
            'The experience still needs well over 2 million visible triangles to look right.',
            'The brand requires real-time ray-traced reflections, Nanite-class detail, or complex lighting that WebGL cannot match.',
            'The product needs physics or simulation that is too heavy for a browser.',
            'The audience uses devices that cannot hold the mobile budget at the fidelity the brand demands.',
          ]} />
          <P className="mt-3">
            The trade-off is real. Streaming renders on a cloud GPU, so you pay for hosting per concurrent session and accept some network latency. We model those costs against your expected traffic before we recommend it, and we show you both options side by side.
          </P>
        </div>
        <Frame src={ue5Img} cap="A Volvo S90 Unreal Engine 5 configurator, an example of the fidelity Pixel Streaming serves" alt="Volvo S90 configurator rendered in Unreal Engine 5 with wheel options" />
      </div>
    </Section>

    {/* 06 */}
    <Section>
      <EntryHead n="06" pill="Next Step" title="Next Step: A CAD Feasibility Audit">
        <P className="mb-3 max-w-4xl">
          If you have a heavy assembly and want to know what it takes to run in a browser, the fastest route is a CAD feasibility audit. You send us a representative STEP, IGES, or SolidWorks assembly. We tell you what is realistic, which path fits (WebGL or UE5 Pixel Streaming), and what the budget and timeline look like.
        </P>
        <P className="max-w-4xl">
          Explore our <Int href="/us/services/3d-product-configurators">3D product configurator service and request a CAD feasibility audit</Int>. For the broader conversion overview, read our <Int href="/blog/cad-to-webgl-enterprise-3d-optimization-pipeline-2026">2026 guide to CAD to WebGL conversion for enterprise brands</Int>.
        </P>
      </EntryHead>
    </Section>

    <FaqBlock items={CAD_WEBGL_2027_FAQ} />
    <RelatedLinks links={RELATED} />
  </ArticleShell>
);

export default CadToWebglOptimization2027Article;
