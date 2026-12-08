'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { FiCopy, FiCheck, FiArrowRight, FiZap, FiLayers, FiSliders } from 'react-icons/fi';
import Header from '../layouts/Header';
import Footer from '../layouts/Footer';
import { getImgSrc } from '../../utils/api';

// Real Elipse Studio automotive configurator assets (each used once).
import _heroImg from '../../assets/About-page/newkia.webp';
import _builderImg from '../../assets/About-page/bean-trailor.webp';
import _ue5Img from '../../assets/About-page/volvo-s90-ue5-hero.webp';
import _webglCardImg from '../../assets/About-page/golf-1.webp';
import _ue5CardImg from '../../assets/About-page/volvo (4).webp';
import _paintImg from '../../assets/About-page/volvo (5).webp';
import _cockpitImg from '../../assets/About-page/volvo (6).webp';

const heroImg = getImgSrc(_heroImg);
const builderImg = getImgSrc(_builderImg);
const ue5Img = getImgSrc(_ue5Img);
const webglCardImg = getImgSrc(_webglCardImg);
const ue5CardImg = getImgSrc(_ue5CardImg);
const paintImg = getImgSrc(_paintImg);
const cockpitImg = getImgSrc(_cockpitImg);

const CALENDLY_URL = 'https://calendly.com/bilal-lania-elipsestudio/15-mins-meeting';

const LINKS = {
  substrate: 'https://dev.epicgames.com/documentation/en-us/unreal-engine/substrate-materials-in-unreal-engine',
  playcanvasMaterials: 'https://developer.playcanvas.com/user-manual/graphics/physical-rendering/physical-materials/',
  hubspotDeals: 'https://developers.hubspot.com/docs/api/crm/deals',
  salesforceApi: 'https://developer.salesforce.com/docs/apis',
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
        alt={alt || cap || 'Automotive 3D configurator by Elipse Studio'}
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

const staticCannotShow = [
  ['Metallic flake in motion', 'A paint chip cannot show how a metallic base coat shifts as light and viewing angle change. A buyer commissioning a six-figure car needs to see exactly that.'],
  ['Side-by-side finish comparison', 'Frozen Silver Matte next to Moonbeam Pearl, swapped in real time, answers a question no swatch book can.'],
  ['Carbon weave and trim finish', 'High gloss, satin and matte carbon read very differently once the buyer can zoom into a real panel.'],
  ['Leather, stitching and dashboard palette', 'Cognac leather against Cioccolato or Grigio Medio stitching only resolves when the whole cockpit is visible together.'],
  ['Wheel offset against the body', 'Diameter, finish and offset need to be judged on the car, not on a catalog page.'],
];

const stackRows = [
  { factor: 'Vehicle price point', webgl: 'Under $80K / production volume', ue5: '$150K and above / bespoke' },
  { factor: 'Visual requirement', webgl: 'Accurate PBR, real-time switching', ue5: 'Film-quality path trace, Lumen GI' },
  { factor: 'Mobile reach', webgl: 'Essential (showroom floor, trade shows)', ue5: 'Desktop preferred, mobile possible' },
  { factor: 'Server budget', webgl: 'Zero recurring cost', ue5: '$1.50 to $4.00 per concurrent session/hr' },
  { factor: 'Build timeline', webgl: '10 to 16 weeks', ue5: '16 to 24 weeks' },
  { factor: 'Buyer session length', webgl: '5 to 15 minutes, repeat visits', ue5: '20 to 45 minutes, single guided session' },
  { factor: 'CRM integration', webgl: 'Standard webhook to HubSpot / Salesforce', ue5: 'Custom build-sheet output via API' },
];

const materialCards = [
  {
    name: 'Metallic flake paint',
    webgl: 'PBR gloss, metallic and baked HDR environment maps. Accurate enough for confident color decisions and instant to switch.',
    ue5: 'Substrate layered materials simulate base absorption, flake distribution and clearcoat refraction, so each flake catches light as the camera moves.',
  },
  {
    name: 'Carbon weave',
    webgl: 'Tileable normal map plus an anisotropic highlight that shifts along the fiber. 2048 px tiles minimum for close-ups.',
    ue5: 'Same material logic with ray-traced reflections. High gloss, satin and matte are authored as separate PBR sets, not a gloss slider.',
  },
  {
    name: 'Leather and stitching',
    webgl: 'Scanned normal map, roughness that varies across grain, baked AO in seams. Stitching via normal-map displacement.',
    ue5: 'Same maps, with stitching modeled as real Nanite geometry for close-up cockpit views.',
  },
];

const ruleRows = [
  { rule: 'Physical clearance', enforces: 'Wheel offset versus brake caliper and suspension travel, checked per SKU pair.', example: '20 inch +40 mm wheel hidden when the caliper would foul the barrel' },
  { rule: 'Finish compatibility', enforces: 'Exclusion pairs between options that cannot coexist.', example: 'Carbon roof panel excludes panoramic glass' },
  { rule: 'Bundles and forced inclusions', enforces: 'Parent packages add engineered-together parts automatically.', example: 'Carbon aero package adds mirrors, splitter and wing inserts' },
  { rule: 'Regional compliance', enforces: 'Option set filtered by delivery market at session start.', example: 'CARB (California), IVA (UK), ADR (Australia)' },
];

const buildSheetItems = [
  'Base vehicle model and year',
  'Every selected option by SKU, description and pricing tier',
  'Automatically included bundle items with their SKUs and prices',
  'Validation status: every selection confirmed as rule-valid',
  'Delivery market and the regional compliance set applied',
  'Total build price at the time of specification',
  'Session metadata: duration, number of changes, final selection timestamp',
  'A rendered preview image of the final specification',
];

const integrationSteps = [
  { channel: 'Configurator', tag: 'Build-Sheet JSON', flow: 'Exports a validated specification the moment the buyer clicks Save My Build.' },
  { channel: 'CRM Record', tag: 'HubSpot / Salesforce', flow: 'Webhook creates the contact and a deal at Specification Complete, Deposit Pending, with the build-sheet and preview attached.' },
  { channel: 'Deposit', tag: 'Stripe Payment Link', flow: 'Reserve My Build Slot generates a link with the build-sheet ID in the payment metadata.' },
  { channel: 'Pipeline Update', tag: 'Webhook', flow: 'Payment confirmation moves the deal to Deposit Received, Production Queued.' },
  { channel: 'Team Alert', tag: 'Slack / Email', flow: 'The builder is notified the moment the deposit clears, with the full specification.' },
  { channel: 'Buyer Email', tag: 'Automated', flow: 'Build-sheet PDF, preview render, slot reference number and delivery timeline.' },
];

const faqs = [
  {
    q: 'Should an automotive dealership or restomod builder choose PlayCanvas WebGL or Unreal Engine 5 Pixel Streaming?',
    a: 'Choose PlayCanvas WebGL for 60 fps mobile-first switching with zero recurring server fees on production trims and showroom kiosks. Choose Unreal Engine 5 Pixel Streaming for ultra-luxury or $150,000+ bespoke restomod builds where path-traced metallic flake, Lumen lighting, and long guided sessions drive the deposit.',
  },
  {
    q: 'How fast does rule validation run inside a complex automotive configurator?',
    a: 'Using a JSON dependency graph, option validation evaluates in under 2 ms for configurations of up to 500 option nodes, preventing incompatible wheel offsets, brake clearances, or trim combinations before a build-sheet is generated.',
  },
  {
    q: 'Can a 3D automotive configurator connect directly to HubSpot, Salesforce, and Stripe deposits?',
    a: 'Yes. Confirmed build-sheets export via webhook directly into HubSpot Deals API v3 or Salesforce REST API, and can attach a Stripe payment link for build-slot deposits.',
  },
  {
    q: 'How long does it take to build a custom automotive 3D configurator?',
    a: 'PlayCanvas WebGL automotive configurators typically take 10 to 16 weeks, while full Unreal Engine 5 Pixel Streaming builds take 16 to 24 weeks depending on vehicle count and custom CRM integration scope.',
  },
];

const RELATED_LINKS = [
  { href: '/project/kia-configurator', label: 'KIA Sportage Configurator' },
  { href: '/project/volvo-configurator', label: 'Volvo S90 Pixel Streaming Configurator' },
  { href: '/services/3d-product-configurators', label: '3D Product Configurators' },
  { href: '/portfolio', label: 'Browse Our Portfolio' },
];

const AutomotiveRestomodConfiguratorArticle = () => {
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
    'AUTOMOTIVE 3D CONFIGURATOR', '✦', 'RESTOMOD CAR BUILDER', '✦', 'UE5 PIXEL STREAMING', '✦',
    'PLAYCANVAS WEBGL', '✦', 'CAR PAINT PBR SHADER', '✦', 'BUILD-SHEET TO CRM', '✦',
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
              <span style={{ color: '#4169E1' }}>Unreal Engine 5 and WebGL Automotive Configurators</span> for Dealerships and Restomod Builders
            </h1>

            <p className="text-base sm:text-lg md:text-xl font-semibold text-zinc-800 max-w-2xl mb-3 px-3 leading-snug">
              Paint Shaders, Trim Bundles and Studio Lighting: The 2027 Guide
            </p>

            <p className="text-[11px] sm:text-xs font-semibold tracking-widest uppercase text-neutral-500 mb-2 px-2">
              By Bilal Lania · Elipse Studio · December 3, 2026
            </p>
            <p className="text-[11px] sm:text-xs font-semibold tracking-widest uppercase text-neutral-500 mb-6 sm:mb-8 px-2">
              Reading time: 12 minutes · Markets: US, UK, Australia
            </p>

            <div className="w-full max-w-4xl lg:max-w-5xl mx-auto px-2 sm:px-4 mb-8 sm:mb-10 relative">
              <div className="absolute inset-0 max-w-3xl mx-auto bg-blue-100/60 rounded-full blur-3xl -z-10 pointer-events-none" />
              <div className="relative w-full aspect-video rounded-2xl sm:rounded-3xl overflow-hidden shadow-2xl border-2 sm:border-4 border-white bg-black z-10">
                <img
                  src={heroImg}
                  alt="Real-time 3D automotive configurator showing paint, wheels and trim options"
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
                data-track-id="article-calendly-auto-restomod-1"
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
                href="/project/kia-configurator"
                className="text-xs sm:text-sm font-semibold underline transition-opacity hover:opacity-80"
                style={{ color: '#FFFFFF' }}
              >
                KIA Sportage Case Study ↗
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
              data-track-id="article-calendly-auto-restomod-1-mobile"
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
              <div className="italic text-[#2563EB] text-sm sm:text-base mb-2 font-serif">TL;DR</div>
              <p className="text-base sm:text-lg text-zinc-700 leading-relaxed font-sans mb-3">
                Nobody wants to wire a deposit on a $150,000 to $400,000 bespoke car after looking at a PDF and a couple of paint chips. Buyers want to see their exact metallic flake, carbon weave, wheel offset, and stitched leather cockpit in real time before they sign.
              </p>
              <p className="text-xs sm:text-sm md:text-base text-zinc-600 leading-relaxed font-sans">
                We build automotive configurators on two main stacks depending on what you sell: PlayCanvas WebGL for instant 60 fps mobile and browser switching with zero server fees, and Unreal Engine 5 Pixel Streaming when you need film-grade ray-traced paint from the cloud. Here is how we pick the right stack, wire up rule validation and CRM deposits, and ship a configurator your sales team can actually close deals with.
              </p>
            </div>
            <div className="bg-zinc-50 border border-zinc-300 p-3 sm:p-5 rounded-none relative shadow-sm">
              <p className="text-[10px] sm:text-xs uppercase font-bold tracking-wider text-zinc-500 mb-3">Scoping Snapshot · Automotive 3D Configurators</p>
              <div className="grid grid-cols-2 gap-3">
                <Stat v="$0" l="Server Fees" s="Client-side PlayCanvas WebGL" />
                <Stat v="60 fps" l="WebGL on Mobile" s="Paint and trim switching" />
                <Stat v="Under 50 ms" l="Streaming Latency" s="UE5 Pixel Streaming, good connection" />
                <Stat v="Under 2 ms" l="Rule Evaluation" s="Per selection, up to 500 options" />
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
                  <EntryHead n="01" pill="The Deposit Problem" title="Why Bespoke Auto and Restomod Buyers Need Interactive 3D Before Putting Down a Deposit">
                    <P className="mb-4">
                      Getting the deposit is always the hardest part of a custom car sale. Your buyer is not picking a standard showroom trim off a lot; they are commissioning a car that has not been built yet, and trusting that their paint, leather, and wheel choices will actually look good together.
                    </P>
                    <P className="mb-4">
                      Static renders do not rotate under different lighting, and physical swatch books cannot show Frozen Silver Matte next to Moonbeam Pearl on the full body. On a restomod with 40 to 80 paint options, wheel offsets, brake packages, and interior stitch colors, that uncertainty stalls buyers right before they pay.
                    </P>
                  </EntryHead>
                </div>
                <Frame
                  src={builderImg}
                  cap="A bespoke 3D builder lets buyers specify, validate and commit before any deposit is taken"
                  alt="Bean Trailer real-time 3D builder by Elipse Studio"
                />
              </div>

              <div className="mt-6">
                <H4>What a Swatch Book and Static Render Cannot Show</H4>
                <div className="space-y-2.5 text-xs sm:text-sm">
                  {staticCannotShow.map(([title, text]) => (
                    <Check key={title} title={title}>{text}</Check>
                  ))}
                </div>
              </div>

              <Delivers label="Configurator as Commitment Device">
                After 25 minutes of building their own specification, the buyer has already decided emotionally, and the deposit becomes a formality.
              </Delivers>

              <P className="mt-5 max-w-3xl">
                The same session also validates the build. The buyer sees that the wheel offset clears the caliper and that the paint does not conflict with the carbon package. The build-sheet that comes out is a confirmed order that goes straight to the shop floor, not a starting point for negotiation. The US, UK and Australian bespoke markets, where buyers already expect luxury digital experiences, make this a structural advantage for the builder who offers it first.
              </P>
            </article>

            {/* 02 */}
            <article className="py-10 sm:py-14 border-b border-zinc-200">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-10 items-start md:items-center mb-8">
                <div>
                  <EntryHead n="02" pill="Choosing the Stack" title="PlayCanvas WebGL vs Unreal Engine 5 Pixel Streaming for Automotive">
                    <P className="mb-4">
                      We get asked all the time whether PlayCanvas WebGL or Unreal Engine 5 Pixel Streaming is better. Honestly, neither one wins every project. It comes down to your car&apos;s price point, where buyers use it, and whether you want recurring GPU server costs.
                    </P>
                  </EntryHead>
                </div>
                <div className="md:order-first">
                  <Frame
                    src={ue5Img}
                    cap="Volvo S90 configurator streamed with Unreal Engine 5 Pixel Streaming"
                    alt="Volvo S90 Unreal Engine 5 Pixel Streaming configurator by Elipse Studio"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
                <div className="rounded-none bg-zinc-50 border border-zinc-300 p-5 sm:p-6 shadow-sm">
                  <img src={webglCardImg} alt="PlayCanvas WebGL golf cart 3D configurator by Elipse Studio" loading="lazy" decoding="async" className="w-full aspect-video object-cover mb-4 border border-zinc-300" />
                  <H4>PlayCanvas WebGL: Instant and Mobile-First</H4>
                  <P className="mb-3">
                    PlayCanvas runs entirely in the browser on the WebGL API. There is no plugin, no app download and no streaming latency. A mid-range phone holds 60 fps while the buyer taps a swatch and sees the car update instantly, and once assets sit on a CDN there is zero ongoing server cost.
                  </P>
                  <P>
                    The ceiling is physical: real-time PBR, image-based lighting and screen-space reflections, but no path tracing on a mobile GPU. Flake sparkle, leather subsurface scatter and brushed-metal anisotropy are approximated. See it live in our <Int href="/project/kia-configurator">KIA Sportage configurator</Int>.
                  </P>
                </div>
                <div className="rounded-none bg-zinc-50 border border-zinc-300 p-5 sm:p-6 shadow-sm">
                  <img src={ue5CardImg} alt="Volvo S90 Unreal Engine 5 Pixel Streaming configurator by Elipse Studio" loading="lazy" decoding="async" className="w-full aspect-video object-cover mb-4 border border-zinc-300" />
                  <H4>UE5 Pixel Streaming: Fidelity Is the Sale</H4>
                  <P className="mb-3">
                    Unreal Engine 5 renders on a cloud GPU with Lumen global illumination and Nanite geometry, then streams the frames over WebRTC at 1080p or 4K. Perceived latency stays under 50 ms on a good connection. Buyers see ray-traced reflections, accurate caustics on headlamp glass and true tri-coat pearl behavior.
                  </P>
                  <P>
                    The cost is ongoing GPU compute, typically $1.50 to $4.00 per hour per concurrent session on AWS g4dn or g5 instances. See it in our <Int href="/project/volvo-configurator">Volvo S90 Pixel Streaming configurator</Int>.
                  </P>
                </div>
              </div>

              <div className="mt-8">
                <DataTable
                  icon={FiLayers}
                  title="Decision Framework"
                  cols={[
                    { key: 'factor', label: 'Decision Factor', span: 3 },
                    { key: 'webgl', label: 'PlayCanvas WebGL', span: 4, strong: true },
                    { key: 'ue5', label: 'UE5 Pixel Streaming', span: 5, strong: true },
                  ]}
                  rows={stackRows}
                />
              </div>

              <Delivers label="Rule of Thumb">
                Choose PlayCanvas WebGL when mobile reach and volume matter: showroom floors, trade shows, production variants. Choose UE5 Pixel Streaming when the visual is the sale: ultra-luxury builds, restomod pre-sales and bespoke upfitters with long, guided sessions.
              </Delivers>
            </article>

            {/* 03 */}
            <article className="py-10 sm:py-14 border-b border-zinc-200">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-10 items-start md:items-center mb-8">
                <div>
                  <EntryHead n="03" pill="Materials & Shaders" title="Metallic Flake Paint, Carbon Weave and Interior Cockpit Views">
                    <P className="mb-4">
                      On a bespoke car build, three materials make or break whether the configurator feels real: paint, carbon fiber, and leather. If those look plasticky or flat, buyers stop trusting the preview.
                    </P>
                  </EntryHead>
                </div>
                <Frame
                  src={paintImg}
                  cap="Paint, trim and cockpit materials authored as calibrated PBR sets per engine"
                  alt="Automotive paint and interior PBR materials in a real-time configurator"
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                {materialCards.map((m) => (
                  <div key={m.name} className="rounded-none bg-zinc-50 border border-zinc-300 p-5 sm:p-6 flex flex-col shadow-sm">
                    <div className="font-serif font-bold text-lg text-zinc-900 mb-3 pb-3 border-b border-zinc-300">{m.name}</div>
                    <p className="font-bold text-xs uppercase tracking-wider text-zinc-900 mb-1.5">In WebGL</p>
                    <P className="mb-4">{m.webgl}</P>
                    <p className="font-bold text-xs uppercase tracking-wider text-zinc-900 mb-1.5">In UE5</p>
                    <P>{m.ue5}</P>
                  </div>
                ))}
              </div>

              <Delivers label="Why Paint Is the Hardest Material">
                A production metallic is a pigment layer, a flake layer in suspension, a clearcoat that acts as a refractive lens, and on tri-coat pearls a mid-coat that shifts hue at oblique angles. UE5&apos;s Substrate multi-layer material system reproduces that stack. In WebGL we approximate it accurately enough for confident color decisions, with every finish authored as its own PBR set rather than a slider.
              </Delivers>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-10 items-start md:items-center mt-8">
                <div>
                  <H4>Interior Cockpit: Where the Sale Is Completed</H4>
                  <P className="mb-3">
                    A buyer who has chosen paint and wheels needs the interior to feel coherent: leather that works with the paint, stitching that accents the trim, and a dashboard insert in wood, aluminum, carbon or Alcantara that resolves the palette.
                  </P>
                  <P>
                    Leather materials combine a base color map, a normal map from real leather scans, a roughness map that varies across grain ridges and pores, and baked ambient occlusion in the seams. At cockpit viewing distances the WebGL and UE5 approaches read as equivalent to the eye.
                  </P>
                </div>
                <Frame
                  src={cockpitImg}
                  cap="Interior cockpit views let buyers judge leather, stitching and trim as one palette"
                  alt="Car interior cockpit rendered in a real-time 3D configurator"
                />
              </div>
            </article>

            {/* 04 */}
            <article className="py-10 sm:py-14 border-b border-zinc-200">
              <EntryHead n="04" pill="Rule Validation" title="Trim Bundles, Wheel Offsets and Rule Validation">
                <P className="mb-4 max-w-4xl">
                  A 3D configurator without rule validation creates expensive headaches for your shop floor. If a buyer can pick a wheel offset that hits the brake caliper, or pair two packages that cannot be built together, your sales team ends up apologizing and re-quoting by hand. A real rule engine turns a cool 3D viewer into a reliable sales tool.
                </P>
              </EntryHead>

              <DataTable
                icon={FiSliders}
                title="Production Rule Categories"
                cols={[
                  { key: 'rule', label: 'Rule Type', span: 3 },
                  { key: 'enforces', label: 'What It Enforces', span: 5 },
                  { key: 'example', label: 'Example', span: 4, strong: true },
                ]}
                rows={ruleRows}
              />

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8 mt-8">
                <div className="rounded-none bg-zinc-50 border border-zinc-300 p-5 sm:p-6 shadow-sm">
                  <H4>How the Rule Engine Works</H4>
                  <P className="mb-3">
                    Rules are authored as a JSON dependency graph. Each node is an option SKU, and each edge is a dependency type: requires, excludes, triggers or regional. The tree is evaluated on every selection, client-side for WebGL builds and server-side for Pixel Streaming, in under 2 ms for configurations of up to 500 option nodes.
                  </P>
                  <P>
                    Clearance rules are encoded as a compatibility matrix: each wheel SKU carries a minimum caliper-to-barrel clearance, and each brake package a maximum caliper depth.
                  </P>
                </div>
                <div className="rounded-none bg-zinc-50 border border-zinc-300 p-5 sm:p-6 shadow-sm">
                  <H4>What the Buyer Sees</H4>
                  <P className="mb-3">
                    Nothing, when it works. There are no error popups: invalid options are simply unavailable, and forced inclusions appear in the build summary with a visual confirmation that they were added automatically.
                  </P>
                  <P>
                    Attempts to submit an invalid combination by URL manipulation or API access return an explicit validation error with a reason code instead of accepting it.
                  </P>
                </div>
              </div>
            </article>

            {/* 05 */}
            <article className="py-10 sm:py-14 border-b border-zinc-200">
              <EntryHead n="05" pill="Build-Sheet & CRM" title="Direct Build-Sheet, CRM and Deposit Integration">
                <P className="mb-4 max-w-4xl">
                  Once a buyer spends 30 minutes dialing in their dream spec, the worst thing you can do is make them wait three days for a manual PDF quote. If you collapse that hand-off from days to minutes, you catch them while excitement is highest.
                </P>
              </EntryHead>

              <H4>What a Production Build-Sheet Contains</H4>
              <div className="space-y-2 text-xs sm:text-sm mb-8">
                {buildSheetItems.map((item) => (
                  <Check key={item}>{item}</Check>
                ))}
              </div>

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

              <Delivers label="Illustrative Workflow Example: A Restomod Sale in One Sitting">
                The buyer spends 28 minutes building a specification, the rule engine confirms every option is buildable, and Save My Build creates the deal in HubSpot. They click Reserve My Build Slot, pay a $15,000 deposit through Stripe, and the deal moves to Deposit Received. The production team gets the build-sheet instantly, and nothing is transcribed by hand.
              </Delivers>

              <P className="mt-5 max-w-3xl">
                The HubSpot integration uses the <Ext href={LINKS.hubspotDeals}>Deals API v3</Ext> with custom properties mapped to the build-sheet fields and a private app token stored server-side, never exposed in the browser. Salesforce uses the standard <Ext href={LINKS.salesforceApi}>REST API</Ext> for opportunity creation.
              </P>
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
                Explore Elipse Studio Automotive Configurators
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
                <Int href="/contact">book a 15-minute scoping call</Int> with our engineering team.
              </P>
            </article>

          </div>
        </section>

        {/* ══════ CTA ══════ */}
        <section className="py-10 sm:py-16 bg-white">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="font-serif font-medium text-2xl sm:text-3xl md:text-4xl text-zinc-900 leading-tight mb-4">
              Ready to Scope Your Automotive Configurator?
            </h2>
            <p className="text-zinc-600 font-sans text-xs sm:text-sm md:text-base leading-relaxed mb-4 max-w-2xl mx-auto">
              Every Elipse Studio automotive configurator starts with a Technical Scoping Call. In 15 minutes we establish which stack fits your vehicle and buyer profile, what your model library needs in polygon budget and material authoring, and how your CRM and payment integration should work.
            </p>
            <p className="text-zinc-600 font-sans text-xs sm:text-sm md:text-base leading-relaxed mb-8 max-w-2xl mx-auto">
              We come with a quote range, a build timeline estimate and references from production builds at comparable price points. If you are a restomod builder losing deposit-stage deals, a dealership whose special-order buyers feel underserved, or an upfitter still sending PDF renders, this is the conversation to start.
            </p>

            <div className="grid grid-cols-2 sm:flex sm:flex-row items-stretch sm:items-center justify-center gap-3 max-w-md sm:max-w-2xl mx-auto">
              <a
                data-track-id="article-calendly-auto-restomod-footer"
                href={CALENDLY_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="col-span-2 w-full sm:w-auto whitespace-nowrap px-6 py-3.5 rounded-full bg-[#3558D4] hover:bg-[#2c49b3] active:scale-95 text-white font-sans font-semibold text-xs sm:text-sm shadow-md hover:shadow-lg transition-all flex items-center justify-center gap-2 cursor-pointer"
              >
                <span>Book a Technical Scoping Call</span>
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
                elipsestudio.com · Automotive 3D Configurators for US, UK and Australian Dealerships and Restomod Builders
              </p>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default AutomotiveRestomodConfiguratorArticle;
