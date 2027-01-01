'use client';

import React, { useEffect, useMemo, useRef, useState } from 'react';
import Link from 'next/link';
import { FiArrowRight } from 'react-icons/fi';
import Header from './layouts/Header';
import Footer from './layouts/Footer';
import ClientReviews from './features/ClientReviews';
import { useTheme } from './providers/ThemeProvider';
import { HERO_ASSETS } from '@/constants/assets';
import { caseStudyPath } from '@/constants/caseStudyRedirects';
import { splitBlurb } from '@/constants/clientName';

const CALENDLY_URL = 'https://calendly.com/bilal-lania-elipsestudio/15-mins-meeting';
const FALLBACK_BLURB = 'Immersive 3D, VR and interactive work delivered by Elipse Studio.';
const LOGO_TEXT_PREFIX = 'logo-text:';

const parseTextLogo = (val = '') => {
  const str = String(val || '').trim();
  if (!str) return null;
  const idx = str.indexOf(LOGO_TEXT_PREFIX);
  if (idx === -1) return null;
  const raw = str.slice(idx + LOGO_TEXT_PREFIX.length);
  try {
    return decodeURIComponent(raw);
  } catch {
    return raw;
  }
};

const STATS = [
  { value: '5', suffix: '+', label: 'Years delivering' },
  { value: '100', suffix: '+', label: 'Active clients' },
  { value: '92', suffix: '%', label: 'Client retention' },
];

const caseStudyHref = (slug) => {
  const clean = typeof slug === 'string' ? slug.trim() : '';
  if (!clean) return '/';
  if (/^https?:\/\/\S+$/i.test(clean)) return clean;
  if (/^www\.\S+$/i.test(clean)) return `https://${clean}`;
  if (/^\/(?!\/)[\w\-./?=&%#]*$/.test(clean)) return clean;
  return caseStudyPath(clean);
};

const ClientLogo = ({ src, alt, className }) => {
  const [compact, setCompact] = useState(false);
  // A ref as well as onLoad: a server-rendered image can finish loading before hydration.
  const measure = (img) => {
    if (img?.complete && img.naturalHeight) setCompact(img.naturalWidth / img.naturalHeight < 1.4);
  };
  return (
    <img
      ref={measure}
      onLoad={(e) => measure(e.currentTarget)}
      src={src}
      alt={alt}
      loading="lazy"
      decoding="async"
      className={`${compact ? 'max-h-20' : 'max-h-12'} max-w-[180px] w-auto object-contain object-left ${className}`}
    />
  );
};

const ClientsPage = ({ clients: clientList = [], reviews = [] }) => {
  const { isLight } = useTheme();
  const [industry, setIndustry] = useState('All industries');
  const [ddOpen, setDdOpen] = useState(false);
  const ddRef = useRef(null);

  useEffect(() => {
    if (!ddOpen) return undefined;
    const onDown = (e) => { if (ddRef.current && !ddRef.current.contains(e.target)) setDdOpen(false); };
    const onKey = (e) => { if (e.key === 'Escape') setDdOpen(false); };
    document.addEventListener('mousedown', onDown);
    document.addEventListener('keydown', onKey);
    return () => { document.removeEventListener('mousedown', onDown); document.removeEventListener('keydown', onKey); };
  }, [ddOpen]);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const clients = useMemo(
    () => (Array.isArray(clientList) ? clientList : []).map((c) => {
      const href = caseStudyHref(c.caseStudySlug);
      return {
        ...c,
        clientName: splitBlurb(c.blurb).clientName,
        blurb: splitBlurb(c.blurb).blurb || FALLBACK_BLURB,
        href,
        isExternal: /^https?:\/\//i.test(href),
        logoText: parseTextLogo(c.logo),
      };
    }),
    [clientList]
  );

  const industries = useMemo(
    () => ['All industries', ...Array.from(new Set(clients.map((c) => c.industry).filter(Boolean))).sort()],
    [clients]
  );

  const visible = industry === 'All industries' ? clients : clients.filter((c) => c.industry === industry);

  return (
    <div
      className={`w-full min-h-screen overflow-x-hidden transition-colors duration-300 font-sans selection:bg-[#3558D4]/30 selection:text-white ${isLight ? 'bg-white text-zinc-900' : 'bg-black text-white'
        }`}
      style={{ paddingBottom: 'var(--cookie-banner-h, 0px)' }}
    >
      {/* ══════ HERO VIDEO (CLEAN FULL-BLEED VR VIDEO) ══════ */}
      <section className="clients-hero-section keep-dark-hero relative w-full h-[78vh] sm:h-[80vh] lg:h-[88vh] min-h-[max(520px,calc(var(--cookie-banner-h,0px)+430px))] max-h-[900px] overflow-hidden bg-black">
        <div className="absolute inset-0 bg-black" />
        <video
          poster="/assets/ElipseImages/projects/VR1.webp"
          autoPlay
          loop
          muted
          playsInline
          preload="auto"
          aria-hidden="true"
          className="absolute inset-0 w-full h-full object-cover"
        >
          <source src="/assets/ElipseImages/videos/VR.webm" type="video/webm" />
          <source src={HERO_ASSETS.videos.vr} type="video/mp4" />
        </video>
        {/* Top fade so the header stays crystal clear over the video */}
        <div
          className="absolute inset-x-0 top-0 h-36 pointer-events-none"
          style={{
            background:
              'linear-gradient(180deg, rgba(0,0,0,0.5) 0%, rgba(0,0,0,0) 100%)',
          }}
        />
        {/* Bottom scrim so the copy reads cleanly over the video */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              'linear-gradient(180deg, rgba(0,0,0,0) 30%, rgba(0,0,0,0.55) 62%, rgba(0,0,0,0.9) 100%), linear-gradient(90deg, rgba(0,0,0,0.55) 0%, rgba(0,0,0,0) 65%)',
          }}
        />

        {/* ══════ HERO COPY OVERLAID ON VIDEO ══════ */}
        <div className="absolute inset-x-0 bottom-0 z-10 pb-[max(2rem,calc(var(--cookie-banner-h,0px)+1rem))] sm:pb-[max(3rem,calc(var(--cookie-banner-h,0px)+1rem))] lg:pb-[max(3.5rem,calc(var(--cookie-banner-h,0px)+1rem))]">
          <div className="home-container">
            <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-8">
              <div className="max-w-[760px] text-left">
                <h1 className="font-bold tracking-[-0.03em] leading-[1.05] text-[clamp(2rem,min(5vw,8vh),4.25rem)] text-white mb-4 sm:mb-5 drop-shadow-[0_2px_20px_rgba(0,0,0,0.45)]">
                  5+ Years of Shipping Real&nbsp;3D<span style={{ color: '#4169E1' }}>.</span>
                </h1>
                <p className="ch-copy hidden sm:block text-base md:text-lg leading-relaxed text-white/80 max-w-[600px] mb-6">
                  100+ clients and a 92% retention rate, built by showing up, sweating the details, and shipping work that actually sells.
                </p>
                <div className="flex flex-wrap items-center gap-3">
                  <a
                    data-track-id="clients-calendly-hero"
                    href={CALENDLY_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="ch-btn-primary inline-flex items-center justify-center gap-2 bg-[#3558D4] hover:bg-[#2A48B8] active:scale-95 text-white px-6 sm:px-7 py-3 sm:py-3.5 rounded-full text-sm font-semibold transition-all shadow-lg shadow-[#4169E1]/40"
                  >
                    <span>Schedule a Call</span>
                    <FiArrowRight />
                  </a>
                  <Link
                    href="/portfolio"
                    className="ch-btn-ghost inline-flex items-center justify-center gap-2 border border-white/30 bg-white/10 hover:bg-white/20 backdrop-blur-md text-white px-6 sm:px-7 py-3 sm:py-3.5 rounded-full text-sm font-semibold active:scale-95 transition-all"
                  >
                    Explore Work
                  </Link>
                </div>
              </div>

              {/* Glass stats card (desktop) */}
              <div className="ch-stats hidden lg:grid grid-cols-3 divide-x divide-white/15 pt-6">
                {STATS.map((st) => (
                  <div key={st.label} className="pl-7 pr-10 text-left">
                    <div className="ch-num text-5xl font-bold tracking-tight leading-none text-white">
                      {st.value}
                      <span className="ch-accent" style={{ color: '#6f93ff' }}>{st.suffix}</span>
                    </div>
                    <div className="ch-label mt-2 text-xs font-medium text-white/65 whitespace-nowrap">{st.label}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
        <Header darkHero={true} />
      </section>

      {/* ══════ CLIENT REVIEWS ══════ */}
      <ClientReviews hideHeader clickToPlay initialReviews={Array.isArray(reviews) && reviews.length > 0 ? reviews : null} />

      <div
        className={`pt-2 sm:pt-4 pb-12 sm:pb-20 transition-colors duration-300 ${isLight ? 'bg-white' : 'bg-black'
          }`}
      >
        {/* ══════ FILTER + GRID ══════ */}
        <section className="home-container">
          <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-5 mb-8 sm:mb-10">
            <h2 className={`text-2xl sm:text-3xl font-bold tracking-tight ${isLight ? 'text-zinc-900' : 'text-white'}`}>
              Brands we build with<span style={{ color: '#4169E1' }}>.</span>
            </h2>
            <div className="relative w-full sm:w-64" ref={ddRef}>
              <button
                type="button"
                onClick={() => setDdOpen((o) => !o)}
                aria-haspopup="listbox"
                aria-expanded={ddOpen}
                aria-label="Filter clients by industry"
                className={`w-full flex items-center justify-between gap-3 rounded-full border px-5 py-2.5 text-sm font-semibold transition-all ${
                  isLight
                    ? 'border-zinc-300 bg-white text-zinc-800 hover:border-[#3558D4]'
                    : 'border-white/15 bg-white/[0.04] text-white hover:border-white/40'
                } ${ddOpen ? '!border-[#3558D4]' : ''}`}
              >
                <span className="truncate">{industry}</span>
                <svg className={`w-4 h-4 flex-shrink-0 transition-transform ${ddOpen ? 'rotate-180' : ''}`} viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 8l5 5 5-5" /></svg>
              </button>
              {ddOpen && (
                <ul
                  role="listbox"
                  className={`absolute right-0 left-0 top-full mt-2 z-30 max-h-72 overflow-auto rounded-2xl border p-1.5 shadow-xl ${
                    isLight ? 'border-zinc-200 bg-white' : 'border-white/10 bg-[#111114]'
                  }`}
                >
                  {industries.map((i) => {
                    const on = i === industry;
                    return (
                      <li key={i} role="option" aria-selected={on}>
                        <button
                          type="button"
                          onClick={() => { setIndustry(i); setDdOpen(false); }}
                          className={`w-full text-left rounded-xl px-4 py-2 text-sm font-medium transition-colors ${
                            on
                              ? 'bg-[#3558D4] text-white'
                              : isLight
                                ? 'text-zinc-700 hover:bg-zinc-100'
                                : 'text-zinc-300 hover:bg-white/10'
                          }`}
                        >
                          {i}
                        </button>
                      </li>
                    );
                  })}
                </ul>
              )}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
            {visible.map((c) => {
              const cardClass = `group flex flex-col rounded-2xl border p-6 sm:p-8 transition-all duration-300 hover:-translate-y-1 ${isLight
                ? 'border-zinc-200 bg-white hover:border-[#3558D4] hover:shadow-[0_12px_32px_-12px_rgba(53,88,212,0.35)]'
                : 'border-white/10 bg-[#111114] hover:border-[#4169E1]/60 hover:shadow-[0_16px_36px_-14px_rgba(65,105,225,0.28)]'
                }`;
              const cardContent = (
                <>
                  {/* Row 1: logo */}
                  <div className="h-20 flex items-center mb-5">
                    {c.logoText || !c.logo ? (
                      <span className={`font-bold text-xl sm:text-2xl tracking-tight leading-none ${isLight ? 'text-zinc-900' : 'text-white'}`}>
                        {c.logoText || c.name}
                      </span>
                    ) : (
                      <ClientLogo
                        src={c.logo}
                        alt={`${c.name} logo`}
                        className={c.logoWhite ? (isLight ? 'brightness-0' : 'brightness-0 invert') : ''}
                      />
                    )}
                  </div>
                  {/* Row 2: client name left, category right */}
                  {(c.clientName || c.industry) && (
                    <div className={`flex min-h-[64px] items-center justify-between gap-3 border-y py-3 mb-5 ${isLight ? 'border-zinc-200' : 'border-white/10'}`}>
                      {c.clientName && (
                        <h3 className={`min-w-0 text-base sm:text-lg font-semibold tracking-tight leading-snug break-words ${isLight ? 'text-zinc-900' : 'text-white'}`}>
                          {c.clientName}
                        </h3>
                      )}
                      {c.industry && (
                        <span className={`${c.clientName ? 'ml-auto max-w-[48%]' : ''} shrink-0 text-center text-[10px] font-bold uppercase tracking-[0.1em] rounded-full px-3 py-1.5 ${isLight ? 'text-[#3558D4] bg-[#3558D4]/[0.08]' : 'text-[#9db4ff] bg-[#3558D4]/15'}`}>
                          {c.industry}
                        </span>
                      )}
                    </div>
                  )}
                  <p className={`text-sm sm:text-[15px] leading-relaxed flex-1 mb-7 ${isLight ? 'text-zinc-600' : 'text-zinc-300'}`}>
                    {c.blurb}
                  </p>
                  <div className={`flex items-center justify-between gap-4 border-t pt-5 ${isLight ? 'border-zinc-200' : 'border-white/10'}`}>
                    <span className={`text-sm font-semibold ${isLight ? 'text-zinc-900' : 'text-white'}`}>Case study</span>
                    <span className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full border transition-colors group-hover:bg-[#3558D4] group-hover:border-[#3558D4] group-hover:text-white ${isLight ? 'border-zinc-300 text-zinc-700' : 'border-white/20 text-zinc-300'}`}>
                      <FiArrowRight />
                    </span>
                  </div>
                </>
              );

              return c.isExternal ? (
                <a key={c.id} href={c.href} target="_blank" rel="noopener noreferrer" className={cardClass}>
                  {cardContent}
                </a>
              ) : (
                <Link key={c.id} href={c.href} className={cardClass}>
                  {cardContent}
                </Link>
              );
            })}
          </div>
        </section>

      </div>

      <Footer />
    </div>
  );
};

export default ClientsPage;
