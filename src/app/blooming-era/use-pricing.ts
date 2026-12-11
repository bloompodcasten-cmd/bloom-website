"use client";

import { useSyncExternalStore } from "react";
import {
  buildPricing,
  countPassedDueDates,
  isEarlyBird,
  type Pricing,
} from "./programme";

const subscribe = () => () => {};

/** A stable snapshot of the parts of "now" that change the prices. */
function snapshot(): string {
  const now = Date.now();
  return `${isEarlyBird(now)}|${countPassedDueDates(now)}`;
}

/**
 * Current prices in the browser. The page is prerendered, so the server
 * snapshot assumes early bird is still on and no due date has passed; the
 * browser corrects it on load. The checkout action always recalculates
 * prices on the server.
 */
export function usePricing(): Pricing {
  const key = useSyncExternalStore(subscribe, snapshot, () => "true|0");
  const [earlyBird, passed] = key.split("|");
  return buildPricing(earlyBird === "true", Number(passed));
}
