'use client';

import React, { useEffect, useState, useRef, useMemo } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import ConfiguratorHeader from '../layouts/ConfiguratorHeader';
import Footer from '../layouts/Footer';
import Contact from '../features/Contact';
import ClientReviews from '../features/ClientReviews';
import { getImgSrc, apiCall } from '../../utils/api';
import { CardVideo, getCardVideo } from '../features/CardVideo';
import { mergeServiceBuilds } from '../../utils/serviceProjects';

import volvoImgRaw from '../../assets/ElipseImages/hero/volve-configrator.webp';
import inverexImgRaw from '../../assets/ElipseImages/projects/G-1.webp';
import seatImgRaw from '../../assets/ElipseImages/projects/seat-2-1.webp';
import sharkImgRaw from '../../assets/About-page/shark.webp';
import kiaImgRaw from '../../assets/About-page/newkia.webp';
import marineImgRaw from '../../assets/About-page/marine.webp';
import inverxImgRaw from '../../assets/About-page/inverx.webp';
import tshirtImgRaw from '../../assets/About-page/t-shirt.webp';
import capImgRaw from '../../assets/web-app-ui/cap.webp';
import clothImgRaw from '../../assets/web-app-ui/cloth.webp';

import { withCalendlyAttribution } from '@/components/analytics/tracking';
const volvoImg = getImgSrc(volvoImgRaw);
const inverexImg = getImgSrc(inverexImgRaw);
const sharkImg = getImgSrc(sharkImgRaw);
const kiaImg = getImgSrc(kiaImgRaw);
const marineImg = getImgSrc(marineImgRaw);
const inverxImg = getImgSrc(inverxImgRaw);
const tshirtImg = getImgSrc(tshirtImgRaw);
const seatImg = getImgSrc(seatImgRaw);
const capImg = getImgSrc(capImgRaw);
const clothImg = getImgSrc(clothImgRaw);

// Selected 3D Product Configurator Portfolio Builds
const SHOW_COMPARISON_BLOCK = false;
const SHOW_PROOF_BLOCK = false;
const SHOW_KIA_VIEWER = false;
const SHOW_PORTFOLIO_HEADING = false;

const CONFIGURATOR_BUILDS = [
  {
    title: 'Kia Sportage 3D Configurator',
    category: 'Automotive WebGL',
    desc: 'Interactive 3D crossover configurator featuring day/night environment toggles, custom rims, metallic paints, and cockpit inspection.',
    image: kiaImg,
    tech: 'browser-native WebGL (PlayCanvas)',
    liveLink: 'https://legacy.elipsestudio.com/Kia/',
    projectPath: '/project/kia-configurator',
    tags: ['Automotive', 'Car'],
  },
  {
    title: 'Bean Trailer: 3D Builder',
    category: 'Overland Trailer 3D',
    desc: 'Interactive 3D overland trailer builder with modular galley kitchens, solar setups, exterior finishes, and real-time CRM synchronization.',
    image: 'https://api.elipsestudio.com/media/539',
    tech: 'Unreal Engine 5 · Pixel Streaming',
    liveLink: 'https://beantrailer.com/3D-Builder/',
    projectPath: '/project/bean-trailer-3d-builder',
    tags: ['Car', 'Automotive'],
  },
  {
    title: 'Volvo S90 Internal UE5 Benchmark',
    category: 'Vehicle Configurator',
    desc: 'Interactive 3D exterior and interior vehicle customizer with photoreal material switching, camera presets, and real-time lighting.',
    image: volvoImg,
    tech: 'Unreal Engine · WebGL',
    liveLink: 'https://legacy.elipsestudio.com/Volvo-Configurator/',
    projectPath: '/project/volvo-configurator',
    tags: ['Car', 'Automotive'],
  },
  {
    title: 'Costa Golf Cart Configurator',
    category: 'Electric Vehicle 3D',
    desc: 'Real-time 3D electric cart customizer with dynamic body color shifts, canopy styling, tire packages, and instant live quotation.',
    image: inverexImg,
    tech: 'PlayCanvas · WebGL',
    liveLink: 'https://costa-carts.netlify.app/',
    projectPath: '/project/Costa-cart',
    tags: ['Golf Cart'],
  },
  {
    title: 'BYD Shark 6 Configurator',
    category: 'Vehicle Customizer',
    desc: 'Interactive multi-angle truck builder with dynamic bullbars, roll cages, off-road accessories, and real-time SKU generation.',
    image: sharkImg,
    tech: 'PlayCanvas · WebGL',
    liveLink: 'https://legacy.elipsestudio.com/Zeus-Configurator/',
    projectPath: '/project/byd-shark-6-configurator',
    tags: ['Car', 'Automotive'],
  },
  {
    title: 'Inverex E-Bike Configurator',
    category: 'Motorcycle & EV 3D',
    desc: 'Real-time 3D electric motorcycle configurator with dynamic frame finishes, battery pack upgrades, and studio lighting controls.',
    image: inverxImg,
    tech: 'PlayCanvas · WebGL',
    liveLink: 'https://legacy.elipsestudio.com/Bike-Configurator/',
    projectPath: '/project/inverex-configurator',
    tags: ['Bike', 'Automotive'],
  },
  {
    title: 'Automotive Seat Customizer',
    category: 'Material & Trim 3D',
    desc: 'Browser-based 3D automotive seating customizer delivering photoreal micro-leather grain, seam stitching, and ergonomic cross-sections.',
    image: seatImg,
    tech: 'PlayCanvas · WebGL',
    liveLink: 'https://seat-cover-configurator.inknalgorithm.com/',
    projectPath: '/project/seat-configurator',
    tags: ['Seat', 'Automotive'],
  },
  {
    title: 'Pursuit 288 Yacht Configurator',
    category: 'Luxury Marine 3D',
    desc: 'High-fidelity real-time marine vessel customizer with bespoke hull wraps, teak decking options, cabin trims, and sea simulation.',
    image: marineImg,
    tech: 'Unreal 5 · WebGL',
    liveLink: 'https://legacy.elipsestudio.com/Yacht_Configurator/',
    projectPath: '/project/yacht-configurator',
    tags: ['Yacht', 'Automotive'],
  },
  {
    title: 'Custom Apparel 3D Configurator',
    category: 'Apparel & Fashion 3D',
    desc: 'Interactive 3D garment customization with real-time artwork placement, fabric weave textures, colorways, and instant 360° spin.',
    image: tshirtImg,
    tech: 'WebGL · Three.js',
    liveLink: 'https://legacy.elipsestudio.com/T-Shirt/',
    projectPath: '/project/t-shirt-configurator',
    tags: ['Apparel'],
  },
  {
    title: 'Cap 3D Configurator',
    category: 'Apparel & Fashion 3D',
    desc: 'Interactive real-time 3D cap customizer with fabric colorways, embroidery options, and instant 360° preview built in the browser.',
    image: capImg,
    tech: 'PlayCanvas · WebGL',
    liveLink: 'https://studenterhue.studentlife.dk/studentlife/?package=premium&program=stx',
    projectPath: '/project/cap-configurator',
    tags: ['Apparel'],
  },
  {
    title: 'Cloth 3D Configurator',
    category: 'Apparel & Fashion 3D',
    desc: 'Real-time browser-based 3D cloth configurator with material switching, print placement, and colorway customization.',
    image: clothImg,
    tech: 'PlayCanvas · WebGL',
    liveLink: 'https://democloth.studentlife.dk/',
    tags: ['Apparel'],
  },



  {
    title: 'Fruit Juice 3D Configurator',
    category: 'Product Configurator',
    desc: 'Interactive 3D product configurator for a fruit juice brand — real-time bottle customization with flavor, label, and packaging options visualized instantly in the browser.',
    image: 'https://api.elipsestudio.com/media/316',
    tech: 'PlayCanvas · WebGL',
    liveLink: 'https://playcanv.as/e/p/sMZ2SI8e/',
    projectPath: '/project/fruit-configurator',
    tags: ['Other'],
  },
  {
    title: 'Towel Configurator',
    category: 'Home & Textile 3D',
    desc: 'Browser-based interactive 3D towel customizer with real-time color, pattern, and monogram placement. Delivers instant visual feedback for B2B and B2C textile personalization.',
    image: 'https://api.elipsestudio.com/media/79',
    tech: 'WebGL · Three.js',
    liveLink: 'https://inknalgorithm.com/TowelConfigurator/',
    projectPath: '/project/towel-configurator',
    tags: ['Apparel'],
  },
  {
    title: 'Deck Configurator',
    category: 'Home & Outdoor 3D',
    desc: 'Real-time 3D deck customizer enabling instant switching of decking materials, railing styles, colors, and layout options — built for outdoor living brands and retailers.',
    image: 'https://api.elipsestudio.com/media/62',
    tech: 'WebGL · PlayCanvas',
    liveLink: 'https://legacy.elipsestudio.com/Deck_Configurator/',
    projectPath: '/project/deck-configurator',
    tags: ['Other'],
  },
  {
    title: 'BMW Steering Wheel Configurator',
    category: 'Automotive Interior 3D',
    desc: 'Precision 2D/3D automotive steering wheel customizer with real-time material swaps, stitch pattern selection, and trim options for premium BMW aftermarket personalization.',
    image: 'https://api.elipsestudio.com/media/164',
    tech: 'WebGL · 2D/3D Hybrid',
    liveLink: 'https://legacy.elipsestudio.com/Steering_Configurator/',
    projectPath: '/project/steering-configurator',
    tags: ['Automotive', 'Car'],
  },
  {
    title: 'Meta Tour Configurator',
    category: 'Web Experience',
    desc: 'Immersive web-based meta tour experience combining interactive 3D navigation with spatial configurator elements for engaging product and space exploration.',
    image: 'https://api.elipsestudio.com/media/154',
    tech: 'WebGL · Interactive Web',
    liveLink: 'https://legacy.elipsestudio.com/Metatour/',
    projectPath: '/project/meta-tour',
    tags: ['Other'],
  },
];

const CONFIGURATOR_TABS = [
  { id: 'all', label: 'All Projects' },
  { id: 'automotive', label: 'Automotive' },
  { id: 'cars', label: 'Car' },
  { id: 'yachts', label: 'Yacht' },
  { id: 'golf-cart', label: 'Golf Cart' },
  { id: 'apparel', label: 'Apparel' },
  { id: 'bike', label: 'Bike' },
  { id: 'seat', label: 'Seat' },
  { id: 'other', label: 'Other' },
];

// Capabilities Grid
const CAPABILITIES = [
  // Row 1: Real-Time WebGL & Commercial Engines
  {
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" d="M21 16V8a2 2 0 00-1-1.73l-7-4a2 2 0 00-2 0l-7 4A2 2 0 003 8v8a2 2 0 001 1.73l7 4a2 2 0 002 0l7-4A2 2 0 0021 16z" />
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" d="M3.27 6.96L12 12.01l8.73-5.05M12 22.08V12" />
      </svg>
    ),
    title: 'Real-Time WebGL & 3D Web Engines',
    desc: 'Zero-download browser-based 3D configurators powered by Three.js, PlayCanvas, and Babylon.js. Fluid 60 FPS orbital cameras and instant response on mobile Safari, Chrome, and desktop browsers.',
    features: [
      'Universal browser support across iOS, Android, macOS & Windows',
      'Ultra-fast load times with Draco geometry & KTX2 texture compression',
      'Smooth 60 FPS real-time orbital interaction & cinematic camera presets',
    ],
  },
  {
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zm0 0h12a2 2 0 002-2v-4a2 2 0 00-2-2h-2.343M11 7.343l1.657-1.657a2 2 0 012.828 0l2.829 2.829a2 2 0 010 2.828l-8.486 8.485M7 17h.01" />
      </svg>
    ),
    title: 'Photoreal PBR Material & Texture Swapping',
    desc: 'Sub-100ms finish shifts for automotive paints, leather grains, metallic brushing, glass transmittances, and carbon fiber weaves calibrated with accurate HDR environmental reflections.',
    features: [
      'Micro-texture detail with normal, roughness, and clearcoat maps',
      'Dynamic daylight, studio, and night environment mood presets',
      'Instant colorway switches with zero lag or frame drops',
    ],
  },
  {
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
      </svg>
    ),
    title: 'Dynamic CPQ & E-Commerce Cart Integration',
    desc: 'Real-time price recalculation, dynamic SKU generation, and native integration into Shopify, WooCommerce, Magento, BigCommerce, or custom headless checkout architectures.',
    features: [
      'Direct Add-to-Cart with dynamic line-item properties & selected options',
      'Automated bill-of-materials (BOM) & spec sheet PDF generation',
      'Logic rules engine to prevent invalid accessory or component pairings',
    ],
  },
  // Row 2: Advanced Interaction, AR & Enterprise
  {
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z" />
      </svg>
    ),
    title: 'Augmented Reality (WebAR) Quick-Look',
    desc: 'Enable shoppers to project their customized 3D product directly into their physical living room, garage, or office at true 1:1 scale using iOS AR Quick Look and Android Scene Viewer without downloading any app.',
    features: [
      'Instant WebAR launch directly from the browser configurator',
      'True-to-life physical scale, depth sensing, and real-world lighting',
      'Dramatically lowers return rates by verifying fit before checkout',
    ],
  },
  {
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
      </svg>
    ),
    title: 'Exploded Views & Mechanism Animation',
    desc: 'Allow buyers to peel back layers, inspect internal engineering, rotate mechanical parts, and click interactive hot-spots for rich feature callouts and technical breakdowns.',
    features: [
      'Smooth animated part disassembly and dimensional callouts',
      'Interactive annotation pins linking to detailed tech specs',
      'Cutaway x-ray views showcasing internal components & craftsmanship',
    ],
  },
  {
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" d="M13 10V3L4 14h7v7l9-11h-7z" />
      </svg>
    ),
    title: 'Mobile Optimization & Unreal Pixel Streaming',
    desc: 'Designed mobile-first with adaptive texture resolution and intuitive touch gestures. For ultra-luxury supercars and superyachts, we offer cloud-based Unreal Engine 5 Pixel Streaming for cinematic fidelity.',
    features: [
      'Sub-2 second initial load time on 4G/5G mobile connections',
      'Responsive touch UI engineered for one-handed mobile customization',
      'Unreal Engine 5 Cloud Streaming option for photoreal luxury builds',
    ],
  },
];

// PlayCanvas Live 3D Configurator Setup
const CAR_CONFIGURATOR_SRC = 'https://playcanv.as/apps/254d39fc/index.html';

const CAR_CONFIGURATOR_COLORS = [
  { id: 'blue', name: 'Gravity Blue', hex: '#1C3857' },
  { id: 'black', name: 'Fusion Black', hex: '#121214' },
  { id: 'white', name: 'Clear White', hex: '#FFFFFF' },
  { id: 'Igrey', name: 'Interstellar Grey', hex: '#3E4148' },
  { id: 'grey', name: 'Gravity Grey', hex: '#9CA0A5' },
];

const KIA_FALLBACK_IMG = '/assets/About-page/newkia.webp';
const KIA_LIVE_CONFIGURATOR_URL = 'https://legacy.elipsestudio.com/Kia/';
const SECONDARY_FALLBACK = '/assets/ElipseImages/hero/volve-configrator.webp';

/**
 * Interactive Live PlayCanvas 3D Configurator Component
 * (On-demand WebGL launch for optimal SEO, Core Web Vitals & crash resilience)
 */
const CarConfiguratorViewer = () => {
  const [activated, setActivated] = useState(false);
  const [activeColor, setActiveColor] = useState(CAR_CONFIGURATOR_COLORS[0].id);
  const [isLoaded, setIsLoaded] = useState(false);
  const [iframeError, setIframeError] = useState(false);
  const [imgSrc, setImgSrc] = useState(kiaImg || KIA_FALLBACK_IMG);
  const frameRef = useRef(null);

  const sendColor = (colorId) => {
    setActiveColor(colorId);
    const frame = frameRef.current;
    if (!frame || !frame.contentWindow) return;
    try {
      const msgWithColon = colorId.endsWith(':') ? colorId : `${colorId}:`;
      const msgRaw = colorId.replace(/:$/, '');

      frame.contentWindow.postMessage(msgWithColon, '*');
      frame.contentWindow.postMessage(msgRaw, '*');
      frame.contentWindow.postMessage({ type: 'CHANGE_COLOR', color: msgWithColon, buttonId: msgRaw, value: msgRaw }, '*');
    } catch (e) {
      console.error('Error posting message to PlayCanvas:', e);
    }
  };

  // Timeout protection: If iframe takes longer than 14 seconds and hasn't loaded, flag error gracefully
  useEffect(() => {
    if (!activated || isLoaded || iframeError) return;
    const timeout = setTimeout(() => {
      if (!isLoaded) {
        setIframeError(true);
      }
    }, 14000);
    return () => clearTimeout(timeout);
  }, [activated, isLoaded, iframeError]);

  const handleIframeLoad = () => {
    setIsLoaded(true);
    setTimeout(() => {
      sendColor(activeColor);
    }, 1000);
  };

  const handleClose = () => {
    setActivated(false);
    setIsLoaded(false);
    setIframeError(false);
  };

  return (
    <div className="relative w-full max-w-5xl mx-auto aspect-video rounded-2xl overflow-hidden border border-white/10 shadow-[0_25px_50px_rgba(0,0,0,0.8)] bg-[#0E0E10] group">
      {activated ? (
        <>
          {/* Close Demo Button */}
          <button
            type="button"
            onClick={handleClose}
            aria-label="Close 3D Configurator"
            className="absolute top-3.5 right-3.5 sm:top-4 sm:right-4 z-30 w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-black/75 hover:bg-black/95 backdrop-blur border border-white/20 text-white flex items-center justify-center transition-all cursor-pointer shadow-lg hover:scale-105 active:scale-95"
          >
            <svg className="w-3.5 h-3.5 sm:w-4 sm:h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>

          {iframeError ? (
            /* Graceful Fallback if 3D Configurator Fails to Load */
            <div className="absolute inset-0 z-20 flex flex-col items-center justify-center bg-[#0d0f1c] text-white p-6 text-center">
              <div className="relative w-full h-full max-h-[220px] mb-4 overflow-hidden rounded-2xl border border-white/10">
                <img
                  src={imgSrc}
                  alt="Kia Sportage 3D Configurator Fallback"
                  className="w-full h-full object-cover filter brightness-75"
                />
                <div className="absolute inset-0 bg-black/40" />
              </div>
              <p className="text-sm font-medium text-white/90 mb-1.5">3D Interactive Configurator Unavailable</p>
              <p className="text-xs text-white/50 mb-4 max-w-xs">Viewing static model preview.</p>
              <button
                type="button"
                onClick={handleClose}
                className="px-6 py-2.5 bg-[#3558D4] hover:bg-[#2A48B8] text-white text-xs font-semibold rounded-full transition-all cursor-pointer shadow-md"
              >
                Return to Preview
              </button>
            </div>
          ) : (
            <>
              {/* Loading Spinner */}
              {!isLoaded && (
                <div className="absolute inset-0 z-10 flex flex-col items-center justify-center gap-2.5 sm:gap-3 bg-[#0E0E10]">
                  <div className="w-8 h-8 sm:w-10 sm:h-10 border-2 border-[#4169E1]/20 border-t-[#4169E1] rounded-full animate-spin" />
                  <p className="text-[10px] sm:text-xs font-medium tracking-wide uppercase text-zinc-400">
                    Initializing Real-Time 3D Engine...
                  </p>
                </div>
              )}

              {/* Live PlayCanvas Configurator Iframe */}
              <iframe
                ref={frameRef}
                src={CAR_CONFIGURATOR_SRC}
                title="Kia Sportage Interactive 3D Product Configurator"
                allow="fullscreen; xr-spatial-tracking"
                onError={() => setIframeError(true)}
                onLoad={handleIframeLoad}
                className="w-full h-full border-0 relative z-0 bg-transparent"
              />

              {/* Centered Floating Luxury Color Dock */}
              <div className="absolute bottom-3 sm:bottom-5 left-1/2 -translate-x-1/2 z-20 pointer-events-auto max-w-[95%] sm:max-w-[92%]">
                <div className="flex items-center gap-1.5 sm:gap-3 bg-black/85 backdrop-blur-2xl px-3 py-1.5 sm:px-4 sm:py-2 rounded-full border border-white/20 shadow-[0_16px_40px_rgba(0,0,0,0.85)]">
                  <div className="flex items-center gap-1.5 sm:gap-2 pr-2 sm:pr-2.5 border-r border-white/15">
                    <span className="w-2 h-2 rounded-full bg-white shadow-[0_0_8px_rgba(255,255,255,0.8)]" />
                    <span className="text-[10px] sm:text-xs font-semibold tracking-wide text-white whitespace-nowrap">
                      {CAR_CONFIGURATOR_COLORS.find((c) => c.id === activeColor)?.name || 'Gravity Blue'}
                    </span>
                  </div>
                  <div className="flex items-center gap-1.5 sm:gap-2">
                    {CAR_CONFIGURATOR_COLORS.map((c) => (
                      <button
                        key={c.id}
                        onClick={() => sendColor(c.id)}
                        title={c.name}
                        className={`w-5 h-5 sm:w-7 sm:h-7 rounded-full transition-all duration-300 relative flex items-center justify-center cursor-pointer ${activeColor === c.id
                          ? 'scale-110 ring-2 ring-white shadow-[0_0_16px_rgba(255,255,255,0.8)]'
                          : 'opacity-70 hover:opacity-100 hover:scale-105 ring-1 ring-white/20'
                          }`}
                        style={{ backgroundColor: c.hex }}
                        aria-label={c.name}
                      >
                        {activeColor === c.id && (
                          <span className={`w-1.5 h-1.5 rounded-full ${c.hex === '#FFFFFF' ? 'bg-black' : 'bg-white'}`} />
                        )}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </>
          )}
        </>
      ) : (
        /* Preview Image with Launch Configurator Button (SEO Optimized, Fast LCP) */
        <div className="relative w-full h-full flex items-center justify-center overflow-hidden group">
          <img
            src={imgSrc}
            alt="Kia Sportage 3D Configurator Real-Time WebGL Preview"
            onError={() => {
              if (imgSrc !== KIA_FALLBACK_IMG) {
                setImgSrc(KIA_FALLBACK_IMG);
              } else {
                setImgSrc(SECONDARY_FALLBACK);
              }
            }}
            className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
          />
          {/* Launch Configurator Button — opens the live Kia configurator in a new tab */}
          <a
            href={KIA_LIVE_CONFIGURATOR_URL}
            target="_blank"
            rel="noopener noreferrer"
            data-track-demo="configurator-services-launch"
            className="relative z-10 px-7 py-3.5 sm:px-9 sm:py-4 bg-[#3558D4] hover:bg-[#2A48B8] active:bg-[#2e4fba] text-white text-xs sm:text-sm md:text-base font-semibold tracking-wide rounded-full transition-all duration-300 shadow-[0_8px_25px_rgba(65,105,225,0.5)] hover:shadow-[0_12px_35px_rgba(65,105,225,0.7)] hover:scale-105 active:scale-95 flex items-center gap-2.5 sm:gap-3 cursor-pointer select-none"
          >
            <svg
              className="w-4 h-4 sm:w-5 sm:h-5 fill-current"
              viewBox="0 0 24 24"
            >
              <path d="M8 5v14l11-7z" />
            </svg>
            <span>Launch 3D Configurator</span>
          </a>
        </div>
      )}
    </div>
  );
};

/**
 * 6-Card Static Grid for Capabilities (3 Top, 3 Bottom)
 */
const CapabilitiesGrid = () => {
  return (
    <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 sm:gap-10">
        {CAPABILITIES.map((cap, i) => (
          <div
            key={i}
            className="p-7 sm:p-8 rounded-2xl bg-[#0D0F14] border border-white/10 hover:border-[#4169E1]/60 transition-all duration-300 flex flex-col justify-between shadow-[0_10px_30px_rgba(0,0,0,0.6)] min-h-[420px] group"
          >
            <div>
              <div className="w-12 h-12 rounded-xl bg-[#3558D4]/15 text-[#4169E1] border border-[#4169E1]/25 flex items-center justify-center mb-6 shadow-[0_0_20px_rgba(65,105,225,0.2)] group-hover:scale-105 group-hover:border-[#4169E1]/50 transition-all duration-300">
                {cap.icon}
              </div>
              <h3 className="text-xl sm:text-2xl font-bold text-white mb-3 tracking-tight leading-snug">
                {cap.title}
              </h3>
              <p className="text-sm text-zinc-400 font-normal leading-relaxed mb-6">
                {cap.desc}
              </p>
            </div>

            <ul className="space-y-3 pt-5 border-t border-white/10">
              {cap.features.map((f, fi) => (
                <li key={fi} className="flex items-start gap-3 text-xs sm:text-[13px] text-zinc-300 font-normal leading-normal">
                  <span className="text-[#4169E1] font-bold text-sm shrink-0">✓</span>
                  <span>{f}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
};

const CONFIGURATOR_FAQS = [
  {
    q: 'What is a 3D product configurator?',
    a: 'An interactive tool allowing users to customize product colors, parts, and materials in real-time on your website.',
  },
  {
    q: 'Will a 3D configurator slow down my website?',
    a: 'No. We use optimized WebGL and PlayCanvas/Three.js frameworks to ensure fast loading times at 60 FPS without heavy downloads.',
  },
  {
    q: 'Can it integrate with Shopify or WooCommerce?',
    a: 'Yes, our configurators seamlessly integrate with major eCommerce platforms via API.',
  },
  {
    q: 'Does it require users to download an app?',
    a: 'Absolutely not. It runs directly in the mobile or desktop web browser.',
  },
  {
    q: 'What assets do you need from us to start?',
    a: 'We can work with CAD files, standard 3D models, or high-quality reference photos with dimensions.',
  },
  {
    q: 'How does this improve ROI?',
    a: 'Interactive 3D increases buyer confidence, leading to higher add-to-cart rates and fewer returns.',
  },
];

const ProductConfiguratorsPage = () => {
  const [openFaq, setOpenFaq] = useState(null);
  const router = useRouter();
  const [activeTab, setActiveTab] = useState('all');
  const [visibleCount, setVisibleCount] = useState(6);
  const [dbProjects, setDbProjects] = useState([]);

  useEffect(() => {
    window.scrollTo(0, 0);
    let cancelled = false;
    apiCall('/projects', 'GET')
      .then(({ data, status }) => {
        if (!cancelled && status === 200 && Array.isArray(data)) {
          setDbProjects(data);
        }
      })
      .catch(() => { });
    return () => { cancelled = true; };
  }, []);

  // Dashboard projects in "Configurator" replace their hardcoded card; the rest stay.
  const mergedBuilds = useMemo(
    () => mergeServiceBuilds(dbProjects, 'Configurator', CONFIGURATOR_BUILDS),
    [dbProjects]
  );

  const filteredBuilds = useMemo(() => {
    if (activeTab === 'all') return mergedBuilds;
    const label = CONFIGURATOR_TABS.find((t) => t.id === activeTab)?.label;
    return mergedBuilds.filter((item) => item.tags?.includes(label));
  }, [activeTab, mergedBuilds]);

  const visibleBuilds = filteredBuilds.slice(0, visibleCount);

  return (
    <div
      data-nav="dark"
      className="min-h-screen font-sans bg-black text-[#F2F0EB] selection:bg-[#3558D4]/30 selection:text-white"
    >
      <ConfiguratorHeader />


      {/* ======================================================== */}
      {/* 1. INTERACTIVE 3D CONFIGURATOR & WHY US COMPARISON GRID */}
      {/* ======================================================== */}
      <section id="comparison" className="w-full px-4 sm:px-6 md:px-8 pt-[110px] sm:pt-[130px] pb-2 sm:pb-2 bg-black">
        <div className="max-w-6xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-semibold tracking-wider uppercase font-mono bg-[#3558D4]/10 border border-[#4169E1]/25 text-[#4169E1] mb-4">
            <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
            </svg>
            <span>Uncompromising Interactive Performance</span>
          </div>
          <h1 className="text-[clamp(1.4rem,3.6vw,3rem)] font-bold tracking-tight leading-[1.18] text-white max-w-6xl mx-auto text-balance">
            <span className="block">3D Product Configurator Development</span>{' '}
            <span className="block bg-gradient-to-r from-white via-[#8ca8ff] to-[#4169E1] bg-clip-text text-transparent">
              for Ecommerce and Manufacturers
            </span>
          </h1>


          <p className="text-sm sm:text-base md:text-lg mt-3 leading-relaxed font-light text-zinc-300 max-w-2xl mx-auto">
            Elipse Studio builds custom 3D product configurators that let buyers change colors, materials, and options in real time, then send the finished configuration to checkout or to your sales team. We build in browser-native WebGL when speed and low running cost matter most, and in Unreal Engine 5 with Pixel Streaming when photoreal quality justifies cloud GPU hosting. The right route depends on your product, your catalog, and your commerce platform.
          </p>
        </div>

        {/* Hidden for now (per request): live Kia configurator launch card. Set SHOW_KIA_VIEWER to true to bring it back. */}
        {SHOW_KIA_VIEWER && <CarConfiguratorViewer />}

        {/* Hidden for now (per request): AEO summary + photography-vs-WebGL comparison. Set SHOW_COMPARISON_BLOCK to true to bring it back. */}
        {SHOW_COMPARISON_BLOCK && (
        <>
        {/* AEO Definition Box (Positioned below main container) */}
        <div className="max-w-4xl mx-auto mt-8 sm:mt-12 p-5 sm:p-6 rounded-2xl bg-[#0E0E10] border border-[#4169E1]/30 text-left shadow-[0_4px_25px_rgba(65,105,225,0.08)]">
          <div className="flex items-center gap-2 mb-2.5">
            <span className="w-2 h-2 rounded-full bg-[#3558D4] animate-pulse" />
            <span className="text-[11px] font-mono uppercase tracking-wider text-[#4169E1] font-semibold">
              AEO Quick Summary · 3D Configurator Definition
            </span>
          </div>
          <p className="text-sm sm:text-base text-zinc-200 leading-relaxed font-light">
            A 3D product configurator is an interactive web-based tool that allows customers to customize, rotate, and view products in real-time 360-degrees before purchasing. Built with WebGL, it boosts eCommerce conversion rates and reduces return rates by providing a highly immersive shopping experience.
          </p>
        </div>

        {/* Comparison Grid: Traditional vs Elipse Studio */}
        <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-6 mt-12 sm:mt-16">
          {/* Left: Traditional 2D Photography */}
          <div className="p-6 sm:p-8 rounded-2xl bg-[#0E0E10] border border-white/10">
            <h3 className="text-lg font-semibold text-zinc-300 mb-2 flex items-center gap-2">
              <svg className="w-5 h-5 text-zinc-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <span>Traditional 2D Product Photography</span>
            </h3>
            <p className="text-xs sm:text-sm text-zinc-400 font-light mb-5">
              Static image shoots that require costly physical samples for every single SKU and colorway.
            </p>
            <ul className="space-y-3">
              {[
                'Expensive studio rentals and photography for hundreds of color combinations',
                'Buyers cannot inspect fine details, internal parts, or back angles',
                'High return rates caused by unexpected color or finish variations',
                'Cannot launch pre-orders until physical prototypes are manufactured',
              ].map((text, idx) => (
                <li key={idx} className="flex items-start gap-2.5 text-xs sm:text-sm text-zinc-400">
                  <span className="text-red-500 font-bold shrink-0">✕</span>
                  <span>{text}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Right: Elipse Studio Edge */}
          <div className="p-6 sm:p-8 rounded-2xl bg-[#0E0E10] border border-[#4169E1]/40 shadow-[0_10px_30px_rgba(65,105,225,0.1)]">
            <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-semibold uppercase font-mono bg-[#3558D4]/15 text-[#4169E1] mb-3">
              <span>⚡ The Elipse Studio Edge</span>
            </div>
            <h3 className="text-lg font-semibold text-white mb-2 flex items-center gap-2">
              <span>Real-Time WebGL, Three.js &amp; Headless CPQ</span>
            </h3>
            <p className="text-xs sm:text-sm text-zinc-300 font-light mb-5">
              One master 3D asset produces infinite real-time variants, dynamic pricing, and WebAR.
            </p>
            <ul className="space-y-3">
              {[
                'Instant material & color swapping in sub-100ms with zero server latency',
                'Native Shopify, WooCommerce, and headless e-commerce checkout integration',
                'WebAR Quick-Look allows buyers to visualize products at 1:1 scale in AR',
                'Launch interactive pre-sales and DTC customization before physical tooling',
              ].map((text, idx) => (
                <li key={idx} className="flex items-start gap-2.5 text-xs sm:text-sm text-zinc-200">
                  <span className="text-[#4169E1] font-bold shrink-0">✓</span>
                  <span><strong className="text-white font-medium">{text.split(' in ')[0]}</strong> {text.includes(' in ') ? `in ${text.split(' in ')[1]}` : ''}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
        </>
        )}
      </section>

      {/* ======================================================== */}
      {/* 2. RECENT CONFIGURATOR BUILDS (MAIN SHOWCASE GALLERY)    */}
      {/* ======================================================== */}
      <section
        className="w-full pt-0 pb-16 sm:pb-24 border-b border-white/10 bg-black"
        id="configurator-gallery"
      >
        <div className="home-container">
        {/* Hidden for now (per request): "Selected 3D Product Configurator Portfolio" heading + intro. Set SHOW_PORTFOLIO_HEADING to true to bring it back. */}
        {SHOW_PORTFOLIO_HEADING && (
        <div className="mb-8 sm:mb-10 text-center max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-semibold tracking-wider uppercase font-mono bg-[#3558D4]/10 border border-[#4169E1]/25 text-[#4169E1] mb-3">
            <span>Proven Track Record</span>
          </div>
          <h2 className="text-2xl md:text-4xl lg:text-[44px] font-medium tracking-tight leading-[1.1] text-white">
            Selected 3D Product Configurator Portfolio
          </h2>
          <p className="text-sm sm:text-base md:text-lg mt-2.5 sm:mt-3 leading-relaxed font-light text-zinc-300">
            Explore live builds and WebGL configurators engineered by Elipse Studio across automotive, consumer products, luxury marine, and enterprise apparel.
          </p>
        </div>
        )}
        {/* Hidden for now (per request): 3-card proof block (Kia, Bean Trailer, Volvo). Set SHOW_PROOF_BLOCK to true to bring it back. */}
        {SHOW_PROOF_BLOCK && (
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-6 mt-8 sm:mt-10">
          {[
            { href: '/project/kia-configurator', title: 'Kia Sportage 3D Configurator', text: 'An interactive 3D crossover configurator with day and night environments, custom rims, metallic paints, and cockpit inspection. Runs live in the browser.' },
            { href: '/project/bean-trailer-3d-builder', title: 'Bean Trailer 3D Builder', text: 'Built for Bean Trailer, an off-road trailer manufacturer in Salt Lake City, Utah. Six trailer models, option logic that blocks incompatible components, and configuration, pricing, and contact data sent to HubSpot to create sales deals. Manual quoting time was reduced to zero.' },
            { href: '/project/volvo-configurator', title: 'Volvo S90 (internal capability benchmark)', text: 'Elipse Studio internal capability benchmark, not a client project. Unreal Engine 5.4 with Nanite and Lumen, Cloud Pixel Streaming. The page reports 34% more test drive inquiries versus static galleries and 60 FPS on a $300 Chromebook.' },
          ].map((p) => (
            <Link key={p.href} href={p.href} className="group p-5 sm:p-6 rounded-2xl bg-[#0E0E10] border border-white/10 hover:border-[#4169E1]/50 transition-colors duration-300 flex flex-col gap-2">
              <h3 className="text-base sm:text-lg font-semibold text-white group-hover:text-[#4169E1] transition-colors">{p.title}</h3>
              <p className="text-xs sm:text-sm text-zinc-400 font-light leading-relaxed">{p.text}</p>
              <span className="text-xs font-semibold uppercase tracking-wider text-[#4169E1] mt-auto pt-2">View case study →</span>
            </Link>
          ))}
        </div>
        )}

        {/* Interactive Category Filter Tabs */}
        <div className="w-full max-w-5xl mx-auto flex justify-center mt-2 sm:mt-3">
          <div className="service-filter-tabs max-w-full overflow-x-auto no-scrollbar flex flex-nowrap items-center gap-1 sm:gap-1.5 p-1.5 sm:p-2 rounded-full bg-[#0E0E10] border border-white/10 shadow-[0_10px_30px_rgba(0,0,0,0.6)] backdrop-blur-xl">
            {CONFIGURATOR_TABS.map((tab) => {
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => {
                    setActiveTab(tab.id);
                    setVisibleCount(6);
                  }}
                  aria-pressed={isActive}
                  className={`shrink-0 inline-flex items-center justify-center whitespace-nowrap rounded-full font-semibold leading-none px-4 sm:px-5 py-2 sm:py-2.5 text-xs sm:text-[13px] transition-all duration-300 cursor-pointer ${isActive
                    ? 'bg-[#3558D4] text-white shadow-[0_4px_20px_rgba(65,105,225,0.45)] border border-[#4169E1]'
                    : 'bg-transparent text-zinc-400 hover:text-white hover:bg-white/5 border border-transparent'
                    }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="w-full grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8 2xl:gap-10 mt-10 sm:mt-12">
          {visibleBuilds.map((item, idx) => (
            <div
              key={idx}
              className="group relative flex flex-col w-full h-full border rounded-xl md:rounded-2xl overflow-hidden transition-all duration-300 cursor-pointer shadow-md hover:shadow-2xl bg-[#0E0E10] border-zinc-800/90 hover:border-zinc-700 hover:shadow-black/60"
            >
              {/* Whole card opens the project; the action buttons sit above this link. */}
              {item.projectPath && (
                <Link
                  href={item.projectPath}
                  aria-hidden="true"
                  tabIndex={-1}
                  className="absolute inset-0 z-[1]"
                />
              )}

              {/* 16:9 HD Media Container */}
              <div className="relative w-full aspect-[16/9] overflow-hidden bg-zinc-900 shrink-0">
                {item.video ? (
                  <CardVideo {...getCardVideo(item, item.image)} alt={item.title} />
                ) : (
                  <img
                    src={item.image}
                    alt={item.title}
                    width="1280"
                    height="720"
                    loading={idx < 2 ? "eager" : "lazy"}
                    decoding="async"
                    fetchPriority={idx === 0 ? "high" : "auto"}
                    className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04] will-change-transform"
                  />
                )}
              </div>

              {/* Content Details */}
              <div className="flex flex-col flex-1 p-5 md:p-6 2xl:p-8 justify-between gap-4">
                <div className="space-y-2">
                  <h3 className="text-lg md:text-xl 2xl:text-2xl font-bold tracking-[-0.02em] leading-snug text-white group-hover:text-[#4169E1] transition-colors duration-200">
                    {item.title}
                  </h3>
                  <p className="text-xs md:text-sm 2xl:text-base line-clamp-2 font-serif leading-[1.75] text-zinc-400">
                    {item.desc}
                  </p>
                </div>

                {/* Bottom Row: Category on Left, Pill Actions on Right */}
                <div className="relative z-[2] flex items-center justify-between gap-3 pt-3 mt-auto border-t border-zinc-800/80 flex-wrap sm:flex-nowrap">
                  <span className="text-[11px] md:text-xs 2xl:text-sm font-semibold uppercase tracking-wider text-zinc-500 truncate max-w-[42%]">
                    {item.category || item.tech}
                  </span>

                  <div className="flex items-center gap-2 ml-auto shrink-0 flex-wrap justify-end">
                    {item.liveLink && (
                      <a
                        href={item.liveLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={(e) => e.stopPropagation()}
                        className="inline-flex items-center gap-1.5 px-3.5 sm:px-4 py-1.5 sm:py-2 rounded-full text-xs 2xl:text-sm font-semibold uppercase tracking-wider bg-[#2563EB] hover:bg-[#1D4ED8] !text-white border border-[#2563EB] transition-all duration-300 shrink-0"
                      >
                        <svg className="w-3.5 h-3.5 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                        </svg>
                        <span>Launch 3D Tool</span>
                      </a>
                    )}

                    {item.projectPath && (
                      <Link
                        href={item.projectPath}
                        onClick={(e) => e.stopPropagation()}
                        className="latest-work-cta inline-flex items-center gap-2 px-3.5 sm:px-4 2xl:px-5 py-1.5 sm:py-2 2xl:py-2.5 rounded-full text-xs 2xl:text-sm font-semibold uppercase tracking-wider transition-all duration-300 shrink-0 bg-zinc-900 text-zinc-200 border border-zinc-700/80 hover:bg-[#2563EB] hover:!text-white hover:border-[#2563EB]"
                      >
                        <span>View Case Study</span>
                        <svg className="w-3.5 h-3.5 transform group-hover:translate-x-1 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                        </svg>
                      </Link>
                    )}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {filteredBuilds.length > 6 && (
          <div className="w-full flex justify-center mt-10 sm:mt-12">
            <button
              onClick={() => setVisibleCount(filteredBuilds.length > visibleCount ? filteredBuilds.length : 6)}
              className="flex items-center gap-2.5 px-8 sm:px-10 py-3.5 rounded-full text-xs sm:text-sm font-semibold tracking-wide bg-[#3558D4] hover:bg-[#2A48B8] text-white shadow-lg shadow-[#4169E1]/25 hover:shadow-[#4169E1]/40 hover:scale-[1.03] transition-all duration-300 cursor-pointer"
            >
              <span>{filteredBuilds.length > visibleCount ? 'Load More' : 'Show Less'}</span>
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 5v14m0-14l-6 6m6-6l6 6" />
              </svg>
            </button>
          </div>
        )}
        </div>

        {/* 2 CTAs Directly Below Portfolio Gallery */}
        <div className="mt-14 sm:mt-16 flex flex-row flex-wrap items-center justify-center gap-3.5 sm:gap-4 w-full">
          <button
            data-track-destination="/contact" onClick={() => router.push('/contact')}
            className="px-6 sm:px-8 py-3.5 bg-[#3558D4] hover:bg-[#2A48B8] text-white font-semibold text-xs sm:text-sm rounded-full transition-all duration-300 shadow-lg shadow-[#4169E1]/25 hover:shadow-[#4169E1]/40 hover:scale-[1.03] cursor-pointer flex items-center gap-2"
          >
            <span>Book a Free Consultation</span>
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3" />
            </svg>
          </button>
          <button
            data-track-id="service-technical-call-calendly"
            data-track-destination="https://calendly.com/bilal-lania-elipsestudio/15-mins-meeting"
            onClick={(e) => window.open(withCalendlyAttribution('https://calendly.com/bilal-lania-elipsestudio/15-mins-meeting', e.currentTarget), '_blank')}
            className="px-6 sm:px-8 py-3.5 bg-white/5 hover:bg-white/10 border border-white/20 hover:border-white/40 text-white font-semibold text-xs sm:text-sm rounded-full transition-all duration-300 hover:scale-[1.03] cursor-pointer flex items-center gap-2"
          >
            <span>Schedule a 15-Min Technical Call</span>
            <svg className="w-4 h-4 text-[#4169E1]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
            </svg>
          </button>
        </div>
      </section>

      {/* ======================================================== */}
      {/* 3. CAPABILITIES (6-CARD STATIC GRID)                     */}
      {/* ======================================================== */}
      <section id="services" className="w-full py-16 sm:py-24 border-b border-white/10 bg-black">
        <div className="mb-12 text-center max-w-3xl mx-auto px-4 sm:px-6">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#4169E1] mb-2">
            Comprehensive Configurator Capabilities
          </p>
          <h2 className="text-2xl md:text-4xl lg:text-[44px] font-medium tracking-tight leading-[1.1] text-white">
            Built for High-Ticket E-Commerce Brands, DTC &amp; Enterprise CPQ
          </h2>
          <p className="text-sm sm:text-base md:text-lg mt-3 leading-relaxed font-light text-zinc-300">
            From consumer customization to complex industrial configurations, we engineer full-stack 3D shaders, real-time logic, and turnkey checkout integrations.
          </p>
        </div>

        {/* 6-Card Static Grid (3 Top, 3 Bottom) */}
        <CapabilitiesGrid />
      </section>

      {/* ======================================================== */}
      {/* 4. PRODUCTION PIPELINE SECTION                           */}
      {/* ======================================================== */}
      <section id="pipeline" className="w-full px-4 sm:px-6 md:px-8 py-16 sm:py-24 border-b border-white/10 bg-black">
        <div className="max-w-4xl mx-auto text-center mb-12 sm:mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-semibold tracking-wider uppercase font-mono bg-[#3558D4]/10 border border-[#4169E1]/25 text-[#4169E1] mb-3">
            <span>Methodical Execution</span>
          </div>
          <h2 className="text-2xl md:text-4xl lg:text-[44px] font-bold tracking-tight leading-[1.1] text-white">
            Our 3D Configurator Development Pipeline
          </h2>
          <p className="text-sm sm:text-base md:text-lg mt-3 leading-relaxed font-light text-zinc-300 max-w-2xl mx-auto">
            From raw CAD optimization to real-time WebGL shader logic and e-commerce cart integration, our structured pipeline guarantees speed and visual fidelity.
          </p>
        </div>

        <div className="max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            {
              step: '01',
              title: 'CAD & 3D Asset Optimization',
              desc: 'Converting STEP, Rhino, SolidWorks & OBJ files into lightweight polygon geometry with Draco and glTF compression for sub-second web delivery.',
            },
            {
              step: '02',
              title: 'PBR Shaders & Lighting',
              desc: 'Calibrating physically accurate roughness, metallic, normal, and sheen textures under custom studio HDR lighting rigs.',
            },
            {
              step: '03',
              title: 'Interactive Logic & CPQ Rules',
              desc: 'Programming real-time state trees, color/finish switchers, camera constraints, dynamic pricing, and compatibility logic engines.',
            },
            {
              step: '04',
              title: 'Storefront Deployment & AR',
              desc: 'Seamless integration with Shopify, WooCommerce, or headless APIs, cross-browser QA testing, and WebAR quick-look deployment.',
            },
          ].map((pipe, i) => (
            <div
              key={i}
              className="p-6 sm:p-7 rounded-2xl bg-[#0E0E10] border border-white/10 hover:border-[#4169E1]/50 transition-all duration-300 flex flex-col justify-between group"
            >
              <div>
                <span className="text-3xl sm:text-4xl font-mono font-bold text-[#4169E1]/40 group-hover:text-[#4169E1] transition-colors duration-300">
                  {pipe.step}
                </span>
                <h3 className="text-lg sm:text-xl font-semibold text-white mt-4 mb-2">
                  {pipe.title}
                </h3>
                <p className="text-xs sm:text-sm text-zinc-400 font-light leading-relaxed">
                  {pipe.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ======================================================== */}
      {/* 5. CLIENT REVIEWS & TESTIMONIALS                         */}
      {/* ======================================================== */}
      {/* ======================================================== */}
      {/* FAQ ACCORDION SECTION                                    */}
      {/* ======================================================== */}
      <section className="w-full px-4 sm:px-6 md:px-8 py-16 sm:py-24 border-b border-white/10 bg-[#070709]" id="faq">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-10 sm:mb-14">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-semibold tracking-wider uppercase font-mono bg-[#3558D4]/10 border border-[#4169E1]/25 text-[#4169E1] mb-3">
              <span>FAQ</span>
            </div>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight text-white">
              Frequently Asked Questions
            </h2>
            <p className="text-sm sm:text-base text-zinc-400 mt-2 font-light max-w-xl mx-auto">
              Everything you need to know about commissioning and deploying a web-based 3D product configurator.
            </p>
          </div>
          <div className="max-w-3xl mx-auto divide-y divide-white/10 border-y border-white/10">
            {CONFIGURATOR_FAQS.map((f, i) => {
              const isOpen = openFaq === i;
              return (
                <div key={i} className="py-4 sm:py-5 transition-colors">
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? null : i)}
                    aria-expanded={isOpen}
                    className="w-full flex items-center justify-between gap-4 text-left group cursor-pointer"
                  >
                    <span className={`text-base sm:text-lg font-medium transition-colors ${isOpen ? 'text-[#4169E1]' : 'text-zinc-200 group-hover:text-white'}`}>
                      {f.q}
                    </span>
                    <span className={`text-xl font-mono text-[#4169E1] transition-transform duration-200 shrink-0 ${isOpen ? 'rotate-45' : ''}`}>
                      +
                    </span>
                  </button>
                  {isOpen && (
                    <div className="mt-3 text-sm sm:text-base text-zinc-400 font-light leading-relaxed pr-6">
                      {f.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <div id="testimonials">
        <ClientReviews />
      </div>

      {/* ======================================================== */}
      {/* 6. CONTACT & SCOPE ESTIMATOR FORM                        */}
      {/* ======================================================== */}
      <div id="contact">
        <div id="scope-estimator">
          <Contact />
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default ProductConfiguratorsPage;
