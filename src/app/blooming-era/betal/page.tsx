import type { Metadata } from "next";
import { cookies } from "next/headers";
import Link from "next/link";
import { Suspense } from "react";
import { SeatCheckout } from "@/components/seat-checkout";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { site } from "@/lib/site";
import { SIGNUP_COOKIE } from "../signup-cookie";

export const metadata: Metadata = {
  title: "Betal nu · Blooming Era",
  robots: { index: false },
};

/** Shows the payment options only to visitors who have sent the sign-up form. */
async function PaymentOptions() {
  const hasSignedUp = Boolean((await cookies()).get(SIGNUP_COOKIE)?.value);

  if (hasSignedUp) {
    return <SeatCheckout />;
  }

  return (
    <div className="text-center">
      <p className="font-serif text-3xl leading-snug text-earth sm:text-4xl">
        Udfyld tilmeldingsblanketten <em>først</em>
      </p>
      <p className="mx-auto mt-4 max-w-md text-lg leading-relaxed text-earth/75">
        Når du har sendt den, kommer du direkte tilbage hertil og kan betale.
      </p>
      <Link
        href="/blooming-era#tilmeldingsblanket"
        className="mt-8 inline-flex items-center gap-3 rounded-full bg-accent px-8 py-4 text-sm tracking-[0.18em] text-linen uppercase transition-colors duration-300 hover:bg-accent-deep"
      >
        Til blanketten
        <span aria-hidden="true">→</span>
      </Link>
    </div>
  );
}

/** Last step of signing up: shown after the sign-up form has been sent. */
export default function PaymentPage() {
  return (
    <>
      <SiteHeader />
      <main>
        <section className="bg-accent px-5 pt-36 pb-20 text-linen sm:px-8 md:pt-44 md:pb-24 lg:px-12">
          <div className="mx-auto max-w-3xl text-center">
            <p className="text-xs tracking-[0.28em] text-sand uppercase">
              Sidste skridt
            </p>
            <h1 className="mt-6 font-serif text-6xl leading-[0.95] sm:text-7xl">
              Betal <em>nu</em>
            </h1>
            <p className="mx-auto mt-8 max-w-lg text-lg leading-relaxed text-linen/80">
              Nu mangler du kun det sidste skridt. Vælg, hvordan du vil betale,
              så er din plads i Blooming Era sikret.
            </p>
          </div>
        </section>

        <section className="px-5 py-16 sm:px-8 md:py-24 lg:px-12">
          <div className="mx-auto max-w-4xl bg-sand px-6 py-12 sm:px-12 md:py-16">
            <Suspense fallback={null}>
              <PaymentOptions />
            </Suspense>
          </div>
          <p className="mx-auto mt-10 max-w-lg text-center text-earth/70">
            Spørgsmål? Skriv til{" "}
            <a
              href={`mailto:${site.contactEmail}`}
              className="underline underline-offset-4 hover:text-clay"
            >
              {site.contactEmail}
            </a>
          </p>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
