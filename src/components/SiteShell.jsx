'use client';

import { useEffect } from 'react';
import { usePathname } from 'next/navigation';
import { FaWhatsapp } from '@/components/ui/Icons';
import FramerProvider from '@/components/providers/FramerProvider';
import { ThemeProvider } from '@/components/providers/ThemeProvider';
import TrackingEvents from '@/components/analytics/TrackingEvents';
import CookieConsent from '@/components/analytics/CookieConsent';

export default function SiteShell({ children }) {
  const pathname = usePathname() || '';
  const isAdmin = pathname.startsWith('/admin');
  const waLabel = /^\/(uk|au)(\/|$)/.test(pathname) ? 'Message us' : 'Quick Inquiries';

  useEffect(() => {
    document.documentElement.classList.add('hydrated');
  }, []);

  return (
    <ThemeProvider>
      <FramerProvider>
        <div className="site-shell-container font-sans antialiased bg-black text-white min-h-screen transition-colors duration-300">
          <main id="main-content" className="flex flex-col">
            {children}
          </main>
        <TrackingEvents />
        <CookieConsent />
        {!isAdmin && <a
          href="https://wa.me/923323141556?text=Hi%20Elipse%20Studio%2C%20I%27d%20like%20a%20quick%20inquiry%20about%20your%203D%20services."
          target="_blank"
          rel="noopener noreferrer"
          data-el-track="whatsapp-floating-button"
          data-track-cta="whatsapp-floating-button"
          data-track-name="Quick Inquiries"
          data-track-location="floating_bottom_right"
          className="global-wa-float fixed bottom-3 right-3 md:bottom-6 md:right-6 z-50 flex items-center gap-1.5 md:gap-2 bg-[#25D366] text-white rounded-full pl-2.5 pr-3 py-1.5 md:pl-3 md:pr-4 md:py-3 shadow-lg hover:bg-[#1ebe5b] transition-all duration-300 hover:scale-105"
          aria-label={`${waLabel} — chat on WhatsApp`}
        >
          <FaWhatsapp className="w-4 h-4 md:w-6 md:h-6" />
          <span className="text-[11px] md:text-sm font-semibold whitespace-nowrap">{waLabel}</span>
        </a>}
      </div>
      </FramerProvider>
    </ThemeProvider>
  );
}
