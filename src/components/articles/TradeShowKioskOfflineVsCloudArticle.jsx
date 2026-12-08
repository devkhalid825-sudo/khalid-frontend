'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import {
  FiCopy,
  FiCheck,
  FiArrowRight,
  FiZap,
  FiMonitor,
} from 'react-icons/fi';
import Header from '../layouts/Header';
import Footer from '../layouts/Footer';
import { getImgSrc } from '../../utils/api';

// Images (each used once on this page).
import _heroImg from '../../assets/About-page/aerospace-booth-hero.webp';
import _venueImg from '../../assets/About-page/3D-building.webp';
import _questImg from '../../assets/images/1 (2).webp';
import _specImg from '../../assets/About-page/volvo-ui.webp';
import _reuseImg from '../../assets/About-page/bean-6-hd.webp';

import _tilesImg from '../../assets/About-page/bean-5.webp';

const heroImg = getImgSrc(_heroImg);
const venueImg = getImgSrc(_venueImg);
const questImg = getImgSrc(_questImg);
const specImg = getImgSrc(_specImg);
const reuseImg = getImgSrc(_reuseImg);
const tilesImg = getImgSrc(_tilesImg);

const CALENDLY_URL = 'https://calendly.com/bilal-lania-elipsestudio/15-mins-meeting';

const LINKS = {
  pixelStreaming: 'https://docs.unrealengine.com/5.0/en-US/pixel-streaming-in-unreal-engine/',
  blueprints: 'https://docs.unrealengine.com/5.0/en-US/blueprints-visual-scripting-in-unreal-engine/',
  salesforce: 'https://developer.salesforce.com/docs/atlas.en-us.api_rest.meta/api_rest/',
  hubspot: 'https://developers.hubspot.com/docs/api/crm/contacts',
  gltf: 'https://registry.khronos.org/glTF/specs/2.0/glTF-2.0.html',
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
        alt={alt || cap || 'Interactive 3D configurator built by Elipse Studio'}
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

const Delivers = ({ label = 'The Elipse Approach', children }) => (
  <div
    className="rounded-none p-5 sm:p-6 shadow-sm mt-5 border border-zinc-300 border-l-4 border-l-[#3558D4]"
    style={{ backgroundColor: '#F4F7FF' }}
  >
    <div
      className="flex items-center gap-2.5 font-bold font-sans text-xs sm:text-sm uppercase tracking-wider mb-2"
      style={{ color: '#0F172A' }}
    >
      <FiZap className="text-sm sm:text-base shrink-0" style={{ color: '#2563EB' }} />
      <span style={{ color: '#0F172A' }}>{label}</span>
    </div>
    <p className="text-xs sm:text-sm md:text-base leading-relaxed font-sans" style={{ color: '#334155' }}>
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

const H4 = ({ children, className = '' }) => (
  <h4 className={`font-bold text-sm sm:text-base text-zinc-900 mb-3 ${className}`}>{children}</h4>
);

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
      style={{ backgroundColor: '#F1F5F9', borderBottom: '1px solid #CBD5E1' }}
    >
      {cols.map((c, i) => (
        <div key={c.key} className={spanClass[c.span]} style={{ color: i === 0 || c.strong ? '#0F172A' : '#475569' }}>
          {c.label}
        </div>
      ))}
    </div>
    <div
      className="md:hidden px-4 py-3 text-[11px] font-mono font-bold uppercase tracking-wider flex items-center gap-2"
      style={{ backgroundColor: '#F1F5F9', borderBottom: '1px solid #CBD5E1', color: '#0F172A' }}
    >
      {Icon && <Icon className="w-4 h-4 shrink-0" style={{ color: '#2563EB' }} />}
      <span style={{ color: '#0F172A' }}>{title}</span>
    </div>
    <div className="divide-y divide-zinc-200 font-sans text-xs sm:text-sm">
      {rows.map((row) => (
        <div
          key={row[cols[0].key]}
          className="grid grid-cols-1 md:grid-cols-12 gap-y-1.5 md:gap-x-4 px-5 py-4 items-start md:items-center hover:bg-zinc-50/80 transition-colors"
        >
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

const Split = ({ n, pill, title, intro, frame, frameClass = 'md:pt-6', children }) => (
  <div className={`grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-10 mb-8 ${frame ? 'items-start' : 'items-end'}`}>
    <div>
      <EntryHead n={n} pill={pill} title={title}>
        <P>{intro}</P>
      </EntryHead>
      {frame && children}
    </div>
    {frame ? <div className={frameClass}>{frame}</div> : <div className="mb-6">{children}</div>}
  </div>
);

const deliveryRows = [
  { factor: 'Network dependency', kiosk: 'None', quest: 'None', cloud: 'Full — risky at peak' },
  { factor: 'Visual fidelity', kiosk: 'Highest (4K Lumen)', quest: 'Medium (baked light)', cloud: 'Highest (cloud GPU)' },
  { factor: 'Interaction latency', kiosk: '16ms (direct GPU)', quest: '16ms (onboard chip)', cloud: '40ms+ (unreliable at shows)' },
  { factor: 'Hardware cost/unit', kiosk: '$6,500 to $11,400', quest: '$500 per headset', cloud: 'None (pay per use)' },
  { factor: 'Freight', kiosk: 'Workstation ships', quest: 'Carry-on bag', cloud: 'No hardware to ship' },
  { factor: 'Setup time on-site', kiosk: '30 to 60 min', quest: '10 min', cloud: '30 min + network test' },
  { factor: 'Concurrent users', kiosk: '1 per kiosk', quest: '1 per headset', cloud: 'Scalable (cost per stream)' },
  { factor: 'Best for', kiosk: '4K product config', quest: 'Scale/spatial demos', cloud: 'Remote/boardroom use' },
];

const RELATED_LINKS = [
  { href: '/services/3d-product-configurators', label: '3D Product Configurators' },
  { href: '/blog/unreal-engine-pixel-streaming-vs-standalone-build', label: 'UE5 Pixel Streaming vs Standalone Builds' },
  { href: '/industries/manufacturing', label: 'Manufacturing Industry Work' },
  { href: '/project/volvo-configurator', label: 'Volvo S90 Pixel Streaming Configurator' },
  { href: '/portfolio', label: 'Browse Our Portfolio' },
];

const TradeShowKioskOfflineVsCloudArticle = () => {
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
    '3D TRADE SHOW KIOSKS', '✦', 'OFFLINE UE5 BUILDS', '✦', 'CLOUD PIXEL STREAMING', '✦',
    '4K ATTRACT LOOPS', '✦', 'QR LEAD CAPTURE', '✦', 'UNIFIED ASSET PIPELINE', '✦',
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
              <span style={{ color: '#4169E1' }}>3D Interactive Showrooms and Trade Show Kiosks</span> for Manufacturing and Aerospace Brands
            </h1>

            <p className="text-base sm:text-lg md:text-xl font-semibold text-zinc-800 max-w-3xl mb-3 px-3 leading-snug">
              Offline Builds vs Cloud Streaming (2027 Guide)
            </p>

            <p className="text-[11px] sm:text-xs font-semibold tracking-widest uppercase text-neutral-500 mb-2 px-2">
              By Bilal Lania · Elipse Studio · December 8, 2026
            </p>
            <p className="text-[11px] sm:text-xs font-semibold tracking-widest uppercase text-neutral-500 mb-6 sm:mb-8 px-2">
              Reading time: 5 minutes · Website: elipsestudio.com · Markets: US, UK, Australia
            </p>

            <div className="w-full max-w-4xl lg:max-w-5xl mx-auto px-2 sm:px-4 mb-8 sm:mb-10 relative">
              <div className="absolute inset-0 max-w-3xl mx-auto bg-blue-100/60 rounded-full blur-3xl -z-10 pointer-events-none" />
              <div className="relative w-full aspect-video rounded-2xl sm:rounded-3xl overflow-hidden shadow-2xl border-2 sm:border-4 border-white bg-black z-10">
                <img
                  src={heroImg}
                  alt="Aerospace trade show booth with a large aircraft display screen, scale model and meeting area"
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
                data-track-id="article-calendly-kiosk-1"
                href={CALENDLY_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs sm:text-sm font-semibold underline transition-opacity hover:opacity-80"
                style={{ color: '#FFFFFF' }}
              >
                Book a Scoping Call ↗
              </a>
              <span className="hidden sm:block h-4 w-px" style={{ backgroundColor: '#334155' }} />
              <Link
                href="/services/3d-product-configurators"
                className="text-xs sm:text-sm font-semibold underline transition-opacity hover:opacity-80"
                style={{ color: '#FFFFFF' }}
              >
                3D Configurators ↗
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
              data-track-id="article-calendly-kiosk-1-mobile"
              href={CALENDLY_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="sm:hidden inline-flex items-center justify-center gap-2 w-full max-w-xs px-5 py-3 rounded-full text-xs font-semibold shadow-lg"
              style={{ backgroundColor: '#0B0D14', color: '#FFFFFF' }}
            >
              Book a Scoping Call <FiArrowRight />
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

        {/* ══════ TL;DR ══════ */}
        <section className="py-6 sm:py-8 md:py-10">
          <div className="grid grid-cols-1 md:grid-cols-[1.15fr_0.85fr] gap-6 sm:gap-10 items-center">
            <div className="md:pt-2">
              <div className="italic text-[#2563EB] text-sm sm:text-base mb-2 font-serif">TL;DR — What You Need to Know</div>
              <p className="text-base sm:text-lg text-zinc-800 leading-relaxed font-sans mb-3 font-medium">
                Cloud-streamed 3D demos often struggle at convention centers: the network fills up, the stream stutters and the booth goes quiet at the worst moment.
              </p>
              <P>
                This guide shows manufacturing and aerospace teams when to run offline, when cloud streaming still makes sense, how to design a 4K kiosk, how to capture leads by QR code, and how to reuse the same assets for sales laptops and the web.
              </P>
            </div>
            <div className="bg-zinc-50 border border-zinc-300 p-3 sm:p-5 rounded-none relative shadow-sm">
              <p className="text-[10px] sm:text-xs uppercase font-bold tracking-wider text-zinc-500 mb-3">Booth Snapshot · Offline vs Cloud</p>
              <div className="grid grid-cols-2 gap-3">
                <Stat v="16ms" l="Local GPU Latency" s="60fps, no network in the loop" />
                <Stat v="10 Mbps" l="Per Cloud Stream" s="Plan at least this much" />
                <Stat v="$6.5k–11.4k" l="Kiosk Hardware" s="Per 4K RTX station" />
                <Stat v="3" l="Surfaces, 1 Pipeline" s="Booth, sales laptop, web" />
              </div>
            </div>
          </div>
        </section>

        {/* ══════ JOURNAL ══════ */}
        <section id="journal" className="py-6 sm:py-8 md:py-12 border-t border-zinc-200">
          <div className="max-w-none space-y-0">

            {/* 01 */}
            <article className="py-10 sm:py-14 border-b border-zinc-200">
              <Split
                n="01"
                pill="The Network Problem"
                title="Why Trade Show Wi-Fi Ruins Cloud-Only 3D Demos"
                intro="A live 3D demo keeps buyers at your booth far longer than a video. The problem is that the busiest manufacturing and aerospace shows are exactly where venue networks struggle most."
                frame={<Frame src={venueImg} cap="An interactive 3D building configurator alongside VR — responsive locally even when venue Wi-Fi struggles" alt="Laptop displaying an interactive 3D building configurator with Exterior, Materials, Colors, and View in VR beside a VR headset" />}
              >
                <H4>What Happens at Peak Hours</H4>
                <P className="mb-3 max-w-4xl">
                  When the show floor opens, every cloud display, badge scanner and attendee phone competes for the same upstream bandwidth. A Pixel Streaming session rarely fails cleanly. It degrades: latency climbs, frames drop, and the buyer rotates a model and waits to see it move. At that point they walk to the next booth.
                </P>
                <P className="max-w-4xl">
                  Pixel Streaming runs on WebRTC, which is built for low latency. Unlike Netflix, it cannot buffer far ahead, so packet loss on a crowded network shows up straight away as stutter and blur.
                </P>
              </Split>

              <Delivers label="Plan for the Network You Will Actually Get">
                Budget at least 10 Mbps per concurrent stream and under 100 ms round-trip latency. A dedicated booth line helps, but it is expensive ($500 to $2,000 per day at major US venues), needs booking weeks ahead and can still slow down at peak. See <Ext href={LINKS.pixelStreaming}>Epic&apos;s Pixel Streaming documentation</Ext>.
              </Delivers>
            </article>

            {/* 02 */}
            <article className="py-10 sm:py-14 border-b border-zinc-200">
              <Split
                n="02"
                pill="Delivery Architecture"
                title="Offline Standalone Builds vs Cloud Pixel Streaming"
                intro="The right answer depends on the event, the booth, the content and the network. Here is how to choose."
                frameClass="md:pt-28"
                frame={<Frame src={questImg} cap="A standalone headset lets a buyer explore an engineering model without relying on venue Wi-Fi" alt="Team watching a colleague use a VR headset beside a screen showing a 3D motor assembly" />}
              >
                <H4>Offline Kiosk Builds</H4>
                <P className="mb-3 max-w-4xl">
                  A packaged UE5 build on a local GPU workstation has zero network dependency. Interaction feels immediate because nothing has to travel over the venue network.
                </P>
                <P className="max-w-4xl">
                  A 4K station needs an RTX 4080 or 4090 workstation ($4,000 to $6,000), a 4K touchscreen, an enclosure and a UPS: roughly $6,500 to $11,400 per kiosk, reusable across events for 3 to 4 years.
                </P>
                <div className="mt-8" />
                <H4>Meta Quest 3 Demos</H4>
                <P className="max-w-4xl">
                  When scale matters, the same project can run on Meta Quest 3 so a buyer can stand inside a turbine engine or aircraft interior. Visual quality is lower than an RTX workstation, but a headset costs about $500 and travels in a carry-on bag.
                </P>
                <div className="mt-8" />
                <H4>When Cloud Streaming Still Makes Sense</H4>
                <P className="max-w-4xl">
                  Choose Pixel Streaming for scenes too heavy for local hardware, for boardroom and remote reviews on a reliable connection, or for many simultaneous users. At a show, add an offline fallback that takes over when latency rises.
                </P>
              </Split>

              <H4>Delivery Architecture Decision Table</H4>
              <DataTable
                icon={FiMonitor}
                title="Delivery Architecture Decision Table"
                cols={[
                  { key: 'factor', label: 'Factor', span: 3 },
                  { key: 'kiosk', label: 'Local RTX Kiosk', span: 3, strong: true },
                  { key: 'quest', label: 'Meta Quest 3', span: 3 },
                  { key: 'cloud', label: 'Cloud Pixel Stream', span: 3 },
                ]}
                rows={deliveryRows}
              />
            </article>

            {/* 03 */}
            <article className="py-10 sm:py-14 border-b border-zinc-200">
              <Split
                n="03"
                pill="Kiosk Experience"
                title="Multi-Touch 4K Kiosk UI and Attract-Loop Mode"
                intro="A trade show kiosk has two jobs: pull people in from the aisle, then run a clean demo for one buyer and reset itself for the next."
                frame={<Frame src={tilesImg} cap="Clear option tiles and live pricing keep choices obvious" alt="Bean trailer 3D configurator with option buttons and a live price" />}
              >
                <H4>The Attract Loop</H4>
                <P className="max-w-4xl">
                  After 60 to 90 idle seconds the kiosk plays a pre-rendered 4K cinematic from local storage: product orbits, material changes, cutaways and key specs. The first touch crossfades into the live scene.
                </P>
                <div className="mt-8" />
                <H4>Touch Design and Reset</H4>
                <P className="mb-3 max-w-4xl">
                  Use large touch targets (80x80 pixels or more at 4K), familiar drag and pinch gestures, and visual material tiles instead of dropdowns.
                </P>
                <P className="max-w-4xl">
                  When the idle timer runs out, a 10-second countdown lets the visitor stay. If nobody taps, the kiosk clears contact details, restores the default product and returns to the attract loop. Staff get a separate overlay with kiosk status, recent leads and a force-reset button.
                </P>
              </Split>

              <Delivers label="Build Reference">
                The idle timer and reset sequence are standard Blueprint logic. See <Ext href={LINKS.blueprints}>UE5 Blueprint documentation</Ext>.
              </Delivers>
            </article>

            {/* 04 */}
            <article className="py-10 sm:py-14 border-b border-zinc-200">
              <Split
                n="04"
                pill="Lead Capture"
                title="Lead Capture and QR Spec-Sheet Handoff"
                intro="A buyer who configures a product has told you their requirements in structured data. Capture it automatically instead of relying on notes and business cards."
                frame={<Frame src={specImg} cap="A configured build can be exported as a PDF straight from the configurator session" alt="Volvo S90 3D configurator with colour selection and a Receive as PDF export control" />}
              >
                <H4>The QR Spec-Sheet Flow</H4>
                <P className="max-w-4xl">
                  The buyer taps &quot;Save My Configuration&quot;, enters a few contact details (or scans their expo badge to pre-fill them) and gets a QR code. It opens a hosted PDF with a render of their build, the full parameters, the product data sheet and a request-a-quote button.
                </P>
                <div className="mt-8" />
                <H4>CRM and Follow-Up</H4>
                <P className="max-w-4xl">
                  The same service writes the lead to Salesforce or HubSpot with the configuration attached. Routing rules live in the CRM, so sales operations can change them without touching the kiosk. A follow-up email within 24 hours can reference the exact build the buyer saved.
                </P>
              </Split>

              <Delivers label="Lead API References">
                <Ext href={LINKS.salesforce}>Salesforce REST API</Ext> · <Ext href={LINKS.hubspot}>HubSpot Contacts API</Ext>
              </Delivers>
            </article>

            {/* 05 */}
            <article className="py-10 sm:py-14 border-b border-zinc-200">
              <Split
                n="05"
                pill="Asset Reuse"
                title="Reusing Trade Show Assets Across Sales Laptops and WebGL"
                intro="Building the same product three times, for the booth, the sales team and the website, means paying three times. One asset pipeline can serve all of them."
                frameClass="md:pt-28"
                frame={<Frame src={reuseImg} cap="Product assets reused in an interactive configurator with model selection" alt="Bean Trailer 3D configurator with a model list beside a 3D trailer scene" />}
              >
                <H4>One Source, Three Surfaces</H4>
                <P className="mb-3 max-w-4xl">
                  Geometry, materials and configuration logic live in one UE5 project. The booth gets the full 4K build. Sales laptops get a lighter offline build tuned for an RTX 3060-class GPU. The website gets a WebGL viewer built with Three.js or Babylon.js, using glTF exports of the same models.
                </P>
                <P className="max-w-4xl">
                  When engineering releases a new CAD model, you update it once and republish everywhere, so the booth and the website never show different product generations.
                </P>
                <div className="mt-8" />
                <H4>Pipeline Cost</H4>
                <P className="max-w-4xl">
                  At Elipse Studio a unified pipeline for a complex manufacturing product costs $45,000 to $80,000. Building each surface separately costs $15,000 to $30,000 apiece. The unified route also makes later updates much cheaper: about 20 to 30 percent of the original build, against 60 to 100 percent for three rebuilds.
                </P>
              </Split>

              <Delivers label="glTF 2.0">
                The <Ext href={LINKS.gltf}>glTF 2.0 specification</Ext> is maintained by the Khronos Group, and UE5 includes a glTF Exporter plugin.
              </Delivers>
            </article>

            {/* Related Work (internal links) */}
            <article className="py-10 sm:py-14 border-b border-zinc-200">
              <Pill>Related Work</Pill>
              <h3 className="font-serif font-medium text-xl sm:text-2xl md:text-3xl text-zinc-900 leading-tight mb-5">
                Explore Elipse Studio 3D Work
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
                Planning a booth demo? <Int href="/contact">Start with a scoping call</Int> with our team.
              </P>
            </article>

          </div>
        </section>

        {/* ══════ CTA ══════ */}
        <section className="py-10 sm:py-16 bg-white">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="font-serif font-medium text-2xl sm:text-3xl md:text-4xl text-zinc-900 leading-tight mb-4">
              Scoping Your Trade Show 3D Build with Elipse Studio
            </h2>
            <p className="text-zinc-600 font-sans text-xs sm:text-sm md:text-base leading-relaxed mb-4 max-w-2xl mx-auto">
              If you are planning an interactive 3D product demonstration for a manufacturing or aerospace trade show and want to understand the right architecture for your booth configuration, product complexity, and event network conditions, the starting point is a brief scoping call. We review your product geometry, configurator requirements, show schedule, and downstream reuse needs, and return a recommended delivery architecture with a fixed-price scope.
            </p>
            <p className="text-zinc-600 font-sans text-xs sm:text-sm md:text-base leading-relaxed mb-8 max-w-2xl mx-auto">
              Elipse Studio works with manufacturing and aerospace brands in the US, UK, and Australia. We build trade show kiosk experiences, Quest 3 spatial demos, field sales configurators, and WebGL product viewers from a unified UE5 pipeline.
            </p>

            <div className="grid grid-cols-2 sm:flex sm:flex-row items-stretch sm:items-center justify-center gap-3 max-w-md sm:max-w-2xl mx-auto">
              <a
                data-track-id="article-calendly-kiosk-footer"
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
                elipsestudio.com · Trade Show Kiosks, Quest 3 Demos &amp; 3D Configurators for Manufacturing and Aerospace Brands
              </p>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default TradeShowKioskOfflineVsCloudArticle;
