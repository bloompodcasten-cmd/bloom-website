"use client";

import { useSyncExternalStore } from "react";
import { getPricing, isEarlyBird, type Pricing } from "./programme";

const subscribe = () => () => {};

/**
 * Current prices in the browser. The page is prerendered, so the server
 * snapshot assumes early bird is still on; the browser corrects it on load.
 * The checkout action always recalculates prices on the server.
 */
export function usePricing(): Pricing {
  const earlyBird = useSyncExternalStore(
    subscribe,
    () => isEarlyBird(Date.now()),
    () => true,
  );
  return getPricing(earlyBird ? 0 : Number.POSITIVE_INFINITY);
}
