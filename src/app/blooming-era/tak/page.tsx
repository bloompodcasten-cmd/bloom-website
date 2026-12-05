import type { Metadata } from "next";
import Link from "next/link";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Tak for din tilmelding",
  robots: { index: false },
};

export default function ThankYouPage() {
  return (
    <>
      <SiteHeader />
      <main className="flex min-h-[80svh] items-center bg-earth px-5 pt-32 pb-24 text-linen sm:px-8 lg:px-12">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs tracking-[0.28em] text-sand uppercase">
            Blooming Era 2027
          </p>
          <h1 className="mt-6 font-serif text-6xl leading-[0.95] sm:text-7xl">
            Velkommen <em>hjem</em>
          </h1>
          <p className="mx-auto mt-8 max-w-lg text-lg leading-relaxed text-linen/80">
            Din plads er sikret. Du får en kvittering på mail fra Stripe, og vi
            skriver til dig med alt det praktiske før første søndag på
            husbåden d. 28. februar.
          </p>
          <p className="mt-6 text-linen/70">
            Spørgsmål? Skriv til{" "}
            <a
              href={`mailto:${site.contactEmail}`}
              className="underline underline-offset-4 hover:text-sand"
            >
              {site.contactEmail}
            </a>
          </p>
          <Link
            href="/blooming-era"
            className="mt-12 inline-flex items-center gap-3 rounded-full bg-linen px-8 py-4 text-sm tracking-[0.18em] text-ink uppercase transition-colors duration-300 hover:bg-sand"
          >
            Tilbage til forløbet
          </Link>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
