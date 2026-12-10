"use client";

import { useEffect } from "react";

/**
 * Opens the first <details> inside the section with the given id whenever a
 * link sends the visitor there (e.g. "Tilmeld dig nu" → #tilmeldingsblanket).
 */
export function OpenOnHash({ targetId }: { targetId: string }) {
  useEffect(() => {
    const open = () => {
      const details = document.querySelector<HTMLDetailsElement>(
        `#${targetId} details`,
      );
      if (details) details.open = true;
    };

    if (window.location.hash === `#${targetId}`) open();

    const onHashChange = () => {
      if (window.location.hash === `#${targetId}`) open();
    };
    // Clicking the same link twice does not fire hashchange, so listen for clicks too.
    const onClick = (event: MouseEvent) => {
      const link = (event.target as Element | null)?.closest("a");
      if (link?.getAttribute("href") === `#${targetId}`) open();
    };

    window.addEventListener("hashchange", onHashChange);
    document.addEventListener("click", onClick);
    return () => {
      window.removeEventListener("hashchange", onHashChange);
      document.removeEventListener("click", onClick);
    };
  }, [targetId]);

  return null;
}
