"use client";

import { useSyncExternalStore } from "react";
import { bloomingEra, isSalesOpen } from "./programme";

/** Re-render once, at the moment sales open, if the page is already open. */
function subscribe(onChange: () => void) {
  const wait = Date.parse(bloomingEra.salesOpensAt) - Date.now();
  if (wait <= 0 || wait > 2_147_483_647) return () => {};
  const timer = setTimeout(onChange, wait + 500);
  return () => clearTimeout(timer);
}

/**
 * Whether sales are open, in the browser. The page is prerendered with sales
 * closed; the browser corrects it on load and flips it live at opening time.
 * The checkout action checks the time again on the server.
 */
export function useSalesOpen(): boolean {
  return useSyncExternalStore(
    subscribe,
    () => isSalesOpen(Date.now()),
    () => process.env.NEXT_PUBLIC_SALES_OPEN_NOW === "1",
  );
}
