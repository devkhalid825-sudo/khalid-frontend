'use client';

import React, { useEffect, useState, useRef, useMemo } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import ProductVizHeader from '../layouts/ProductVizHeader';
import Footer from '../layouts/Footer';
import Contact from '../features/Contact';
import ClientReviews from '../features/ClientReviews';
import { getImgSrc, apiCall } from '../../utils/api';
import { CardVideo, getCardVideo } from '../features/CardVideo';
import { mergeServiceBuilds } from '../../utils/serviceProjects';

// Project images
import ahmedJamSpreadImgRaw from '../../assets/Ahmed-food/jam&spread/15.webp';
import ahmedBiryaniImgRaw from '../../assets/Ahmed-food/bombay-biryani/13.webp';
import clubProImgRaw from '../../assets/ElipseImages/projects/G-2.webp';
import inverxImgRaw from '../../assets/About-page/inverx.webp';
import ahmedFoodsImgRaw from '../../assets/Ahmed-food/jelly/01.webp';
import lahoreZooImgRaw from '../../assets/ElipseImages/projects/0.webp';
import tapalImgRaw from '../../assets/animation/tapal.webp';
import roohAfzaImgRaw from '../../assets/ElipseImages/projects/R-1.webp';
import malkaImgRaw from '../../assets/animation/Malka-food.webp';
import gipproImgRaw from '../../assets/animation/gipppro.webp';
import dogguoImgRaw from '../../assets/animation/DOGGUO.webp';
import parcoImgRaw from '../../assets/animation/parcho.webp';
import dhoopImgRaw from '../../assets/animation/motiongrapics copy.webp';
import giordanoImgRaw from '../../assets/animation/Giordano.webp';
import digixImgRaw from '../../assets/About-page/digix.webp';

import { withCalendlyAttribution } from '@/components/analytics/tracking';
const ahmedJamSpreadImg = getImgSrc(ahmedJamSpreadImgRaw);
const ahmedBiryaniImg = getImgSrc(ahmedBiryaniImgRaw);
const clubProImg = getImgSrc(clubProImgRaw);
const inverxImg = getImgSrc(inverxImgRaw);
const ahmedFoodsImg = getImgSrc(ahmedFoodsImgRaw);
const lahoreZooImg = getImgSrc(lahoreZooImgRaw);
const tapalImg = getImgSrc(tapalImgRaw);
const roohAfzaImg = getImgSrc(roohAfzaImgRaw);
const malkaImg = getImgSrc(malkaImgRaw);
const gipproImg = getImgSrc(gipproImgRaw);
const dogguoImg = getImgSrc(dogguoImgRaw);
const parcoImg = getImgSrc(parcoImgRaw);
const dhoopImg = getImgSrc(dhoopImgRaw);
const giordanoImg = getImgSrc(giordanoImgRaw);
const digixImg = getImgSrc(digixImgRaw);

// Selected 3D Product Visualization & Commercial CGI Portfolio Builds
const PRODUCT_VIZ_BUILDS = [
  {
    title: 'Ahmed Foods Jam & Spread | 3D Product Advertisement',
    category: 'FMCG & Commercial Animation',
    desc: 'Dynamic 3D product commercial and fruit spread simulation highlighting fresh ingredients, appetizing jar textures, and vibrant breakfast lifestyle CGI.',
    image: ahmedJamSpreadImg,
    tech: 'Fluid Dynamics · Redshift · 3D VFX',
    tags: ['Product Animation', 'AI'],
    projectPath: '/project/ahmed-foods',
  },
  {
    title: 'Ahmed Foods Bombay Biryani | CGI Commercial',
    category: 'FMCG & Commercial Animation',
    desc: 'Cinematic 3D commercial featuring photoreal ingredient dynamics, sizzling spices, steam simulation, and packaging CGI for Ahmed Foods Bombay Biryani recipe mix.',
    image: ahmedBiryaniImg,
    tech: 'Food CGI · Particle Dynamics · Redshift',
    tags: ['Product Animation', 'AI'],
    projectPath: '/project/ahmed-foods',
  },
  {
    title: 'Club & ball washer | Club Pro',
    category: 'Automotive & Golf Cart Accessories',
    desc: 'Photorealistic 3D product rendering, exploded accessory visualization, and studio lighting for Club Pro golf cart club & ball washer systems.',
    image: clubProImg,
    tech: 'Studio CGI · 3D Product Rendering',
    tags: ['Product Animation'],
    projectPath: '/project/Costa-cart',
  },
  {
    title: 'Inverex Product Visualization',
    category: 'Industrial & Tech CGI',
    desc: 'Photorealistic 3D product rendering and exploded technical visualization for solar power conversion units and high-capacity battery systems.',
    image: inverxImg,
    tech: 'Cinema 4D · Octane Render',
    tags: ['Product Animation'],
    projectPath: '/project/inverex-configurator',
  },
  {
    title: 'Ahmed Foods Crystal Jelly 3D Commercial',
    category: 'FMCG & Commercial Animation',
    desc: 'Vibrant 3D commercial animation showcasing dynamic fruit jelly splashes, translucent material physics, and appetizing packaging aesthetics.',
    image: ahmedFoodsImg,
    tech: 'Fluid Dynamics · Houdini · Redshift',
    tags: ['Product Animation', 'AI'],
    projectPath: '/project/ahmed-foods',
  },
  {
    title: 'Lahore Zoo 3D Anamorphic Animation',
    category: '3D Anamorphic Billboard',
    desc: 'Mind-bending naked-eye 3D anamorphic corner LED billboard animation bringing majestic wildlife leaping out of the architectural display.',
    image: lahoreZooImg,
    tech: 'Forced Perspective · Unreal 5 · VFX',
    tags: ['Anamorphic Animation'],
    projectPath: '/project/lahore-zoo',
  },
  {
    title: 'Tapal | Animation',
    category: 'Beverage CGI & VFX',
    desc: 'Tea holds a special place in every Pakistani household, and Tapal Tea (Pvt.) Ltd. has been a part of our lives for as long as we can remember. It’s an absolute pleasure to collaborate with a brand we’ve grown up with and always trusted.',
    image: tapalImg,
    tech: 'Liquid Simulation · 3ds Max · V-Ray',
    tags: ['Product Animation'],
    projectPath: '/project/tapal-family-mixture',
  },
  {
    title: 'Rooh Afza 3D Anamorphic Billboard',
    category: '3D Anamorphic Billboard',
    desc: 'Spectacular outdoor 3D anamorphic commercial featuring explosive rose water splashes, ice crystals, and hyper-realistic beverage bottles.',
    image: roohAfzaImg,
    tech: 'Anamorphic CGI · Fluid Physics',
    tags: ['Anamorphic Animation'],
    projectPath: '/project/anamorphic-animation',
  },
  {
    title: 'MALKA FOODS',
    category: 'Food CGI & Particle VFX',
    desc: 'Cinematic spice swirl simulations, slow-motion grain bursts, and rich culinary CGI tailored for broadcast commercials and digital ads.',
    image: malkaImg,
    tech: 'Particle VFX · Maya · Arnold',
    tags: ['Product Animation'],
    projectPath: '/project/malka-foods',
  },
  {
    title: 'Gippro | Animation',
    category: 'Consumer Hardware CGI',
    desc: 'Ultra-clean studio lighting, micro-anodized metal shaders, and layer-by-layer mechanical component teardowns for next-gen consumer devices.',
    image: gipproImg,
    tech: 'CAD Ingestion · Exploded Assembly',
    tags: ['Product Animation'],
    projectPath: '/project/gippro-animation',
  },
  {
    title: 'DOGGUO Luxury Pet Accessories CGI',
    category: 'Luxury Product Stills',
    desc: 'Sub-millimeter texture accuracy rendering genuine leather grain, polished metallic buckles, and soft textile weaves in custom studio environments.',
    image: dogguoImg,
    tech: 'PBR Textures · Studio CGI',
    tags: [],
    projectPath: '/project/dogguo',
  },
  {
    title: 'Parco | Animation',
    category: 'Energy & Industrial CGI',
    desc: 'Complex oil refining machinery visualization, high-precision pipeline network animation, and corporate technical storytelling.',
    image: parcoImg,
    tech: 'Industrial 3D · Motion Graphics',
    tags: ['Motion Graphics', 'Explainer Video'],
    projectPath: '/project/parcho',
  },
  {
    title: 'DIGIX Digital Signage Film',
    category: 'Motion Graphics & Brand Film',
    desc: 'A cinematic brand film tracing the shift from static billboards to dynamic digital signage.',
    image: digixImg,
    tech: 'Motion Graphics · Brand Film · 3D VFX',
    tags: ['Motion Graphics'],
    projectPath: '/project/digix-film',
  },
  {
    title: 'Gluco Kahani | 3D Character Animation',
    category: 'Character Animation & Brand Story',
    desc: 'Expressive 3D character animation and cinematic brand storytelling for Gluco Kahani, featuring custom character rigging, facial blendshapes, and stylized emotional narrative.',
    image: 'https://elipsestudio.com/media/53',
    tech: 'Character Rigging · Maya · Stylized CGI',
    tags: ['Character Animation'],
    projectPath: '/project/gluco-kahani',
  },
  /* Temporarily hidden projects:
  {
    title: 'Dhoop Ki Deewar VFX & Title Sequence',
    category: 'Cinematic VFX & Motion Graphics',
    desc: 'Atmospheric cinematic title sequences, historical narrative compositing, and evocative motion graphic treatments for high-profile streaming series.',
    image: dhoopImg,
    tech: 'Compositing · After Effects · 3D VFX',
    tags: ['VFX', 'Motion Graphics'],
    projectPath: '/project/ultrade-2d-animation',
  },
  {
    title: 'GIORDANO COMMERCIAL',
    category: 'Luxury Watch CGI',
    desc: 'Intricate tourbillon gear movement animation, diamond-cut bezel refraction, and sapphire crystal reflections for luxury watch marketing.',
    image: giordanoImg,
    tech: 'Macro Detailing · Chronograph CGI',
    tags: [],
    projectPath: '/project/hillo-smart-mirror',
  },
  */
];

const PRODUCT_VIZ_TABS = [
  { id: 'all', label: 'All Projects' },
  { id: 'product-animation', label: 'Product Animation' },
  { id: 'anamorphic', label: 'Anamorphic Animation' },
  { id: 'character-animation', label: 'Character Animation' },
  { id: 'motion-graphics', label: 'Motion Graphics' },
  { id: 'explainer', label: 'Explainer Video' },
  { id: 'vfx', label: 'VFX' },
  { id: 'ai', label: 'AI' },
];

// Capabilities Grid
const CAPABILITIES = [
  // Row 1: Commercial Imagery & Dynamics
  {
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
      </svg>
    ),
    title: 'Hero Commercial CGI & E-Commerce Stills',
    desc: 'Studio-grade 8K packshots, lifestyle contextual scenes, and Amazon/Shopify-ready transparent visuals that replace expensive physical photography with infinite revision flexibility.',
    features: [
      'Crisp 8K UHD output calibrated for print, billboard & digital storefronts',
      'Microscopic material detail (brushed aluminum, fabric weave, glass refraction)',
      'Consistent master lighting setups across hundreds of catalog SKUs',
    ],
  },
  {
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
      </svg>
    ),
    title: '3D Anamorphic Billboards & Out-of-Home CGI',
    desc: 'Jaw-dropping forced-perspective 3D corner LED screen animations that create the illusion of physical products popping out of high-traffic city billboards.',
    features: [
      'Custom viewpoint perspective mapping calibrated to precise LED screen geometry',
      'Hyper-realistic physical lighting blending with ambient city environments',
      'Viral social media engagement driving massive organic PR reach',
    ],
  },
  {
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
      </svg>
    ),
    title: 'Fluid Dynamics, Splashes & Particle VFX',
    desc: 'High-speed liquid pouring simulations, cosmetic cream splashes, beverage condensation droplets, and explosive culinary particle dynamics powered by Houdini.',
    features: [
      'Viscous fluid simulations (beverages, lotions, sauces, honey, tea)',
      'Atmospheric smoke, mist, embers, steam, and explosive spice swirls',
      'Ultra-slow-motion 1000 FPS macro capture choreography',
    ],
  },
  // Row 2: Engineering, AR & Variant Pipelines
  {
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
      </svg>
    ),
    title: 'Exploded Assembly & Cutaway Engineering',
    desc: 'Translate complex industrial CAD models into crystal-clear visual stories that show off internal craftsmanship, motor mechanics, and proprietary technology.',
    features: [
      'STEP, IGES, SolidWorks & Rhino CAD direct ingestion',
      'Smooth animated part disassembly with callout annotations',
      'Transparent x-ray shaders and cross-sectional slices',
    ],
  },
  {
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z" />
      </svg>
    ),
    title: '360° Interactive Spins & WebAR Quick-Look',
    desc: 'Lightweight USDZ & glTF 3D assets ready for seamless integration into Shopify, WooCommerce, and web platforms, allowing shoppers to view products in AR directly in their space.',
    features: [
      'Interactive 360-degree orbital rotation for web product pages',
      'Instant WebAR launch on iPhone (Quick Look) & Android (Scene Viewer)',
      'Zero app install needed with guaranteed high-speed mobile loading',
    ],
  },
  {
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zm0 0h12a2 2 0 002-2v-4a2 2 0 00-2-2h-2.343M11 7.343l1.657-1.657a2 2 0 012.828 0l2.829 2.829a2 2 0 010 2.828l-8.486 8.485M7 17h.01" />
      </svg>
    ),
    title: 'Rapid Variant & Catalog Batch Rendering',
    desc: 'Generate hundreds of color, finish, and packaging variations from a single master 3D asset in hours rather than re-shooting physical items in a photo studio.',
    features: [
      'Automated batch rendering for full seasonal product collections',
      'Perfect angle & camera consistency across whole e-commerce catalogs',
      '48-hour turnaround for new colorways, labels, and material trims',
    ],
  },
];

/**
 * Cinematic Product Visualization Showcase Player
 */
const ProductVizVideoPlayer = () => {
  return (
    <div className="relative w-full max-w-5xl mx-auto aspect-video rounded-2xl overflow-hidden border border-white/10 shadow-[0_25px_50px_rgba(0,0,0,0.8)] bg-[#0E0E10]">
      <iframe
        className="w-full h-full border-0"
        src="https://www.youtube.com/embed/BsKw4i6riRw?rel=0&modestbranding=1"
        title="Ahmed Foods Crystal Jelly 3D Commercial Animation — Elipse Studio"
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
        allowFullScreen
      />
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

const ProductVisualizationPage = () => {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState('all');
  const [visibleCount, setVisibleCount] = useState(6);

  const [dbProjects, setDbProjects] = useState([]);

  useEffect(() => {
    window.scrollTo(0, 0);
    let cancelled = false;
    apiCall('/projects', 'GET')
      .then(({ data, status }) => {
        if (!cancelled && status === 200 && Array.isArray(data)) setDbProjects(data);
      })
      .catch(() => { });
    return () => { cancelled = true; };
  }, []);

  // Dashboard projects tagged "Animation" (+ sub-categories) show up here too.
  const allBuilds = useMemo(
    () => mergeServiceBuilds(dbProjects, 'Animation', PRODUCT_VIZ_BUILDS),
    [dbProjects]
  );

  const filteredBuilds = useMemo(() => {
    if (activeTab === 'all') return allBuilds;
    const label = PRODUCT_VIZ_TABS.find((t) => t.id === activeTab)?.label;
    return allBuilds.filter((item) => item.tags?.includes(label));
  }, [activeTab, allBuilds]);

  const visibleBuilds = filteredBuilds.slice(0, visibleCount);

  return (
    <div
      data-nav="dark"
      className="min-h-screen font-sans bg-black text-[#F2F0EB] selection:bg-[#3558D4]/30 selection:text-white"
    >
      <ProductVizHeader />

      {/* ======================================================== */}
      {/* 1. SHOWCASE VIDEO REEL & WHY US COMPARISON GRID          */}
      {/* ======================================================== */}
      <section id="comparison" className="w-full px-4 sm:px-6 md:px-8 pt-[110px] sm:pt-[130px] pb-16 sm:pb-24 border-b border-white/10 bg-black">
        <div className="max-w-4xl mx-auto text-center mb-10 sm:mb-14">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-semibold tracking-wider uppercase font-mono bg-[#3558D4]/10 border border-[#4169E1]/25 text-[#4169E1] mb-4">
            <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
            </svg>
            <span>Uncompromising Visual Fidelity</span>
          </div>
          <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-[44px] font-bold tracking-tight leading-[1.2] text-white">
            From Raw CAD Blueprints to{' '}<br />
            <span className="bg-gradient-to-r from-white via-[#8ca8ff] to-[#4169E1] bg-clip-text text-transparent whitespace-nowrap inline-block">
              Cinematic Commercial Visuals
            </span>
          </h1>
          <p className="text-sm sm:text-base md:text-lg mt-3 leading-relaxed font-light text-zinc-300 max-w-2xl mx-auto">
            Experience our micro-surface material calibration, physically accurate studio lighting rigs, and fluid simulations engineered to turn consumer products into irresistible hero visuals.
          </p>
        </div>

        {/* Video Showcase Reel Player */}
        <ProductVizVideoPlayer />

        {/* Comparison Grid: Traditional vs Elipse Studio */}
        <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-6 mt-12 sm:mt-16">
          {/* Left: Traditional Photography */}
          <div className="p-6 sm:p-8 rounded-2xl bg-[#0E0E10] border border-white/10">
            <h3 className="text-lg font-semibold text-zinc-300 mb-2 flex items-center gap-2">
              <svg className="w-5 h-5 text-zinc-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <span>Traditional Studio Photography</span>
            </h3>
            <p className="text-xs sm:text-sm text-zinc-400 font-light mb-5">
              Physical studio shoots burdened with heavy logistics, expensive sets, and zero post-shoot lighting adjustments.
            </p>
            <ul className="space-y-3">
              {[
                'Costly studio rentals, lighting crews, and physical prototype shipping',
                'Impossible to change camera angles or lighting without expensive re-shoots',
                'Cannot create exploded mechanical views or transparent cutaway visuals',
                'Slow turnaround when updating packaging labels, seasonal colors, or materials',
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
              <span>Hyperrealistic 3D CGI &amp; Digital Twin Pipeline</span>
            </h3>
            <p className="text-xs sm:text-sm text-zinc-300 font-light mb-5">
              100% digital CGI asset mastery unlocking unlimited angles, materials, fluid physics, and WebAR exports.
            </p>
            <ul className="space-y-3">
              {[
                'Zero prototype shipping needed; render directly from CAD engineering files',
                'Infinite colorways, textures, and lighting setups generated in hours',
                'Dynamic fluid splash simulations, particle bursts, and exploded mechanical CGI',
                'Ready for 3D anamorphic billboards, interactive web spins, and WebAR quick-look',
              ].map((text, idx) => (
                <li key={idx} className="flex items-start gap-2.5 text-xs sm:text-sm text-zinc-200">
                  <span className="text-[#4169E1] font-bold shrink-0">✓</span>
                  <span><strong className="text-white font-medium">{text.split(';')[0]}</strong> {text.includes(';') ? `— ${text.split(';')[1]}` : ''}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* ======================================================== */}
      {/* 2. SELECTED PRODUCT VIZ BUILDS (MAIN SHOWCASE GALLERY)  */}
      {/* ======================================================== */}
      <section
        className="w-full py-16 sm:py-24 border-b border-white/10 bg-black"
        id="product-gallery"
      >
        <div className="px-4 sm:px-6 md:px-8 mb-8 sm:mb-10 text-center max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-semibold tracking-wider uppercase font-mono bg-[#3558D4]/10 border border-[#4169E1]/25 text-[#4169E1] mb-3">
            <span>Proven Commercial Track Record</span>
          </div>
          <h2 className="text-2xl md:text-4xl lg:text-[44px] font-medium tracking-tight leading-[1.1] text-white">
            Selected 3D Product &amp; Commercial Portfolio
          </h2>
          <p className="text-sm sm:text-base md:text-lg mt-2.5 sm:mt-3 leading-relaxed font-light text-zinc-300">
            Explore commercial CGI, photoreal product renders, 3D anamorphic billboards, and fluid dynamic animations created by Elipse Studio for leading global brands.
          </p>
        </div>

        {/* Interactive Category Filter Tabs */}
        <div className="w-full max-w-6xl mx-auto flex justify-center px-2 sm:px-4 mt-7 sm:mt-9">
          <div className="service-filter-tabs max-w-full overflow-x-auto no-scrollbar flex flex-nowrap items-center gap-1 sm:gap-1.5 p-1 sm:p-1.5 px-2 sm:px-3 rounded-full bg-[#0E0E10] border border-white/10 shadow-[0_10px_30px_rgba(0,0,0,0.6)] backdrop-blur-xl">
            {PRODUCT_VIZ_TABS.map((tab) => {
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => {
                    setActiveTab(tab.id);
                    setVisibleCount(6);
                  }}
                  aria-pressed={isActive}
                  className={`shrink-0 inline-flex items-center justify-center whitespace-nowrap rounded-full font-semibold leading-none px-2.5 sm:px-3 lg:px-4 py-1.5 sm:py-2 lg:py-2.5 text-[11px] sm:text-xs lg:text-[13px] transition-all duration-300 cursor-pointer ${isActive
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

        {filteredBuilds.length === 0 ? (
          <div className="w-full max-w-2xl mx-auto mt-12 sm:mt-16 text-center px-6 py-14 rounded-2xl bg-[#0E0E10] border border-white/10">
            <p className="text-base sm:text-lg text-white font-medium">
              New projects in this category are on the way
            </p>
            <p className="text-sm text-zinc-400 font-light mt-2">
              We are currently producing fresh work for this service. Reach out to us to discuss your project.
            </p>
          </div>
        ) : null}

        <div className="home-container mt-10 sm:mt-12">
          <div className="w-full grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8 2xl:gap-10">
            {visibleBuilds.map((item, idx) => (
              <div
                key={idx}
                onClick={() => item.projectPath && router.push(item.projectPath)}
                className="group relative flex flex-col w-full h-full border rounded-xl md:rounded-2xl overflow-hidden transition-all duration-300 cursor-pointer shadow-md hover:shadow-2xl bg-[#0E0E10] border-zinc-800/90 hover:border-zinc-700 hover:shadow-black/60"
              >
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

                  {/* Bottom Row: Category on Left, Case Study Button on Right */}
                  <div className="flex items-center justify-between gap-3 pt-3 mt-auto border-t border-zinc-800/80">
                    <span className="text-[11px] md:text-xs 2xl:text-sm font-semibold uppercase tracking-wider text-zinc-500 truncate max-w-[50%]">
                      {item.category || item.tech}
                    </span>

                    {item.projectPath && (
                      <Link
                        href={item.projectPath}
                        onClick={(e) => e.stopPropagation()}
                        className="latest-work-cta inline-flex items-center gap-2 px-3.5 sm:px-4 2xl:px-5 py-1.5 sm:py-2 2xl:py-2.5 rounded-full text-xs 2xl:text-sm font-semibold uppercase tracking-wider transition-all duration-300 ml-auto shrink-0 bg-zinc-900 text-zinc-200 border border-zinc-700/80 group-hover:bg-[#2563EB] group-hover:!text-white group-hover:border-[#2563EB]"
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
            ))}
          </div>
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
            Comprehensive Product Visualization Capabilities
          </p>
          <h2 className="text-2xl md:text-4xl lg:text-[44px] font-medium tracking-tight leading-[1.1] text-white">
            Built for E-Commerce, Consumer Tech &amp; Global Advertising
          </h2>
          <p className="text-sm sm:text-base md:text-lg mt-3 leading-relaxed font-light text-zinc-300">
            From hero packshots and micro-surface closeups to 3D anamorphic billboards and fluid VFX, we supply the complete visual arsenal for high-growth brands.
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
            Our 3D Product Visualization Pipeline
          </h2>
          <p className="text-sm sm:text-base md:text-lg mt-3 leading-relaxed font-light text-zinc-300 max-w-2xl mx-auto">
            From raw CAD optimization to hyperrealistic shader authoring and multi-channel 8K master delivery, our phased process guarantees on-time commercial success.
          </p>
        </div>

        <div className="max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            {
              step: '01',
              title: 'CAD & Engineering Ingestion',
              desc: 'Importing SolidWorks, STEP, Rhino, IGES, and polygon meshes with precision topology cleanup and boundary curve optimization.',
            },
            {
              step: '02',
              title: 'PBR Micro-Surface Crafting',
              desc: 'Calibrating physically accurate roughness, anisotropic brushing, marble veining, fabric sheen, and subsurface scattering.',
            },
            {
              step: '03',
              title: 'Studio Lighting & Cameras',
              desc: 'Bespoke virtual 3-point studio lighting, cinematic depth of field, anamorphic lens flares, and dynamic fluid/particle simulations.',
            },
            {
              step: '04',
              title: '8K Multi-Format Delivery',
              desc: 'Master 8K print TIFFs, 4K 60FPS video reels, transparent packshot bundles, and lightweight USDZ/glTF WebAR assets.',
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

export default ProductVisualizationPage;
