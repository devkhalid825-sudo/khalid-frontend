'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, FreeMode } from 'swiper/modules';
import { apiCall, getImgSrc, toCdnUrl } from '@/utils/api';

import 'swiper/css';
import 'swiper/css/free-mode';

import articleImg1Raw from '../../assets/article-img/A (3) .webp';
import articleImg6Raw from '../../assets/ElipseImages/projects/Artictecture.webp';
import vrHeroRaw from '../../assets/images/1 (1).webp';
import configuratorCardRaw from '../../assets/ElipseImages/personal/leap-hero.webp';
import volvoHeroRaw from '../../assets/ElipseImages/hero/volve-configrator.webp';
import techBgRaw from '../../assets/ElipseImages/blogs/blogs-Ar.webp';
import steeringImgRaw from '../../assets/ElipseImages/projects/Streeing-1.webp';
import vfxImgRaw from '../../assets/About-page/QORDEN.webp';
import ahmedFoodRaw from '../../assets/Ahmed-food/jam&spread/15.webp';
import renderingImgRaw from '../../assets/Ahmed-food/jelly/03.webp';
import kiaRaw from '../../assets/About-page/newkia.webp';
import spatialCommerceRaw from '../../assets/About-page/spatial-commerce.webp';
import highTicketRaw from '../../assets/About-page/high-ticket.webp';
import sharkRaw from '../../assets/About-page/shark.webp';
import marineRaw from '../../assets/About-page/marine.webp';
import timBarthRaw from '../../assets/About-page/tim-barth.webp';
import modernVillaRaw from '../../assets/About-page/Nevegan.webp';
import furnitureRaw from '../../assets/ElipseImages/blogs/alnoor.webp';
import volvoPaintRaw from '../../assets/About-page/volvo-s90-ue5-paint.webp';
import golfCartRaw from '../../assets/About-page/golf-cart.webp';
import bean4Raw from '../../assets/About-page/bean-4.webp';
import beanTrailorRaw from '../../assets/About-page/bean-trailor.webp';
import golf2Raw from '../../assets/About-page/golf-2.webp';
import configuratorCard2Raw from '../../assets/About-page/newkia.webp';
import roohafzaRaw from '../../assets/About-page/roohafza.webp';
import kumarRaw from '../../assets/About-page/kumar-hd.webp';
import configuratorBlogsRaw from '../../assets/About-page/configurator-blogs.webp';
import matterportCardRaw from '../../assets/About-page/nevegan-hd.webp';
import pakStreamingCardRaw from '../../assets/blogs-image/elipsestudio.com.hyperrealestate-20260522-223251.webp';
import headwearCardRaw from '../../assets/web-app-ui/cap.webp';
import mrTrainingCardRaw from '../../assets/blogs-image/elipsestudio.com.hyperrealestate-20260522-223450.jpg';
import luxuryDoorsCardRaw from '../../assets/About-page/modern-villas.webp';
import autoRestomodCardRaw from '../../assets/About-page/newkia.webp';
import gsplatCardRaw from '../../assets/ElipseImages/personal/Digital twins.webp';
import pricingGuideCardRaw from '../../assets/About-page/volvo-s90-ue5-hero.webp';
import studioPhotoCardRaw from '../../assets/About-page/towel.webp';
import paybackCardRaw from '../../assets/About-page/cap-23.webp';
import manufacturerRoiCardRaw from '../../assets/About-page/bean-6-hd.webp';
import dealershipKioskCardRaw from '../../assets/About-page/volvo-ui.webp';
import cpqErpCardRaw from '../../assets/About-page/bean-5.webp';
import cadPrepCardRaw from '../../assets/About-page/technology.webp';
import cadWebgl2027CardRaw from '../../assets/About-page/golf-2.webp';
import tradeShowCardRaw from '../../assets/About-page/aerospace-booth-hero.webp';
import leadGenCardRaw from '../../assets/About-page/volvo-s90-ue5-hero.webp';

const configuratorBlogsImg = getImgSrc(configuratorBlogsRaw);
const kumarImg = getImgSrc(kumarRaw);
const golfCartImg = getImgSrc(golfCartRaw);
const bean4Img = getImgSrc(bean4Raw);
const beanTrailorImg = getImgSrc(beanTrailorRaw);
const golf2Img = getImgSrc(golf2Raw);
const configuratorCard2 = getImgSrc(configuratorCard2Raw);
const roohafzaImg = getImgSrc(roohafzaRaw);
const volvoPaintImg = getImgSrc(volvoPaintRaw);
const modernVilla = getImgSrc(modernVillaRaw);
const furnitureImg = getImgSrc(furnitureRaw);
const articleImg1 = getImgSrc(articleImg1Raw);
const articleImg6 = getImgSrc(articleImg6Raw);
const vrHero = getImgSrc(vrHeroRaw);
const configuratorCard = getImgSrc(configuratorCardRaw);
const volvoHero = getImgSrc(volvoHeroRaw);
const techBg = getImgSrc(techBgRaw);
const steeringImg = getImgSrc(steeringImgRaw);
const vfxImg = getImgSrc(vfxImgRaw);
const ahmedFoodImg = getImgSrc(ahmedFoodRaw);
const renderingImg = getImgSrc(renderingImgRaw);
const kiaImg = getImgSrc(kiaRaw);
const spatialCommerceImg = getImgSrc(spatialCommerceRaw);
const highTicketImg = getImgSrc(highTicketRaw);
const shark = getImgSrc(sharkRaw);
const marineImg = getImgSrc(marineRaw);
const mrTrainingCard = getImgSrc(mrTrainingCardRaw);
const headwearCard = getImgSrc(headwearCardRaw);
const pakStreamingCard = getImgSrc(pakStreamingCardRaw);
const luxuryDoorsCard = getImgSrc(luxuryDoorsCardRaw);
const autoRestomodCard = getImgSrc(autoRestomodCardRaw);
const gsplatCard = getImgSrc(gsplatCardRaw);
const leadGenCard = getImgSrc(leadGenCardRaw);
const pricingGuideCard = getImgSrc(pricingGuideCardRaw);
const studioPhotoCard = getImgSrc(studioPhotoCardRaw);
const cadWebgl2027Card = getImgSrc(cadWebgl2027CardRaw);
const paybackCard = getImgSrc(paybackCardRaw);
const manufacturerRoiCard = getImgSrc(manufacturerRoiCardRaw);
const dealershipKioskCard = getImgSrc(dealershipKioskCardRaw);
const cpqErpCard = getImgSrc(cpqErpCardRaw);
const cadPrepCard = getImgSrc(cadPrepCardRaw);
const tradeShowCard = getImgSrc(tradeShowCardRaw);
const matterportCard = getImgSrc(matterportCardRaw);
const timBarth = getImgSrc(timBarthRaw);

const getImageSrc = (image) => {
  if (!image) return articleImg1;
  let src = image;
  if (typeof src === 'object') src = src.url || src.src || '';
  if (typeof src !== 'string' || !src.trim()) return articleImg1;
  // Always prefer the production CDN for upload images
  const cdn = toCdnUrl(src);
  if (cdn && cdn !== src) return cdn;
  if (src.startsWith('/uploads/') || src.startsWith('/media/')) return `${BACKEND_ORIGIN}${src}`;
  return src;
};

const mapBlogs = (data) =>
  data.map((b) => ({
    id: b.id,
    title: b.title,
    image: b.image,
    date:
      b.date ||
      new Date(b.createdAt)
        .toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })
        .toUpperCase(),
    category: b.category,
    // The home page precomputes readTime and omits `content`.
    readTime:
      b.readTime ||
      Math.max(
        1,
        Math.ceil(
          (b.content || '').replace(/<[^>]*>/g, '').split(/\s+/).filter(Boolean).length / 200
        )
      ) + ' min read',
    url: '/blog/' + b.slug,
  }));

// Blogs whose article page is a hand-built component: the code card must win over a stale database record.
const STATIC_WINS = new Set([
    '/blog/mixed-reality-passthrough-multi-user-vr-training-trade-energy-2026',
]);

const News = ({ initialBlogs = null }) => {
  const [apiBlogs, setApiBlogs] = useState(initialBlogs ? mapBlogs(initialBlogs) : []);

  useEffect(() => {
    // Skip fetch if server already provided data (avoid redundant request).
    if (initialBlogs) return;
    let cancelled = false;
    const fetchBlogs = async () => {
      try {
        const { data, status } = await apiCall('/blogs', 'GET');
        if (!cancelled && status === 200 && Array.isArray(data)) {
          setApiBlogs(mapBlogs(data));
        }
      } catch {
        /* keep initialBlogs as fallback */
      }
    };
    fetchBlogs();
    return () => {
      cancelled = true;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const staticPosts = [
    {
        id: 'static-3d-configurator-cpq-erp-integration',
        title: '3D Configurator CPQ and ERP Integration: How Manufacturers Connect Live Pricing, BOM Rules, and Dealer Quotes (2027)',
        image: cpqErpCard,
        date: 'JANUARY 1, 2027',
        category: '3D Configurators',
        readTime: '8 min read',
        url: '/blog/3d-configurator-cpq-erp-integration',
    },
    {
        id: 'static-3d-configurator-dealerships-trade-shows-web-vs-kiosk',
        title: '3D Configurators for Dealerships and Trade Shows: Web Browser Demo vs Offline Showroom Kiosk (2027)',
        image: dealershipKioskCard,
        date: 'JANUARY 1, 2027',
        category: '3D Configurators',
        readTime: '7 min read',
        url: '/blog/3d-configurator-dealerships-trade-shows-web-vs-kiosk',
    },
    {
        id: 'static-3d-product-configurator-roi-manufacturers-2027',
        title: '3D Product Configurator ROI for Manufacturers in 2027: How to Measure Quote Speed, Conversion Lift, and Return Reduction',
        image: manufacturerRoiCard,
        date: 'DECEMBER 30, 2026',
        category: '3D Configurators',
        readTime: '9 min read',
        url: '/blog/3d-product-configurator-roi-manufacturers-2027',
    },
    {
        id: 'static-cad-to-3d-configurator-prep-guide',
        title: 'CAD to Configurator Prep Guide: How Manufacturers Turn STEP and SolidWorks Files Into Fast 3D Web Builds (2027)',
        image: cadPrepCard,
        date: 'DECEMBER 30, 2026',
        category: 'WebGL Engineering',
        readTime: '8 min read',
        url: '/blog/cad-to-3d-configurator-prep-guide',
    },
    {
        id: 'static-3d-configurator-payback-period-calculator',
        title: '3D Configurator Payback Period: How to Calculate It Before You Build',
        image: paybackCard,
        date: 'DECEMBER 28, 2026',
        category: '3D Configurators',
        readTime: '7 min read',
        url: '/blog/3d-configurator-payback-period-calculator',
    },
    {
        id: 'static-cad-to-webgl-optimization-2027',
        title: 'CAD to WebGL Optimization in 2027: How We Shrink 500MB Industrial Files for Fast Browser Configurators',
        image: cadWebgl2027Card,
        date: 'DECEMBER 16, 2026',
        category: 'WebGL Engineering',
        readTime: '7 min read',
        url: '/blog/cad-to-webgl-optimization-2027',
    },
    {
        id: 'static-interactive-3d-product-visuals-vs-traditional-studio-photography-2027',
        title: "Interactive 3D Product Visuals vs Traditional Studio Shoots: Cost, Variant Scale and WebGL ROI (2027 Buyer's Guide)",
        image: studioPhotoCard,
        date: 'DECEMBER 10, 2026',
        category: '3D Ecommerce',
        readTime: '10 min read',
        url: '/blog/interactive-3d-product-visuals-vs-traditional-studio-photography-2027',
    },
    {
        id: 'static-3d-product-configurator-pricing-webgl-vs-unreal-engine-5-2027',
        title: '3D Product Configurator Pricing in 2027: WebGL vs Unreal Engine 5 Cost, Hosting & ROI Breakdown',
        image: pricingGuideCard,
        date: 'DECEMBER 9, 2026',
        category: '3D Configurators',
        readTime: '9 min read',
        url: '/blog/3d-product-configurator-pricing-webgl-vs-unreal-engine-5-2027',
    },
    {
      id: '3d-trade-show-kiosk-manufacturing-aerospace-offline-builds-vs-cloud-streaming-2027',
      title: '3D Interactive Showrooms and Trade Show Kiosks for Manufacturing and Aerospace Brands: Offline Builds vs Cloud Streaming (2027 Guide)',
      image: tradeShowCard,
      date: 'DECEMBER 8, 2026',
      category: 'Trade Show 3D',
      readTime: '5 min read',
      url: '/blog/3d-trade-show-kiosk-manufacturing-aerospace-offline-builds-vs-cloud-streaming-2027',
    },
    {
      id: '3d-configurator-lead-generation-progressive-scoping-funnels-2027',
      title: '3D Configurator Lead Generation & Progressive Scoping Funnels: Turning Interactive 3D Views Into Booked Calls (2027 Guide)',
      image: leadGenCard,
      date: 'DECEMBER 7, 2026',
      category: '3D Configurators',
      readTime: '12 min read',
      url: '/blog/3d-configurator-lead-generation-progressive-scoping-funnels-2027',
    },
    {
      id: 'gaussian-splatting-vs-3d-modeling-real-estate-construction-site-twins-2027',
      title: 'Gaussian Splatting vs Traditional 3D Modeling for Real Estate and Construction Site Twins (2027 Guide)',
      image: gsplatCard,
      date: 'DECEMBER 4, 2026',
      category: 'Site Twins',
      readTime: '18 min read',
      url: '/blog/gaussian-splatting-vs-3d-modeling-real-estate-construction-site-twins-2027',
    },
    {
      id: 'ue5-webgl-automotive-configurators-dealerships-restomod-2027',
      title: 'Unreal Engine 5 and WebGL Automotive Configurators for Dealerships and Restomod Builders: Paint Shaders, Trim Bundles and Studio Lighting (2027 Guide)',
      image: autoRestomodCard,
      date: 'DECEMBER 3, 2026',
      category: 'Automotive Configurator',
      readTime: '12 min read',
      url: '/blog/ue5-webgl-automotive-configurators-dealerships-restomod-2027',
    },
    {
      id: 'custom-door-millwork-window-3d-configurator-2026',
      title: '3D Configurators for Luxury Doors, Architectural Millwork & Custom Windows: Wood Grain PBR, Hardware & Dealer Quotes',
      image: luxuryDoorsCard,
      date: 'NOVEMBER 30, 2026',
      category: '3D Configurators',
      readTime: '8 min read',
      url: '/blog/custom-door-millwork-window-3d-configurator-2026',
    },
    {
      id: 'cross-platform-vr-architecture-runtime-pak-streaming-quest-3-2026',
      title: 'Cross-Platform VR Architecture & Remote Client Walkthroughs: How Runtime PAK Streaming Solves Standalone Quest 3 Limits',
      image: pakStreamingCard,
      date: 'NOVEMBER 27, 2026',
      category: 'VR & Real Estate',
      readTime: '8 min read',
      url: '/blog/cross-platform-vr-architecture-runtime-pak-streaming-quest-3-2026',
    },
    {
      id: 'custom-headwear-teamwear-3d-configurator-playcanvas-2026',
      title: '3D Configurators for Custom Apparel, Headwear & Teamwear: Embroidery Shaders, Glitter Finishes & Live Pricing',
      image: headwearCard,
      date: 'NOVEMBER 27, 2026',
      category: '3D Configurators',
      readTime: '6 min read',
      url: '/blog/custom-headwear-teamwear-3d-configurator-playcanvas-2026',
    },
    {
      id: 'unreal-engine-virtual-tour-vs-matterport-off-plan-real-estate-2026',
      title: 'Interactive 3D Virtual Tours vs Matterport for Luxury Real Estate & Off-Plan Pre-Sales',
      image: matterportCard,
      date: 'NOVEMBER 26, 2026',
      category: 'Real Estate & ArchViz',
      readTime: '12 min read',
      url: '/blog/unreal-engine-virtual-tour-vs-matterport-off-plan-real-estate-2026',
    },
    {
      id: 'mixed-reality-passthrough-multi-user-vr-training-trade-energy-2026',
      title: 'Mixed Reality Passthrough & Multi-User VR Training for Trade & Energy Workforce Upskilling',
      image: mrTrainingCard,
      date: 'NOVEMBER 25, 2026',
      category: 'VR & MR Training',
      readTime: '15 min read',
      url: '/blog/mixed-reality-passthrough-multi-user-vr-training-trade-energy-2026',
    },
    {
      id: 'industrial-equipment-hardware-3d-configurator-2026',
      title: 'Industrial Equipment & Hardware 3D Configurators: Exploded CAD Views, Technical Specs & Field Sales ROI',
      image: configuratorBlogsImg,
      date: 'NOVEMBER 24, 2026',
      category: 'Industrial 3D Configurators',
      readTime: '14 min read',
      url: '/blog/industrial-equipment-hardware-3d-configurator-2026',
    },
    {
      id: 'boat-yacht-3d-configurator-marine-2026',
      title: 'Interactive 3D Boat, Yacht & Marine Configurators: Hull Finishes, Cabin Layouts & Dealer Quoting',
      image: marineImg,
      date: 'NOVEMBER 23, 2026',
      category: 'Marine 3D Configurators',
      readTime: '12 min read',
      url: '/blog/boat-yacht-3d-configurator-marine-2026',
    },
    {
      id: 'enterprise-3d-configurator-usa-uk-australia-2026',
      title: 'Interactive 3D Configurators for US, UK & Australian Enterprise Brands: WebGL vs Unreal Engine 5 Architecture, Latency & ROI',
      image: volvoPaintImg,
      date: 'NOVEMBER 20, 2026',
      category: 'Enterprise 3D Configurators',
      readTime: '14 min read',
      url: '/blog/enterprise-3d-configurator-usa-uk-australia-2026',
    },
    {
      id: 'campervan-3d-configurator-2026',
      title: '3D Campervan & Overland Interior Configurators: Parametric Layout Builders, Modular Bundles & 3D Asset Scoping',
      image: marineImg,
      date: 'NOVEMBER 19, 2026',
      category: 'Vehicle 3D Configurators',
      readTime: '11 min read',
      url: '/blog/campervan-3d-configurator',
    },
    {
      id: 'unreal-engine-pixel-streaming-vs-standalone-build-2026',
      title: 'Unreal Engine 5 Cloud Pixel Streaming vs Standalone Offline Builds: Choosing the Right Delivery Model for Trade Shows & Enterprise Sales',
      image: bean4Img,
      date: 'NOVEMBER 18, 2026',
      category: 'Unreal Engine 5 Deployment',
      readTime: '13 min read',
      url: '/blog/unreal-engine-pixel-streaming-vs-standalone-build',
    },
    {
      id: '3d-configurator-ip-ownership-saas-tco-2026',
      title: '3D Configurator IP Ownership vs SaaS Licensing: The 2026 CTO Guide to 3-Year Total Cost of Ownership',
      image: configuratorCard2,
      date: 'NOVEMBER 16, 2026',
      category: 'Enterprise 3D Configurators',
      readTime: '12 min read',
      url: '/blog/3d-configurator-ip-ownership-saas-tco',
    },
    {
      id: 'golf-cart-3d-configurator-lsv-2026',
      title: 'Golf Cart & LSV 3D Web Configurators: How Interactive Accessory Builders Drive 40% Higher Dealership Quoting Volume',
      image: golf2Img,
      date: 'NOVEMBER 14, 2026',
      category: 'Powersports 3D Commerce',
      readTime: '14 min read',
      url: '/blog/golf-cart-3d-configurator-lsv',
    },
    {
      id: 'virtual-tours-360-vs-ue5-2026',
      title: 'Interactive 3D Virtual Tours vs 360 Video for Luxury Real Estate: Closing High-Net-Worth Off-Plan Buyers',
      image: kumarImg,
      date: 'NOVEMBER 12, 2026',
      category: 'Real Estate Virtual Tours',
      readTime: '6 min read',
      url: '/blog/interactive-3d-virtual-tours-vs-360-video-luxury-real-estate-2026',
    },
    {
      id: 'anamorphic-billboard-production-2026',
      title: 'Commercial 3D Anamorphic Billboard Production: Engineering Naked-Eye 3D LED Campaigns for Times Square, London Piccadilly & Dubai',
      image: roohafzaImg,
      date: 'NOVEMBER 11, 2026',
      category: '3D Anamorphic & OOH',
      readTime: '15 min read',
      url: '/blog/3d-anamorphic-billboard-production',
    },
    {
      id: 'custom-configurator-vs-saas-2026',
      title: 'Custom 3D Configurator vs SaaS Platform: Why Enterprise Brands Outgrow Turnkey SaaS',
      image: golfCartImg,
      date: 'NOVEMBER 10, 2026',
      category: 'Enterprise 3D Commerce',
      readTime: '14 min read',
      url: '/blog/custom-3d-configurator-vs-saas-platform-enterprise-2026',
    },
    {
      id: 36,
      title: 'Commercial CGI vs Traditional Product Photography: Why High-Growth CPG Brands Cut Production Timelines by 70% with 3D Pipelines',
      image: renderingImg,
      date: 'OCTOBER 29, 2026',
      category: 'Commercial CGI & 3D Packaging',
      readTime: '11 min read',
      url: '/blog/commercial-cgi-vs-traditional-product-photography',
    },
    {
      id: 35,
      title: 'Unreal Engine 5 Pixel Streaming vs WebGL: The Enterprise Decision Framework for Interactive 3D (2026)',
      image: volvoPaintImg,
      date: 'OCTOBER 27, 2026',
      category: '3D Engine Architecture',
      readTime: '12 min read',
      url: '/blog/unreal-engine-5-pixel-streaming-vs-webgl-2026',
    },
    {
      id: 34,
      title: 'Spatial Commerce for High-Ticket B2B & Luxury Retail: The 2026 Conversion and Return-Rate Benchmark Report',
      image: highTicketImg,
      date: 'OCTOBER 26, 2026',
      category: 'Spatial Commerce & B2B',
      readTime: '8 min read',
      url: '/blog/spatial-commerce-b2b-luxury-retail-2026-benchmark',
    },
    {
      id: 33,
      title: 'Real-Time ArchViz & Spatial VR: How Luxury Real Estate Developers Presell Properties 6–12 Months Before Groundbreak',
      image: modernVilla,
      date: 'OCTOBER 22, 2026',
      category: 'Architectural Visualisation',
      readTime: '10 min read',
      url: '/blog/real-time-archviz-vr-luxury-real-estate-presales-2026',
    },
    {
      id: 32,
      title: '3D Product Configurators for Australian E-Commerce Brands (2026 Guide)',
      image: kiaImg,
      date: 'OCTOBER 21, 2026',
      category: '3D Configurators AU',
      readTime: '9 min read',
      url: '/blog/3d-product-configurator-australia-2026',
    },
    {
      id: 31,
      title: 'CAD to WebGL: How Enterprise Brands Convert Heavy Engineering Files into Sub-2MB Interactive 3D Web Experiences (2026 Guide)',
      image: shark,
      date: 'OCTOBER 14, 2026',
      category: 'WebGL Engineering',
      readTime: '8 min read',
      url: '/blog/cad-to-webgl-enterprise-3d-optimization-pipeline-2026',
    },
    {
      id: 30,
      title: 'Automotive 3D Configurators: How Next-Gen Car Visualizers Drive Dealership Foot Traffic and Online Reservations (2026 Benchmark)',
      image: volvoHero,
      date: 'OCTOBER 12, 2026',
      category: 'Automotive 3D',
      readTime: '10 min read',
      url: '/blog/automotive-3d-configurator-dealership-conversion-2026',
    },
    {
      id: 28,
      title: '3D Architectural Visualisation for UK Property Developers: The 2026 Guide',
      image: timBarth,
      date: 'OCTOBER 10, 2026',
      category: 'Architectural Visualisation',
      readTime: '13 min read',
      url: '/blog/3d-architectural-visualisation-uk-property-developers-guide',
    },
    {
      id: 29,
      title: 'AR Product Visualization for Ecommerce Brands: The 2026 Guide',
      image: techBg,
      date: 'OCTOBER 8, 2026',
      category: 'AR & Ecommerce',
      readTime: '11 min read',
      url: '/blog/ar-product-visualization-ecommerce-brands-2026-guide',
    },
    {
      id: 27,
      title: 'Cinematic CGI and Interactive 3D: Why High-Growth Brands Need a Unified Pipeline in 2026',
      image: marineImg,
      date: 'OCTOBER 6, 2026',
      category: 'Commercial 3D Strategy',
      readTime: '12 min read',
      url: '/blog/interactive-3d-vs-cgi-production-pipeline-2026',
    },
    {
      id: 25,
      title: 'Why Your Product Photography Budget Is Going to the Wrong Place in 2026',
      image: renderingImg,
      date: 'OCTOBER 3, 2026',
      category: '3D Product Rendering',
      readTime: '9 min read',
      url: '/blog/why-product-photography-budget-3d-rendering-2026',
    },
    {
      id: 26,
      title: 'Virtual Showrooms vs Physical Retail: The 2026 Financial Case and ROI Benchmarks',
      image: kiaImg,
      date: 'OCTOBER 1, 2026',
      category: 'Enterprise Strategy',
      readTime: '11 min read',
      url: '/blog/virtual-showrooms-vs-physical-retail-2026-roi-guide',
    },
    {
      id: 20,
      title: 'WebGL vs. Unreal Engine 3D Configurator: Which is Better for Your Business?',
      image: volvoHero,
      date: 'SEPTEMBER 19, 2026',
      category: '3D Configurators',
      readTime: '12 min read',
      url: '/blog/webgl-vs-unreal-engine-3d-configurator',
    },
    {
      id: 21,
      title: 'How Brands Are Replacing 150 Photoshoots with a Single 3D Master Model',
      image: ahmedFoodImg,
      date: 'SEPTEMBER 21, 2026',
      category: '3D Animation',
      readTime: '11 min read',
      url: '/blog/3d-animation-services-uk-2026',
    },
    {
      id: 22,
      title: "Can a 3D Web Configurator Load in Under 1.5 Seconds on Mobile? (Here's How We Did It)",
      image: steeringImg,
      date: 'SEPTEMBER 21, 2026',
      category: '3D Configurators',
      readTime: '10 min read',
      url: '/blog/interactive-web-experiences-au-2026',
    },
    {
      id: 23,
      title: 'The Optical Illusion Effect: Why Anamorphic 3D Billboards Stop Crowds in Their Tracks',
      image: vfxImg,
      date: 'SEPTEMBER 21, 2026',
      category: 'Anamorphic Animation',
      readTime: '12 min read',
      url: '/blog/vfx-services-us-2026',
    },
    {
      id: 19,
      title: 'LEAP 2026 Wrap Up: Five Ground Lessons From Riyadh',
      image: configuratorCard,
      date: 'SEPTEMBER 10, 2026',
      category: 'Event & Strategy',
      readTime: '10 min read',
      url: '/blog/leap-2026-wrap-up',
    },
    {
      id: 18,
      title: 'Apparel Configurator for Fashion Brands in 2026: The Complete Guide',
      image: articleImg1,
      date: 'June 09, 2026',
      category: 'Innovation',
      readTime: '14 min read',
      url: '/blog/apparel-configurator-fashion-brands-2026',
    },
    {
      id: 17,
      title: 'What Is Architectural Visualization? A Complete Guide for Property Developers',
      image: articleImg6,
      date: 'June 09, 2026',
      category: 'Real Estate',
      readTime: '9 min read',
      url: '/blog/architectural-visualization-guide',
    },
    {
      id: 15,
      title: 'Trusted VR Services Company for Custom Development in 2026',
      image: vrHero,
      date: 'June 02, 2026',
      category: 'VR/AR',
      readTime: '20 min read',
      url: '/blog/vr-custom-development-2026',
    },
  ];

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

  const filteredApiBlogs = apiBlogs.filter((b) => !isExcluded(b) && !STATIC_WINS.has(b.url));
  const apiUrls = new Set(filteredApiBlogs.map((b) => b.url));
  const mergedApiBlogs = filteredApiBlogs.map((b) => ({ ...b, _key: `api-${b.id}` }));
  const mergedStaticPosts = staticPosts
    .filter((p) => !isExcluded(p) && !apiUrls.has(p.url))
    .map((p) => ({ ...p, _key: `static-${p.id}` }));
  const allPosts = [...mergedStaticPosts, ...mergedApiBlogs];

  // Pick top curated featured blogs without manual duplicate cloning (Swiper loop handles infinite looping natively)
  const featuredLoopPosts = allPosts.slice(0, 8);

  return (
    <section
      id="news"
      className="w-full bg-[#223A9F] py-12 md:py-20 overflow-hidden flex flex-col justify-center relative"
    >
      <div className="w-full relative">
        <div className="home-container flex justify-between items-center gap-2 mb-6 md:mb-10">
          <h2
            className="news-heading text-2xl md:text-4xl lg:text-[44px] font-semibold tracking-[-0.02em] leading-[1.1] !text-white"
            style={{ color: '#ffffff' }}
          >
            Latest News & Blogs
          </h2>
          <Link
            href="/blog"
            className="news-view-all-btn rounded-full text-[11px] md:text-base bg-white text-[#223A9F] font-bold py-1.5 px-4 md:py-2 md:px-8 shadow-sm hover:scale-105 transition flex items-center justify-center whitespace-nowrap flex-shrink-0"
          >
            View All
          </Link>
        </div>

        {/* Bottom padding gives the card shadow room so the slider's
            overflow clip doesn't cut it into a hard line; -mb cancels it. */}
        <div className="home-container slider-focus slider-focus--soft -mb-10">
          <div className="relative slider-edge-fade">
            {/* Left edge blur & fade overlay (subtle edge dissolve) */}
            <div
              className="pointer-events-none absolute left-0 top-0 bottom-10 w-8 sm:w-14 md:w-20 z-20 bg-gradient-to-r from-[#223A9F]/90 via-[#223A9F]/35 to-transparent backdrop-blur-[1.5px]"
              aria-hidden="true"
            />
            {/* Right edge blur & fade overlay (subtle edge dissolve) */}
            <div
              className="pointer-events-none absolute right-0 top-0 bottom-10 w-8 sm:w-14 md:w-20 z-20 bg-gradient-to-l from-[#223A9F]/90 via-[#223A9F]/35 to-transparent backdrop-blur-[1.5px]"
              aria-hidden="true"
            />

            <Swiper
              className="slider-edge-fade"
              modules={[Autoplay, FreeMode]}
          loop={true}
          // One card sits in the centre and gets the focus (see .slider-focus).
          // Set directly: switching it on through `breakpoints` does not apply in loop mode.
          centeredSlides={true}
          slidesPerView="auto"
          spaceBetween={16}
          speed={900}
          autoplay={{
            delay: 3500,
            disableOnInteraction: false,
            pauseOnMouseEnter: true,
          }}
          freeMode={false}
          grabCursor={true}
        >
          {featuredLoopPosts.map((post) => {
            const isExternal = post.url.startsWith('http');
            const CardLink = isExternal ? 'a' : Link;
            const linkProps = isExternal
              ? { href: post.url, target: '_blank', rel: 'noopener noreferrer' }
              : { href: post.url };
            return (
              <SwiperSlide key={post._key} className="pt-3 pb-12 !w-[calc((100%-16px)/2)] sm:!w-[calc((100%-32px)/3)] lg:!w-[calc((100%-48px)/4)]">
                <CardLink
                  {...linkProps}
                  className="group/card flex flex-col h-full rounded-[14px] p-2 md:p-2.5 transition-all duration-300 hover:-translate-y-1"
                  style={{
                    background: 'rgba(255,255,255,0.07)',
                    border: '1px solid rgba(255,255,255,0.12)',
                    boxShadow: '0 12px 32px rgba(0,0,0,0.25)',
                  }}
                >
                  {/* Full image, never cropped: contained on top of a blurred copy that fills the frame */}
                  <div className="relative w-full aspect-[16/10] rounded-[10px] overflow-hidden bg-[#141416]">
                    <img
                      src={getImageSrc(post.image)}
                      alt=""
                      aria-hidden="true"
                      loading="lazy"
                      className="absolute inset-0 w-full h-full object-cover scale-110 blur-xl opacity-70"
                    />
                    <img
                      src={getImageSrc(post.image)}
                      alt={post.title}
                      width="480"
                      height="300"
                      loading="lazy"
                      className="relative w-full h-full object-contain transition-transform duration-700 group-hover/card:scale-[1.03]"
                    />
                  </div>
                  <div className="flex flex-col flex-1 px-1 md:px-1.5 pt-3 pb-1">
                    {post.date && (
                      <p className="text-[10px] md:text-[11px] font-semibold uppercase tracking-[0.1em] mb-1.5" style={{ color: 'rgba(255,255,255,0.6)' }}>
                        {post.date}
                      </p>
                    )}
                    <h3 className="text-[13px] md:text-[15px] font-semibold tracking-[-0.02em] leading-snug line-clamp-2 min-h-[2.75em]" style={{ color: '#ffffff' }}>
                      {post.title}
                    </h3>
                    <div className="mt-3 flex items-center justify-between text-[12px] md:text-[13px] font-medium" style={{ color: 'rgba(255,255,255,0.85)' }}>
                      <span>Read Article</span>
                      <span
                        className="news-card-arrow w-7 h-7 md:w-8 md:h-8 rounded-full flex items-center justify-center transition-all duration-300"
                      >
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="w-3.5 h-3.5">
                          <line x1="7" y1="17" x2="17" y2="7"></line>
                          <polyline points="7 7 17 7 17 17"></polyline>
                        </svg>
                      </span>
                    </div>
                  </div>
                </CardLink>
              </SwiperSlide>
            );
          })}
            </Swiper>
          </div>
        </div>
      </div>
    </section>
  );
};

export default News;
