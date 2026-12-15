"use client";

import { useSyncExternalStore } from "react";

const subscribe = () => () => {};

/**
 * True only in the browser after hydration. Swiper reads the current time while
 * rendering, which Next.js cache components forbid during prerender, so sliders
 * render a static first frame on the server and mount Swiper on the client.
 */
export function useMounted(): boolean {
  return useSyncExternalStore(subscribe, () => true, () => false);
}
