'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import {
  FiCopy,
  FiCheck,
  FiArrowRight,
  FiZap,
  FiLayers,
  FiBarChart2,
  FiTruck,
  FiHome,
  FiCpu,
  FiShoppingBag,
  FiCalendar,
  FiClock,
} from 'react-icons/fi';
import Header from '../layouts/Header';
import Footer from '../layouts/Footer';
import { getImgSrc } from '../../utils/api';

// Real Elipse Studio 3D configurator UI assets (each used once).
import _heroImg from '../../assets/About-page/volvo-s90-ue5-hero.webp';
import _frictionImg from '../../assets/About-page/bean-4.webp';
import _stickyImg from '../../assets/About-page/golf-2.webp';
import _funnelImg from '../../assets/About-page/golf-3.webp';
import _summaryImg from '../../assets/About-page/volvo-s90-ue5-paint.webp';
import _analyticsImg from '../../assets/web-app-ui/cap.webp';

const heroImg = getImgSrc(_heroImg);
const frictionImg = getImgSrc(_frictionImg);
const stickyImg = getImgSrc(_stickyImg);
const funnelImg = getImgSrc(_funnelImg);
const summaryImg = getImgSrc(_summaryImg);
const analyticsImg = getImgSrc(_analyticsImg);

const CALENDLY_URL = 'https://calendly.com/bilal-lania-elipsestudio/15-mins-meeting';

const LINKS = {
  redevolution: 'https://redevolution.com/blog/whats-a-good-b2b-contact-form-conversion-rate',
  cxl: 'https://cxl.com/blog/increase-conversions-lead-gen-forms',
  ga4Events: 'https://developers.google.com/analytics/devguides/collection/ga4/reference/events',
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

const Check = ({ title, children }) => (
  <div className="flex items-start gap-2.5">
    <span className="text-zinc-900 font-bold">✓</span>
    <span className="text-zinc-700 text-xs sm:text-sm md:text-base leading-relaxed font-sans">
      {title && <strong className="text-zinc-900">{title}: </strong>}
      {children}
    </span>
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

const QuoteBlock = ({ quote, sourceLabel, href }) => (
  <blockquote className="my-6 rounded-none bg-zinc-50 border border-zinc-300 border-l-4 border-l-[#3558D4] p-5 sm:p-6 shadow-sm">
    <p className="font-serif italic text-base sm:text-lg text-zinc-900 leading-relaxed mb-2">
      &ldquo;{quote}&rdquo;
    </p>
    <footer className="text-xs sm:text-sm text-zinc-600 font-sans">
      {href ? <Ext href={href}>{sourceLabel}</Ext> : sourceLabel}
    </footer>
  </blockquote>
);

const CodeBlock = ({ label, code }) => {
  const [codeCopied, setCodeCopied] = useState(false);

  const handleCopy = () => {
    if (typeof window !== 'undefined' && navigator.clipboard) {
      navigator.clipboard.writeText(code);
      setCodeCopied(true);
      setTimeout(() => setCodeCopied(false), 1800);
    }
  };

  return (
    <div
      className="rounded-none overflow-hidden border border-zinc-300 border-l-4 border-l-[#3558D4] shadow-sm my-5"
      style={{ backgroundColor: '#FFFFFF' }}
    >
      <div
        className="px-4 sm:px-5 py-2.5 text-[11px] font-mono font-bold uppercase tracking-wider flex items-center justify-between gap-3"
        style={{ backgroundColor: '#F1F5F9', borderBottom: '1px solid #CBD5E1', color: '#1E293B' }}
      >
        <span className="truncate" style={{ color: '#1E293B' }}>{label}</span>
        <button
          type="button"
          onClick={handleCopy}
          className="inline-flex items-center gap-1.5 px-2.5 py-1 text-[10px] font-sans font-semibold uppercase tracking-wider border border-zinc-300 bg-white text-zinc-700 hover:bg-zinc-50 hover:text-zinc-900 transition-colors cursor-pointer shrink-0"
        >
          {codeCopied ? (
            <>
              <FiCheck className="w-3 h-3" style={{ color: '#2563EB' }} />
              <span>Copied</span>
            </>
          ) : (
            <>
              <FiCopy className="w-3 h-3" />
              <span>Copy</span>
            </>
          )}
        </button>
      </div>
      <pre
        className="p-4 sm:p-5 m-0 overflow-x-auto text-xs sm:text-sm leading-relaxed font-mono"
        style={{ backgroundColor: '#F8FAFC', color: '#0F172A' }}
      >
        <code style={{ color: '#0F172A' }}>{code}</code>
      </pre>
    </div>
  );
};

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

const frictionCards = [
  {
    name: 'It resets context.',
    body: 'The buyer just showed you exactly what they want inside the configurator. The form makes them explain it again from scratch in a text box, which feels like the demo never happened.',
  },
  {
    name: 'The dropdown categories are wrong.',
    body: 'A vehicle manufacturer scoping a powertrain configurator does not identify as "AR/VR Services" or "3D Visualization." They bounce off the category list and either guess or give up.',
  },
  {
    name: 'The freeform project description is a cold cliff.',
    body: 'Writing a coherent brief from scratch is cognitive work. After six minutes of intuitive interaction, switching to written composition is a friction peak that causes abandonment.',
  },
];

const industryPrompts = [
  {
    sector: 'Vehicle / Industrial',
    prompt: '"Scope your powertrain or exterior configurator. Tell us your CAD format and launch window."',
  },
  {
    sector: 'Property / Architecture',
    prompt: '"Scope your visualization or sales tool. Tell us your project stage and delivery market."',
  },
  {
    sector: 'Manufactured Goods / B2B',
    prompt: '"Scope your product configurator. Tell us your catalog complexity and ERP environment."',
  },
];

const disciplineOptions = [
  {
    code: 'Option A',
    label: 'Custom Vehicle or Powertrain Configuration',
    icon: FiTruck,
  },
  {
    code: 'Option B',
    label: 'Architecture, Property, or Interior Visualization',
    icon: FiHome,
  },
  {
    code: 'Option C',
    label: 'Industrial Equipment or Product Configurator',
    icon: FiCpu,
  },
  {
    code: 'Option D',
    label: 'Retail or E-Commerce 3D Product Customizer',
    icon: FiShoppingBag,
  },
];

const readinessSignals = [
  {
    name: 'CAD or BIM readiness',
    body: 'Does the prospect have existing geometry? This determines whether Elipse Studio is building from scratch or working from client assets, which affects timeline and cost significantly.',
  },
  {
    name: 'Delivery platform',
    body: 'Is this a web deployment (WebGL, React Three Fiber), a kiosk build, or a Pixel Streaming cloud render? Each has different infrastructure requirements.',
  },
  {
    name: 'Timeline',
    body: 'Is there a live product launch, a sales event, or a development sprint with a defined date? This separates urgent pipeline from long-horizon prospects.',
  },
];

const formComparisonRows = [
  {
    dimension: 'Question layout',
    staticForm: 'Six fields presented all at once',
    progressive: 'Three sequential taps with branching logic',
  },
  {
    dimension: 'Context carryover',
    staticForm: 'Resets context; asks buyer to start from scratch',
    progressive: 'Preserves configurator discipline and session state',
  },
  {
    dimension: 'Open text box',
    staticForm: 'Freeform "describe your project" field',
    progressive: 'Eliminated — replaced by fast visual tiles',
  },
  {
    dimension: 'Lead payload to CRM',
    staticForm: 'Basic contact fields + vague paragraph',
    progressive: 'Structured JSON with CAD readiness, platform & timeline',
  },
  {
    dimension: 'Sales routing',
    staticForm: 'Requires discovery call just to gather basics',
    progressive: 'Routes immediately to the relevant engineer',
  },
];

const buildSummaryItems = [
  'A render or screenshot of the configuration the prospect built, pulled from the session state.',
  'A one-paragraph plain-language interpretation of their scope, based on the funnel step data.',
  'Two to three specific questions your engineering team needs answered before the scoping call, framed as "here is what we will cover."',
  'A direct calendar booking link for a 15-minute call.',
];

const ga4FunnelRows = [
  {
    step: 'Step 1',
    event: 'configurator_session_start',
    target: 'Baseline (100%)',
    meaning: 'Fires when the WebGL canvas or Pixel Streaming stream initializes — your top-of-funnel denominator.',
  },
  {
    step: 'Step 2',
    event: 'configurator_engaged',
    target: '60% or higher of Step 1',
    meaning: 'Fires after 90 seconds of active interaction (not passive page scroll).',
  },
  {
    step: 'Step 3',
    event: 'funnel_started',
    target: '15% or higher of Step 2',
    meaning: 'Fires when a prospect taps Step 1 of the progressive scoping funnel.',
  },
  {
    step: 'Step 4',
    event: 'scoping_call_booked',
    target: '25% or higher of Step 3',
    meaning: 'Fires on calendar booking confirmation — mark as a Key Event in GA4.',
  },
];

const closingSequence = [
  {
    n: '01',
    title: 'Embed a sticky CTA at the engagement peak',
    body: 'Position a persistent prompt inside high-engagement case studies right alongside the live WebGL or Pixel Streaming build.',
  },
  {
    n: '02',
    title: 'Replace the generic form with a 3-step funnel',
    body: 'Branch by project discipline, capture CAD/platform/timeline readiness signals with tiles, and remove the free-text brief box.',
  },
  {
    n: '03',
    title: 'Automate a < 2-minute build summary email',
    body: 'Pull a render of the prospect’s build, summarize their scope in plain language, and include a direct link for a 15-minute technical scoping call.',
  },
  {
    n: '04',
    title: 'Instrument GA4 with four custom events',
    body: 'Track session start, 90-second engagement, funnel start, and booked calls — plus build exports — for a real end-to-end funnel report.',
  },
];

const CRM_PAYLOAD_CODE = `{
  "discipline": "vehicle",
  "cad_ready": true,
  "platform": "webgl",
  "timeline_months": 4,
  "name": "...",
  "email": "...",
  "variant_count": 12
}`;

const GA4_SESSION_START_CODE = `gtag('event', 'configurator_session_start', {
  project_type: 'vehicle',  // or 'property', 'industrial'
  case_study_source: 'ford-bronco-build',  // the page slug
  session_id: crypto.randomUUID(),
});`;

const GA4_CALL_BOOKED_CODE = `gtag('event', 'scoping_call_booked', {
  project_discipline: 'vehicle',
  cad_ready: true,
  timeline_months: 4,
  lead_source: 'configurator_case_study',
});`;

const RELATED_LINKS = [
  { href: '/services/3d-product-configurators', label: '3D Product Configurators' },
  { href: '/project/volvo-configurator', label: 'Volvo S90 Pixel Streaming Configurator' },
  { href: '/project/kia-configurator', label: 'KIA Sportage Configurator' },
  { href: '/project/bean-trailer-3d-builder', label: 'Bean Trailer 3D Builder' },
  { href: '/project/cap-configurator', label: 'Cap Configurator Case Study' },
  { href: '/portfolio', label: 'Browse Our Portfolio' },
];

const ConfiguratorLeadGenFunnelsArticle = () => {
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
    '3D CONFIGURATOR LEAD GEN', '✦', 'PROGRESSIVE SCOPING FUNNELS', '✦', 'STICKY CTAS', '✦',
    'BUILD SUMMARIES', '✦', '15-MIN SCOPING CALLS', '✦', 'GA4 CONVERSION TRACKING', '✦',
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
              <span style={{ color: '#4169E1' }}>3D Configurator Lead Generation</span> &amp; Progressive Scoping Funnels
            </h1>

            <p className="text-base sm:text-lg md:text-xl font-semibold text-zinc-800 max-w-3xl mb-3 px-3 leading-snug">
              Turning Interactive 3D Views Into Booked Calls: A 2027 Guide for B2B Manufacturers, Custom Vehicle Builders &amp; Property Developers
            </p>

            <p className="text-[11px] sm:text-xs font-semibold tracking-widest uppercase text-neutral-500 mb-2 px-2">
              By Bilal Lania · Elipse Studio · December 7, 2026
            </p>
            <p className="text-[11px] sm:text-xs font-semibold tracking-widest uppercase text-neutral-500 mb-6 sm:mb-8 px-2">
              Reading time: 12 minutes · Website: elipsestudio.com · Markets: US, UK, Australia
            </p>

            <div className="w-full max-w-4xl lg:max-w-5xl mx-auto px-2 sm:px-4 mb-8 sm:mb-10 relative">
              <div className="absolute inset-0 max-w-3xl mx-auto bg-blue-100/60 rounded-full blur-3xl -z-10 pointer-events-none" />
              <div className="relative w-full aspect-video rounded-2xl sm:rounded-3xl overflow-hidden shadow-2xl border-2 sm:border-4 border-white bg-black z-10">
                <img
                  src={heroImg}
                  alt="Volvo S90 Unreal Engine 5 Pixel Streaming 3D configurator UI with interactive exterior controls, Contact Us, and Receive as PDF build summary export"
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
                data-track-id="article-calendly-leadgen-1"
                href={CALENDLY_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs sm:text-sm font-semibold underline transition-opacity hover:opacity-80"
                style={{ color: '#FFFFFF' }}
              >
                Book a 15-Min Scoping Call ↗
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
              data-track-id="article-calendly-leadgen-1-mobile"
              href={CALENDLY_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="sm:hidden inline-flex items-center justify-center gap-2 w-full max-w-xs px-5 py-3 rounded-full text-xs font-semibold shadow-lg"
              style={{ backgroundColor: '#0B0D14', color: '#FFFFFF' }}
            >
              Book a 15-Min Scoping Call <FiArrowRight />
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
          <div className="grid grid-cols-1 md:grid-cols-[1.15fr_0.85fr] gap-6 sm:gap-10 items-center">
            <div className="md:pt-2">
              <div className="italic text-[#2563EB] text-sm sm:text-base mb-2 font-serif">2027 Guide · Executive Overview</div>
              <p className="text-base sm:text-lg text-zinc-800 leading-relaxed font-sans mb-3 font-medium">
                Your 3D configurator gets them in the door. Someone from a custom vehicle manufacturer in Texas or a property developer in Manchester loads your Pixel Streaming demo, spends six minutes rotating a bespoke build, tweaks finishes and dimensions, and you can see it in the session data. That is not casual browsing. That is a buyer who just spent real time with your product.
              </p>
              <P className="mb-3">
                <strong>Then they hit the contact form.</strong> Six fields. A freeform text box that asks them to &ldquo;describe their project.&rdquo; A dropdown that makes no sense for their industry. And a submit button that feels like it goes nowhere. Most leave. And you never find out they were there.
              </P>
              <P className="mb-4">
                This guide is for teams that have already built the configurator, or are scoping one, and want to close the gap between high-engagement 3D sessions and actual booked calls. We cover why the form is the problem, what a progressive scoping funnel looks like inside a live configurator experience, how to pair build summaries with calendar booking, and how to measure all of it properly in GA4.
              </P>
              <div className="rounded-none bg-zinc-50 border border-zinc-300 border-l-4 border-l-[#3558D4] p-4 text-xs sm:text-sm text-zinc-700 leading-relaxed font-sans">
                Elipse Studio builds WebGL and Unreal Engine 5 Pixel Streaming configurators for manufacturers, custom vehicle builders, and property developers across the US, UK, and Australia. All measurement examples in this guide reflect real configurator architectures, not hypotheticals.
              </div>
            </div>
            <div className="bg-zinc-50 border border-zinc-300 p-3 sm:p-5 rounded-none relative shadow-sm">
              <p className="text-[10px] sm:text-xs uppercase font-bold tracking-wider text-zinc-500 mb-3">Conversion Snapshot · 3D Funnels</p>
              <div className="grid grid-cols-2 gap-3">
                <Stat v="2% to 5%" l="Typical Form CVR" s="Standard B2B contact forms" />
                <Stat v="90–120s" l="Sticky CTA Trigger" s="Active 3D session threshold" />
                <Stat v="+20%" l="CVR Lift" s="Single qualifying step (CXL)" />
                <Stat v="< 2 min" l="Summary Delivery" s="Automated post-funnel email" />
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
                  <EntryHead n="01" pill="The Conversion Leak" title="Why Great 3D Demos Still Lose Leads at the Contact Form">
                    <P className="mb-4">
                      The configurator solves for discovery and desire. It answers the question your buyers most want answered before picking up the phone: &ldquo;Can they actually build what I need?&rdquo; A well-built 3D configuration experience gives an unmistakable yes to that question. So by the time the session ends, the prospect is primed.
                    </P>
                    <P>
                      The contact form then undoes almost all of that.
                    </P>
                  </EntryHead>
                </div>
                <Frame
                  src={frictionImg}
                  cap="A buyer exploring a $74,995 Bean Squared trailer build in real time has already expressed clear specification intent"
                  alt="Bean Squared 3D trailer configurator showing live build pricing and step-based suspension selection"
                />
              </div>

              <H4>The Six-Field Friction Problem</H4>
              <P className="mb-5 max-w-4xl">
                The standard agency contact form asks for: name, email, company, phone, service needed (dropdown), and a project description (open text). For a B2B buyer who just spent time in a live configurator, this form is jarring in three specific ways.
              </P>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-6">
                {frictionCards.map((c, idx) => (
                  <div key={c.name} className="rounded-none bg-zinc-50 border border-zinc-300 p-5 sm:p-6 flex flex-col shadow-sm">
                    <div className="text-[11px] font-mono font-bold uppercase tracking-wider text-[#2563EB] mb-1.5">
                      Friction 0{idx + 1}
                    </div>
                    <div className="font-serif font-bold text-lg text-zinc-900 mb-3 pb-3 border-b border-zinc-300">
                      {c.name}
                    </div>
                    <P>{c.body}</P>
                  </div>
                ))}
              </div>

              <QuoteBlock
                quote="B2B websites typically convert 2% to 5% of visitors via contact form fills, with 8% considered exceptional."
                sourceLabel="Redevolution.com, B2B Contact Form Conversion Rate Benchmarks"
                href={LINKS.redevolution}
              />

              <P className="mb-8 max-w-4xl">
                For configurator-driven B2B sites where session quality is demonstrably higher than a typical informational page, a 2% to 5% form conversion rate is a significant underperformance. The demand is there. The drop-off is structural.
              </P>

              <div className="rounded-none bg-zinc-50 border border-zinc-300 p-5 sm:p-6 shadow-sm">
                <H4>The Dead-End Case Study Problem</H4>
                <P className="mb-3">
                  The other common failure mode sits one step before the contact form. Manufacturers and property developers often invest in detailed case studies showcasing previous configurator builds. These case studies get strong engagement from exactly the right audience: prospects in the same industry who want social proof before committing to a scoping conversation.
                </P>
                <P className="mb-3">
                  But most case study pages end with a generic footer CTA or a sidebar link to the main contact page. By the time the prospect clicks through and lands on the standard form, they have lost the context of what they just read. The case study built intent; the form does not capitalize on it.
                </P>
                <P className="text-zinc-900 font-medium">
                  The fix is to embed a contextual CTA directly inside the case study at the point of maximum engagement, which we cover in the next section.
                </P>
              </div>
            </article>

            {/* 02 */}
            <article className="py-10 sm:py-14 border-b border-zinc-200">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-10 items-start md:items-center mb-8">
                <div>
                  <EntryHead n="02" pill="Peak-Intent Capture" title="Sticky Scoping CTAs Inside High-Engagement Case Studies">
                    <P className="mb-4">
                      The goal here is simple: capture a prospect at the moment they finish interacting with a live WebGL or Pixel Streaming build inside a case study, before they navigate away.
                    </P>
                    <H4 className="mt-4">Where the Engagement Peak Actually Sits</H4>
                    <P className="mb-3">
                      In a configurator-embedded case study, scroll depth and time-on-page data consistently show that engagement peaks inside or immediately after the interactive build window, not at the end of the page. If the case study shows a Pixel Streaming vehicle configurator, the peak engagement moment is inside that iframe, when the buyer is rotating the build.
                    </P>
                    <P>
                      Placing the CTA at the bottom of the page means you are asking for contact information from someone who has already mentally moved on. The CTA needs to be positioned where the engagement is.
                    </P>
                  </EntryHead>
                </div>
                <Frame
                  src={stickyImg}
                  cap="A persistent UI panel beside the live 3D canvas keeps controls and scoping prompts within reach without blocking interaction"
                  alt="Interactive golf cart 3D configurator with a persistent right-side overlay card beside the live vehicle canvas"
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-[1.15fr_0.85fr] gap-6 items-stretch mb-8">
                <div className="rounded-none bg-zinc-50 border border-zinc-300 p-5 sm:p-6 shadow-sm flex flex-col justify-center">
                  <H4>The Sticky Scoping CTA Pattern</H4>
                  <P className="mb-3">
                    A sticky scoping CTA is a small persistent element that appears alongside the configurator window and remains visible during the interactive session. It does not interrupt the experience. It waits.
                  </P>
                  <P className="mb-3">
                    After the buyer has spent a defined threshold of time in the configurator (typically <strong>90 to 120 seconds</strong> of active interaction, measured as a GA4 custom event), the sticky element elevates slightly with a single prompt.
                  </P>
                  <P>
                    This prompt works because it mirrors what the buyer already knows they are doing. It is not asking them to inquire. It is offering to formalize what they just demonstrated through their interaction behavior.
                  </P>
                </div>

                <div
                  className="rounded-none p-6 shadow-sm border border-zinc-300 border-t-4 border-t-[#3558D4] flex flex-col justify-between"
                  style={{ backgroundColor: '#F4F7FF' }}
                >
                  <div>
                    <div
                      className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10px] font-mono font-bold uppercase tracking-widest mb-4 border"
                      style={{ backgroundColor: '#FFFFFF', borderColor: '#BFDBFE', color: '#2563EB' }}
                    >
                      Triggered at 90–120s Active Session
                    </div>
                    <p className="font-serif text-lg sm:text-xl font-medium leading-snug mb-2" style={{ color: '#0F172A' }}>
                      &ldquo;Looks like you are scoping something specific.&rdquo;
                    </p>
                    <p className="text-xs sm:text-sm font-sans mb-5" style={{ color: '#475569' }}>
                      Tell us your discipline and timeline
                    </p>
                  </div>
                  <div
                    className="inline-flex items-center justify-between gap-3 px-4 py-3 text-xs sm:text-sm font-semibold font-sans"
                    style={{ backgroundColor: '#3558D4', color: '#FFFFFF' }}
                  >
                    <span style={{ color: '#FFFFFF' }}>Get a build summary in 24 hours</span>
                    <FiArrowRight className="shrink-0" style={{ color: '#FFFFFF' }} />
                  </div>
                </div>
              </div>

              <H4>Context-Sensitive Language Based on Industry</H4>
              <P className="mb-5 max-w-4xl">
                The case study context tells you which industry the prospect most likely comes from. A case study about a custom vehicle configurator should frame the CTA in vehicle terms. A luxury property developer reading about an apartment visualization project should see language that reflects development timelines and delivery formats.
              </P>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-5">
                {industryPrompts.map((item) => (
                  <div key={item.sector} className="rounded-none bg-zinc-50 border border-zinc-300 p-5 sm:p-6 shadow-sm flex flex-col">
                    <div className="text-[11px] font-mono font-bold uppercase tracking-wider text-[#2563EB] mb-2">
                      {item.sector}
                    </div>
                    <p className="font-serif italic text-sm sm:text-base text-zinc-900 leading-relaxed">
                      {item.prompt}
                    </p>
                  </div>
                ))}
              </div>

              <P className="max-w-4xl">
                None of these asks the prospect to write a paragraph. Each one takes the interaction context and turns it into a qualified, specific prompt that feels like a natural next step rather than a cold lead capture.
              </P>
            </article>

            {/* 03 */}
            <article className="py-10 sm:py-14 border-b border-zinc-200">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-10 items-start md:items-center mb-8">
                <div>
                  <EntryHead n="03" pill="Progressive Scoping" title="Three-Tap Progressive Scoping Funnels vs Static Forms">
                    <P className="mb-4">
                      The progressive scoping funnel is the core mechanism for qualifying configurator leads without the friction of a full contact form. The logic is straightforward: instead of asking six questions at once, ask three, in sequence, where each step narrows the prospect and increases their commitment to continuing.
                    </P>
                    <P>
                      Each tap takes under two seconds, branches the subsequent step to stay relevant, and passes structured qualification signals directly into your CRM.
                    </P>
                  </EntryHead>
                </div>
                <Frame
                  src={funnelImg}
                  cap="Visual tile selection inside Elipse Studio’s configurator UI replaces text entry with fast, intuitive taps"
                  alt="Golf cart 3D configurator showing visual chassis selection tiles with Standard, Popular, and Extended tags"
                />
              </div>

              {/* Step 1 */}
              <div className="rounded-none bg-zinc-50 border border-zinc-300 p-5 sm:p-6 shadow-sm mb-5">
                <div className="text-[11px] font-mono font-bold uppercase tracking-wider text-[#2563EB] mb-1">
                  Step 1 of 3
                </div>
                <H4>Project Discipline</H4>
                <P className="mb-4 max-w-4xl">
                  This is a visual choice screen, not a text field. Three to four tiles that represent the main project categories relevant to your configurator work. For Elipse Studio, these would typically be:
                </P>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 mb-4">
                  {disciplineOptions.map((opt) => {
                    const Icon = opt.icon;
                    return (
                      <div key={opt.code} className="bg-white border border-zinc-300 rounded-none p-4 flex items-start gap-3 shadow-sm">
                        <div
                          className="w-9 h-9 shrink-0 flex items-center justify-center rounded-none border"
                          style={{ backgroundColor: '#EFF6FF', borderColor: '#BFDBFE', color: '#2563EB' }}
                        >
                          <Icon className="w-4 h-4" />
                        </div>
                        <div>
                          <div className="text-[10px] font-mono font-bold uppercase tracking-widest text-zinc-500">
                            {opt.code}
                          </div>
                          <div className="text-xs sm:text-sm font-semibold text-zinc-900 mt-0.5 leading-snug">
                            {opt.label}
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
                <P>
                  Each tile should use an icon or image, not just text. The tap takes under two seconds. Critically, the selection branches the subsequent steps, so the next question is relevant to what the prospect just identified.
                </P>
              </div>

              {/* Step 2 */}
              <div className="rounded-none bg-zinc-50 border border-zinc-300 p-5 sm:p-6 shadow-sm mb-5">
                <div className="text-[11px] font-mono font-bold uppercase tracking-wider text-[#2563EB] mb-1">
                  Step 2 of 3
                </div>
                <H4>Readiness Signals</H4>
                <P className="mb-4 max-w-4xl">
                  Based on the discipline selected in Step 1, Step 2 presents two to three questions about project readiness. These are the signals that tell your team whether this is a conversation-ready lead or a future pipeline entry that needs nurturing. The key signals for a 3D configurator scope are:
                </P>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
                  {readinessSignals.map((sig) => (
                    <div key={sig.name} className="bg-white border border-zinc-300 rounded-none p-4 shadow-sm">
                      <div className="font-serif font-bold text-base text-zinc-900 mb-2 pb-2 border-b border-zinc-200">
                        {sig.name}
                      </div>
                      <P>{sig.body}</P>
                    </div>
                  ))}
                </div>
                <P>
                  Step 2 should also be visual or tile-based where possible. &ldquo;We have CAD files ready&rdquo; and &ldquo;We are in early concept stage&rdquo; are easier to tap than to type.
                </P>
              </div>

              {/* Step 3 */}
              <div className="rounded-none bg-zinc-50 border border-zinc-300 p-5 sm:p-6 shadow-sm mb-6">
                <div className="text-[11px] font-mono font-bold uppercase tracking-wider text-[#2563EB] mb-1">
                  Step 3 of 3
                </div>
                <H4>Fast Contact Capture</H4>
                <P className="mb-3 max-w-4xl">
                  By Step 3, the prospect has invested enough to complete a minimal form. They have already self-qualified. At this stage, ask only for: <strong>name</strong>, <strong>email</strong>, and <strong>one optional field</strong> that the branching logic fills contextually. For a vehicle configurator inquiry, that field might be &ldquo;Number of configurable variants.&rdquo; For a property project, it might be &ldquo;Number of units or apartments.&rdquo;
                </P>
                <P className="text-zinc-900 font-medium max-w-4xl">
                  The key rule: never add a free-text &ldquo;describe your project&rdquo; field. By Step 3 you already know the discipline, the readiness signals, and the timeline. The build summary email you send in response should demonstrate that you read the funnel data, not that you asked them to repeat themselves.
                </P>
              </div>

              <QuoteBlock
                quote="Adding a single qualifying question to a lead gen form raised conversion rate by 20% and increased MQLs by 10% in a CXL-documented B2B software test."
                sourceLabel='CXL.com, "I Added Friction to a Lead Gen Form and Conversion Rate Increased by 20%"'
                href={LINKS.cxl}
              />

              <P className="mb-6 max-w-4xl">
                The implication for a three-step funnel is significant: qualification and conversion are not in opposition. When the qualifying steps are relevant and fast, they increase conversion by giving committed buyers a reason to continue while filtering out low-intent sessions that would waste sales team time regardless.
              </P>

              <div className="mb-8">
                <DataTable
                  icon={FiLayers}
                  title="Static Form vs Three-Tap Funnel"
                  cols={[
                    { key: 'dimension', label: 'Dimension', span: 3 },
                    { key: 'staticForm', label: 'Static 6-Field Form', span: 4 },
                    { key: 'progressive', label: '3-Tap Progressive Funnel', span: 5, strong: true },
                  ]}
                  rows={formComparisonRows}
                />
              </div>

              <H4>Technical Implementation Notes</H4>
              <P className="max-w-4xl">
                The three-step funnel can be built as a React component that sits inside the configurator experience, rendering over the WebGL canvas as a floating card. State passes between steps via local component state or a lightweight state manager. On Step 3 submit, the payload to your CRM should include the full funnel path, not just the contact fields:
              </P>

              <CodeBlock label="JSON · Step 3 CRM Webhook Payload" code={CRM_PAYLOAD_CODE} />

              <P className="max-w-4xl">
                This payload lets sales route the lead immediately without a discovery call just to gather the information the funnel already captured.
              </P>
            </article>

            {/* 04 */}
            <article className="py-10 sm:py-14 border-b border-zinc-200">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-10 items-start md:items-center mb-8">
                <div>
                  <EntryHead n="04" pill="Summaries & Booking" title="Pairing Self-Serve Build Summaries With 15-Minute Calendar Booking">
                    <P className="mb-4">
                      The build summary is the bridge between the configurator session and the booked call. When a prospect completes the three-step funnel, the immediate response should not be a generic &ldquo;we will be in touch&rdquo; confirmation. It should be a build summary that reflects what they just configured and what they told you in the funnel.
                    </P>
                    <P>
                      Combined with an immediate, low-friction 15-minute calendar slot routed straight to the right engineer, the summary converts active curiosity into a scheduled technical check.
                    </P>
                  </EntryHead>
                </div>
                <Frame
                  src={summaryImg}
                  cap="Built-in PDF build summary export (“Receive as PDF”) captures exact paint, rim, and trim choices directly from session state"
                  alt="Blue Volvo S90 inside Unreal Engine 5 Pixel Streaming configurator showing rim controls and Receive as PDF export"
                />
              </div>

              <div className="rounded-none bg-zinc-50 border border-zinc-300 p-5 sm:p-6 shadow-sm mb-6">
                <H4>What the Build Summary Contains</H4>
                <P className="mb-4">
                  A build summary email sent within two minutes of funnel completion should include:
                </P>
                <div className="space-y-3 mb-5">
                  {buildSummaryItems.map((item) => (
                    <Check key={item}>{item}</Check>
                  ))}
                </div>
                <P>
                  The calendar booking link should not go to a general availability page. It should pre-populate the meeting subject with the project discipline and open with the relevant engineer, not a sales generalist. For a vehicle configurator inquiry, the 15-minute call should open with someone who can speak to CAD import workflows and Pixel Streaming architecture.
                </P>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-2">
                <div className="rounded-none bg-zinc-50 border border-zinc-300 p-5 sm:p-6 shadow-sm">
                  <div className="flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-wider text-[#2563EB] mb-2">
                    <FiCalendar className="w-4 h-4" />
                    <span>Commitment Match</span>
                  </div>
                  <H4>Why 15 Minutes Works Where 30 Does Not</H4>
                  <P className="mb-3">
                    Scoping calls that ask for 30 to 60 minutes of a buyer&apos;s time carry an implicit expectation: that the meeting will cover everything and might lead directly to a proposal. This is a high-commitment ask for a prospect who has completed a web funnel, not an in-person meeting.
                  </P>
                  <P>
                    A 15-minute call framed explicitly as a technical scoping check, with a specific agenda, converts better from a calendar booking CTA because it matches the commitment level the prospect has already demonstrated. They tapped three options and filled in a name and email. A 15-minute call is a natural next step. A 60-minute &ldquo;discovery session&rdquo; is a jump in commitment that creates friction.
                  </P>
                </div>

                <div className="rounded-none bg-zinc-50 border border-zinc-300 p-5 sm:p-6 shadow-sm">
                  <div className="flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-wider text-[#2563EB] mb-2">
                    <FiClock className="w-4 h-4" />
                    <span>Speed-to-Inbox</span>
                  </div>
                  <H4>Build Summary Delivery Timing</H4>
                  <P className="mb-3">
                    The 15-minute call booking rate from build summaries drops sharply when the email arrives more than 10 minutes after funnel completion. The prospect is still in the mindset of the configurator session when they close the browser. An email that arrives the next morning finds them in a different context entirely.
                  </P>
                  <P>
                    Automate build summary delivery to trigger immediately on Step 3 form submit. If your stack requires a human review step before sending, have that review happen in under five minutes. Set the expectation explicitly in the funnel confirmation screen: <strong>&ldquo;Your build summary arrives in under two minutes.&rdquo;</strong>
                  </P>
                </div>
              </div>

              <Delivers label="Recommended Booking CTA Framing">
                &ldquo;15-minute technical check with our configurator team. We will confirm your CAD format, delivery platform, and rough timeline. No pitch.&rdquo; This language works because it removes the implied sales pressure and replaces it with a specific, low-risk outcome the prospect can evaluate.
              </Delivers>
            </article>

            {/* 05 */}
            <article className="py-10 sm:py-14 border-b border-zinc-200">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-10 items-start md:items-center mb-8">
                <div>
                  <EntryHead n="05" pill="Analytics & Attribution" title="Measuring True Configurator Conversion in GA4">
                    <P className="mb-4">
                      The most common GA4 setup for a 3D configurator site measures pageviews, session duration, and form submissions. This is not enough to understand what is actually driving qualified leads from your configurator.
                    </P>
                    <P>
                      The measurement needs to reflect the full funnel from first configurator load to booked call using structured{' '}
                      <Ext href={LINKS.ga4Events}>GA4 custom events</Ext>.
                    </P>
                  </EntryHead>
                </div>
                <Frame
                  src={analyticsImg}
                  cap="Every option selection, 90-second interaction milestone, export, and submission inside a WebGL configurator can emit structured GA4 events"
                  alt="Custom headwear PlayCanvas WebGL configurator showing variant selections, live price breakdown, and checkout button"
                />
              </div>

              <H4>The Four Events That Matter</H4>
              <P className="mb-5 max-w-4xl">
                Set up four custom events in GA4 that map to the actual conversion stages:
              </P>

              <div className="space-y-5 mb-8">
                <div className="rounded-none bg-zinc-50 border border-zinc-300 p-5 sm:p-6 shadow-sm">
                  <div className="font-mono font-bold text-sm sm:text-base text-zinc-900 mb-2">
                    1. configurator_session_start
                  </div>
                  <P>
                    Fires when the WebGL canvas or Pixel Streaming stream initializes. This is your top-of-funnel denominator. Every subsequent conversion metric is calculated as a percentage of this event count.
                  </P>
                  <CodeBlock label="JavaScript · GA4 Session Start Event" code={GA4_SESSION_START_CODE} />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  <div className="rounded-none bg-zinc-50 border border-zinc-300 p-5 sm:p-6 shadow-sm">
                    <div className="font-mono font-bold text-sm sm:text-base text-zinc-900 mb-2">
                      2. configurator_engaged
                    </div>
                    <P>
                      Fires after 90 seconds of active interaction (mouse move, rotation gesture, or option selection within the configurator, not just page scroll). This separates genuine explorers from accidental page loads.
                    </P>
                  </div>
                  <div className="rounded-none bg-zinc-50 border border-zinc-300 p-5 sm:p-6 shadow-sm">
                    <div className="font-mono font-bold text-sm sm:text-base text-zinc-900 mb-2">
                      3. funnel_started
                    </div>
                    <P>
                      Fires when a prospect taps the first step of the progressive scoping funnel. This is the most important leading indicator. A high ratio of <code>funnel_started</code> to <code>configurator_engaged</code> means your sticky CTA placement is working. A low ratio means the CTA is not visible or is not compelling at the engagement moment.
                    </P>
                  </div>
                </div>

                <div className="rounded-none bg-zinc-50 border border-zinc-300 p-5 sm:p-6 shadow-sm">
                  <div className="font-mono font-bold text-sm sm:text-base text-zinc-900 mb-2">
                    4. scoping_call_booked
                  </div>
                  <P>
                    Fires on calendar booking confirmation. This is your ultimate conversion event. Everything else is a leading indicator. Set this as a <strong>Key Event</strong> in GA4 (formerly called a conversion in Universal Analytics) so it appears in acquisition and campaign reports.
                  </P>
                  <CodeBlock label="JavaScript · GA4 Key Event (Call Booked)" code={GA4_CALL_BOOKED_CODE} />
                </div>
              </div>

              <H4>The Funnel Report Structure in GA4</H4>
              <P className="mb-4 max-w-4xl">
                Build a GA4 Funnel Exploration report with these four events as steps:
              </P>

              <div className="mb-4">
                <DataTable
                  icon={FiBarChart2}
                  title="GA4 Funnel Exploration Targets"
                  cols={[
                    { key: 'step', label: 'Stage', span: 2 },
                    { key: 'event', label: 'GA4 Event Name', span: 3, strong: true },
                    { key: 'target', label: 'Directional Target', span: 3, strong: true },
                    { key: 'meaning', label: 'What It Measures', span: 4 },
                  ]}
                  rows={ga4FunnelRows}
                />
              </div>

              <P className="mb-8 max-w-4xl">
                These are directional targets based on well-implemented configurator funnels, not universal benchmarks. Your baseline may differ, and the value of the funnel report is the ability to identify which step has the largest drop-off, which then tells you where to focus optimization effort.
              </P>

              <div className="rounded-none bg-zinc-50 border border-zinc-300 p-5 sm:p-6 shadow-sm mb-4">
                <H4>Build Sheet Export as a Mid-Funnel Signal</H4>
                <P className="mb-3">
                  Some configurators offer a &ldquo;save your build&rdquo; or PDF export feature before the contact funnel. If yours does, track this as a custom event: <code>configurator_build_exported</code>. This is a strong intent signal that sits between <code>configurator_engaged</code> and <code>funnel_started</code>, and it creates a retargeting segment of high-intent visitors who exported a build but did not complete the funnel.
                </P>
                <P>
                  In GA4, you can create an audience of users who triggered <code>configurator_build_exported</code> but not <code>scoping_call_booked</code> within a 30-day window. This audience is worth a targeted follow-up sequence: a direct email referencing their saved build, sent via your CRM integration, with a pre-populated calendar link.
                </P>
              </div>

              <Delivers label="First-Party Intent Signal">
                Export events are opt-in intent signals. A buyer who downloads a build sheet is communicating project intent as clearly as a form submit, without the commitment of contact capture. Treat the export event as a first-party data point and act on it within 24 hours.
              </Delivers>

              <div className="mt-8">
                <H4>GSC and GA4 Together: The Full Picture</H4>
                <P className="mb-5 max-w-4xl">
                  GA4 gives you behavioral data inside the session. Google Search Console gives you the discovery data: which queries brought someone to the case study that led to the configurator session. The combination of GSC search performance and GA4 configurator funnel data tells you which queries generate not just traffic but qualified configurator sessions and booked calls. Pull this data monthly.
                </P>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  <div className="rounded-none bg-zinc-50 border border-zinc-300 p-5 sm:p-6 shadow-sm">
                    <div className="text-[11px] font-mono font-bold uppercase tracking-wider text-zinc-500 mb-2">
                      Strong GSC CTR + Weak GA4 Conversion
                    </div>
                    <P className="text-zinc-900 font-medium">
                      The case study content is working for discovery, but the configurator experience or the sticky CTA is breaking conversion. Focus optimization inside the session and funnel trigger.
                    </P>
                  </div>
                  <div className="rounded-none bg-zinc-50 border border-zinc-300 p-5 sm:p-6 shadow-sm">
                    <div className="text-[11px] font-mono font-bold uppercase tracking-wider text-[#2563EB] mb-2">
                      Low Traffic + Strong GA4 Conversion
                    </div>
                    <P className="text-zinc-900 font-medium">
                      Those query clusters bring ready-to-scope buyers. Expand your case study and guide content around those exact search terms to capture more high-intent sessions.
                    </P>
                  </div>
                </div>
              </div>
            </article>

            {/* 06 */}
            <article className="py-10 sm:py-14 border-b border-zinc-200">
              <EntryHead n="06" pill="The Complete System" title="The Setup That Closes the Gap">
                <P className="max-w-4xl">
                  The configurator is the hardest part. Building a WebGL product configurator or a Pixel Streaming build that holds a buyer&apos;s attention for six minutes is genuine engineering and design work. The funnel infrastructure described in this guide is relatively straightforward by comparison.
                </P>
              </EntryHead>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-6">
                {closingSequence.map((item) => (
                  <div key={item.n} className="rounded-none bg-zinc-50 border border-zinc-300 p-5 flex flex-col shadow-sm">
                    <div className="font-mono text-xs font-bold text-[#2563EB] mb-2">STEP {item.n}</div>
                    <div className="font-serif font-bold text-base sm:text-lg text-zinc-900 mb-2 pb-2 border-b border-zinc-300 leading-snug">
                      {item.title}
                    </div>
                    <P>{item.body}</P>
                  </div>
                ))}
              </div>

              <Delivers label="The Bottom Line">
                Most configurator sites are losing 70% to 85% of their qualified leads at the contact form step. The demand is real. The session quality is there. The fix is structural, not creative.
              </Delivers>
            </article>

            {/* Related Work (internal links) */}
            <article className="py-10 sm:py-14 border-b border-zinc-200">
              <Pill>Related Work</Pill>
              <h3 className="font-serif font-medium text-xl sm:text-2xl md:text-3xl text-zinc-900 leading-tight mb-5">
                Explore Elipse Studio 3D Configurator Work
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
                <Int href="/contact">start with a 15-minute technical scoping call</Int> with our team.
              </P>
            </article>

          </div>
        </section>

        {/* ══════ CTA ══════ */}
        <section className="py-10 sm:py-16 bg-white">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="font-serif font-medium text-2xl sm:text-3xl md:text-4xl text-zinc-900 leading-tight mb-4">
              Turn Your 3D Configurator Into a Lead Generation System
            </h2>
            <p className="text-zinc-600 font-sans text-xs sm:text-sm md:text-base leading-relaxed mb-4 max-w-2xl mx-auto">
              Elipse Studio builds WebGL and UE5 Pixel Streaming configurators for B2B manufacturers, custom vehicle builders, and property developers across the US, UK, and Australia.
            </p>
            <p className="text-zinc-600 font-sans text-xs sm:text-sm md:text-base leading-relaxed mb-8 max-w-2xl mx-auto">
              If you are scoping a configurator or converting an existing one into a lead generation system, start with our 15-minute technical scoping call. We will confirm your CAD format, delivery platform, funnel architecture, and rough timeline. No pitch.
            </p>

            <div className="grid grid-cols-2 sm:flex sm:flex-row items-stretch sm:items-center justify-center gap-3 max-w-md sm:max-w-2xl mx-auto">
              <a
                data-track-id="article-calendly-leadgen-footer"
                href={CALENDLY_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="col-span-2 w-full sm:w-auto whitespace-nowrap px-6 py-3.5 rounded-full bg-[#3558D4] hover:bg-[#2c49b3] active:scale-95 text-white font-sans font-semibold text-xs sm:text-sm shadow-md hover:shadow-lg transition-all flex items-center justify-center gap-2 cursor-pointer"
              >
                <span>Book a 15-Min Scoping Call</span>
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
                elipsestudio.com · WebGL &amp; UE5 Pixel Streaming Configurators for B2B Manufacturers, Custom Vehicle Builders &amp; Property Developers
              </p>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default ConfiguratorLeadGenFunnelsArticle;
