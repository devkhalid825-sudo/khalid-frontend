'use client';

// Page chrome (header, hero, marquee, CTA, footer) shared by the 2027 guides.
import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { FiCopy, FiCheck, FiArrowRight } from 'react-icons/fi';
import Header from '../layouts/Header';
import Footer from '../layouts/Footer';
import { Stat } from './articleKit';

const CALENDLY_URL = 'https://calendly.com/bilal-lania-elipsestudio/15-mins-meeting';

const ArticleShell = ({ trackId, titleAccent, titleRest, subtitle, byline, meta, heroImg, heroAlt, heroImgClassName = 'object-center', marquee, tldrLabel, tldr, tldrExtra, snapshotLabel, stats, children, ctaTitle, ctaBody, ctaBody2, footerLine }) => {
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

  return (
    <div data-nav="light" className="hardcoded-article w-full min-h-screen overflow-x-hidden bg-white text-zinc-900 selection:bg-[#3558D4]/30 selection:text-white">
      <Header lightHero={true} hideThemeToggle={true} homeScroll={true} />

      <main className="px-3 sm:px-6 md:px-10 lg:px-14 xl:px-16 pt-14 sm:pt-16 md:pt-20 pb-12 sm:pb-20 bg-white">
        {/* HERO */}
        <section className="relative bg-white text-neutral-900 pt-0 pb-6 sm:pb-8 md:pt-1 md:pb-10 overflow-hidden mb-4 sm:mb-8">
          <div className="max-w-5xl mx-auto flex flex-col items-center text-center pt-8 md:pt-0">
            <h1 className="text-[21px] sm:text-3xl md:text-4xl lg:text-[44px] font-bold tracking-tight text-neutral-900 max-w-4xl leading-[1.22] sm:leading-[1.18] mb-5 sm:mb-7 px-2 sm:px-4 [text-wrap:balance]">
              <span className="block sm:inline" style={{ color: '#4169E1' }}>{titleAccent}</span>{' '}
              <span className="block sm:inline mt-0.5 sm:mt-0">{titleRest}</span>
            </h1>

            <div className="w-full max-w-4xl lg:max-w-5xl mx-auto px-2 sm:px-4 mb-6 sm:mb-8 relative">
              <div className="absolute inset-0 max-w-3xl mx-auto bg-blue-100/60 rounded-full blur-3xl -z-10 pointer-events-none" />
              <div className="relative w-full aspect-video rounded-2xl sm:rounded-3xl overflow-hidden shadow-2xl border-2 sm:border-4 border-white bg-black z-10">
                <img src={heroImg} alt={heroAlt} className={`w-full h-full object-cover ${heroImgClassName}`} decoding="async" />
              </div>
            </div>

            <p className="text-base sm:text-lg md:text-xl font-semibold text-zinc-800 max-w-3xl mb-3 px-3 leading-snug">{subtitle}</p>
            <p className="text-[11px] sm:text-xs font-semibold tracking-widest uppercase text-neutral-500 mb-2 px-2">{byline}</p>
            <p className="text-[11px] sm:text-xs font-semibold tracking-widest uppercase text-neutral-500 mb-6 sm:mb-8 px-2">{meta}</p>

            <div className="mt-2 hidden sm:flex flex-row items-center gap-4 px-6 py-3 rounded-full shadow-xl" style={{ backgroundColor: '#0B0D14', color: '#FFFFFF' }}>
              <a data-track-id={`article-calendly-${trackId}-1`} href={CALENDLY_URL} target="_blank" rel="noopener noreferrer" className="text-xs sm:text-sm font-semibold underline transition-opacity hover:opacity-80" style={{ color: '#FFFFFF' }}>
                Book a Scoping Call ↗
              </a>
              <span className="hidden sm:block h-4 w-px" style={{ backgroundColor: '#334155' }} />
              <Link href="/services/3d-product-configurators" className="text-xs sm:text-sm font-semibold underline transition-opacity hover:opacity-80" style={{ color: '#FFFFFF' }}>
                3D Configurators ↗
              </Link>
              <span className="hidden sm:block h-4 w-px" style={{ backgroundColor: '#334155' }} />
              <a href="#journal" className="text-xs sm:text-sm font-semibold underline transition-opacity hover:opacity-80 cursor-pointer" style={{ color: '#FFFFFF' }}>
                Read the Guide ↓
              </a>
            </div>

            <a data-track-id={`article-calendly-${trackId}-1-mobile`} href={CALENDLY_URL} target="_blank" rel="noopener noreferrer" className="sm:hidden inline-flex items-center justify-center gap-2 w-full max-w-xs px-5 py-3 rounded-full text-xs font-semibold shadow-lg" style={{ backgroundColor: '#0B0D14', color: '#FFFFFF' }}>
              Book a Scoping Call <FiArrowRight />
            </a>
          </div>
        </section>

        {/* MARQUEE */}
        <section className="my-6 sm:my-10 md:my-12 overflow-hidden border-y border-zinc-200 py-3 sm:py-4 -mx-3 sm:-mx-6 md:-mx-10 lg:-mx-14 xl:-mx-16" style={{ backgroundColor: '#0B0D14' }}>
          <div style={{ animationDuration: '135s' }} className="flex space-x-12 pr-12 animate-marquee-custom whitespace-nowrap text-lg sm:text-xl md:text-2xl font-extrabold tracking-tight">
            {/* Six copies so the strip never runs out on wide screens; the CSS scrolls exactly half, so keep the count even. */}
            {Array.from({ length: 6 }, () => marquee).flat().map((item, i) => (
              <span key={i} style={{ color: item === '✦' ? '#3B82F6' : '#FFFFFF' }}>{item}</span>
            ))}
          </div>
        </section>

        {/* TL;DR */}
        <section className="py-6 sm:py-8 md:py-10">
          <div className="grid grid-cols-1 md:grid-cols-[1.15fr_0.85fr] gap-6 sm:gap-10 items-center">
            <div className="md:pt-2">
              <div className="italic text-[#2563EB] text-sm sm:text-base mb-2 font-serif">{tldrLabel}</div>
              <p className="text-base sm:text-lg text-zinc-800 leading-relaxed font-sans mb-3 font-medium">{tldr}</p>
              {tldrExtra}
            </div>
            <div className="bg-zinc-50 border border-zinc-300 p-3 sm:p-5 rounded-none relative shadow-sm">
              <p className="text-[10px] sm:text-xs uppercase font-bold tracking-wider text-zinc-500 mb-3">{snapshotLabel}</p>
              <div className="grid grid-cols-2 gap-3">
                {stats.map((s) => <Stat key={s.l} {...s} />)}
              </div>
            </div>
          </div>
        </section>

        {/* JOURNAL */}
        <section id="journal" className="py-6 sm:py-8 md:py-12 border-t border-zinc-200">
          <div className="max-w-none space-y-0">{children}</div>
        </section>

        {/* CTA */}
        <section className="py-10 sm:py-16 bg-white">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="font-serif font-medium text-2xl sm:text-3xl md:text-4xl text-zinc-900 leading-tight mb-4">{ctaTitle}</h2>
            <p className="text-zinc-600 font-sans text-xs sm:text-sm md:text-base leading-relaxed mb-4 max-w-2xl mx-auto">{ctaBody}</p>
            <p className="text-zinc-600 font-sans text-xs sm:text-sm md:text-base leading-relaxed mb-8 max-w-2xl mx-auto">{ctaBody2}</p>

            <div className="grid grid-cols-3 sm:flex sm:flex-row items-stretch sm:items-center justify-center gap-2 sm:gap-3 max-w-md sm:max-w-2xl mx-auto">
              <a data-track-id={`article-calendly-${trackId}-footer`} href={CALENDLY_URL} target="_blank" rel="noopener noreferrer" className="w-full sm:w-auto whitespace-nowrap px-2 sm:px-6 py-3.5 rounded-full bg-[#3558D4] hover:bg-[#2c49b3] active:scale-95 text-white font-sans font-semibold text-xs sm:text-sm shadow-md hover:shadow-lg transition-all flex items-center justify-center gap-2 cursor-pointer">
                <span className="sm:hidden">Book Call</span>
                <span className="hidden sm:inline">Book a Scoping Call</span>
                <FiArrowRight className="text-sm shrink-0" />
              </a>
              <Link href="/contact" className="w-full sm:w-auto whitespace-nowrap px-2 sm:px-6 py-3.5 rounded-full border border-zinc-300 hover:bg-zinc-100 active:scale-95 text-zinc-800 font-sans font-semibold text-xs sm:text-sm transition-all flex items-center justify-center gap-2 shadow-sm cursor-pointer">
                <span className="sm:hidden">Contact</span>
                <span className="hidden sm:inline">Contact Our Team</span>
              </Link>
              <button onClick={handleCopyLink} className="w-full sm:w-auto whitespace-nowrap px-2 sm:px-6 py-3.5 rounded-full border border-zinc-300 hover:bg-zinc-100 active:scale-95 text-zinc-800 font-sans font-semibold text-xs sm:text-sm transition-all flex items-center justify-center gap-2 shadow-sm cursor-pointer">
                {copied ? (<><FiCheck className="text-black" /><span className="sm:hidden">Copied</span><span className="hidden sm:inline">Link Copied</span></>) : (<><FiCopy className="text-zinc-800" /><span className="sm:hidden">Share</span><span className="hidden sm:inline">Share Guide</span></>)}
              </button>
            </div>

            <div className="mt-12 text-center">
              <div className="font-serif italic text-2xl text-zinc-900 font-semibold mb-1">Elipse Studio</div>
              <p className="text-[11px] sm:text-xs text-zinc-500 max-w-md mx-auto leading-relaxed font-sans">{footerLine}</p>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default ArticleShell;
