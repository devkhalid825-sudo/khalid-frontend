'use client';

import React, { useRef, useState } from 'react';
import Image from 'next/image';
import { useInView } from 'framer-motion';
import { BACKEND_ORIGIN } from '@/utils/api';
import { getMediaKind, getYoutubeEmbedUrl, getYoutubeThumbUrl, stripVideoHash } from '@/utils/projectMedia';
import { useHasInteracted, useIsDesktop, usePageLoaded } from '@/hooks/useDeferredMedia';

// "Card Video" uploaded in the admin dashboard (MP4/WebM or YouTube link); the card image is its poster.
export const getCardVideo = (project, imageSrc) => {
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
export const CardVideo = ({ video, poster, alt, isYoutube = false }) => {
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
