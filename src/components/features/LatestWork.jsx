'use client';

import { getMainCategories } from '../../constants/projectCategories';
import React, { useState, useEffect, useRef, Suspense, useSyncExternalStore } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname, useSearchParams } from 'next/navigation';
import { apiCall, BACKEND_ORIGIN } from '@/utils/api';
import { getMediaKind, getYoutubeEmbedUrl, getYoutubeThumbUrl, stripVideoHash } from '@/utils/projectMedia';
import { getProjectValueProposition } from '@/constants/projectValueProps';
import { useTheme } from '@/components/providers/ThemeProvider';
import { useHasInteracted, useIsDesktop, usePageLoaded } from '@/hooks/useDeferredMedia';
import { AnimatePresence, motion, useInView, useReducedMotion } from 'framer-motion';


import { isProjectHidden } from '@/utils/projectVisibility';
import { renderCardTitle, stripHtml } from '@/utils/formatTitle';

const PILLAR_TABS = [
  { key: 'all', label: 'View All Projects' },
  { key: 'configurator', label: '3D Configurators' },
  { key: 'archviz', label: 'Real-Time ArchViz & VR' },
  { key: 'cgi', label: 'Commercial CGI & Animation' },
];

const categoryToPillars = (category = '') => {
  const cats = category.split(',').map((c) => c.trim().toLowerCase());
  const pillars = new Set();

  for (const c of cats) {
    if (c === 'configurator') pillars.add('configurator');
    if (['vr', 'architecture', 'tour 360'].includes(c)) pillars.add('archviz');
    if (c === 'animation') pillars.add('cgi');
  }

  return pillars;
};

// ── Category filter dropdown (replaces the search box + 4 pill tabs) ──
const FilterDropdown = ({ value, onChange, counts, isLightMode }) => {
  const [open, setOpen] = useState(false);
  const rootRef = useRef(null);
  const current = PILLAR_TABS.find((t) => t.key === value) || PILLAR_TABS[0];

  useEffect(() => {
    if (!open) return undefined;
    const onDown = (e) => { if (rootRef.current && !rootRef.current.contains(e.target)) setOpen(false); };
    const onKey = (e) => { if (e.key === 'Escape') setOpen(false); };
    document.addEventListener('pointerdown', onDown);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('pointerdown', onDown);
      document.removeEventListener('keydown', onKey);
    };
  }, [open]);

  return (
    <div ref={rootRef} className="relative shrink-0">
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-label={`Filter projects: ${current.label}`}
        suppressHydrationWarning
        className={`group inline-flex items-center gap-2.5 h-10 md:h-11 pl-3.5 pr-3 md:pl-4 md:pr-3.5 rounded-full border text-xs md:text-sm font-medium transition-all duration-300 ${open
          ? 'border-[#4169E1] shadow-[0_0_0_4px_rgba(65,105,225,0.15)]'
          : isLightMode ? 'border-zinc-200 hover:border-zinc-300' : 'border-white/10 hover:border-white/25'
          } ${isLightMode ? 'bg-white text-zinc-900' : 'bg-[#0E0E10] text-white'}`}
      >
        <svg viewBox="0 0 16 16" width="15" height="15" fill="none" aria-hidden="true" className="text-[#4169E1]">
          <path d="M2 4h12M4.5 8h7M7 12h2" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
        </svg>
        <span className="max-w-[120px] sm:max-w-none truncate">{current.label}</span>
        <svg
          viewBox="0 0 16 16" width="14" height="14" fill="none" aria-hidden="true"
          className={`opacity-60 transition-transform duration-300 ${open ? 'rotate-180' : ''}`}
        >
          <path d="M4 6l4 4 4-4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </button>

      <AnimatePresence>
        {open && (
          <motion.ul
            role="listbox"
            aria-label="Project categories"
            initial={{ opacity: 0, y: -6, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -6, scale: 0.97 }}
            transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className={`absolute right-0 top-full mt-2 z-30 w-[240px] p-2 rounded-2xl border origin-top-right shadow-2xl backdrop-blur-md ${isLightMode
              ? 'bg-white/95 border-zinc-200/80 shadow-[0_20px_40px_-15px_rgba(15,23,42,0.18)]'
              : 'bg-[#121214]/95 border-white/10 shadow-[0_20px_40px_-15px_rgba(0,0,0,0.9)]'
              }`}
          >
            {PILLAR_TABS.map((t) => {
              const active = t.key === value;
              return (
                <li key={t.key} role="option" aria-selected={active}>
                  <button
                    type="button"
                    onClick={() => { onChange(t.key); setOpen(false); }}
                    className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-left text-sm font-medium transition-all duration-200 ${active
                      ? 'bg-[#3558D4] text-white shadow-md shadow-[#4169E1]/30 font-semibold'
                      : isLightMode ? 'text-zinc-700 hover:bg-zinc-100/80 hover:text-zinc-950' : 'text-zinc-300 hover:bg-white/5 hover:text-white'
                      }`}
                  >
                    <span>{t.label}</span>
                    {active && (
                      <svg viewBox="0 0 16 16" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" className="text-white shrink-0">
                        <polyline points="3.5 8.5 6.5 11.5 12.5 5" />
                      </svg>
                    )}
                  </button>
                </li>
              );
            })}
          </motion.ul>
        )}
      </AnimatePresence>
    </div>
  );
};

const CARD_EASE = [0.22, 1, 0.36, 1];

// Card rises in; its image starts blurred & zoomed and settles sharp.
// Plays once on every device: replaying on re-entry made cards flicker/fade
// whenever they crossed the viewport edge. Mobile uses a lighter blur
// (large animated blur filters are expensive on phones and cause scroll jank).
const cardVariants = {
  hidden: ({ m }) => ({ opacity: 0, y: m ? 36 : 70, scale: m ? 0.98 : 0.96 }),
  visible: ({ i, m }) => ({
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: m ? 0.8 : 1, ease: CARD_EASE, delay: m ? 0 : (i % 2) * 0.12 },
  }),
};
const mediaVariants = {
  hidden: ({ m }) => ({ filter: m ? 'blur(10px)' : 'blur(28px)', scale: m ? 1.08 : 1.22 }),
  visible: ({ i, m }) => ({
    filter: 'blur(0px)',
    scale: 1,
    transition: {
      filter: { duration: m ? 1.2 : 2.2, ease: [0.33, 1, 0.68, 1], delay: (m ? 0 : (i % 2) * 0.12) + 0.2 },
      scale: { duration: m ? 1.2 : 2, ease: CARD_EASE, delay: (m ? 0 : (i % 2) * 0.12) + 0.1 },
    },
  }),
};

const MOBILE_QUERY = '(max-width: 767px)';
const subscribeMobile = (cb) => {
  const mq = window.matchMedia(MOBILE_QUERY);
  mq.addEventListener('change', cb);
  return () => mq.removeEventListener('change', cb);
};
const useIsMobile = () =>
  useSyncExternalStore(
    subscribeMobile,
    () => window.matchMedia(MOBILE_QUERY).matches,
    () => false
  );

// "Card Video" uploaded in the admin dashboard (MP4/WebM or YouTube link); the card image is its poster.
const getCardVideo = (project, imageSrc) => {
  const v = project.video;
  if (!v) return undefined;
  if (getMediaKind(v) === 'youtube') {
    return {
      video: getYoutubeEmbedUrl(v, { autoplay: true, mute: true, loop: true, controls: false }),
      poster: imageSrc || getYoutubeThumbUrl(v),
      isYoutube: true,
    };
  }
  const clean = stripVideoHash(v);
  return {
    video: clean.startsWith('http') ? clean : `${BACKEND_ORIGIN}${clean}`,
    poster: imageSrc,
    isYoutube: false,
  };
};

// Fades in once it is actually playing. Its state resets on every remount.
const LoopingVideo = ({ src }) => {
  const [playing, setPlaying] = useState(false);
  return (
    <video
      src={src}
      autoPlay
      muted
      loop
      playsInline
      preload="metadata"
      onPlaying={() => setPlaying(true)}
      aria-hidden="true"
      className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-500 ${playing ? 'opacity-100' : 'opacity-0'}`}
    />
  );
};

// The lightweight poster always shows. The video mounts only when the card is
// near the viewport and unmounts again once it scrolls away, so off-screen
// cards don't keep downloading, decoding or holding memory.
const CardVideo = ({ video, poster, alt, isYoutube = false }) => {
  const ref = useRef(null);
  const near = useInView(ref, { margin: '300px 0px' });
  // Phones wait for the first touch/scroll; desktop waits for page load.
  const isDesktop = useIsDesktop();
  const pageLoaded = usePageLoaded();
  const hasInteracted = useHasInteracted();
  const allowed = isDesktop ? pageLoaded : hasInteracted;
  return (
    <div ref={ref} className="absolute inset-0">
      {poster && (
        <Image
          src={poster}
          alt={alt}
          fill
          unoptimized={poster.includes('ytimg.com')}
          sizes="(max-width: 767px) 100vw, 700px"
          className="object-cover"
        />
      )}
      {near && allowed && (
        isYoutube ? (
          <iframe
            src={video}
            title={alt}
            tabIndex={-1}
            aria-hidden="true"
            allow="autoplay; encrypted-media"
            className="absolute inset-0 w-full h-full pointer-events-none scale-[1.32] border-0"
          />
        ) : (
          <LoopingVideo src={video} />
        )
      )}
    </div>
  );
};

const VideoHoverCard = ({ project, isLight, index = 0 }) => {
  const themeContext = useTheme();
  const reduced = useReducedMotion();
  const isMobile = useIsMobile();
  const anim = { i: index, m: isMobile };
  // If the optimizer can't process a file (e.g. huge animated GIF), fall back to the original.
  const [imgFailed, setImgFailed] = useState(false);
  const isLightMode = isLight !== undefined ? isLight : Boolean(themeContext?.isLight);

  const imageSrc = project.image
    ? project.image.startsWith('http')
      ? project.image
      : `${BACKEND_ORIGIN}${project.image}`
    : '';
  const cardVideo = getCardVideo(project, imageSrc);

  const is360Tour = /^https?:/i.test(project.path || '') && (project.category || '').includes('360');
  const isVolvo = (project.title || '').toLowerCase().includes('volvo') ||
    (project.slug || '').toLowerCase().includes('volvo') ||
    (project.path || '').toLowerCase().includes('volvo');

  return (
    <motion.div
      className="h-full"
      custom={anim}
      variants={cardVariants}
      initial={reduced ? 'visible' : 'hidden'}
      whileInView="visible"
      viewport={{ once: true, amount: 0.2 }}
    >
    <Link
      href={project.path || `/case-study/${project.id}`}
      target={project.path?.startsWith('http') ? '_blank' : '_self'}
      rel={
        project.path?.startsWith('http')
          ? `noopener noreferrer${project.category === 'Tour 360' ? ' nofollow' : ''}`
          : ''
      }
      aria-label={`View project: ${isVolvo ? 'Volvo S90 Interactive Configurator (Concept Demo)' : stripHtml(project.title)}`}
      className={`group flex flex-col w-full h-full border rounded-xl md:rounded-2xl overflow-hidden transition-all duration-300 cursor-pointer shadow-md hover:shadow-2xl ${isLightMode
        ? 'bg-zinc-50/80 border-zinc-200 hover:border-zinc-300 hover:shadow-zinc-200/50'
        : 'bg-[#0E0E10] border-zinc-800/90 hover:border-zinc-700 hover:shadow-black/60'
        }`}
    >
      {/* 1. 16:9 HD Media Container */}
      <div className="relative w-full aspect-[16/9] overflow-hidden bg-zinc-900 shrink-0">
        {/* A card video plays even when no card image (poster) was uploaded. */}
        {imageSrc || cardVideo ? (
          <motion.div className="relative w-full h-full" custom={anim} variants={mediaVariants}>
            {/* next/image serves a ~640–830px resized file instead of the 1920px
                original — far cheaper to decode and to animate the blur over. */}
            {cardVideo ? (
              <div className="absolute inset-0 transition-transform duration-700 ease-out group-hover:scale-[1.04]">
                <CardVideo video={cardVideo.video} poster={cardVideo.poster} alt={stripHtml(project.title)} isYoutube={cardVideo.isYoutube} />
              </div>
            ) : (
            <Image
              src={imageSrc}
              alt={isVolvo ? 'Volvo S90 Interactive Configurator (Concept Demo)' : stripHtml(project.title)}
              fill
              sizes="(max-width: 767px) 100vw, (max-width: 1535px) 50vw, 700px"
              loading="lazy"
              unoptimized={imgFailed}
              onError={() => setImgFailed(true)}
              className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
            />
            )}
          </motion.div>
        ) : (
          <div className="absolute inset-0 bg-zinc-900" />
        )}
      </div>

      {/* 2. Content Details Below Image with Proper Alignment */}
      <div className="flex flex-col flex-1 p-5 md:p-6 2xl:p-8 justify-between gap-4">
        <div className="space-y-2">
          <h3
            className={`text-lg md:text-xl 2xl:text-2xl font-bold tracking-[-0.02em] leading-snug transition-colors duration-200 ${isLightMode ? 'text-zinc-900 group-hover:text-[#2563EB]' : 'text-white group-hover:text-[#4169E1]'
              }`}
          >
            {isVolvo ? 'Volvo S90 Interactive Configurator' : renderCardTitle(project.title)}
          </h3>
          <p
            className={`text-xs md:text-sm 2xl:text-base line-clamp-2 font-serif leading-[1.75] ${isLightMode ? 'text-zinc-600' : 'text-zinc-400'
              }`}
          >
            {isVolvo
              ? 'Internal studio capability benchmark testing Unreal Engine 5 cloud pixel streaming for luxury automotive customization, achieving sub-50ms WebRTC latency and photorealistic real-time ray-traced lighting.'
              : getProjectValueProposition(project)}
          </p>
        </div>

        {/* 3. Bottom Row: Category on Left, Case Study Button on the RIGHT */}
        <div className={`flex items-center justify-between gap-3 pt-3 mt-auto border-t ${isLightMode ? 'border-zinc-200' : 'border-zinc-800/80'
          }`}>
          {getMainCategories(project.category).length ? (
            <span className="text-[11px] md:text-xs 2xl:text-sm font-semibold uppercase tracking-wider text-zinc-500 truncate max-w-[50%]">
              {getMainCategories(project.category).join(', ')}
            </span>
          ) : (
            <span />
          )}

          <span
            className={`latest-work-cta group-hover/btn inline-flex items-center gap-2 px-3.5 sm:px-4 2xl:px-5 py-1.5 sm:py-2 2xl:py-2.5 rounded-full text-xs 2xl:text-sm font-semibold uppercase tracking-wider transition-all duration-300 ml-auto shrink-0 ${isLightMode
              ? 'bg-zinc-100 text-zinc-900 border border-zinc-300 group-hover:bg-[#2563EB] group-hover:!text-white group-hover:border-[#2563EB]'
              : 'bg-zinc-900 text-zinc-200 border border-zinc-700/80 group-hover:bg-[#2563EB] group-hover:!text-white group-hover:border-[#2563EB]'
              }`}
          >
            {is360Tour ? 'View Tour' : 'View Case Study'}
            <svg
              className="w-3.5 h-3.5 transform group-hover:translate-x-1 transition-transform duration-300"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M14 5l7 7m0 0l-7 7m7-7H3"
              />
            </svg>
          </span>
        </div>
      </div>
    </Link>
    </motion.div>
  );
};

const mapProjects = (data) =>
  data
    .filter((p) => p.title !== 'Costa Cart' && p.title !== 'Costa Cart Config' && p.path !== '/project/costa-cart' && !isProjectHidden(p))
    .map((p) => ({
      id: p.id,
      title: p.title,
      category: p.category,
      image: p.image,
      path: p.path,
      description: p.description,
      metaDescription: p.metaDescription,
      video: p.video || '',
      heroVideo: p.heroVideo || '',
      previewVideo: p.previewVideo || p.video || p.heroVideo || '',
    }));

// Portfolio-page `?category=` value that opens the same tab there (see categoryParam below).
const PORTFOLIO_CATEGORY = { configurator: 'configurator', archviz: 'architecture', cgi: 'animation' };
const PREVIEW_COUNT = 6;

/** Maps a `?category=` value to a pillar tab key. */
function tabFromCategory(category) {
  const lower = String(category || '').toLowerCase();
  if (lower === 'configurator') return 'configurator';
  if (['vr', 'architecture', 'tour 360'].includes(lower)) return 'archviz';
  if (lower === 'animation') return 'cgi';
  return 'all';
}

// ── "Browse. By category." header for the Work page: big headline + pillar tabs ──
const BROWSE_EASE = [0.16, 1, 0.3, 1];

const BrowseHeader = ({ value, onChange, isLightMode, subtitle = '', isHero = false }) => {
  const HeadingTag = isHero ? motion.h1 : motion.h2;
  const headingAnim = isHero
    ? { initial: { opacity: 0, y: 20 }, animate: { opacity: 1, y: 0 } }
    : { initial: { opacity: 0, y: 28 }, whileInView: { opacity: 1, y: 0 }, viewport: { once: true, amount: 0.6 } };
  const tabsRef = useRef(null);
  const [fade, setFade] = useState({ left: false, right: true });

  const updateFade = () => {
    const el = tabsRef.current;
    if (!el) return;
    const maxScroll = el.scrollWidth - el.clientWidth;
    const nextLeft = el.scrollLeft > 4;
    const nextRight = maxScroll > 4 && el.scrollLeft < maxScroll - 4;
    setFade((prev) => (prev.left === nextLeft && prev.right === nextRight ? prev : { left: nextLeft, right: nextRight }));
  };

  useEffect(() => {
    const raf = requestAnimationFrame(updateFade);
    window.addEventListener('resize', updateFade, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', updateFade);
    };
  }, []);

  return (
    <div className={`mb-8 md:mb-10 ${isHero ? 'text-center flex flex-col items-center' : ''}`}>
      <HeadingTag
        {...headingAnim}
        transition={{ duration: 0.7, ease: BROWSE_EASE }}
        style={{ fontFamily: "var(--font-inter), 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif" }}
        className={`text-[40px] sm:text-6xl md:text-7xl lg:text-[84px] font-semibold tracking-[-0.045em] leading-[1.02] ${subtitle ? 'mb-4 sm:mb-5' : 'mb-7 md:mb-10'}`}
      >
        <span className={isLightMode ? 'text-zinc-900' : 'text-white'}>
          Browse<span className="text-[#4169E1]">.</span> <span className="opacity-65">By category.</span>
        </span>
      </HeadingTag>

      {subtitle && (
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: BROWSE_EASE, delay: 0.08 }}
          className={`text-sm sm:text-base md:text-lg max-w-2xl leading-[1.7] font-normal mb-6 md:mb-8 ${isHero ? 'mx-auto text-center' : ''} ${isLightMode ? 'text-zinc-600' : 'text-zinc-400'}`}
        >
          {subtitle}
        </motion.p>
      )}

      <div className="relative w-full">
        <div
          ref={tabsRef}
          onScroll={updateFade}
          role="tablist"
          aria-label="Filter projects by category"
          style={
            fade.left || fade.right
              ? {
                  WebkitMaskImage: `linear-gradient(to right, ${fade.left ? 'transparent 0%, black 36px' : 'black 0%'}, ${fade.right ? 'black calc(100% - 44px), transparent 100%' : 'black 100%'})`,
                  maskImage: `linear-gradient(to right, ${fade.left ? 'transparent 0%, black 36px' : 'black 0%'}, ${fade.right ? 'black calc(100% - 44px), transparent 100%' : 'black 100%'})`,
                }
              : undefined
          }
          className={`flex gap-2 sm:gap-3 overflow-x-auto md:flex-wrap pt-2 pb-6 -mt-2 -mb-5 pr-8 md:pr-0 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden ${isHero ? 'w-full justify-start md:justify-center' : ''}`}
        >
          {PILLAR_TABS.map((t, i) => {
            const active = t.key === value;
            return (
              <motion.button
                key={t.key}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => onChange(t.key)}
                initial={{ opacity: 0, y: 14 }}
                animate={isHero ? { opacity: 1, y: 0 } : undefined}
                whileInView={isHero ? undefined : { opacity: 1, y: 0 }}
                viewport={isHero ? undefined : { once: true }}
                transition={{ duration: 0.5, ease: BROWSE_EASE, delay: 0.12 + i * 0.06 }}
                style={{ color: active ? '#ffffff' : undefined }}
                className={`relative shrink-0 inline-flex items-center justify-center h-10 sm:h-11 md:h-12 px-5 sm:px-6 md:px-7 rounded-full text-xs sm:text-sm md:text-[15px] font-medium whitespace-nowrap cursor-pointer transition-all duration-300 ${active
                  ? '!text-white text-white font-semibold'
                  : isLightMode
                    ? 'bg-zinc-100 border border-zinc-200 text-zinc-600 hover:text-zinc-900 hover:bg-zinc-200/80'
                    : 'bg-[#121214] border border-white/10 text-zinc-300 hover:text-white hover:bg-white/10 hover:border-white/20'
                  }`}
              >
                {active && (
                  <motion.span
                    layoutId="browse-active-pill"
                    transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                    className="absolute inset-0 rounded-full bg-[#3558D4] shadow-none"
                  />
                )}
                <span
                  style={{ color: active ? '#ffffff' : undefined }}
                  className={`relative z-10 transition-colors duration-200 ${active ? '!text-white text-white font-semibold' : ''}`}
                >
                  {t.label}
                </span>
              </motion.button>
            );
          })}
        </div>
      </div>
    </div>
  );
};

/**
 * portfolioPreview: show at most 6 cards per tab and a "View Portfolio" link instead of
 * View More / Show Less. Used on the homepage; pages without it keep the full list.
 * browseLayout: Work page variant — "Browse. By category." headline with pillar tabs,
 * 6 cards first and a button that reveals the whole category.
 * showcase: Work page opener — "Latest Work" heading and the first 6 projects only
 * (no filter, no button); the browse section follows it.
 */
const LatestWorkContent = ({ isLight = undefined, initialProjects = null, portfolioPreview = false, browseLayout = false, browseHero = false, browseSubtitle = '', showcase = false, paths = null }) => {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const themeContext = useTheme();
  const isLightMode = isLight !== undefined ? isLight : Boolean(themeContext?.isLight);

  const [apiProjects, setApiProjects] = useState(initialProjects ? mapProjects(initialProjects) : []);
  // Open on the tab named in ?category= (e.g. from the homepage "View Portfolio" link).
  const [activeTab, setActiveTab] = useState(() => tabFromCategory(searchParams ? searchParams.get('category') : null));
  const [visibleCount, setVisibleCount] = useState(6);

  useEffect(() => {
    // Skip fetch if server already provided data (avoid redundant request).
    if (initialProjects) return;
    let cancelled = false;
    const fetchProjects = async () => {
      try {
        const { data, status } = await apiCall('/projects', 'GET');
        if (!cancelled && status === 200 && Array.isArray(data)) {
          setApiProjects(mapProjects(data));
        }
      } catch {
        /* keep initialProjects as fallback */
      }
    };
    fetchProjects();
    return () => {
      cancelled = true;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const projects = apiProjects;

  const categoryParam = searchParams ? searchParams.get('category') : null;
  const [prevCategoryParam, setPrevCategoryParam] = useState(categoryParam);
  if (categoryParam !== prevCategoryParam) {
    setPrevCategoryParam(categoryParam);
    if (categoryParam) setActiveTab(tabFromCategory(categoryParam));
  }

  const handleTabChange = (key) => {
    setActiveTab(key);
    setVisibleCount(6);
  };

  const loadMore = () => {
    setVisibleCount((prev) => prev + 6);
  };

  const visibleProjects = projects.filter(
    (project) => pathname !== project.path && (!paths || paths.includes(project.path))
  );
  const filteredProjects = visibleProjects.filter(
    (project) => activeTab === 'all' || categoryToPillars(project.category).has(activeTab)
  );
  const tabCounts = PILLAR_TABS.reduce((acc, t) => {
    acc[t.key] = t.key === 'all'
      ? visibleProjects.length
      : visibleProjects.filter((p) => categoryToPillars(p.category).has(t.key)).length;
    return acc;
  }, {});

  const displayedProjects = showcase
    ? visibleProjects.slice(0, PREVIEW_COUNT)
    : filteredProjects.slice(0, portfolioPreview ? PREVIEW_COUNT : visibleCount);
  const portfolioHref =
    PORTFOLIO_CATEGORY[activeTab] ? `/portfolio?category=${PORTFOLIO_CATEGORY[activeTab]}` : '/portfolio';
  const buttonClass = `group relative flex items-center gap-3 border rounded-full px-8 sm:px-10 py-3 sm:py-4 text-xs sm:text-sm font-medium tracking-widest uppercase hover:scale-105 transition-all duration-300 ${isLightMode
    ? 'bg-black/5 border-black/20 hover:bg-black hover:text-white'
    : 'bg-white/5 border-white/20 hover:bg-white hover:text-black'
    }`;

  return (
    <section
      id={browseHero ? 'hero' : showcase ? 'work-showcase' : 'latest-work'}
      data-nav={browseHero ? (isLightMode ? 'light' : 'dark') : undefined}
      className={`relative transition-colors duration-300 ${isLightMode ? 'bg-white text-zinc-900' : 'bg-black text-white'
        } ${browseHero ? 'pt-28 sm:pt-36 md:pt-40 pb-12 sm:pb-16 md:pb-20' : 'pt-6 sm:pt-8 md:pt-10 lg:pt-12 pb-3 sm:pb-6 md:pb-16'}`}
    >
      {/* Light mode: fade into the black section that follows (not under the showcase,
          which is followed by the white browse section). */}
      {isLightMode && !showcase && (
        <div className="absolute bottom-0 left-0 w-full h-24 md:h-32 bg-gradient-to-b from-transparent to-black pointer-events-none"></div>
      )}

      <div className={`home-container ${browseHero ? '' : 'pt-1 md:pt-4'}`}>
        {showcase ? (
          <h2 className="text-2xl md:text-4xl lg:text-[44px] font-semibold tracking-[-0.02em] leading-[1.1] mb-6 md:mb-10">
            Latest Work
          </h2>
        ) : browseLayout ? (
          <BrowseHeader
            value={activeTab}
            onChange={handleTabChange}
            isLightMode={isLightMode}
            subtitle={browseSubtitle}
            isHero={browseHero}
          />
        ) : (
          <div className="flex items-center justify-between gap-4 mb-6 md:mb-10">
            <h2 className="text-2xl md:text-4xl lg:text-[44px] font-semibold tracking-[-0.02em] leading-[1.1]">
              Latest Work
            </h2>
            <FilterDropdown
              value={activeTab}
              onChange={handleTabChange}
              counts={tabCounts}
              isLightMode={isLightMode}
            />
          </div>
        )}
      </div>

      <div className="home-container">
        <div key={showcase ? 'showcase' : activeTab} className="w-full grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8 2xl:gap-10">
          {displayedProjects.map((project, i) => (
            <VideoHoverCard key={project.id} project={project} isLight={isLightMode} index={i} />
          ))}
        </div>

        {showcase ? null : portfolioPreview ? (
          <div className="flex justify-center mt-6 md:mt-8 pb-0 md:pb-2">
            <Link href={portfolioHref} data-track-cta="latest-work-view-portfolio" className="latest-work-portfolio-btn flex px-8 sm:px-10 h-11 sm:h-12 items-center justify-center bg-[#3558D4] hover:bg-[#2A48B8] text-white rounded-full text-[13px] sm:text-sm font-semibold tracking-wider transition-all duration-300 shadow-[0_2px_15px_rgba(65,105,225,0.35)] hover:shadow-[0_4px_22px_rgba(65,105,225,0.55)] hover:scale-105">
              View Work
            </Link>
          </div>
        ) : browseLayout ? (
          filteredProjects.length > 6 && (
            <div className="flex justify-center mt-8 md:mt-12 pb-0 md:pb-2">
              <button
                type="button"
                onClick={() => setVisibleCount(filteredProjects.length > visibleCount ? filteredProjects.length : 6)}
                suppressHydrationWarning
                // Same look as the header "Let's Talk" button.
                className="group inline-flex items-center justify-center gap-2 h-11 sm:h-12 px-6 sm:px-8 rounded-full bg-[#3558D4] hover:bg-[#2A48B8] text-white text-sm sm:text-[15px] font-semibold shadow-[0_4px_18px_rgba(53,88,212,0.35)] hover:shadow-[0_6px_24px_rgba(53,88,212,0.5)] active:scale-95 transition-all duration-300 cursor-pointer"
              >
                <span>
                  {filteredProjects.length > visibleCount
                    ? 'View All Projects'
                    : 'Show Less'}
                </span>
                <span
                  aria-hidden="true"
                  className={`transition-transform duration-300 ${filteredProjects.length > visibleCount ? 'group-hover:translate-x-1' : '-rotate-90 group-hover:-translate-y-0.5'}`}
                >
                  →
                </span>
              </button>
            </div>
          )
        ) : (
          filteredProjects.length > 6 && (
            <div className="flex justify-center mt-6 md:mt-8 pb-0 md:pb-2">
              <button
                onClick={filteredProjects.length > visibleCount ? loadMore : () => setVisibleCount(6)}
                suppressHydrationWarning
                className={buttonClass}
              >
                {filteredProjects.length > visibleCount ? 'View More' : 'Show Less'}
              </button>
            </div>
          )
        )}
      </div>
    </section>
  );
};

const LatestWorkFallback = ({ isLight = false, browseHero = false }) => (
  <section
    id={browseHero ? 'hero' : 'latest-work'}
    className={`relative transition-colors duration-300 ${isLight ? 'bg-white' : 'bg-black'} ${browseHero ? 'pt-28 sm:pt-36 md:pt-40 pb-12 md:pb-20' : 'pt-8 md:pt-12 pb-10 md:pb-16'}`}
  >
    <div className="home-container">
      {browseHero ? (
        <div className="mb-8 md:mb-10 space-y-4">
          <div className={`h-12 sm:h-16 md:h-20 w-80 max-w-full rounded-xl animate-pulse ${isLight ? 'bg-zinc-200' : 'bg-zinc-800/80'}`} />
          <div className={`h-5 w-96 max-w-full rounded animate-pulse ${isLight ? 'bg-zinc-200/80' : 'bg-zinc-800/50'}`} />
        </div>
      ) : (
        <h2 className="text-2xl md:text-4xl lg:text-[44px] font-semibold tracking-[-0.02em] leading-[1.1]">
          Latest Work
        </h2>
      )}
      <div className="mt-8 w-full grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8 2xl:gap-10">
        {[0, 1].map((i) => (
          <div
            key={i}
            className={`flex flex-col border rounded-xl overflow-hidden ${isLight ? 'bg-white border-zinc-200' : 'bg-[#0E0E10] border-zinc-800'
              }`}
          >
            <div className={`aspect-[16/9] w-full ${isLight ? 'bg-zinc-100' : 'bg-zinc-900'} animate-pulse`} />
            <div className="p-5 md:p-6 space-y-3">
              <div className="h-5 w-2/3 bg-zinc-800/80 rounded animate-pulse" />
              <div className="h-4 w-full bg-zinc-800/50 rounded animate-pulse" />
              <div className="flex justify-between items-center pt-3 border-t border-zinc-800/60 mt-3">
                <div className="h-3 w-16 bg-zinc-800/60 rounded animate-pulse" />
                <div className="h-7 w-28 bg-zinc-800/80 rounded-full animate-pulse" />
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  </section>
);

const LatestWork = (props) => {
  return (
    <Suspense fallback={<LatestWorkFallback isLight={props.isLight} browseHero={props.browseHero} />}>
      <LatestWorkContent {...props} />
    </Suspense>
  );
};

export default LatestWork;
