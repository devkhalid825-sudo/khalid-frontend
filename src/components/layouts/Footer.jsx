'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { FiFacebook, FiPhone, FiMail, SiInstagram, TbBrandLinkedin, RiYoutubeLine, PiTiktokLogo } from '@/components/ui/Icons';
import { apiCall, getImgSrc } from '@/utils/api';

import logo from '@/assets/images/Elipse2.webp';

import LocaleSwitcher from '@/components/LocaleSwitcher';
import { usePathname } from 'next/navigation';
import { trackEmailSignup } from '@/components/analytics/tracking';
const FooterColumn = ({ title, sectionKey, as: Tag = 'div', ariaLabel, isOpen, onToggle, alwaysOpen = false, children }) => {
  if (alwaysOpen) {
    return (
      <Tag aria-label={ariaLabel} className="flex flex-col">
        <h2 className="text-white text-xs sm:text-sm tracking-[0.2em] uppercase font-semibold footer-col-title inline-block w-fit font-heading">
          {title}
        </h2>
        <div className="mt-3 sm:mt-4">
          {children}
        </div>
      </Tag>
    );
  }

  return (
    <Tag
      aria-label={ariaLabel}
      className="flex flex-col border-b border-white/10 pb-4 md:border-none md:pb-0"
    >
      <button
        type="button"
        onClick={() => onToggle(sectionKey)}
        aria-expanded={isOpen}
        className="flex items-center justify-between w-full text-left md:pointer-events-none"
      >
        <h2 className="text-white text-xs sm:text-sm tracking-[0.2em] uppercase font-semibold footer-col-title inline-block w-fit font-heading">
          {title}
        </h2>
        <span
          aria-hidden="true"
          className="md:hidden flex-shrink-0 w-5 h-5 flex items-center justify-center text-white text-xl leading-none font-light transition-transform duration-300"
          style={{ transform: isOpen ? 'rotate(45deg)' : 'rotate(0deg)' }}
        >
          +
        </span>
      </button>
      <div
        className={`grid transition-all duration-300 ease-in-out md:!grid-rows-[1fr] md:!opacity-100 md:mt-3 md:sm:mt-4 ${isOpen ? 'grid-rows-[1fr] opacity-100 mt-3 sm:mt-4' : 'grid-rows-[0fr] opacity-0'
          }`}
      >
        <div className="overflow-hidden">{children}</div>
      </div>
    </Tag>
  );
};

const Footer = () => {
  const hidePkNumbers = /^\/(uk|au)(\/|$)/.test(usePathname() || '');
  const [footerEmail, setFooterEmail] = useState('');
  const [status, setStatus] = useState('');
  const [openSections, setOpenSections] = useState({});

  const toggleSection = (key) => {
    setOpenSections((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const handleFooterSubmit = async () => {
    if (!footerEmail) return;
    setStatus('loading');
    const { status: resStatus } = await apiCall('/meetings/join', 'POST', { email: footerEmail });
    if (resStatus === 201) {
      setStatus('success');
      trackEmailSignup('footer_newsletter');
      setFooterEmail('');
      setTimeout(() => setStatus(''), 3000);
    } else {
      setStatus('error');
      setTimeout(() => setStatus(''), 3000);
    }
  };

  const scrollToTop = (e) => {
    if (e) {
      e.preventDefault();
      e.stopPropagation();
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const socialLinkImages = [
    { img: <FiFacebook />, link: 'https://www.facebook.com/elipsestudio', label: 'Facebook' },
    { img: <SiInstagram />, link: 'https://www.instagram.com/elipse_studio/', label: 'Instagram' },
    {
      img: <TbBrandLinkedin />,
      link: 'https://www.linkedin.com/company/elipse-studioo/posts/?feedView=all',
      label: 'LinkedIn',
    },
    { img: <RiYoutubeLine />, link: 'https://www.youtube.com/@officialelipsestudio', label: 'YouTube' },
    { img: <PiTiktokLogo />, link: 'https://www.tiktok.com/@elipse_studio?lang=en', label: 'TikTok' },
  ];

  return (
    <footer className="relative site-main-footer bg-[#223A9F] border-t border-white/10 text-white pt-12 md:pt-20 pb-28 md:pb-16 font-sans overflow-hidden transition-colors duration-300">
      <style dangerouslySetInnerHTML={{ __html: `
        /* Enforce identical clean sans-serif typography across ALL footer text (no serif bleed) */
        .site-main-footer,
        .site-main-footer p,
        .site-main-footer span,
        .site-main-footer a,
        .site-main-footer li,
        .site-main-footer div,
        .site-main-footer button,
        .site-main-footer input {
          font-family: var(--font-sans), system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif !important;
          font-style: normal !important;
        }

        /* Newsletter submit button: keep blue text on white pill (overrides white text inheritance) */
        .site-main-footer .footer-submit-btn,
        html.light .site-main-footer .footer-submit-btn,
        html.dark .site-main-footer .footer-submit-btn {
          background-color: #ffffff !important;
          color: #223A9F !important;
          font-weight: 700 !important;
          letter-spacing: 0.02em;
          min-width: 160px;
        }
        .site-main-footer .footer-submit-btn:hover {
          background-color: rgba(255, 255, 255, 0.92) !important;
          color: #172770 !important;
        }

        /* Consistent link colors (prevents visited links turning purple/dark-blue on blue background) */
        .site-main-footer a,
        .site-main-footer a:visited,
        .site-main-footer .footer-office-link,
        .site-main-footer .footer-office-link:visited {
          color: rgba(255, 255, 255, 0.8) !important;
          text-decoration: none !important;
        }
        .site-main-footer a:hover,
        .site-main-footer a:focus,
        .site-main-footer .footer-office-link:hover {
          color: #ffffff !important;
        }

        .site-main-footer .footer-office-text {
          color: rgba(255, 255, 255, 0.8) !important;
        }

        html.light .site-main-footer span,
        html.light .site-main-footer .text-white,
        html.light .site-main-footer span.text-white,
        html.light .site-main-footer .footer-office-title {
          color: #ffffff !important;
        }
        html.light .site-main-footer [class*="text-white/"],
        html.light .site-main-footer .text-white\\/90,
        html.light .site-main-footer .text-white\\/80,
        html.light .site-main-footer .text-white\\/70 {
          color: rgba(255, 255, 255, 0.85) !important;
        }
        html.light .site-main-footer a,
        html.light .site-main-footer a:visited,
        html.light .site-main-footer p a,
        html.light .site-main-footer div a,
        html.light .site-main-footer li a,
        html.light .site-main-footer .footer-office-link {
          color: rgba(255, 255, 255, 0.92) !important;
        }
        html.light .site-main-footer a:hover,
        html.light .site-main-footer p a:hover,
        html.light .site-main-footer div a:hover,
        html.light .site-main-footer li a:hover,
        html.light .site-main-footer .footer-office-link:hover {
          color: #ffffff !important;
        }
        html.light .site-main-footer p {
          color: rgba(255, 255, 255, 0.8) !important;
        }
      `}} />
      <div className="home-container">
        <div className="flex flex-col md:flex-row justify-between w-full lg:w-auto gap-4 items-center py-8 md:py-12">
          <span className="text-lg font-light tracking-wide text-white/90 footer-heading">Join our mailing list:</span>
          <input
            type="email"
            aria-label="Email Address for Newsletter"
            placeholder={status === 'success' ? 'Subscribed Successfully!' : 'Enter your email..'}
            value={footerEmail}
            onChange={(e) => setFooterEmail(e.target.value)}
            suppressHydrationWarning
            className={`bg-white/5 backdrop-blur-md border border-white/20 rounded-full h-11 md:h-auto px-5 md:px-8 md:py-3 w-full max-w-sm sm:max-w-none sm:w-[500px] md:w-[850px] lg:w-[1000px] focus:outline-none focus:border-white transition-all placeholder:text-white/40 text-sm shadow-inner footer-email-input ${status === 'success' ? 'border-green-400 text-green-400' : ''
              }`}
          />
          <button
            onClick={handleFooterSubmit}
            disabled={status === 'loading'}
            suppressHydrationWarning
            className="w-auto footer-submit-btn bg-white text-[#223A9F] font-bold h-10 md:h-auto px-10 md:px-12 md:py-3 rounded-full hover:bg-white/90 shadow-[0_4px_18px_rgba(0,0,0,0.15)] hover:scale-105 transition-all duration-300 text-sm md:text-base whitespace-nowrap disabled:opacity-50 cursor-pointer"
          >
            {status === 'loading' ? 'Sending...' : 'Submit'}
          </button>
        </div>

        <div className="border-t border-white/10 mb-10 w-full footer-divider"></div>

        <div className="w-full flex lg:flex-row flex-col justify-between items-start gap-10 lg:gap-8 py-8">
          {/* Left Group: Logo + Nav Columns */}
          <div className="flex flex-col lg:flex-row items-start gap-10 sm:gap-14 lg:gap-16 xl:gap-24">
            {/* Logo on the left */}
            <div className="flex-shrink-0 pt-1">
              <Link href="/" className="inline-block hover:opacity-90 transition-opacity">
                <img
                  src="/assets/logo.webp"
                  alt="Elipse Studio"
                  width="180"
                  height="80"
                  className="h-9 sm:h-11 md:h-12 w-auto object-contain site-logo"
                />
              </Link>
            </div>

            {/* Nav & Info Columns: Company, Our Services, Contact Us */}
            <div className="flex flex-col sm:flex-row flex-wrap gap-10 sm:gap-14 md:gap-16 lg:gap-16 xl:gap-20">
              <FooterColumn
                as="nav"
                ariaLabel="Company"
                title="Company"
                sectionKey="company"
                isOpen={!!openSections.company}
                onToggle={toggleSection}
              >
                <ul className="flex flex-col space-y-2.5 sm:space-y-3 text-[13px] sm:text-[14px] font-normal text-white/80">
                  <li className="hover:text-white cursor-pointer transition-colors w-fit">
                    <Link href="/about">About Us</Link>
                  </li>
                  <li className="hover:text-white cursor-pointer transition-colors w-fit">
                    <Link href="/capabilities">Capabilities</Link>
                  </li>
                  <li className="hover:text-white cursor-pointer transition-colors w-fit">
                    <Link href="/portfolio">Work</Link>
                  </li>
                  <li className="hover:text-white cursor-pointer transition-colors w-fit">
                    <Link href="/industries">Industries</Link>
                  </li>
                  <li className="hover:text-white cursor-pointer transition-colors w-fit">
                    <Link href="/clients">Clients</Link>
                  </li>
                  <li className="hover:text-white cursor-pointer transition-colors w-fit">
                    <Link href="/blog">Blogs</Link>
                  </li>
                  <li className="hover:text-white cursor-pointer transition-colors w-fit">
                    <Link href="/contact">Contact</Link>
                  </li>
                </ul>
              </FooterColumn>

              <FooterColumn
                as="nav"
                ariaLabel="Our Services"
                title="Our Services"
                sectionKey="services"
                isOpen={!!openSections.services}
                onToggle={toggleSection}
              >
                <ul className="flex flex-col space-y-2.5 sm:space-y-3 text-[13px] sm:text-[14px] font-normal text-white/80">
                  <li className="hover:text-white cursor-pointer transition-colors w-fit">
                    <Link href="/services">All Services</Link>
                  </li>
                  <li className="hover:text-white cursor-pointer transition-colors w-fit">
                    <Link href="/services/3d-product-configurators">3D Product Configurators</Link>
                  </li>
                  <li className="hover:text-white cursor-pointer transition-colors w-fit">
                    <Link href="/services/architectural-visualization">Real-Time ArchViz & VR</Link>
                  </li>
                  <li className="hover:text-white cursor-pointer transition-colors w-fit">
                    <Link href="/services/3d-product-visualization">Cinematic 3D Product Visuals</Link>
                  </li>
                </ul>
              </FooterColumn>

              <FooterColumn
                title="Contact Us"
                sectionKey="contactUs"
                alwaysOpen
                isOpen={!!openSections.contactUs}
                onToggle={toggleSection}
              >
                <div className="text-[13px] sm:text-[14px] font-normal leading-relaxed text-white/80 flex flex-col space-y-4 sm:space-y-5">
                  {/* USA Office */}
                  <div className="space-y-1">
                    <span className="text-white text-xs font-semibold tracking-wider uppercase block footer-office-title mb-1.5 font-heading">
                      USA Office
                    </span>
                    <p className="footer-office-text leading-relaxed">1812 McCormick Ln</p>
                    <p className="footer-office-text leading-relaxed">Hanover Park, IL 60133</p>
                    <p className="pt-0.5 leading-relaxed">
                      <a
                        data-track-id="footer-phone-us"
                        href="tel:+16302970428"
                        className="hover:text-white transition-colors footer-office-link"
                      >
                        +1 630-297-0428
                      </a>
                    </p>
                  </div>

                  {/* Pakistan Office */}
                  <div className="space-y-1">
                    <span className="text-white text-xs font-semibold tracking-wider uppercase block footer-office-title mb-1.5 font-heading">
                      Pakistan Office
                    </span>
                    <p className="footer-office-text leading-relaxed">House no A-08, near Wasim Bagh,</p>
                    <p className="footer-office-text leading-relaxed">Block 13D-3, Gulshan-e-Iqbal, 75300</p>
                    {hidePkNumbers ? (
                      <a data-track-id="footer-whatsapp-pk" href="https://wa.me/923471245257" target="_blank" rel="noopener noreferrer" className="inline-block pt-0.5 hover:text-white transition-colors footer-office-link">
                        Message us
                      </a>
                    ) : (
                      <div className="pt-0.5 flex flex-col space-y-1">
                        <a
                          data-track-id="footer-phone-pk-1"
                          href="tel:+923471245257"
                          className="hover:text-white transition-colors footer-office-link"
                        >
                          +92 347 1245257
                        </a>
                        <a
                          data-track-id="footer-phone-pk-2"
                          href="tel:+923323141556"
                          className="hover:text-white transition-colors footer-office-link"
                        >
                          +92 332 3141556
                        </a>
                      </div>
                    )}
                  </div>

                  {/* Email */}
                  <div>
                    <p className="leading-relaxed">
                      <a
                        data-track-id="footer-email"
                        href="mailto:info@elipsestudio.com"
                        className="hover:text-white transition-colors"
                      >
                        info@elipsestudio.com
                      </a>
                    </p>
                  </div>
                </div>
              </FooterColumn>
            </div>
          </div>

          {/* Social and Back to top on the right */}
          <div className="flex flex-col justify-between lg:items-end gap-6 sm:gap-10">
            <div className="flex flex-col gap-4 lg:items-end">
              <span className="text-white lg:text-right text-xs sm:text-sm tracking-[0.2em] uppercase font-semibold border-white/50 inline-block w-fit footer-social-heading">
                Social
              </span>
              <div className="flex items-center gap-4 text-white footer-social-links">
                {socialLinkImages.map((data, i) => (
                  <a
                    href={data.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={data.label}
                    className="text-xl sm:text-2xl text-white/80 hover:text-white transition-colors footer-social-item"
                    key={i}
                  >
                    {data.img}
                  </a>
                ))}
              </div>
            </div>
            <button
              onClick={scrollToTop}
              suppressHydrationWarning
              className="flex w-fit xl:mt-0 mt-4 items-center gap-3 bg-white/5 backdrop-blur-md border border-white/20 rounded-full px-7 py-2.5 sm:px-8 sm:py-3 text-xs uppercase tracking-widest hover:bg-white/15 transition-all group cursor-pointer text-white back-to-top-btn"
            >
              Back to top
              <svg
                className="w-4 h-4 transition-transform group-hover:-translate-y-1"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M5 10l7-7m0 0l7 7m-7-7v18"
                />
              </svg>
            </button>
          </div>
        </div>

        <LocaleSwitcher className="mt-8 text-white/60" />

        <div className="border-t border-white/10 mt-8 mb-8 w-full footer-divider"></div>

        <div className="text-center text-[10px] md:text-[13px] text-white/60 tracking-[0.12em] md:tracking-[0.3em] font-light uppercase flex flex-row flex-wrap items-center justify-center gap-x-3 md:gap-x-6 gap-y-2 footer-copyright">
          <span>© Elipse Studio. All rights reserved.</span>
          <span aria-hidden="true" className="hidden sm:inline">·</span>
          <Link href="/privacy-policy" className="hover:text-white transition-colors">Privacy Policy</Link>
          <span aria-hidden="true" className="hidden sm:inline">·</span>
          <Link href="/terms-and-conditions" className="hover:text-white transition-colors">Terms of Service</Link>
          <span aria-hidden="true" className="hidden sm:inline">·</span>
          <button
            type="button"
            onClick={() => window.dispatchEvent(new Event('elipse:open-cookie-settings'))}
            className="uppercase tracking-[inherit] hover:text-white transition-colors cursor-pointer"
          >
            Cookie Settings
          </button>
        </div>
      </div>
    </footer>
  );
};

export default Footer;