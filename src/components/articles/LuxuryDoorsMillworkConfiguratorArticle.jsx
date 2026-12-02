'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { FiCopy, FiCheck, FiArrowRight, FiZap, FiLayers, FiSliders } from 'react-icons/fi';
import Header from '../layouts/Header';
import Footer from '../layouts/Footer';
import { getImgSrc } from '../../utils/api';

// Real Elipse Studio architectural, millwork, glazing & WebGL material configurator assets (each used once).
import _heroImg from '../../assets/About-page/modern-villas.webp';
import _doorsCorridorImg from '../../assets/About-page/Nevegan.webp';
import _transomFacadeImg from '../../assets/About-page/villas.webp';
import _woodSwatchesImg from '../../assets/About-page/towel.webp';
import _windowConfigImg from '../../assets/About-page/kumar-hd.webp';
import _millworkInteriorImg from '../../assets/About-page/tim-barth.webp';

const heroImg = getImgSrc(_heroImg);
const doorsCorridorImg = getImgSrc(_doorsCorridorImg);
const transomFacadeImg = getImgSrc(_transomFacadeImg);
const woodSwatchesImg = getImgSrc(_woodSwatchesImg);
const windowConfigImg = getImgSrc(_windowConfigImg);
const millworkInteriorImg = getImgSrc(_millworkInteriorImg);

const CALENDLY_URL = 'https://calendly.com/bilal-lania-elipsestudio/15-mins-meeting';

const LINKS = {
  playcanvasDocs: 'https://developer.playcanvas.com',
  basisCompression: 'https://developer.playcanvas.com/user-manual/optimization/texture-compression/',
  dracoCompression: 'https://developer.playcanvas.com/user-manual/graphics/meshes/compressed-meshes/',
};

const Ext = ({ href, children }) => (
  <a href={href} target="_blank" rel="noopener noreferrer" className="underline font-semibold text-zinc-900 hover:text-[#2563EB]">
    {children}
  </a>
);

const ExtDark = ({ href, children }) => (
  <a
    href={href}
    target="_blank"
    rel="noopener noreferrer"
    className="underline font-semibold transition-opacity hover:opacity-80"
    style={{ color: '#93C5FD' }}
  >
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
        alt={alt || cap || '3D door, architectural millwork and custom window configurator by Elipse Studio'}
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
  <div
    className="rounded-none p-5 sm:p-6 shadow-sm mt-5"
    style={{ backgroundColor: '#0B0D14', border: '1px solid #0B0D14' }}
  >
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

const EntryHead = ({ n, pill, title, children, center = false }) => (
  <div className={`mb-6 ${center ? 'flex flex-col items-center text-center' : ''}`}>
    <EntryNumber n={n} />
    <Pill>{pill}</Pill>
    <h3 className="font-serif font-medium text-xl sm:text-2xl md:text-3xl text-zinc-900 leading-tight mb-3">{title}</h3>
    {children}
  </div>
);

const spanClass = {
  1: 'col-span-1',
  2: 'col-span-2',
  3: 'col-span-3',
  4: 'col-span-4',
  5: 'col-span-5',
  6: 'col-span-6',
  7: 'col-span-7',
  8: 'col-span-8',
  9: 'col-span-9',
  10: 'col-span-10',
  11: 'col-span-11',
  12: 'col-span-12',
};
const mdSpanClass = {
  1: 'md:col-span-1',
  2: 'md:col-span-2',
  3: 'md:col-span-3',
  4: 'md:col-span-4',
  5: 'md:col-span-5',
  6: 'md:col-span-6',
  7: 'md:col-span-7',
  8: 'md:col-span-8',
  9: 'md:col-span-9',
  10: 'md:col-span-10',
  11: 'md:col-span-11',
  12: 'md:col-span-12',
};

/** cols: [{ key, label, span, strong? }] — spans must sum to 12. */
const DataTable = ({ icon: Icon, title, cols, rows }) => (
  <div className="w-full rounded-none overflow-hidden border border-zinc-300 bg-white shadow-sm">
    <div
      className="hidden md:grid grid-cols-12 gap-x-4 px-5 py-4 items-center text-xs font-mono font-bold uppercase tracking-wider"
      style={{ backgroundColor: '#0B0D14', borderBottom: '1px solid #1E293B' }}
    >
      {cols.map((c, i) => (
        <div
          key={c.key}
          className={spanClass[c.span]}
          style={{ color: i === 0 || c.strong ? '#FFFFFF' : '#CBD5E1' }}
        >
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


const cannotCommunicate = [
  ['Wood grain direction and figure', 'Whether the panels show a cathedral grain or a straight rift cut matters enormously to a client who has specified a particular species and cut.'],
  ['Hardware depth and finish', 'Oil rubbed bronze, satin nickel, and unlacquered brass look similar in a flat plan view but read very differently in context.'],
  ['Glass lite character', 'Clear, rain, flemish, and reed glass patterns are nearly indistinguishable in a 2D elevation but create completely different light and privacy conditions.'],
  ['Transom and sidelite proportions at actual scale', 'A 1/4 inch equals 1 foot drawing does not give a client a visceral sense of whether a transom feels heavy or airy.'],
  ['Finish interaction with adjacent materials', 'How a stained wood surround reads next to a stone veneer or a painted brick cannot be conveyed in an isolated elevation.'],
];

const pbrMaps = [
  { name: 'Albedo', desc: 'Base color and grain pattern' },
  { name: 'Normal', desc: 'Surface relief and grain depth' },
  { name: 'Roughness', desc: 'Finish level: raw to lacquered' },
  { name: 'AO', desc: 'Shadow in joints and profiles' },
];

const mobileBudgetRows = [
  { item: 'Door mesh (Draco compressed)', size: '80 to 150KB' },
  { item: 'Per material PBR set (Basis Universal, 512px)', size: '180 to 280KB' },
  { item: 'HDRI environment map (compressed)', size: '200 to 400KB' },
  { item: 'PlayCanvas engine', size: '600KB' },
  { item: 'Initial load with one material', size: '1.1 to 1.4MB' },
  { item: 'Progressive load per additional species', size: '200 to 280KB each' },
];

const patinaMetalRows = [
  {
    finish: 'Oil rubbed bronze',
    pbr: 'Roughness 0.6 to 0.8',
    detail: 'Dark warm brown base (about #3B2314 to #4A2E18), darker values in recessed areas.',
  },
  {
    finish: 'Unlacquered brass',
    pbr: 'Metalness 1.0, Roughness 0.15 to 0.25',
    detail: 'Metallic base that ages toward a warmer, more variable surface.',
  },
  {
    finish: 'Satin nickel',
    pbr: 'Low roughness variation',
    detail: 'Uniform metallic base with a cool gray tint. The simplest of the three.',
  },
];

const glassTypes = [
  ['Rain glass', 'Linear ripple normal map.'],
  ['Flemish glass', 'Large irregular surface variation that creates strong visual distortion of whatever is behind it.'],
  ['Reed glass', 'Parallel vertical channels.'],
  ['Clear glass', 'Never perfectly transparent in production: slight green tint (about #E8F5F0 at 10% opacity as a tint overlay) and slight surface reflection from the environmental lighting.'],
];

const specSheetItems = [
  'Rough opening width and height in inches to the nearest 1/16 inch',
  'Door handed designation: LH, RH, LHR, RHR (left hand reverse, right hand reverse for outswing)',
  'Frame type: rabbeted, applied stop, integral stop, and frame depth',
  'Wood species and cut specification (e.g., White Oak, Rift Cut, Clear Grade)',
  'Finish specification: stain color code, sheen level, number of coats',
  'Glass type and pattern for each lite',
  'Hardware schedule: manufacturer name, SKU, finish code for each component',
  'Lead time estimate based on current shop capacity',
  'Dealer price, MSRP, and contractor pricing if applicable',
];

const integrationSteps = [
  { channel: 'Configurator', tag: 'PlayCanvas WebGL', flow: 'Generates a JSON payload on session end.' },
  { channel: 'API Endpoint', tag: 'Validation', flow: 'Receives the payload and validates required fields.' },
  { channel: 'HubSpot CRM', tag: 'Deal + Line Items', flow: 'Creates the deal with line items via the HubSpot API.' },
  { channel: 'HubSpot CPQ', tag: 'PDF Quote', flow: 'Generates a PDF quote with dealer branding.' },
  { channel: 'Email', tag: 'Prospect', flow: 'Delivered to the prospect with a 3D preview thumbnail and quote link.' },
  { channel: 'Dealer Alert', tag: 'Workflow', flow: 'Lead notification sent to the assigned dealer representative via HubSpot workflow.' },
];

const ROLLOUT_PHASES = [
  {
    phase: 'Phase 1',
    timeline: 'Months 1 to 3',
    title: 'Flagship Entry Door',
    items: [
      'Select the single highest revenue or most specified entry door style in the product line.',
      'Commission PBR asset production for three to four wood species and three hardware finishes.',
      'Build parametric geometry covering the standard rough opening range for that door style.',
      'Implement basic glass selection (clear, rain, and one textured option).',
      'Connect to HubSpot quote workflow for US dealers.',
      'Publish as a standalone configurator page and embed on the product detail page.',
    ],
  },
  {
    phase: 'Phase 2',
    timeline: 'Months 4 to 6',
    title: 'Extended Door Library',
    items: [
      'Add three to five additional door styles using the same parametric framework.',
      'Expand glass library to full range including leaded, beveled, and decorative patterns.',
      'Add sidelite and transom configurations for the most popular door styles.',
      'Extend hardware catalog to full line.',
      'Add UK and Australian rough opening standards for export market support.',
    ],
  },
  {
    phase: 'Phase 3',
    timeline: 'Months 7 to 12',
    title: 'Windows and Interior Doors',
    items: [
      'Apply the same parametric framework to casement and double hung window lines.',
      'Build interior door configurator sharing the same wood species and hardware asset library.',
      'Add room scene visualization placing the configured door or window in a photorealistic interior environment.',
      'Implement AR preview mode using WebXR for supported mobile devices.',
    ],
  },
];

const SOURCES = [
  'Architectural Woodwork Institute (AWI). Architectural Woodwork Standards, Section 10: Doors. AWI, 2020.',
  'Window and Door Manufacturers Association (WDMA). Industry Data Report. WDMA, 2024.',
  { text: 'PlayCanvas. Draco Compressed Meshes.', href: LINKS.dracoCompression },
  { text: 'PlayCanvas. Texture Compression (Basis Universal).', href: LINKS.basisCompression },
  'Threekit. 3D Configurator for Doors: Enterprise Visual Commerce Guide. threekit.com, 2025.',
  'Threekit. 3D Product Configurator in Window Manufacturing. threekit.com, 2025.',
  'Shopify. Shop Adds 3D and Augmented Reality (AR) Previews. changelog.shopify.com, 2024.',
  'HubSpot. Configure Price Quote (CPQ).',
  'Roomle. Weldwork 3D Door Builder Configurator Solution. roomle.com, 2025.',
  'Salsita Software. Implementing a Challenging Product Configurator with 3D Parametric Models. blog.salsitasoft.com, 2024.',
  'Soft8Soft. Optimizing Scenes for Better WebGL Performance. soft8soft.com, 2025.',
];

const RELATED_LINKS = [
  { href: '/project/cap-configurator', label: 'Cap Configurator Case Study' },
  { href: '/project/deck-configurator', label: 'Deck Configurator' },
  { href: '/project/towel-configurator', label: 'Al Karam 3D Showroom' },
  { href: '/project/bean-trailer-3d-builder', label: 'Bean Trailer 3D Builder' },
  { href: '/services/3d-product-configurators', label: '3D Product Configurators' },
  { href: '/services/architectural-visualization', label: 'Architectural Visualization' },
];

const LuxuryDoorsMillworkConfiguratorArticle = () => {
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
    'CUSTOM DOOR 3D CONFIGURATOR', '✦', 'ARCHITECTURAL MILLWORK', '✦', 'WINDOW 3D VISUALIZER', '✦',
    'WOOD GRAIN PBR', '✦', 'PLAYCANVAS WEBGL', '✦', 'AUTOMATED DEALER CPQ', '✦',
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
              <span style={{ color: '#4169E1' }}>3D Configurators</span> for Luxury Doors, Architectural Millwork and Custom Windows
            </h1>

            <p className="text-base sm:text-lg md:text-xl font-semibold text-zinc-800 max-w-2xl mb-3 px-3 leading-snug">
              Wood Grain PBR, Hardware and Dealer Quotes: The 2027 Guide
            </p>

            <p className="text-[11px] sm:text-xs font-semibold tracking-widest uppercase text-neutral-500 mb-2 px-2">
              By Bilal · Elipse Studio · December 1, 2027
            </p>
            <p className="text-[11px] sm:text-xs font-semibold tracking-widest uppercase text-neutral-500 mb-6 sm:mb-8 px-2">
              Reading time: 12 minutes · Markets: US, UK, Australia
            </p>

            <div className="w-full max-w-4xl lg:max-w-5xl mx-auto px-2 sm:px-4 mb-8 sm:mb-10 relative">
              <div className="absolute inset-0 max-w-3xl mx-auto bg-blue-100/60 rounded-full blur-3xl -z-10 pointer-events-none" />
              <div className="relative w-full aspect-video rounded-2xl sm:rounded-3xl overflow-hidden shadow-2xl border-2 sm:border-4 border-white bg-black z-10">
                <img
                  src={heroImg}
                  alt="Luxury architectural facade with fluted timber millwork and custom floor-to-ceiling glazing"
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
                data-track-id="article-calendly-doors-1"
                href={CALENDLY_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs sm:text-sm font-semibold underline transition-opacity hover:opacity-80"
                style={{ color: '#FFFFFF' }}
              >
                Book a 15-min scoping call ↗
              </a>
              <span className="hidden sm:block h-4 w-px" style={{ backgroundColor: '#334155' }} />
              <Link
                href="/project/cap-configurator"
                className="text-xs sm:text-sm font-semibold underline transition-opacity hover:opacity-80"
                style={{ color: '#FFFFFF' }}
              >
                PlayCanvas CPQ Case Study ↗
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
              data-track-id="article-calendly-doors-1-mobile"
              href={CALENDLY_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="sm:hidden inline-flex items-center justify-center gap-2 w-full max-w-xs px-5 py-3 rounded-full text-xs font-semibold shadow-lg"
              style={{ backgroundColor: '#0B0D14', color: '#FFFFFF' }}
            >
              Book a 15-min scoping call <FiArrowRight />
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
              <div className="italic text-[#2563EB] text-sm sm:text-base mb-2 font-serif">Introduction</div>
              <p className="text-base sm:text-lg text-zinc-700 leading-relaxed font-sans mb-3">
                Custom entry doors, architectural millwork, and luxury window systems sit at the highest end of residential and commercial construction. They are expensive, long lead time, and highly personal. A homeowner or architect who has committed six figures to a mahogany front door with sidelites, oil rubbed bronze hardware, and leaded glass transoms is not willing to approve a 2D flat elevation drawing. That drawing does not show wood grain. It does not show how bronze ages against white oak. It does not answer whether the proportions look right at the actual rough opening dimensions.
              </p>
              <p className="text-xs sm:text-sm md:text-base text-zinc-600 leading-relaxed font-sans">
                That gap between the drawing and the finished product is where approvals stall, revision cycles multiply, and lead times collapse into rework. A WebGL 3D configurator eliminates that gap. This guide explains exactly how to build one for a luxury door, millwork, or window product line in 2027: the parametric logic, the material rendering standards, the mobile performance targets, and the dealer quoting workflow that turns a visual experience into a closed sale.
              </p>
            </div>
            <div className="bg-zinc-50 border border-zinc-300 p-3 sm:p-5 rounded-none relative shadow-sm">
              <p className="text-[10px] sm:text-xs uppercase font-bold tracking-wider text-zinc-500 mb-3">Scoping Snapshot · Building Products 3D CPQ</p>
              <div className="grid grid-cols-2 gap-3">
                <Stat v="2 to 4" l="Revision Rounds" s="Avg on door specs with 2D drawings" />
                <Stat v="94%" l="Conversion Lift" s="Avg with 3D visualization (Shopify, 2024)" />
                <Stat v="Under 3MB" l="Mobile Payload" s="Target WebGL asset load" />
                <Stat v="1 session" l="Typical Close" s="Real time 3D vs multiple site visits" />
              </div>
            </div>
          </div>
        </section>

        {/* ══════ JOURNAL ══════ */}
        <section id="journal" className="py-6 sm:py-8 md:py-12 border-t border-zinc-200">
          <div className="max-w-none space-y-0">

            {/* 01 */}
            <article className="py-10 sm:py-14 border-b border-zinc-200">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-10 items-start md:items-center">
                <div>
                  <EntryHead n="01" pill="The Approval Bottleneck" title="Why Architects and Custom Homebuilders Delay Approvals on 2D Door Elevations">
                    <P className="mb-4">
                      The architectural specification process for custom doors has not changed much in forty years. A manufacturer produces a CAD or PDF elevation showing the door in a neutral gray or a uniform wood tone. The architect reviews it against the design intent drawings. The homeowner reviews it against whatever image they found on Pinterest. Neither party can answer the fundamental visual questions that drive the decision: What does quarter sawn white oak actually look like in this panel configuration? Does the sidelite proportion feel right next to a 10 foot ceiling? How does oil rubbed bronze read against a painted surround?
                    </P>
                    <P className="mb-4">
                      These are not trivial questions. Entry doors are often the first architectural element a visitor sees. A wrong choice is a costly demolition. As a result, the approval cycle stretches. According to documentation from architectural specification workflows, submittal packages for custom door and window assemblies routinely require two to four rounds of revisions before sign off. Each round adds two to six weeks to a project timeline that is already constrained by millwork shop lead times of eight to fourteen weeks.
                    </P>
                  </EntryHead>
                </div>
                <Frame
                  src={doorsCorridorImg}
                  cap="Full-height architectural millwork, sliding terrace glazing, and interior lighting evaluated together in real-time 3D"
                  alt="Luxury interior showcasing full-height architectural millwork and floor-to-ceiling sliding glass doors"
                />
              </div>

              <div className="mt-6">
                <H4>What 2D Drawings Cannot Communicate</H4>
                <div className="space-y-2.5 text-xs sm:text-sm">
                  {cannotCommunicate.map(([title, text]) => (
                    <Check key={title} title={title}>{text}</Check>
                  ))}
                </div>
              </div>

              <Delivers label="The Specification Problem">
                The Architectural Woodwork Standards and the Window and Door Manufacturers Association both document that incomplete visual specifications are a leading cause of submittal rejections and change orders on custom fenestration products. A real time 3D configurator makes the specification complete before the submittal is ever generated.
              </Delivers>

              <P className="mt-5 max-w-3xl">
                A 3D configurator running in a browser solves all of these problems in a single session. The architect or homeowner selects a wood species, adjusts stile and rail widths, picks a glass pattern, chooses hardware, and sets the rough opening dimensions. Every selection updates the model in real time under a consistent lighting environment that shows the material exactly as it will appear in a finished installation. The approval question changes from &quot;does this look approximately right on paper&quot; to &quot;is this exactly what you want.&quot;
              </P>
            </article>

            {/* 02 */}
            <article className="py-10 sm:py-14 border-b border-zinc-200">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-10 items-start md:items-center">
                <div>
                  <EntryHead n="02" pill="Parametric Rules" title="Parametric Width, Height and Transom Rules: Scaling Without Stretching">
                    <P className="mb-4">
                      The hardest engineering problem in a door configurator is not the visual rendering. It is the parametric geometry. A door is not a simple box that scales uniformly. It is an assembly of fixed proportion elements: stiles, rails, panels, lites, transoms, and hardware mounting points. When a user changes the door width from 36 inches to 42 inches, the stiles should not stretch. The panel should get wider. When the height changes, the rail heights should follow proportional rules derived from the design language of the product line, not arbitrary scaling.
                    </P>
                  </EntryHead>

                  <H4>Stile and Rail Proportioning Rules</H4>
                  <P className="mb-3">
                    Traditional door proportioning follows established millwork conventions. Lock stiles and hinge stiles are typically equal width, ranging from 4 inches to 6 inches on a residential entry door and up to 8 inches on a monumental commercial door. Bottom rails are typically 1.5 times the width of the top rail to give the door visual stability. These proportions are not arbitrary. They derive from centuries of architectural millwork practice and are documented in standards like those published by the Architectural Woodwork Institute.
                  </P>
                  <P>
                    In a WebGL configurator, these rules are encoded as constraint functions. When a user sets a door width of 48 inches with 5 inch stiles, the available panel width becomes 48 minus 10 equals 38 inches. If the door has two panels side by side, each panel gets 19 inches less the intermediate rail, which at 2.5 inches gives each panel approximately 18.25 inches. The configurator enforces these constraints automatically and prevents users from creating geometrically invalid configurations that would fail in shop production.
                  </P>
                </div>
                <div className="md:order-first">
                  <Frame
                    src={transomFacadeImg}
                    cap="Monumental entry doors, arched transom glazing, and fixed mullions rely on constraint-based parametric scaling"
                    alt="Luxury double entry door with arched transom and architectural glazing"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8 mt-8">
                <div className="rounded-none bg-zinc-50 border border-zinc-300 p-5 sm:p-6 shadow-sm">
                  <H4>The Wood Grain Tiling Problem</H4>
                  <P className="mb-3">
                    Wood grain textures cannot tile like a ceramic pattern. A walnut plank does not repeat at 12 inch intervals. When a panel gets wider, the grain must appear to come from a wider plank, not from a tiled pattern. This requires UV mapping logic that scales the texture across the panel geometry rather than repeating it. In practice this means the texture coordinates for each panel geometry are recalculated on dimension change, and the PBR texture set, including base color, normal, roughness, and ambient occlusion maps, is projected across the full panel width at a physically correct scale.
                  </P>
                  <P>
                    The technical implementation uses world space UV projection so that the grain reads consistently across adjacent panels. A three panel door with continuous grain across all three panels requires that the UV origin be fixed at a consistent reference point and that panel boundaries do not create seams in the wood figure. This is achievable in PlayCanvas with custom shader logic that offsets UVs by panel position relative to the door origin.
                  </P>
                </div>
                <div className="rounded-none bg-zinc-50 border border-zinc-300 p-5 sm:p-6 shadow-sm">
                  <H4>Hardware Mounting Points and Clearance Rules</H4>
                  <P className="mb-3">
                    Locksets, hinges, and door pulls have fixed mounting height conventions. The standard lockset centerline is 36 inches above the finished floor regardless of door height. Hinge placement follows standard hinge specifications with the top hinge at 7 inches from the top of the door and the bottom hinge at 11 inches from the bottom. A three hinge door places the intermediate hinge at the midpoint of the door height. These positions must remain fixed in the parametric model even as door height changes.
                  </P>
                  <P>
                    Hardware models in the configurator must be separate parametric objects with fixed mounting constraints, not embedded in the door geometry. This separation allows hardware to be swapped independently without regenerating the door model and allows the same hardware assets to be reused across door styles.
                  </P>
                </div>
              </div>

              <Delivers label="Technical Principle · Texture Scaling vs Tiling">
                For door and millwork configurators, PBR wood textures should be mapped in world space at a 1:1 physical scale (1 unit equals 1 inch) and scaled with the panel geometry, not tiled. A 1024x1024 texture representing 24 inches of wood grain should cover exactly 24 inches of panel regardless of door size. This prevents the visual artifact of grain that looks too fine or too coarse as dimensions change.
              </Delivers>
            </article>

            {/* 03 */}
            <article className="py-10 sm:py-14 border-b border-zinc-200">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-10 items-start md:items-center mb-8">
                <div>
                  <EntryHead n="03" pill="Materials & Shaders" title="Wood Species, Patina Metals and Frosted Glass in PlayCanvas WebGL">
                    <P className="mb-4">
                      The material rendering system is what separates a convincing luxury door configurator from a generic product builder. Architects and design professionals have finely calibrated material perception. They can tell immediately whether a walnut rendering looks like walnut or like a generic brown wood texture. Getting this right requires a disciplined PBR workflow and careful mobile optimization.
                    </P>
                  </EntryHead>
                </div>
                <Frame
                  src={woodSwatchesImg}
                  cap="Elipse Studio PlayCanvas WebGL showroom demonstrating calibrated PBR wood, metal, stone, and live finish swatches in the browser"
                  alt="PlayCanvas WebGL PBR material showroom configurator with live swatch switching by Elipse Studio"
                />
              </div>

              <div className="space-y-8">
                <div>
                  <H4>PBR Texture Standards for Architectural Wood</H4>
                  <P className="mb-4">
                    Physical Based Rendering requires a minimum of four texture maps per material: base color (albedo), normal map, roughness map, and ambient occlusion map. For premium wood species, a fifth map for subsurface scattering approximation significantly improves the depth and warmth of the material, particularly for end grain and thin veneers.
                  </P>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-4">
                    {pbrMaps.map((m) => (
                      <div key={m.name} className="bg-white border border-zinc-300 rounded-none p-4 shadow-sm">
                        <div className="font-serif font-bold text-base text-zinc-900 mb-1">{m.name}</div>
                        <p className="text-[11px] sm:text-xs text-zinc-600 leading-relaxed">{m.desc}</p>
                      </div>
                    ))}
                  </div>
                  <P>
                    For the target wood species in an architectural door line, walnut, white oak, mahogany, and Douglas fir cover the majority of US market specifications. Each species requires unique texture assets. White oak has a pronounced ray fleck in quarter sawn cuts that is a primary identification feature for architects. Walnut has a rich open grain with figure that varies from straight to highly figured crotch cuts. These characteristics must be present in the texture assets for the configurator to pass professional scrutiny.
                  </P>
                </div>

                <div>
                  <H4>Keeping the Full Texture Set Under 3MB on Mobile</H4>
                  <P className="mb-3">
                    Mobile performance is non negotiable. A luxury door configurator will be used on iPads during site visits, on iPhones during client presentations, and on jobsite tablets in locations where cellular bandwidth is limited. The total compressed asset load for a door configuration session, including all geometry, textures, and engine assets, should target under 3MB on initial load with progressive loading of alternate material sets.
                  </P>
                  <P className="mb-4">
                    PlayCanvas achieves this through a combination of techniques documented in its performance optimization guidelines.{' '}
                    <Ext href={LINKS.basisCompression}>Basis Universal texture compression</Ext> reduces texture memory by 6 to 8 times compared to uncompressed PNG while maintaining visual quality on devices that support the format. Level of detail geometry reduces polygon count on distant or small screen elements.{' '}
                    <Ext href={LINKS.dracoCompression}>Draco geometry compression</Ext> reduces mesh file sizes by 10 to 15 times with no visible quality loss.
                  </P>
                  <DataTable
                    icon={FiLayers}
                    title="Mobile Asset Budget for a Single Door Configuration"
                    cols={[
                      { key: 'item', label: 'Mobile Asset Budget', span: 8 },
                      { key: 'size', label: 'Size', span: 4, strong: true },
                    ]}
                    rows={mobileBudgetRows}
                  />
                  <Delivers label="Why This Budget Works">
                    This budget allows six wood species to be loaded within a 3MB total session budget.
                  </Delivers>
                </div>

                <div>
                  <H4>Rendering Patina Metals: Oil Rubbed Bronze, Unlacquered Brass, and Satin Nickel</H4>
                  <P className="mb-4">
                    Metal hardware materials present a different rendering challenge. Patina metals like oil rubbed bronze and unlacquered brass are not uniform. They have color variation, micro surface texture, and hand applied character that makes each piece slightly unique. In PBR terms, this means the roughness map must have significant spatial variation rather than a uniform value, and the base color map must include the color variation of the aging or patina process.
                  </P>
                  <DataTable
                    icon={FiSliders}
                    title="Patina Metal Finishes"
                    cols={[
                      { key: 'finish', label: 'Hardware Finish', span: 3 },
                      { key: 'pbr', label: 'PBR Values', span: 4, strong: true },
                      { key: 'detail', label: 'Character', span: 5 },
                    ]}
                    rows={patinaMetalRows}
                  />
                </div>

                <div className="rounded-none bg-zinc-50 border border-zinc-300 p-5 sm:p-6 shadow-sm">
                  <H4>Glass Lite Materials: Clear, Rain, Flemish, and Reed</H4>
                  <P className="mb-4">
                    Glass in a door configurator requires a physically plausible refraction and transmission model. Full physically accurate refraction is expensive on mobile and unnecessary for door specification purposes. A practical approach uses a glass shader with a fixed refraction index approximation (IOR 1.5 for standard glass), transmission mapped to the glass geometry, and a surface normal map to simulate the texture variation of patterned glass types.
                  </P>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs sm:text-sm">
                    {glassTypes.map(([title, text]) => (
                      <Check key={title} title={title}>{text}</Check>
                    ))}
                  </div>
                </div>
              </div>
            </article>

            {/* 04 */}
            <article className="py-10 sm:py-14 border-b border-zinc-200">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-10 items-start md:items-center mb-8">
                <div>
                  <EntryHead n="04" pill="Spec Export & CPQ" title="Automated Dealer Spec Sheets and Rough Opening Exports">
                    <P className="mb-4">
                      The visual experience is what sells. The data output is what delivers. A luxury door configurator that produces a beautiful 3D preview but requires a manual quoting process has only solved half the problem. The other half is the dealer workflow: generating a complete specification package that includes the rough opening dimensions, the handing (left hand or right hand inswing or outswing), the exact hardware SKUs, the finish specifications, and the pricing, all without manual data entry.
                    </P>
                  </EntryHead>
                  <H4>What a Complete Spec Sheet Contains</H4>
                  <div className="space-y-2 text-xs sm:text-sm">
                    {specSheetItems.map((item) => (
                      <Check key={item}>{item}</Check>
                    ))}
                  </div>
                </div>
                <div className="md:order-first">
                  <Frame
                    src={windowConfigImg}
                    cap="Full-height walnut doors, fluted wood millwork, brass accents, and black-framed architectural glazing: every dimension and hardware SKU exported cleanly to spec"
                    alt="Luxury foyer featuring double-height walnut doors, fluted architectural millwork, brass trim, and floor-to-ceiling framed glass"
                  />
                </div>
              </div>

              <H4>Passing Configuration Data to HubSpot</H4>
              <P className="mb-3 max-w-4xl">
                Every configuration session in the browser generates a structured JSON payload containing all of the above parameters. When the user clicks &quot;Get a Quote&quot; or &quot;Send to Dealer,&quot; that payload is submitted to a backend endpoint that creates a new HubSpot deal with the configuration as a custom property set. HubSpot CPQ tools can then apply pricing rules, apply dealer margin logic, and generate a formatted quote document automatically.
              </P>
              <P className="mb-6 max-w-4xl">
                HubSpot&apos;s native CPQ module, which became generally available in 2024, allows product catalogs with variant SKUs to be linked to deal records. For a door configurator, the product catalog contains every combination of species, finish, hardware, and glass as a unique SKU with a list price. The configurator payload maps directly to that SKU catalog and populates the deal line items without manual entry.
              </P>

              <H4>Integration Architecture</H4>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                {integrationSteps.map((item, idx) => (
                  <div
                    key={item.channel}
                    className="rounded-none bg-zinc-50 border border-zinc-300 p-5 sm:p-6 flex flex-col justify-between shadow-sm hover:border-zinc-500 transition-colors"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2 mb-3 pb-3 border-b border-zinc-300">
                        <span className="font-serif font-bold text-lg text-zinc-900">
                          {String(idx + 1).padStart(2, '0')} · {item.channel}
                        </span>
                        <span
                          className="px-2.5 py-1 rounded-none font-mono text-[10px] font-bold uppercase tracking-wider shrink-0"
                          style={{ backgroundColor: '#0B0D14', color: '#FFFFFF' }}
                        >
                          {item.tag}
                        </span>
                      </div>
                      <P>{item.flow}</P>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-8">
                <H4>Rough Opening Export for Contractors</H4>
                <P className="mb-3 max-w-4xl">
                  Architects and contractors need a different output from the configurator than the homeowner does. While the homeowner needs a visual confirmation, the contractor needs a rough opening sheet that can go directly to the framing crew. This document includes the rough opening width, height, and depth; the sill slope requirement; the nailing flange or brick mold profile; and any special shimming or leveling requirements.
                </P>
                <P className="max-w-4xl">
                  The configurator generates this document as a downloadable PDF with a dimensioned plan and elevation view rendered from the 3D model at the configured dimensions. This is not a hand drawn shop drawing. It is a parametrically generated output from the same model the homeowner used to make the visual selection. The dimensions are exact. The drawing updates automatically with any configuration change.
                </P>
              </div>

              <P className="mt-5 max-w-3xl">
                See a live PlayCanvas B2B/D2C configurator breakdown in our{' '}
                <Int href="/project/cap-configurator">Cap Configurator case study</Int>, or explore our{' '}
                <Int href="/services/3d-product-configurators">3D product configurator services</Int>.
              </P>
            </article>

            {/* 05 */}
            <article className="py-10 sm:py-14 border-b border-zinc-200">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-10 items-start md:items-center mb-8">
                <div>
                  <EntryHead n="05" pill="Implementation Roadmap" title="Phased Rollout: Starting with One Flagship Collection">
                    <P>
                      Every door and window manufacturer that has built a 3D configurator has learned the same lesson: scope the first build tightly. The goal of the first version is not to represent the entire product catalog. It is to prove the workflow, build the internal capability for 3D asset production, and demonstrate ROI to the sales and marketing teams. Starting with one flagship entry door collection and doing it at a production quality standard is worth more than a comprehensive but visually mediocre first release.
                    </P>
                  </EntryHead>
                </div>
                <Frame
                  src={millworkInteriorImg}
                  cap="Start with one flagship architectural millwork or cabinetry line, then expand across doors, hardware, and glazing"
                  alt="Luxury custom architectural millwork kitchen cabinetry, walnut flooring, and metallic hardware finishes"
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                {ROLLOUT_PHASES.map((p) => (
                  <div key={p.phase} className="rounded-none bg-zinc-50 border border-zinc-300 p-5 sm:p-6 flex flex-col shadow-sm">
                    <div className="flex items-center justify-between gap-2 mb-2 pb-3 border-b border-zinc-300">
                      <span className="font-serif font-bold text-lg text-zinc-900">{p.phase}</span>
                      <span
                        className="px-2.5 py-1 rounded-none font-mono text-[11px] font-bold uppercase tracking-wider"
                        style={{ backgroundColor: '#0B0D14', color: '#FFFFFF' }}
                      >
                        {p.timeline}
                      </span>
                    </div>
                    <p className="font-bold text-sm text-zinc-900 mb-3">{p.title}</p>
                    <div className="space-y-2.5 text-xs sm:text-sm">
                      {p.items.map((item) => (
                        <Check key={item}>{item}</Check>
                      ))}
                    </div>
                  </div>
                ))}
              </div>

              <Delivers label="Why This Phasing Works">
                Each phase builds on the asset library and parametric framework of the previous one. Wood species assets built for the entry door in Phase 1 are reused without modification for interior doors in Phase 3. Hardware assets are shared across the entire product line. The incremental cost of each phase is significantly lower than the first build because the foundational work is already done.
              </Delivers>

              <div className="mt-8 max-w-4xl">
                <H4>What Phase 1 ROI Looks Like</H4>
                <P className="mb-3">
                  The return on a Phase 1 door configurator build comes from three sources. <strong>First</strong>, it reduces the approval and revision cycle. If a typical custom door project requires three submittal rounds and each round costs two weeks and internal staff time, eliminating two rounds saves approximately four weeks per project. For a dealer with fifty projects per year, that is two hundred weeks of recovered capacity.
                </P>
                <P className="mb-3">
                  <strong>Second</strong>, it increases conversion. A configurator that shows the difference between standard hardware and an upgraded lever handle in real time sells the upgrade more effectively than a hardware sample board in a showroom. Shopify&apos;s data on 3D and AR product previews found an average 94% conversion lift across merchants who added interactive 3D to product pages, making it one of the highest verified ROI figures in visual commerce.
                </P>
                <P>
                  <strong>Third</strong>, it qualifies leads before they reach the sales team. A prospect who has spent twenty minutes configuring a specific door, selecting specific materials, and requesting a quote is a fundamentally different conversation than a prospect who calls with a vague question about entry doors. The sales team starts every configured lead conversation with a complete specification and a visual record of exactly what the prospect wants.
                </P>
              </div>
            </article>

            {/* Related Work (internal links) */}
            <article className="py-10 sm:py-14 border-b border-zinc-200">
              <Pill>Related Work</Pill>
              <h3 className="font-serif font-medium text-xl sm:text-2xl md:text-3xl text-zinc-900 leading-tight mb-5">
                Explore Elipse Studio Configurators &amp; Architectural Visualisation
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
                Looking for full portfolio examples? <Int href="/portfolio">Browse our portfolio</Int> or{' '}
                <Int href="/contact">book a 15-minute scoping call</Int> with our engineering team.
              </P>
            </article>

            {/* Sources */}
            <article className="py-10 sm:py-14 border-b border-zinc-200">
              <Pill>Sources</Pill>
              <ul className="list-disc pl-5 space-y-1.5 text-xs sm:text-sm text-zinc-600 font-sans leading-relaxed">
                {SOURCES.map((s) => (
                  <li key={typeof s === 'string' ? s : s.text}>
                    {typeof s === 'string' ? s : <Ext href={s.href}>{s.text}</Ext>}
                  </li>
                ))}
              </ul>
            </article>

          </div>
        </section>

        {/* ══════ CTA ══════ */}
        <section className="py-10 sm:py-16 bg-white">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="font-serif font-medium text-2xl sm:text-3xl md:text-4xl text-zinc-900 leading-tight mb-4">
              Ready to Build the Configurator for Your Door or Millwork Line?
            </h2>
            <p className="text-zinc-600 font-sans text-xs sm:text-sm md:text-base leading-relaxed mb-4 max-w-2xl mx-auto">
              Elipse Studio builds real time WebGL product configurators for architectural manufacturers in the US, UK, and Australia. We handle the full build: parametric geometry, PBR asset production, PlayCanvas development, dealer quote integration, and mobile optimization. If you manufacture custom doors, architectural millwork, or luxury window systems and want to eliminate the approval cycle problem, we should talk.
            </p>
            <p className="text-zinc-600 font-sans text-xs sm:text-sm md:text-base leading-relaxed mb-8 max-w-2xl mx-auto">
              Every configurator we build starts with a technical scoping session. We review your product line, your dealer workflow, your HubSpot or CRM setup, and your mobile performance requirements. We come back with a phased scope, a fixed timeline, and a clear ROI model based on your current sales cycle. No vague proposals. No hourly billing surprises.
            </p>

            <div className="grid grid-cols-2 sm:flex sm:flex-row items-stretch sm:items-center justify-center gap-3 max-w-md sm:max-w-2xl mx-auto">
              <a
                data-track-id="article-calendly-doors-footer"
                href={CALENDLY_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="col-span-2 w-full sm:w-auto whitespace-nowrap px-6 py-3.5 rounded-full bg-[#3558D4] hover:bg-[#2c49b3] active:scale-95 text-white font-sans font-semibold text-xs sm:text-sm shadow-md hover:shadow-lg transition-all flex items-center justify-center gap-2 cursor-pointer"
              >
                <span>Book a Scoping Call</span>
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
                elipsestudio.com · 3D Configurators for US, UK and Australian Building Products Manufacturers
              </p>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default LuxuryDoorsMillworkConfiguratorArticle;
