import type { ReactNode } from "react";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";

/** Shared layout for the terms and privacy pages: a quiet, readable column. */
export function LegalPage({
  title,
  updated,
  children,
}: {
  title: string;
  /** Human-readable date the text was last changed, e.g. "14. december 2026". */
  updated: string;
  children: ReactNode;
}) {
  return (
    <>
      <SiteHeader />
      <main>
        <div className="bg-earth px-5 pt-36 pb-16 text-linen sm:px-8 md:pt-44 md:pb-20 lg:px-12">
          <div className="mx-auto max-w-2xl">
            <h1 className="font-serif text-[min(3rem,11.5vw)] leading-[0.95] sm:text-6xl">{title}</h1>
            <p className="mt-6 text-sm text-linen/70">Senest opdateret {updated}</p>
          </div>
        </div>
        <div className="px-5 py-16 sm:px-8 md:py-24 lg:px-12">
          <div className="legal mx-auto max-w-2xl leading-relaxed text-earth/85">{children}</div>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}

/** A numbered section heading plus its body. */
export function LegalSection({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="mt-12 first:mt-0">
      <h2 className="font-serif text-3xl leading-tight text-earth">{title}</h2>
      <div className="mt-4 space-y-4">{children}</div>
    </section>
  );
}
