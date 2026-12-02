'use client';

import React, { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import { FiArrowRight, FiChevronDown } from 'react-icons/fi';
import Header from './layouts/Header';
import Footer from './layouts/Footer';
import ClientReviews from './features/ClientReviews';
import { useTheme } from './providers/ThemeProvider';
import { HERO_ASSETS } from '@/constants/assets';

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

const caseStudyHref = (slug) => {
  const clean = typeof slug === 'string' ? slug.trim() : '';
  if (!clean) return '/';
  if (/^https?:\/\/\S+$/i.test(clean)) return clean;
  if (/^www\.\S+$/i.test(clean)) return `https://${clean}`;
  if (/^\/(?!\/)[\w\-./?=&%#]*$/.test(clean)) return clean;
  return `/case-study/${encodeURIComponent(clean)}`;
};

const ClientsPage = ({ clients: clientList = [], reviews = [] }) => {
  const { isLight } = useTheme();
  const [industry, setIndustry] = useState('All industries');

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const clients = useMemo(
    () => (Array.isArray(clientList) ? clientList : []).map((c) => {
      const href = caseStudyHref(c.caseStudySlug);
      return {
        ...c,
        blurb: c.blurb || FALLBACK_BLURB,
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
    >
      {/* ══════ HERO VIDEO (CLEAN FULL-BLEED VR VIDEO) ══════ */}
      <section className="clients-hero-section keep-dark-hero relative w-full h-[52vh] sm:h-[65vh] md:h-[76vh] lg:h-[82vh] min-h-[320px] max-h-[860px] overflow-hidden bg-black">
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
        <Header darkHero={true} />
      </section>

      {/* ══════ HERO INTRO TEXT (BELOW VIDEO, ALIGNED WITH .home-container) ══════ */}
      <section
        className={`w-full pt-12 sm:pt-16 md:pt-20 pb-2 sm:pb-4 transition-colors duration-300 ${
          isLight ? 'bg-white' : 'bg-black'
        }`}
      >
        <div className="home-container">
          <div className="max-w-[900px] text-left">
            <h1
              className={`font-bold tracking-[-0.03em] leading-[1.06] text-[clamp(2.25rem,5.2vw,4.75rem)] mb-5 sm:mb-6 ${
                isLight ? 'text-zinc-900' : 'text-white'
              }`}
            >
              5+ Years of Over Delivering<span style={{ color: '#4169E1' }}>.</span>
            </h1>

            <p
              className={`text-base sm:text-lg md:text-xl font-normal leading-relaxed max-w-[700px] mb-7 sm:mb-8 ${
                isLight ? 'text-zinc-600' : 'text-zinc-300'
              }`}
            >
              100+ active clients and a 92% retention rate, earned through AI-augmented delivery that compounds value across every engagement.
            </p>

            <div className="flex flex-wrap items-center gap-3.5">
              <a
                data-track-id="clients-calendly-hero"
                href={CALENDLY_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 bg-[#3558D4] hover:bg-[#2A48B8] active:scale-95 text-white px-7 py-3.5 rounded-full text-sm font-semibold transition-all shadow-lg shadow-[#4169E1]/30"
              >
                <span>Schedule a Call</span>
                <FiArrowRight />
              </a>
              <Link
                href="/portfolio"
                className={`inline-flex items-center justify-center gap-2 border px-7 py-3.5 rounded-full text-sm font-semibold active:scale-95 transition-all ${
                  isLight
                    ? 'border-zinc-300 bg-white hover:bg-zinc-100 text-zinc-900'
                    : 'border-white/25 hover:border-white/55 bg-white/[0.03] hover:bg-white/10 text-white'
                }`}
              >
                Explore Work
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ══════ CLIENT REVIEWS ══════ */}
      <ClientReviews initialReviews={Array.isArray(reviews) && reviews.length > 0 ? reviews : null} />

      <div
        className={`pt-2 sm:pt-4 pb-12 sm:pb-20 transition-colors duration-300 ${isLight ? 'bg-white' : 'bg-black'
          }`}
      >
        {/* ══════ FILTER + GRID ══════ */}
        <section className="home-container">
          <div className="flex flex-col md:flex-row md:items-end md:justify-end gap-6 mb-10 sm:mb-12">
            <div className="relative w-full md:w-64 flex-shrink-0">
              <label htmlFor="client-industry" className="sr-only">Filter clients by industry</label>
              <select
                id="client-industry"
                value={industry}
                onChange={(e) => setIndustry(e.target.value)}
                className={`w-full appearance-none rounded-lg border px-4 py-3 pr-10 text-sm focus:outline-none focus:border-[#3558D4] focus:ring-2 focus:ring-[#3558D4]/20 transition-colors ${isLight
                  ? 'border-zinc-300 bg-white text-zinc-900'
                  : 'border-white/15 bg-[#111114] text-white'
                  }`}
              >
                {industries.map((i) => (
                  <option
                    key={i}
                    value={i}
                    className={isLight ? 'bg-white text-zinc-900' : 'bg-[#111114] text-white'}
                  >
                    {i}
                  </option>
                ))}
              </select>
              <FiChevronDown
                className={`pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2 ${isLight ? 'text-zinc-500' : 'text-zinc-400'
                  }`}
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
            {visible.map((c) => {
              const cardClass = `group flex flex-col rounded-2xl border p-6 sm:p-8 transition-all duration-300 ${isLight
                ? 'border-[#3558D4]/35 bg-white hover:border-[#3558D4] hover:shadow-[0_12px_32px_-12px_rgba(53,88,212,0.35)]'
                : 'border-white/10 bg-[#111114] hover:border-[#4169E1]/60 hover:shadow-[0_16px_36px_-14px_rgba(65,105,225,0.28)]'
                }`;
              const cardContent = (
                <>
                  <div className="h-14 flex items-center mb-5">
                    {c.logoText || !c.logo ? (
                      <span className={`font-bold text-xl sm:text-2xl tracking-tight leading-none ${isLight ? 'text-zinc-900' : 'text-white'}`}>
                        {c.logoText || c.name}
                      </span>
                    ) : (
                      <img
                        src={c.logo}
                        alt={`${c.name} logo`}
                        loading="lazy"
                        decoding="async"
                        className={`max-h-12 max-w-[180px] w-auto object-contain object-left ${c.logoWhite ? (isLight ? 'brightness-0' : 'brightness-0 invert') : ''
                          }`}
                      />
                    )}
                  </div>
                  {c.industry && (
                    <span
                      className={`inline-block self-start text-[11px] font-bold uppercase tracking-wider rounded-full px-3 py-1 mb-3 ${isLight
                        ? 'text-[#3558D4] bg-[#3558D4]/10'
                        : 'text-[#7b9cff] bg-[#3558D4]/15'
                        }`}
                    >
                      {c.industry}
                    </span>
                  )}
                  <p
                    className={`text-sm sm:text-base leading-relaxed flex-1 mb-6 ${isLight ? 'text-zinc-700' : 'text-zinc-300'
                      }`}
                  >
                    {c.blurb}
                  </p>
                  <div
                    className={`flex items-center justify-between border-t pt-4 ${isLight ? 'border-zinc-200' : 'border-white/10'
                      }`}
                  >
                    <span className={`text-sm font-semibold ${isLight ? 'text-zinc-900' : 'text-white'}`}>
                      Case study
                    </span>
                    <span
                      className={`flex h-9 w-9 items-center justify-center rounded-full border transition-colors group-hover:bg-[#3558D4] group-hover:border-[#3558D4] group-hover:text-white ${isLight ? 'border-zinc-300 text-zinc-700' : 'border-white/20 text-zinc-300'
                        }`}
                    >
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
