'use client';

import React, { useState, useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import Link from 'next/link';
import { useRouter, usePathname } from 'next/navigation';
import logoRaw from '@/assets/images/khalid.png';
import iconWhiteRaw from '@/assets/images/elipse-icon-white.png';
import iconBlackRaw from '@/assets/images/elipse-icon-black.png';
import { getImgSrc } from '@/utils/api';
import ThemeToggle from '@/components/ui/ThemeToggle';
import { useTheme } from '@/components/providers/ThemeProvider';

const logo = getImgSrc(logoRaw);
const iconWhite = getImgSrc(iconWhiteRaw);
const iconBlack = getImgSrc(iconBlackRaw);

const LOCATIONS = [
  { name: 'Global', href: '/' },
  { name: 'United Kingdom', href: '/uk/services' },
  { name: 'Australia', href: '/au/services' },
  { name: 'United States', href: '/us/services' },
];

const HARDCODED_BLOG_SLUGS = new Set([
  'virtual-showrooms-vs-physical-retail-2026-roi-guide',
  'leap-2026',
  'leap-2026-wrap-up',
  'leap-2026-wrap-up-bilal-lania',
  'webgl-vs-unreal-engine-3d-configurator',
  'web-based-configurator',
  'immersive-ar-marketing',
  'industrial-animation',
  'automotive-configurator',
  'vr-reshaping-world',
  'immersive-experience-design',
  'immersive-tech-2026',
  'animated-videos-engagement',
  'furniture-configurator-2026',
  'educational-animation-2026',
  'vr-custom-development-2026',
  '3d-real-time-configurators-real-estate-dubai',
  'architectural-visualization-guide',
  'apparel-configurator-fashion-brands-2026',
  'why-product-photography-budget-3d-rendering-2026',
  '3d-animation-services-uk-2026',
  'interactive-web-experiences-au-2026',
  'vfx-services-us-2026',
  'interactive-3d-vs-cgi-production-pipeline-2026',
  '3d-architectural-visualisation-uk-property-developers-guide',
  'ar-product-visualization-ecommerce-brands-2026-guide',
  'what-happens-to-cad-file-when-you-hire-3d-animation-studio',
  'real-cost-bad-vr-training-simulations-2026',
]);

const Header = ({ isBelowVideoMobile = false, darkHero = false, lightHero = false, hideThemeToggle = false, homeScroll = false }) => {
  const router = useRouter();
  const pathname = usePathname();
  const isBlogArticle = Boolean(pathname && pathname.startsWith('/blog/') && pathname !== '/blog');
  const isHardcodedArticleRoute = isBlogArticle || React.useMemo(() => {
    if (!pathname || !pathname.startsWith('/blog/')) return false;
    const slug = pathname.replace('/blog/', '').replace(/\/$/, '');
    return HARDCODED_BLOG_SLUGS.has(slug);
  }, [pathname]);

  const shouldHideThemeToggle = hideThemeToggle || isHardcodedArticleRoute;
  const { isLight } = useTheme();
  const isPageLightHero = (pathname === '/portfolio' || pathname === '/blog') ? isLight : (lightHero || isBlogArticle);
  const [mounted, setMounted] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  // lightHero=true means this page has a light background hero — treat it as light from the start
  const [isLightSection, setIsLightSection] = useState(isPageLightHero);
  const [hasDarkHero, setHasDarkHero] = useState(isBlogArticle ? false : ((pathname === '/portfolio' || pathname === '/blog') ? !isLight : darkHero));
  // isLightMode: true if global theme is light, OR if page is a light blog article / light hero, OR over a light section on pages without a permanent dark hero
  const isLightMode = isBlogArticle
    ? true
    : isLight
      ? true
      : isPageLightHero
        ? true
        : (!hasDarkHero && isLightSection);
  const [locationOpen, setLocationOpen] = useState(false);
  const [mobileLocationOpen, setMobileLocationOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [showBrandIcon, setShowBrandIcon] = useState(false);
  const [enterAnim, setEnterAnim] = useState(false);
  const [exitAnim, setExitAnim] = useState(false);
  const headerRef = useRef(null);
  const locationRef = useRef(null);
  const showBrandIconRef = useRef(showBrandIcon);
  const animTimerRef = useRef(null);

  useEffect(() => {
    setMounted(true);
    if (pathname === '/portfolio' || pathname === '/blog') {
      setHasDarkHero(!isLight);
    } else if (isBlogArticle || isPageLightHero) {
      setHasDarkHero(false);
    } else if (darkHero) {
      setHasDarkHero(true);
    } else {
      // Only a dark section at the very top of the page counts as a dark hero.
      // (.keep-dark-hero is also used by mid-page blocks like ScopingBanner, which
      // must not turn the header white over a light hero.) Always re-evaluate on
      // navigation so a dark hero from the previous page does not carry over.
      const heroEls = document.querySelectorAll('.keep-dark-hero, .portfolio-hero-section, .case-studies-hero-section, .blogs-hero-section');
      const hasTopDarkHero = Array.from(heroEls).some((el) => {
        if (el.classList.contains('scoping-banner')) return false;
        const top = el.getBoundingClientRect().top + window.scrollY;
        return top < 200;
      });
      setHasDarkHero(hasTopDarkHero);
    }
  }, [pathname, darkHero, isBlogArticle, isPageLightHero, isLight]);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        setIsMenuOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  useEffect(() => {
    // Attach: play slide/fade-in when the header re-attaches (becomes fixed)
    if (showBrandIcon && !showBrandIconRef.current) {
      window.clearTimeout(animTimerRef.current);
      setExitAnim(false);
      setEnterAnim(true);
      animTimerRef.current = window.setTimeout(() => setEnterAnim(false), 500);
    }
    // Detach: play slide/fade-out first, then swap back to absolute/transparent
    else if (!showBrandIcon && showBrandIconRef.current) {
      setEnterAnim(false);
      setExitAnim(true);
      window.clearTimeout(animTimerRef.current);
      animTimerRef.current = window.setTimeout(() => setExitAnim(false), 480);
    }
    showBrandIconRef.current = showBrandIcon;
    return () => {
      window.clearTimeout(animTimerRef.current);
    };
  }, [showBrandIcon]);

  useEffect(() => {
    const handleScroll = () => {
      const isHomePage = pathname === '/' || homeScroll;
      setIsScrolled(window.scrollY > 20);

      // On interior pages like /portfolio, keep full "ELIPSE" logo always visible; do not swap to compact icon
      if (!isHomePage) {
        if (showBrandIconRef.current) {
          setShowBrandIcon(false);
        }
        return;
      }

      // Home page: Attach/detach with hysteresis so tiny scroll jitter around the
      // boundary cannot re-trigger the enter/exit animations repeatedly.
      const latestWorkEl = document.getElementById('latest-work');
      let shouldAttach = false;
      let shouldDetach = false;

      if (latestWorkEl) {
        const rect = latestWorkEl.getBoundingClientRect();
        shouldAttach = rect.top <= 120;
        shouldDetach = rect.top > 240;
      } else {
        // Fallback for pages that do not have a #latest-work section
        const desktopHero = document.getElementById('hero');
        const mobileHero = document.getElementById('hero-mobile');
        let heroEl = null;

        if (window.innerWidth >= 768 && desktopHero && desktopHero.offsetHeight > 0) {
          heroEl = desktopHero;
        } else if (mobileHero && mobileHero.offsetHeight > 0) {
          heroEl = mobileHero;
        } else {
          heroEl = desktopHero || mobileHero || document.querySelector('section');
        }

        if (heroEl && heroEl.offsetHeight > 0) {
          const rect = heroEl.getBoundingClientRect();
          shouldAttach = rect.bottom <= 80;
          shouldDetach = rect.bottom > 240;
        } else {
          shouldAttach = window.scrollY > 350;
          shouldDetach = window.scrollY < 200;
        }
      }

      const currentlyAttached = showBrandIconRef.current;
      if (shouldAttach && !currentlyAttached) {
        setShowBrandIcon(true);
      } else if (shouldDetach && currentlyAttached) {
        setShowBrandIcon(false);
      }
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleScroll);
    };
  }, []);

  useEffect(() => {
    if (!locationOpen) return;
    const handleClickOutside = (e) => {
      if (locationRef.current && !locationRef.current.contains(e.target)) {
        setLocationOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [locationOpen]);

  useEffect(() => {
    if (!isPageLightHero && !isLight) {
      setIsLightSection(false);
    }

    const sections = document.querySelectorAll('[data-nav]');
    if (!sections.length) {
      if (isPageLightHero) setIsLightSection(true);
      return;
    }

    // Set initial state from the first visible section (covers pages that start light)
    const firstSection = sections[0];
    if (firstSection) {
      const rect = firstSection.getBoundingClientRect();
      if (rect.top < window.innerHeight && rect.bottom > 0) {
        setIsLightSection(firstSection.getAttribute('data-nav') === 'light');
      }
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const bg = entry.target.getAttribute('data-nav');
            setIsLightSection(bg === 'light');
          }
        });
      },
      { rootMargin: '-80px 0px 0px 0px', threshold: 0 }
    );

    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, [pathname, isPageLightHero, isLight]);

  useEffect(() => {
    document.body.style.overflow = isMenuOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [isMenuOpen]);

  const toggleMenu = () => {
    setIsMenuOpen((prev) => !prev);
  };

  const hamburgerPath = isMenuOpen ? 'M6 6l12 12M6 18L18 6' : 'M12 5v14M5 12h14';

  const menuItems = [
    { name: 'Home', href: '/' },
    { name: 'About Us', href: '/about' },
    { name: 'Capabilities', href: '/capabilities' },
    { name: 'Services', href: '/services', hasSubmenu: true },
    { name: 'Work', href: '/portfolio' },
    { name: 'Industries', href: '/industries' },
    // { name: 'Clients', href: '/clients' }, // hidden from menu for now
    { name: 'Blogs', href: '/blog' },
    { name: 'Contact', href: '/contact' },
  ];

  // Three enterprise pillars
  const serviceSubItems = [
    { name: 'Interactive 3D Web & Product Configurators', href: '/services/3d-product-configurators' },
    { name: 'Real-Time ArchViz & Spatial VR/AR', href: '/services/architectural-visualization' },
    { name: 'Cinematic 3D Product & Commercial Visuals', href: '/services/3d-product-visualization' },
  ];

  // On interior pages, attach when scrolled; on homepage, attach when showBrandIcon is active
  const isAttached = (pathname === '/' || homeScroll) ?(showBrandIcon || exitAnim) : isScrolled;
  const isEffectiveLight = isMenuOpen ? false : ((hasDarkHero && !isAttached) ? false : isLightMode);

  const headerBgClass = isMenuOpen
    ? 'bg-black text-white header-menu-open'
    : isAttached
      ? isLightMode
        ? 'header-scrolled bg-white/95 backdrop-blur-xl text-black shadow-sm border-b border-black/5'
        : 'header-scrolled bg-black/90 backdrop-blur-xl text-white shadow-xl shadow-black/40 border-b border-white/10'
      : isEffectiveLight
        ? 'bg-transparent text-black'
        : 'bg-transparent text-white';

  const positionClass = isMenuOpen
    ? 'fixed top-0 left-0 w-full'
    : isAttached
      ? 'fixed top-0 left-0 w-full'
      : 'absolute top-0 left-0 w-full';

  const headerHeightClass = 'h-[60px] sm:h-[68px] md:h-20';
  const headerPaddingClass = 'px-[15px] sm:px-8 md:px-12';
  const logoSizeClass = 'h-7 sm:h-8 md:h-9 lg:h-11';

  return (
    <>
      <header
        className={`${positionClass} ${headerHeightClass} ${headerPaddingClass} ${headerBgClass} ${enterAnim && !isMenuOpen ? 'header-enter' : ''} ${exitAnim && !isMenuOpen ? 'header-exit' : ''} z-50 transition-colors duration-200 ease-in-out flex items-center`}
      >
        <nav
          ref={headerRef}
          className="w-full flex items-center"
        >
          <div className="w-full flex justify-between items-center relative z-50">
<Link
            href="/"
            className="cursor-pointer relative z-50 flex items-center justify-center shrink-0 self-center"
            onClick={() => setIsMenuOpen(false)}
            aria-label="Elipse Studio Home"
          >
            {/* Stacked logo slot: full logo and compact icon crossfade in place */}
            <div className={`grid ${showBrandIcon && !isMenuOpen ? 'place-items-start' : 'place-items-center'}`}>
              {/* Full Logo: Pure solid black in light mode, pure solid white in dark mode */}
              <img
                src={logo}
                alt="Elipse Studio"
                width="230"
                height="105"
                style={{
                  filter: isEffectiveLight && !isMenuOpen ? 'brightness(0)' : 'none',
                }}
                className={`${logoSizeClass} w-auto object-contain col-start-1 row-start-1 header-main-logo site-logo transition-transform duration-300 hover:scale-105 ${
                  showBrandIcon && !isMenuOpen ? 'opacity-0 pointer-events-none' : 'opacity-100'
                }`}
              />

              {/* Compact Brand Icon: Already has correct color (iconBlack or iconWhite); NEVER invert */}
              <img
                src={isEffectiveLight && !isMenuOpen ? iconBlack : iconWhite}
                alt="Elipse Studio Icon"
                width="48"
                height="48"
                className={`h-7 sm:h-8 md:h-9 lg:h-10 w-auto object-contain col-start-1 row-start-1 header-brand-icon transition-transform duration-300 hover:scale-110 ${
                  showBrandIcon && !isMenuOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'
                }`}
              />
            </div>
          </Link>

            <div className="flex items-center gap-2 sm:gap-4 relative z-50 shrink-0 self-center">
              <div className="hidden" ref={locationRef}>
                <button
                  onClick={() => setLocationOpen((prev) => !prev)}
                  className={`px-4 h-8 sm:h-8.5 flex items-center justify-center gap-1.5 border ${
                    isEffectiveLight
                      ? 'border-black/20 hover:border-[#4169E1] text-black hover:text-[#4169E1]'
                      : 'border-white/20 hover:border-[#4169E1] text-white hover:text-[#4169E1]'
                  } bg-transparent rounded-full text-[11px] font-bold uppercase tracking-wider transition-all duration-300 backdrop-blur-md`}
                  aria-haspopup="true"
                  aria-expanded={locationOpen}
                >
                  Location
                  <span className={`text-[10px] transition-transform duration-200 ${locationOpen ? 'rotate-180' : ''}`}>▾</span>
                </button>
                {locationOpen && (
                  <div className="absolute top-full right-0 mt-2 w-56 rounded-2xl border border-white/10 bg-black/70 backdrop-blur-xl overflow-hidden">
                    {LOCATIONS.map((loc) => (
                      <Link
                        key={loc.href}
                        href={loc.href}
                        onClick={() => setLocationOpen(false)}
                        className="block px-5 py-3.5 text-sm font-semibold text-white/90 hover:bg-white/10 hover:text-[#4169E1] transition-colors"
                      >
                        {loc.name}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
              <button
                data-track-id="header-contact-us"
                data-track-destination="/contact"
                onClick={() => {
                  setIsMenuOpen(false);
                  router.push('/contact');
                }}
                className="site-header-contact-btn hidden md:flex px-6 sm:px-7 h-10 sm:h-11 items-center justify-center bg-[#3558D4] hover:bg-[#2A48B8] text-white rounded-full text-xs sm:text-[13px] font-semibold tracking-wider transition-all duration-300 shadow-[0_2px_15px_rgba(65,105,225,0.35)] hover:shadow-[0_4px_22px_rgba(65,105,225,0.55)] hover:scale-105 cursor-pointer border-none"
              >
                <span className="lets-talk-label">Let&apos;s Talk<span className="lets-talk-arrow" aria-hidden="true">→</span></span>
              </button>
              {!shouldHideThemeToggle && <ThemeToggle isLightMode={isEffectiveLight} />}
              <button
                onClick={toggleMenu}
                className={`focus:outline-none hover:scale-110 active:scale-95 p-1 flex items-center justify-center rounded-full transition-transform ${
                  isEffectiveLight && !isMenuOpen ? 'text-black' : 'text-white'
                }`}
                aria-label={isMenuOpen ? 'Close menu' : 'Open menu'}
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-6 w-6 sm:h-7 sm:w-7 md:h-8 md:w-8 text-current"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                >
                  <path d={hamburgerPath} className="transition-all duration-300" />
                </svg>
              </button>
            </div>
          </div>
        </nav>
      </header>

      {/* Full-Screen Portal Drawer (rendered directly on document.body to bypass all section clipping/transforms) */}
      {mounted &&
        createPortal(
          <div
            className={`site-header-drawer fixed inset-0 bg-[#050505]/98 backdrop-blur-2xl transition-all duration-300 ease-out z-[99999] flex flex-col ${
              isMenuOpen ? 'opacity-100 visible pointer-events-auto' : 'opacity-0 invisible pointer-events-none'
            }`}
            role="dialog"
            aria-modal="true"
            aria-label="Site Navigation Menu"
          >
            {/* Top Bar inside Drawer (Matches Header position and height perfectly) */}
            <div className={`w-full ${headerHeightClass} ${headerPaddingClass} flex items-center justify-between shrink-0 relative z-50`}>
              <Link
                href="/"
                className="cursor-pointer relative z-50 flex items-center justify-center shrink-0 self-center"
                onClick={() => setIsMenuOpen(false)}
                aria-label="Elipse Studio Home"
              >
                <img
                  src={logo}
                  alt="Elipse Studio"
                  width="230"
                  height="105"
                  className={`${logoSizeClass} w-auto object-contain drawer-main-logo transition-transform duration-300 hover:scale-105`}
                  style={{ filter: isLight ? 'brightness(0)' : 'none' }}
                />
              </Link>

              <div className="flex items-center gap-2 sm:gap-4 relative z-50 shrink-0 self-center">
                <button
                  data-track-id="header-contact-us" data-track-destination="/contact" onClick={() => {
                    setIsMenuOpen(false);
                    router.push('/contact');
                  }}
                  className="hidden md:flex px-6 sm:px-7 h-10 sm:h-11 items-center justify-center border border-white/30 hover:border-white text-white hover:bg-white/10 hover:shadow-[0_0_20px_rgba(255,255,255,0.15)] bg-transparent rounded-full text-xs sm:text-[13px] font-semibold tracking-wider transition-all duration-300 backdrop-blur-md cursor-pointer"
                >
                  Let&apos;s Talk
                </button>
                {/* The drawer turns white in light mode; globals.css ("Mobile Drawer in Day Mode") then styles this toggle dark-on-light. */}
                {!shouldHideThemeToggle && (
                  <ThemeToggle className={isLight ? '' : '!text-white !border-white/20 !bg-white/5'} />
                )}
                <button
                  onClick={() => setIsMenuOpen(false)}
                  className="focus:outline-none hover:scale-110 active:scale-95 p-1 flex items-center justify-center rounded-full transition-transform text-white cursor-pointer"
                  aria-label="Close menu"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-6 w-6 sm:h-7 sm:w-7 md:h-8 md:w-8 text-white"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                  >
                    <path d="M6 6l12 12M6 18L18 6" className="transition-all duration-300" />
                  </svg>
                </button>
              </div>
            </div>

            {/* Navigation Content — fits all 8 items in one screen on mobile & laptop with zero scrolling */}
            <div className="relative z-10 flex-1 min-h-0 w-full max-w-7xl mx-auto px-5 sm:px-10 md:px-16 lg:px-20 flex items-center overflow-y-auto overscroll-contain">
              <div className="w-full py-2 sm:py-4 grid grid-cols-1 md:grid-cols-[minmax(0,auto)_minmax(0,1fr)] md:gap-x-14 lg:gap-x-24 items-center">
                <ul
                  className="flex flex-col w-full md:w-auto"
                  style={{ gap: 'clamp(0.35rem, 1.35dvh, 0.85rem)' }}
                >
                  {menuItems.map((item, index) => (
                    <li key={index} className="group">
                      {item.hasSubmenu ? (
                        <>
                          <button
                            onClick={() => setServicesOpen(!servicesOpen)}
                            style={{ fontSize: 'clamp(1.35rem, min(4.1dvh, 6.5vw), 2.85rem)', lineHeight: 1.12 }}
                            className="text-white font-bold hover:text-[#4169E1] transition-colors duration-300 relative inline-flex items-center gap-2 font-sans bg-transparent border-none outline-none focus:outline-none cursor-pointer text-left whitespace-nowrap py-0.5"
                          >
                            <span>{item.name}</span>
                            <svg
                              className="w-4 h-4 md:w-5 md:h-5 text-[#4169E1] transition-transform duration-300 select-none flex-shrink-0"
                              style={{ transform: servicesOpen ? 'rotate(180deg)' : 'rotate(0deg)' }}
                              viewBox="0 0 24 24"
                              fill="none"
                              stroke="currentColor"
                              strokeWidth="2.5"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              aria-hidden="true"
                            >
                              <polyline points="6 9 12 15 18 9" />
                            </svg>
                          </button>
                          {/* Mobile-only inline accordion submenu */}
                          <div
                            className={`md:hidden overflow-hidden transition-all duration-300 ${
                              servicesOpen ? 'max-h-[30dvh] opacity-100 mt-1.5' : 'max-h-0 opacity-0'
                            }`}
                          >
                            <div className="pl-3 border-l-2 border-[#4169E1]/40 space-y-1 max-h-[28dvh] overflow-y-auto pr-2 scrollbar-thin [&::-webkit-scrollbar]:w-1 [&::-webkit-scrollbar-thumb]:bg-[#3558D4] [&::-webkit-scrollbar-thumb]:rounded-full [&::-webkit-scrollbar-track]:bg-transparent">
                              {serviceSubItems.map((sub, i) => (
                                <Link
                                  key={i}
                                  href={sub.href}
                                  onClick={() => {
                                    setIsMenuOpen(false);
                                    setServicesOpen(false);
                                  }}
                                  className="block text-white/80 text-xs sm:text-sm font-medium hover:text-[#4169E1] transition-colors duration-200 py-0.5"
                                >
                                  {sub.name}
                                </Link>
                              ))}
                            </div>
                          </div>
                        </>
                      ) : (item.name === 'Contact' || item.name === 'Contact Us') ? (
                        <Link
                          href={item.href}
                          onClick={() => setIsMenuOpen(false)}
                          style={{ fontSize: 'clamp(0.95rem, min(2.4dvh, 4.2vw), 1.35rem)' }}
                          className="inline-flex items-center justify-center px-6 md:px-7 py-2 sm:py-2.5 rounded-full bg-[#3558D4] hover:bg-[#2A48B8] text-white font-bold transition-all duration-300 shadow-[0_4px_25px_rgba(65,105,225,0.45)] hover:shadow-[0_4px_30px_rgba(65,105,225,0.7)] hover:scale-105 mt-1.5 sm:mt-2 gap-2 whitespace-nowrap"
                        >
                          <span>Contact Us</span>
                          <span className="text-sm md:text-base">→</span>
                        </Link>
                      ) : (
                        <Link
                          href={item.href}
                          onClick={() => setIsMenuOpen(false)}
                          style={{ fontSize: 'clamp(1.35rem, min(4.1dvh, 6.5vw), 2.85rem)', lineHeight: 1.12 }}
                          className="text-white font-bold hover:text-[#4169E1] transition-colors duration-300 relative inline-block font-sans whitespace-nowrap py-0.5"
                        >
                          {item.name}
                        </Link>
                      )}
                    </li>
                  ))}
                </ul>

                {/* Desktop & Laptop Services Side Panel (prevents vertical push/scroll) */}
                <div
                  className={`hidden md:block transition-all duration-300 border-l border-white/15 pl-8 lg:pl-12 ${
                    servicesOpen
                      ? 'opacity-100 translate-x-0 pointer-events-auto'
                      : 'opacity-0 -translate-x-3 pointer-events-none select-none'
                  }`}
                  aria-hidden={!servicesOpen}
                >
                  <p className="text-xs font-sans uppercase tracking-[0.2em] text-[#4169E1] font-semibold mb-4">
                    Our Services
                  </p>
                  <ul className="flex flex-col space-y-3">
                    {serviceSubItems.map((sub, i) => (
                      <li key={i}>
                        <Link
                          href={sub.href}
                          tabIndex={servicesOpen ? 0 : -1}
                          onClick={() => {
                            setIsMenuOpen(false);
                            setServicesOpen(false);
                          }}
                          className="inline-block font-sans text-white/85 text-base lg:text-xl font-semibold hover:text-[#4169E1] transition-colors duration-200 py-0.5"
                        >
                          {sub.name}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>,
          document.body
        )}
    </>
  );
};

export default Header;
