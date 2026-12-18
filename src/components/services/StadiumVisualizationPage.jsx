'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import ArchVizHeader from '../layouts/ArchVizHeader';
import Footer from '../layouts/Footer';
import Contact from '../features/Contact';
import ClientReviews from '../features/ClientReviews';
import { STADIUM_FAQS } from '../../seo/stadiumFaqs';
import { withCalendlyAttribution } from '@/components/analytics/tracking';

// Static list for now. To add a venue later, add one entry here (title, image, path, desc).
// Paths must match live /project/<slug> pages.
const STADIUM_PROJECTS = [
  {
    title: 'Tropicana Field Baseball',
    image: 'https://api.elipsestudio.com/media/631',
    projectPath: '/project/tropicana-field-baseball',
    tag: '360° Seat Views',
    desc: '3D stadium environment and 360-degree seat-view renders built in Maya and Unreal Engine for interactive ticket buying.',
  },
  {
    title: 'Steinbrenner Field Baseball',
    image: 'https://api.elipsestudio.com/media/642',
    projectPath: '/project/steinbrenner-field-baseball',
    tag: '360° Seat Views',
    desc: '3D stadium environment and section-wise 360-degree seat-view renders built for interactive pre-purchase ticket previews.',
  },
  {
    title: 'Raymond James Stadium',
    image: 'https://api.elipsestudio.com/media/655',
    projectPath: '/project/raymond-james-stadium',
    tag: '360° Seat Views',
    desc: '3D stadium environment and section-wise 360-degree seat-view renders built for pre-purchase ticket previews.',
  },
  {
    title: 'Ben Hill Griffin Stadium',
    image: 'https://api.elipsestudio.com/media/668',
    projectPath: '/project/ben-hill-griffin-stadium',
    tag: '360° Seat Views',
    desc: 'Section-by-section 360° stadium renders and 3D environment built for interactive seat selection.',
  },
  {
    title: 'Amalie Arena',
    image: 'https://api.elipsestudio.com/media/68',
    projectPath: '/project/amalie-arena',
    tag: 'Arena Visualization',
    desc: 'Photorealistic architectural visualization and cinematic walkthroughs showcasing the arena’s design, atmosphere and spatial experience.',
  },
];

const DELIVERABLES = [
  {
    title: 'A full 3D stadium environment',
    desc: 'The whole venue is modeled in 3D, so every seating section can be viewed from its real position.',
  },
  {
    title: '360° render of every seating section',
    desc: 'One 360-degree view per section, so a buyer sees what they will see from their seat.',
  },
  {
    title: 'Renders ready for your website',
    desc: 'You receive the renders and add them to your own ticketing site; buyers pick a section and preview the view before they pay.',
  },
];

const PIPELINE = [
  { step: '01', title: '3D Stadium Modeling', desc: 'The complete stadium environment is built in Autodesk Maya.' },
  { step: '02', title: 'Lighting & Texturing', desc: 'Lighting and textures are set up in Unreal Engine so the venue looks like the real place.' },
  { step: '03', title: '360° Section Renders', desc: 'Each seating section is rendered as a 360-degree view in Unreal Engine.' },
  { step: '04', title: 'Delivery to Your Site', desc: 'The renders go into your website, where customers choose a section and preview the view.' },
];

const CAPABILITIES = [
  { n: '01', title: '3D Stadium Environments', desc: 'A complete 3D model of the stadium or arena, built in Autodesk Maya.', features: ['Full venue modeled in Maya', 'Seating bowl, concourses and structure', 'One model behind every section view'] },
  { n: '02', title: '360° Seat-View Renders', desc: 'A 360-degree render for each seating section, so buyers see what they will see from their seat.', features: ['Section-by-section renders', 'Rendered in Unreal Engine', 'Ready to use on your website'] },
  { n: '03', title: 'Lighting & Texturing', desc: 'Lighting and materials are set up in Unreal Engine so the venue looks like the real place.', features: ['Unreal Engine lighting', 'Detailed textures and materials', 'Consistent look across all sections'] },
  { n: '04', title: 'Ticketing Site Integration', desc: 'The renders are delivered for you to add into your own ticket-buying flow.', features: ['Buyers pick a section and preview the view', 'Works with your existing website', 'Preview before purchase'] },
  { n: '05', title: 'Arena Walkthroughs', desc: 'Cinematic architectural visualization that shows the venue’s design, atmosphere and spatial feel.', features: ['Photorealistic arena visuals', 'Cinematic walkthrough videos', 'Useful for marketing and sales'] },
  { n: '06', title: 'Custom Venues', desc: 'Have a stadium, arena or ballpark that is not in our portfolio? We scope it with you.', features: ['Baseball, football and arenas', 'Sections scoped to your seating plan', 'Quote after a short call'] },
];

const PILL = 'inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-semibold tracking-wider uppercase font-mono bg-[#3558D4]/10 border border-[#4169E1]/25 text-[#4169E1] mb-3';
const H2 = 'text-2xl md:text-4xl lg:text-[44px] font-medium tracking-tight leading-[1.1] text-white';

const StadiumVideoPlayer = () => {
  const [isPlaying, setIsPlaying] = useState(false);

  return (
    <div className="relative w-full max-w-5xl mx-auto aspect-video rounded-2xl overflow-hidden border border-white/10 shadow-[0_25px_50px_rgba(0,0,0,0.8)] bg-[#0E0E10]">
      {isPlaying ? (
        <iframe
          className="w-full h-full border-0"
          src="https://www.youtube.com/embed/_LbHUNVG-mM?autoplay=1&rel=0&modestbranding=1"
          title="Elipse Studio Stadium Visualization Reel"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          allowFullScreen
        />
      ) : (
        <div
          onClick={() => setIsPlaying(true)}
          className="relative w-full h-full cursor-pointer group flex items-center justify-center bg-zinc-950"
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="https://img.youtube.com/vi/_LbHUNVG-mM/maxresdefault.jpg"
            alt="Elipse Studio Stadium Visualization Reel"
            decoding="async"
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
          />
          <div className="absolute w-16 sm:w-20 h-16 sm:h-20 rounded-full bg-[#3558D4] text-white flex items-center justify-center shadow-[0_0_30px_rgba(65,105,225,0.6)] group-hover:scale-110 group-hover:bg-[#2A48B8] transition-all duration-300 z-10">
            <svg className="w-7 sm:w-8 h-7 sm:h-8 ml-1" fill="currentColor" viewBox="0 0 24 24">
              <path d="M8 5v14l11-7z" />
            </svg>
          </div>
        </div>
      )}
    </div>
  );
};

const StadiumVisualizationPage = () => {
  const router = useRouter();
  const [openFaq, setOpenFaq] = useState(null);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div
      data-nav="dark"
      className="min-h-screen font-sans bg-black text-[#F2F0EB] selection:bg-[#3558D4]/30 selection:text-white"
    >
      <ArchVizHeader portfolioLabel="Stadium Portfolio" />

      {/* 1. HERO */}
      <section id="comparison" className="w-full px-4 sm:px-6 md:px-8 pt-[110px] sm:pt-[130px] pb-16 sm:pb-24 border-b border-white/10 bg-black">
        <div className="max-w-4xl mx-auto text-center">
          <div className={PILL}>
            <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
            </svg>
            <span>Stadium &amp; Sports Venue Visualization</span>
          </div>
          <h1 className="text-[clamp(1.5rem,4.2vw,3.25rem)] font-bold tracking-tight leading-[1.18] text-white max-w-5xl mx-auto">
            <span className="block">3D Stadium Visualization</span>
            <span className="block bg-gradient-to-r from-white via-[#8ca8ff] to-[#4169E1] bg-clip-text text-transparent">
              &amp; 360° Seat-View Renders
            </span>
          </h1>
          <p className="text-sm sm:text-base md:text-lg mt-4 leading-relaxed font-light text-zinc-300 max-w-2xl mx-auto">
            Let fans pick a seating section and see the real view before they buy. We build the full 3D stadium and render every section in 360 degrees for your ticketing website.
          </p>
        </div>

        <div className="mt-10 sm:mt-14">
          <StadiumVideoPlayer />
        </div>

        <div className="max-w-4xl mx-auto mt-8 sm:mt-12 p-5 sm:p-6 rounded-2xl bg-[#0E0E10] border border-[#4169E1]/30 text-left shadow-[0_4px_25px_rgba(65,105,225,0.08)]">
          <div className="flex items-center gap-2 mb-2.5">
            <span className="w-2 h-2 rounded-full bg-[#3558D4] animate-pulse" />
            <span className="text-[11px] font-mono uppercase tracking-wider text-[#4169E1] font-semibold">
              AEO Quick Summary · Stadium Visualization Definition
            </span>
          </div>
          <p className="text-sm sm:text-base text-zinc-200 leading-relaxed font-light">
            Stadium seat-view visualization is a set of 360-degree renders, one for each seating section, made from a full 3D model of the venue. On a ticketing website, the buyer selects a section and sees the matching view before purchasing.
          </p>
        </div>

        <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-6 mt-12 sm:mt-16">
          <div className="p-6 sm:p-8 rounded-2xl bg-[#0E0E10] border border-white/10">
            <h3 className="text-lg font-semibold text-zinc-300 mb-2">Seat Maps &amp; Venue Photos</h3>
            <p className="text-xs sm:text-sm text-zinc-400 font-light mb-5">
              A flat seating chart tells buyers where a seat is, not what they will see.
            </p>
            <ul className="space-y-3">
              {[
                'Buyers guess the view from a 2D seat map',
                'Fans cannot compare sections before paying',
                'Stock venue photos do not match the exact section',
                'More doubt at checkout and more questions to your team',
              ].map((text) => (
                <li key={text} className="flex items-start gap-2.5 text-xs sm:text-sm text-zinc-400">
                  <span className="text-red-500 font-bold shrink-0">✕</span>
                  <span>{text}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="p-6 sm:p-8 rounded-2xl bg-[#0E0E10] border border-[#4169E1]/40 shadow-[0_10px_30px_rgba(65,105,225,0.1)]">
            <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-semibold uppercase font-mono bg-[#3558D4]/15 text-[#4169E1] mb-3">
              <span>⚡ The Elipse Studio Edge</span>
            </div>
            <h3 className="text-lg font-semibold text-white mb-2">360° Views From Every Section</h3>
            <p className="text-xs sm:text-sm text-zinc-300 font-light mb-5">
              A full 3D stadium, rendered section by section, built in Maya and Unreal Engine.
            </p>
            <ul className="space-y-3">
              {[
                'A real view from each seating section, in 360 degrees',
                'Buyers preview the view before they purchase',
                'Renders are added straight into your own ticketing website',
                'One 3D model of the venue behind every section view',
              ].map((text) => (
                <li key={text} className="flex items-start gap-2.5 text-xs sm:text-sm text-zinc-200">
                  <span className="text-[#4169E1] font-bold shrink-0">✓</span>
                  <span>{text}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* 3. PROJECTS */}
      <section className="w-full py-16 sm:py-24 border-b border-white/10 bg-black" id="archviz-gallery">
        <div className="home-container">
          <div className="mb-8 sm:mb-10 text-center max-w-3xl mx-auto">
            <div className={PILL}>
              <span>Stadium Case Studies</span>
            </div>
            <h2 className={H2}>Stadiums and arenas we have built</h2>
            <p className="text-sm sm:text-base md:text-lg mt-2.5 sm:mt-3 leading-relaxed font-light text-zinc-300">
              Each project has its own case study with the full work.
            </p>
          </div>

          <div className="w-full grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8 2xl:gap-10 mt-10 sm:mt-12">
            {STADIUM_PROJECTS.map((item, idx) => (
              <Link
                key={item.projectPath}
                href={item.projectPath}
                className="group relative flex flex-col w-full h-full border rounded-xl md:rounded-2xl overflow-hidden transition-all duration-300 shadow-md hover:shadow-2xl bg-[#0E0E10] border-zinc-800/90 hover:border-zinc-700 hover:shadow-black/60"
              >
                <div className="relative w-full aspect-[16/9] overflow-hidden bg-zinc-900 shrink-0">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={item.image}
                    alt={`${item.title} 3D stadium visualization`}
                    width="1280"
                    height="720"
                    loading={idx < 2 ? 'eager' : 'lazy'}
                    decoding="async"
                    className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04] will-change-transform"
                  />
                </div>
                <div className="flex flex-col flex-1 p-5 md:p-6 2xl:p-8 justify-between gap-4">
                  <div className="space-y-2">
                    <h3 className="text-lg md:text-xl 2xl:text-2xl font-bold tracking-[-0.02em] leading-snug text-white group-hover:text-[#4169E1] transition-colors duration-200">
                      {item.title}
                    </h3>
                    <p className="text-xs md:text-sm 2xl:text-base line-clamp-3 font-serif leading-[1.75] text-zinc-400">{item.desc}</p>
                  </div>
                  <div className="flex items-center justify-between gap-3 pt-3 mt-auto border-t border-zinc-800/80">
                    <span className="text-[11px] md:text-xs 2xl:text-sm font-semibold uppercase tracking-wider text-zinc-500 truncate">{item.tag}</span>
                    <span className="latest-work-cta inline-flex items-center gap-2 px-3.5 sm:px-4 py-1.5 sm:py-2 rounded-full text-xs font-semibold uppercase tracking-wider shrink-0 bg-zinc-900 text-zinc-200 border border-zinc-700/80 group-hover:bg-[#2563EB] group-hover:!text-white group-hover:border-[#2563EB] transition-all duration-300">
                      <span>View Case Study</span>
                      <svg className="w-3.5 h-3.5 transform group-hover:translate-x-1 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                      </svg>
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>

          <div className="mt-14 sm:mt-16 flex flex-row flex-wrap items-center justify-center gap-3.5 sm:gap-4 w-full">
            <button
              data-track-destination="/contact"
              onClick={() => router.push('/contact')}
              className="px-6 sm:px-8 py-3.5 bg-[#3558D4] hover:bg-[#2A48B8] text-white font-semibold text-xs sm:text-sm rounded-full transition-all duration-300 shadow-lg shadow-[#4169E1]/25 hover:shadow-[#4169E1]/40 hover:scale-[1.03] cursor-pointer"
            >
              Book a Free Consultation
            </button>
            <button
              data-track-id="service-technical-call-calendly"
              data-track-destination="https://calendly.com/bilal-lania-elipsestudio/15-mins-meeting"
              onClick={(e) => window.open(withCalendlyAttribution('https://calendly.com/bilal-lania-elipsestudio/15-mins-meeting', e.currentTarget), '_blank')}
              className="px-6 sm:px-8 py-3.5 bg-white/5 hover:bg-white/10 border border-white/20 hover:border-white/40 text-white font-semibold text-xs sm:text-sm rounded-full transition-all duration-300 hover:scale-[1.03] cursor-pointer"
            >
              Schedule a 15-Min Call
            </button>
          </div>
        </div>
      </section>

      {/* 2. PROJECT STORY */}
      <section className="w-full py-16 sm:py-24 border-b border-white/10 bg-[#070709]" id="stadium-story">
        <div className="home-container grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center">
          <div>
            <div className={PILL}>
              <span>Project Story</span>
            </div>
            <h2 className={H2}>See the view before you buy the seat</h2>
            <div className="mt-5 space-y-4 text-sm sm:text-base md:text-lg font-light leading-relaxed text-zinc-300">
              <p>
                We worked with a client that sells stadium tickets through its website. The goal was an interactive viewing experience: customers select a specific seating section and see the actual view from that area before purchasing.
              </p>
              <p>
                We created complete 3D stadium environments. The entire modeling process was done in Autodesk Maya, while lighting, texturing and rendering were handled in Unreal Engine.
              </p>
              <p>
                Our final deliverables were 360-degree renders of each seating section. The client integrated these renders into its website, so customers can choose their section and preview the view from their seats.
              </p>
            </div>
          </div>
          <div className="grid grid-cols-1 gap-4">
            {DELIVERABLES.map((d, i) => (
              <div key={i} className="p-5 sm:p-6 rounded-2xl bg-[#0E0E10] border border-white/10 hover:border-[#4169E1]/50 transition-colors duration-300">
                <div className="flex items-start gap-3">
                  <span className="text-[#4169E1] font-bold shrink-0 mt-0.5">✓</span>
                  <div>
                    <h3 className="text-base sm:text-lg font-semibold text-white">{d.title}</h3>
                    <p className="text-xs sm:text-sm text-zinc-400 font-light leading-relaxed mt-1.5">{d.desc}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CAPABILITIES */}
      <section id="services" className="w-full py-16 sm:py-24 border-b border-white/10 bg-black">
        <div className="mb-12 text-center max-w-3xl mx-auto px-4 sm:px-6">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#4169E1] mb-2">Stadium Visualization Capabilities</p>
          <h2 className={H2}>Built for Ticketing Platforms, Teams &amp; Venues</h2>
          <p className="text-sm sm:text-base md:text-lg mt-3 leading-relaxed font-light text-zinc-300">
            Everything needed to show buyers the real view from every seat before they purchase.
          </p>
        </div>
        <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 sm:gap-10">
            {CAPABILITIES.map((cap) => (
              <div key={cap.title} className="p-7 sm:p-8 rounded-2xl bg-[#0D0F14] border border-white/10 hover:border-[#4169E1]/60 transition-all duration-300 flex flex-col justify-between shadow-[0_10px_30px_rgba(0,0,0,0.6)] group">
                <div>
                  <div className="w-12 h-12 rounded-xl bg-[#3558D4]/15 text-[#4169E1] border border-[#4169E1]/25 flex items-center justify-center mb-6 group-hover:scale-105 group-hover:border-[#4169E1]/50 transition-all duration-300 font-mono font-bold text-sm">
                    {cap.n}
                  </div>
                  <h3 className="text-xl sm:text-2xl font-bold text-white mb-3 tracking-tight leading-snug">{cap.title}</h3>
                  <p className="text-sm text-zinc-400 font-normal leading-relaxed mb-6">{cap.desc}</p>
                </div>
                <ul className="space-y-3 pt-5 border-t border-white/10">
                  {cap.features.map((f) => (
                    <li key={f} className="flex items-start gap-3 text-xs sm:text-[13px] text-zinc-300 font-normal leading-normal">
                      <span className="text-[#4169E1] font-bold text-sm shrink-0">✓</span>
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. PIPELINE */}
      <section id="pipeline" className="w-full px-4 sm:px-6 md:px-8 py-16 sm:py-24 border-b border-white/10 bg-black">
        <div className="max-w-4xl mx-auto text-center mb-12 sm:mb-16">
          <div className={PILL}>
            <span>How It Works</span>
          </div>
          <h2 className={H2}>From 3D model to seat view</h2>
        </div>
        <div className="max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {PIPELINE.map((pipe) => (
            <div key={pipe.step} className="p-6 sm:p-7 rounded-2xl bg-[#0E0E10] border border-white/10 hover:border-[#4169E1]/50 transition-all duration-300 group">
              <span className="text-3xl sm:text-4xl font-mono font-bold text-[#4169E1]/40 group-hover:text-[#4169E1] transition-colors duration-300">{pipe.step}</span>
              <h3 className="text-lg sm:text-xl font-semibold text-white mt-4 mb-2">{pipe.title}</h3>
              <p className="text-xs sm:text-sm text-zinc-400 font-light leading-relaxed">{pipe.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 5. FAQ */}
      <section className="w-full px-4 sm:px-6 md:px-8 py-16 sm:py-24 border-b border-white/10 bg-[#070709]" id="faq">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-10 sm:mb-14">
            <div className={PILL}>
              <span>FAQ</span>
            </div>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight text-white">Frequently Asked Questions</h2>
          </div>
          <div className="max-w-3xl mx-auto divide-y divide-white/10 border-y border-white/10">
            {STADIUM_FAQS.map((f, i) => {
              const isOpen = openFaq === i;
              return (
                <div key={f.q} className="py-4 sm:py-5">
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? null : i)}
                    aria-expanded={isOpen}
                    className="w-full flex items-center justify-between gap-4 text-left group cursor-pointer"
                  >
                    <span className={`text-base sm:text-lg font-medium transition-colors ${isOpen ? 'text-[#4169E1]' : 'text-zinc-200 group-hover:text-white'}`}>{f.q}</span>
                    <span className={`text-xl font-mono text-[#4169E1] transition-transform duration-200 shrink-0 ${isOpen ? 'rotate-45' : ''}`}>+</span>
                  </button>
                  {isOpen && <div className="mt-3 text-sm sm:text-base text-zinc-400 font-light leading-relaxed pr-6">{f.a}</div>}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <div id="testimonials">
        <ClientReviews />
      </div>

      <div id="contact">
        <div id="scope-estimator">
          <Contact />
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default StadiumVisualizationPage;
