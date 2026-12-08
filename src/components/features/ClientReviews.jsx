'use client';

import React, { useState, useEffect, useRef, useCallback } from 'react';
import Link from 'next/link';
import { apiCall } from '@/utils/api';


import mahaLogo from '@/assets/clientlogo/Maha Chishty Designs.png';
import virtualImmoLogo from '@/assets/clientlogo/Virtual immo_White.png';
import hyperLogo from '@/assets/clientlogo/Hyper realestate_White.png';
import tntLogo from '@/assets/clientlogo/TNT.png';
import innovisionLogo from '@/assets/clientlogo/Innovision_White.png';
import MediaFacade from '../ui/MediaFacade';

// Client logo shown above each review card. `white: true` = white artwork that the
// site turns black in light mode (brand-logo-white); coloured logos are left as-is.
const CLIENT_LOGOS = [
  { test: /maha|chishty/, img: mahaLogo, name: 'Maha Chishty Designs', white: true, scale: 1.32 },
  { test: /barth|virtual immo/, img: virtualImmoLogo, name: 'Virtual Immo', white: true, scale: 1 },
  { test: /filippo|medina|hyper/, img: hyperLogo, name: 'Hyper Real Estate', white: true, scale: 1 },
  { test: /abel|alasso|alazo|cm|student\s*life|cap configurator/, text: 'CM MARKETING', name: 'CM MARKETING' },
  { test: /\btnt\b|ahmad|ahmed/, img: tntLogo, name: 'TNT Design', white: true, scale: 1 },
  { test: /innovision|aviv/, img: innovisionLogo, name: 'AVIV Innovation', white: true, scale: 0.96 },
];

const getClientLogo = (r) => {
  const text = `${r.clientName || ''} ${r.company || ''} ${r.projectName || ''}`.toLowerCase();
  return CLIENT_LOGOS.find((l) => l.test.test(text)) || null;
};

const getYouTubeEmbedUrl = (url, muted = true) => {
  if (!url) return null;
  const muteParam = muted ? '1' : '0';
  if (url.includes('youtube.com/embed/'))
    return url.includes('?')
      ? `${url}&autoplay=1&mute=${muteParam}&enablejsapi=1&playsinline=1`
      : `${url}?autoplay=1&mute=${muteParam}&enablejsapi=1&playsinline=1`;
  const match = url.match(/(?:youtube\.com\/watch\?v=|youtu\.be\/|youtube\.com\/shorts\/)([a-zA-Z0-9_-]{11})/);
  if (match) return `https://www.youtube-nocookie.com/embed/${match[1]}?autoplay=1&mute=${muteParam}&enablejsapi=1&playsinline=1&rel=0&modestbranding=1`;
  return null;
};

const getYouTubeId = (url) => {
  if (!url) return null;
  const m = url.match(/(?:youtube\.com\/(?:watch\?v=|embed\/|shorts\/)|youtu\.be\/)([a-zA-Z0-9_-]{11})/);
  return m ? m[1] : null;
};

// Reviews uploaded as YouTube Shorts whose actual footage is landscape (letterboxed inside 9:16).
const WIDE_REVIEW_IDS = new Set(['aXMLo86Amuk']);

const getFormatOverride = (url) => {
  if (!url || typeof url !== 'string') return null;
  if (/#wide\b/i.test(url)) return 'wide';
  if (/#reel\b/i.test(url)) return 'tall';
  const ytId = getYouTubeId(url);
  if (ytId && WIDE_REVIEW_IDS.has(ytId)) return 'wide';
  return null;
};

const stripFormatHash = (url) =>
  typeof url === 'string' ? url.replace(/#(?:wide|reel)\b/gi, '').trim() : url;

// ── Per-review card shape ─────────────────────────────────────────────
// Reviews are a mix of reels (9:16) and HD videos (16:9). 'tall' = reel card,
// 'wide' = HD card. guessAspect() is a sync first guess so the layout is right on
// first paint; detectAspect() then confirms it from the real video size.
const guessAspect = (url) => {
  if (!url) return 'tall';
  const forced = getFormatOverride(url);
  if (forced) return forced;
  if (/youtube\.com\/shorts\//i.test(url)) return 'tall';
  if (getYouTubeId(url)) return 'wide';
  return 'tall'; // uploaded files are confirmed from their metadata below
};

const detectAspect = async (url) => {
  const forced = getFormatOverride(url);
  if (forced) return forced;
  const guess = guessAspect(url);
  if (!url) return guess;
  const ytId = getYouTubeId(url);
  if (ytId) {
    if (guess === 'tall') return 'tall';
    try {
      const res = await fetch(`https://www.youtube.com/oembed?url=${encodeURIComponent(`https://www.youtube.com/watch?v=${ytId}`)}&format=json`);
      if (res.ok) {
        const j = await res.json();
        if (j?.width && j?.height) return j.height > j.width ? 'tall' : 'wide';
      }
    } catch {
      // oEmbed blocked/offline: keep the guess
    }
    return guess;
  }
  return new Promise((resolve) => {
    const v = document.createElement('video');
    const done = (val) => { v.removeAttribute('src'); v.load?.(); resolve(val); };
    v.preload = 'metadata';
    v.onloadedmetadata = () => done(v.videoWidth && v.videoHeight && v.videoWidth > v.videoHeight ? 'wide' : 'tall');
    v.onerror = () => done(guess);
    setTimeout(() => done(guess), 6000);
    v.src = stripFormatHash(url);
  });
};

const reviewKey = (r) => String(r.id ?? r.video);

const SoundIcon = ({ muted }) =>
  muted ? (
    <svg viewBox="0 0 24 24" fill="none" stroke="#ffffff" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4 md:w-5 md:h-5">
      <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" fill="#ffffff" />
      <line x1="22" y1="9" x2="16" y2="15" />
      <line x1="16" y1="9" x2="22" y2="15" />
    </svg>
  ) : (
    <svg viewBox="0 0 24 24" fill="none" stroke="#ffffff" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4 md:w-5 md:h-5">
      <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" fill="#ffffff" />
      <path d="M19.07 4.93a10 10 0 0 1 0 14.14M15.54 8.46a5 5 0 0 1 0 7.07" />
    </svg>
  );

/**
 * StageSlide: one card in the centered "voices" carousel.
 * Only the active card mounts a real player (autoplay, muted); neighbours show a
 * still poster that the carousel blurs and scales down via CSS.
 */
const StageSlide = ({ review, isActive, isMuted, onToggleMute, wide = false, clickToPlay = false }) => {
  // wide = the video is HD. Only while it is the centred card does it open up to 16:9; neighbours stay reel size.
  const expanded = wide && isActive;
  const videoRef = useRef(null);
  const [paused, setPaused] = useState(false);
  // With clickToPlay no player is loaded until the visitor presses play.
  const [started, setStarted] = useState(false);
  const playing = !clickToPlay || started;
  // For HD cards wait until the open-up animation is done before loading the player.
  const [ready, setReady] = useState(false);
  useEffect(() => {
    if (!isActive) return undefined;
    const t = setTimeout(() => setReady(true), wide ? 560 : 0);
    return () => clearTimeout(t);
  }, [isActive, wide]);
  const ytId = getYouTubeId(review.video);
  // Shorts whose footage is landscape have baked-in black bars top & bottom; when
  // displayed inside a 16:9 HD card we zoom vertically to crop those black bars out.
  const isLetterboxedShort =
    expanded && Boolean(ytId) && (/youtube\.com\/shorts\//i.test(review.video) || WIDE_REVIEW_IDS.has(ytId));
  // mqdefault is a true 16:9 frame (no baked-in black bars) for HD videos.
  const poster = ytId ? `https://i.ytimg.com/vi/${ytId}/${wide ? 'mqdefault' : 'hqdefault'}.jpg` : null;

  const command = useCallback((func) => {
    const el = videoRef.current;
    if (!el) return;
    if (el.tagName === 'IFRAME') {
      el.contentWindow?.postMessage(JSON.stringify({ event: 'command', func, args: [] }), '*');
    } else if (func === 'mute' || func === 'unMute') {
      el.muted = func === 'mute';
    } else if (func === 'pauseVideo') {
      el.pause();
    } else if (func === 'playVideo') {
      el.play()?.catch?.(() => { });
    }
  }, []);

  useEffect(() => {
    if (isActive) command(isMuted ? 'mute' : 'unMute');
  }, [isMuted, isActive, command]);

  // Reset paused state when the card stops being the active one
  const [prevActive, setPrevActive] = useState(isActive);
  if (prevActive !== isActive) {
    setPrevActive(isActive);
    if (!isActive) { setPaused(false); setReady(false); setStarted(false); }
  }

  const togglePlay = () => {
    command(paused ? 'playVideo' : 'pauseVideo');
    setPaused((p) => !p);
  };

  return (
    <div className={`voice-card relative w-full ${expanded ? 'voice-card-wide' : 'voice-card-tall'} rounded-[18px] md:rounded-[22px] overflow-hidden bg-[#0f0f11]`} style={{ isolation: 'isolate' }}>
      {poster && (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          // A large card with no player on top needs the HD frame; YouTube returns a 120px stub when there is none.
          src={clickToPlay && expanded ? `https://i.ytimg.com/vi/${ytId}/maxresdefault.jpg` : poster}
          onLoad={(e) => { if (e.currentTarget.naturalWidth <= 120) e.currentTarget.src = poster; }}
          onError={(e) => { e.currentTarget.src = poster; }}
          alt=""
          loading="lazy"
          decoding="async"
          className="absolute inset-0 w-full h-full object-cover"
        />
      )}

      {/* Active player: fills 9:16 or 16:9 HD card (cropping baked-in top/bottom bars on letterboxed Shorts) */}
      {isActive && playing && ready && review.video && (
        <div
          className={isLetterboxedShort ? 'absolute inset-x-0 w-full' : 'absolute inset-0 w-full h-full'}
          style={isLetterboxedShort ? { top: '50%', height: '208%', transform: 'translateY(-51%)' } : undefined}
        >
          <MediaFacade
            videoUrl={stripFormatHash(review.video)}
            title={`${review.clientName} review`}
            isActive={true}
            autoPlay={true}
            muted={true}
            loop={true}
            controls={false}
            chromeless={true}
            setRef={(el) => { videoRef.current = el; }}
            className="w-full h-full"
          />
        </div>
      )}

      {/* Clean poster cover while paused: hides YouTube's cluttered pause icons (title, prev/next, link, logo) */}
      {isActive && paused && poster && (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={poster}
          alt=""
          className="absolute inset-0 z-[8] w-full h-full object-cover"
        />
      )}

      {isActive && !playing && review.video && (
        <button
          type="button"
          onClick={() => setStarted(true)}
          className="absolute inset-0 z-10 cursor-pointer flex items-center justify-center bg-black/20"
          aria-label={`Play ${review.clientName} review`}
        >
          <span
            style={{ backgroundColor: 'rgba(255,255,255,0.92)' }}
            className="w-14 h-14 md:w-18 md:h-18 rounded-full shadow-xl flex items-center justify-center transition-transform hover:scale-105"
          >
            <svg className="w-6 h-6 md:w-7 md:h-7 ml-0.5" fill="#111111" viewBox="0 0 24 24"><path d="M8 5v14l11-7z" /></svg>
          </span>
        </button>
      )}

      {isActive && playing && review.video && (
        <>
          <button
            type="button"
            onClick={togglePlay}
            className={`absolute inset-0 z-10 cursor-pointer flex items-center justify-center focus:outline-none ${paused ? 'bg-black/30' : ''}`}
            aria-label={paused ? 'Play video' : 'Pause video'}
          >
            {paused && (
              <span
                style={{ backgroundColor: 'rgba(255,255,255,0.92)' }}
                className="w-14 h-14 md:w-18 md:h-18 rounded-full shadow-xl flex items-center justify-center transition-transform hover:scale-105"
              >
                <svg className="w-6 h-6 md:w-7 md:h-7 ml-0.5" fill="#111111" viewBox="0 0 24 24"><path d="M8 5v14l11-7z" /></svg>
              </span>
            )}
          </button>
          <button
            type="button"
            onClick={(e) => { e.stopPropagation(); onToggleMute(); }}
            data-on={isMuted ? '0' : '1'}
            className="voices-mute-btn absolute bottom-3 left-3 md:bottom-4 md:left-4 z-20 w-9 h-9 md:w-10 md:h-10 rounded-full backdrop-blur-md flex items-center justify-center cursor-pointer"
            aria-label={isMuted ? 'Unmute video' : 'Mute video'}
          >
            <SoundIcon muted={isMuted} />
          </button>
        </>
      )}

    </div>
  );
};

const VOICES_CSS = `
.voices-section{--v-bg:#000;--v-fg:#fff;--v-sub:#a9a9ae;--v-line:rgba(255,255,255,.22);--v-chip:#000;background:var(--v-bg) !important;font-family:'Inter','DM Sans','Helvetica Neue',Arial,sans-serif !important}
html.light .voices-section{--v-bg:#fff;--v-fg:#0b0d14;--v-sub:#55555c;--v-line:rgba(11,13,20,.22);--v-chip:#fff}
.voices-fg{color:var(--v-fg) !important}
.voices-sub{color:var(--v-sub) !important}
.voices-rule{border-color:var(--v-line)}
.voices-circle{position:relative;border:1.5px solid rgba(255,255,255,.22);background:radial-gradient(circle at 35% 30%,rgba(255,255,255,.14) 0%,rgba(255,255,255,.03) 65%),#111216;box-shadow:0 8px 24px -4px rgba(0,0,0,.7),inset 0 1px 1px rgba(255,255,255,.28);display:flex;align-items:center;justify-content:center;overflow:hidden;transition:border-color .3s ease,box-shadow .3s ease,transform .3s ease}
.voices-circle:hover{border-color:rgba(65,105,225,.55);box-shadow:0 10px 28px -4px rgba(65,105,225,.3),inset 0 1px 1px rgba(255,255,255,.35);transform:translateY(-1px)}
html.light .voices-circle{border:1.5px solid rgba(15,23,42,.12);background:radial-gradient(circle at 35% 30%,#ffffff 0%,#f1f5f9 100%),#ffffff;box-shadow:0 6px 18px -4px rgba(0,0,0,.08),inset 0 1px 1px rgba(255,255,255,.9)}
.voices-btn{border:1px solid var(--v-fg);background:transparent;color:var(--v-fg) !important;transition:transform .2s ease,background .2s ease}
.voices-btn:hover{background:rgba(65,105,225,.18)}
.voices-btn:active{transform:scale(.92)}
.voices-btn-primary{background:linear-gradient(180deg,#3b72ff 0%,#1f4fe0 100%);border:0;color:#fff !important;transition:transform .2s ease,filter .2s ease}
.voices-btn-primary:hover{filter:brightness(1.12)}
.voices-btn-primary:active{transform:scale(.92)}
.voices-highlight{display:inline-block;background:#0a58d6;color:#fff;padding:0 .38em;transform:skewX(-10deg)}
.voices-highlight>span{display:inline-block;transform:skewX(10deg)}
.voices-thumbs{display:flex;gap:12px;overflow-x:auto;scrollbar-width:none}
@media (min-width:1024px){.voices-thumbs{gap:14px}}
.voices-thumbs::-webkit-scrollbar{display:none}
.voices-thumb{position:relative;flex:0 0 calc((100% - 48px) / 5);aspect-ratio:77/83;border-radius:12px;overflow:hidden;border:1.5px solid rgba(255,255,255,.55);cursor:pointer;padding:0;background:#111;transition:filter .45s ease,opacity .45s ease,border-color .3s ease}
@media (min-width:1024px){.voices-thumb{flex:0 0 calc((100% - 56px) / 5);border-radius:14px}}
html.light .voices-thumb{border-color:rgba(11,13,20,.4)}
.voices-thumb img{width:100%;height:100%;object-fit:cover;display:block}
.voices-thumb[data-on="0"]{border-color:transparent;filter:blur(2px) brightness(.9)}
.voices-thumb[data-on="0"]:hover{filter:blur(0.5px) brightness(1)}
.voices-stage{--w:230px;--step:240px;--wl:min(calc(100vw - 32px),400px);--aw:var(--w);position:relative;width:100%;height:var(--sh,calc(var(--w)*16/9 + 80px))}
@media (min-width:768px){.voices-stage{--w:310px;--step:335px;--wl:min(calc(var(--w)*16/9*16/9),calc(100vw - 148px))}}
.voices-slide{position:absolute;left:50%;top:0;width:var(--sw,var(--w));margin-left:calc(var(--sw,var(--w))/-2);display:flex;flex-direction:column;align-items:center;transform-origin:center center;transform:translateX(var(--x,0px)) scale(calc(1 - var(--abs)*.13));transition:transform .6s cubic-bezier(.22,1,.36,1),width .6s cubic-bezier(.22,1,.36,1),margin-left .6s cubic-bezier(.22,1,.36,1),filter .6s ease,opacity .6s ease;z-index:calc(10 - var(--abs))}
.voices-slide[data-on="0"]{filter:blur(9px) brightness(.7);opacity:calc(1 - var(--abs)*.5);cursor:pointer}
.voices-slide[data-hide="1"]{opacity:0;pointer-events:none;transition:opacity .35s ease}
.voices-slide-logo{height:43px;width:auto;min-width:79px;max-width:220px;margin-bottom:14px;display:flex;align-items:center;justify-content:center}
@media (min-width:768px){.voices-slide-logo{height:54px;min-width:99px;margin-bottom:18px}}
.voices-fade{position:absolute;top:-10px;bottom:-10px;width:calc(50% - var(--aw)/2 - 8px);z-index:20;pointer-events:none;opacity:.5}
.voices-fade-l{left:0;background:linear-gradient(to right,var(--v-bg) 0%,var(--v-bg) 62%,transparent 100%)}
.voices-fade-r{right:0;background:linear-gradient(to left,var(--v-bg) 0%,var(--v-bg) 62%,transparent 100%)}
.voices-arrow{position:absolute;top:calc(50% + 28px);z-index:30;width:44px;height:44px;border-radius:9999px;display:flex;align-items:center;justify-content:center;background:rgba(0,0,0,.75);border:1px solid rgba(255,255,255,.25);color:#fff;cursor:pointer;transform:translateY(-50%);transition:background .2s ease,border-color .2s ease,color .2s ease;outline:none}
.voices-arrow:hover{background:rgba(65,105,225,.85)}
.voices-arrow:focus-visible{box-shadow:0 0 0 2px #4169E1}
html.light .voices-arrow{background:#ffffff;border:1px solid rgba(0,0,0,.14);color:#0b0d14;box-shadow:0 4px 14px rgba(0,0,0,.08)}
html.light .voices-arrow:hover{background:#4169E1;color:#fff;border-color:#4169E1}
.voices-nav-btn{width:40px;height:40px;border-radius:9999px;display:flex;align-items:center;justify-content:center;background:rgba(255,255,255,.08);border:1px solid rgba(255,255,255,.18);color:#fff;cursor:pointer;transition:background .2s ease,border-color .2s ease,color .2s ease,transform .15s ease;outline:none}
.voices-nav-btn:hover{background:#3558D4;border-color:#3558D4;color:#fff}
.voices-nav-btn:active{transform:scale(.94)}
.voices-nav-btn:focus-visible{box-shadow:0 0 0 2px #4169E1}
html.light .voices-nav-btn{background:#fff;border:1px solid rgba(15,23,42,.15);color:#0b0d14;box-shadow:0 2px 10px rgba(0,0,0,.06)}
html.light .voices-nav-btn:hover{background:#3558D4;border-color:#3558D4;color:#fff}
.voices-dot{height:6px;width:6px;border-radius:9999px;background:rgba(255,255,255,.28);border:0;padding:0;cursor:pointer;transition:width .25s ease,background .25s ease;outline:none}
html.light .voices-dot{background:rgba(15,23,42,.22)}
.voices-dot[data-on="1"]{width:22px;background:#3558D4}
.voices-mute-btn{background:rgba(0,0,0,.68) !important;border:1px solid rgba(255,255,255,.26) !important;color:#fff !important;box-shadow:0 4px 14px rgba(0,0,0,.35);transition:background .2s ease,border-color .2s ease,transform .15s ease;outline:none}
.voices-mute-btn:hover{background:#3558D4 !important;border-color:#4169E1 !important}
.voices-mute-btn[data-on="1"]{background:#3558D4 !important;border-color:#4169E1 !important}
.voices-mute-btn:active{transform:scale(.94)}
.voices-mute-btn:focus-visible{box-shadow:0 0 0 2px #4169E1}
.voices-stage{--ch-tall:calc(var(--w)*16/9);--ch-wide:calc(var(--wl)*9/16);transition:height .6s cubic-bezier(.22,1,.36,1)}
@media (min-width:768px){.voices-stage{--ch-wide:min(calc(var(--w)*16/9),calc(var(--wl)*9/16))}}
.voice-card{height:var(--ch-tall);transition:height .6s cubic-bezier(.22,1,.36,1)}
.voice-card-wide{height:var(--ch-wide);background:#000}
.voices-card-shadow{box-shadow:0 24px 60px rgba(0,0,0,.6),0 0 0 1px rgba(255,255,255,.14)}
.voice-card{clip-path:inset(0 round 22px);-webkit-clip-path:inset(0 round 22px)}
@media (max-width:767px){.voice-card{clip-path:inset(0 round 18px);-webkit-clip-path:inset(0 round 18px)}}
html.light .voices-card-shadow{box-shadow:0 10px 30px -4px rgba(0,0,0,.08),0 4px 12px -2px rgba(0,0,0,.04) !important}
html.light .voice-card{background:transparent !important}
html.light .voice-card-wide{background:#000 !important}
@media (max-width:767px){
  .voices-slide[data-on="0"]{opacity:0 !important;visibility:hidden !important;pointer-events:none !important}
  .voices-fade{display:none !important}
  .voices-arrow{display:none !important}
}
@media (min-width:768px){
  .voices-nav-btn{display:none !important}
}
html.light .voices-slide[data-on="0"]{filter:blur(9px) brightness(.92)}
@keyframes voicesCardIn{from{opacity:0;transform:translateY(22px) scale(.93)}to{opacity:1;transform:none}}
@keyframes voicesTextIn{from{opacity:0;transform:translateX(22px)}to{opacity:1;transform:none}}
.voices-card-in{animation:voicesCardIn .65s cubic-bezier(.22,1,.36,1) both}
.voices-text-in{animation:voicesTextIn .6s cubic-bezier(.22,1,.36,1) both}
@media (prefers-reduced-motion:reduce){.voices-card-in,.voices-text-in{animation:none}.voices-thumb{transition:none}}
`;

const REVIEW_ONE_LINERS = {
  'tim barth': 'The professionalism of the work, speed of implementation, and visual appeal Elipse delivers in Unreal Engine projects is rarely matched. I wholeheartedly recommend putting your trust in them.',
  'barth': 'The professionalism of the work, speed of implementation, and visual appeal Elipse delivers in Unreal Engine projects is rarely matched. I wholeheartedly recommend putting your trust in them.',
  'virtual immo': 'The professionalism of the work, speed of implementation, and visual appeal Elipse delivers in Unreal Engine projects is rarely matched. I wholeheartedly recommend putting your trust in them.',
  'filippo': 'Thanks to the Meta Quest 3 application developed by Elipse, our users can tour architectural projects from home. I strongly recommend them for their competence, innovation, and problem-solving skills.',
  'medina': 'Thanks to the Meta Quest 3 application developed by Elipse, our users can tour architectural projects from home. I strongly recommend them for their competence, innovation, and problem-solving skills.',
  'hyperreal': 'Thanks to the Meta Quest 3 application developed by Elipse, our users can tour architectural projects from home. I strongly recommend them for their competence, innovation, and problem-solving skills.',
  'abel': 'Bilal was instrumental to the success of our 3D platform, keeping a clear overview throughout. The process was completely transparent—a fantastic developer partner for your projects.',
  'alasso': 'Bilal was instrumental to the success of our 3D platform, keeping a clear overview throughout. The process was completely transparent—a fantastic developer partner for your projects.',
  'alazo': 'Bilal was instrumental to the success of our 3D platform, keeping a clear overview throughout. The process was completely transparent—a fantastic developer partner for your projects.',
  'cm marketing': 'Bilal was instrumental to the success of our 3D platform, keeping a clear overview throughout. The process was completely transparent—a fantastic developer partner for your projects.',
  'cm': 'Bilal was instrumental to the success of our 3D platform, keeping a clear overview throughout. The process was completely transparent—a fantastic developer partner for your projects.',
  'student life': 'Bilal was instrumental to the success of our 3D platform, keeping a clear overview throughout. The process was completely transparent—a fantastic developer partner for your projects.',
  'studentlife': 'Bilal was instrumental to the success of our 3D platform, keeping a clear overview throughout. The process was completely transparent—a fantastic developer partner for your projects.',
  'cap configurator': 'Bilal was instrumental to the success of our 3D platform, keeping a clear overview throughout. The process was completely transparent—a fantastic developer partner for your projects.',
  'ahmad': 'They deliver renders almost identical to reality, turnaround is very fast, and they are remarkably cooperative with revisions. If you are looking for luxury design, work with Elipse.',
  'ahmed': 'They deliver renders almost identical to reality, turnaround is very fast, and they are remarkably cooperative with revisions. If you are looking for luxury design, work with Elipse.',
  'tnt': 'They deliver renders almost identical to reality, turnaround is very fast, and they are remarkably cooperative with revisions. If you are looking for luxury design, work with Elipse.',
  'aviv': 'A great company with extreme performance that delivers exceptional, high-quality VR and renders. We have worked together over the past year and are super happy with the results.',
  'innovision': 'A great company with extreme performance that delivers exceptional, high-quality VR and renders. We have worked together over the past year and are super happy with the results.',
  'maha chishty': 'I have worked with Elipse for 7 years and could not recommend them enough. The team is very sharp in picking up concepts, deeply talented, and their results are consistently amazing.',
  'chishty': 'I have worked with Elipse for 7 years and could not recommend them enough. The team is very sharp in picking up concepts, deeply talented, and their results are consistently amazing.',
  'hyper': 'Thanks to the Meta Quest 3 application developed by Elipse, our users can tour architectural projects from home. I strongly recommend them for their competence, innovation, and problem-solving skills.',
};

// Static designations (placeholders - confirm each title with the client).
const REVIEW_DESIGNATIONS = {
  'maha chishty': 'Founder',
  'tim barth': 'Founder',
  'filippo medina': 'Shareholder',
  'filippo': 'Shareholder',
  'abel': 'Creative Director',
  'abel alazo': 'Creative Director',
  'cm marketing': 'Creative Director',
  'ahmad': 'Founder',
  'aviv': 'Co-Founder',
};

const getDesignation = (r) => {
  if (r.designation) return r.designation;
  const name = (r.clientName || '').trim().toLowerCase();
  return REVIEW_DESIGNATIONS[name] || '';
};

const getReviewQuote = (review) => {
  if (review.quote && typeof review.quote === 'string' && review.quote.trim().length > 0) {
    return review.quote.trim();
  }
  const client = (review.clientName || '').toLowerCase();
  const comp = (review.company || '').toLowerCase();
  const proj = (review.projectName || '').toLowerCase();

  for (const [key, quote] of Object.entries(REVIEW_ONE_LINERS)) {
    if (client.includes(key) || comp.includes(key) || proj.includes(key)) {
      return quote;
    }
  }

  return 'Working with Elipse was an exceptional experience that elevated our visual brand presence.';
};

const mapReviews = (data) =>
  data.map((r) => {
    const isCm = (r.clientName || '').toLowerCase().includes('abel') || (r.company || '').toLowerCase().includes('cm');
    return {
      id: r.id,
      video: r.video,
      clientName: isCm ? 'Abel' : r.clientName,
      company: isCm ? 'CM MARKETING' : (r.company || ''),
      projectName: r.projectName || '',
      projectLink: r.projectLink || '',
      quote: r.quote || getReviewQuote(r),
      designation: getDesignation(r),
      logo: r.logo || '',
      logoWhite: !!r.logoWhite,
    };
  });


const ClientReviews = ({ initialReviews = null, hideHeader = false, clickToPlay = false }) => {
  const [reviews, setReviews] = useState(initialReviews ? mapReviews(initialReviews) : []);
  const [activeIdx, setActiveIdx] = useState(0);
  const [muted, setMuted] = useState(true);
  const sectionRef = useRef(null);
  const count = reviews.length;
  // Card shape per review ('wide' = HD 16:9, 'tall' = reel 9:16), confirmed from the real video.
  const [aspects, setAspects] = useState({});
  const aspectOf = (r) => aspects[reviewKey(r)] || guessAspect(r.video);

  const [nearScreen, setNearScreen] = useState(false);
  useEffect(() => {
    const section = sectionRef.current;
    if (!section || nearScreen) return undefined;
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setNearScreen(true); },
      { rootMargin: '600px 0px' }
    );
    observer.observe(section);
    return () => observer.disconnect();
  }, [nearScreen, count]);

  useEffect(() => {
    // Probing loads video metadata, so wait until the section is close.
    if (!nearScreen) return undefined;
    let cancelled = false;
    reviews.forEach((r) => {
      const key = reviewKey(r);
      if (aspects[key] || !r.video) return;
      detectAspect(r.video).then((a) => {
        if (!cancelled) setAspects((prev) => (prev[key] === a ? prev : { ...prev, [key]: a }));
      });
    });
    return () => { cancelled = true; };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [reviews, nearScreen]);

  const goTo = useCallback(
    (i) => {
      if (!count) return;
      setActiveIdx(((i % count) + count) % count);
      setMuted(true);
    },
    [count]
  );

  // Mute playback whenever the section scrolls out of view.
  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting || entry.intersectionRatio < 0.2) {
          setMuted(true);
        }
      },
      { threshold: [0, 0.2] }
    );
    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    // Skip fetch if server already provided data (avoid redundant request).
    if (initialReviews) return;
    let cancelled = false;
    const fetchReviews = async () => {
      try {
        const { data, status } = await apiCall('/reviews', 'GET');
        if (!cancelled && status === 200 && Array.isArray(data) && data.length > 0) {
          setReviews(mapReviews(data));
        }
      } catch {
        // Network error → keep reviews empty → section stays hidden
      }
    };
    fetchReviews();
    return () => {
      cancelled = true;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  if (count === 0) return null;

  const current = reviews[activeIdx] || reviews[0];
  const half = Math.floor(count / 2);

  return (
    <section
      ref={sectionRef}
      className="voices-section w-full pt-14 sm:pt-18 md:pt-24 lg:pt-28 pb-16 md:pb-24 lg:pb-28 overflow-hidden relative"
    >
      <style dangerouslySetInnerHTML={{ __html: VOICES_CSS }} />
      {!hideHeader && (
      <div className="home-container relative flex justify-between items-center gap-2 mb-6 md:mb-10">
        <div className="text-left">
          <h2 className="text-2xl md:text-4xl lg:text-[44px] font-semibold tracking-[-0.02em] leading-[1.1]">
            <span className="voices-fg">Proof</span>
            <span className="text-[#4169E1]">.</span>{' '}
            <span className="voices-sub">From teams shipping in 3D.</span>
          </h2>
        </div>
        <Link
          href="/portfolio"
          className="rounded-full text-[11px] md:text-base bg-[#3558D4] hover:bg-[#2A48B8] !text-white font-bold py-1.5 px-4 md:py-2 md:px-8 shadow-sm hover:scale-105 transition flex items-center justify-center whitespace-nowrap flex-shrink-0"
        >
          View Work
        </Link>
      </div>
      )}

      {/* Centered carousel: active card in the middle, neighbours blurred and scaled down */}
      <div
        className="voices-stage"
        style={{
          '--aw': aspectOf(current) === 'wide' ? 'var(--wl)' : 'var(--w)',
          '--sh': aspectOf(current) === 'wide' ? 'calc(var(--ch-wide) + 80px)' : 'calc(var(--ch-tall) + 80px)',
        }}
      >
        {reviews.map((r, i) => {
          let o = (((i - activeIdx) % count) + count) % count;
          if (o > half) o -= count;
          const abs = Math.abs(o);
          const active = o === 0;
          const isWide = aspectOf(r) === 'wide';
          // Same spacing as before; when the centre card is an opened-up HD card, push the neighbours out by half the extra width.
          const dir = o > 0 ? 1 : -1;
          const extra = aspectOf(current) === 'wide' ? ' + 0.5 * (var(--wl) - var(--w))' : '';
          const x = o === 0 ? '0px' : `calc(${dir} * (${abs} * var(--step)${extra}))`;
          // Dashboard-uploaded logo wins; otherwise fall back to the legacy hardcoded match.
          const logo = r.logo
            ? { img: r.logo, name: r.company || r.clientName, white: r.logoWhite }
            : getClientLogo(r);
          return (
            <div
              key={r.id ?? i}
              className="voices-slide"
              data-on={active ? '1' : '0'}
              data-hide={abs > 2 ? '1' : '0'}
              style={{ '--o': o, '--abs': abs, '--x': x, '--sw': isWide && active ? 'var(--wl)' : 'var(--w)' }}
              onClick={() => { if (!active) goTo(i); }}
              aria-hidden={!active}
            >
              <div className="voices-slide-logo">
                {logo && (
                  logo.text ? (
                    <span className="voices-fg font-bold text-lg sm:text-xl md:text-2xl tracking-wide select-none leading-none whitespace-nowrap px-1">
                      {logo.text}
                    </span>
                  ) : logo.img ? (
                    <img
                      src={typeof logo.img === 'string' ? logo.img : logo.img?.src}
                      alt={`${logo.name} logo`}
                      style={logo.scale ? { transform: `scale(${logo.scale})` } : undefined}
                      className={`w-full h-full object-contain ${logo.white ? 'brand-logo-white' : ''}`}
                    />
                  ) : null
                )}
              </div>
              <div className={`w-full rounded-[18px] md:rounded-[22px] overflow-hidden ${active ? 'voices-card-shadow' : 'pointer-events-none'}`} style={{ isolation: 'isolate' }}>
                <StageSlide review={r} isActive={active} isMuted={muted} wide={isWide} clickToPlay={clickToPlay} onToggleMute={() => setMuted((m) => !m)} />
              </div>
            </div>
          );
        })}

        {/* Side gradients: fade the neighbouring cards so focus stays on the centre video */}
        <div className="voices-fade voices-fade-l" aria-hidden="true" />
        <div className="voices-fade voices-fade-r" aria-hidden="true" />

        <button type="button" onClick={() => goTo(activeIdx - 1)} className="voices-arrow left-4" aria-label="Previous review">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5"><polyline points="15 18 9 12 15 6" /></svg>
        </button>
        <button type="button" onClick={() => goTo(activeIdx + 1)} className="voices-arrow right-4" aria-label="Next review">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5"><polyline points="9 18 15 12 9 6" /></svg>
        </button>
      </div>

      {/* Mobile navigation bar below the video card so arrows never overlap the video */}
      <div className="flex md:hidden items-center justify-center gap-4 mt-2 px-4">
        <button type="button" onClick={() => goTo(activeIdx - 1)} className="voices-nav-btn" aria-label="Previous review">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4"><polyline points="15 18 9 12 15 6" /></svg>
        </button>
        <div className="flex items-center gap-1.5" role="tablist" aria-label="Choose review">
          {reviews.map((r, i) => (
            <button
              key={r.id ?? i}
              type="button"
              role="tab"
              aria-selected={i === activeIdx}
              aria-label={`Review ${i + 1}: ${r.clientName}`}
              onClick={() => goTo(i)}
              className="voices-dot"
              data-on={i === activeIdx ? '1' : '0'}
            />
          ))}
        </div>
        <button type="button" onClick={() => goTo(activeIdx + 1)} className="voices-nav-btn" aria-label="Next review">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4"><polyline points="9 18 15 12 9 6" /></svg>
        </button>
      </div>

      {/* Quote */}
      <div key={`quote-${current.id ?? activeIdx}`} className="voices-text-in home-container flex flex-col items-center text-center mt-6 sm:mt-8 md:mt-10 px-4">
        {current.quote && (
          <p
            className="voices-fg italic text-[15.5px] sm:text-[18px] md:text-[22px] lg:text-[25px] leading-[1.55] sm:leading-[1.5] md:leading-[1.45] max-w-[760px] [text-wrap:balance]"
            style={{ fontFamily: "'Lora',Georgia,'Times New Roman',serif" }}
          >
            &ldquo;{current.quote}&rdquo;
          </p>
        )}
        <div className="voices-fg text-[14px] sm:text-[15px] md:text-[16px] font-semibold mt-3.5 sm:mt-4 md:mt-5">{current.clientName}</div>
        <div className="voices-sub text-[11px] sm:text-[12px] md:text-[13px] uppercase tracking-[0.08em] mt-1">{current.company || current.designation}</div>
      </div>
    </section>
  );
};

export default ClientReviews;
