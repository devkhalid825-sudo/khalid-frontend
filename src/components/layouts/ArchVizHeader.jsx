'use client';

import React, { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import logoRaw from '@/assets/images/khalid.png';
import { getImgSrc } from '@/utils/api';
import ThemeToggle from '@/components/ui/ThemeToggle';

const logo = getImgSrc(logoRaw);

const LOCATIONS = [
  { name: 'Global', href: '/' },
  { name: 'United Kingdom', href: '/uk/services' },
  { name: 'Australia', href: '/au/services' },
  { name: 'United States', href: '/us/services' },
];

const ARCHVIZ_NAV_LINKS_BASE = [
  { id: 'services', label: 'Services' },
  { id: 'archviz-gallery', label: 'Real Estate Portfolio' },
  { id: 'why-us', label: 'Why Us' },
  { id: 'pipeline', label: 'Pipeline' },
  { id: 'scope-estimator', label: 'Scope Estimator' },
  { id: 'testimonials', label: 'Testimonials' },
];

const ArchVizHeader = ({ portfolioLabel = 'Real Estate Portfolio' }) => {
  const ARCHVIZ_NAV_LINKS = ARCHVIZ_NAV_LINKS_BASE.map((l) => (l.id === 'archviz-gallery' ? { ...l, label: portfolioLabel } : l));
  const router = useRouter();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [isLightSection, setIsLightSection] = useState(false);
  const [locationOpen, setLocationOpen] = useState(false);
  const [mobileLocationOpen, setMobileLocationOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('');
  const headerRef = useRef(null);
  const locationRef = useRef(null);

  const scrollToSection = (e, id) => {
    e.preventDefault();
    setActiveSection(id);
    const targetId = id === 'why-us' ? 'comparison' : id === 'scope-estimator' ? 'contact' : id;
    const el = document.getElementById(targetId);
    if (el) {
      const yOffset = -90;
      const y = el.getBoundingClientRect().top + window.pageYOffset + yOffset;
      window.scrollTo({ top: y, behavior: 'smooth' });
    }
  };

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);

      const scrollY = window.scrollY + 180;
      const sectionMapping = [
        { id: 'contact', navId: 'scope-estimator' },
        { id: 'testimonials', navId: 'testimonials' },
        { id: 'pipeline', navId: 'pipeline' },
        { id: 'services', navId: 'services' },
        { id: 'archviz-gallery', navId: 'archviz-gallery' },
        { id: 'comparison', navId: 'why-us' },
      ];

      for (const section of sectionMapping) {
        const el = document.getElementById(section.id);
        if (el && el.offsetTop <= scrollY) {
          setActiveSection(section.navId);
          break;
        }
      }
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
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
    const sections = document.querySelectorAll('[data-nav]');
    if (!sections.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const bg = entry.target.getAttribute('data-nav');
            setIsLightSection(bg === 'light');
          }
        });
      },
      { rootMargin: '-80px 0px 0px 0px' }
    );

    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    document.body.style.overflow = isMenuOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [isMenuOpen]);

  const toggleMenu = () => {
    setIsMenuOpen((prev) => !prev);
  };

  const hamburgerPath = isMenuOpen ? 'M6 6l12 12M6 18L18 6' : 'M4 8h16M4 16h16';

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

  const serviceSubItems = [
    { name: 'Interactive 3D Web & Product Configurators', href: '/services/3d-product-configurators' },
    { name: 'Real-Time ArchViz & Spatial VR/AR', href: '/services/architectural-visualization' },
    { name: 'Cinematic 3D Product & Commercial Visuals', href: '/services/3d-product-visualization' },
  ];

  const headerBgClass = isMenuOpen
    ? 'bg-black'
    : isScrolled
      ? isLightSection
        ? 'bg-white/40 lg:backdrop-blur-xl'
        : 'bg-black/40 lg:backdrop-blur-xl'
      : 'bg-transparent';

  const headerPaddingClass = 'px-7 sm:px-6 md:px-8 pt-6 pb-3 sm:py-3.5 md:py-4';
  const logoSizeClass = 'h-6 sm:h-8 md:h-10 lg:h-12';

  return (
    <header className={`fixed top-0 left-0 w-full ${headerPaddingClass} ${headerBgClass} z-50 transition-all duration-300 flex items-center`}>
      <nav
        ref={headerRef}
        className="w-full flex items-center"
      >
        <div className="w-full flex justify-between items-center relative z-50">
          {/* Logo */}
          <Link
            href="/"
            className="cursor-pointer relative z-50 flex items-center justify-center shrink-0 self-center"
            onClick={() => setIsMenuOpen(false)}
          >
            <img
              src={logo}
              alt="Elipse Studio"
              width="230"
              height="105"
              className={`${logoSizeClass} w-auto object-contain transition-transform duration-300 hover:scale-105 block self-center site-logo ${isLightSection ? 'invert' : ''
                }`}
            />
          </Link>

          {/* In-Page Navigation Links for Architectural Visualization */}
          <div className="hidden lg:flex items-center gap-6 xl:gap-8 mx-auto my-auto">
            {ARCHVIZ_NAV_LINKS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={(e) => scrollToSection(e, item.id)}
                  className={`text-xs xl:text-[13px] font-medium tracking-wide uppercase transition-colors duration-200 cursor-pointer ${isActive ? 'text-[#8ca8ff] font-semibold' : isLightSection ? 'text-zinc-700 hover:text-black' : 'text-zinc-300 hover:text-white'
                    }`}
                >
                  {item.label}
                </a>
              );
            })}
          </div>

          {/* Right actions: Contact & Hamburger menu */}
          <div className="flex items-center gap-3 sm:gap-5 relative z-50 shrink-0 self-center">
            <button
              data-track-destination="/contact" onClick={() => {
                setIsMenuOpen(false);
                router.push('/contact');
              }}
              className={`hidden md:flex px-6 sm:px-7 h-10 sm:h-11 items-center justify-center border ${isLightSection
                ? 'border-black/20 hover:border-[#4169E1] text-black hover:text-[#4169E1]'
                : 'border-white/20 hover:border-[#4169E1] text-white hover:text-[#4169E1]'
                } bg-transparent rounded-full text-xs sm:text-[13px] font-bold uppercase tracking-widest hover:shadow-[0_0_20px_rgba(65,105,225,0.3)] transition-all duration-300 backdrop-blur-md`}
            >
              Contact
            </button>
            <ThemeToggle isLightMode={isLightSection} />
            <button
              onClick={toggleMenu}
              className={`focus:outline-none hover:scale-110 active:scale-95 p-1.5 flex items-center justify-center rounded-full transition-transform ${isLightSection ? 'text-black' : 'text-white'
                }`}
              aria-label={isMenuOpen ? 'Close menu' : 'Open menu'}
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-7 w-7 sm:h-8 sm:w-8"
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

        {/* Full screen menu drawer */}
        <div
          className={`fixed inset-0 bg-black transition-all duration-500 ease-in-out z-40 overflow-y-auto overscroll-contain flex flex-col pt-16 sm:pt-20 pb-4 ${isMenuOpen ? 'opacity-100 visible' : 'opacity-0 invisible pointer-events-none'
            }`}
        >
          <div className="relative z-10 flex-1 min-h-0 w-full max-w-7xl mx-auto px-5 sm:px-10 md:px-16 lg:px-20 flex items-center">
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
                        <div
                          className={`md:hidden overflow-hidden transition-all duration-300 ${servicesOpen ? 'max-h-[30dvh] opacity-100 mt-1.5' : 'max-h-0 opacity-0'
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
        </div>
      </nav>
    </header>
  );
};

export default ArchVizHeader;
