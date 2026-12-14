"use client";

import Link from "next/link";
import { bloomingEra } from "@/app/blooming-era/programme";
import { useSalesOpen } from "@/app/blooming-era/use-sales-open";
import { SeatCheckout } from "@/components/seat-checkout";

const linkClass = "underline underline-offset-4 hover:text-clay";

/** Opening notice before sales open, checkout after – plus the legal links. */
export function SalesGate({ showRefundLink }: { showRefundLink: boolean }) {
  const open = useSalesOpen();
  return (
    <>
      {open ? <SeatCheckout /> : <SalesOpeningNotice />}
      <p className="mt-3 text-sm text-earth/60">
        {open && <>Når du betaler, accepterer du vores </>}
        <Link href="/handelsbetingelser" className={linkClass}>
          {open ? "handelsbetingelser" : "Handelsbetingelser"}
        </Link>
        {" · "}
        <Link href="/privatlivspolitik" className={linkClass}>
          {open ? "privatlivspolitik" : "Privatlivspolitik"}
        </Link>
        {showRefundLink && (
          <>
            {" · "}
            <a href="#refusion" className={linkClass}>
              Afbud og refusion
            </a>
          </>
        )}
      </p>
    </>
  );
}

/** Shown until sales open: when the seats go on sale. */
function SalesOpeningNotice() {
  return (
    <div className="mb-6">
      <p className="text-xs tracking-[0.28em] text-accent uppercase">
        Salget åbner {bloomingEra.salesOpensLabel}
      </p>
      <p className="mt-5 font-serif text-2xl text-earth sm:text-3xl">
        Her kan du sikre dig en af de 12 pladser{" "}
        <em>fra tirsdag den 15. december kl. 12.00</em>.
      </p>
      {/* Looks like the other sign-up buttons; nothing to click until sales open. */}
      <p className="mt-8 inline-flex max-w-full items-center justify-center gap-3 rounded-full bg-accent px-8 py-4 text-center text-sm tracking-[0.18em] text-linen uppercase">
        <span>
          <SignUpLabel />
        </span>
        <span aria-hidden="true">→</span>
      </p>
    </div>
  );
}

/** The sign-up button text, which changes when sales open. */
export function SignUpLabel() {
  if (useSalesOpen()) return <span className="whitespace-nowrap">Tilmeld dig nu</span>;
  // Two unbreakable chunks: the label wraps between them or not at all.
  return (
    <>
      <span className="whitespace-nowrap">Salget åbner</span>{" "}
      <span className="whitespace-nowrap">{bloomingEra.salesOpensLabel}</span>
    </>
  );
}
