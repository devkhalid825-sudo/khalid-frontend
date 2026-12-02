'use client';

import React, { useEffect } from 'react';
import Header from './layouts/Header';
import Footer from './layouts/Footer';
import LatestWork from './features/LatestWork';
import ClientReviews from './features/ClientReviews';
import Contact from './features/Contact';
import { useTheme } from './providers/ThemeProvider';

const PORTFOLIO_SUBTEXT =
  "Different businesses. Different challenges. Different measures of success. Explore the work we've created to move each one forward.";

const PortfolioPage = ({ initialProjects = null, initialReviews = null }) => {
  const { isLight } = useTheme();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className={`portfolio-page min-h-screen transition-colors duration-300 font-sans selection:bg-[#3558D4]/30 selection:text-white overflow-x-hidden ${isLight ? 'bg-white text-zinc-900' : 'bg-black text-white'}`}>
      <Header darkHero={false} lightHero={true} />

      {/* Start directly with "Browse. By category.", subtext, category pills, and project cards */}
      <LatestWork
        isLight={isLight}
        initialProjects={initialProjects}
        browseLayout
        browseHero
        browseSubtitle={PORTFOLIO_SUBTEXT}
      />

      <ClientReviews initialReviews={initialReviews} />

      <Contact />
      <Footer />
    </div>
  );
};

export default PortfolioPage;
