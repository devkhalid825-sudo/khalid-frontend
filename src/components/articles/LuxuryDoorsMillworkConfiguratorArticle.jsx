'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { FiCopy, FiCheck, FiArrowRight, FiZap, FiLayers, FiSliders, FiChevronDown } from 'react-icons/fi';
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

const woodSpeciesRows = [
  {
    species: 'Walnut',
    visual: 'Dark brown base with pronounced straight grain',
    pbr: 'Roughness 0.65 to 0.75, Metalness 0',
    shader: 'Normal map exaggerates ray-cut figure',
  },
  {
    species: 'White oak',
    visual: 'Pale blond to light brown with tight grain',
    pbr: 'Roughness 0.70 to 0.80, Metalness 0',
    shader: 'Quarter-sawn variants show medullary ray fleck',
  },
  {
    species: 'Mahogany',
    visual: 'Warm reddish-brown with interlocked grain',
    pbr: 'Roughness 0.60 to 0.72, Metalness 0',
    shader: 'Ribbon figure visible in quarter-sawn texture',
  },
];

const patinaMetalRows = [
  {
    finish: 'Oil-rubbed bronze',
    tone: 'Dark warm brown',
    pbr: 'Metalness 0.90, Roughness 0.55',
    detail: 'Subtle lighter highlights at wear points via secondary roughness mask',
  },
  {
    finish: 'Unlacquered brass',
    tone: 'Bright gold shifting to green patina',
    pbr: 'Two variants: Roughness 0.30 new, 0.65 aged',
    detail: 'Supports both new-install and living-patina finish previews',
  },
  {
    finish: 'Matte black',
    tone: 'Flat anthracite',
    pbr: 'Metalness 0.85, Roughness 0.80',
    detail: 'Zero specular highlight for architectural contrast hardware',
  },
  {
    finish: 'Satin nickel',
    tone: 'Warm silver',
    pbr: 'Metalness 0.92, Roughness 0.40',
    detail: 'Controlled satin reflection under warm and daylight environments',
  },
];

const integrationRows = [
  {
    channel: 'HubSpot',
    tag: 'CRM API',
    flow: 'Configuration data posts to a HubSpot deal record via API. Sales team receives a notification with the spec summary and a link to the full configuration. No manual data entry.',
  },
  {
    channel: 'Dealer Portal',
    tag: 'ZIP Routing',
    flow: 'Configurations route to the dealer assigned to the ZIP code or region. Dealer receives the spec sheet and a unique share link. Homeowner receives a confirmation email with their configuration saved.',
  },
  {
    channel: 'ERP',
    tag: 'Shop Order JSON',
    flow: 'For manufacturers with a production ERP, the structured JSON payload maps to a shop order draft. Hardware SKUs, wood species, and dimensions flow directly to procurement without re-keying.',
  },
];

const ROLLOUT_PHASES = [
  {
    phase: 'Phase 1',
    timeline: 'Months 1–3',
    items: [
      'Launch one flagship entry door collection (3 wood species, 4 hardware finishes, 3 glass options, parametric sizing 36 to 48-inch width).',
      'Deploy on product page. Connect spec sheet export to HubSpot.',
    ],
  },
  {
    phase: 'Phase 2',
    timeline: 'Months 4–6',
    items: [
      'Expand to interior door collection. Add transom and sidelite parametric rules.',
      'Add dealer portal routing by ZIP code. A/B test quote form vs. spec PDF download.',
    ],
  },
  {
    phase: 'Phase 3',
    timeline: 'Months 7–12',
    items: [
      'Add window and glazing lines. Connect configuration JSON to ERP purchase order draft.',
      'Build a saved-configuration account for returning architects and design-build contractors.',
    ],
  },
];

const RELATED_LINKS = [
  { href: '/project/cap-configurator', label: 'Cap Configurator Case Study' },
  { href: '/project/deck-configurator', label: 'Deck Configurator' },
  { href: '/project/towel-configurator', label: 'Al Karam 3D Showroom' },
  { href: '/project/bean-trailer-3d-builder', label: 'Bean Trailer 3D Builder' },
  { href: '/services/3d-product-configurators', label: '3D Product Configurators' },
  { href: '/services/architectural-visualization', label: 'Architectural Visualization' },
];

const FAQS = [
  {
    q: 'Does a door configurator work on mobile?',
    a: 'Yes. PlayCanvas WebGL runs in the mobile browser without an app install. Under 3MB asset payload (Basis and Draco compressed) loads in under 4 seconds on a 4G connection. Touch controls handle rotation, zoom, and option selection.',
  },
  {
    q: 'How accurate are the wood grain renders compared to physical samples?',
    a: 'PBR renders under calibrated lighting conditions are close enough to inform a material decision for most buyers. They are not a substitute for a physical sample when the final finish approval is a contractual milestone. The configurator eliminates the preliminary back-and-forth and reduces physical samples requested per project.',
  },
  {
    q: 'Can the configurator handle custom sizes outside standard ranges?',
    a: 'Yes. The parametric rules define minimum and maximum values. A custom size field can accept any dimension within structural limits. The spec sheet flags non-standard sizes for fabrication review before the quote is committed.',
  },
  {
    q: 'What does it cost to build a door configurator with Elipse Studio?',
    a: 'Scope and pricing depend on number of product variants, number of material options, and CRM integration complexity. The fastest way to get an accurate number is a 15-minute scoping call.',
    hasContactLink: true,
  },
];

const LuxuryDoorsMillworkConfiguratorArticle = () => {
  const [copied, setCopied] = useState(false);
  const [openFaq, setOpenFaq] = useState(0);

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
              <span style={{ color: '#4169E1' }}>3D Configurators</span> for Luxury Doors, Architectural Millwork &amp; Custom Windows
            </h1>

            <p className="text-base sm:text-lg md:text-xl font-semibold text-zinc-800 max-w-2xl mb-3 px-3 leading-snug">
              Wood Grain PBR, Hardware &amp; Dealer Quotes — 2026 Guide
            </p>

            <p className="text-xs sm:text-sm md:text-base text-zinc-500 max-w-2xl mb-4 px-3 leading-relaxed">
              Commercial scoping guide for custom entry door manufacturers, architectural millwork shops, and luxury window and glazing brands in the US, UK, and Australia.
            </p>

            <p className="text-[11px] sm:text-xs font-semibold tracking-widest uppercase text-neutral-500 mb-6 sm:mb-8 px-2">
              By Elipse Studio · November 2026 · US | UK | AU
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
                Custom entry doors and architectural millwork carry some of the highest per-unit margins in the building products industry. A solid walnut pivot door can run $12,000 to $40,000. A curtain-wall glazing system for a luxury residential project can exceed six figures. Yet most manufacturers still send architects a 2D elevation PDF and a 72-page spec binder and then wait three weeks for a decision.
              </p>
              <p className="text-xs sm:text-sm md:text-base text-zinc-600 leading-relaxed font-sans mb-4">
                3D interactive configurators eliminate that wait. Architects and homeowners select wood species, glass type, bronze hardware finish, and rough-opening dimensions in real time, see the result render accurately in WebGL, and hand off a machine-readable spec sheet to the dealer or CRM. Projects that piloted this approach at Elipse Studio reduced quote approval time by several weeks and cut measurement revision rounds during fabrication.
              </p>
              <p className="text-[11px] sm:text-xs text-zinc-500 italic bg-zinc-50 border border-zinc-300 p-3.5 rounded-none leading-relaxed">
                <strong>Note:</strong> Conversion lift data cited in this guide is based on published Shopify and PlayCanvas case studies. Individual results depend on product complexity, configurator scope, and existing sales process.
              </p>
            </div>
            <div className="bg-zinc-50 border border-zinc-300 p-3 sm:p-5 rounded-none relative shadow-sm">
              <p className="text-[10px] sm:text-xs uppercase font-bold tracking-wider text-zinc-500 mb-3">Scoping Snapshot · Building Products 3D CPQ</p>
              <div className="grid grid-cols-2 gap-3">
                <Stat v="$12K–$40K" l="Walnut Pivot Door" s="Glazing systems exceed 6 figures" />
                <Stat v="< 3 MB" l="Mobile Payload" s="Basis PBR + Draco meshes" />
                <Stat v="< 4 sec" l="4G Mobile Load" s="Browser WebGL, zero app install" />
                <Stat v="10–14 wks" l="Phase 1 Build" s="Flagship line + HubSpot spec export" />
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
                      The approval bottleneck is not indecision. It is the gap between what the specification sheet describes and what the architect can actually picture installed. Wood grain photographs do not translate across species. Bronze hardware looks flat in a catalog. Sidelite glass proportions are impossible to judge without seeing them next to a full-height door panel.
                    </P>
                    <P>The result is a cycle of revision requests that standard sales tools cannot break:</P>
                  </EntryHead>
                  <div className="space-y-2.5 text-xs sm:text-sm">
                    <Check>Architects request physical samples of three wood species. Samples take 10 to 14 days to arrive.</Check>
                    <Check>Homeowners change hardware finishes twice after the shop drawing phase begins.</Check>
                    <Check>Fabricators receive incomplete rough-opening dimensions because the client kept the door as a placeholder until interior framing started.</Check>
                  </div>
                </div>
                <Frame
                  src={doorsCorridorImg}
                  cap="Full-height architectural millwork, sliding terrace glazing, and interior lighting evaluated together in real-time 3D"
                  alt="Luxury interior showcasing full-height architectural millwork and floor-to-ceiling sliding glass doors"
                />
              </div>

              <Delivers label="The Core Problem">
                2D elevations communicate geometry. They do not communicate material character under light. Walnut under warm tungsten reads differently than the same walnut under a north-facing skylight. A 3D configurator with physically based rendering lets the client change the lighting environment in the same session, eliminating the sample cycle entirely.
              </Delivers>

              <P className="mt-5 max-w-3xl">
                Elipse Studio has built configurators for modular acoustic products and commercial seating using PlayCanvas WebGL. The same rendering pipeline that handles fabric weave normals and perforated metal panels applies directly to door and millwork materials.{' '}
                <span className="text-zinc-500">
                  Source: <Ext href={LINKS.playcanvasDocs}>PlayCanvas case study library</Ext>.
                </span>
              </P>
            </article>

            {/* 02 */}
            <article className="py-10 sm:py-14 border-b border-zinc-200">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-10 items-start md:items-center">
                <div>
                  <EntryHead n="02" pill="Parametric Rules" title="Parametric Width, Height and Transom Rules">
                    <P className="mb-4">
                      The defining technical challenge in a door configurator is not rendering. It is parametric scaling. A fixed-geometry 3D model that stretches when the user adjusts the rough-opening width will produce distorted stile proportions and hardware that floats at the wrong height. Building products buyers notice this immediately.
                    </P>
                  </EntryHead>

                  <H4>Stile and Rail Proportioning</H4>
                  <P className="mb-3">
                    The correct approach is constraint-based: the stile width stays fixed as a function of the door style, the panel field adjusts to fill the remaining width, and hardware anchor points are locked to specific stile heights rather than proportional positions on the total height.
                  </P>
                  <div className="space-y-2.5 text-xs sm:text-sm">
                    <Check title="Stile width">Typically 4.5 in to 5.5 in for entry doors, style-dependent, never scaled.</Check>
                    <Check title="Rail heights">Top rail, lock rail, and bottom rail each carry a fixed dimension from their nearest door edge.</Check>
                    <Check title="Transom">Rendered as a separate parametric panel that inherits the door width and allows independent glass selection.</Check>
                    <Check title="Sidelites">Scale in width only, with mullion width locked and glass field adjusting.</Check>
                  </div>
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
                  <H4>Wood Texture Tiling Without Stretch</H4>
                  <P>
                    Wood grain UV mapping must tile in world space, not UV space. When the door scales, the texture tile frequency stays constant so the grain appears at the correct physical scale regardless of door dimensions. PlayCanvas supports this via a world-space UV offset in the material shader.
                  </P>
                </div>
                <div className="rounded-none bg-zinc-50 border border-zinc-300 p-5 sm:p-6 shadow-sm">
                  <H4>Hardware Anchor Logic</H4>
                  <P>
                    Door handles, escutcheon plates, deadbolts, and hinges each occupy a fixed position relative to the lock stile or hinge stile edge and a fixed height from the floor. The configurator reads these as rule-driven offsets. Changing door height does not move hardware. Changing handing (left-hand or right-hand) mirrors the stile assignment and flips all anchor offsets.
                  </P>
                </div>
              </div>

              <Delivers label="Technical Note · Basis Texture Compression">
                PlayCanvas Basis compressed textures reduce wood grain PBR maps from 8MB to under 1MB per material with no visible quality loss on mobile. This keeps the full configurator under 3MB on first load. Source:{' '}
                <ExtDark href={LINKS.basisCompression}>PlayCanvas Texture Compression Documentation</ExtDark>.
              </Delivers>
            </article>

            {/* 03 */}
            <article className="py-10 sm:py-14 border-b border-zinc-200">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-10 items-start md:items-center mb-8">
                <div>
                  <EntryHead n="03" pill="Materials & Shaders" title="Wood Species, Patina Metals and Frosted Glass in PlayCanvas WebGL">
                    <P className="mb-4">
                      Material fidelity is what separates a configurator that closes sales from one that clients ignore. Luxury door buyers are comparing against physical showroom visits. The WebGL render needs to hold up under that comparison.
                    </P>
                    <P>
                      Three wood species account for most of the luxury entry door market in North America and the UK, each tuned with calibrated roughness and normal depth so grain character holds up under changing lighting environments.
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
                  <H4>Wood Species PBR Calibration</H4>
                  <DataTable
                    icon={FiLayers}
                    title="Wood Species PBR Calibration"
                    cols={[
                      { key: 'species', label: 'Wood Species', span: 2 },
                      { key: 'visual', label: 'Base Character', span: 4 },
                      { key: 'pbr', label: 'PBR Parameters', span: 3, strong: true },
                      { key: 'shader', label: 'Grain & Normal Detail', span: 3 },
                    ]}
                    rows={woodSpeciesRows}
                  />
                </div>

                <Delivers label="Performance Target">
                  Three wood species, three glass variants, and four hardware finishes delivered under 3MB total asset payload on a mid-range mobile device using{' '}
                  <ExtDark href={LINKS.basisCompression}>PlayCanvas Basis texture compression</ExtDark> and{' '}
                  <ExtDark href={LINKS.dracoCompression}>Draco mesh compression</ExtDark> on door geometry.
                </Delivers>

                <div>
                  <H4>Patina Metal Finishes (Luxury Hardware)</H4>
                  <P className="mb-3">Hardware finishes most requested in the luxury segment:</P>
                  <DataTable
                    icon={FiSliders}
                    title="Patina Metal Finishes"
                    cols={[
                      { key: 'finish', label: 'Hardware Finish', span: 3 },
                      { key: 'tone', label: 'Visual Profile', span: 3 },
                      { key: 'pbr', label: 'PBR Values', span: 3, strong: true },
                      { key: 'detail', label: 'Shader Behaviour', span: 3 },
                    ]}
                    rows={patinaMetalRows}
                  />
                </div>

                <div className="rounded-none bg-zinc-50 border border-zinc-300 p-5 sm:p-6 shadow-sm">
                  <H4>Glass Options (Refractive Transmission Shaders)</H4>
                  <P className="mb-4">
                    Glass in a door configurator is a transmission material, not a surface material. PlayCanvas supports a refractive transmission shader that handles:
                  </P>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs sm:text-sm">
                    <Check title="Clear tempered">Full transmission, slight green tint at edge. IOR 1.52.</Check>
                    <Check title="Frosted">Sandblasted appearance via roughness on the transmission path. Privacy without opacity.</Check>
                    <Check title="Reed glass">Vertical cylindrical distortion via a normal map on the transmission surface.</Check>
                    <Check title="Leaded / decorative">Rendered as a separate opaque geometry layer with colored glass sections.</Check>
                  </div>
                </div>
              </div>
            </article>

            {/* 04 */}
            <article className="py-10 sm:py-14 border-b border-zinc-200">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-10 items-start md:items-center mb-8">
                <div>
                  <EntryHead n="04" pill="Spec Export & CPQ" title="Automated Dealer Spec Sheets and Rough-Opening Exports">
                    <P>
                      A configurator that produces only a screenshot is a visualization tool. A configurator that produces a machine-readable spec document is a sales tool. The difference determines whether it shortens the quote cycle or just looks good on the website.
                    </P>
                  </EntryHead>
                  <H4>What the Spec Export Contains</H4>
                  <P className="mb-3">
                    Every configuration session should generate a downloadable PDF spec sheet and a structured data payload. The PDF contains:
                  </P>
                  <div className="space-y-2 text-xs sm:text-sm">
                    <Check title="Door dimensions">Width, height, thickness, rough-opening width, rough-opening height.</Check>
                    <Check title="Handing">LH or RH, swing direction (inswing or outswing).</Check>
                    <Check title="Wood species and finish specification">Exact species code, stain tone, and sheen level.</Check>
                    <Check title="Glass specification">Glass type, size, and position within the door.</Check>
                    <Check title="Hardware SKUs">Handle set model, finish, deadbolt model, hinge size and quantity, threshold specification.</Check>
                    <Check title="Transom and sidelite dimensions">Exact rough-opening breakdown if selected.</Check>
                    <Check title="Lead time estimate">Calculated dynamically based on species and hardware availability.</Check>
                  </div>
                </div>
                <div className="md:order-first">
                  <Frame
                    src={windowConfigImg}
                    cap="Full-height walnut doors, fluted wood millwork, brass accents, and black-framed architectural glazing — every dimension and hardware SKU exported cleanly to spec"
                    alt="Luxury foyer featuring double-height walnut doors, fluted architectural millwork, brass trim, and floor-to-ceiling framed glass"
                  />
                </div>
              </div>

              <H4>CRM and Dealer Portal Integration</H4>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                {integrationRows.map((item, idx) => (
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

              <Delivers label="Proven Quote-Handoff Architecture">
                Elipse Studio has implemented quote-handoff pipelines for B2B configurators connecting PlayCanvas front ends to CRM and CPQ back ends. The architecture is the same regardless of door, window, or millwork product type.
              </Delivers>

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
                  <EntryHead n="05" pill="Implementation Roadmap" title="Phased Rollout for Door and Window Manufacturers">
                    <P className="mb-4">
                      The most common mistake a building products manufacturer makes when evaluating a 3D configurator is scoping the first build too broadly. Starting with the full product catalog produces a 12-month project, a large budget, and a tool that is live after the sales team has already moved on.
                    </P>
                    <P>
                      The correct approach is a single flagship collection that proves the concept against one revenue-generating product line before expanding.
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
                    <div className="flex items-center justify-between gap-2 mb-3 pb-3 border-b border-zinc-300">
                      <span className="font-serif font-bold text-lg text-zinc-900">{p.phase}</span>
                      <span
                        className="px-2.5 py-1 rounded-none font-mono text-[11px] font-bold uppercase tracking-wider"
                        style={{ backgroundColor: '#0B0D14', color: '#FFFFFF' }}
                      >
                        {p.timeline}
                      </span>
                    </div>
                    <div className="space-y-2.5 text-xs sm:text-sm">
                      {p.items.map((item) => (
                        <Check key={item}>{item}</Check>
                      ))}
                    </div>
                  </div>
                ))}
              </div>

              <Delivers label="Realistic Timeline">
                Phase 1 builds in 10 to 14 weeks depending on asset preparation time. The largest variable is not engineering — it is the time required to produce accurate PBR textures from physical material samples. Manufacturers who already have photogrammetry-quality wood and hardware photographs move significantly faster.
              </Delivers>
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

            {/* FAQ */}
            <article className="py-10 sm:py-14 border-b border-zinc-200">
              <div className="max-w-4xl mx-auto">
                <div className="text-center mb-8 sm:mb-10">
                  <EntryHead n="06" pill="FAQ" title="Frequently Asked Questions" center>
                    <P className="max-w-2xl mx-auto">
                      Key technical and commercial answers on mobile WebGL performance, PBR wood fidelity, custom parametric sizing, and scoping.
                    </P>
                  </EntryHead>
                </div>

                <div className="space-y-3 text-left">
                  {FAQS.map((f, idx) => {
                    const isOpen = openFaq === idx;
                    return (
                      <div
                        key={f.q}
                        className={`rounded-none border transition-all duration-300 overflow-hidden ${
                          isOpen
                            ? 'bg-white border-zinc-900 shadow-sm'
                            : 'bg-zinc-50 border-zinc-300 hover:bg-white hover:border-zinc-500'
                        }`}
                        style={isOpen ? { borderLeftWidth: '4px', borderLeftColor: '#3558D4' } : undefined}
                      >
                        <button
                          type="button"
                          onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                          aria-expanded={isOpen}
                          className="w-full px-5 sm:px-6 py-4 sm:py-5 flex items-center justify-between gap-4 text-left cursor-pointer"
                        >
                          <div className="flex items-center gap-3.5 sm:gap-4 min-w-0">
                            <span
                              className="w-8 h-8 rounded-none font-mono text-xs font-bold flex items-center justify-center shrink-0 transition-colors duration-300"
                              style={
                                isOpen
                                  ? { backgroundColor: '#3558D4', color: '#FFFFFF' }
                                  : { backgroundColor: '#E4E4E7', color: '#18181B' }
                              }
                            >
                              {String(idx + 1).padStart(2, '0')}
                            </span>
                            <span className="font-sans font-semibold text-sm sm:text-base text-zinc-900 leading-snug">
                              {f.q}
                            </span>
                          </div>
                          <span
                            className={`w-8 h-8 rounded-none border flex items-center justify-center shrink-0 transition-all duration-300 ${
                              isOpen ? 'rotate-180' : ''
                            }`}
                            style={
                              isOpen
                                ? { backgroundColor: '#EFF6FF', borderColor: '#3558D4', color: '#3558D4' }
                                : { backgroundColor: '#FFFFFF', borderColor: '#D4D4D8', color: '#52525B' }
                            }
                          >
                            <FiChevronDown className="text-base" />
                          </span>
                        </button>

                        <div
                          className={`grid transition-all duration-300 ease-out ${
                            isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                          }`}
                        >
                          <div className="overflow-hidden">
                            <div className="px-5 sm:px-6 pb-5 sm:pb-6 pt-0 sm:pl-[4.5rem]">
                              <div className="border-t border-zinc-200 pt-3.5">
                                <P>
                                  {f.a}
                                  {f.hasContactLink && (
                                    <>
                                      {' '}
                                      Book at <Int href="/contact">elipsestudio.com/contact</Int>.
                                    </>
                                  )}
                                </P>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </article>

          </div>
        </section>

        {/* ══════ CTA ══════ */}
        <section className="py-10 sm:py-16 bg-white">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="font-serif font-medium text-2xl sm:text-3xl md:text-4xl text-zinc-900 leading-tight mb-4">
              Ready to Replace 2D Elevations &amp; Spec Binders?
            </h2>
            <p className="text-zinc-600 font-sans text-xs sm:text-sm md:text-base leading-relaxed mb-8 max-w-2xl mx-auto">
              Book a 15-minute scoping call to review your flagship door, millwork, or glazing collection, PBR material scope, parametric rules, and HubSpot or dealer portal integration.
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
                3D interactive experience agency delivering PlayCanvas WebGL configurators, Unreal Engine 5 simulations, architectural visualization, and B2B CPQ pipelines for clients in the US, UK, and Australia.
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
