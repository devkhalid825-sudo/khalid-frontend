'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { BACKEND_ORIGIN } from '../utils/api';
import Header from './layouts/Header';
import Footer from './layouts/Footer';
import Contact from './features/Contact';
import { m as motion } from 'framer-motion';
import { FiSearch } from '@/components/ui/Icons';
import { apiCall, getImgSrc, toCdnUrl } from '../utils/api';
import { normalizeFoundingYear } from '@/utils/cmsHtml';
import { useTheme } from '@/components/providers/ThemeProvider';


import elephantImgRaw from '../assets/ElipseImages/projects/Animation4.webp';
import configuratorHeroRaw from '../assets/ElipseImages/blogs/jetour.webp';
import arThumbnailRaw from '../assets/ElipseImages/projects/AR.webp';
import heroRaw from '../assets/ElipseImages/projects/News1.webp';
import hero4Raw from '../assets/ElipseImages/projects/elipse-artitecture.webp';
import techBgRaw from '../assets/ElipseImages/blogs/blogs-Ar.webp';
import volveImgRaw from '../assets/ElipseImages/hero/volve-configrator.webp';
import questImgRaw from '../assets/ElipseImages/blogs/quest.3.webp';
import mainHeroImageRaw from '../assets/ElipseImages/blogs/Ar.webp';
import animationMainImgRaw from '../assets/ElipseImages/projects/Animation.webp';
import furnitureImgRaw from '../assets/ElipseImages/blogs/alnoor.webp';
import edu1Raw from '../assets/images/edu-1.webp';
import vrHeroRaw from '../assets/images/1 (1).webp';
import articleImg1Raw from '../assets/article-img/A (3) .webp';
import articleImg2Raw from '../assets/article-img/A (5) .webp';
import leapCardRaw from '../assets/ElipseImages/personal/leap-hero.webp';
import steeringImgRaw from '../assets/ElipseImages/projects/Streeing-1.webp';
import vfxImgRaw from '../assets/About-page/QORDEN.webp';
import ahmedFoodRaw from '../assets/Ahmed-food/jam&spread/15.webp';

import renderingRaw from '../assets/Ahmed-food/jelly/03.webp';
import kiaRaw from '../assets/About-page/newkia.webp';
import spatialCommerceRaw from '../assets/About-page/spatial-commerce.webp';
import highTicketRaw from '../assets/About-page/high-ticket.webp';
import sharkRaw from '../assets/About-page/shark.webp';
import marineRaw from '../assets/About-page/marine.webp';
import timBarthRaw from '../assets/About-page/tim-barth.webp';
import modernVillaRaw from '../assets/About-page/Nevegan.webp';
import volvoPaintRaw from '../assets/About-page/volvo-s90-ue5-paint.webp';
import roohafzaRaw from '../assets/About-page/roohafza.webp';
import volvoRaw from '../assets/About-page/volvo-thumbnail.webp';
import volvoUe5Raw from '../assets/About-page/volvo-s90-ue5-hero.webp';
import golfCartRaw from '../assets/About-page/golf-cart.webp';
import bean4Raw from '../assets/About-page/bean-4.webp';
import beanTrailorRaw from '../assets/About-page/bean-trailor.webp';
import golf2Raw from '../assets/About-page/golf-2.webp';
import configuratorTcoRaw from '../assets/About-page/newkia.webp';
import kumarRaw from '../assets/About-page/kumar-hd.webp';
import configuratorBlogsRaw from '../assets/About-page/configurator-blogs.webp';
import matterportCardRaw from '../assets/About-page/nevegan-hd.webp';
import pakStreamingCardRaw from '../assets/blogs-image/elipsestudio.com.hyperrealestate-20260522-223251.webp';
import headwearCardRaw from '../assets/web-app-ui/cap.webp';
import mrTrainingCardRaw from '../assets/blogs-image/elipsestudio.com.hyperrealestate-20260522-223450.jpg';
import luxuryDoorsCardRaw from '../assets/About-page/modern-villas.webp';
import autoRestomodCardRaw from '../assets/About-page/newkia.webp';
import gsplatCardRaw from '../assets/ElipseImages/personal/Digital twins.webp';
import pricingGuideCardRaw from '../assets/About-page/volvo-s90-ue5-hero.webp';
import studioPhotoCardRaw from '../assets/About-page/towel.webp';
import paybackCardRaw from '../assets/About-page/cap-23.webp';
import manufacturerRoiCardRaw from '../assets/About-page/bean-6-hd.webp';
import dealershipKioskCardRaw from '../assets/About-page/volvo-ui.webp';
import cpqErpCardRaw from '../assets/About-page/bean-5.webp';
import cadPrepCardRaw from '../assets/About-page/technology.webp';
import cadWebgl2027CardRaw from '../assets/About-page/golf-2.webp';
import tradeShowCardRaw from '../assets/About-page/aerospace-booth-hero.webp';
import leadGenCardRaw from '../assets/About-page/volvo-s90-ue5-hero.webp';

const configuratorBlogs = getImgSrc(configuratorBlogsRaw);
const golfCart = getImgSrc(golfCartRaw);
const bean4 = getImgSrc(bean4Raw);
const beanTrailor = getImgSrc(beanTrailorRaw);
const golf2 = getImgSrc(golf2Raw);
const configuratorTco = getImgSrc(configuratorTcoRaw);
const kumar = getImgSrc(kumarRaw);
const volvoPaint = getImgSrc(volvoPaintRaw);
const roohafza = getImgSrc(roohafzaRaw);
const modernVilla = getImgSrc(modernVillaRaw);
const kia = getImgSrc(kiaRaw);
const spatialCommerce = getImgSrc(spatialCommerceRaw);
const highTicket = getImgSrc(highTicketRaw);
const shark = getImgSrc(sharkRaw);
const rendering = getImgSrc(renderingRaw);
const marine = getImgSrc(marineRaw);
const mrTrainingCard = getImgSrc(mrTrainingCardRaw);
const headwearCard = getImgSrc(headwearCardRaw);
const pakStreamingCard = getImgSrc(pakStreamingCardRaw);
const luxuryDoorsCard = getImgSrc(luxuryDoorsCardRaw);
const autoRestomodCard = getImgSrc(autoRestomodCardRaw);
const gsplatCard = getImgSrc(gsplatCardRaw);
const leadGenCard = getImgSrc(leadGenCardRaw);
const matterportCard = getImgSrc(matterportCardRaw);
const timBarth = getImgSrc(timBarthRaw);
const leapCard = getImgSrc(leapCardRaw);
const steeringImg = getImgSrc(steeringImgRaw);
const vfxImg = getImgSrc(vfxImgRaw);
const ahmedFoodImg = getImgSrc(ahmedFoodRaw);
const elephantImg = getImgSrc(elephantImgRaw);
const configuratorHero = getImgSrc(configuratorHeroRaw);
const arThumbnail = getImgSrc(arThumbnailRaw);
const hero = getImgSrc(heroRaw);
const hero4 = getImgSrc(hero4Raw);
const techBg = getImgSrc(techBgRaw);
const volveImg = getImgSrc(volveImgRaw);
const questImg = getImgSrc(questImgRaw);
const mainHeroImage = getImgSrc(mainHeroImageRaw);
const animationMainImg = getImgSrc(animationMainImgRaw);
const furnitureImg = getImgSrc(furnitureImgRaw);
const edu1 = getImgSrc(edu1Raw);
const vrHero = getImgSrc(vrHeroRaw);
const articleImg1 = getImgSrc(articleImg1Raw);
const articleImg2 = getImgSrc(articleImg2Raw);
const volvo = getImgSrc(volvoRaw);
const volvoUe5 = getImgSrc(volvoUe5Raw);

const pricingGuideCard = getImgSrc(pricingGuideCardRaw);
const studioPhotoCard = getImgSrc(studioPhotoCardRaw);
const cadWebgl2027Card = getImgSrc(cadWebgl2027CardRaw);
const paybackCard = getImgSrc(paybackCardRaw);
const manufacturerRoiCard = getImgSrc(manufacturerRoiCardRaw);
const dealershipKioskCard = getImgSrc(dealershipKioskCardRaw);
const cpqErpCard = getImgSrc(cpqErpCardRaw);
const cadPrepCard = getImgSrc(cadPrepCardRaw);
const tradeShowCard = getImgSrc(tradeShowCardRaw);

const staticImages = {
    elephantImg, configuratorHero, arThumbnail, hero, hero4, techBg, volveImg,
    questImg, mainHeroImage, animationMainImg, furnitureImg, edu1, vrHero,
    articleImg1, articleImg2, steeringImg, vfxImg, ahmedFoodImg, rendering, kia, marine, timBarth, volvo, configuratorBlogs
};

const staticPosts = [
    {
        id: 'static-3d-configurator-cpq-erp-integration',
        title: '3D Configurator CPQ and ERP Integration: How Manufacturers Connect Live Pricing, BOM Rules, and Dealer Quotes (2027)',
        excerpt: '3D configurator CPQ integration for manufacturers: connect live pricing, BOM rules and dealer quotes to your ERP, with three tiers and a checklist.',
        image: cpqErpCard,
        date: 'JANUARY 1, 2027',
        category: '3D Configurators',
        url: '/blog/3d-configurator-cpq-erp-integration',
    },
    {
        id: 'static-3d-configurator-dealerships-trade-shows-web-vs-kiosk',
        title: '3D Configurators for Dealerships and Trade Shows: Web Browser Demo vs Offline Showroom Kiosk (2027)',
        excerpt: '3D configurator for dealerships and trade shows: compare a browser demo, cloud streaming and an offline kiosk, and reuse one build for all of them.',
        image: dealershipKioskCard,
        date: 'JANUARY 1, 2027',
        category: '3D Configurators',
        url: '/blog/3d-configurator-dealerships-trade-shows-web-vs-kiosk',
    },
    {
        id: 'static-3d-product-configurator-roi-manufacturers-2027',
        title: '3D Product Configurator ROI for Manufacturers in 2027: How to Measure Quote Speed, Conversion Lift, and Return Reduction',
        excerpt: 'How to measure 3D product configurator ROI: quote speed, conversion lift, fewer configuration errors and a simple payback formula for manufacturers.',
        image: manufacturerRoiCard,
        date: 'DECEMBER 30, 2026',
        category: '3D Configurators',
        url: '/blog/3d-product-configurator-roi-manufacturers-2027',
    },
    {
        id: 'static-cad-to-3d-configurator-prep-guide',
        title: 'CAD to Configurator Prep Guide: How Manufacturers Turn STEP and SolidWorks Files Into Fast 3D Web Builds (2027)',
        excerpt: 'What to send, what to strip, and how to pick WebGL or Unreal Engine 5 before you issue an RFP. Includes a CAD readiness checklist.',
        image: cadPrepCard,
        date: 'DECEMBER 30, 2026',
        category: 'WebGL Engineering',
        url: '/blog/cad-to-3d-configurator-prep-guide',
    },
    {
        id: 'static-3d-configurator-payback-period-calculator',
        title: '3D Configurator Payback Period: How to Calculate It Before You Build',
        excerpt: 'Work out your 3D configurator payback period before you build: three levers, a simple formula, and conservative, baseline and strong scenarios.',
        image: paybackCard,
        date: 'DECEMBER 28, 2026',
        category: '3D Configurators',
        url: '/blog/3d-configurator-payback-period-calculator',
    },
    {
        id: 'static-cad-to-webgl-optimization-2027',
        title: 'CAD to WebGL Optimization in 2027: How We Shrink 500MB Industrial Files for Fast Browser Configurators',
        excerpt: 'How we turn 500MB STEP assemblies into fast WebGL configurators: tessellation, retopology, Draco vs Meshopt, KTX2, LOD streaming, and budgets.',
        image: cadWebgl2027Card,
        date: 'DECEMBER 16, 2026',
        category: 'WebGL Engineering',
        url: '/blog/cad-to-webgl-optimization-2027',
    },
    {
        id: 'static-interactive-3d-product-visuals-vs-traditional-studio-photography-2027',
        title: "Interactive 3D Product Visuals vs Traditional Studio Shoots: Cost, Variant Scale and WebGL ROI (2027 Buyer's Guide)",
        excerpt: 'Photography rate cards, variant costs, WebGL viewer pricing, conversion and return data, and a catalog-size framework for choosing between studio shoots and interactive 3D.',
        image: studioPhotoCard,
        date: 'DECEMBER 10, 2026',
        category: '3D Ecommerce',
        url: '/blog/interactive-3d-product-visuals-vs-traditional-studio-photography-2027',
    },
    {
        id: 'static-3d-product-configurator-pricing-webgl-vs-unreal-engine-5-2027',
        title: '3D Product Configurator Pricing in 2027: WebGL vs Unreal Engine 5 Cost, Hosting & ROI Breakdown',
        excerpt: 'What a custom 3D configurator really costs: WebGL vs Unreal Engine 5 Pixel Streaming on the same 10,000 session month, with hosting fees, 12-month TCO and a fixed-milestone pilot.',
        image: pricingGuideCard,
        date: 'DECEMBER 9, 2026',
        category: '3D Configurators',
        url: '/blog/3d-product-configurator-pricing-webgl-vs-unreal-engine-5-2027',
    },
    {
        id: 'static-3d-trade-show-kiosk-manufacturing-aerospace-offline-builds-vs-cloud-streaming-2027',
        title: '3D Interactive Showrooms and Trade Show Kiosks for Manufacturing and Aerospace Brands: Offline Builds vs Cloud Streaming (2027 Guide)',
        excerpt: 'Why venue Wi-Fi breaks cloud-only 3D demos, when offline UE5 kiosk and Quest 3 builds win, how to design 4K attract loops and QR lead capture, and how one asset pipeline serves booth, sales laptop and web.',
        image: tradeShowCard,
        date: 'DECEMBER 8, 2026',
        category: 'Trade Show 3D',
        url: '/blog/3d-trade-show-kiosk-manufacturing-aerospace-offline-builds-vs-cloud-streaming-2027',
    },
    {
        id: 'static-3d-configurator-lead-generation-progressive-scoping-funnels-2027',
        title: '3D Configurator Lead Generation & Progressive Scoping Funnels: Turning Interactive 3D Views Into Booked Calls (2027 Guide)',
        excerpt: 'Why standard six-field contact forms lose qualified 3D configurator leads, and how sticky scoping CTAs, three-tap progressive funnels, automated build summaries, 15-minute calendar booking, and four GA4 custom events turn interactive sessions into booked calls.',
        image: leadGenCard,
        date: 'DECEMBER 7, 2026',
        category: '3D Configurators',
        url: '/blog/3d-configurator-lead-generation-progressive-scoping-funnels-2027',
    },
    {
        id: 'static-gaussian-splatting-vs-3d-modeling-real-estate-construction-site-twins-2027',
        title: 'Gaussian Splatting vs Traditional 3D Modeling for Real Estate and Construction Site Twins (2027 Guide)',
        excerpt: 'Where one-click cloud splatting fails on active sites, what local training can recover, and when a hybrid of drone context and UE5 modeling wins, with delivery formats, streaming costs and budget guidance.',
        image: gsplatCard,
        date: 'DECEMBER 4, 2026',
        category: 'Site Twins',
        url: '/blog/gaussian-splatting-vs-3d-modeling-real-estate-construction-site-twins-2027',
    },
    {
        id: 'static-ue5-webgl-automotive-configurators-dealerships-restomod-2027',
        title: 'Unreal Engine 5 and WebGL Automotive Configurators for Dealerships and Restomod Builders: Paint Shaders, Trim Bundles and Studio Lighting (2027 Guide)',
        excerpt: 'Commercial scoping guide comparing PlayCanvas WebGL and UE5 Pixel Streaming for bespoke automotive configurators: metallic paint shaders, carbon weave, cockpit views, rule validation and HubSpot or Salesforce build-sheet integration for dealerships and restomod builders.',
        image: autoRestomodCard,
        date: 'DECEMBER 3, 2026',
        category: 'Automotive Configurator',
        url: '/blog/ue5-webgl-automotive-configurators-dealerships-restomod-2027',
    },
    {
        id: 'static-custom-door-millwork-window-3d-configurator-2026',
        title: '3D Configurators for Luxury Doors, Architectural Millwork & Custom Windows: Wood Grain PBR, Hardware & Dealer Quotes',
        excerpt: 'Commercial scoping guide for custom entry door manufacturers, millwork shops, and luxury window brands: parametric stile/rail rules, world-space wood grain PBR, patina hardware, frosted glass, and automated dealer spec sheets in PlayCanvas WebGL.',
        image: luxuryDoorsCard,
        date: 'NOVEMBER 30, 2026',
        category: '3D Configurators',
        url: '/blog/custom-door-millwork-window-3d-configurator-2026',
    },
    {
        id: 'static-cross-platform-vr-architecture-runtime-pak-streaming-quest-3-2026',
        title: 'Cross-Platform VR Architecture & Remote Client Walkthroughs: How Runtime PAK Streaming Solves Standalone Quest 3 Limits',
        excerpt: 'How a ~480 MB Unreal Engine 5.6 base shell and runtime PAK streaming put multi-property VR walkthroughs on Meta Quest 3, with Windows PC architects joining live, at 72 to 90 FPS.',
        image: pakStreamingCard,
        date: 'NOVEMBER 27, 2026',
        category: 'VR & Real Estate',
        url: '/blog/cross-platform-vr-architecture-runtime-pak-streaming-quest-3-2026',
    },
    {
        id: 'static-custom-headwear-teamwear-3d-configurator-playcanvas-2026',
        title: '3D Configurators for Custom Apparel, Headwear & Teamwear: Embroidery Shaders, Glitter Finishes & Live Pricing',
        excerpt: 'How PlayCanvas WebGL, 3ds Max baked lighting and dual desktop/mobile builds replace slow 2D mockups with interactive 3D customization and live checkout pricing.',
        image: headwearCard,
        date: 'NOVEMBER 27, 2026',
        category: '3D Configurators',
        url: '/blog/custom-headwear-teamwear-3d-configurator-playcanvas-2026',
    },
    {
        id: 'static-unreal-engine-virtual-tour-vs-matterport-off-plan-real-estate-2026',
        title: 'Interactive 3D Virtual Tours vs Matterport for Luxury Real Estate & Off-Plan Pre-Sales',
        excerpt: 'Why Matterport cannot sell what does not exist yet, and how Unreal Engine 5 real-time walkthroughs, Meta Quest home delivery and PAK streaming shorten buyer decision cycles for off-plan developers.',
        image: matterportCard,
        date: 'NOVEMBER 26, 2026',
        category: 'Real Estate & ArchViz',
        url: '/blog/unreal-engine-virtual-tour-vs-matterport-off-plan-real-estate-2026',
    },
    {
        id: 'static-mixed-reality-passthrough-multi-user-vr-training-trade-energy-2026',
        title: 'Mixed Reality Passthrough & Multi-User VR Training for Trade & Energy Workforce Upskilling',
        excerpt: 'How Meta Quest 3 MR passthrough and multi-user Unreal Engine 5 labs let utility and trade workforces practice LOTO, switchgear isolation and arc-flash procedures without risk to people or hardware, with verified PwC, EPRI and OSHA/Eaton data.',
        image: mrTrainingCard,
        date: 'NOVEMBER 25, 2026',
        category: 'VR & MR Training',
        url: '/blog/mixed-reality-passthrough-multi-user-vr-training-trade-energy-2026',
    },
    {
        id: 'static-industrial-equipment-hardware-3d-configurator-2026',
        title: 'Industrial Equipment & Hardware 3D Configurators: Exploded CAD Views, Technical Specs & Field Sales ROI',
        excerpt: 'How B2B machinery and heavy equipment manufacturers replace $92K–$298K demo shipping costs with PlayCanvas WebGL exploded CAD views, sub-5MB STEP optimisation, offline trade show PWAs and automated HubSpot/Salesforce CPQ spec sheets.',
        image: configuratorBlogs,
        date: 'NOVEMBER 24, 2026',
        category: 'Industrial 3D Configurators',
        url: '/blog/industrial-equipment-hardware-3d-configurator-2026',
    },
    {
        id: 'static-boat-yacht-3d-configurator-marine-2026',
        title: 'Interactive 3D Boat, Yacht & Marine Configurators: Hull Finishes, Cabin Layouts & Dealer Quoting',
        excerpt: 'WebGL vs Unreal Engine 5 for marine OEMs and dealers: gelcoat and teak shaders, HubSpot dealer quoting, PDF build sheets and a 6–10 week rollout from CAD files to a live configurator.',
        image: marine,
        date: 'NOVEMBER 23, 2026',
        category: 'Marine 3D Configurators',
        url: '/blog/boat-yacht-3d-configurator-marine-2026',
    },
    {
        id: 'static-enterprise-3d-configurator-usa-uk-australia-2026',
        title: 'Interactive 3D Configurators for US, UK & Australian Enterprise Brands: WebGL vs Unreal Engine 5 Architecture, Latency & ROI',
        excerpt: 'PlayCanvas WebGL vs UE5 Pixel Streaming for enterprise buyers: latency and infrastructure cost, Shopify Plus / HubSpot / SAP integration, a 36-month custom vs SaaS TCO model and an 8-week sprint plan.',
        image: volvoUe5,
        date: 'NOVEMBER 20, 2026',
        category: 'Enterprise 3D Configurators',
        url: '/blog/enterprise-3d-configurator-usa-uk-australia-2026',
    },
    {
        id: 'static-campervan-3d-configurator-2026',
        title: '3D Campervan & Overland Interior Configurators: Parametric Layout Builders, Modular Bundles & 3D Asset Scoping',
        excerpt: 'How van upfitters deploy real-time 3D interior configurators: zone-based layout logic, collision detection, modular electrical bundles, CAD-to-WebGL asset scoping, CRM build-sheet handoff and an 8-week Phase 1 launch plan.',
        image: beanTrailor,
        date: 'NOVEMBER 19, 2026',
        category: 'Vehicle 3D Configurators',
        url: '/blog/campervan-3d-configurator',
    },
    {
        id: 'static-unreal-engine-pixel-streaming-vs-standalone-build-2026',
        title: 'Unreal Engine 5 Cloud Pixel Streaming vs Standalone Offline Builds: Choosing the Right Delivery Model for Trade Shows & Enterprise Sales',
        excerpt: 'Why venue Wi-Fi breaks pixel streaming, when .exe and Mac builds win, cloud GPU vs hardware break-even, and the one-codebase hybrid model — with French Bee and Bean Trailer deployments and an internal Volvo S90 UE5 benchmark.',
        image: bean4,
        date: 'NOVEMBER 18, 2026',
        category: 'Unreal Engine 5 Deployment',
        url: '/blog/unreal-engine-pixel-streaming-vs-standalone-build',
    },
    {
        id: 'static-3d-configurator-ip-ownership-saas-tco-2026',
        title: '3D Configurator IP Ownership vs SaaS Licensing: The 2026 CTO Guide to 3-Year Total Cost of Ownership',
        excerpt: 'A 36-month TCO model for custom WebGL builds vs SaaS 3D configurators: break-even timing, asset portability across AR, CGI and kiosks, real hosting costs, and the five contract clauses that protect your IP.',
        image: configuratorTco,
        date: 'NOVEMBER 16, 2026',
        category: 'Enterprise 3D Configurators',
        url: '/blog/3d-configurator-ip-ownership-saas-tco',
    },
    {
        id: 'static-golf-cart-3d-configurator-lsv-2026',
        title: 'Golf Cart & LSV 3D Web Configurators: How Interactive Accessory Builders Drive 40% Higher Dealership Quoting Volume',
        excerpt: 'The PlayCanvas/WebGL architecture behind the GC Mods / Eco Battery configurator: real-time component swapping, five chassis platforms, dual D2C and dealer CPQ pricing, and the WooCommerce-to-headless migration path.',
        image: golf2,
        date: 'NOVEMBER 14, 2026',
        category: 'Powersports 3D Commerce',
        url: '/blog/golf-cart-3d-configurator-lsv',
    },
    {
        id: 'static-virtual-tours-360-vs-ue5-2026',
        title: 'Interactive 3D Virtual Tours vs 360 Video for Luxury Real Estate: Closing High-Net-Worth Off-Plan Buyers',
        excerpt: 'Why Unreal Engine 5 walkthroughs close international off-plan buyers better than 360 video — live finish swaps, time-of-day lighting, VR, kiosk and Pixel Streaming, and $131K–$379K saved against a physical sales suite.',
        image: kumar,
        date: 'NOVEMBER 12, 2026',
        category: 'Real Estate Virtual Tours',
        url: '/blog/interactive-3d-virtual-tours-vs-360-video-luxury-real-estate-2026',
    },
    {
        id: 'static-3d-anamorphic-billboard-production-2026',
        title: 'Commercial 3D Anamorphic Billboard Production: Engineering Naked-Eye 3D LED Campaigns for Times Square, London Piccadilly & Dubai',
        excerpt: 'Sweet-spot optics, curved LED architecture, the 8K–16K render pipeline, genlock playback, media vs production budgets, and the earned-media math behind naked-eye 3D billboards — with Lahore Zoo and Rooh Afza case studies.',
        image: roohafza,
        date: 'NOVEMBER 11, 2026',
        category: '3D Anamorphic & OOH',
        url: '/blog/3d-anamorphic-billboard-production',
    },
    {
        id: 'static-custom-configurator-vs-saas-2026',
        title: 'Custom 3D Configurator vs SaaS Platform: Why Enterprise Brands Outgrow Turnkey SaaS',
        excerpt: 'Render fidelity, parametric geometry, CPQ integration, mobile performance, asset ownership and per-session pricing — the six architectural ceilings that push enterprise brands from turnkey SaaS to custom configurators, plus migration signals, cost and ROI.',
        image: golfCart,
        date: 'NOVEMBER 10, 2026',
        category: 'Enterprise 3D Commerce',
        url: '/blog/custom-3d-configurator-vs-saas-platform-enterprise-2026',
    },
    {
        id: 'static-ue5-cloud-pixel-streaming-automotive-2026',
        title: 'What Is Unreal Engine 5 Cloud Pixel Streaming for Automotive Configurators?',
        excerpt: 'How UE5.5 Cloud Pixel Streaming moves rendering onto datacenter GPUs to deliver hardware ray-traced, photorealistic car configurators to any showroom iPad, laptop, or browser — plus deployment, latency, and production requirements.',
        image: volvo,
        date: 'NOVEMBER 3, 2026',
        category: 'Automotive & Pixel Streaming',
        url: '/blog/unreal-engine-5-cloud-pixel-streaming-automotive-configurators-2026',
    },
    {
        id: 'static-enterprise-3d-configurator-development-2026',
        title: 'Enterprise 3D Configurator Development: WebGL, PlayCanvas and Three.js vs Cloud Pixel Streaming — The 2026 CTO Decision Matrix',
        excerpt: 'Should your configurator render in-browser or stream from cloud GPUs? Complete architectural evaluation: Three.js and PlayCanvas vs UE5 Pixel Streaming. Device memory, Draco/KTX2 optimization, Shopify Cart Transform API, and 3-year TCO.',
        image: kiaRaw,
        date: 'OCTOBER 31, 2026',
        category: 'Enterprise 3D Architecture',
        url: '/blog/enterprise-3d-configurator-development-webgl-threejs-playcanvas-vs-pixel-streaming-2026',
    },
    {
        id: 'static-3d-anamorphic-billboards-2026',
        title: 'High-Fidelity 3D Anamorphic Billboards: Creative Storyboarding, Forced-Perspective Mathematics & Production Pipeline in 2026',
        excerpt: 'How we engineered the Rooh Afza 90° corner LED anamorphic billboard. Forced-perspective sweet spot geometry, pedestrian timing maps, 180GB Houdini FLIP fluid simulations, and 6,500+ nits outdoor daylight calibration.',
        image: roohafza,
        date: 'OCTOBER 30, 2026',
        category: '3D Anamorphic & Outdoor LED',
        url: '/blog/3d-anamorphic-billboards-forced-perspective-production-pipeline-2026',
    },
    {
        id: 'static-commercial-cgi-vs-photography-2026',
        title: 'Commercial CGI vs Traditional Product Photography: Why High-Growth CPG Brands Cut Production Timelines by 70% with 3D Pipelines',
        excerpt: 'Physical photoshoot workflows cost FMCG brands £4,000–£18,000 per SKU and drag launches by 8–12 weeks. How master 3D packaging twins for Ahmed Foods and Malka Foods cut turnaround by 70% and reduce per-SKU asset costs by 50%.',
        image: rendering,
        date: 'OCTOBER 29, 2026',
        category: 'Commercial CGI & 3D Packaging',
        url: '/blog/commercial-cgi-vs-traditional-product-photography',
    },
    {
        id: 'static-ue5-pixel-streaming-vs-webgl-2026',
        title: 'Unreal Engine 5 Pixel Streaming vs WebGL: The Enterprise Decision Framework for Interactive 3D (2026)',
        excerpt: 'Client-side WebGL or cloud GPU pixel streaming? Complete breakdown using real benchmarks: BMW M-Performance (sub-2MB, 60 FPS mobile) vs Volvo S90 (AWS G5 Lumen ray tracing). Costs, latency, and conversion math.',
        image: volvoPaint,
        date: 'OCTOBER 27, 2026',
        category: '3D Engine Architecture',
        url: '/blog/unreal-engine-5-pixel-streaming-vs-webgl-2026',
    },
    {
        id: 'static-spatial-commerce-2026-benchmark',
        title: 'Spatial Commerce for High-Ticket B2B & Luxury Retail: The 2026 Conversion and Return-Rate Benchmark Report',
        excerpt: '$47,000 average return cost eliminated. Real-world benchmark data across automotive, luxury real estate, and industrial equipment: how 3D configurators lift conversions by 2.8x and cut return disputes by 38%.',
        image: highTicket,
        date: 'OCTOBER 26, 2026',
        category: 'Spatial Commerce & B2B',
        url: '/blog/spatial-commerce-b2b-luxury-retail-2026-benchmark',
    },
    {
        id: 'static-archviz-vr-presales-2026',
        title: 'Real-Time ArchViz & Spatial VR: How Luxury Real Estate Developers Presell Properties 6–12 Months Before Groundbreak',
        excerpt: 'A £4.2M unbuilt villa sold with zero show home visits. How developers use real-time WebGL walkthroughs, WebXR spatial VR, and material configurators to close off-plan sales 6–12 months before groundbreak.',
        image: modernVilla,
        date: 'OCTOBER 22, 2026',
        category: 'Architectural Visualisation',
        url: '/blog/real-time-archviz-vr-luxury-real-estate-presales-2026',
    },
    {
        id: 'static-au-product-configurator-2026',
        title: '3D Product Configurators for Australian E-Commerce Brands: 2026 AU Market Guide',
        excerpt: 'How interactive WebGL 3D product configurators and WebAR are lifting conversions by 40% and reducing return rates across Australian retail, furniture, building materials, and Shopify Plus stores.',
        image: kia,
        date: 'OCTOBER 21, 2026',
        category: '3D Configurators AU',
        url: '/blog/3d-product-configurator-australia-2026',
    },
    {
        id: 'static-cad-to-webgl-2026',
        title: 'CAD to WebGL: How Enterprise Brands Convert Heavy Engineering Files into Sub-2MB Interactive 3D Web Experiences (2026 Guide)',
        excerpt: 'Your SolidWorks assembly is 1.2GB with 14 million polygons. Your mobile buyer\'s browser has 150MB of VRAM. This is the exact 4-step pipeline we use to bridge that gap — polygon decimation, normal baking, PBR channel packing, and Draco/KTX2 compression — with real before/after benchmarks.',
        image: shark,
        date: 'OCTOBER 14, 2026',
        category: 'WebGL Engineering',
        url: '/blog/cad-to-webgl-enterprise-3d-optimization-pipeline-2026',
    },
    {
        id: 'static-automotive-3d-configurator-2026',
        title: 'Automotive 3D Configurators: How Next-Gen Car Visualizers Drive Dealership Foot Traffic and Online Reservations (2026 Benchmark)',
        excerpt: 'BMW, KIA. See how our dual-engine automotive configurator framework — browser WebGL for accessories and Unreal Engine 5 Pixel Streaming for full vehicle builds — increases lead generation by 40% and average invoice value by 28%.',
        image: volveImg,
        date: 'OCTOBER 12, 2026',
        category: 'Automotive 3D',
        url: '/blog/automotive-3d-configurator-dealership-conversion-2026',
    },
    {
        id: 'static-uk-archviz-guide-2026',
        title: '3D Architectural Visualisation for UK Property Developers: The 2026 Guide',
        excerpt: 'UK property developers are using 3D architectural visualisation to sell off-plan units faster, win planning in conservation areas, and reduce buyer dropout. Costs, use cases, and how to brief a studio.',
        image: timBarth,
        date: 'OCTOBER 10, 2026',
        category: 'Architectural Visualisation',
        url: '/blog/3d-architectural-visualisation-uk-property-developers-guide',
    },
    {
        id: 'static-ar-product-visualization-2026',
        title: 'AR Product Visualization for Ecommerce Brands: The 2026 Guide',
        excerpt: 'Your customers cannot touch your product online. AR product visualization solves that — letting buyers place, rotate, and inspect your product in their real space before buying. Here is how it works and what it costs.',
        image: techBg,
        date: 'OCTOBER 8, 2026',
        category: 'AR & Ecommerce',
        url: '/blog/ar-product-visualization-ecommerce-brands-2026-guide',
    },
    {
        id: 'static-interactive-3d-vs-cgi',
        title: 'Cinematic CGI and Interactive 3D: Why High-Growth Brands Need a Unified Pipeline in 2026',
        excerpt: 'Why leading brands no longer choose between CGI and interactive 3D. How building a unified 3D pipeline delivers 4K commercial visuals and web-native configurators from a single master asset.',
        image: marine,
        date: 'OCTOBER 6, 2026',
        category: 'Commercial 3D Strategy',
        url: '/blog/interactive-3d-vs-cgi-production-pipeline-2026',
    },
    {
        id: 'static-why-product-photography-budget',
        title: 'Why Your Product Photography Budget Is Going to the Wrong Place in 2026',
        excerpt: "Most brands spend $2,000–$8,000 per product shoot on photos that can't be reused. Here's why 3D product rendering is a smarter long-term investment — and when photography still wins.",
        image: rendering,
        date: 'OCTOBER 3, 2026',
        category: '3D Product Rendering',
        url: '/blog/why-product-photography-budget-3d-rendering-2026',
    },
    {
        id: 'static-virtual-showrooms-roi',
        title: 'Virtual Showrooms vs Physical Retail: The 2026 Financial Case and ROI Benchmarks',
        excerpt: 'Why enterprise brands treat virtual showrooms as 365-day conversion hubs alongside trade shows. Hard financial benchmarks, WebGL architecture, and ROI breakdown.',
        image: kia,
        date: 'OCTOBER 1, 2026',
        category: 'Enterprise Strategy',
        url: '/blog/virtual-showrooms-vs-physical-retail-2026-roi-guide',
    },
    {
        id: 'static-webgl-vs-unreal-engine',
        title: 'WebGL vs. Unreal Engine 3D Configurator: Which is Better for Your Business?',
        excerpt: 'A comprehensive technical and commercial comparison of WebGL and Unreal Engine 3D configurators — graphics quality, hosting costs, pixel streaming, and e-commerce integration.',
        image: volveImg,
        date: 'SEPTEMBER 19, 2026',
        category: '3D Configurators',
        url: '/blog/webgl-vs-unreal-engine-3d-configurator',
    },
    {
        id: 'static-uk-animation-2026',
        title: 'How Brands Are Replacing 150 Photoshoots with a Single 3D Master Model',
        excerpt: 'High-fidelity 3D animation for UK brands. CAD-accurate product animations, commercial brand films, and architectural walkthroughs. Transparent GBP pricing.',
        image: ahmedFoodImg,
        date: 'SEPTEMBER 21, 2026',
        category: '3D Animation',
        url: '/blog/3d-animation-services-uk-2026',
    },
    {
        id: 'static-au-interactive-web-2026',
        title: "Can a 3D Web Configurator Load in Under 1.5 Seconds on Mobile? (Here's How We Did It)",
        excerpt: 'Discover how Australian brands use WebGL 3D product experiences to increase session duration and online sales. Fast mobile loading. AUD pricing.',
        image: steeringImg,
        date: 'SEPTEMBER 21, 2026',
        category: '3D Configurators',
        url: '/blog/interactive-web-experiences-au-2026',
    },
    {
        id: 'static-us-vfx-2026',
        title: 'The Optical Illusion Effect: Why Anamorphic 3D Billboards Stop Crowds in Their Tracks',
        excerpt: 'Forced-perspective anamorphic 3D animation and LED billboard content for US brands. Product breakouts, full-scene environments & real-time OOH loops. Transparent USD pricing.',
        image: vfxImg,
        date: 'SEPTEMBER 21, 2026',
        category: 'Anamorphic Animation',
        url: '/blog/vfx-services-us-2026',
    },
    {
        id: 'static-leap-2026',
        title: 'LEAP 2026 Wrap Up: Five Ground Lessons From Riyadh',
        excerpt: 'Five concrete observations from LEAP in Riyadh by Bilal Lania. How 3D interactive configurators, enterprise VR, and digital twins are shaping creative tech in Saudi Arabia.',
        image: leapCard,
        date: 'SEPTEMBER 10, 2026',
        category: 'Event & Strategy',
        url: '/blog/leap-2026-wrap-up',
    },
    {
        id: 'static-1',
        title: 'How Web-Based Configurators Are Transforming Product Sales',
        excerpt: 'Web-based configurators let users customize products to exact specifications. Explore how interactive 3D tools drive conversions, reduce returns, and improve customer satisfaction.',
        image: configuratorHero,
        date: '2026-01-15',
        category: '3D Configurators',
        url: '/blog/web-based-configurator',
    },
    {
        id: 'static-2',
        title: 'What Is Immersive AR Marketing?',
        excerpt: 'AR marketing blends digital content with the real world. Learn how WebAR, 5G, and immersive experiences are transforming brand engagement in 2026.',
        image: arThumbnail,
        date: '2026-01-20',
        category: 'AR Marketing',
        url: '/blog/immersive-ar-marketing',
    },
    {
        id: 'static-3',
        title: 'Industrial 3D Animation: Communicating Complexity Visually',
        excerpt: 'Industrial animation turns complex machinery, processes, and systems into clear visual stories. Learn how 3D animation drives understanding across manufacturing, energy, and engineering.',
        image: elephantImg,
        date: '2026-02-01',
        category: '3D Animation',
        url: '/blog/industrial-animation',
    },
    {
        id: 'static-4',
        title: 'Automotive 3D Configurator: The Future of Car Buying',
        excerpt: 'Real-time 3D configurators are reshaping how customers choose, personalize, and commit to vehicle purchases. Discover the technology behind the next generation of automotive retail.',
        image: volveImg,
        date: '2026-02-10',
        category: '3D Configurators',
        url: '/blog/automotive-configurator',
    },
    {
        id: 'static-5',
        title: 'How VR Is Reshaping the World',
        excerpt: 'Virtual reality is moving from novelty to necessity across industries. Explore how VR is transforming real estate, healthcare, education, and retail in 2026.',
        image: questImg,
        date: '2026-02-20',
        category: 'VR Development',
        url: '/blog/vr-reshaping-world',
    },
    {
        id: 'static-6',
        title: 'Immersive Experience Design: Principles & Best Practices',
        excerpt: 'Great immersive experiences are built on clarity, emotion, and interactivity. Learn the core design principles that separate memorable digital experiences from forgettable ones.',
        image: mainHeroImage,
        date: '2026-03-01',
        category: 'Immersive Design',
        url: '/blog/immersive-experience-design',
    },
    {
        id: 'static-7',
        title: 'Top Immersive Tech Trends to Watch in 2026',
        excerpt: 'From spatial computing to AI-driven AR, 2026 is a defining year for immersive technology. We break down the biggest trends shaping the next wave of digital experiences.',
        image: hero4,
        date: '2026-03-10',
        category: 'Technology',
        url: '/blog/immersive-tech-2026',
    },
    {
        id: 'static-8',
        title: 'Why Animated Videos Drive More Engagement Than Static Content',
        excerpt: 'Animation captures attention, simplifies complex ideas, and drives measurable engagement. Explore why brands are shifting to animated content as a core marketing strategy.',
        image: animationMainImg,
        date: '2026-03-20',
        category: '3D Animation',
        url: '/blog/animated-videos-engagement',
    },
    {
        id: 'static-9',
        title: 'Furniture 3D Configurator: How Brands Sell More in 2026',
        excerpt: 'Furniture brands using real-time 3D configurators see higher conversions and fewer returns. Discover how interactive customization is reshaping furniture e-commerce.',
        image: furnitureImg,
        date: '2026-04-01',
        category: '3D Configurators',
        url: '/blog/furniture-configurator-2026',
    },
    {
        id: 'static-10',
        title: 'Educational Animation in 2026: Transforming How We Learn',
        excerpt: 'Educational animation makes complex concepts accessible, engaging, and memorable. See how institutions and brands are using 3D animation to revolutionize learning.',
        image: edu1,
        date: '2026-04-10',
        category: '3D Animation',
        url: '/blog/educational-animation-2026',
    },
    {
        id: 'static-11',
        title: 'Custom VR Development Services in 2026',
        excerpt: 'Off-the-shelf VR isn\'t enough anymore. Explore why leading brands invest in custom VR development and what it takes to build truly immersive virtual experiences.',
        image: vrHero,
        date: '2026-04-20',
        category: 'VR Development',
        url: '/blog/vr-custom-development-2026',
    },
    {
        id: 'static-12',
        title: '3D Real-Time Configurators for Real Estate in Dubai',
        excerpt: 'Dubai\'s real estate market is embracing 3D configurators to let buyers customize units before they\'re built. Learn how this technology is accelerating off-plan sales.',
        image: articleImg1,
        date: '2026-05-01',
        category: '3D Configurators',
        url: '/blog/3d-real-time-configurators-real-estate-dubai',
    },
    {
        id: 'static-13',
        title: 'Architectural Visualization: The Complete Guide',
        excerpt: 'Architectural visualization transforms blueprints into photorealistic renders, walkthroughs, and interactive experiences. This guide covers every format, use case, and tool.',
        image: hero,
        date: '2026-05-10',
        category: 'Architectural Visualization',
        url: '/blog/architectural-visualization-guide',
    },
    {
        id: 'static-14',
        title: 'Apparel 3D Configurator for Fashion Brands in 2026',
        excerpt: 'Fashion brands using 3D configurators give customers the ability to design their own garments in real time. Explore how this technology is transforming apparel retail.',
        image: articleImg2,
        date: '2026-05-20',
        category: '3D Configurators',
        url: '/blog/apparel-configurator-fashion-brands-2026',
    },
];

const getImageSrc = (image) => {
    if (!image) return '';
    if (typeof image === 'string') {
        const cdn = toCdnUrl(image);
        if (cdn && cdn !== image) return cdn;
        if (image.startsWith('/uploads/') || image.startsWith('/media/')) return `${BACKEND_ORIGIN}${image}`;
        return image;
    }
    if (typeof image === 'object') {
        const u = image.url || image.src || image.srcSet;
        if (typeof u === 'string') {
            const cdn = toCdnUrl(u);
            if (cdn && cdn !== u) return cdn;
            if (u.startsWith('/uploads/') || u.startsWith('/media/')) return `${BACKEND_ORIGIN}${u}`;
            return u;
        }
    }
    return '';
};

const BlogCard = ({ post, eager = false, isLight = false }) => (
    <motion.div
        layout
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.9 }}
        className={`group relative flex flex-col rounded-[32px] md:rounded-[48px] overflow-hidden min-h-[400px] md:h-[540px] transition-all duration-300 hover:-translate-y-2 shadow-md hover:shadow-2xl border ${
            isLight
                ? 'bg-[#f4f4f6] border-zinc-200/80'
                : 'bg-[#141416] border-white/10'
        }`}
    >
        {/* IMAGE CONTAINER */}
        <div className="w-full h-[180px] md:h-[280px] p-3 md:p-5 pb-0">
            <div className={`w-full h-full rounded-t-[20px] md:rounded-t-[32px] overflow-hidden relative ${isLight ? 'bg-zinc-200' : 'bg-zinc-900'}`}>
                <img
                    src={getImageSrc(post.image)}
                    alt={post.title}
                    width="540"
                    height="280"
                    loading={eager ? 'eager' : 'lazy'}
                    decoding="async"
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    style={{ objectPosition: '50% 30%' }}
                />
            </div>
        </div>

        {/* CONTENT AREA */}
        <div className={`flex-1 flex flex-col items-start justify-between p-5 md:p-8 transition-colors relative z-10 border-t ${
            isLight
                ? 'bg-white text-zinc-900 group-hover:bg-zinc-50 border-zinc-100'
                : 'bg-[#141416] text-white group-hover:bg-[#1a1a1d] border-white/10'
        }`}>
            <div className="w-full">
                <div className={`flex items-center gap-2 text-[9px] md:text-[11px] font-bold mb-2 uppercase tracking-wide ${
                    isLight ? 'text-zinc-500' : 'text-zinc-400'
                }`}>
                    <span>{post.date}</span>
                    <span className="w-1 h-1 rounded-full bg-blue-500"></span>
                    <span>{post.category}</span>
                </div>
                <h3 className={`text-[14px] md:text-[22px] font-black uppercase leading-[1.2] line-clamp-2 md:line-clamp-3 tracking-tight ${
                    isLight ? 'text-zinc-900' : 'text-white'
                }`}>
                    {post.title}
                </h3>
            </div>

            <div className={`w-full pt-4 md:pt-6 border-t flex items-center justify-between mt-auto ${
                isLight ? 'border-zinc-100' : 'border-white/10'
            }`}>
                <span className={`text-[9px] md:text-[11px] font-bold uppercase tracking-widest transition-colors ${
                    isLight
                        ? 'text-zinc-600 group-hover:text-zinc-900'
                        : 'text-zinc-400 group-hover:text-white'
                }`}>
                    Learn More
                </span>
                <div className={`p-2 md:p-3 rounded-full transition-all duration-300 group-hover:rotate-45 ${
                    isLight
                        ? 'bg-zinc-100 text-zinc-900 group-hover:bg-[#3558D4] group-hover:text-white'
                        : 'bg-white/10 text-white group-hover:bg-[#3558D4]'
                }`}>
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" className="w-4 h-4 md:w-5 md:h-5">
                        <line x1="7" y1="17" x2="17" y2="7"></line>
                        <polyline points="7 7 17 7 17 17"></polyline>
                    </svg>
                </div>
            </div>

            {post.url.startsWith('http') ? (
                <a
                    href={post.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="absolute inset-0 z-10"
                />
            ) : (
                <Link
                    href={post.url}
                    className="absolute inset-0 z-10"
                />
            )}
        </div>
    </motion.div>
);

const BlogCardSkeleton = ({ isLight = false }) => (
    <div className={`group relative flex flex-col rounded-[32px] md:rounded-[48px] overflow-hidden min-h-[400px] md:h-[540px] border ${
        isLight
            ? 'bg-[#f4f4f6] border-zinc-200/80'
            : 'bg-[#141416] border-white/10'
    }`}>
        <div className="w-full h-[180px] md:h-[280px] p-3 md:p-5 pb-0">
            <div className={`w-full h-full rounded-t-[20px] md:rounded-t-[32px] overflow-hidden relative animate-pulse ${
                isLight ? 'bg-zinc-200' : 'bg-zinc-800'
            }`} />
        </div>
        <div className={`flex-1 flex flex-col items-start justify-between p-5 md:p-8 ${isLight ? 'bg-white' : 'bg-[#141416]'}`}>
            <div className="w-full">
                <div className="flex items-center gap-2 mb-3">
                    <div className={`h-2.5 w-16 rounded-full animate-pulse ${isLight ? 'bg-zinc-200' : 'bg-zinc-800'}`} />
                    <span className="w-1 h-1 rounded-full bg-blue-500"></span>
                    <div className={`h-2.5 w-20 rounded-full animate-pulse ${isLight ? 'bg-zinc-200' : 'bg-zinc-800'}`} />
                </div>
                <div className={`h-4 w-full rounded animate-pulse mb-2 ${isLight ? 'bg-zinc-200' : 'bg-zinc-800'}`} />
                <div className={`h-4 w-4/5 rounded animate-pulse mb-2 ${isLight ? 'bg-zinc-200' : 'bg-zinc-800'}`} />
                <div className={`h-4 w-2/3 rounded animate-pulse ${isLight ? 'bg-zinc-200' : 'bg-zinc-800'}`} />
            </div>
            <div className={`w-full pt-4 md:pt-6 border-t flex items-center justify-between mt-auto ${isLight ? 'border-zinc-100' : 'border-white/10'}`}>
                <div className={`h-2.5 w-20 rounded-full animate-pulse ${isLight ? 'bg-zinc-200' : 'bg-zinc-800'}`} />
                <div className={`p-2 md:p-3 rounded-full ${isLight ? 'bg-zinc-100' : 'bg-white/10'}`}>
                    <div className={`w-4 h-4 md:w-5 md:h-5 rounded-full animate-pulse ${isLight ? 'bg-zinc-200' : 'bg-zinc-800'}`} />
                </div>
            </div>
        </div>
    </div>
);

// Blogs whose article page is a hand-built component: the code card must win over a stale database record.
const STATIC_WINS = new Set([
    '/blog/mixed-reality-passthrough-multi-user-vr-training-trade-energy-2026',
]);

const BlogsPage = ({ initialBlogs }) => {
    const { isLight } = useTheme();
    const isExcluded = (post) => {
        const t = (post.title || '').toLowerCase();
        const u = (post.url || '').toLowerCase();
        return (
            t.includes('shopify plus') ||
            t.includes('threekit') ||
            t.includes('sketchfab') ||
            u.includes('shopify') ||
            u.includes('threekit')
        );
    };

    const cleanInitial = (initialBlogs || []).filter(b => !isExcluded(b) && !STATIC_WINS.has(b.url));
    const [searchTerm, setSearchTerm] = useState('');
    const [apiBlogs, setApiBlogs] = useState(cleanInitial);
    const pinLeapFirst = (list) => {
        const cleanList = list.filter(p => !isExcluded(p));
        const leapIdx = cleanList.findIndex(p => p.url === '/blog/leap-2026-wrap-up');
        if (leapIdx > 0) {
            const [leap] = cleanList.splice(leapIdx, 1);
            cleanList.unshift(leap);
        }
        return cleanList;
    };
    const [filteredPosts, setFilteredPosts] = useState(() => {
        if (cleanInitial && cleanInitial.length) {
            const apiUrls = new Set(cleanInitial.map(b => b.url));
            return pinLeapFirst([...cleanInitial, ...staticPosts.filter(p => !apiUrls.has(p.url))].sort((a, b) => new Date(b.date) - new Date(a.date)));
        }
        return staticPosts;
    });
    const [loading, setLoading] = useState(!(cleanInitial && cleanInitial.length));
    const [error, setError] = useState('');

    useEffect(() => {
        if (cleanInitial && cleanInitial.length) return;
        const fetchBlogs = async () => {
            try {
                const { data, status } = await apiCall('/blogs', 'GET');
                if (status === 200 && Array.isArray(data)) {
                    const mapped = data
                        .filter(b => !isExcluded(b) && !STATIC_WINS.has('/blog/' + b.slug))
                        .map(b => ({
                            id: b.id,
                            title: b.title,
                            excerpt: normalizeFoundingYear(b.excerpt),
                            image: b.image,
                            date: b.date,
                            category: b.category,
                            url: '/blog/' + b.slug
                        }));
                    const sorted = mapped.sort((a, b) => new Date(b.date) - new Date(a.date));
                    setApiBlogs(sorted);
                    const apiUrls = new Set(sorted.map(b => b.url));
                    const uniqueStatic = staticPosts.filter(p => !apiUrls.has(p.url));
                    setFilteredPosts(pinLeapFirst([...sorted, ...uniqueStatic].sort((a, b) => new Date(b.date) - new Date(a.date))));
                } else {
                    setError('Failed to load blogs from server');
                }
            } catch (err) {
                console.error('Failed to fetch blogs:', err);
                setError('Failed to load blogs. Please try again later.');
            } finally {
                setLoading(false);
            }
        };
        fetchBlogs();
    }, []);

    const allPosts = (() => {
        const cleanApi = apiBlogs.filter(b => !isExcluded(b));
        const apiUrls = new Set(cleanApi.map(b => b.url));
        const uniqueStatic = staticPosts.filter(p => !isExcluded(p) && !apiUrls.has(p.url));
        return pinLeapFirst([...cleanApi, ...uniqueStatic].sort((a, b) => new Date(b.date) - new Date(a.date)));
    })();

    const [currentPage, setCurrentPage] = useState(1);
    const POSTS_PER_PAGE = 9;

    const handleSearchChange = (e) => {
        const term = e.target.value.toLowerCase();
        setSearchTerm(term);
        setCurrentPage(1);
        const filtered = allPosts.filter(post =>
            post.title.toLowerCase().includes(term) ||
            post.category.toLowerCase().includes(term)
        );
        setFilteredPosts(filtered);
    };

    const totalPages = Math.max(1, Math.ceil(filteredPosts.length / POSTS_PER_PAGE));
    const paginatedPosts = filteredPosts.slice(
        (currentPage - 1) * POSTS_PER_PAGE,
        currentPage * POSTS_PER_PAGE
    );

    const handlePageChange = (page) => {
        if (page < 1 || page > totalPages) return;
        setCurrentPage(page);
        const el = document.getElementById('latest-articles-section');
        if (el) {
            el.scrollIntoView({ behavior: 'smooth' });
        }
    };

    return (
        <div
            data-nav={isLight ? 'light' : 'dark'}
            className={`min-h-screen font-sans transition-colors duration-300 overflow-x-hidden ${
                isLight
                    ? 'bg-[#fbfbfd] text-zinc-900 selection:bg-[#3558D4]/20 selection:text-[#3558D4]'
                    : 'bg-[#0a0a0a] text-white selection:bg-[#3558D4] selection:text-white'
            }`}
        >
            <Header lightHero={isLight} darkHero={!isLight} />

            <section
                id="latest-articles-section"
                data-nav={isLight ? 'light' : 'dark'}
                className={`scroll-mt-24 pt-28 md:pt-36 pb-12 md:pb-24 transition-colors duration-300 ${
                    isLight ? 'bg-[#fbfbfd]' : 'bg-[#0a0a0a]'
                }`}
            >
                <div className="w-full px-6 sm:px-12 md:px-20">
                    <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6 mb-16">
                        <div>
                            <h1 className={`text-3xl md:text-5xl font-bold tracking-tighter uppercase transition-colors duration-300 ${
                                isLight ? 'text-zinc-900' : 'text-white'
                            }`}>
                                Latest Articles
                            </h1>
                            {!loading && filteredPosts.length > 0 && (
                                <p className={`text-xs md:text-sm mt-2 font-medium transition-colors duration-300 ${
                                    isLight ? 'text-zinc-500' : 'text-zinc-400'
                                }`}>
                                    Showing {(currentPage - 1) * POSTS_PER_PAGE + 1}–{Math.min(currentPage * POSTS_PER_PAGE, filteredPosts.length)} of {filteredPosts.length} articles
                                </p>
                            )}
                        </div>

                        {/* SEARCH BAR */}
                        <div className="relative w-full md:w-[450px]">
                            <input
                                type="text"
                                placeholder="Search articles..."
                                value={searchTerm}
                                onChange={handleSearchChange}
                                className={`w-full rounded-full py-4 md:py-5 px-14 focus:outline-none transition-all shadow-sm ${
                                    isLight
                                        ? 'bg-white border border-zinc-200/90 text-zinc-900 placeholder-zinc-400 focus:border-[#4169E1] focus:ring-2 focus:ring-[#4169E1]/20'
                                        : 'bg-white/5 border border-white/10 text-white placeholder-zinc-500 focus:border-[#4169E1] focus:bg-white/10'
                                }`}
                            />
                            <FiSearch className="absolute left-6 top-1/2 -translate-y-1/2 text-[#4169E1] w-5 h-5 md:w-6 md:h-6" />
                        </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-10">
                        {loading ? (
                            [0, 1, 2, 3, 4, 5].map((i) => (
                                <div key={`skeleton-grid-${i}`} className="w-full">
                                    <BlogCardSkeleton isLight={isLight} />
                                </div>
                            ))
                        ) : (
                            paginatedPosts.map((post) => (
                                <div key={post.id} className="w-full">
                                    <BlogCard post={post} isLight={isLight} />
                                </div>
                            ))
                        )}
                    </div>

                    {/* PAGINATION CONTROLS */}
                    {!loading && totalPages > 1 && (
                        <div className="mt-16 flex flex-wrap items-center justify-center gap-2 md:gap-3">
                            <button
                                onClick={() => handlePageChange(currentPage - 1)}
                                disabled={currentPage === 1}
                                className={`px-4 py-2.5 rounded-full text-xs md:text-sm font-semibold border transition-all ${
                                    currentPage === 1
                                        ? isLight
                                            ? 'border-zinc-200 text-zinc-300 cursor-not-allowed bg-zinc-50'
                                            : 'border-white/10 text-zinc-600 cursor-not-allowed bg-transparent'
                                        : isLight
                                            ? 'border-zinc-300 text-zinc-700 hover:border-[#4169E1] hover:text-[#4169E1] hover:bg-[#3558D4]/5 bg-white shadow-sm'
                                            : 'border-white/20 text-white hover:border-[#4169E1] hover:bg-[#3558D4]/10 bg-transparent'
                                }`}
                            >
                                ← Previous
                            </button>

                            <div className="flex items-center gap-1.5 md:gap-2">
                                {Array.from({ length: totalPages }, (_, i) => i + 1).map((pageNum) => {
                                    if (
                                        pageNum === 1 ||
                                        pageNum === totalPages ||
                                        (pageNum >= currentPage - 1 && pageNum <= currentPage + 1)
                                    ) {
                                        return (
                                            <button
                                                key={pageNum}
                                                onClick={() => handlePageChange(pageNum)}
                                                className={`w-9 h-9 md:w-11 md:h-11 rounded-full text-xs md:text-sm font-semibold transition-all ${
                                                    currentPage === pageNum
                                                        ? 'bg-[#3558D4] text-white shadow-lg shadow-[#4169E1]/30'
                                                        : isLight
                                                            ? 'bg-white border border-zinc-200 text-zinc-700 hover:text-black hover:border-zinc-400 shadow-sm'
                                                            : 'bg-white/5 border border-white/10 text-zinc-400 hover:text-white hover:border-white/30'
                                                }`}
                                            >
                                                {pageNum}
                                            </button>
                                        );
                                    } else if (
                                        pageNum === currentPage - 2 ||
                                        pageNum === currentPage + 2
                                    ) {
                                        return (
                                            <span key={pageNum} className={`px-1 text-xs md:text-sm font-bold ${
                                                isLight ? 'text-zinc-400' : 'text-zinc-600'
                                            }`}>
                                                ...
                                            </span>
                                        );
                                    }
                                    return null;
                                })}
                            </div>

                            <button
                                onClick={() => handlePageChange(currentPage + 1)}
                                disabled={currentPage === totalPages}
                                className={`px-4 py-2.5 rounded-full text-xs md:text-sm font-semibold border transition-all ${
                                    currentPage === totalPages
                                        ? isLight
                                            ? 'border-zinc-200 text-zinc-300 cursor-not-allowed bg-zinc-50'
                                            : 'border-white/10 text-zinc-600 cursor-not-allowed bg-transparent'
                                        : isLight
                                            ? 'border-zinc-300 text-zinc-700 hover:border-[#4169E1] hover:text-[#4169E1] hover:bg-[#3558D4]/5 bg-white shadow-sm'
                                            : 'border-white/20 text-white hover:border-[#4169E1] hover:bg-[#3558D4]/10 bg-transparent'
                                }`}
                            >
                                Next →
                            </button>
                        </div>
                    )}

                    {!loading && filteredPosts.length === 0 && (
                        <div className={`text-center py-20 text-xl font-light ${isLight ? 'text-zinc-500' : 'text-zinc-500'}`}>
                            {error ? error : (searchTerm ? `No articles found matching "${searchTerm}"` : 'No articles yet. Check back soon for new content.')}
                        </div>
                    )}
                </div>
            </section>


            <Contact />
            <Footer />
        </div>
    );
};

export default BlogsPage;
