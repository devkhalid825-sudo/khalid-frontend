'use client';

import { useSyncExternalStore } from 'react';

// Keeps heavy media (videos, embeds) out of the initial page load.

const DESKTOP_QUERY = '(min-width: 768px)';
const INTERACTION_EVENTS = ['pointerdown', 'touchstart', 'keydown', 'wheel', 'mousemove', 'scroll'];

let loaded = false;
let interacted = false;
const listeners = new Set();
const emit = () => listeners.forEach((cb) => cb());

if (typeof window !== 'undefined') {
  const onLoad = () => { loaded = true; emit(); };
  if (document.readyState === 'complete') loaded = true;
  else window.addEventListener('load', onLoad, { once: true });

  const onInteract = () => {
    interacted = true;
    INTERACTION_EVENTS.forEach((e) => window.removeEventListener(e, onInteract));
    emit();
  };
  INTERACTION_EVENTS.forEach((e) => window.addEventListener(e, onInteract, { passive: true }));
}

const subscribe = (cb) => {
  listeners.add(cb);
  return () => listeners.delete(cb);
};

const subscribeViewport = (cb) => {
  const mq = window.matchMedia(DESKTOP_QUERY);
  mq.addEventListener('change', cb);
  return () => mq.removeEventListener('change', cb);
};

/** `null` during server render / hydration, then true on >= md screens. */
export const useIsDesktop = () =>
  useSyncExternalStore(
    subscribeViewport,
    () => window.matchMedia(DESKTOP_QUERY).matches,
    () => null
  );

/** True once the window `load` event has fired. */
export const usePageLoaded = () =>
  useSyncExternalStore(subscribe, () => loaded, () => false);

/** True once the visitor has touched, scrolled, clicked or typed. */
export const useHasInteracted = () =>
  useSyncExternalStore(subscribe, () => interacted, () => false);
