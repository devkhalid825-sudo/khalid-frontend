'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { FiCopy, FiCheck, FiArrowRight, FiZap, FiLayers, FiMonitor } from 'react-icons/fi';
import Header from '../layouts/Header';
import Footer from '../layouts/Footer';
import { getImgSrc } from '../../utils/api';

// Placeholder visuals from existing Elipse Studio assets (each used once). Swap for final art when ready.
import _heroImg from '../../assets/About-page/tim-barth.webp';
import _siteImg from '../../assets/About-page/villas.webp';
import _heroBuildingImg from '../../assets/About-page/modern-villas.webp';
import _interiorImg from '../../assets/About-page/nevegan-hd.webp';
import _deliveryImg from '../../assets/About-page/virtual-tour.webp';
import _scopeImg from '../../assets/About-page/penthouse.webp';

const heroImg = getImgSrc(_heroImg);
const siteImg = getImgSrc(_siteImg);
const heroBuildingImg = getImgSrc(_heroBuildingImg);
const interiorImg = getImgSrc(_interiorImg);
const deliveryImg = getImgSrc(_deliveryImg);
const scopeImg = getImgSrc(_scopeImg);

const CALENDLY_URL = 'https://calendly.com/bilal-lania-elipsestudio/15-mins-meeting';

const LINKS = {
  nerfstudio: 'https://docs.nerf.studio',
  realityCapture: 'https://www.realityscan.com',
  realityCapturePricing: 'https://www.realityscan.com/license',
  awsPricing: 'https://aws.amazon.com/ec2/pricing/on-demand/',
  pixelStreaming: 'https://docs.unrealengine.com/5.0/en-US/pixel-streaming-in-unreal-engine/',
};

const Ext = ({ href, children }) => (
  <a href={href} target="_blank" rel="noopener noreferrer" className="underline font-semibold text-zinc-900 hover:text-[#2563EB]">
    {children}
  </a>
);

const Int = ({ href, children }) => (
  <Link href={href} className="underline font-semibold text-zinc-900 hover:text-[#2563EB]">
    {children}
  </Link>
);

const Frame = ({ src, cap, alt }) => (
  <div className="flex flex-col gap-2.5 w-full">
    <figure className="relative aspect-video overflow-hidden rounded-2xl bg-zinc-100 border border-zinc-200 shadow-sm w-full group">
      <img
        alt={alt || cap || 'Site twin and 3D visualization by Elipse Studio'}
        src={src}
        loading="lazy"
        decoding="async"
        className="w-full h-full object-cover"
      />
    </figure>
    {cap && <p className="font-serif italic text-xs sm:text-sm text-zinc-500 text-center sm:text-left">{cap}</p>}
  </div>
);

const EntryNumber = ({ n }) => (
  <div className="font-serif font-extrabold text-4xl sm:text-5xl md:text-6xl leading-none [color:transparent] [-webkit-text-stroke:1.5px_rgba(23,30,66,0.35)] select-none mb-3">
    {n}
  </div>
);

const Check = ({ title, children }) => (
  <div className="flex items-start gap-2.5">
    <span className="text-zinc-900 font-bold">✓</span>
    <span className="text-zinc-700">
      {title && <strong>{title}: </strong>}
      {children}
    </span>
  </div>
);

const Delivers = ({ label = 'The Elipse Approach', children }) => (
  <div className="rounded-none p-5 sm:p-6 shadow-sm mt-5" style={{ backgroundColor: '#0B0D14', border: '1px solid #0B0D14' }}>
    <div
      className="flex items-center gap-2.5 font-bold font-sans text-xs sm:text-sm uppercase tracking-wider mb-2.5"
      style={{ color: '#FFFFFF' }}
    >
      <FiZap className="text-sm sm:text-base shrink-0" style={{ color: '#60A5FA' }} />
      <span style={{ color: '#FFFFFF' }}>{label}</span>
    </div>
    <p className="text-xs sm:text-sm md:text-base leading-relaxed font-sans" style={{ color: '#E2E8F0' }}>
      {children}
    </p>
  </div>
);

const Pill = ({ children }) => (
  <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-bold tracking-widest uppercase bg-zinc-100 text-zinc-900 border border-zinc-300 mb-2">
    {children}
  </div>
);

const Stat = ({ v, l, s }) => (
  <div className="bg-white border border-zinc-300 rounded-none p-4 text-center shadow-sm flex flex-col items-center justify-center">
    <div className="text-2xl sm:text-3xl font-extrabold text-zinc-900">{v}</div>
    <p className="text-[11px] sm:text-xs uppercase font-bold text-zinc-700 mt-1">{l}</p>
    {s && <p className="text-[10px] sm:text-[11px] text-zinc-500 mt-1">{s}</p>}
  </div>
);

const H4 = ({ children }) => <h4 className="font-bold text-sm sm:text-base text-zinc-900 mb-3">{children}</h4>;
const P = ({ children, className = '' }) => (
  <p className={`text-zinc-600 font-sans text-xs sm:text-sm md:text-base leading-relaxed ${className}`}>{children}</p>
);

const EntryHead = ({ n, pill, title, children }) => (
  <div className="mb-6">
    <EntryNumber n={n} />
    <Pill>{pill}</Pill>
    <h3 className="font-serif font-medium text-xl sm:text-2xl md:text-3xl text-zinc-900 leading-tight mb-3">{title}</h3>
    {children}
  </div>
);

const spanClass = {
  1: 'col-span-1', 2: 'col-span-2', 3: 'col-span-3', 4: 'col-span-4', 5: 'col-span-5', 6: 'col-span-6',
  7: 'col-span-7', 8: 'col-span-8', 9: 'col-span-9', 10: 'col-span-10', 11: 'col-span-11', 12: 'col-span-12',
};
const mdSpanClass = {
  1: 'md:col-span-1', 2: 'md:col-span-2', 3: 'md:col-span-3', 4: 'md:col-span-4', 5: 'md:col-span-5', 6: 'md:col-span-6',
  7: 'md:col-span-7', 8: 'md:col-span-8', 9: 'md:col-span-9', 10: 'md:col-span-10', 11: 'md:col-span-11', 12: 'md:col-span-12',
};

/** cols: [{ key, label, span, strong? }] — spans must sum to 12. */
const DataTable = ({ icon: Icon, title, cols, rows }) => (
  <div className="w-full rounded-none overflow-hidden border border-zinc-300 bg-white shadow-sm">
    <div
      className="hidden md:grid grid-cols-12 gap-x-4 px-5 py-4 items-center text-xs font-mono font-bold uppercase tracking-wider"
      style={{ backgroundColor: '#0B0D14', borderBottom: '1px solid #1E293B' }}
    >
      {cols.map((c, i) => (
        <div key={c.key} className={spanClass[c.span]} style={{ color: i === 0 || c.strong ? '#FFFFFF' : '#CBD5E1' }}>
          {c.label}
        </div>
      ))}
    </div>
    <div
      className="md:hidden px-4 py-3 text-[11px] font-mono font-bold uppercase tracking-wider flex items-center gap-2"
      style={{ backgroundColor: '#0B0D14', color: '#FFFFFF' }}
    >
      {Icon && <Icon className="w-4 h-4 shrink-0" style={{ color: '#60A5FA' }} />}
      <span style={{ color: '#FFFFFF' }}>{title}</span>
    </div>
    <div className="divide-y divide-zinc-200 font-sans text-xs sm:text-sm">
      {rows.map((row) => (
        <div key={row[cols[0].key]} className="grid grid-cols-1 md:grid-cols-12 gap-y-1.5 md:gap-x-4 px-5 py-4 items-start md:items-center hover:bg-zinc-50/80 transition-colors">
          {cols.map((c, i) => (
            <div
              key={c.key}
              className={`${mdSpanClass[c.span]} leading-relaxed ${i === 0 ? 'font-bold text-zinc-900 text-sm' : c.strong ? 'font-semibold text-zinc-900' : 'text-zinc-600'}`}
            >
              {i > 0 && <span className="md:hidden font-semibold text-zinc-500">{c.label}: </span>}
              {row[c.key]}
            </div>
          ))}
        </div>
      ))}
    </div>
  </div>
);

const failureCards = [
  {
    name: 'Moving Objects: Cranes, Vehicles and Site Workers',
    body: 'Gaussian Splatting assumes a static scene: a point at one position in frame 1 should sit at the same position in frame 100. On an active site that assumption breaks constantly. Tower cranes rotate and luff, excavators and concrete pumps move between shots, workers cross the frame and HGVs come and go through the gates.',
    result: 'Result: floaters, Gaussian primitives that cannot be placed consistently because the object was somewhere different in every frame. Cloud tools try to mask movers automatically, but on a busy site the masking is imperfect and ghostly smears survive into the final scene. Not acceptable in a render for investors or a planning authority.',
  },
  {
    name: 'Close Neighboring Buildings: Insufficient Overlap',
    body: 'Each Gaussian needs dense multi-view overlap to be placed accurately. A standard orbital flight works on a generous plot with clear sightlines. On a tight urban site with neighbors two to four meters away on two or three sides, the drone physically cannot fly the angles needed to capture those elevations and the gap between buildings.',
    result: 'Result: neighboring buildings come out partially reconstructed or collapsed, and the boundary with the subject building is poorly defined. If accurate site boundaries and neighboring massing are a submission requirement, a half-built neighbor cannot be edited out of the splat afterwards.',
  },
  {
    name: 'Foliage, Soft Landscaping and Large-Area Glazing',
    body: 'Planar surfaces such as walls, roads and paving reconstruct cleanly. Foliage does not: it is semi-transparent, moves in wind and shows a different silhouette in every frame, so each leaf contributes a Gaussian that conflicts with every other frame. Glazing reflects the environment differently as the drone moves, which the algorithm reads as inconsistent geometry.',
    result: 'Result: dense planting turns into volumetric fog, curtain walls collapse to a flat plane or pick up artifacts, and interior views through glazing are typically not reconstructed at all. For a residential scheme where landscaping is a selling point, that is a serious limitation.',
  },
];

const comparisonRows = [
  { factor: 'Turnaround time', cloud: '1 to 4 hours', local: '4 to 24 hours', hybrid: '2 to 6 weeks' },
  { factor: 'Active site handling', cloud: 'Poor (floaters)', local: 'Moderate (manual masks)', hybrid: 'Full control' },
  { factor: 'Tight urban sites', cloud: 'Poor (overlap gaps)', local: 'Improved with SfM prep', hybrid: 'Full control' },
  { factor: 'Foliage / landscaping', cloud: 'Blurry artifacts', local: 'Partial improvement', hybrid: 'Design-intent planting' },
  { factor: 'Glazing / interiors', cloud: 'No interior depth', local: 'No interior depth', hybrid: 'Full interior views' },
  { factor: 'Environmental context', cloud: 'Authentic', local: 'Authentic', hybrid: 'Real drone + modeled' },
  { factor: 'Hero building fidelity', cloud: 'Medium', local: 'Medium to high', hybrid: 'Highest' },
  { factor: 'Stakeholder delivery', cloud: 'Web splat viewer only', local: 'Web splat or export', hybrid: 'VR, Pixel Streaming, desktop' },
];

const localTrainingSteps = [
  ['Manual masking', 'Dynamic objects masked frame by frame instead of trusting automatic segmentation.'],
  ['SfM point-cloud cleanup', 'Structure-from-motion errors fixed before splatting begins, so bad poses never get baked in.'],
  ['Selective densification', 'Extra Gaussians added where overlap is sparse, such as the gap between buildings.'],
  ['Multiple quality runs', 'Several training runs at different quality levels to balance fidelity against scene size.'],
];

const dronePasses = [
  { channel: 'Low Pass', tag: '10 to 15 m', flow: 'Street-level context: frontage, neighboring buildings at pedestrian and approach angles, public-realm materials.' },
  { channel: 'High Pass', tag: '60 to 80 m', flow: 'Massing and roofscape: the relationship of the scheme to the surrounding block.' },
  { channel: 'Nadir Pass', tag: 'Straight down', flow: 'Site footprint and surrounding block structure for accurate placement against survey data.' },
  { channel: 'Ground 360 HDRI', tag: 'Site entrance', flow: 'A 360-degree sphere from ground level that becomes the sky and ambient light source in the UE5 scene.' },
];

const deliveryCards = [
  {
    name: 'Desktop Review',
    body: 'A standalone UE5 executable that runs on a standard Windows laptop with a discrete GPU (GTX 1660-class or above) at 1440p with Lumen active. Typically 2 to 4 GB, delivered as a compressed archive over a secure link. It includes a cinematic flythrough and a free-roam mode, and the client needs no UE5 install.',
  },
  {
    name: 'VR Headset',
    body: 'Meta Quest 3 standalone through OpenXR, with baked lighting on the static context and dynamic lighting reserved for the hero building and near-ground elements. PC VR for HTC Vive or Valve Index runs full Lumen at 90 Hz on an RTX 4080 or above, with teleport locomotion between floors.',
  },
  {
    name: 'Pixel Streaming',
    body: 'The scene runs on a cloud GPU (AWS g5.xlarge or g5.2xlarge) and streams WebRTC video to any browser with no plugin. The right route for planning submissions, investor roadshows and any review where stakeholders cannot attend in person.',
  },
];

const streamingCostRows = [
  { scenario: 'Planning committee review', load: '6 viewers, 2 hours', cost: '$12 to $18' },
  { scenario: 'Sales launch event', load: '20 concurrent streams, 4 hours', cost: '$80 to $120' },
];

const bloatSteps = [
  ['Texture atlasing', 'Many small material textures combined into large shared atlases to cut draw calls and total texture memory.'],
  ['Impostor actors', 'Context buildings beyond 200 m replaced with single-plane billboards that read correctly from any angle using captured normal and depth data.'],
  ['HLOD distance culling', 'The splat or mesh context environment is culled with UE5 Hierarchical Level of Detail so only what the camera needs is loaded.'],
];

const siteTypes = [
  {
    n: 'A',
    name: 'Open Greenfield Site, Pre-Construction',
    body: 'Cloud splatting is a reasonable start when there are no close neighbors, no active construction and clean sightlines, and the turnaround is fast. The catch is that it shows what exists today, not what will be built. For off-plan sales, a modeled UE5 environment at design intent will always sell harder than a captured image of an empty field.',
    rec: 'Hybrid. Cloud or local splat for context; UE5 modeling for hero buildings, interiors and landscaping at design intent.',
  },
  {
    n: 'B',
    name: 'Active Construction Site',
    body: 'This is where cloud splatting fails most visibly, and a capture taken today is out of date in four weeks. Instead of recapturing, we build the UE5 model once from the design documents and advance the modeled construction state at each review milestone.',
    rec: 'Full UE5 hybrid. One-time context capture during enabling works, when the site is cleanest; hero building with a progress-state system.',
  },
  {
    n: 'C',
    name: 'Tight Urban Site, Planning Stage',
    body: 'This is a technical submission, not a marketing piece. Neighbors must be represented correctly, shadow impact on adjacent properties must be calculable and the massing relationship with the streetscape must be clear.',
    rec: 'Hybrid with high-accuracy survey data. Local splat or RealityScan mesh for the streetscape; UE5 for the proposed building; UE5 sun-position tool for the shadow studies the authority specifies.',
  },
  {
    n: 'D',
    name: 'Completed Asset, Sales and Leasing',
    body: 'Here cloud splatting is most competitive: the site is static, the building is finished and the landscaping is planted. UE5 earns its place on interior walkthroughs, which a drone cannot capture, and on lighting conditions the capture day did not provide.',
    rec: 'Cloud or local splat for the exterior; UE5 for interior fit-out and time-of-day studies; Pixel Streaming for remote buyer and tenant engagement.',
  },
];

const budgetRows = [
  { item: 'Cloud-only splat capture and processing', range: '$500 to $2,000', note: 'Simple site; depends on size and number of passes' },
  { item: 'Local training, complex urban site', range: '$2,000 to $5,000', note: 'Capture and processing phase only' },
  { item: 'Hybrid UE5 engagement', range: 'From $12,000', note: 'Single mid-rise residential building: drone context, UE5 hero modeling, packaged desktop delivery' },
  { item: 'VR headset delivery', range: '+ $3,000 to $6,000', note: 'Depends on optimization requirements' },
  { item: 'Pixel Streaming deployment', range: '+ $2,000 to $4,000', note: 'Stream infrastructure setup, plus AWS instance cost per use' },
];

const faqs = [
  {
    q: 'When should I use one-click Gaussian Splatting vs a Hybrid UE5 site twin?',
    a: 'Use cloud Gaussian Splatting when a property is finished, static, and has clean sightlines. Choose a Hybrid UE5 twin when the site is under active construction, surrounded by tight urban neighbors, or still off-plan and needs design-intent landscaping and interiors.',
  },
  {
    q: 'How long does a Hybrid Unreal Engine 5 site twin take to build?',
    a: 'A typical hybrid engagement for a single mid-rise development takes 2 to 6 weeks, running drone context capture and Unreal Engine 5 hero modeling in parallel after the initial site survey.',
  },
  {
    q: 'What does AWS Pixel Streaming cost per viewer session?',
    a: 'On an AWS g5.xlarge instance (NVIDIA A10G, 24 GB VRAM), raw compute runs roughly $1.00 to $1.50 per hour per concurrent 1080p stream, meaning a 2-hour planning committee review for 6 viewers costs roughly $12 to $18 in raw cloud compute.',
  },
  {
    q: 'What is the typical starting budget for a Hybrid UE5 site twin?',
    a: 'Hybrid UE5 engagements typically start from $12,000 for a single mid-rise residential building (including drone context, UE5 hero modeling, and packaged desktop delivery), with optional VR headset (+$3,000 to $6,000) or Pixel Streaming (+$2,000 to $4,000) deployment.',
  },
];

const RELATED_LINKS = [
  { href: '/industries/real-estate', label: 'Real Estate 3D Visualization' },
  { href: '/services/architectural-visualization', label: 'Architectural Visualization' },
  { href: '/project/volvo-configurator', label: 'UE5 Pixel Streaming in Production' },
  { href: '/portfolio', label: 'Browse Our Portfolio' },
];

const GaussianSplattingSiteTwinsArticle = () => {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const handleCopyLink = () => {
    if (typeof window !== 'undefined') {
      navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const marqueeItems = [
    'GAUSSIAN SPLATTING', '✦', 'SITE TWINS', '✦', 'UE5 HYBRID WORKFLOW', '✦',
    'DRONE CAPTURE', '✦', 'REAL ESTATE 3D', '✦', 'PIXEL STREAMING', '✦',
  ];

  return (
    <div data-nav="light" className="hardcoded-article w-full min-h-screen overflow-x-hidden bg-white text-zinc-900 selection:bg-[#3558D4]/30 selection:text-white">
      <Header lightHero={true} hideThemeToggle={true} homeScroll={true} />

      <main className="px-3 sm:px-6 md:px-10 lg:px-14 xl:px-16 pt-14 sm:pt-16 md:pt-20 pb-12 sm:pb-20 bg-white">

        {/* ══════ HERO ══════ */}
        <section className="relative bg-white text-neutral-900 pt-0 pb-6 sm:pb-8 md:pt-1 md:pb-10 overflow-hidden mb-4 sm:mb-8">
          <div className="hidden lg:block absolute top-2 left-6 text-[#4169E1] text-3xl font-bold select-none pointer-events-none" aria-hidden="true">
            ✦
          </div>

          <div className="max-w-5xl mx-auto flex flex-col items-center text-center pt-8 md:pt-0">
            <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-[44px] font-bold tracking-tight text-neutral-900 max-w-4xl leading-[1.18] mb-3 sm:mb-4 px-3 sm:px-4 [text-wrap:balance]">
              <span style={{ color: '#4169E1' }}>Gaussian Splatting vs Traditional 3D Modeling</span> for Real Estate and Construction Site Twins
            </h1>

            <p className="text-base sm:text-lg md:text-xl font-semibold text-zinc-800 max-w-2xl mb-3 px-3 leading-snug">
              Where One-Click Splatting Breaks, and When a Hybrid UE5 Twin Wins: The 2027 Guide
            </p>

            <p className="text-[11px] sm:text-xs font-semibold tracking-widest uppercase text-neutral-500 mb-2 px-2">
              By Bilal Lania · Elipse Studio · December 4, 2026
            </p>
            <p className="text-[11px] sm:text-xs font-semibold tracking-widest uppercase text-neutral-500 mb-6 sm:mb-8 px-2">
              Reading time: 18 minutes · Markets: US, UK, Australia
            </p>

            <div className="w-full max-w-4xl lg:max-w-5xl mx-auto px-2 sm:px-4 mb-8 sm:mb-10 relative">
              <div className="absolute inset-0 max-w-3xl mx-auto bg-blue-100/60 rounded-full blur-3xl -z-10 pointer-events-none" />
              <div className="relative w-full aspect-video rounded-2xl sm:rounded-3xl overflow-hidden shadow-2xl border-2 sm:border-4 border-white bg-black z-10">
                <img
                  src={heroImg}
                  alt="Photorealistic modern kitchen interior rendered in real time for a hybrid site twin"
                  className="w-full h-full object-cover"
                  decoding="async"
                />
              </div>
            </div>

            <div
              className="mt-2 hidden sm:flex flex-row items-center gap-4 px-6 py-3 rounded-full shadow-xl"
              style={{ backgroundColor: '#0B0D14', color: '#FFFFFF' }}
            >
              <a
                data-track-id="article-calendly-gsplat-1"
                href={CALENDLY_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs sm:text-sm font-semibold underline transition-opacity hover:opacity-80"
                style={{ color: '#FFFFFF' }}
              >
                Book a Site Review Call ↗
              </a>
              <span className="hidden sm:block h-4 w-px" style={{ backgroundColor: '#334155' }} />
              <Link
                href="/industries/real-estate"
                className="text-xs sm:text-sm font-semibold underline transition-opacity hover:opacity-80"
                style={{ color: '#FFFFFF' }}
              >
                Real Estate 3D ↗
              </Link>
              <span className="hidden sm:block h-4 w-px" style={{ backgroundColor: '#334155' }} />
              <a
                href="#journal"
                className="text-xs sm:text-sm font-semibold underline transition-opacity hover:opacity-80 cursor-pointer"
                style={{ color: '#FFFFFF' }}
              >
                Read the Guide ↓
              </a>
            </div>

            <a
              data-track-id="article-calendly-gsplat-1-mobile"
              href={CALENDLY_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="sm:hidden inline-flex items-center justify-center gap-2 w-full max-w-xs px-5 py-3 rounded-full text-xs font-semibold shadow-lg"
              style={{ backgroundColor: '#0B0D14', color: '#FFFFFF' }}
            >
              Book a Site Review Call <FiArrowRight />
            </a>
          </div>
        </section>

        {/* ══════ MARQUEE ══════ */}
        <section
          className="my-6 sm:my-10 md:my-12 overflow-hidden border-y border-zinc-200 py-3 sm:py-4 -mx-3 sm:-mx-6 md:-mx-10 lg:-mx-14 xl:-mx-16"
          style={{ backgroundColor: '#0B0D14' }}
        >
          <div className="flex space-x-12 animate-marquee-custom whitespace-nowrap text-lg sm:text-xl md:text-2xl font-extrabold tracking-tight">
            {[...marqueeItems, ...marqueeItems].map((item, i) => (
              <span key={i} style={{ color: item === '✦' ? '#3B82F6' : '#FFFFFF' }}>{item}</span>
            ))}
          </div>
        </section>

        {/* ══════ INTRO ══════ */}
        <section className="py-6 sm:py-8 md:py-10">
          <div className="grid grid-cols-1 md:grid-cols-[1.1fr_0.9fr] gap-6 sm:gap-10 items-center">
            <div className="md:pt-2">
              <div className="italic text-[#2563EB] text-sm sm:text-base mb-2 font-serif">TL;DR</div>
              <p className="text-base sm:text-lg text-zinc-700 leading-relaxed font-sans mb-3">
                3D Gaussian Splatting has a great pitch: fly a drone over a site, upload the video, and get a photorealistic 3D twin in hours instead of weeks. On a clean, finished property with open space around it, it really does work.
              </p>
              <p className="text-xs sm:text-sm md:text-base text-zinc-600 leading-relaxed font-sans">
                The catch is that most real estate and construction sites are messy. Active sites have moving cranes, hoardings, unfinished structures, and tight neighboring buildings right next door, all of which break what one-click splatting needs. Here is where cloud splatting falls short, what local GPU training can fix, and when we recommend a hybrid setup: real drone footage for the surroundings paired with clean Unreal Engine 5 modeling for the actual building, landscaping, and interiors.
              </p>
            </div>
            <div className="bg-zinc-50 border border-zinc-300 p-3 sm:p-5 rounded-none relative shadow-sm">
              <p className="text-[10px] sm:text-xs uppercase font-bold tracking-wider text-zinc-500 mb-3">Scoping Snapshot · Site Twins</p>
              <div className="grid grid-cols-2 gap-3">
                <Stat v="1 to 4 hrs" l="Cloud Splatting" s="Fastest route, static sites only" />
                <Stat v="4 to 24 hrs" l="Local Training" s="Masks, SfM cleanup, densification" />
                <Stat v="2 to 6 wks" l="Hybrid UE5 Twin" s="Drone context + modeled hero" />
                <Stat v="From $12K" l="Hybrid Engagement" s="Single mid-rise, desktop delivery" />
              </div>
            </div>
          </div>
        </section>

        {/* ══════ JOURNAL ══════ */}
        <section id="journal" className="py-6 sm:py-8 md:py-12 border-t border-zinc-200">
          <div className="max-w-none space-y-0">

            {/* 01 */}
            <article className="py-10 sm:py-14 border-b border-zinc-200">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-10 items-start md:items-center mb-8">
                <div>
                  <EntryHead n="01" pill="Where It Falls Short" title="Where One-Click Cloud Gaussian Splatting Falls Short on Active Sites">
                    <P className="mb-4">
                      Upload a drone video, pay for cloud compute, and get a 3D scene back in a few hours. Tools like Luma AI and Polycam made that easy for anyone with a DJI drone. For a finished house on a clear day, the result is genuinely impressive.
                    </P>
                    <P className="mb-4">
                      Where it breaks down is on real development sites. Most of the briefs that hit our desk are active construction sites or tight urban plots, and those conditions trip up automated splatting fast.
                    </P>
                  </EntryHead>
                </div>
                <Frame
                  src={siteImg}
                  cap="Clean, static, finished sites suit splatting. Active development sites rarely do."
                  alt="Finished residential villas suited to drone capture and Gaussian Splatting"
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                {failureCards.map((c) => (
                  <div key={c.name} className="rounded-none bg-zinc-50 border border-zinc-300 p-5 sm:p-6 flex flex-col shadow-sm">
                    <div className="font-serif font-bold text-lg text-zinc-900 mb-3 pb-3 border-b border-zinc-300">{c.name}</div>
                    <P className="mb-4">{c.body}</P>
                    <P className="text-zinc-900 font-medium">{c.result}</P>
                  </div>
                ))}
              </div>

              <Delivers label="Capture Is Not the Same as Specification">
                A splat records what is physically on site on the day of the flight. A planning committee, an investor or an off-plan buyer needs to see what will be built, how it sits against its neighbors and how it looks once the cranes are gone. When the brief is about the future, a capture-only twin answers the wrong question.
              </Delivers>

            </article>

            {/* 02 */}
            <article className="py-10 sm:py-14 border-b border-zinc-200">
              <EntryHead n="02" pill="Three Approaches" title="Cloud Splatting vs High-Compute Local Training vs Hybrid UE5 Modeling">
                <P className="mb-4 max-w-4xl">
                  You do not have to pick between zero-effort cloud splatting and modeling an entire city block from scratch. There is a middle ground, and picking the right one comes down to what is actually happening on your site.
                </P>
              </EntryHead>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-8">
                <div className="rounded-none bg-zinc-50 border border-zinc-300 p-5 sm:p-6 shadow-sm">
                  <H4>One-Click Cloud Splatting</H4>
                  <P className="mb-3">
                    Luma AI, Polycam and similar services accept standard drone video and return a rendered scene within hours. Hardware cost is zero beyond the drone, and where the algorithm performs well it is a fast, cost-effective route to a photorealistic exterior.
                  </P>
                  <P>
                    The limits are those in section 01. Cloud tools also compress output aggressively to keep transfers small, which reduces close-range fidelity, and the result is usually a web-viewable splat that is not easily imported into a 3D application for editing or compositing.
                  </P>
                </div>
                <div className="rounded-none bg-zinc-50 border border-zinc-300 p-5 sm:p-6 shadow-sm">
                  <H4>High-Compute Local Training</H4>
                  <P className="mb-3">
                    Training on RTX 4090 or A6000-class workstations, using the original 3DGS research code, Nerfstudio&apos;s splatfacto or commercial tools such as Jawset PostShot, gives far more control than any cloud service.
                  </P>
                  <P>
                    A thorough run on a complex site takes four to eight hours of GPU time against thirty to sixty minutes in the cloud, and the operator must understand the SfM and splatting pipeline well enough to diagnose problems. For studios doing this regularly, it is a competitive differentiator.
                  </P>
                </div>
                <div className="rounded-none bg-zinc-50 border border-zinc-300 p-5 sm:p-6 shadow-sm">
                  <H4>Hybrid UE5 Modeling: The Elipse Approach</H4>
                  <P>
                    We capture the surrounding street with a drone and build the hero building inside Unreal Engine 5 from your drawings or BIM files. That is a deliberate quality choice, not a workaround. The drone gives you real neighborhood context and street textures, while UE5 gives you clean window lines, real interiors, and landscaping as it will look on handover day.
                  </P>
                </div>
              </div>

              <H4>What Local Training Can Recover</H4>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-2.5 text-xs sm:text-sm mb-8">
                {localTrainingSteps.map(([title, text]) => (
                  <Check key={title} title={title}>{text}</Check>
                ))}
              </div>

              <DataTable
                icon={FiLayers}
                title="Capture and Modeling Approach Comparison"
                cols={[
                  { key: 'factor', label: 'Factor', span: 3 },
                  { key: 'cloud', label: 'Cloud Splatting', span: 3 },
                  { key: 'local', label: 'Local Training', span: 3 },
                  { key: 'hybrid', label: 'Hybrid UE5 (Elipse)', span: 3, strong: true },
                ]}
                rows={comparisonRows}
              />

              <Delivers label="Rule of Thumb">
                If the site is static and the brief is &quot;show what is there&quot;, splat it. If the site is busy, tight or unfinished, or the brief is &quot;show what will be there&quot;, model the hero and use capture only for context.
              </Delivers>

              <P className="mt-5 max-w-3xl">
                Nerfstudio&apos;s splatfacto trainer is documented at <Ext href={LINKS.nerfstudio}>docs.nerf.studio</Ext>. It works with COLMAP SfM point clouds and supports custom masking through per-frame mask images.
              </P>
            </article>

            {/* 03 */}
            <article className="py-10 sm:py-14 border-b border-zinc-200">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-10 items-start md:items-center mb-8">
                <div>
                  <EntryHead n="03" pill="The Hybrid Pipeline" title="Combining Drone 360 Capture with Custom 3D Environments">
                    <P className="mb-4">
                      The two pipelines run in parallel after the initial site survey, which keeps total project time closer to the modeled timeline than to the sum of both. Because the hero building will be modeled, the drone&apos;s job is narrower and easier: capture the context accurately.
                    </P>
                  </EntryHead>
                </div>
                <Frame
                  src={heroBuildingImg}
                  cap="The hero building is modeled in UE5; the drone supplies authentic surroundings"
                  alt="Modeled contemporary villa as the hero building of a hybrid UE5 site twin"
                />
              </div>

              <H4>The Drone Capture Phase</H4>
              <P className="mb-5 max-w-4xl">
                We fly two altitudes plus a nadir pass. Total flight time for a typical urban development site is 20 to 40 minutes, and the ground-level HDRI sphere captured at the site entrance becomes the sky and ambient light source in the UE5 scene.
              </P>
              <div className="grid grid-cols-1 md:grid-cols-4 gap-5 mb-8">
                {dronePasses.map((item, idx) => (
                  <div
                    key={item.channel}
                    className="rounded-none bg-zinc-50 border border-zinc-300 p-5 sm:p-6 flex flex-col justify-between shadow-sm hover:border-zinc-500 transition-colors"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2 mb-3 pb-3 border-b border-zinc-300">
                        <span className="font-serif font-bold text-lg text-zinc-900">
                          {String(idx + 1).padStart(2, '0')} · {item.channel}
                        </span>
                      </div>
                      <span
                        className="inline-block px-2.5 py-1 mb-3 rounded-none font-mono text-[10px] font-bold uppercase tracking-wider"
                        style={{ backgroundColor: '#0B0D14', color: '#FFFFFF' }}
                      >
                        {item.tag}
                      </span>
                      <P>{item.flow}</P>
                    </div>
                  </div>
                ))}
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
                <div className="rounded-none bg-zinc-50 border border-zinc-300 p-5 sm:p-6 shadow-sm">
                  <H4>Processing the Context Environment</H4>
                  <P className="mb-3">
                    Depending on site conditions, the footage becomes a Gaussian splat or a photogrammetry mesh. Clean sightlines and static context favor a splat for visual quality and file size. Sites with significant capture challenges go through <Ext href={LINKS.realityCapture}>RealityScan</Ext> (formerly RealityCapture), which handles imperfect overlap and mixed lighting more robustly at the cost of a larger file.
                  </P>
                  <P>
                    The context is imported into UE5 as a background asset and streamed with World Partition at full detail within 100 m of the camera and progressively reduced beyond that, holding above 60 fps on a mid-range GPU. RealityScan is free below $1 million in annual revenue and licensed per seat above that: see <Ext href={LINKS.realityCapturePricing}>current licensing</Ext>.
                  </P>
                </div>
                <div className="rounded-none bg-zinc-50 border border-zinc-300 p-5 sm:p-6 shadow-sm">
                  <H4>Modeling the Hero Building</H4>
                  <P className="mb-3">
                    We model from the client&apos;s drawings (PDF or DWG), Revit BIM where available, or SketchUp massing at minimum. The shell and facade are built in Blender or 3ds Max and imported to UE5 as a Nanite static mesh.
                  </P>
                  <P>
                    Nanite streams only the triangles visible at the current distance, so brick detail, window reveals and balustrading can be modeled at full geometric detail without manual LOD work. The modeled building matches the photographic quality of the captured context, with no visible seam between the two.
                  </P>
                </div>
              </div>

              <Delivers label="Why the Composite Looks Physically Coherent">
                The captured context sits at real-world coordinates and the modeled building is placed and oriented to the site survey. Lumen handles global illumination, so shadows from the captured neighbors fall correctly on the modeled building and the reverse. Substrate gives multi-layer facade materials, such as weathered mortar and surface moss on brick, and thin translucent glass shaders respond to the HDRI sky light exactly as the captured elements do.
              </Delivers>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-10 items-start md:items-center mt-8">
                <div>
                  <H4>Landscaping and Soft Elements at Design Intent</H4>
                  <P className="mb-3">
                    A drone shows the site as it is: stripped topsoil, temporary access roads and hoardings. The hybrid model shows it as it will be, with the specified tree species at mature canopy size and the designed hard and soft landscape zones finished and planted.
                  </P>
                  <P>
                    We populate landscaping with UE5&apos;s PCG (Procedural Content Generation) framework. A linear park frontage with 40 trees and 2,000 m² of mixed planting beds is specified as a PCG graph rather than placed by hand, stays faithful to the landscape architect&apos;s planting plan and runs interactively in real time.
                  </P>
                </div>
                <Frame
                  src={interiorImg}
                  cap="Interiors and finishes are modeled, not captured: the part of the building no drone can reach"
                  alt="Modeled apartment interiors rendered in real time for a hybrid site twin"
                />
              </div>
            </article>

            {/* 04 */}
            <article className="py-10 sm:py-14 border-b border-zinc-200">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-10 items-start md:items-center mb-8">
                <div>
                  <EntryHead n="04" pill="Stakeholder Delivery" title="Delivering Smooth Walkthroughs to Stakeholders">
                    <P className="mb-4">
                      A 3D site twin only helps you close deals or pass planning if your stakeholders can actually open it without calling IT. Investors, planning committees, and sales reps are not 3D artists. You need something that opens in a browser meeting, runs smoothly in VR at a sales gallery, or launches cleanly from a secure desktop link.
                    </P>
                  </EntryHead>
                </div>
                <div className="md:order-first">
                  <Frame
                    src={deliveryImg}
                    cap="One UE5 scene, delivered to desktop, headset or browser depending on the audience"
                    alt="Interactive 3D virtual tour delivered to stakeholders"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                {deliveryCards.map((c) => (
                  <div key={c.name} className="rounded-none bg-zinc-50 border border-zinc-300 p-5 sm:p-6 flex flex-col shadow-sm">
                    <div className="font-serif font-bold text-lg text-zinc-900 mb-3 pb-3 border-b border-zinc-300">{c.name}</div>
                    <P>{c.body}</P>
                  </div>
                ))}
              </div>

              <div className="mt-8">
                <H4>Pixel Streaming Compute Cost</H4>
                <P className="mb-4 max-w-4xl">
                  On AWS g5.xlarge instances, streaming costs roughly $1.00 to $1.50 per hour per concurrent stream at 1080p with Lumen active. The g5.xlarge carries one NVIDIA A10G (24 GB VRAM) and is the minimum specification for 1080p Lumen streaming. These are raw instance costs; the Elipse deployment adds stream management, session authentication and a branded landing page. See <Ext href={LINKS.awsPricing}>AWS pricing</Ext> and Epic&apos;s <Ext href={LINKS.pixelStreaming}>Pixel Streaming documentation</Ext>.
                </P>
                <DataTable
                  icon={FiMonitor}
                  title="Streaming Cost Examples"
                  cols={[
                    { key: 'scenario', label: 'Scenario', span: 5 },
                    { key: 'load', label: 'Load', span: 4 },
                    { key: 'cost', label: 'Compute Cost', span: 3, strong: true },
                  ]}
                  rows={streamingCostRows}
                />
              </div>

              <div className="mt-8">
                <H4>Avoiding File Bloat in Hybrid Scenes</H4>
                <P className="mb-4 max-w-4xl">
                  The main source of bloat is the captured context: a raw photogrammetry mesh from a full site survey can exceed 10 GB before optimization. We manage it in three ways.
                </P>
                <div className="space-y-2.5 text-xs sm:text-sm mb-4">
                  {bloatSteps.map(([title, text]) => (
                    <Check key={title} title={title}>{text}</Check>
                  ))}
                </div>
              </div>

              <Delivers label="What Optimized Looks Like">
                A typical hybrid scene for a mid-size residential development packages at 800 MB to 1.5 GB (2 to 3 GB on disk with assets) and streams at 3 to 4 Mbps at 1080p in Pixel Streaming mode. That keeps desktop review and remote streaming practical without asking the client for a data-center connection.
              </Delivers>
            </article>

            {/* 05 */}
            <article className="py-10 sm:py-14 border-b border-zinc-200">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-10 items-start md:items-center mb-8">
                <div>
                  <EntryHead n="05" pill="Scoping" title="Scoping Your Site Twin: Choosing the Right Capture and Modeling Mix">
                    <P className="mb-4">
                      Almost every developer asks us the same question on our first call: which approach fits our site and budget? It comes down to four things: how tight the site is, where construction stands, who needs to view it, and when you go to market.
                    </P>
                  </EntryHead>
                </div>
                <Frame
                  src={scopeImg}
                  cap="The right mix depends on the site, the stage and what the deliverable has to do"
                  alt="Luxury penthouse interior used as a finished-asset marketing example"
                />
              </div>

              <H4>Site Type Decision Framework</H4>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-8">
                {siteTypes.map((s) => (
                  <div key={s.name} className="rounded-none bg-zinc-50 border border-zinc-300 p-5 sm:p-6 flex flex-col shadow-sm">
                    <div className="font-serif font-bold text-lg text-zinc-900 mb-3 pb-3 border-b border-zinc-300">
                      {s.n} · {s.name}
                    </div>
                    <P className="mb-4">{s.body}</P>
                    <P className="text-zinc-900 font-medium">Our recommendation: {s.rec}</P>
                  </div>
                ))}
              </div>

              <H4>Budget Guidance (Illustrative Scoping Guidance)</H4>
              <DataTable
                icon={FiLayers}
                title="Budgets (Illustrative Scoping Guidance)"
                cols={[
                  { key: 'item', label: 'Engagement', span: 4 },
                  { key: 'range', label: 'Range', span: 3, strong: true },
                  { key: 'note', label: 'Notes', span: 5 },
                ]}
                rows={budgetRows}
              />

              <Delivers label="The Commercial Case (Illustrative Scoping Example)">
                The hybrid approach closes fastest where the marketing period is six months or longer and the value per unit makes production cost a rounding error. A 60-unit scheme at $600,000 per unit has a gross development value of $36 million. A hybrid site twin at $20,000 is 0.055 percent of GDV, and few marketing media deliver the same level of buyer confidence at that cost.
              </Delivers>
            </article>

            {/* FAQ: text must match the FAQPage schema in the blog route */}
            <article className="py-10 sm:py-14 border-b border-zinc-200">
              <Pill>FAQ</Pill>
              <h3 className="font-serif font-medium text-xl sm:text-2xl md:text-3xl text-zinc-900 leading-tight mb-5">
                Frequently Asked Questions
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                {faqs.map((f) => (
                  <div key={f.q} className="rounded-none bg-zinc-50 border border-zinc-300 p-5 sm:p-6 shadow-sm">
                    <H4>{f.q}</H4>
                    <P>{f.a}</P>
                  </div>
                ))}
              </div>
            </article>

            {/* Related Work (internal links) */}
            <article className="py-10 sm:py-14 border-b border-zinc-200">
              <Pill>Related Work</Pill>
              <h3 className="font-serif font-medium text-xl sm:text-2xl md:text-3xl text-zinc-900 leading-tight mb-5">
                Explore Elipse Studio Real Estate and Site Twin Work
              </h3>
              <div className="flex flex-wrap gap-2.5 sm:gap-3">
                {RELATED_LINKS.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    className="px-4 py-2 rounded-full border border-zinc-300 bg-zinc-50 hover:bg-zinc-100 hover:border-zinc-400 text-xs sm:text-sm font-medium text-zinc-800 transition-colors"
                  >
                    {item.label}
                  </Link>
                ))}
              </div>
              <P className="mt-5">
                Looking for more examples? <Int href="/portfolio">Browse our portfolio</Int> or{' '}
                <Int href="/contact">book a site review call</Int> with our team.
              </P>
            </article>

          </div>
        </section>

        {/* ══════ CTA ══════ */}
        <section className="py-10 sm:py-16 bg-white">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="font-serif font-medium text-2xl sm:text-3xl md:text-4xl text-zinc-900 leading-tight mb-4">
              Scoping Your Site Twin with Elipse Studio
            </h2>
            <p className="text-zinc-600 font-sans text-xs sm:text-sm md:text-base leading-relaxed mb-4 max-w-2xl mx-auto">
              If you are evaluating a site twin for a development at planning, pre-sales or construction stage, the right starting point is a site review call. We review the site access conditions, the design documentation available, the delivery requirements and the marketing timeline.
            </p>
            <p className="text-zinc-600 font-sans text-xs sm:text-sm md:text-base leading-relaxed mb-8 max-w-2xl mx-auto">
              You get a recommended approach and a fixed-price scope. Elipse Studio works with property developers, commercial contractors and architectural visualization teams in the US, UK and Australia.
            </p>

            <div className="grid grid-cols-2 sm:flex sm:flex-row items-stretch sm:items-center justify-center gap-3 max-w-md sm:max-w-2xl mx-auto">
              <a
                data-track-id="article-calendly-gsplat-footer"
                href={CALENDLY_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="col-span-2 w-full sm:w-auto whitespace-nowrap px-6 py-3.5 rounded-full bg-[#3558D4] hover:bg-[#2c49b3] active:scale-95 text-white font-sans font-semibold text-xs sm:text-sm shadow-md hover:shadow-lg transition-all flex items-center justify-center gap-2 cursor-pointer"
              >
                <span>Book a Site Review Call</span>
                <FiArrowRight className="text-sm" />
              </a>
              <Link
                href="/contact"
                className="w-full sm:w-auto whitespace-nowrap px-4 sm:px-6 py-3.5 rounded-full border border-zinc-300 hover:bg-zinc-100 active:scale-95 text-zinc-800 font-sans font-semibold text-xs sm:text-sm transition-all flex items-center justify-center gap-2 shadow-sm cursor-pointer"
              >
                Contact Our Team
              </Link>
              <button
                onClick={handleCopyLink}
                className="w-full sm:w-auto whitespace-nowrap px-4 sm:px-6 py-3.5 rounded-full border border-zinc-300 hover:bg-zinc-100 active:scale-95 text-zinc-800 font-sans font-semibold text-xs sm:text-sm transition-all flex items-center justify-center gap-2 shadow-sm cursor-pointer"
              >
                {copied ? (
                  <>
                    <FiCheck className="text-black" />
                    <span>Link Copied</span>
                  </>
                ) : (
                  <>
                    <FiCopy className="text-zinc-800" />
                    <span>Share Guide</span>
                  </>
                )}
              </button>
            </div>

            <div className="mt-12 text-center">
              <div className="font-serif italic text-2xl text-zinc-900 font-semibold mb-1">Elipse Studio</div>
              <p className="text-[11px] sm:text-xs text-zinc-500 max-w-md mx-auto leading-relaxed font-sans">
                elipsestudio.com · Site Twins and Real-Time 3D for Developers, Contractors and ArchViz Teams in the US, UK and Australia
              </p>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default GaussianSplattingSiteTwinsArticle;
