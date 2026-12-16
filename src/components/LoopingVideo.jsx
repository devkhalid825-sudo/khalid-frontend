'use client';

import React, { useCallback, useEffect, useRef, useState } from 'react';

/**
 * Uploaded project video: plays by itself and repeats, with no pause bar.
 * It starts muted (browsers only autoplay muted video) and has a sound on/off button.
 * It plays only while on screen, so a page with many videos does not load them all at once.
 * The parent element must be positioned (relative / absolute).
 */
const LoopingVideo = ({ ref, src, onClick, ...props }) => {
  const videoRef = useRef(null);
  const [muted, setMuted] = useState(true);

  const setRefs = useCallback((node) => {
    videoRef.current = node;
    if (typeof ref === 'function') ref(node);
    else if (ref) ref.current = node;
  }, [ref]);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    const play = () => video.play()?.catch(() => {});
    if (typeof IntersectionObserver === 'undefined') {
      play();
      return;
    }
    const observer = new IntersectionObserver(
      ([entry]) => (entry.isIntersecting ? play() : video.pause()),
      { threshold: 0.2 }
    );
    observer.observe(video);
    return () => observer.disconnect();
  }, [src]);

  return (
    <>
      <video
        {...props}
        ref={setRefs}
        src={src}
        muted={muted}
        loop
        playsInline
        onClick={(e) => {
          e.stopPropagation();
          onClick?.(e);
        }}
      />
      <button
        type="button"
        aria-label={muted ? 'Turn sound on' : 'Turn sound off'}
        aria-pressed={!muted}
        onClick={(e) => {
          e.stopPropagation();
          setMuted((m) => !m);
        }}
        className="absolute bottom-3 right-3 z-20 w-9 h-9 rounded-full bg-black/60 hover:bg-black/80 text-white flex items-center justify-center cursor-pointer transition-colors"
      >
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M11 5 6 9H3v6h3l5 4V5z" fill="currentColor" />
          {muted ? <path d="m16 9 6 6m0-6-6 6" /> : <path d="M15.5 8.5a5 5 0 0 1 0 7M19 5a10 10 0 0 1 0 14" />}
        </svg>
      </button>
    </>
  );
};

export default LoopingVideo;
